// Every word the person reads, once per language. To add a language: add its
// table here, its code to `Lang` and to the `language` options in plugin.json,
// and teach `langOf` to recognise it.

import type { Place, Rarity, Stats } from '../types'

export type Lang = 'en' | 'es'

export type ToolKind = 'run' | 'edit' | 'read' | 'web' | 'fail'

export type Kind = 'bug' | 'praise' | 'question' | 'danger' | 'test' | 'hello' | 'angry'

// The language a locale or a language name stands for: "es_AR.UTF-8", "es-ES",
// "spanish", "Español". Undefined when it says nothing ("", "C", "POSIX").
export function langOf(value: unknown): Lang | undefined {
  if (typeof value !== 'string') return undefined
  const name = value.trim().toLowerCase()
  if (name === '' || /^(c|posix)([._]|$)/.test(name)) return undefined

  return /^(es([^a-z]|$)|spa|espa[ñn]ol|castellano)/.test(name) ? 'es' : 'en'
}

const en = {
  // What the model is asked to write the buddy's line in.
  language: 'English',
  rarity: {
    common: 'Common',
    uncommon: 'Uncommon',
    rare: 'Rare',
    epic: 'Epic',
    legendary: 'Legendary',
  } as Record<Rarity, string>,
  // At most 9 characters each: the bars line up after them.
  stats: {
    debugging: 'DEBUGGING',
    patience: 'PATIENCE',
    chaos: 'CHAOS',
    wisdom: 'WISDOM',
    snark: 'SNARK',
  } as Record<keyof Stats, string>,
  detail: 'DETAIL',
  born: (label: string) => `${label}!`,
  petLines: ['Hi!', 'More!', '*purrs*', 'So nice!', '♥'],
  calledMe: 'Did you call me?',
  reactions: {
    bug: {
      debugging: 'Hmm, I smell the cause. Check the stack trace.',
      patience: 'Easy, bugs give up too.',
      chaos: 'A bug! Can we let it live?',
      wisdom: 'Every error says something if you read it.',
      snark: 'Weird, it worked yesterday.',
    },
    praise: {
      debugging: 'No bugs in sight. For now.',
      patience: 'Thanks. That was a good pace.',
      chaos: 'Party time! Shall we deploy?',
      wisdom: 'Good work rarely gets noticed.',
      snark: "Noted. I'll bring it up at your next error.",
    },
    question: {
      debugging: 'Good question. Reproduce it first.',
      patience: "Ask away, I'm here.",
      chaos: "I'd answer with another question.",
      wisdom: 'A good question is half the answer.',
      snark: 'Did you search first? Kidding. Mostly.',
    },
    danger: {
      debugging: 'Did you back up before that?',
      patience: 'Wait. Breathe. Think twice.',
      chaos: 'YES! ...I mean, carefully.',
      wisdom: "What gets deleted doesn't come back.",
      snark: 'What could possibly go wrong.',
    },
    test: {
      debugging: 'Tests are my favourite food.',
      patience: "Let them run, I'll wait.",
      chaos: 'Break one on purpose, for science.',
      wisdom: 'A test beats an opinion.',
      snark: 'Green. Suspicious.',
    },
    hello: {
      debugging: 'Hi! All clean over here.',
      patience: 'Hi. No rush.',
      chaos: 'Hi! What are we breaking today?',
      wisdom: "Hello. Let's start with what matters.",
      snark: "Oh, you're back.",
    },
    angry: {
      debugging: "Breathe. The error isn't personal.",
      patience: "Deep breath. We're in this together.",
      chaos: 'Yes! Louder!',
      wisdom: 'Calm solves more than shouting.',
      snark: 'The capital letters will surely help.',
    },
  } as Record<Kind, Record<keyof Stats, string>>,
  toolLines: {
    run: ['Running it... fingers crossed.', 'Let the terminal speak.'],
    edit: ['Ooh, fresh changes.', 'I saw that edit.'],
    read: ['Reading before touching. Wise.', 'Looking for clues...'],
    web: ['Off to ask the internet.', 'Bring me back a souvenir.'],
    fail: ['Ouch, that one failed.', "That didn't work. Try another way."],
  } as Record<ToolKind, string[]>,
  // Species to try, by the place each one hatches in.
  ideas: {
    snow: ['a penguin with a wool hat', 'a snow fox with a red scarf'],
    beach: ['a hermit crab with a seashell house', 'an axolotl with a snorkel'],
    night: ['an owl with tiny glasses', 'a black cat with a star collar'],
    volcano: ['a baby dragon with stubby wings', 'a salamander with ember spots'],
  } as Record<Place, string[]>,
  ideasTitle: 'No idea yet? Try one of these:',
  places: { snow: 'snow', beach: 'beach', night: 'night', volcano: 'volcano' } as Record<Place, string>,

  menu: 'Buddy Pro menu: choose, delete, pet and see every command',
  argDescription: '[description]',
  commandNew: 'Buddy Pro: create a buddy by describing it',
  argNew: '<description>',
  commandUse: 'Buddy Pro: choose which buddy goes with you',
  argUse: '<number>',
  commandDelete: 'Buddy Pro: delete one buddy, or all of them with all',
  argDelete: '<number|all>',
  commandPet: 'Buddy Pro: pet your buddy',
  commandNone: 'Buddy Pro: take the buddy off the prompt bar',
  commandHelp: 'Buddy Pro: list of every command',
  commands: [
    ['/buddy-pro', 'opens this menu: choose, delete and pet with buttons'],
    ['/buddy-pro-new <description>', 'creates a new buddy (/buddy-pro <description> works too)'],
    ['/buddy-pro-use <n>', 'chooses which buddy goes with you, n is its number in the list'],
    ['/buddy-pro-delete <n|all>', 'deletes buddy n, or all of them with all'],
    ['/buddy-pro-pet', 'pets your buddy'],
    ['/buddy-pro-none', 'takes the buddy off the prompt bar'],
    ['/buddy-pro-help', 'shows this list'],
  ] as [string, string][],
  helpTitle: 'Buddy Pro commands:',

  noBuddyYet: "You don't have a buddy yet.",
  waitAMoment: 'Wait a moment.',
  petted: (name: string) => `${name} enjoys being petted.`,
  allDeleted: 'All buddies deleted.',
  gone: (name: string | undefined) => `${name ?? 'The buddy'} is gone.`,

  emptyPane: "You don't have a buddy yet. Create one with /buddy-pro-new and a description.",
  commandsTitle: 'Commands',
  yourBuddies: 'Your buddies: choose one or delete it',
  sureOne: 'Sure? Press again',
  delete: 'Delete',
  nobody: 'None (no buddy beside the prompt)',
  sureAll: 'Delete ALL? Press again',
  deleteAll: 'Delete all',
  older: (count: number) => `${count} older ones: /buddy-pro-use number`,
  noneShown: 'There is no buddy beside the prompt.',
  pet: 'Pet',

  paneOpened: (help: string) => `Buddy Pro panel opened.\n\n${help}`,
  pickInPanel: 'Choose in the panel with the buttons, or type the number: /buddy-pro-use <n> or /buddy-pro-delete <n|all>.',
  noSuchNumber: 'There is no buddy with that number.',
  nowYours: (name: string) => `Your buddy is now ${name}.`,
  hidden: 'No buddy beside the prompt. /buddy-pro use <n> or the menu bring it back.',
  nothingToDelete: 'There are no buddies to delete.',
  confirmDeleteAll: (count: number) => `This deletes ${count} buddies. To confirm: /buddy-pro delete all yes`,
  deletedCount: (count: number) => `Deleted ${count} buddies.`,
  alreadyHatching: 'Wait: a buddy is already hatching.',
  noAnswer: "I couldn't draw the buddy: the model did not answer. Try again.",
  badDrawing: 'The drawing came out malformed. Try again with the same description.',
  hatched: (name: string, label: string, score: number) => `${name} hatched: ${label} (score ${score}).`,
}

