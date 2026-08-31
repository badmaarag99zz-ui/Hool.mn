# hool.mn
Production-ready Next.js starter for an AI recipe site.

## Run
1. Install Node.js 20+.
2. `npm install`
3. Copy `.env.example` to `.env.local`.
4. Put your OpenAI API key in `OPENAI_API_KEY`.
5. `npm run dev` for local development or `npm run build && npm start` for production.

## Deploy
Deploy this project to any Next.js-compatible host. Add `OPENAI_API_KEY` as a server-side environment variable. Then connect the `hool.mn` domain in the host's domain settings and update the DNS records at the domain registrar.
