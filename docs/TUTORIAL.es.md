# Tutorial: tu primer buddy

[English](TUTORIAL.md) · **Español**

Te lleva desde la instalación hasta un buddy que te responde. Son unos cinco minutos.

## 1. Instalar

En una sesión de Claude Code en la terminal:

```
/plugin install buddy-pro --marketplace sebitas80/buddy-pro
```

Responde `y` y elige el ámbito de usuario. Si en el paso siguiente sale `Unknown command`, ejecuta `/reload-plugins`.

Comprueba que funcionó: escribe `/buddy-pro` y el autocompletado muestra `/buddy-pro`, `/buddy-pro-new`, `/buddy-pro-use`, `/buddy-pro-delete`, `/buddy-pro-pet`, `/buddy-pro-none` y `/buddy-pro-help`.

## 2. Crear un buddy

```
/buddy-pro un dragón pequeño hecho de cristal
```

Se abre un panel y empieza el nacimiento:

1. Un huevo rueda desde la izquierda, en la nieve, en una playa, de noche o junto a un volcán, según tus palabras. Se bambolea. Sigue bamboleándose mientras el modelo dibuja tu buddy, lo que tarda unos segundos.
2. Cuando el dibujo está listo, la bola se agrieta. El brillo sube una rareza por golpe (común, poco común, raro, épico, legendario) y se detiene en la que le tocó a tu buddy.
3. La tapa se levanta, dos ojos miran alrededor y la bola estalla.
4. Tu buddy salta fuera. Aparecen las estrellas una a una, y luego su nombre y su rareza.

Solo el aspecto sale de tus palabras. Prueba descripciones detalladas: *"un zorro samurái con un paraguas de papel y una katana"* le da más material al dibujo que *"un zorro"*, y más detalle sube el puntaje de rareza.

> Si creas un buddy mientras otro está naciendo, responde "Espera: ya hay un buddy naciendo". Espera a que termine el primero.

## 3. Conocerlo

Cuando termina el nacimiento:

- El buddy aparece a la derecha de tu barra de texto, con su nombre debajo en el color de su rareza.
- La barra de estado, donde sale el modo, dice `buddy-pro: <nombre> · <rareza>`.
- Escribe algo. Al rato aparece una burbuja sobre la barra con una frase sobre lo que escribiste.

Si no ves ningún buddy junto a la barra, quizá la ventana es muy estrecha. Ensánchala o usa el diseño a pantalla completa.

## 4. Abrir el menú

```
/buddy-pro
```

El panel muestra tu buddy activo con su dibujo, sus cinco stats y su barra de detalle, y debajo:

- **Acariciar**: suben corazones y tu buddy responde.
- **Tus buddies**: una fila por cada uno, con un botón para elegirlo y un botón **Borrar**.
- **Ninguno**: sin buddy junto a la barra.
- **Borrar todos**: borra todo.
- **Comandos**: la lista completa de comandos.

La interfaz sigue tu idioma (español o inglés). Mira [Idioma](../README.es.md#idioma) para elegirlo tú.

## 5. Elegir entre buddies

Pulsa la fila de un buddy en el menú, o usa su número:

```
/buddy-pro-use 2
```

El número es su lugar en la lista del menú. El buddy más nuevo es el último.

## 6. Borrar buddies

En el menú, pulsa **Borrar** junto a un buddy. El botón cambia a **¿Seguro? Pulsa otra vez**. Púlsalo de nuevo en cuatro segundos para borrar, o espera y se desarma solo.

Desde la línea de comandos:

```
/buddy-pro-delete 3
/buddy-pro-delete all
```

`all` te pide confirmar. Ejecuta la línea que imprime, `/buddy-pro-delete all yes`, para borrar todos los buddies. Borrar no se puede deshacer.

## 7. Acariciarlo o despedirlo

```
/buddy-pro-pet
/buddy-pro-none
```

`/buddy-pro-none` quita el buddy de la barra y limpia la línea de estado. Se queda quitado en las sesiones futuras hasta que elijas uno con `/buddy-pro-use` o el menú, o crees uno nuevo.

## 8. Cómo salió la rareza

Abre el menú y mira las barras:

- Cinco stats, cada una de 1 a 100, tiradas por el código del plugin.
- **Detalle**, de 0 a 20, medido del dibujo.

`puntaje = redondeo(media de las stats × 0,8 + detalle)`. Los umbrales de rareza son 45 (poco común), 58 (raro), 70 (épico) y 82 (legendario). Nada de lo que escribas en una descripción puede cambiar las stats.

## Si algo falla

| Problema | Qué hacer |
| --- | --- |
| `Unknown command: /buddy-pro` | Ejecuta `/reload-plugins`. Si sigue, reinicia Claude Code. |
| No hay buddy junto a la barra | Ensancha la ventana, comprueba que no ejecutaste `/buddy-pro-none` y elige uno en el menú. |
| El buddy nunca habla | Se calla cuando no tiene nada que decir. También se salta un comentario mientras el anterior sigue en marcha. |
| Un dibujo salió roto o cortado | Créalo otra vez con la misma descripción, o bórralo. |
| Atascado en "ya hay un buddy naciendo" | Espera a que termine el nacimiento. Si nunca termina, ejecuta `/reload-plugins`. |

## Siguiente

- El [README](../README.es.md) tiene la referencia completa y las notas de coste y privacidad.
- ¿Encontraste un error o quieres traducir la interfaz? Abre un issue o un pull request en el repositorio.
