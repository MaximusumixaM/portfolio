import { useEffect, useState } from "react";
import * as THREE from "three";

import type { Chapter } from "@/components/app/about/chapter";
import { resolveColor } from "@/components/lib/useThemeColor";

export type Place = Chapter["theme"];

/** Every place (About's themes). */
export const PLACES: readonly Place[] = [
  "canada",
  "sweden",
  "germany",
  "boston",
];

export function isPlace(value: string): value is Place {
  return PLACES.some((place) => place === value);
}

export interface PlaceColors {
  /** The place's own colour: its province and pin. */
  main: THREE.Color;
  /** Its faint tint: the rest of its country. */
  faint: THREE.Color;
}

function readPlaceColors(place: Place): [Place, PlaceColors] {
  const main = new THREE.Color();
  const faint = new THREE.Color();
  resolveColor(`--theme-place-${place}-default`, main);
  resolveColor(`--theme-place-${place}-faint`, faint);
  return [place, { main, faint }];
}

/**
 * Each place's colours for the globe's marks, read from their semantic tokens (the canvas can't use
 * the tone classes) and re-read when the colour scheme changes. Keep `places` stable (memoise it).
 */
export function usePlaceColors(
  places: readonly Place[],
): ReadonlyMap<Place, PlaceColors> {
  const [colors, setColors] = useState<ReadonlyMap<Place, PlaceColors>>(
    () => new Map(),
  );

  useEffect(() => {
    function read() {
      setColors(new Map(places.map(readPlaceColors)));
    }
    read();
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    query.addEventListener("change", read);
    return () => {
      query.removeEventListener("change", read);
    };
  }, [places]);

  return colors;
}
