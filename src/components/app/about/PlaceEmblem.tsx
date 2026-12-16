import { PLACE_EMBLEMS } from "./placeEmblems";

import type { Place } from "@/components/app/portfolio-globe/usePlaceColors";
import { cn } from "@/components/lib/utils";

interface PlaceEmblemProps {
  place: Place;
  isFilled: boolean;
  className?: string;
}

/** A place's emblem in the text colour: filled, or its outline, cross-fading between the two. */
export function PlaceEmblem({ place, isFilled, className }: PlaceEmblemProps) {
  const { viewBox, filled, outline } = PLACE_EMBLEMS[place];

  return (
    <svg
      aria-hidden
      viewBox={viewBox}
      className={cn("h-[1em] w-auto shrink-0 fill-current", className)}
    >
      <path
        d={filled}
        fillRule="evenodd"
        className={cn(
          "transition-opacity duration-300",
          isFilled ? "opacity-100" : "opacity-0",
        )}
      />
      <path
        d={outline}
        fillRule="evenodd"
        className={cn(
          "transition-opacity duration-300",
          isFilled ? "opacity-0" : "opacity-100",
        )}
      />
    </svg>
  );
}
