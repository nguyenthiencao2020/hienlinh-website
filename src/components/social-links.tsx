import { SITE } from "@/lib/site-config";
import { FacebookIcon, GlobeIcon, YoutubeIcon } from "./icons";

const SOCIALS = [
  { href: SITE.socials.facebook, label: "Facebook", Icon: FacebookIcon, always: true },
  { href: SITE.socials.youtube, label: "YouTube", Icon: YoutubeIcon, always: true },
  { href: SITE.socials.other, label: "Kênh khác", Icon: GlobeIcon, always: false },
].filter((s) => s.href || s.always);

// Kênh chưa có link vẫn giữ chỗ bằng icon mờ, không bấm được. Điền link trong
// site-config.ts là icon tự chuyển thành liên kết thật.
export function SocialLinks({ className, hoverClassName }: { className: string; hoverClassName: string }) {
  const base = `flex h-10 w-10 items-center justify-center rounded-full ${className}`;
  return (
    <>
      {SOCIALS.map(({ href, label, Icon }) =>
        href ? (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className={`${base} ${hoverClassName}`}
          >
            <Icon className="h-4 w-4" />
          </a>
        ) : (
          <span key={label} role="img" aria-label={`${label} (đang cập nhật)`} title={`${label}: đang cập nhật`} className={`${base} opacity-60`}>
            <Icon className="h-4 w-4" />
          </span>
        ),
      )}
    </>
  );
}
