# Concord Nextjs frontend

Run this cmd in the frontend directory to install the dependencies
```
npm i 

```

Start the development server
```
npm run dev
```

Open the browser and go to **http://localhost:3000**

## Structure

```
frontend/
├── public/
├── src/
│   ├── app/
│   ├── components/
│   │   ├── ui/
│   │   └── [components].tsx
│   ├── lib/
│   ├── i18n/
│   │   └── messages/
│   ├── types/
└── README.md
```

## Environment variables
.env.local -> local


## COmponents rules
- Components are dumb by default
- No data fetching inside components
- No business logic inside components
- Side effects only in hooks

## I18n rules
- messages/
- split [locale].json by feature and page

## Tools
- React & Next.js -> frontend framework
- Tailwind CSS -> css framework
- Shadcn UI -> component library
- ESLint & prettier -> linting and formatting
---
- Tabler -> icon library
- Tanstack virtual -> virtual list library
- React Query -> state management

### dev tools:
- ESLint
- Prettier


## I18n
generate the types
```
node scripts/generate-i18n-types.mjsnpm run i18n:types
```
