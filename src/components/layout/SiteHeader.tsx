import { Link, useRouterState } from "@/lib/router";
import { HeartHandshake, Menu, Minus, Plus, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { nav, navCta, navExtraActive, navMenus, org, type NavMenu, type NavMenuLink } from "@/lib/site";
import { isActivePath, useActivePath } from "@/hooks/use-active-section";
import { SafeImage } from "@/components/ui/safe-image";

/** Router props for a menu link: its page, plus an optional section and library filter. */
const linkProps = (link: NavMenuLink) => ({
  to: link.to,
  ...(link.hash ? { hash: link.hash } : {}),
  ...(link.search ? { search: link.search } : {}),
});

function MenuLink({
  link,
  activePath,
  onNavigate,
}: {
  link: NavMenuLink;
  activePath: string;
  onNavigate: () => void;
}) {
  // A link to its own page is lit there; section (hash) links stay neutral.
  const on = !link.hash && isActivePath(activePath, link.to);
  return (
    <Link
      {...linkProps(link)}
      onClick={onNavigate}
      className={`block rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
        on ? "bg-secondary text-primary" : "text-foreground/75 hover:bg-secondary hover:text-primary"
      }`}
      aria-current={on ? "page" : undefined}
    >
      {link.label}
    </Link>
  );
}

/**
 * Grouped menus (Our Work, Resources): a plain list like the other menus — just the group
 * names. Hovering (or focusing) one opens a pop-up beside it with its pages.
 */
function PillarMenu({
  menu,
  activePath,
  onNavigate,
}: {
  menu: NavMenu;
  activePath: string;
  onNavigate: () => void;
}) {
  const columns = menu.columns ?? [];
  const [current, setCurrent] = useState<number | null>(null);

  return (
    <ul className="w-72 rounded-xl border bg-popover p-2 shadow-lg" onMouseLeave={() => setCurrent(null)}>
      {columns.map((col, i) => {
        const shown = current === i;
        const lit = (col.items ?? []).some((l) => !l.hash && isActivePath(activePath, l.to));
        return (
          <li
            key={col.label}
            className={`relative ${col.items && !col.hash && i === columns.length - 1 ? "mt-1 border-t pt-1" : ""}`}
            onMouseEnter={() => setCurrent(i)}
            onFocus={() => setCurrent(i)}
          >
            <Link
              {...linkProps(col)}
              onClick={onNavigate}
              aria-expanded={shown}
              className={`flex items-start gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                shown || lit ? "bg-secondary text-primary" : "text-foreground/75 hover:bg-secondary hover:text-primary"
              }`}
            >
              {col.num ? (
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent font-display text-[11px] font-bold text-accent-foreground shadow-xs">
                  {col.num}
                </span>
              ) : null}
              <span className="leading-snug">{col.label}</span>
            </Link>

            {shown && (
              // pl-3 bridges the gap so the pointer can move across into the pop-up.
              <div className="absolute left-full top-0 z-50 -mt-2 pl-3 animate-in fade-in-0 duration-100">
                <ul className="w-60 rounded-xl border bg-popover p-2 shadow-xl">
                  {(col.items ?? []).map((link) => (
                    <li key={link.label}>
                      <MenuLink link={link} activePath={activePath} onNavigate={onNavigate} />
                    </li>
                  ))}
                  {col.overview && (
                    <li className="mt-1 border-t pt-1">
                      <MenuLink
                        link={{ ...col, label: col.overview }}
                        activePath={activePath}
                        onNavigate={onNavigate}
                      />
                    </li>
                  )}
                </ul>
              </div>
            )}
          </li>
        );
      })}
      {(menu.links ?? []).map((link) => (
        <li key={link.label} className="mt-1 border-t pt-1" onMouseEnter={() => setCurrent(null)}>
          <MenuLink link={link} activePath={activePath} onNavigate={onNavigate} />
        </li>
      ))}
    </ul>
  );
}

function HoverMenu({
  menu,
  activePath,
  onNavigate,
}: {
  menu: NavMenu;
  activePath: string;
  onNavigate: () => void;
}) {
  // pt-2 bridges the gap under the bar so the pointer can move into the menu.
  return (
    <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-1 animate-in fade-in-0 duration-100">
      {menu.columns ? (
        <PillarMenu menu={menu} activePath={activePath} onNavigate={onNavigate} />
      ) : (
        <ul className="w-60 rounded-xl border bg-popover p-2 shadow-lg">
          {(menu.links ?? []).map((link) => (
            <li key={link.label}>
              <MenuLink link={link} activePath={activePath} onNavigate={onNavigate} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const path = useActivePath();
  // The full address (with #section), so menus also close after an in-page jump.
  const href = useRouterState({ select: (s) => s.location.href });

  // Close every menu after moving to another page or section, and on Escape.
  useEffect(() => {
    setOpen(false);
    setMenuOpen(null);
  }, [href]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      setMenuOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  const showMenu = (to: string | null) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMenuOpen(to);
  };
  // A short grace period so a slightly curved pointer path does not close the menu.
  const hideMenuSoon = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMenuOpen(null), 120);
  };
  const closeMenus = () => showMenu(null);

  /** A menu item is lit on its own page, on pages below it, and on its extra addresses. */
  const isOn = (to: string) =>
    isActivePath(path, to) || (navExtraActive[to] ?? []).some((extra) => isActivePath(path, extra));

  const desktopClass = (on: boolean) =>
    `relative block py-2 text-[15px] font-semibold transition-colors ${
      on
        ? "text-primary after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-accent"
        : "text-foreground/80 hover:text-primary"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <SafeImage src={org.logo} alt={`${org.name} logo`} fallbackSrc="/images/reads-logo.png" loading="eager" decoding="async" className="h-9 w-9 rounded-full object-cover" />
          <span className="leading-tight">
            <span className="block font-display text-base font-extrabold">{org.name}</span>
            <span className="block text-[11px] text-muted-foreground">{org.tagline}</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex xl:gap-7">
          {nav.map((item) => {
            const on = isOn(item.to);
            const menu = navMenus[item.to];
            const expanded = menuOpen === item.to;
            return (
              <div
                key={item.label}
                className="relative flex h-16 items-center"
                onMouseEnter={() => showMenu(menu ? item.to : null)}
                onMouseLeave={hideMenuSoon}
                onFocus={() => showMenu(menu ? item.to : null)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) hideMenuSoon();
                }}
              >
                <Link
                  to={item.to}
                  className={desktopClass(on)}
                  aria-current={on ? "page" : undefined}
                  aria-haspopup={menu ? "true" : undefined}
                  aria-expanded={menu ? expanded : undefined}
                  onClick={closeMenus}
                >
                  {item.label}
                </Link>
                {menu && expanded && <HoverMenu menu={menu} activePath={path} onNavigate={closeMenus} />}
              </div>
            );
          })}
        </nav>

        <Link
          to={navCta.to}
          className="ml-auto hidden items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-display text-sm font-bold text-accent-foreground shadow-sm transition-colors hover:bg-accent/90 lg:ml-0 lg:inline-flex"
        >
          <HeartHandshake className="h-4 w-4" aria-hidden /> {navCta.label}
        </Link>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-md border lg:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && <MobileNav isOn={isOn} activePath={path} onNavigate={() => setOpen(false)} />}
    </header>
  );
}

/**
 * Phone menu: items with sub-pages open in place (one at a time) instead of leaving
 * the menu, so visitors can see what is inside before choosing. Our Work groups its
 * pages by pillar, each pillar opening on its own to keep the list short.
 */
function MobileNav({
  isOn,
  activePath,
  onNavigate,
}: {
  isOn: (to: string) => boolean;
  activePath: string;
  onNavigate: () => void;
}) {
  const [openItem, setOpenItem] = useState<string | null>(
    () => nav.find((item) => navMenus[item.to] && isOn(item.to))?.to ?? null,
  );
  // Open the pillar that holds the current page, so visitors see where they are.
  const [openGroup, setOpenGroup] = useState<string | null>(
    () =>
      (openItem ? navMenus[openItem]?.columns : undefined)?.find((c) =>
        (c.items ?? []).some((l) => !l.hash && isActivePath(activePath, l.to)),
      )?.label ?? null,
  );

  const subLinkClass = (on: boolean) =>
    `block rounded-lg px-3 py-2.5 text-[15px] font-medium transition-colors ${
      on ? "bg-background text-primary shadow-sm" : "text-foreground/80 hover:bg-background hover:text-primary"
    }`;

  const SubLink = ({ link }: { link: NavMenuLink }) => {
    const on = !link.hash && isActivePath(activePath, link.to);
    return (
      <Link {...linkProps(link)} onClick={onNavigate} className={subLinkClass(on)} aria-current={on ? "page" : undefined}>
        {link.label}
      </Link>
    );
  };

  return (
    <nav
      aria-label="Mobile"
      className="h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t bg-background px-4 pb-6 pt-2 lg:hidden"
    >
      <ul className="space-y-1">
        {nav.map((item) => {
          const on = isOn(item.to);
          const menu = navMenus[item.to];
          const rowClass = `flex w-full items-center justify-between gap-3 rounded-xl px-3 py-3.5 text-left font-display text-base font-bold transition-colors ${
            on ? "text-primary" : "text-foreground"
          }`;

          if (!menu) {
            return (
              <li key={item.label}>
                <Link
                  to={item.to}
                  onClick={onNavigate}
                  className={`${rowClass} hover:bg-secondary`}
                  aria-current={on ? "page" : undefined}
                >
                  <span className="flex items-center gap-2.5">
                    <span className={`h-1.5 w-1.5 rounded-full ${on ? "bg-accent" : "bg-transparent"}`} aria-hidden />
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          }

          const expanded = openItem === item.to;
          const panelId = `mobile-menu-${item.to.replace(/\W/g, "")}`;
          const count = (menu.columns ?? []).reduce((n, c) => n + (c.items?.length ?? 0), 0) + (menu.links?.length ?? 0);

          return (
            <li key={item.label} className={`rounded-xl transition-colors ${expanded ? "bg-secondary" : ""}`}>
              <button
                type="button"
                className={`${rowClass} ${expanded ? "" : "hover:bg-secondary"}`}
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => {
                  setOpenItem(expanded ? null : item.to);
                  setOpenGroup(null);
                }}
              >
                <span className="flex items-center gap-2.5">
                  <span className={`h-1.5 w-1.5 rounded-full ${on ? "bg-accent" : "bg-transparent"}`} aria-hidden />
                  {item.label}
                </span>
                <span className="flex items-center gap-2.5">
                  <span className="text-xs font-semibold text-muted-foreground">{count}</span>
                  <span
                    className={`grid h-7 w-7 place-items-center rounded-full border ${
                      expanded ? "border-primary bg-primary text-primary-foreground" : "bg-background"
                    }`}
                    aria-hidden
                  >
                    {expanded ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  </span>
                </span>
              </button>

              {expanded && (
                <div id={panelId} className="px-2 pb-3">
                  <Link
                    to={item.to}
                    onClick={onNavigate}
                    className="mb-1 flex items-center justify-between rounded-lg border border-primary/15 bg-background px-3 py-2.5 text-sm font-bold text-primary"
                  >
                    {item.label} overview
                  </Link>

                  {menu.links && (
                    <ul>
                      {menu.links.map((link) => (
                        <li key={`${link.label}-${link.to}`}>
                          <SubLink link={link} />
                        </li>
                      ))}
                    </ul>
                  )}

                  {menu.columns && (
                    <ul className="mt-1 divide-y divide-border/70">
                      {menu.columns.map((col) => {
                        const groupOpen = openGroup === col.label;
                        const groupOn = (col.items ?? []).some((l) => !l.hash && isActivePath(activePath, l.to));
                        return (
                          <li key={col.label}>
                            <button
                              type="button"
                              className="flex w-full items-center justify-between gap-3 px-3 py-3 text-left text-sm font-semibold"
                              aria-expanded={groupOpen}
                              onClick={() => setOpenGroup(groupOpen ? null : col.label)}
                            >
                              <span className="flex items-center gap-2.5">
                                {col.num ? (
                                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent font-display text-[11px] font-bold text-accent-foreground shadow-xs">
                                    {col.num}
                                  </span>
                                ) : null}
                                <span className={groupOn ? "text-primary" : "text-foreground"}>{col.label}</span>
                              </span>
                              <span className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
                                {col.items?.length ?? 0}
                                {groupOpen ? <Minus className="h-3.5 w-3.5" aria-hidden /> : <Plus className="h-3.5 w-3.5" aria-hidden />}
                              </span>
                            </button>
                            {groupOpen && (
                              <ul className="mb-2 ml-3 border-l-2 border-accent/60 pl-2">
                                {(col.items ?? []).map((link) => (
                                  <li key={`${link.label}-${link.to}`}>
                                    <SubLink link={link} />
                                  </li>
                                ))}
                                {col.overview && (
                                  <li>
                                    <Link
                                      {...linkProps(col)}
                                      onClick={onNavigate}
                                      className="block px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary"
                                    >
                                      {col.overview}
                                    </Link>
                                  </li>
                                )}
                              </ul>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <Link
        to={navCta.to}
        onClick={onNavigate}
        className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3.5 font-display text-base font-bold text-accent-foreground"
      >
        <HeartHandshake className="h-5 w-5" aria-hidden /> {navCta.label}
      </Link>
    </nav>
  );
}
