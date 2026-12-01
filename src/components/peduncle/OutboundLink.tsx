import { cn } from "@/components/lib/utils";

// Lucide's arrow-up-right and external-link, drawn by hand (same paths) so their parts can move.
const ARROW_PATHS = ["M7 7h10v10", "M7 17 17 7"];
const EXTERNAL_ARROW_PATHS = ["M15 3h6v6", "M10 14 21 3"];
const EXTERNAL_BOX_PATH =
  "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6";

/** Once the underline has reached the arrow (its 300ms), the arrow turns into the external-link icon. */
const AFTER_UNDERLINE =
  "group-hover/outbound:delay-300 group-focus-visible/outbound:delay-300";

export type OutboundLinkProps = Omit<
  React.ComponentProps<"a">,
  "target" | "rel"
>;

/**
 * A quiet text link off the site, opening in a new tab: an arrow beside the words. On hover (or
 * keyboard focus) an underline draws in from the left, and as it reaches the arrow the arrow turns
 * into the external-link icon, its box drawing round. Everything snaps with reduced motion.
 */
export function OutboundLink({
  className,
  children,
  ...props
}: OutboundLinkProps) {
  return (
    <a
      target="_blank"
      rel="noreferrer"
      className={cn(
        "group/outbound inline-flex items-center gap-xxs font-sans text-medium text-foreground-secondary transition-colors hover:text-foreground-default focus-visible:text-foreground-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus",
        className,
      )}
      {...props}
    >
      <span className="relative">
        {children}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover/outbound:scale-x-100 group-focus-visible/outbound:scale-x-100 motion-reduce:transition-none"
        />
      </span>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-[1em] shrink-0"
      >
        <g
          className={cn(
            "transition-opacity duration-150 group-hover/outbound:opacity-0 group-focus-visible/outbound:opacity-0 motion-reduce:transition-none",
            AFTER_UNDERLINE,
          )}
        >
          {ARROW_PATHS.map((path) => (
            <path key={path} d={path} />
          ))}
        </g>
        <g
          className={cn(
            "opacity-0 transition-opacity duration-150 group-hover/outbound:opacity-100 group-focus-visible/outbound:opacity-100 motion-reduce:transition-none",
            AFTER_UNDERLINE,
          )}
        >
          {EXTERNAL_ARROW_PATHS.map((path) => (
            <path key={path} d={path} />
          ))}
        </g>
        <path
          d={EXTERNAL_BOX_PATH}
          pathLength={1}
          strokeDasharray="1"
          className={cn(
            "transition-[stroke-dashoffset] duration-300 ease-out [stroke-dashoffset:1] group-hover/outbound:[stroke-dashoffset:0] group-focus-visible/outbound:[stroke-dashoffset:0] motion-reduce:transition-none",
            AFTER_UNDERLINE,
          )}
        />
      </svg>
    </a>
  );
}
