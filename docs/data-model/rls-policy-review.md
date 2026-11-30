# RLS Policy Review: `property_listings`

## Reviewed migration

- Migration: [`20250321000000_property_listings.sql`](../../supabase/migrations/20250321000000_property_listings.sql)
- Design: [`property-listings-schema.md`](./property-listings-schema.md)
- Alignment judgment: **YES** — after the migration column corrections, its
  table fields, ownership rules, and policies match the design.

## Policy inventory

| Policy name | Command | Role | Condition | Alignment |
|---|---|---|---|---|
| `property_listings_select_own` | `SELECT` | `authenticated` | `USING (owner_id = auth.uid())` | Yes |
| `property_listings_insert_own` | `INSERT` | `authenticated` | `WITH CHECK (owner_id = auth.uid())` | Yes |
| `property_listings_update_own` | `UPDATE` | `authenticated` | `USING (owner_id = auth.uid())` and `WITH CHECK (owner_id = auth.uid())` | Yes |
| `property_listings_delete_own` | `DELETE` | `authenticated` | `USING (owner_id = auth.uid())` | Yes |

RLS is enabled on `public.property_listings`. The migration defines no
anonymous or public-read policy and no condition that grants access with
`USING (true)`. The update check prevents a sponsor from changing a row's
`owner_id` to another user.

## Schema alignment

| Design field or rule | Migration | Judgment |
|---|---|---|
| `region` | `region text` | Yes |
| `price numeric(12,2)` | `price numeric(12,2) NOT NULL CHECK (price >= 0)` | Yes |
| `address_line1` required | `address_line1 text NOT NULL` | Yes |
| `city` required | `city text NOT NULL` | Yes |
| `country` required, default `'US'` | `country text NOT NULL DEFAULT 'US'` | Yes |
| Sponsor ownership | `owner_id` references `auth.users(id)` with `ON DELETE CASCADE` | Yes |

## Concrete risks and follow-up

- `ON DELETE CASCADE` permanently deletes a sponsor's listings when the
  corresponding auth user is deleted; the design does not retain those rows.
- `published` listings remain visible only to their owner. There is no
  public-read policy, so publication does not currently make a listing public.
- Owners can update their own listing fields, including `status`; the policies
  enforce ownership but do not validate allowed status transitions.
- A service-role client bypasses RLS. Keep its key server-only and do not use
  it for ordinary sponsor reads or writes.
- Product follow-up: decide whether the sponsor UI should offer permanent
  deletion or archive-only behavior. The delete policy sets the ownership
  boundary but does not make that UX decision.

## Supabase application status

**Applied; SQL catalog verified.** In the PREIShare Supabase project, a
read-only SQL Editor check confirmed the expected columns and four owner-scoped
policies, with RLS enabled on `public.property_listings`.

**Table Editor visual check pending.** After reload, the Table Editor's `public`
table list and search did not display `property_listings`, despite the SQL
catalog results above. Do not mark the Table Editor check complete until that
UI lists the table and shows RLS enabled.

## Review record

- Reviewed against the schema and migration: 2026-11-29
- Supabase SQL application and catalog verification: confirmed 2026-11-29
- Table Editor visual verification: pending
