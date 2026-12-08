import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useState } from "react";

import { cn } from "@/components/lib/utils";
import { Button } from "@/components/peduncle/Button";
import {
  Dialog,
  DialogClose,
  DialogContent,
} from "@/components/peduncle/Dialog";
import { Helper } from "@/components/peduncle/Typography";

/** How much of the pinboard a piece takes: two by two, two across, two down, or one cell. */
export type CollageShape = "big" | "wide" | "tall" | "small";

export interface CollageItem {
  id: string;
  shape: CollageShape;
}

const SHAPE_SPAN: Record<CollageShape, string> = {
  big: "col-span-2 row-span-2",
  wide: "col-span-2",
  tall: "row-span-2",
  small: "",
};

function placeholders(
  prefix: string,
  shapes: readonly CollageShape[],
): CollageItem[] {
  return shapes.map((shape, index) => ({
    id: `${prefix}-${String(index + 1)}`,
    shape,
  }));
}

/** Stand-ins until the real drawings and photos (each tab its own arrangement). */
export const PLACEHOLDER_DRAWINGS = placeholders("drawing", [
  "tall",
  "big",
  "small",
  "small",
  "wide",
  "small",
  "tall",
  "small",
  "wide",
]);

export const PLACEHOLDER_PHOTOS = placeholders("photo", [
  "big",
  "small",
  "tall",
  "small",
  "wide",
  "small",
  "small",
  "big",
  "small",
  "tall",
  "wide",
  "small",
]);

/** A piece opened large: its proportions on the pinboard, as wide as 78vh of height allows. */
const SHAPE_OPENED: Record<CollageShape, string> = {
  big: "aspect-square max-w-[78vh]",
  wide: "aspect-2/1 max-w-[156vh]",
  tall: "aspect-1/2 max-w-[39vh]",
  small: "aspect-square max-w-[78vh]",
};

const GRID =
  "mx-auto grid w-full max-w-5xl grid-flow-dense auto-rows-[8rem] grid-cols-2 gap-s md:auto-rows-[12rem] md:grid-cols-4";

export interface CollageProps {
  items: readonly CollageItem[];
  label: string;
}

/**
 * A mixed-size pinboard of pieces: four columns (two on phones), each piece spanning by its
 * shape, packed densely so the gaps fill. Grey blocks for now where the images will go.
 */
export function Collage({ items, label }: CollageProps) {
  return (
    <ul aria-label={label} className={GRID}>
      {items.map(({ id, shape }) => (
        <li
          key={id}
          aria-hidden="true"
          className={cn(
            "rounded-xl bg-background-secondary",
            SHAPE_SPAN[shape],
          )}
        />
      ))}
    </ul>
  );
}

/**
 * The pinboard, each piece a button that grows a touch on hover (like the project tiles) and opens
 * it large: a viewer to step through them (arrows or the arrow keys), closed with ✕ or Escape.
 */
export function OpenableCollage({ items, label }: CollageProps) {
  const [openIndex, setOpenIndex] = useState<number | undefined>(undefined);

  return (
    <>
      <ul aria-label={label} className={GRID}>
        {items.map(({ id, shape }, index) => (
          <li key={id} className={cn("flex", SHAPE_SPAN[shape])}>
            <Button
              variant="ghost"
              aria-label={`Open ${label.toLowerCase()} ${String(index + 1)} of ${String(items.length)}`}
              onClick={() => {
                setOpenIndex(index);
              }}
              className="group relative size-full overflow-hidden rounded-xl bg-background-secondary p-0 transition-transform duration-500 ease-out hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus motion-safe:hover:scale-102 motion-safe:focus-visible:scale-102"
            >
              {/* Deepens on hover, as the project tiles' wash does. */}
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-foreground-default opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-5 group-focus-visible:opacity-5"
              />
            </Button>
          </li>
        ))}
      </ul>
      <CollageViewer
        items={items}
        label={label}
        openIndex={openIndex}
        onChange={setOpenIndex}
      />
    </>
  );
}

interface CollageViewerProps {
  items: readonly CollageItem[];
  label: string;
  /** The piece showing, or none (closed). */
  openIndex: number | undefined;
  onChange: (index: number | undefined) => void;
}

/** One piece at a time, large, with the way to the previous and next (they wrap round). */
function CollageViewer({
  items,
  label,
  openIndex,
  onChange,
}: CollageViewerProps) {
  const item = openIndex === undefined ? undefined : items[openIndex];
  const count = items.length;

  function step(by: number) {
    if (openIndex === undefined) return;
    onChange((openIndex + by + count) % count);
  }

  return (
    <Dialog
      open={item !== undefined}
      onOpenChange={(isOpen) => {
        if (!isOpen) onChange(undefined);
      }}
    >
      <DialogContent
        title={`${label}: ${String((openIndex ?? 0) + 1)} of ${String(count)}`}
        className="sm:max-h-[95vh] sm:w-[95vw] sm:max-w-7xl"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}
      >
        <div className="flex flex-col gap-m p-m md:p-l">
          <div className="flex items-center justify-between gap-m">
            <Helper className="text-foreground-secondary">
              {String((openIndex ?? 0) + 1)} of {String(count)}
            </Helper>
            <DialogClose asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Close"
                className="text-xl"
              >
                <X
                  aria-hidden="true"
                  className="size-[1em]"
                  strokeWidth={1.5}
                />
              </Button>
            </DialogClose>
          </div>
          {/* The arrows either side of the piece, centred on it. */}
          <div className="flex items-center gap-s md:gap-m">
            <StepButton
              direction="previous"
              onClick={() => {
                step(-1);
              }}
            />
            <div className="min-w-0 flex-1">
              {item !== undefined && (
                <div
                  aria-hidden="true"
                  className={cn(
                    "mx-auto max-h-[78vh] w-full rounded-xl bg-background-secondary",
                    SHAPE_OPENED[item.shape],
                  )}
                />
              )}
            </div>
            <StepButton
              direction="next"
              onClick={() => {
                step(1);
              }}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

const STEP_ICON = { previous: ChevronLeft, next: ChevronRight } as const;

interface StepButtonProps {
  direction: "previous" | "next";
  onClick: () => void;
}

function StepButton({ direction, onClick }: StepButtonProps) {
  const Icon = STEP_ICON[direction];
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={direction === "previous" ? "Previous" : "Next"}
      onClick={onClick}
      className="shrink-0 text-xl"
    >
      <Icon aria-hidden="true" className="size-[1em]" strokeWidth={1.5} />
    </Button>
  );
}
