---
name: nueva-propuesta
description: Arma la web de propuesta de un prospecto de cualquier rubro (transporte, salud, comercio, eventos, servicios…) como una subruta /<slug> de este sitio, a partir de su email, dominio o nombre en machine-gun-api. Usar cuando alguien respondió con interés a una campaña (p. ej. Dos Puertas) y hay que mostrarle cómo quedaría su web, o cuando se pide "armar/generar la web/propuesta de <empresa>".
---

# Nueva propuesta

Cada prospecto tiene **tres diseños** en `/<slug>/1`, `/2` y `/3`, con un
selector para compararlos; `/<slug>` no tiene página y redirige a `/1`. La
home redirige a www.visual-magnet.com.

Los datos viven en dos archivos:

- `clients/<slug>.ts` — lo verificado de la empresa (servicios, mapa de
  rutas, contacto…) + sus logos en `public/clients/<slug>/`. El tipo `Client`
  en `lib/client.ts` documenta cada campo: leelo antes de escribir.
- `variants/<slug>/spec.ts` — cómo se ve en los tres diseños compartidos
  (`variants/shared/`: Panorama, claro y editorial; Cotizador, oscuro con la
  solicitud de cotización como hero; Recorrido, el viaje de la carga con el
  scroll): paletas, tipografía, datos clave, la pieza central, los campos del
  cotizador y las paradas del recorrido. El tipo `Spec` en
  `variants/shared/spec.ts` los documenta.

Ningún diseño asume un rubro. Si los compartidos no le quedan a la empresa
(p. ej. Transportes K, una agencia de viajes a conciertos), se hacen tres a
mano en `variants/<slug>/` (ver 6b).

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

- **Qué hacen de verdad**: servicios o productos, a quién le venden, dónde
  operan, diferenciales verificables (años, certificaciones, reseñas).
- **Si hay una segunda audiencia real** además del cliente: operadores para
  una flota que contrata, personal para una clínica, socios, distribuidores,
  miembros. Esto decide la segunda puerta (ver 5).
- **Su vocabulario**: cómo nombran sus cosas (eso alimenta los textos y el
  hero de palabras).
- **Logo**: la mejor versión disponible (SVG o PNG con transparencia antes que
  JPG). Descargala a `assets/clients/<slug>/logo.<ext>`. Antes de descargar,
  decile al usuario qué archivo y de dónde.
- **Contacto público**: teléfono, email, dirección.

Si la web no carga o no tiene casi nada, usá lo de Google Maps (paso 1) y lo
que digan sus respuestas, y avisá al usuario que el contenido es más genérico.

## 3. Crear el cliente

```
npm run new-client -- "<Nombre comercial>" --locale es [--map] [--join]
```

- `--map`: el hero es un mapa de sus rutas o sedes (ver 4).
- `--join`: agrega la segunda puerta.
- Idioma por país: México y Latinoamérica → `es` (`lang: "es-MX"`, etc.);
  EE. UU./Canadá → `en`.

**Regla de la URL:** el slug es el nombre de la empresa tal como lo escribe
ella, con `_` en lugar de espacios: `Transportes DASA` → `/Transportes_DASA`,
`MN Trucking` → `/MN_Trucking`, `BrokerMx` → `/BrokerMx`. Sin sufijo legal
(S.A. de C.V., LLC…), sin acentos ni símbolos (`Clínica Sonrisa & Co` →
`Clinica_Sonrisa_Co`). Por eso el nombre que le pasás a `new-client` es el
nombre comercial con sus mayúsculas, no la razón social completa. El script
arma el slug con esta regla y `check:clients` frena el build si no la cumple.
Si se tipea en minúsculas, redirige solo (`/transportes_dasa`). Si ya existe
un cliente con ese nombre, el script lo avisa: preguntale al usuario cómo
distinguirlos (p. ej. agregando la ciudad).

Después generá los logos y copiá en el archivo el tamaño:

```
npm run build:brand -- <slug>
```

Revisá los logos generados (sobre blanco y la silueta sobre oscuro):

- Logo blanco (pensado para fondo oscuro): el script ya genera una versión
  oscura para el header blanco.
- Logo tipo placa (arte sobre su propio fondo de color, p. ej. REF): poné
  `logo.onDark: "original"` para que sobre el hero no se vea como un bloque
  blanco.
- Logo que solo existe como SVG en la página (p. ej. Lites): copiá el SVG,
  pasalo a colores oscuros y guardalo como `logo.svg`.

## 4. Dirección visual (con la skill `frontend-design`)

Antes de escribir contenido, cargá la skill `frontend-design`
(`.claude/skills/frontend-design/`) y aplicá su proceso a este cliente: qué es
lo más característico de su mundo, para quién es la página y cuál es su
trabajo. Con eso, escribí un plan corto (en el chat, no en el repo) y revisalo
contra lo que la skill marca como genérico antes de elegir:

