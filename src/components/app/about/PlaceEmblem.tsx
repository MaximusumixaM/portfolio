import { PLACE_EMBLEMS } from "./placeEmblems";

import type { Place } from "@/components/app/portfolio-globe/usePlaceColors";
import { cn } from "@/components/lib/utils";


interface PlaceEmblemProps {
  place: Place;
  isFilled: boolean;
  className?: string;
}

/** A place's emblem in the text colour: filled, or just its outline. */
export function PlaceEmblem({ place, isFilled, className }: PlaceEmblemProps) {
  const { viewBox, path } = PLACE_EMBLEMS[place];

  return (
    <svg
      aria-hidden
      viewBox={viewBox}
      className={cn(
        "h-[0.8em] w-auto shrink-0 overflow-visible fill-current stroke-current transition-[fill-opacity] duration-300",
        isFilled ? "[fill-opacity:1]" : "[fill-opacity:0]",
        className,
      )}
    >
      <path
        d={path}
        fillRule="evenodd"
        strokeWidth={1}
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
