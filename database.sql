-- Cria a tabela de Perfis de Utilizador
CREATE TABLE public.profiles (
  id uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL PRIMARY KEY,
  full_name text,
  birth_date date,
  institution text,
  student_number text,
  dietary_restrictions text,
  updated_at timestamp with time zone,
  CONSTRAINT username_length CHECK (char_length(full_name) >= 3)
);

-- Permite leitura e escrita apenas pelo próprio utilizador autenticado
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);


-- Cria a tabela de Equipas
CREATE TABLE public.teams (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  captain_id uuid REFERENCES public.profiles(id) NOT NULL UNIQUE
);

ALTER TABLE public.teams ENABLE ROW LEVEL SECURITY;
-- Todos os autenticados podem ver equipas (para verificar nomes, etc)
CREATE POLICY "Anyone can view teams" ON teams FOR SELECT USING (auth.role() = 'authenticated');
-- Apenas o criador pode atualizar a sua equipa
CREATE POLICY "Captains can update own team" ON teams FOR UPDATE USING (auth.uid() = captain_id);
-- Qualquer um pode criar equipa (será o capitão)
CREATE POLICY "Anyone can create team" ON teams FOR INSERT WITH CHECK (auth.uid() = captain_id);


-- Cria a tabela para os Membros da Equipa
CREATE TABLE public.team_members (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  team_id uuid REFERENCES public.teams(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  status text DEFAULT 'pending',
  UNIQUE(team_id, user_id)
);

ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
-- Membros e Capitães podem ver
CREATE POLICY "Users can view memberships" ON team_members FOR SELECT USING (auth.role() = 'authenticated');
-- Qualquer um com o link/convite (app logic) pode inserir-se como membro 
-- Na verdade num sistema mais seguro, seria o Capitão a convidar, mas para manter simples:
CREATE POLICY "Anyone can insert team_member" ON team_members FOR ALL USING (auth.role() = 'authenticated');


-- Cria a tabela para as Submissões
CREATE TABLE public.submissions (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  team_id uuid REFERENCES public.teams(id) ON DELETE CASCADE NOT NULL UNIQUE,
  file_url text NOT NULL,
  updated_at timestamp with time zone
);

ALTER TABLE public.submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view submissions" ON submissions FOR SELECT USING (auth.role() = 'authenticated');
-- A app garante que o capitão é quem faz o bypass deste RLS na UI, mas podemos ser mais restritos no DB:
CREATE POLICY "Captains can manage submissions" ON submissions FOR ALL USING (
  EXISTS (SELECT 1 FROM teams WHERE id = submissions.team_id AND captain_id = auth.uid())
);

-- Trigger para criar um profile logo que um utilizador se regista
create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
