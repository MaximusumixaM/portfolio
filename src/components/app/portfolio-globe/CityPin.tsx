import { Billboard } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type * as THREE from "three";

import { teardropFillGeometry, teardropOutlineGeometry } from "./pinShape";

/** Lifts the tip clear of the outlines sitting just above the sphere. */
export const PIN_ALTITUDE = 0.012;
/** Pin height in globe units (the globe's radius is 100). */
export const PIN_HEIGHT = 4.5;

export interface CityPinProps {
  /** GlobeStage places and grows the pin each frame through this. */
  ref: React.Ref<THREE.Group>;
  /** Kept current by GlobeStage (it changes with the place shown), and copied in each frame. */
  color: THREE.Color;
}

// The marker a city gets on the globe, facing the camera whichever way the globe has turned.
export function CityPin({ ref, color }: CityPinProps) {
  const outlineRef = useRef<THREE.LineBasicMaterial>(null);
  const fillRef = useRef<THREE.MeshBasicMaterial>(null);

  useFrame(() => {
    outlineRef.current?.color.copy(color);
    fillRef.current?.color.copy(color);
  });

  return (
    <group ref={ref} visible={false}>
      <Billboard>
        <lineLoop geometry={teardropOutlineGeometry} renderOrder={10}>
          <lineBasicMaterial
            ref={outlineRef}
            color={color}
            transparent
            depthTest={false}
          />
        </lineLoop>
        <mesh geometry={teardropFillGeometry} renderOrder={11}>
          <meshBasicMaterial
            ref={fillRef}
            color={color}
            transparent
            opacity={0.85}
            depthTest={false}
          />
        </mesh>
      </Billboard>
    </group>
  );
}
