## Arcade Vault

Es una plataforma para jugar online y competir por la mayor cantidad de puntos.

## Usa Spec Driven Design

Basado en /spec y /spec-impl

Siguiendo las buenas practicas recomendadas aquí:
https://github.com/Klerith/fernando-skills

## Skills usadas

```bash
npx skills@latest add Klerith/fernando-skills
```

## Commands

```bash
npm run dev        # dev server, http://localhost:3000
npm run build      # production build
npm run start      # serve the build
npm run lint       # ESLint (build does not lint)
npx tsc --noEmit   # type check
```

No test framework is configured.

`npm run lint` currently also lints the design templates under `public/resources/` and fails on them. To check app code only: `npx eslint app`.