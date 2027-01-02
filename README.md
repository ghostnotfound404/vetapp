# Landing de VetApp

Landing en Vue 3 + Vite, prerenderizada para SEO.

```sh
npm install
npm run dev       # desarrollo
npm run build     # genera dist/ con HTML, robots.txt, llms.txt y pricing.md
npm run preview   # revisa el resultado
```

## Antes de publicar

Copia `.env.example` a `.env.production` y escribe el dominio en `VITE_SITE_URL`.
Sin él no se generan `canonical`, `og:image` ni `sitemap.xml`.

## Editar contenido

Precios, preguntas, teléfono y textos SEO están en `src/data/site.js`.
Los precios deben coincidir con `database/seeders/PlanSeeder.php` de vetapp-SaaS.

## Páginas legales

`/terminos/` y `/privacidad/` salen de `src/data/legal.js`. El Libro de Reclamaciones se enlaza con `VITE_LIBRO_URL`.
Es un borrador: conviene que lo revise un abogado.

## Analítica (Google Analytics 4)

1. Crea una propiedad GA4 y copia el ID de medición (`G-XXXXXXXXXX`).
2. Añade `VITE_GA_ID=G-XXXXXXXXXX` a `.env.production` y ejecuta `npm run build`.
3. En GA4, marca `generate_lead` como evento clave.

Sin ID no se carga nada ni aparece el aviso. Con ID, solo se mide si el visitante acepta.

| Evento | Cuándo | Parámetros |
|---|---|---|
| `page_view` | Cada página (automático) | — |
| `generate_lead` | Clic en WhatsApp, teléfono o correo | `method`, `location`, `plan` |
| `login_clicked` | Clic en «Iniciar sesión» | `location` |

Para verlos por parámetro, registra `method`, `location` y `plan` como dimensiones personalizadas.
Mide clics, no conversaciones ni ventas.
