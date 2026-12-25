# السجل الطبي العائلي | Family Medical Records

Starter Arabic RTL medical-records web app built with Next.js App Router, TypeScript, and Tailwind CSS. The small, composable foundation is suitable for future v0 iterations and deployment to Vercel.

## تشغيل محلي | Local setup

```bash
npm install
npm run dev
```

Verification: `npm run lint`, `npx tsc --noEmit`, and `npm run build`.

## سير العمل | Workflow

Use v0 to iterate on UI components, then copy the generated components into this App Router project. Keep contracts in `types/`, integrations behind interfaces in `lib/storage.ts`, and mock data in `lib/mock-records.ts` until a backend is selected.

## GitHub

The initial branch is `main`. If GitHub CLI is available and authenticated, create and push with `gh repo create family-medical-records --private --source=. --remote=origin --push`. Otherwise create an empty private repository on GitHub, then run:

```bash
git remote add origin https://github.com/YOUR-USERNAME/family-medical-records.git
git push -u origin main
```