- **Color** (`theme.accent`): el de su marca, que imprime `build:brand` o su
  web. La escala se deriva sola (`lib/theme.ts`). Si el logo es monocromo, el
  color principal de su web.
- **Tipografía** (`theme.type`), según el rubro y no por costumbre:
  - `geist`: neutra y técnica (logística, software, servicios)
  - `industrial`: grotesca ancha y pesada (industria, construcción, maquinaria)
  - `poster`: condensada de cartel (eventos, deportes, vida nocturna)
  - `friendly`: cercana, con carácter (comida, comercio, educación, negocio
    familiar)
  - `elegant`: serif refinada (belleza, moda, hotelería, bodas)
  - `editorial`: serif cálida (salud, legal, consultoría, inmobiliaria)
- **Hero** (`hero.media`):
  - `kind: "map"`: cuando el negocio se define por lugares (transporte,
    viajes, reparto, sucursales). Usá solo lugares que la empresa nombra, con
    lat/lon reales; si una ruta no tiene ciudad concreta, una etiqueta genérica
    verdadera ("Interior de México"). `side` ubica cada etiqueta para que no se
    pisen ni se corten en móvil; `minSpan` acerca el mapa cuando todo está a
    pocos cientos de km (Transportes K usa 3.2).
  - `kind: "words"`: para cualquier otro rubro. 4 a 8 términos cortos de su
    propio mundo (sus servicios, sus productos, sus barrios), de una a tres
    palabras cada uno. Nada de "Calidad" o "Excelencia": tiene que ser algo
    que solo diría esa empresa.
  - `kind: "video"`: solo si hay un clip hecho para ese cliente (como
    Reliance, que tiene su logo en el tráiler).

Gastá la audacia en un solo lugar: el hero. El resto de la página se mantiene
sobrio.

## 5. Escribir el contenido

Completá todos los `TODO` de `clients/<slug>.ts`. Tomá como referencia de
tono y largo un cliente parecido ya hecho (`clients/*.ts`).

**Reglas:**

- **No inventes datos verificables.** Nada de años, cantidades,
  certificaciones, precios, clientes ni cifras que no salgan de su web, de
  Google o de su respuesta. Si no se sabe, escribí el beneficio sin el número.
- **Las palabras son del rubro.** Rótulos del hero (`panels[].label`,
  `closing.label`), `services.eyebrow` y los textos fijos que no encajen
  (`labels`, sobre `lib/i18n.ts`) se adaptan al negocio. Ejemplos:
  Transportes K, pasajeros: "Destinos", "Cartelera", "Apartar mi lugar";
  BrokerMx, aduanas: "Consulta gratuita"; una flota: "Cotizar envío".
- **Las dos puertas**: el cierre del hero trae el botón del cliente
  (`labels.quote`) y, con `join`, el de la segunda audiencia (`join.cta`).
  Toda la página tiene que dejarle claro a cada uno cómo dar el paso.
- **`join` solo si esa audiencia existe de verdad.** Una flota con camiones
  propios que contrata → operadores. Brokers, forwarders y agencias
  aduanales no contratan operadores: sin `join`. El formulario es nombre,
  teléfono y un campo propio (`join.form.field`: "Años de experiencia",
  "Especialidad", "Ciudad"…).
- Español del país del cliente. Para México: "operador" (no "chofer"),
  "cotización", tuteo como en los textos fijos (`lib/i18n.ts`).
- `services.items`: entre 3 y 6, sus servicios reales. `feature`: el que
  sostiene a los demás.
- `contact.details`: tres filas con datos públicos (dirección, teléfono,
  horario o cobertura). Los botones no llaman ni mandan mails: es una vista
  previa.
- `hero.eyebrow`: "Ciudad, Estado — País". `footerLocation`: "Ciudad, Estado."
- `seo.title` / `description`: como los escribiría la empresa.

## 6. Verificar

```
npm run check:clients
npm run build
```

`check:clients` corre también antes de cada build: falla si queda un `TODO`,
falta un logo o el cliente no está registrado. Así un cliente a medias no
puede llegar a producción.

Levantá el dev server (`preview_start` con `trucking-dev`) y revisá
`/<slug>/1`, `/2` y `/3` en escritorio y en móvil (375 px), con capturas:
logo legible en fondo claro y oscuro, etiquetas del mapa adentro del recuadro,
el cotizador pasando la ruta o el servicio elegido a la solicitud, la
tipografía elegida en títulos, contraste del color, sin scroll horizontal (un
logo muy ancho lo provoca), que `/<slug>` redirija a `/1` y `/` a
visual-magnet.com. Como pide `frontend-design`: mirá el resultado y sacá lo
que sobre.

## 6b. Los tres diseños

