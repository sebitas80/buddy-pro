# buddy-pro

[English](README.md) · **Español**

[![Licencia: MIT](https://img.shields.io/badge/licencia-MIT-blue.svg)](LICENSE)
[![Estrellas](https://img.shields.io/github/stars/sebitas80/buddy-pro?style=social)](https://github.com/sebitas80/buddy-pro/stargazers)

Buddies personalizados para Claude Code. Describes una criatura con tus palabras, la ves nacer y se queda junto a la barra de texto, donde reacciona a lo que escribes y a lo que responde Claude.

- **Tú describes solo el aspecto.** La descripción únicamente dibuja el buddy. Palabras como "legendario" o "100 en todo" no cambian nada: las stats las tira el código del plugin.
- **La rareza se gana, no se pide.** Sale de las stats del buddy y de lo detallado que sea su dibujo.
- **Animación de nacimiento en cuatro escenas** (nieve, playa, noche, volcán): un huevo rueda, se bambolea, se agrieta una rareza a la vez, se asoma, estalla y el buddy salta bajo sus estrellas.
- **Un buddy junto a la barra de texto** que comenta tus mensajes y las respuestas de Claude, cada uno con una voz que depende de su stat más alta.
- **Se mueve y presta atención.** Junto a la barra parpadea o se balancea, y comenta las herramientas que usa Claude.
- **Un menú para elegir, borrar y acariciar** a tus buddies, y una línea en la barra de estado: `buddy-pro: Pikachu · Raro`.
- **Se guardan entre sesiones.** Hasta 50 buddies.
- **Español e inglés.** Sigue tu idioma solo.

> Es un plugin independiente. No es el `/buddy` oficial y no lo modifica.

## Cómo se ve

Un ejemplo inventado de un buddy junto a tu barra de texto, con su burbuja:

```
                                 ╭────────────────────────────────╮
                                 │ Ese test pasó... sospechoso.   │
                                 ╰────────────────────────────────╯
   /\_/\
  ( o.o )   ❯ corre los tests otra vez
   > ^ <
  Zorro ★★★
```

Y el nacimiento, golpe a golpe (el real está animado en un panel):

```
 rueda           se bambolea     se agrieta, sube el brillo   estalla y salta
  .-----.         .-----.         .-----.                       *  +  .
 (       )       (       )       ( /\/\  )                     /\_/\  ★ ★ ★
  '-----'         '-----'         '-----'                     ( o.o )  ¡Raro!
```

## Instalación

En una sesión de Claude Code en la terminal:

```
/plugin install buddy-pro --marketplace sebitas80/buddy-pro
```

Responde `y` a "Add marketplace?" y elige un ámbito (el de usuario lo deja en todas tus sesiones).

Desde una consola:

```
claude plugin install buddy-pro --marketplace sebitas80/buddy-pro
```

En la aplicación de escritorio, donde `/plugin` no funciona: pulsa **+** junto a la barra de texto, luego **Plugins**, **Add marketplace** con `sebitas80/buddy-pro`, y después **Add plugin**.

Si justo después de instalar `/buddy-pro` dice `Unknown command`, ejecuta `/reload-plugins` o reinicia Claude Code.

## Empezar

```
/buddy-pro un zorro de nieve con bufanda roja
```

El buddy nace en un panel y luego se queda junto a tu barra de texto. Escribe `/buddy-pro` sin nada más para abrir el menú.

Mira el [tutorial](docs/TUTORIAL.es.md) para un recorrido paso a paso.

## Comandos

Escribe `/buddy-pro` y el autocompletado los lista todos.

| Comando | Qué hace |
| --- | --- |
| `/buddy-pro` | Abre el menú: elegir, borrar y acariciar con botones, y la lista de comandos |
| `/buddy-pro <descripción>` | Crea un buddy (igual que `/buddy-pro-new`) |
| `/buddy-pro-new <descripción>` | Crea un buddy a partir de una descripción |
| `/buddy-pro-use <n>` | Elige qué buddy te acompaña. `n` es su número en el menú |
| `/buddy-pro-delete <n\|all>` | Borra el buddy `n`, o todos (pide `all yes` para confirmar) |
| `/buddy-pro-pet` | Acaricia a tu buddy |
| `/buddy-pro-none` | Quita el buddy de la barra hasta que elijas otro |
| `/buddy-pro-help` | Muestra esta lista |

Las palabras que nombran una acción (`help`, `list`, `delete`, `use`, `clear`...) nunca se toman como descripción. Para crear un buddy con una de ellas, usa `/buddy-pro-new`.

## Idioma

El menú, los mensajes y las frases de los buddies están en español e inglés. En `auto` (por defecto) buddy-pro usa el `language` configurado en Claude Code; si no hay ninguno, el idioma de tu sistema; y si no, inglés. Cualquier idioma que no sea español se muestra en inglés.

Para elegirlo tú, pon **Language / Idioma** en `es` o `en` en `/config`. Si cambias el idioma de Claude Code, ejecuta `/reload-plugins`.

## Especies y escenas

Sin descripción, `/buddy-pro-new` propone una criatura para cada escena. La escena sale de tus palabras:

| Escena | La sugieren |
| --- | --- |
| Nieve | nieve, hielo, invierno, pingüino, yeti, reno... |
| Playa | playa, mar, cangrejo, pez, pulpo, tortuga, ajolote... |
| Noche | noche, luna, estrella, búho, murciélago, gato, lobo, fantasma... |
| Volcán | volcán, lava, fuego, dragón, fénix, dinosaurio... |

Las palabras en inglés también sirven. Un lugar ("un gato en la playa") gana a una especie, y sin pistas la escena es al azar. Es solo decorado: nunca cambia las stats ni la rareza.

## Cómo sale la rareza

Cada buddy recibe cinco stats (Depurar, Paciencia, Caos, Sabiduría, Sarcasmo), cada una tirada de 1 a 100 por el código. Su **detalle** (0 a 20) se mide del propio dibujo: más caracteres distintos y más líneas puntúan más.

```
puntaje = redondeo(media de las cinco stats × 0,8 + detalle)
```

| Puntaje | Rareza |
| --- | --- |
| 82 o más | Legendario ★★★★★ |
| 70 a 81 | Épico ★★★★ |
| 58 a 69 | Raro ★★★ |
| 45 a 57 | Poco común ★★ |
| menos de 45 | Común ★ |

Un dibujo más rico ayuda, pero la suerte decide las stats. Describir una criatura más detallada (armadura, alas, dibujos) suele subir la parte del detalle.

## Reacciones

- Cuando envías un mensaje, el buddy lo lee y puede decir una frase corta con su propia voz, o quedarse callado.
- Cada dos turnos comenta la respuesta final de Claude, según lo que pediste.
- Su voz sigue sus stats: mucho Sarcasmo es seco y burlón, mucho Caos es travieso, mucha Sabiduría es calmada, mucha Paciencia es amable, mucho Depurar es agudo y técnico.
- Recuerda sus últimas cuatro frases para no repetirse.
- Cuando Claude ejecuta un comando, edita, lee, busca en la web o choca con un error, puede decir una frase fija. No llama al modelo, y espera un minuto entre frases (diez segundos entre errores).

Las reacciones corren en segundo plano y nunca retrasan tu mensaje. Si la llamada al modelo falla, el buddy usa frases simples por palabras clave o se calla.

### Coste y privacidad

- Crear un buddy es una llamada al modelo (Sonnet). Cada reacción es una llamada corta a Haiku. Aparecen en `/cost`.
- Una reacción envía al modelo los primeros 400 caracteres de tu mensaje y los primeros 700 de la respuesta de Claude. Usa la misma sesión y proveedor que el resto de Claude Code, y el plugin no envía nada a ningún otro sitio.
- Los buddies se guardan en el almacén propio del plugin, en tu máquina.

## Dónde se ve

El buddy aparece a la derecha de la barra de texto donde Claude Code tiene sitio (el diseño a pantalla completa de la terminal, o la pestaña Code de la aplicación de escritorio). La animación de nacimiento, el menú y las stats se abren en un panel. La barra de estado muestra `buddy-pro: <nombre> · <rareza>`.

## Límites

- Es un acompañante, no una herramienta: nunca edita archivos ni ejecuta comandos.
- Las reacciones del modelo ven tus mensajes y las respuestas finales de Claude. De las herramientas solo se mira el nombre y si falló, nunca su entrada ni el contenido de los archivos.
- La interfaz solo está en español e inglés. Añadir otro idioma es una buena primera contribución.
- El dibujo lo hace un modelo, así que la calidad varía. Prueba la misma descripción otra vez para obtener otro.
- Se guardan hasta 50 buddies; los más antiguos se descartan.

## Actualizar y quitar

```
claude plugin update buddy-pro
claude plugin uninstall buddy-pro
```

## Contribuir

Ideas, errores y traducciones son bienvenidos, mira [CONTRIBUTING.md](CONTRIBUTING.md). Si buddy-pro te sacó una sonrisa, una estrella en el repositorio ayuda a que otros lo encuentren.

## Licencia

MIT, ver [LICENSE](LICENSE).
