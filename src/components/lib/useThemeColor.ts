import { useEffect, useState } from "react";
import * as THREE from "three";

const SRGB_FUNCTION = /^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)/;

/**
 * The colour a token resolves to, as the browser works it out (so `color-mix` and the like are
 * computed): it's set on a hidden probe and read back, then parsed for three.
 */
export function resolveColor(
  customProperty: string,
  target: THREE.Color,
): boolean {
  const probe = document.createElement("span");
  probe.style.display = "none";
  probe.style.color = `var(${customProperty})`;
  document.body.append(probe);
  const value = getComputedStyle(probe).color;
  probe.remove();
  // Mixed colours come back as `color(srgb r g b)`, which three's parser doesn't read.
  const srgb = SRGB_FUNCTION.exec(value);
  if (srgb !== null) {
    target.setRGB(
      Number(srgb[1]),
      Number(srgb[2]),
      Number(srgb[3]),
      THREE.SRGBColorSpace,
    );
    return true;
  }
  if (value === "") return false;
  target.setStyle(value);
  return true;
}

// Samples a Peduncle CSS token into a THREE.Color (a shader can't read CSS vars), re-sampling on
// colour-scheme change.
export function useThemeColor(
  customProperty: string,
  fallback: string,
): THREE.Color {
  const [color, setColor] = useState(() => new THREE.Color(fallback));

  useEffect(() => {
    function read() {
      const next = new THREE.Color();
      if (resolveColor(customProperty, next)) setColor(next);
    }
    read();
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    query.addEventListener("change", read);
    return () => {
      query.removeEventListener("change", read);
    };
  }, [customProperty]);

  return color;
}
