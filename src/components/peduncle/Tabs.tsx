import * as TabsPrimitive from "@radix-ui/react-tabs";
import { useEffect, useRef } from "react";

import { cn } from "@/components/lib/utils";

// Radix tabs (roles, arrow-key movement between tabs, the active tab in the tab order) styled as a
// row of words in the page's tone (neutral, or the current theme's colour): the current one
// semibold and at full strength, the rest a weight lighter and receding (full on hover). An
// underline slides along to the selection, and a lighter one follows the pointer.

export const Tabs = TabsPrimitive.Root;

export type TabsListProps = React.ComponentProps<typeof TabsPrimitive.List>;

/**
 * A row of tabs, the selected one underlined, the line sliding along as the selection moves. A
 * second, grey line follows the pointer across the row while it's over the tabs, and tucks back
 * under the selected one's when it leaves.
 */
export function TabsList({ className, children, ...props }: TabsListProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const selectedLineRef = useRef<HTMLSpanElement>(null);
  const hoverLineRef = useRef<HTMLSpanElement>(null);

  // Each line follows its tab (the selection's state, the pointer, and their sizes as fonts load or
  // the row reflows). The first placement lands without sliding; after that every move animates.
  useEffect(() => {
    const list = listRef.current;
    const selectedLine = selectedLineRef.current;
    const hoverLine = hoverLineRef.current;
    if (list === null || selectedLine === null || hoverLine === null) return;
    const row = list;
    const selectionLine = selectedLine;
    const pointerLine = hoverLine;
    let hovered: HTMLElement | null = null;
    function underline(line: HTMLElement, tab: HTMLElement | null) {
      if (tab === null) {
        line.style.opacity = "0";
        return;
      }
      line.style.opacity = "1";
      line.style.transform = `translateX(${String(tab.offsetLeft)}px)`;
      line.style.width = `${String(tab.offsetWidth)}px`;
    }
    function place() {
      const selected = row.querySelector<HTMLElement>(
        '[role="tab"][data-state="active"]',
      );
      underline(selectionLine, selected);
      underline(pointerLine, hovered ?? selected);
    }
    function handleOver(event: PointerEvent) {
      if (!(event.target instanceof Element)) return;
      const tab = event.target.closest<HTMLElement>('[role="tab"]');
      if (tab === null || tab === hovered) return;
      hovered = tab;
      place();
    }
    function handleLeave() {
      hovered = null;
      place();
    }
    place();
    const frame = requestAnimationFrame(() => {
      selectedLine.dataset.settled = "";
      hoverLine.dataset.settled = "";
    });
    row.addEventListener("pointerover", handleOver);
    row.addEventListener("pointerleave", handleLeave);
    const selection = new MutationObserver(place);
    selection.observe(row, {
      subtree: true,
      attributes: true,
      attributeFilter: ["data-state"],
    });
    const sizes = new ResizeObserver(place);
    sizes.observe(row);
    for (const tab of row.querySelectorAll('[role="tab"]')) sizes.observe(tab);
    return () => {
      cancelAnimationFrame(frame);
      row.removeEventListener("pointerover", handleOver);
      row.removeEventListener("pointerleave", handleLeave);
      selection.disconnect();
      sizes.disconnect();
    };
  }, []);

  const line =
    "pointer-events-none absolute bottom-0 left-0 h-px w-0 opacity-0 data-settled:transition-[transform,width] data-settled:duration-300 data-settled:ease-out motion-reduce:transition-none";

  return (
    <TabsPrimitive.List
      ref={listRef}
      className={cn("relative flex gap-m overflow-x-auto", className)}
      {...props}
    >
      {children}
      {/* The pointer's line first, so the selection's draws over it where they meet. */}
      <span
        ref={hoverLineRef}
        aria-hidden="true"
        className={cn(line, "bg-border-tone")}
      />
      <span
        ref={selectedLineRef}
        aria-hidden="true"
        className={cn(line, "bg-foreground-tone")}
      />
    </TabsPrimitive.List>
  );
}

export type TabsTriggerProps = React.ComponentProps<
  typeof TabsPrimitive.Trigger
>;

export function TabsTrigger({
  className,
  children,
  ...props
}: TabsTriggerProps) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        "shrink-0 cursor-pointer border-b border-transparent py-xs font-display text-xl font-medium tracking-wide whitespace-nowrap text-foreground-tone opacity-70 transition-[color,opacity] hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus data-[state=active]:font-semibold data-[state=active]:opacity-100",
        className,
      )}
      {...props}
    >
      {/* An unseen semibold copy holds each tab at its selected width, so the row doesn't shift
          as the selection (and the weight) moves along it. */}
      <span className="grid">
        <span className="col-start-1 row-start-1">{children}</span>
        <span
          aria-hidden="true"
          className="invisible col-start-1 row-start-1 font-semibold"
        >
          {children}
        </span>
      </span>
    </TabsPrimitive.Trigger>
  );
}

export type TabsContentProps = React.ComponentProps<
  typeof TabsPrimitive.Content
>;

export function TabsContent({ className, ...props }: TabsContentProps) {
  return (
    <TabsPrimitive.Content
      className={cn(
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus",
        className,
      )}
      {...props}
    />
  );
}