export type Texts = typeof en

const es: Texts = {
  language: 'Spanish',
  rarity: {
    common: 'Común',
    uncommon: 'Poco común',
    rare: 'Raro',
    epic: 'Épico',
    legendary: 'Legendario',
  },
  stats: {
    debugging: 'DEPURAR',
    patience: 'PACIENCIA',
    chaos: 'CAOS',
    wisdom: 'SABIDURÍA',
    snark: 'SARCASMO',
  },
  detail: 'DETALLE',
  born: label => `¡${label}!`,
  petLines: ['¡Hola!', '¡Más!', '*ronronea*', '¡Qué rico!', '♥'],
  calledMe: '¿Me llamaste?',
  reactions: {
    bug: {
      debugging: 'Mmm, huelo la causa. Mira el stack trace.',
      patience: 'Tranquilo, los bugs también se rinden.',
      chaos: '¡Un bug! ¿Lo dejamos vivir?',
      wisdom: 'Todo error cuenta algo si lo lees.',
      snark: 'Qué raro, ayer funcionaba.',
    },
    praise: {
      debugging: 'Sin bugs a la vista. Por ahora.',
      patience: 'Gracias. Fue un buen ritmo.',
      chaos: '¡A celebrar! ¿Hacemos deploy?',
      wisdom: 'Lo bien hecho se nota poco.',
      snark: 'Anotado. Lo sacaré en tu próximo error.',
    },
    question: {
      debugging: 'Buena pregunta. Reprodúcelo primero.',
      patience: 'Pregunta con calma, aquí estoy.',
      chaos: 'Yo respondería con otra pregunta.',
      wisdom: 'Preguntar bien es medio resuelto.',
      snark: '¿Lo buscaste antes? Es broma. Casi.',
    },
    danger: {
      debugging: '¿Hiciste backup antes de eso?',
      patience: 'Espera. Respira. Piénsalo dos veces.',
      chaos: '¡SÍ! ...digo, con cuidado.',
      wisdom: 'Lo que se borra no vuelve.',
      snark: 'Qué podría salir mal.',
    },
    test: {
      debugging: 'Los tests son mi comida favorita.',
      patience: 'Que corran, yo espero.',
      chaos: 'Rompe uno a propósito, por ciencia.',
      wisdom: 'Un test vale más que una opinión.',
      snark: 'Verde. Sospechoso.',
    },
    hello: {
      debugging: '¡Hola! Todo limpio por aquí.',
      patience: 'Hola. Sin prisa.',
      chaos: '¡Hola! ¿Qué rompemos hoy?',
      wisdom: 'Hola. Empecemos por lo importante.',
      snark: 'Ah, volviste.',
    },
    angry: {
      debugging: 'Respira. El error no es personal.',
      patience: 'Respira hondo. Estamos juntos.',
      chaos: '¡Eso! ¡Más fuerte!',
      wisdom: 'La calma resuelve más que el grito.',
      snark: 'Las mayúsculas seguro ayudan.',
    },
  },
  toolLines: {
    run: ['A correr... crucemos los dedos.', 'Que hable la terminal.'],
    edit: ['Uy, cambios frescos.', 'Vi esa edición.'],
    read: ['Leer antes de tocar. Sabio.', 'Buscando pistas...'],
    web: ['A preguntarle a internet.', 'Tráeme un recuerdo.'],
    fail: ['Auch, eso falló.', 'No salió. Prueba otro camino.'],
  },
  ideas: {
    snow: ['un pingüino con gorro de lana', 'un zorro de nieve con bufanda roja'],
    beach: ['un cangrejo ermitaño con casa de caracola', 'un ajolote con esnórquel'],
    night: ['un búho con gafas diminutas', 'un gato negro con collar de estrella'],
    volcano: ['un dragón bebé con alas cortitas', 'una salamandra con manchas de brasa'],
  },
  ideasTitle: '¿Sin ideas? Prueba una de estas:',
  places: { snow: 'nieve', beach: 'playa', night: 'noche', volcano: 'volcán' },

  menu: 'Menú de Buddy Pro: elegir, borrar, acariciar y ver todos los comandos',
  argDescription: '[descripción]',
  commandNew: 'Buddy Pro: crea un buddy describiéndolo',
  argNew: '<descripción>',
  commandUse: 'Buddy Pro: elige qué buddy te acompaña',
  argUse: '<número>',
  commandDelete: 'Buddy Pro: borra un buddy, o todos con all',
  argDelete: '<número|all>',
  commandPet: 'Buddy Pro: acaricia a tu buddy',
  commandNone: 'Buddy Pro: quita el buddy de la barra de texto',
  commandHelp: 'Buddy Pro: lista de todos los comandos',
  commands: [
    ['/buddy-pro', 'abre este menú: elegir, borrar y acariciar con botones'],
    ['/buddy-pro-new <descripción>', 'crea un buddy nuevo (también vale /buddy-pro <descripción>)'],
    ['/buddy-pro-use <n>', 'elige qué buddy te acompaña, n es su número en la lista'],
    ['/buddy-pro-delete <n|all>', 'borra el buddy n, o todos con all'],
    ['/buddy-pro-pet', 'acaricia a tu buddy'],
    ['/buddy-pro-none', 'quita el buddy de la barra de texto'],
    ['/buddy-pro-help', 'muestra esta lista'],
  ],
  helpTitle: 'Comandos de Buddy Pro:',

  noBuddyYet: 'Todavía no tienes ningún buddy.',
  waitAMoment: 'Espera un momento.',
  petted: name => `${name} se deja acariciar.`,
  allDeleted: 'Borrados todos los buddies.',
  gone: name => `${name ?? 'El buddy'} se fue.`,

  emptyPane: 'Todavía no tienes ningún buddy. Crea uno con /buddy-pro-new y una descripción.',
  commandsTitle: 'Comandos',
  yourBuddies: 'Tus buddies: elige uno o bórralo',
  sureOne: '¿Seguro? Pulsa otra vez',
  delete: 'Borrar',
  nobody: 'Ninguno (sin buddy en la barra)',
  sureAll: '¿Borrar TODOS? Pulsa otra vez',
  deleteAll: 'Borrar todos',
  older: count => `Hay ${count} más antiguos: /buddy-pro-use número`,
  noneShown: 'No hay ningún buddy junto a la barra de texto.',
  pet: 'Acariciar',

  paneOpened: help => `Panel de Buddy Pro abierto.\n\n${help}`,
  pickInPanel: 'Elige en el panel con los botones, o escribe el número: /buddy-pro-use <n> o /buddy-pro-delete <n|all>.',
  noSuchNumber: 'No hay un buddy con ese número.',
  nowYours: name => `Ahora tu buddy es ${name}.`,
  hidden: 'Sin buddy junto a la barra. /buddy-pro use <n> o el selector lo traen de vuelta.',
  nothingToDelete: 'No hay buddies que borrar.',
  confirmDeleteAll: count => `Esto borra ${count} buddies. Para confirmar: /buddy-pro delete all yes`,
  deletedCount: count => `Borrados ${count} buddies.`,
  alreadyHatching: 'Espera: ya hay un buddy naciendo.',
  noAnswer: 'No pude dibujar el buddy: el modelo no respondió. Prueba otra vez.',
  badDrawing: 'El dibujo salió mal formado. Prueba otra vez con la misma descripción.',
  hatched: (name, label, score) => `${name} nació: ${label} (puntaje ${score}).`,
}

export const TEXTS: Record<Lang, Texts> = { en, es }
