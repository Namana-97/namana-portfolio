import { ArrowUpRight } from "lucide-react";

interface LinkClusterItem {
  label: string;
  href?: string;
  url?: string;
}

interface LinkClusterProps {
  links: LinkClusterItem[];
  compact?: boolean;
}

export function LinkCluster({ links, compact = false }: LinkClusterProps) {
  return (
    <div className={`link-cluster${compact ? " link-cluster--compact" : ""}`}>
      {links.map((link) => {
        const href = link.href ?? link.url;

        if (!href) {
          return null;
        }

        return (
          <a
            key={`${link.label}-${href}`}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noreferrer" : undefined}
            className="action-link"
          >
            <span>{link.label}</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        );
      })}
    </div>
  );
}
