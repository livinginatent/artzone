import Image from "next/image";
import { Link } from "@/i18n/navigation";

type SiteLogoProps = {
  className?: string;
  name: string;
  variant?: "header" | "footer";
  linked?: boolean;
};

export function SiteLogo({
  className = "",
  name,
  variant = "header",
  linked = true,
}: SiteLogoProps) {
  const isHeader = variant === "header";

  const content = (
    <span
      className={`relative block aspect-[480/314] shrink-0 overflow-hidden rounded-lg ${
        isHeader
          ? "h-12 sm:h-14 md:h-16"
          : "h-11 sm:h-12 md:h-14"
      }`}
    >
      <Image
        alt={name}
        className="rounded-lg object-contain object-left"
        fill
        priority={isHeader}
        sizes="(max-width: 768px) 140px, 200px"
        src="/artzone-logo.webp"
      />
    </span>
  );

  if (linked) {
    return (
      <Link
        href="/"
        className={`inline-flex max-w-[calc(100%-4rem)] ${className}`}
      >
        {content}
      </Link>
    );
  }

  return <span className={className}>{content}</span>;
}
