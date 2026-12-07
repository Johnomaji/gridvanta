/*
 * LinkedIn badge on a team card. Until a member's real profile link is
 * added, it points to LinkedIn's home page as a placeholder.
 */
export const LINKEDIN_PLACEHOLDER = "https://www.linkedin.com/";

export function LinkedInLink({
  name,
  href = LINKEDIN_PLACEHOLDER,
  className = "",
}: {
  name: string;
  href?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} on LinkedIn`}
      className={`z-10 grid size-9 place-items-center rounded-[6px] bg-white text-[#0a66c2] shadow-[0_6px_18px_-6px_rgb(0_0_0/0.45)] transition-transform duration-200 hover:-translate-y-0.5 ${className}`}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
      </svg>
    </a>
  );
}
