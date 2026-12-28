import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import styles from "./IconLink.module.css";

interface IconLinkProps {
  href: string;
  icon: LucideIcon;
  label: string;
  internal?: boolean;
}

export function IconLink({
  href,
  icon: Icon,
  label,
  internal = false,
}: IconLinkProps) {
  const icon = <Icon size={20} aria-hidden="true" />;

  if (internal) {
    return (
      <Link href={href} className={styles.link} aria-label={label}>
        {icon}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={styles.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
      {icon}
    </a>
  );
}
