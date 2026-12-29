# MamaFua Connect - Project Rules

Owner: SavaTech Kenya
Language: Simple English only

## Project Facts
- MamaFua Connect = connect trusted Mamafuas with clients in Nairobi.
- All Mamafuas are ID Verified by SavaTech.
- Client pays KES 100 connection fee to unlock a Mamafua contact.
- Dash page is separate from Admin page.
- Supabase is connected. Never print secret keys.

## Live App File
- Real live app file: `frontend/index.html` (54KB, tracked in git).
- Root `index.html` is old small untracked file. Never edit it for the live app.
- Edit `frontend/index.html` only for app changes.

## Safety Rules
1. Always run `git status` first and show the result.
2. Edit one file at a time, then stop and wait for A / B.
3. Never delete a file.
4. Never git push without permission.
5. Never edit `.env` or secrets.
6. Use fake phone 0712345678 in examples, never a real phone.

Live: Cloudflare Workers mamafua-connect.makinocmt.workers.dev auto-deploy from GitHub main. Netlify is backup only, credits paused. Push = live, no zip.

Live: Cloudflare Workers mamafua-connect.makinocmt.workers.dev auto-deploy from GitHub main. Netlify is backup only, credits paused. Push = live, no zip.
