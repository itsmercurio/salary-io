# Salary.io

Aplicación base con [Next.js](https://nextjs.org) (**App Router**), **TypeScript** y **Tailwind CSS**. El nombre del paquete npm es `salary-io` (sin mayúsculas ni puntos), compatible con las reglas de publicación de npm; el producto se llama **Salary.io**.

## Estructura

| Carpeta / archivo | Uso |
|-------------------|-----|
| `app/` | Rutas, layouts y estilos globales (`globals.css`). |
| `components/` | Componentes de UI reutilizables. |
| `lib/` | Utilidades y código compartido sin JSX. |
| `data/` | Constantes, fixtures y datos estáticos. |
| `public/` | Activos estáticos servidos tal cual. |

El alias TypeScript `@/*` apunta a la raíz del proyecto (ver `tsconfig.json`).

## Requisitos

- **Node.js** 20.19+ o la versión recomendada por tu equipo (Next.js 16 puede advertir si la versión es antigua).

## Instalar dependencias

```bash
npm install
```

También puedes usar `pnpm install` o `yarn` si prefieres otro gestor; asegúrate de borrar `package-lock.json` si cambias de gestor para evitar conflictos.

## Ejecutar en local

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

## Build de producción

```bash
npm run build
npm run start
```

`npm run build` genera la salida optimizada; `npm run start` sirve el resultado en el puerto 3000 (útil para comprobar el build antes de desplegar).

## Lint

```bash
npm run lint
```

## Desplegar en Vercel

1. Sube el repositorio a GitHub, GitLab o Bitbucket.
2. En [Vercel](https://vercel.com), crea un proyecto importando ese repo.
3. Deja la configuración por defecto: **Framework Preset: Next.js**, comando de build `next build`, directorio raíz el de este proyecto.

No hace falta archivo `vercel.json` para un despliegue estándar.

## Referencias

- [Documentación Next.js](https://nextjs.org/docs)
- [Despliegue en Vercel](https://nextjs.org/docs/app/building-your-application/deploying)
