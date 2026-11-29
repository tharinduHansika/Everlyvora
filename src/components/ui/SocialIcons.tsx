import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Social profile icons. Only networks with a URL in `siteConfig.social`
 * are shown, so there are never dead links.
 */

const paths = {
  x: "M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.17h1.7L7.4 4.74H5.58l11.09 14.43Z",
  linkedin:
    "M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm3.2 7.2H5V19h2.2v-8.8ZM6.1 5.6a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6ZM19 13.9c0-2.5-1.4-3.9-3.4-3.9-1.3 0-2.1.7-2.5 1.3v-1.1H11V19h2.2v-4.6c0-1.2.5-2.1 1.7-2.1 1.1 0 1.6.8 1.6 2.1V19H19v-5.1Z",
  facebook:
    "M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z",
  instagram:
    "M12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2Zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm4.8-8.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2ZM12 3c-2.4 0-2.7 0-3.7.1-2.6.1-4.1 1.6-4.2 4.2C4 8.3 4 8.6 4 12s0 3.7.1 4.7c.1 2.6 1.6 4.1 4.2 4.2 1 .1 1.3.1 3.7.1s2.7 0 3.7-.1c2.6-.1 4.1-1.6 4.2-4.2.1-1 .1-1.3.1-4.7s0-3.7-.1-4.7c-.1-2.6-1.6-4.1-4.2-4.2C14.7 3 14.4 3 12 3Z",
} as const;

const labels: Record<keyof typeof paths, string> = {
  x: "X (Twitter)",
  linkedin: "LinkedIn",
  facebook: "Facebook",
  instagram: "Instagram",
};

export function SocialIcons({ className }: { className?: string }) {
  const networks = (Object.keys(paths) as Array<keyof typeof paths>).filter((key) => siteConfig.social[key]);
  if (!networks.length) return null;

  return (
    <ul className={cn("flex items-center gap-4", className)}>
      {networks.map((network) => (
        <li key={network}>
          <a
            href={siteConfig.social[network]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${siteConfig.shortName} on ${labels[network]}`}
            className="flex size-9 items-center justify-center text-primary transition-transform duration-300 hover:-translate-y-0.5"
          >
            <svg viewBox="0 0 24 24" aria-hidden className="size-6 fill-current">
              <path d={paths[network]} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