Creá `variants/<slug>/spec.ts` partiendo del de una empresa parecida
(`Transportes_DASA` para flota propia, `REF_Logistics` para un bróker sin
ciudades, `BrokerMx` para aduanas, `Reliance_Express` en inglés) y registralo
en `variants/list.ts` (`SHARED`) y en `SHARED_SPECS` de `variants/index.ts`.
Solo datos del cliente: `fromClient()` copia los verificados; lo nuevo
(datos clave, paradas, opciones del cotizador) sale de lo que la empresa dice.

- Paletas: una por diseño, la del Panorama clara y las otras dos oscuras en
  tonos distintos (no casi negro con un acento ácido). El color de marca va
  en botones y una sola banda.
- Pieza central del Panorama: `map` si nombra rutas o sedes, `image` si hay
  una foto propia, `index` (su vocabulario) si no.
- Cotizador: `lanes` solo si la empresa nombra rutas; si no, el campo
  `servicio` con los títulos exactos de sus servicios hace que la lista
  cotice servicios.

Para diseños hechos a mano (como `variants/Transportes_K/`: galería,
boleto, ruta), cada uno es un componente + `.module.css` registrado en
`variants/list.ts` y `PAGES` de `variants/index.ts`:

- Las tres salen de `frontend-design`: un plan por variante (paleta,
  tipografía, layout en ASCII, qué es lo memorable) escrito como comentario
  arriba del componente, revisado contra los defaults genéricos antes de
  codear.
- Cada una parte de **un objeto o vivencia distinta del mundo del cliente**
  (en TK: la galería de recintos, el boleto, el viaje de noche), no de
  cambiar colores sobre la misma estructura. Distinta paleta, tipografía,
  layout y un solo momento de movimiento.
- Que se vean profesionales: lo que no gustó en TK fue un cartel con muchos
  colores y tipografía de cartel, una serif blanda con un sol ilustrado, y
  una lista de filas iguales. Lo que funcionó: una sola paleta sobria con el
  color de marca solo en acciones, fotos reales con el mismo tratamiento, y
  una sans firme.
- **Cada diseño lleva imágenes.** Una página sin fotos se ve plana y genérica
  (fue la crítica a la primera tanda de diseños compartidos). Por cada
  empresa, entre 3 y 5 fotos de su mundo: su flota, sus bodegas, sus
  puertos, su ciudad, su producto.
  - Primero las suyas: fotos de su propia web (sus camiones, su gente
    trabajando, sus instalaciones). Son las que más identidad dan.
  - Después, fotos libres: Unsplash (uso comercial sin crédito obligatorio;
    se busca en el navegador integrado y se descarga de
    `images.unsplash.com/photo-…?w=1800`) o Wikimedia Commons (con crédito
    visible). Elegí desde una hoja de miniaturas, no a ciegas.
  - Antes de descargar, pasale al usuario la lista: qué foto, qué muestra,
    de dónde, licencia, peso aproximado. Una foto por empresa, sin repetir
    entre empresas. Nada de primeros planos de personas ni marcas ajenas
    protagonistas (un avión de otra aerolínea en primer plano, mejor no).
  - Confirmá qué muestra antes de rotularla: una montaña no es "Monterrey"
    hasta que la reconocés (Cerro de la Silla).
  - Pasalas a WebP de 1600 px con `sharp` en
    `public/clients/<slug>/photos/` (o `venues/`, etc.).
- **Fotos con su logo.** Cuando una foto muestra una superficie lisa de su
  mundo (la caja de un tráiler, la pared de una bodega, una etiqueta, un
  contenedor), poné el logo de la empresa encima con
  `variants/shared/branded-photo.tsx`: ubica el logo con posición, tamaño y
  perspectiva en CSS, con un fundido para que parezca impreso. Es la forma
  más rápida de que el prospecto se vea a sí mismo en la página. Ajustalo
  mirando capturas hasta que la perspectiva coincida; si no coincide, no lo
  uses (un logo flotando se ve peor que ninguno).
- Mismos datos reales en las tres: nada de fechas, precios ni artistas que
  la empresa no publicó. Los formularios no envían: muestran qué pasaría.
- Responsive desde 375 px, foco visible, `prefers-reduced-motion`.
- Verificá cada una en escritorio y móvil con capturas, como en el paso 6.

## 7. Publicar

Se trabaja en `main`: cada push a `main` despliega. Hacé commit de
`clients/<slug>.ts`, `clients/index.ts`, `assets/clients/<slug>/` y
`public/clients/<slug>/`. **Pedile confirmación al usuario antes del push.**

Al final dale al usuario:

- la URL `https://trucking-gilt.vercel.app/<slug>` (o el dominio propio, si
  ya se configuró)
- un borrador corto de respuesta al prospecto en su idioma, en base a lo que
  pidió (no lo envíes vos)
- qué datos quedaron genéricos porque no se encontraron
