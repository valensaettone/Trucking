---
name: nueva-propuesta
description: Arma la web de propuesta de un prospecto de transporte (una subruta /<slug> de este sitio) a partir de su email, dominio o nombre en machine-gun-api. Usar cuando alguien respondió con interés a una campaña (p. ej. Dos Puertas) y hay que mostrarle cómo quedaría su web, o cuando se pide "armar/generar la web/propuesta de <empresa>".
---

# Nueva propuesta

Cada prospecto es un archivo `clients/<slug>.ts` + sus logos en
`public/clients/<slug>/`. El sitio publica una página estática por cliente en
`/<slug>`; la home redirige a www.visual-magnet.com. El tipo `Client` en
`lib/client.ts` documenta cada campo: leelo antes de escribir.

Argumento: email, dominio o nombre de la empresa (lo que el usuario pase).

## 1. Datos del lead

```
npm run lead -- <email | dominio | nombre>
```

Solo lectura contra la base de machine-gun-api (tiene que estar en
`../machine-gun-api` con su `.env`). Devuelve nombre, teléfono, dirección,
web, rating, contactos y las respuestas a campañas. Si hay varios lugares,
confirmá con el usuario cuál es.

Leé la respuesta del prospecto: qué pidió y qué aclaró. Si `text` viene vacío,
la respuesta no quedó guardada; pedile al usuario el texto o seguí sin ella.

## 2. Su web actual

Abrí la web del lead (`website`) en el navegador integrado y sacá:

- **Qué hacen de verdad**: servicios, tipo de carga, rutas/cobertura
  (local, nacional, transfronterizo MX–US), equipo (caja seca, refrigerado,
  plataforma…), certificaciones (C-TPAT, OEA, ISO), años de operación.
- **Si tienen flota propia y contratan operadores.** Esto decide la sección
  de operadores (ver 4).
- **Logo**: la mejor versión disponible (SVG o PNG con transparencia antes que
  JPG). Descargala a `assets/clients/<slug>/logo.<ext>`. Antes de descargar,
  decile al usuario qué archivo y de dónde.
- **Contacto público**: teléfono, email, dirección de la oficina.

Si la web no carga o no tiene casi nada, usá lo de Google Maps (paso 1) y lo
que digan sus respuestas, y avisá al usuario que el contenido es más genérico.

## 3. Crear el cliente

```
npm run new-client -- "<Nombre comercial>" --locale es        # o en
npm run new-client -- "<Nombre comercial>" --locale es --no-drivers
```

Idioma por país: México y Latinoamérica → `es` (`lang: "es-MX"`, etc.);
EE. UU./Canadá → `en`. Anotá el slug que imprime: es la URL.

Después generá los logos y copiá en el archivo el tamaño y elegí el color:

```
npm run build:brand -- <slug>
```

`theme.accent` = el color de marca dominante que imprime el script (o el de
su web). La escala completa se deriva sola (`lib/theme.ts`). Si el logo es
monocromo, usá el color principal de su web.

Revisá los logos generados (sobre blanco y la silueta sobre oscuro):

- Logo blanco (pensado para fondo oscuro): el script ya genera una versión
  oscura para el header blanco.
- Logo tipo placa (arte sobre su propio fondo de color, p. ej. REF): poné
  `logo.onDark: "original"` para que sobre el hero no se vea como un bloque
  blanco.
- Logo que solo existe como SVG en la página (p. ej. Lites): copiá el SVG,
  pasalo a colores oscuros y guardalo como `logo.svg`.

## 4. El hero

`hero.media` casi siempre es un **mapa** (`kind: "map"`): se dibujan las rutas
de la empresa a medida que se hace scroll. Usá solo lugares que la empresa
nombra (su web, Maps, su respuesta): su base (`base: true`) y sus destinos,
con lat/lon reales. Si una ruta no tiene ciudad concreta, usá una etiqueta
genérica verdadera ("Interior de México", "Puerto · Golfo").

- `side` ubica cada etiqueta para que no se pisen ni se corten en móvil.
- `minSpan` acerca el mapa cuando todo está a pocos cientos de km
  (Transportes K usa 3.2).
- `kind: "video"` solo si hay un clip hecho para ese cliente (como
  Reliance, que tiene su logo en el tráiler).

## 5. Escribir el contenido

Completá todos los `TODO` de `clients/<slug>.ts`. Tomá como referencia de
tono y largo `clients/reliance-express.ts`.

**Reglas:**

- **No inventes datos verificables.** Nada de años, cantidad de camiones,
  certificaciones, sueldos, clientes ni cifras que no salgan de su web, de
  Google o de su respuesta. Si no se sabe, escribí el beneficio sin el número
  ("pago semanal" solo si lo dicen; si no, "pago puntual y claro").
- **Las dos puertas**: el cierre del hero ya trae "Cotizar envío" y, con
  `drivers`, "Postúlate como operador". Toda la página tiene que dejarle claro
  al cliente cómo pedir una cotización y al operador cómo postularse.
- **`drivers` solo para flotas con camiones propios que contratan.** Brokers,
  forwarders, agentes aduanales y 3PL sin camiones (p. ej. REF Logistics,
  BrokerMx) van con `--no-drivers`.
- Español de México para clientes mexicanos: "operador" (no "chofer"),
  "caja seca", "tractocamión", "cotización", tuteo como en los textos fijos
  (`lib/i18n.ts`).
- `services.items`: entre 3 y 6, sus servicios reales. `feature`: el que
  sostiene a los demás (seguridad, rastreo 24/7, cruce fronterizo…).
- `contact.details`: tres filas con datos públicos (oficina, teléfono,
  cobertura). Los botones no llaman ni mandan mails: es una vista previa.
- `hero.eyebrow`: "Ciudad, Estado — País". `footerLocation`: "Ciudad, Estado."
- `seo.title` / `description`: como los escribiría la empresa.
- `labels`: cambia los textos fijos de `lib/i18n.ts` cuando no encajan con el
  negocio (Transportes K, pasajeros: "Apartar mi lugar" en vez de "Cotizar
  envío"; BrokerMx: "Consulta gratuita").

## 6. Verificar

```
npm run check:clients
npm run build
```

`check:clients` corre también antes de cada build: falla si queda un `TODO`,
falta un logo o el cliente no está registrado. Así un cliente a medias no
puede llegar a producción.

Levantá el dev server (`preview_start` con `trucking-dev`) y revisá
`/<slug>` en escritorio y en móvil (375 px): logo legible sobre el hero y
sobre el header blanco, el mapa al final del hero (todas las etiquetas
adentro de la pantalla y sin pisarse con el texto), contraste del color,
sin scroll horizontal, menú móvil, y que `/` redirija a visual-magnet.com.

## 7. Publicar

Se trabaja en `main`: cada push a `main` despliega. Hacé commit de
`clients/<slug>.ts`, `clients/index.ts`, `assets/clients/<slug>/` y
`public/clients/<slug>/`. **Pedile confirmación al usuario antes del push.**

Al final dale al usuario:

- la URL `https://<dominio del sitio>/<slug>`
- un borrador corto de respuesta al prospecto en su idioma, en base a lo que
  pidió (no lo envíes vos)
- qué datos quedaron genéricos porque no se encontraron
