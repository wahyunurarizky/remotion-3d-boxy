import type { CharacterSpec } from "./types";
import { bima } from "./specs/bima";
import { sari } from "./specs/sari";
import { pakDarto } from "./specs/pak-darto";
import { dodo } from "./specs/dodo";
// @new-character-import (jangan hapus baris ini — dipakai scripts/new-character.mjs)

export const characters = {
  bima,
  sari,
  "pak-darto": pakDarto,
  dodo,
  // @new-character-entry (jangan hapus baris ini)
} satisfies Record<string, CharacterSpec>;

export type CharacterId = keyof typeof characters;

export const getCharacter = (id: string): CharacterSpec => {
  const c = (characters as Record<string, CharacterSpec>)[id];
  if (!c) throw new Error(`Karakter "${id}" belum terdaftar di characters/registry.ts`);
  return c;
};
