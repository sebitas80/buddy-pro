# Tutorial: your first buddy

**English** · [Español](TUTORIAL.es.md)

This walks you from install to a buddy that talks back. It takes about five minutes.

## 1. Install

In a Claude Code terminal session:

```
/plugin install buddy-pro --marketplace santutu-max/buddy-pro
```

Answer `y`, then choose the user scope. If the next step says `Unknown command`, run `/reload-plugins`.

Check it worked: type `/buddy-pro` and the typeahead shows `/buddy-pro`, `/buddy-pro-new`, `/buddy-pro-use`, `/buddy-pro-delete`, `/buddy-pro-pet`, `/buddy-pro-none` and `/buddy-pro-help`.

## 2. Create a buddy

```
/buddy-pro a small dragon made of crystal
```

A pane opens and the hatch begins:

1. A snowball rolls in from the left and wobbles. It keeps wobbling while the model draws your buddy, which takes a few seconds.
2. When the drawing is ready the ball cracks. The glow climbs one rarity per beat (common, uncommon, rare, epic, legendary) and stops at the one your buddy rolled.
3. The lid lifts, two eyes look around, and the ball bursts.
4. Your buddy hops out. Stars appear one by one, then its name and rarity.

Only the look comes from your words. Try detailed descriptions: *"a samurai fox with a paper umbrella and a katana"* gives the drawing more to work with than *"a fox"*, and more detail raises the rarity score.

> Creating a buddy while another one is hatching answers "Espera: ya hay un buddy naciendo". Wait for the first one to finish.

## 3. Meet it

Once the hatch ends:

- The buddy appears to the right of your prompt box, with its name underneath in its rarity colour.
- The status bar, where the mode shows, reads `buddy-pro: <name> · <rarity>`.
- Type something. After a moment a speech bubble appears above the prompt with a line about what you wrote.

If you see no buddy beside the prompt, your window may be too narrow. Widen it, or use the fullscreen layout.

## 4. Open the menu

```
/buddy-pro
```

The pane shows your active buddy with its drawing, its five stats and its detail bar, then:

- **Acariciar** (pet): hearts rise and your buddy answers.
- **Your buddies**: one row each, with a button to choose it and a **Borrar** (delete) button.
- **Ninguno**: no buddy beside the prompt.
- **Borrar todos**: delete everything.
- **Comandos**: the full list of commands.

The interface text is Spanish for now. The labels are short: *Acariciar* = Pet, *Borrar* = Delete, *Ninguno* = None, *Seguro* = Sure.

## 5. Choose between buddies

Press a buddy's row in the menu, or use its number:

```
/buddy-pro-use 2
```

The number is its place in the list shown in the menu. The newest buddy is last.

## 6. Delete buddies

In the menu, press **Borrar** next to a buddy. The button changes to **¿Seguro? Pulsa otra vez** (Sure? Press again). Press it again within four seconds to delete, or wait and it disarms itself.

From the command line:

```
/buddy-pro-delete 3
/buddy-pro-delete all
```

`all` asks you to confirm. Run the line it prints, `/buddy-pro-delete all yes`, to delete every buddy. Deleting cannot be undone.

## 7. Pet it, or send it away

```
/buddy-pro-pet
/buddy-pro-none
```

`/buddy-pro-none` takes the buddy off the prompt bar and clears the status line. It stays off in future sessions until you choose one with `/buddy-pro-use` or the menu, or create a new one.

## 8. How the rarity came out

Open the menu and look at the bars:

- Five stats, each from 1 to 100, rolled by the plugin's code.
- **Detail**, 0 to 20, measured from the drawing.

`score = round(average of the stats × 0.8 + detail)`. The rarity thresholds are 45 (uncommon), 58 (rare), 70 (epic) and 82 (legendary). Nothing you write in a description can change the stats.

## Troubleshooting

| Problem | What to do |
| --- | --- |
| `Unknown command: /buddy-pro` | Run `/reload-plugins`. If it persists, restart Claude Code. |
| No buddy beside the prompt | Widen the window, check `/buddy-pro-none` was not run, and choose one in the menu. |
| The buddy never speaks | It stays silent when it has nothing to say. It also skips a comment while the previous one is still being written. |
| A drawing came out broken or cut | Create it again with the same description, or delete it. |
| Stuck on "ya hay un buddy naciendo" | Wait for the hatch to end. If it never does, run `/reload-plugins`. |

## Next

- [README](../README.md) for the full reference, cost and privacy notes.
- Found a bug or want to translate the interface? Open an issue or a pull request on the repository.
