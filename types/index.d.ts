export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary'

export type Stats = {
  debugging: number
  patience: number
  chaos: number
  wisdom: number
  snark: number
}

export type Buddy = {
  id: string
  name: string
  description: string
  sprite: string[]
  /** A compact version of the sprite for beside the prompt: at most 5 rows of 12 columns. */
  mini?: string[]
  color: string
  stats: Stats
  detail: number
  score: number
  rarity: Rarity
}

/** Where a hatch happens. */
export type Place = 'snow' | 'beach' | 'night' | 'volcano'

/** The scene on show: a birth (kind hatch) or a pat (kind pet), one frame per tick. */
export type Anim = {
  kind: 'hatch' | 'pet'
  tick: number
  /** Hatch only: the tick the new buddy was saved at, null while it is still being drawn. */
  savedTick: number | null
  /** The tick the scene ends at; null while a hatch does not know it yet. */
  endTick: number | null
  /** The buddy the scene is about, '' while a hatch has none yet. */
  id: string
  /** Hatch only: where it happens, snow when unsaid. */
  place?: Place
}

declare module 'claude-code' {
  interface PluginState {
    'buddy-pro': {
      buddies: Shaped<Buddy[]>
      active: Shaped<string>
      anim: Shaped<Anim | null>
      say: Shaped<string>
      /** The idle move beside the prompt: 0 at rest, 1 a blink, 2 a sway. */
      idle: Shaped<number>
      armed: Shaped<string>
      /** True after `/buddy-pro none`: no buddy beside the prompt. */
      off: Shaped<boolean>
    }
  }
}
