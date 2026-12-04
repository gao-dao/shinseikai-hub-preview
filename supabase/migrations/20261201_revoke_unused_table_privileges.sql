-- Forward migration: remove only unused table privileges from application roles.
-- These two REVOKEs were manually applied to preview ofyxyiumpjsfmycchbki on 2026-12-01
-- after isolated verification and explicit approval. This file records that applied change;
-- do not reapply it to the linked cloud project as part of saving this migration.
-- Preserve DML, EXECUTE, RLS, FK/trigger definitions, ownership and default privileges.
-- Restoring an older backup can restore the old ACLs: inspect actual grants before
-- separately approved reconciliation. Run only after all six tables exist.
BEGIN;
SET LOCAL search_path = pg_catalog;
SET LOCAL lock_timeout = '5s';
SET LOCAL statement_timeout = '30s';

REVOKE TRUNCATE, REFERENCES, TRIGGER ON TABLE public.profiles, public.event_groups, public.schedules, public.videos FROM anon, authenticated RESTRICT;

REVOKE TRUNCATE, REFERENCES, TRIGGER ON TABLE public.profiles, public.event_groups, public.schedules, public.videos, public.registrations, public.registration_items FROM service_role RESTRICT;

COMMIT;
