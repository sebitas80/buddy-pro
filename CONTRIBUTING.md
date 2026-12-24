# Contributing · Contribuir

## English

Thanks for helping. The easiest ways in:

- **Translate the interface.** The menu, messages and the buddies' lines are in Spanish. Everything lives in `hooks/register.tsx`: the `COMMANDS` and `HELP` text, the `REACTIONS` and `LINES` tables, and the strings in the menu. A pull request that adds English (or any language) is very welcome.
- **Report a bug.** Open an issue with what you typed, what you expected, and what happened. Text shown in grey under the message after a failure helps a lot.
- **Suggest an idea.** New voices for reactions, more hatch scenes, species hints, anything.

To try a change locally, run Claude Code with the folder loaded:

```
claude --plugin-dir /path/to/buddy-pro
```

Check it before sending: `claude plugin validate /path/to/buddy-pro`.

## Español

Gracias por ayudar. Las formas más fáciles de empezar:

- **Traducir la interfaz.** El menú, los mensajes y las frases de los buddies están en español. Todo está en `hooks/register.tsx`: los textos `COMMANDS` y `HELP`, las tablas `REACTIONS` y `LINES`, y los textos del menú. Un pull request que añada inglés (u otro idioma) es muy bienvenido.
- **Reportar un error.** Abre un issue con lo que escribiste, lo que esperabas y lo que pasó. El texto gris bajo el mensaje tras un fallo ayuda mucho.
- **Proponer una idea.** Voces nuevas para las reacciones, más escenas de nacimiento, lo que se te ocurra.

Para probar un cambio en local, abre Claude Code con la carpeta cargada:

```
claude --plugin-dir /ruta/a/buddy-pro
```

Compruébalo antes de enviarlo: `claude plugin validate /ruta/a/buddy-pro`.
