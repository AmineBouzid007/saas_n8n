# n8n changes needed for Startilo (option A)

These are the only two edits to the existing workflow. Both are additive: nothing is removed or renamed.
The goal is to store which Startilo user submitted each product, so each user only sees their own runs.

## 1. Node "On form submission": add a hidden field

1. Open the workflow and double-click the node **On form submission**.
2. Under **Form Elements**, click **Add Form Element**.
3. Set **Element Type** to `Hidden Field`.
4. Set **Field Name** to `user_id` (exactly, lowercase, with the underscore).
5. Leave the value empty. The app fills it in through the form URL: `...?user_id=<the user's id>`.
6. Save.

## 2. Node "Create a row" (Supabase, table `runs`): store it

1. Double-click the node named exactly **Create a row** (not "Create a row1", which writes to `logs`).
2. Under **Fields to Send**, click **Add Field**.
3. **Field Name or ID**: choose `user_id`.
4. **Field Value** (paste this exactly):

```
={{ $('On form submission').item.json.user_id || null }}
```

`|| null` matters: an empty value would make the database reject the row.

5. Save, then make sure the workflow is **Active**.

## Notes

- Run the database migration in `supabase/migrations/` before submitting real products.
- Runs submitted before this change have no owner and will not appear for any user.
- The form URL is public. Anyone who knows it can submit, which spends AI credits.
  A shared-secret hidden field is a possible later hardening step.
- Because n8n is self-hosted, the deployed app can only reach it if it has a public HTTPS address
  (for example a Cloudflare Tunnel). Local development can use `http://localhost:5678`.
