# Shraddha Pashu Aahar

Static business website built with React, Vite and Tailwind CSS.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

The generated static site is in `dist/` and can be deployed to any static web host. The site has no backend or database.

## Contact form

The form uses Web3Forms so it can send email without a custom backend. Create a free access key for the business email, then set `VITE_WEB3FORMS_ACCESS_KEY` in `.env.local` before building. Configure the same variable in the static host's build environment for deployment. The access key is included in the public frontend bundle by design; do not put account passwords or private API keys here.