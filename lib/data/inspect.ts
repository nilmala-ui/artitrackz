import { clamp } from "@/lib/utils";
import type { Skin } from "@/types/skin";

export function buildInspectCommand(skin: Skin) {
  if (!skin.weaponId || !skin.paintIndex) {
    return null;
  }

  const minFloat = skin.minFloat ?? 0;
  const maxFloat = skin.maxFloat ?? 1;
  const defaultFloat = clamp(minFloat + (maxFloat - minFloat) * 0.25, 0.0001, 0.9999);

  return `!gen ${skin.weaponId} ${skin.paintIndex} ${skin.paintIndex} ${defaultFloat.toFixed(4)} 0 0 0 0`;
}
