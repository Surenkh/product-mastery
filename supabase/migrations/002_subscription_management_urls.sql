-- ----------------------------------------------------------------------------
-- Store Paddle subscription management links when a webhook payload contains
-- them. Paddle currently omits management_urls from webhook payloads in some
-- API versions, so the app also refreshes fresh links on demand via the
-- paddle-subscription-links Edge Function.
-- ----------------------------------------------------------------------------

alter table public.subscriptions
  add column if not exists update_payment_method_url text,
  add column if not exists cancel_url text;

comment on column public.subscriptions.update_payment_method_url is
  'Paddle management URL for updating the payment method, when supplied by Paddle. Temporary; refreshed on demand.';
comment on column public.subscriptions.cancel_url is
  'Paddle management URL for managing/canceling the subscription, when supplied by Paddle. Temporary; refreshed on demand.';
