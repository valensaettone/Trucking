# Trucking — webs de propuesta para prospectos

Un sitio Next.js que publica una web de propuesta por prospecto de transporte
en `/<slug>`. La home redirige a www.visual-magnet.com y ninguna página se
indexa. Cada push a `main` despliega.

## Cómo está armado

- `clients/<slug>.ts` — todo el contenido de un cliente (tipo en `lib/client.ts`).
  `clients/index.ts` los registra; cada uno es una página estática.
- `public/clients/<slug>/` — logos e íconos, generados desde
  `assets/clients/<slug>/logo.*`.
- Hero: un mapa real de las rutas del cliente que se dibuja con el scroll
  (`app/components/route-map.tsx`, se proyecta al compilar), o un video hecho
  para ese cliente en `public/video/<nombre>/` (solo Reliance).
- `lib/theme.ts` — deriva toda la paleta desde un color de marca.
- `lib/i18n.ts` — textos fijos de la interfaz en `es` y `en`.

## Nuevo cliente

En Claude Code: `/nueva-propuesta <email | dominio | empresa>`
(`.claude/skills/nueva-propuesta/SKILL.md`). A mano:

```bash
npm run lead -- <email | dominio | empresa>    # datos de machine-gun-api (solo lectura)
npm run new-client -- "<Empresa>" --locale es  # --no-drivers si no tiene flota propia
npm run build:brand -- <slug>                  # logos + candidatos de color
# completar clients/<slug>.ts
npm run check:clients && npm run build
```

`check:clients` corre antes de cada build y lo frena si a un cliente le falta
contenido (`TODO`), logos o, si usa video, el clip.

## Clip del hero (opcional)

```bash
npm run encode:hero -- <nombre> <video-fuente>
```

Lo recodifica con todos los cuadros como keyframes para que el scroll pueda
mover el video sin trabarse. Los textos del hero están sincronizados con las
partes del clip de 10 s: recorrido por el tráiler, se abren las puertas,
interior, salida al patio.
