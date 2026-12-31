# buddy-pro

**English** · [Español](README.es.md)

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Stars](https://img.shields.io/github/stars/sebitas80/buddy-pro?style=social)](https://github.com/sebitas80/buddy-pro/stargazers)

Custom buddies for Claude Code. Describe a creature in plain words, watch it hatch, and keep it next to your prompt box, where it reacts to what you type and to what Claude answers.

- **You describe the look, nothing else.** The description only draws the buddy. Words like "legendary" or "100 in everything" change nothing: stats are rolled by the plugin's code.
- **Rarity is earned, not asked for.** It comes from the buddy's stats plus how detailed its drawing is.
- **A hatch animation in four places** (snow, beach, night, volcano): an egg rolls in, wobbles, cracks one rarity at a time, peeks, bursts, and the buddy hops out under its stars.
- **A buddy next to the prompt box** that comments on your messages and on Claude's answers, each in a voice set by its best stat.
- **It moves and notices.** Beside the prompt it blinks or sways, and it comments on the tools Claude uses.
- **A menu to choose, delete and pet** your buddies, plus a line in the status bar: `buddy-pro: Pikachu · Rare`.
- **Saved between sessions.** Up to 50 buddies.
- **English and Spanish.** It follows your language on its own.

> This is an independent plugin. It is not the official `/buddy` and does not change it.

## What it looks like

A made-up example of a buddy beside your prompt, with its speech bubble:

```
                                 ╭────────────────────────────────╮
                                 │ That test passed... suspicious.│
                                 ╰────────────────────────────────╯
   /\_/\
  ( o.o )   ❯ run the tests again
   > ^ <
  Fox ★★★
```

And the hatch, one beat at a time (the real one is animated in a pane):

```
 rolls in        wobbles         cracks, glow climbs   bursts, hops out
  .-----.         .-----.         .-----.                 *  +  .
 (       )       (       )       ( /\/\  )               /\_/\  ★ ★ ★
  '-----'         '-----'         '-----'               ( o.o )  Rare!
```

## Install

In a Claude Code terminal session:

```
/plugin install buddy-pro --marketplace sebitas80/buddy-pro
```

Answer `y` to "Add marketplace?", then pick a scope (user scope keeps it in every session).

From a shell:

```
claude plugin install buddy-pro --marketplace sebitas80/buddy-pro
```

In the desktop app, where `/plugin` does not run: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `sebitas80/buddy-pro`, then **Add plugin**.

If `/buddy-pro` says `Unknown command` right after installing, run `/reload-plugins`, or restart Claude Code.

## Quick start

```
/buddy-pro a snow fox with a red scarf
```

The buddy hatches in a pane, then settles beside your prompt box. Type `/buddy-pro` with nothing after it to open the menu.

See the [tutorial](docs/TUTORIAL.md) for a step by step walk through.

## Commands

Type `/buddy-pro` and the typeahead lists them all.

| Command | What it does |
| --- | --- |
| `/buddy-pro` | Opens the menu: choose, delete and pet with buttons, and the list of commands |
| `/buddy-pro <description>` | Creates a buddy (same as `/buddy-pro-new`) |
| `/buddy-pro-new <description>` | Creates a buddy from a description |
| `/buddy-pro-use <n>` | Chooses which buddy goes with you. `n` is its number in the menu |
| `/buddy-pro-delete <n\|all>` | Deletes buddy `n`, or all of them (asks for `all yes` to confirm) |
| `/buddy-pro-pet` | Pets your buddy |
| `/buddy-pro-none` | Takes the buddy off the prompt bar until you choose one again |
| `/buddy-pro-help` | Prints this list |

Words that name an action (`help`, `list`, `delete`, `use`, `clear`...) are never taken as a description. To create a buddy with one of those words, use `/buddy-pro-new`.

## Language

The menu, the messages and the buddies' lines come in English and Spanish. On `auto` (the default) buddy-pro uses the `language` set for Claude Code; with none set, your system's locale; and English otherwise. Any language other than Spanish shows in English.

To choose one yourself, set **Language / Idioma** to `en` or `es` in `/config`. After changing the Claude Code language, run `/reload-plugins`.

## Species and scenes

With no description, `/buddy-pro-new` suggests a creature for each place. The place comes from your words:

| Place | Hinted by |
| --- | --- |
| Snow | snow, ice, winter, penguin, yeti, reindeer... |
| Beach | beach, sea, crab, fish, octopus, turtle, axolotl... |
| Night | night, moon, star, owl, bat, cat, wolf, ghost... |
| Volcano | volcano, lava, fire, dragon, phoenix, dinosaur... |

Spanish words work too. A place ("a cat on the beach") beats a species, and with no hint the place is random. It is only scenery: it never changes stats or rarity.

## How rarity works

Each buddy gets five stats (Debugging, Patience, Chaos, Wisdom, Snark), each rolled from 1 to 100 in code. Its **detail** (0 to 20) is measured from the drawing itself: more different characters and more lines score higher.

```
score = round(average of the five stats × 0.8 + detail)
```

| Score | Rarity |
| --- | --- |
| 82 or more | Legendary ★★★★★ |
| 70 to 81 | Epic ★★★★ |
| 58 to 69 | Rare ★★★ |
| 45 to 57 | Uncommon ★★ |
| below 45 | Common ★ |

A richer drawing helps, but luck decides the stats. Describing a more detailed creature (armour, wings, patterns) tends to raise the detail part.

## Reactions

- When you send a message, the buddy reads it and may say one short line in its own voice, or stay silent.
- Every second turn it comments on Claude's final answer, in light of what you asked.
- Its voice follows its stats: high Snark is dry and teasing, high Chaos is mischievous, high Wisdom is calm, high Patience is gentle, high Debugging is sharp and technical.
- It remembers its last four lines so it does not repeat itself.
- When Claude runs a command, edits, reads, searches the web or hits an error, it may say a fixed line. That makes no model call, and it waits a minute between lines (ten seconds between errors).

Reactions run in the background and never delay your message. If the model call fails, the buddy falls back to simple keyword lines or stays quiet.

### Cost and privacy

- Creating a buddy is one model call (Sonnet). Each reaction is one short call to Haiku. They show up in `/cost`.
- A reaction sends the model the first 400 characters of your message and the first 700 characters of Claude's answer. It uses the same session and provider as the rest of Claude Code, and the plugin sends nothing anywhere else.
- Buddies are stored in the plugin's own store on your machine.

## Where it shows

The buddy sits to the right of the prompt box where Claude Code has room for it (the terminal's fullscreen layout, or the desktop app's Code tab). The hatch animation, the menu and the stats open in a pane. The status bar shows `buddy-pro: <name> · <rarity>`.

## Limits

- It is a companion, not a tool: it never edits files or runs commands.
- Model reactions see your messages and Claude's final answers. For tools, only the tool's name and whether it failed are looked at, never its input or file contents.
- The interface comes in English and Spanish only. Adding another language is a good first contribution.
- The drawing is made by a model, so quality varies. Try the same description again for a different one.
- Up to 50 buddies are kept; the oldest are dropped.

## Update and remove

```
claude plugin update buddy-pro
claude plugin uninstall buddy-pro
```

## Contributing

Ideas, bug reports and translations are welcome, see [CONTRIBUTING.md](CONTRIBUTING.md). If buddy-pro made you smile, a star on the repository helps others find it.

## License

MIT, see [LICENSE](LICENSE).
