"use client";

/**
 * Small routing layer used by every page. The pages were first written with
 * TanStack Router; this file keeps the same vocabulary (`Link to=...`,
 * `createFileRoute`, `useRouterState`, `useNavigate`) on top of Next.js so the
 * page code stays readable and identical to the original site.
 */
import NextLink from "next/link";
import {
  notFound as nextNotFound,
  useParams as useNextParams,
  usePathname,
  useRouter as useNextRouter,
  useSearchParams,
} from "next/navigation";
import {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useState,
  type AnchorHTMLAttributes,
  type ComponentType,
  type ReactNode,
} from "react";

type SearchInput = Record<string, string | number | boolean | null | undefined>;

/** Turns `to`, `params`, `search` and `hash` into a plain address. */
export function buildHref(
  to: string,
  params?: Record<string, string>,
  search?: SearchInput,
  hash?: string,
): string {
  let path = to;
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      path = path.replace(`$${key}`, encodeURIComponent(value));
    }
  }
  const qs = new URLSearchParams();
  if (search) {
    for (const [key, value] of Object.entries(search)) {
      if (value !== undefined && value !== null && value !== "") qs.set(key, String(value));
    }
  }
  const query = qs.toString();
  return `${path}${query ? `?${query}` : ""}${hash ? `#${hash}` : ""}`;
}

export type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to: string;
  params?: Record<string, string>;
  search?: SearchInput;
  hash?: string;
  replace?: boolean;
  resetScroll?: boolean;
  preload?: unknown;
  activeOptions?: unknown;
  activeProps?: unknown;
  children?: ReactNode;
};

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { to, params, search, hash, replace, resetScroll, preload: _preload, activeOptions: _ao, activeProps: _ap, ...rest },
  ref,
) {
  const href = buildHref(to, params, search, hash);
  if (/^(https?:|mailto:|tel:)/.test(to)) return <a ref={ref} href={href} {...rest} />;
  return <NextLink ref={ref} href={href} replace={replace} scroll={resetScroll !== false} {...rest} />;
});

/* ---------- search parameters (used by the Resources filter) ---------- */

const SearchContext = createContext<Record<string, string> | null>(null);

/** Supplies the address's `?key=value` pairs to the page below it. */
export function UrlSearchProvider({ children }: { children: ReactNode }) {
  const params = useSearchParams();
  const value: Record<string, string> = {};
  params.forEach((v, k) => {
    value[k] = v;
  });
  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
}

/* ---------- route definitions ---------- */

type RouteParams = { slug: string };

type RouteOptions<TSearch, TLoader> = {
  component: ComponentType;
  head?: (ctx: { params: RouteParams; loaderData?: TLoader }) => unknown;
  loader?: (ctx: { params: RouteParams }) => TLoader;
  beforeLoad?: (ctx: { params: RouteParams }) => void;
  validateSearch?: (search: Record<string, unknown>) => TSearch;
  notFoundComponent?: ComponentType;
  errorComponent?: ComponentType<ErrorComponentProps>;
};

export type ErrorComponentProps = { error: unknown; reset: () => void };

export function createFileRoute(_path: string) {
  return function define<TSearch = Record<string, never>, TLoader = undefined>(
    options: RouteOptions<TSearch, TLoader>,
  ) {
    return {
      options,
      useParams(): RouteParams {
        return useNextParams() as unknown as RouteParams;
      },
      useSearch(): TSearch {
        const raw = useContext(SearchContext) ?? {};
        return options.validateSearch ? options.validateSearch(raw) : (raw as unknown as TSearch);
      },
      useLoaderData(): TLoader {
        const params = useNextParams() as unknown as RouteParams;
        return options.loader ? options.loader({ params }) : (undefined as TLoader);
      },
    };
  };
}

export function notFound(): never {
  nextNotFound();
}

/* ---------- navigation state ---------- */

type LocationState = { location: { pathname: string; search: string; hash: string; href: string } };

export function useRouterState<T>({ select }: { select: (state: LocationState) => T }): T {
  const pathname = usePathname() ?? "/";
  const [extra, setExtra] = useState({ search: "", hash: "" });
  useEffect(() => {
    setExtra({ search: window.location.search, hash: window.location.hash });
  }, [pathname]);
  return select({
    location: { pathname, search: extra.search, hash: extra.hash, href: `${pathname}${extra.search}${extra.hash}` },
  });
}

type NavigateOptions = {
  to?: string;
  params?: Record<string, string>;
  search?: SearchInput;
  hash?: string;
  replace?: boolean;
  resetScroll?: boolean;
};

export function useNavigate(_opts?: { from?: string }) {
  const router = useNextRouter();
  const pathname = usePathname() ?? "/";
  return (opts: NavigateOptions) => {
    const href = buildHref(opts.to ?? pathname, opts.params, opts.search, opts.hash);
    const scroll = opts.resetScroll !== false;
    if (opts.replace) router.replace(href, { scroll });
    else router.push(href, { scroll });
  };
}

export function useRouter() {
  const router = useNextRouter();
  return { invalidate: () => router.refresh(), navigate: (to: string) => router.push(to) };
}
