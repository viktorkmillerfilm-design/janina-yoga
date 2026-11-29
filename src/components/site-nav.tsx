import { NAV } from "@/lib/content";

type NavItem = { href: string; label: string };

function Links({ items, className }: { items: readonly NavItem[]; className: string }) {
  return items.map((item) => (
    <a key={item.label} href={item.href} className={className}>
      {item.label}
    </a>
  ));
}

export function SiteNav({
  items = NAV,
  linkClassName,
  navClassName,
  summaryClassName,
  panelClassName,
  desktop = "md",
}: {
  items?: readonly NavItem[];
  linkClassName: string;
  navClassName?: string;
  summaryClassName?: string;
  panelClassName?: string;
  desktop?: "md" | "lg";
}) {
  const desktopClass = desktop === "lg" ? "hidden lg:flex" : "hidden md:flex";
  const mobileClass = desktop === "lg" ? "lg:hidden" : "md:hidden";

  return (
    <>
      <nav aria-label="Angebot" className={`${desktopClass} items-center ${navClassName ?? ""}`}>
        <Links items={items} className={linkClassName} />
      </nav>
      <details className={`relative ${mobileClass}`}>
        <summary className={`cursor-pointer select-none ${summaryClassName ?? ""}`}>Menü</summary>
        <div
          className={`absolute right-0 z-40 mt-3 flex min-w-56 flex-col p-3 shadow-lg ${panelClassName ?? ""}`}
        >
          <Links items={items} className={linkClassName} />
        </div>
      </details>
    </>
  );
}
