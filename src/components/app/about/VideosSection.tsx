import { ArrowUpRight, Play } from "lucide-react";

import type { VideoSection, VideoSections } from "./videos";

import { BodyText, Heading } from "@/components/peduncle/Typography";

export interface VideosSectionProps {
  sections: VideoSections;
}

/** The Videos tab: its sections one after another (Snacklads, then the project videos, …). */
export function VideosSection({ sections }: VideosSectionProps) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-xl pt-l">
      {sections.map((section) => (
        <VideoGroup key={section.id} section={section} />
      ))}
    </div>
  );
}

const PLATFORM_NAMES = { youtube: "YouTube", vimeo: "Vimeo" } as const;

/**
 * One section: its title (with a link out to its channel, if it has one), its description (beside
 * the channel's avatar, if there is one), then each video with its words on the right.
 */
function VideoGroup({ section }: { section: VideoSection }) {
  const headingId = `videos-${section.id}`;
  const { channel } = section;
  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-m">
      <div className="flex items-end gap-s">
        <Heading level="h3" id={headingId}>
          {section.title}
        </Heading>
        {channel !== undefined && (
          <a
            href={channel.url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-xxs font-sans text-medium text-foreground-secondary transition-colors hover:text-foreground-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus"
          >
            Watch on {PLATFORM_NAMES[channel.platform]}
            <ArrowUpRight aria-hidden="true" className="size-[1em]" />
          </a>
        )}
      </div>
      {section.description !== undefined && (
        <div className="flex items-start gap-m">
          {channel?.avatar !== undefined && (
            // A second way to the channel for the pointer; the text link beside the title is the
            // one keyboards and screen readers get.
            <a
              href={channel.url}
              target="_blank"
              rel="noreferrer"
              aria-hidden="true"
              tabIndex={-1}
              className="shrink-0"
            >
              <img
                src={channel.avatar}
                alt=""
                width={64}
                height={64}
                className="size-xl rounded-round transition-transform duration-300 ease-out motion-safe:hover:scale-110"
              />
            </a>
          )}
          <BodyText className="max-w-prose text-foreground-secondary">
            {section.description}
          </BodyText>
        </div>
      )}
      {section.videos.length > 0 && (
        <ul className="flex flex-col gap-l">
          {section.videos.map((video) => (
            <li
              key={video.id}
              className="grid items-start gap-m md:grid-cols-[3fr_2fr] md:gap-l"
            >
              <VideoEmbed title={video.title} vimeoId={video.vimeoId} />
              <div className="flex flex-col gap-xs">
                <Heading level="h4">{video.title}</Heading>
                <BodyText className="text-foreground-secondary">
                  {video.description}
                </BodyText>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

interface VideoEmbedProps {
  title: string;
  vimeoId: string | undefined;
}

/** The Vimeo player (do-not-track, loaded when near), or a placeholder until there's a video. */
function VideoEmbed({ title, vimeoId }: VideoEmbedProps) {
  if (vimeoId === undefined) {
    return (
      <div
        aria-hidden="true"
        className="flex aspect-video w-full items-center justify-center rounded-xl bg-background-secondary text-foreground-tertiary"
      >
        <Play className="size-l" strokeWidth={1.5} />
      </div>
    );
  }
  return (
    <iframe
      src={`https://player.vimeo.com/video/${vimeoId}?dnt=1`}
      title={title}
      loading="lazy"
      allow="fullscreen; picture-in-picture"
      allowFullScreen
      className="aspect-video w-full rounded-xl"
    />
  );
}
