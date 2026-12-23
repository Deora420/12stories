# 12STORIES Real Account System — setup (owner/browser step)

Code is ready in account.html (design/CSS/lamp unchanged, CSS diff = identical).
It needs ONE thing only the owner Google account can create: a dedicated
Firebase project. Generic subagent cannot operate live browser / sign in.

## Browser steps (parent agent, owner Google devanshudeora077@gmail.com)
1. console.firebase.google.com -> Add project -> name: 12stories-members
   (separate project; NEVER the FutureResume project). Analytics optional/off.
2. Build -> Authentication -> Get started -> enable Email/Password + Google.
3. Authentication -> Settings -> Authorized domains: add 12stories.in,
   www.12stories.in, deora420.github.io (localhost default stays).
4. Build -> Firestore Database -> Create -> production mode -> region asia-south1.
5. Firestore -> Rules -> paste firestore.rules -> Publish.
   Test in Rules Playground: member cannot set passportAccess=true.
6. Project settings -> Your apps -> Web (</>) -> register "12stories-web"
   -> copy firebaseConfig object.
7. In account.html replace `window.__12S_FIREBASE_CONFIG__ = null;`
   with `window.__12S_FIREBASE_CONFIG__ = { ...config... };`
   (apiKey in web config is a public identifier, not a secret; rules protect data.)
8. Push branch, PR, merge main, cache-bust (sw.js version bump).
9. Verify live on https://deora420.github.io/12stories/account.html first
   (12stories.in HTTPS cert still broken — auth/Google popup needs secure
   origin; fix GitHub Pages cert/Enforce HTTPS in repo Settings > Pages
   as Deora420, do not force if cert not ready):
   create test account -> dashboard real name, offers panel, empty bookings,
   no Passport section -> sign out -> wrong password error -> sign in ->
   profile persists -> delete test user in Firebase Auth + members doc.

## Passport QR flow (future separate page, NOT member dashboard)
- Buyer pays owner -> owner generates random 32-byte token, QR encodes
  https://12stories.in/passport-redeem.html?t=<token>
- Admin creates passportTokens/<sha256(token)> {buyerEmail, stampsTotal:14,
  redeemed:false, redeemedBy:null, createdAt, expiresAt:+30d} in console.
- Buyer scans, signs in, page hashes token, batch: token redeemed=true +
  members/{uid}.passportAccess=true. Single-use, unguessable, tied to buyer.
- Stamps live only on the separate buyers' passport page, granted by owner.
- Validate batch rules in Playground before selling; fallback = owner manually
  flips passportAccess in console after payment (always works).

## Security tests required before merge (two test accounts A/B)
1. A claims test token -> passportAccess true, entry appears, stamps sync live.
2. B (non-holder): no passport entry in dashboard; direct read of
   members/A/passport/state and members/A/chapters/1 -> PERMISSION_DENIED.
3. B tries same QR token -> denied (already redeemed + buyerEmail bound).
4. B tries setting own passportAccess=true in console/rules playground -> denied.
5. Unauthenticated read of members/passportTokens -> denied; no list/query allowed
   (rules grant get only via owner/admin paths, no collection list for members).
6. Delete test users/docs/tokens after.
