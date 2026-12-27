create table public.profiles (id uuid primary key references auth.users on delete cascade, name text not null, approved boolean not null default false);
create table public.posts (id bigint generated always as identity primary key, user_id uuid not null default auth.uid() references public.profiles on delete cascade, title text not null check (char_length(title) <= 80), body text not null default '' check (char_length(body) <= 300), path text not null, created_at timestamptz not null default now());
create table public.likes (post_id bigint references public.posts on delete cascade, user_id uuid default auth.uid() references public.profiles on delete cascade, primary key (post_id, user_id));

create function public.new_user() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, name) values (new.id, coalesce(new.raw_user_meta_data->>'name', 'Family'));
  return new;
end $$;
create trigger on_new_user after insert on auth.users for each row execute function public.new_user();

create function public.is_approved() returns boolean language sql security definer stable set search_path = '' as $$
  select exists (select 1 from public.profiles where id = auth.uid() and approved)
$$;

alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.likes enable row level security;

create policy "read profiles" on public.profiles for select to authenticated using (id = auth.uid() or public.is_approved());
create policy "read posts" on public.posts for select to authenticated using (public.is_approved());
create policy "add posts" on public.posts for insert to authenticated with check (public.is_approved() and user_id = auth.uid() and path like auth.uid()::text || '/%');
create policy "delete own posts" on public.posts for delete to authenticated using (public.is_approved() and user_id = auth.uid());
create policy "read likes" on public.likes for select to authenticated using (public.is_approved());
create policy "add likes" on public.likes for insert to authenticated with check (public.is_approved() and user_id = auth.uid());
create policy "remove likes" on public.likes for delete to authenticated using (public.is_approved() and user_id = auth.uid());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values ('photos', 'photos', false, 5242880, array['image/jpeg','image/png','image/webp']);
create policy "view photos" on storage.objects for select to authenticated using (bucket_id = 'photos' and public.is_approved());
create policy "upload photos" on storage.objects for insert to authenticated with check (bucket_id = 'photos' and public.is_approved() and (storage.foldername(name))[1] = auth.uid()::text);
create policy "delete own photos" on storage.objects for delete to authenticated using (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);

alter publication supabase_realtime add table public.posts, public.likes;
