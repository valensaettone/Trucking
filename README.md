# Webs de propuesta para prospectos

Un sitio Next.js que publica una web de propuesta por prospecto, de cualquier
rubro, en `/<Nombre_de_la_empresa>` (espacios como `_`, p. ej.
`/Transportes_DASA`). La home redirige a www.visual-magnet.com y ninguna página
se indexa. Cada push a `main` despliega (producción:
https://trucking-gilt.vercel.app). El repo se llama `Trucking` porque empezó
con empresas de transporte, pero nada en las páginas asume un rubro.

## Cómo está armado

Cada empresa se publica como tres diseños en `/<slug>/1`, `/2` y `/3`, con un
selector abajo a la derecha que avisa cada 40 s que hay más propuestas.
`/<slug>` no tiene página: redirige a `/<slug>/1` (`proxy.ts`, que también
corrige mayúsculas).

- `clients/<slug>.ts` — lo verificado de la empresa (tipo en
  `lib/client.ts`), registrado en `clients/index.ts`. Logos e íconos en
  `public/clients/<slug>/`, generados desde `assets/clients/<slug>/logo.*`.
- `variants/shared/` — los tres diseños compartidos: Panorama (claro,
  editorial, con mapa de rutas, foto o vocabulario), Cotizador (oscuro, la
  solicitud de cotización como hero) y Recorrido (el viaje de la carga con el
  scroll). Cada empresa los llena con `variants/<slug>/spec.ts`.
- `variants/Transportes_K/` — tres diseños hechos a mano (galería, boleto,
  ruta), con fotos de Wikimedia Commons acreditadas.
- `variants/list.ts` / `variants/index.ts` — qué variantes tiene cada
  empresa y con qué páginas; `app/[slug]/[variant]` las publica.

## Nuevo cliente

En Claude Code: `/nueva-propuesta <email | dominio | empresa>`
(`.claude/skills/nueva-propuesta/SKILL.md`). Usa la skill `frontend-design`
de Anthropic (`.claude/skills/frontend-design/`) para la dirección visual. A
mano:

```bash
npm run lead -- <email | dominio | empresa>    # datos de machine-gun-api (solo lectura)
npm run new-client -- "<Empresa>" --locale es  # --map: hero de mapa; --join: segunda puerta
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
partes del clip de 10 s; los heroes de mapa y de palabras usan los mismos
tiempos.
