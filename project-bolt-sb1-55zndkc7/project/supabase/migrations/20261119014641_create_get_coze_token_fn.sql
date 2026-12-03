/*
# Create service-only Coze token reader function

1. New Functions
- `get_coze_token()` — SECURITY DEFINER function that returns the Coze API token
  stored in the Vault (secret name: COZE_API_TOKEN).
2. Security
- REVOKE EXECUTE from PUBLIC and anon so only the service_role (edge functions)
  can call it.
- GRANT EXECUTE to service_role.
*/

CREATE OR REPLACE FUNCTION get_coze_token()
RETURNS text
LANGUAGE sql
SECURITY DEFINER
SET search_path = public, vault
AS $$
  SELECT decrypted_secret
  FROM vault.decrypted_secrets
  WHERE name = 'COZE_API_TOKEN'
  LIMIT 1;
$$;

REVOKE EXECUTE ON FUNCTION get_coze_token() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION get_coze_token() TO service_role;
