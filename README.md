# Webs de propuesta para prospectos

Un sitio Next.js que publica una web de propuesta por prospecto, de cualquier
rubro, en `/<Nombre_de_la_empresa>` (espacios como `_`, p. ej.
`/Transportes_DASA`). La home redirige a www.visual-magnet.com y ninguna página
se indexa. Cada push a `main` despliega (producción:
https://trucking-gilt.vercel.app). El repo se llama `Trucking` porque empezó
con empresas de transporte, pero nada en las páginas asume un rubro.

## Cómo está armado

- `clients/<slug>.ts` — todo el contenido de un cliente, incluidos los rótulos
  que dependen del negocio (tipo en `lib/client.ts`). `clients/index.ts` los
  registra; cada uno es una página estática.
- `public/clients/<slug>/` — logos e íconos, generados desde
  `assets/clients/<slug>/logo.*`.
- Hero, según el cliente:
  - `map`: un mapa real de sus rutas o sedes que se dibuja con el scroll
    (`app/components/route-map.tsx`, se proyecta al compilar);
  - `words`: tipografía gigante con el vocabulario del cliente, que se
    desliza con el scroll (`app/components/word-field.tsx`). Sirve para
    cualquier rubro;
  - `video`: un clip hecho para ese cliente en `public/video/<nombre>/`
    (solo Reliance).
- Segunda puerta opcional (`join`): operadores, personal, socios… con su
  propio formulario.
- `lib/theme.ts` — deriva la paleta desde un color de marca y aplica una de
  las tipografías de `lib/fonts.ts` (`theme.type`).
- `lib/i18n.ts` — textos fijos neutros en `es` y `en`; cada cliente los
  ajusta con `labels`.

- `variants/<slug>/` — diseños alternativos hechos a medida para una
  empresa, en `/<slug>/1`, `/2` y `/3` (registrados en
  `variants/list.ts`). Esas empresas no tienen página en la raíz: `/<slug>`
  redirige a `/<slug>/1`. Hoy: Transportes K.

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
