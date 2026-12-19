-- Profile pictures for Looma One accounts.
--
-- The web app re-encodes every upload to a 256 px WebP (see features/account/lib/avatar-image.ts),
-- so the bucket accepts only image/webp and caps files at 256 KB. Each user can touch exactly one
-- object, `<their user id>/avatar.webp`; nobody can write into another user's folder.
-- The bucket is public so the image loads from a plain URL, and there is deliberately no policy
-- that lets anonymous users list its contents.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', true, 262144, array['image/webp'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

create policy "avatars_owner_select"
  on storage.objects for select to authenticated
  using (bucket_id = 'avatars' and name = (select auth.uid()::text) || '/avatar.webp');

create policy "avatars_owner_insert"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'avatars' and name = (select auth.uid()::text) || '/avatar.webp');

create policy "avatars_owner_update"
  on storage.objects for update to authenticated
  using (bucket_id = 'avatars' and name = (select auth.uid()::text) || '/avatar.webp')
  with check (bucket_id = 'avatars' and name = (select auth.uid()::text) || '/avatar.webp');

create policy "avatars_owner_delete"
  on storage.objects for delete to authenticated
  using (bucket_id = 'avatars' and name = (select auth.uid()::text) || '/avatar.webp');
