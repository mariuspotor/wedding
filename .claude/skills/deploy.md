# Deploy to Vercel

Deploy the wedding website to production on Vercel.

## Steps

1. Run `npm run lint` and fix any ESLint errors before proceeding.
2. Run `npm run build` to produce a production build. Fix any build errors before proceeding.
3. Run `vercel --prod` to deploy to production.
4. Report the deployment URL when done.

If `vercel` CLI is not installed, tell the user to run `npm i -g vercel` and authenticate with `vercel login`.
