-- 1. Remove user-facing INSERT on activity_logs
DROP POLICY IF EXISTS "Authenticated users can insert logs" ON public.activity_logs;

-- 2. Prevent duplicate votes on the same loan
DELETE FROM public.loan_votes a
USING public.loan_votes b
WHERE a.ctid < b.ctid
  AND a.loan_id = b.loan_id
  AND a.voter_id = b.voter_id;

ALTER TABLE public.loan_votes
  DROP CONSTRAINT IF EXISTS loan_votes_loan_voter_unique;
ALTER TABLE public.loan_votes
  ADD CONSTRAINT loan_votes_loan_voter_unique UNIQUE (loan_id, voter_id);

-- 3. Trigger-only functions: not callable via API
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM anon, authenticated, public;
REVOKE EXECUTE ON FUNCTION public.update_updated_at_column() FROM anon, authenticated, public;

-- 4. Revoke anon EXECUTE on SECURITY DEFINER helpers
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, app_role) FROM anon, public;
REVOKE EXECUTE ON FUNCTION public.is_group_admin(uuid, uuid) FROM anon, public;
REVOKE EXECUTE ON FUNCTION public.is_group_member(uuid, uuid) FROM anon, public;
REVOKE EXECUTE ON FUNCTION public.get_my_roles() FROM anon, public;
REVOKE EXECUTE ON FUNCTION public.get_my_group_membership() FROM anon, public;
REVOKE EXECUTE ON FUNCTION public.get_user_previous_groups(uuid) FROM anon, public;
REVOKE EXECUTE ON FUNCTION public.get_group_by_id(uuid) FROM anon, public;
REVOKE EXECUTE ON FUNCTION public.request_rejoin_group(uuid) FROM anon, public;

-- 5. Reset avatar storage policies cleanly
DO $$
DECLARE
  pol record;
BEGIN
  FOR pol IN
    SELECT polname FROM pg_policy
    WHERE polrelid = 'storage.objects'::regclass
      AND polname ILIKE '%avatar%'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON storage.objects', pol.polname);
  END LOOP;
END $$;

CREATE POLICY "Avatar objects readable individually"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'avatars');

CREATE POLICY "Users can upload their own avatar"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'avatars'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users can update their own avatar"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'avatars'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users can delete their own avatar"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'avatars'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );