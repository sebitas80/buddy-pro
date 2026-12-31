# Contributing · Contribuir

## English

Thanks for helping. The easiest ways in:

- **Add a language.** Every word the person reads is in `hooks/texts.ts`, one table per language (English and Spanish so far). Copy a table, translate it, add its code to `Lang` and to the `language` options in `.claude-plugin/plugin.json`, and teach `langOf` to recognise it.
- **Report a bug.** Open an issue with what you typed, what you expected, and what happened. Text shown in grey under the message after a failure helps a lot.
- **Suggest an idea.** New voices for reactions, more hatch scenes, species hints, anything.

To try a change locally, run Claude Code with the folder loaded:

```
claude --plugin-dir /path/to/buddy-pro
```

Check it before sending: `claude plugin validate /path/to/buddy-pro` and `claude plugin test /path/to/buddy-pro`.

## Español

Gracias por ayudar. Las formas más fáciles de empezar:

- **Añadir un idioma.** Todo el texto que se lee está en `hooks/texts.ts`, una tabla por idioma (de momento español e inglés). Copia una tabla, tradúcela, añade su código a `Lang` y a las opciones de `language` en `.claude-plugin/plugin.json`, y enseña a `langOf` a reconocerlo.
- **Reportar un error.** Abre un issue con lo que escribiste, lo que esperabas y lo que pasó. El texto gris bajo el mensaje tras un fallo ayuda mucho.
- **Proponer una idea.** Voces nuevas para las reacciones, más escenas de nacimiento, lo que se te ocurra.

Para probar un cambio en local, abre Claude Code con la carpeta cargada:

```
claude --plugin-dir /ruta/a/buddy-pro
```

Compruébalo antes de enviarlo: `claude plugin validate /ruta/a/buddy-pro` y `claude plugin test /ruta/a/buddy-pro`.
