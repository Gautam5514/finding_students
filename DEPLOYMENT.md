# Deploying to Vercel

Frontend and backend ship together — the API routes are part of the same Next.js
app, so there is nothing separate to deploy.

## 1. Before the first deploy

**Rotate every credential.** The Atlas password, the Firebase service account key
and the Cloudinary API secret currently in `.env.local` have all been shared in
plaintext. Generate new ones before this is reachable from the internet.

Also generate a production `AUTH_SECRET` that is different from the local one:

```bash
openssl rand -base64 32
```

## 2. MongoDB Atlas

Vercel functions do not have fixed IP addresses, so IP allowlisting by address
does not work.

- Atlas → Network Access → **Add IP Address → Allow access from anywhere
  (`0.0.0.0/0`)**
- Atlas → Database Access → confirm the user in `MONGODB_URI` still has its
  password and read/write on the `finding` database

Without this the app deploys fine and every database request times out after ten
seconds. `/api/health` will report `database: "unreachable"`.

## 3. Firebase

- Console → Authentication → Sign-in method → enable **Google**
- Console → Authentication → Settings → **Authorized domains** → add
  `your-app.vercel.app` and any custom domain

Google sign-in fails with `auth/unauthorized-domain` until the deployed domain is
listed. `localhost` is there by default, which is why it works locally.

## 4. Environment variables in Vercel

Project Settings → Environment Variables. Add everything from `.env.example`
except `AUTH_URL`.

Points worth getting right:

| Variable | Note |
| --- | --- |
| `AUTH_URL` | **Do not set it.** `trustHost` is enabled, so each deployment resolves its own URL. Pinning it breaks preview deployments, which each get a unique hostname. |
| `FIREBASE_PRIVATE_KEY` | Paste **without** surrounding quotes. Quotes in `.env.local` are file syntax; in the Vercel input box they become part of the value and the key stops parsing. Literal `\n` and real newlines both work. |
| `NEXT_PUBLIC_*` | Inlined at build time. Must exist before the build, and changing one needs a redeploy — updating the variable alone does nothing. |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | Set it, or the contact page points at a placeholder address. |

Add them to Production, Preview and Development so preview branches work too.

## 5. Deploy

Push the branch and import the repo in Vercel. Framework preset, build command
and output directory are all detected — no `vercel.json` needed.

## 6. Verify

```
https://your-app.vercel.app/api/health
```

Returns `200` with `{"status":"ok"}` when the database is reachable and every
required variable is present. `503` names what is missing — it reports presence
only, never values.

Then check by hand:

1. `/` loads, `/explore` loads
2. Register with email and password → lands on `/onboarding`
3. Complete onboarding → lands on `/dashboard` (not back to onboarding)
4. Google sign-in works
5. Upload a photo in onboarding, and a student ID at `/settings/verification`

## Known gaps before real users

- **No admin panel.** Verification requests can only be approved by editing
  `verificationStatus` in the database. Until this exists, nobody can post or
  apply without manual intervention.
- **No transactional email.** Registration verification links are logged to the
  server console, and password reset is not implemented — `/forgot-password`
  explains this and routes people to Google sign-in or support.
- **Privacy policy and terms are unreviewed drafts.** Both pages say so. Have
  them looked at before taking real user data, particularly under the DPDP Act.
- **Atlas free tier connection limits.** `maxPoolSize` is 5 per instance; watch
  connection counts as traffic grows.
- **Replaced avatars are not deleted** from Cloudinary, and `purgeAfter` on
  verification documents is recorded but nothing acts on it yet.
