begin;

create table public.video_portfolio (
  id integer generated always as identity primary key,
  title text not null check (char_length(trim(title)) between 1 and 120),
  description text not null default '' check (char_length(description) <= 1500),
  category text not null default '' check (char_length(category) <= 60),
  video_url text not null check (video_url ~ '^https://[^[:space:]]+$' and char_length(video_url) <= 2048),
  cover_url text check (cover_url ~ '^https://[^[:space:]]+$' and char_length(cover_url) <= 2048),
  orientation text not null default 'horizontal' check (orientation in ('horizontal', 'vertical')),
  position integer not null default 0 check (position >= 0),
  active boolean not null default false,
  created_at timestamptz not null default now()
);

create index video_portfolio_public_order
  on public.video_portfolio (position, id) where active;

alter table public.video_portfolio enable row level security;

revoke all on public.video_portfolio from public, anon, authenticated;
grant select on public.video_portfolio to anon, authenticated;
grant insert, update, delete on public.video_portfolio to authenticated;

create policy "Public can read published videos"
  on public.video_portfolio for select to anon, authenticated
  using (active);

create policy "Video admins can manage the portfolio"
  on public.video_portfolio for all to authenticated
  using ((select auth.jwt()) -> 'app_metadata' -> 'connecx_video_admin' = 'true'::jsonb)
  with check ((select auth.jwt()) -> 'app_metadata' -> 'connecx_video_admin' = 'true'::jsonb);

commit;
