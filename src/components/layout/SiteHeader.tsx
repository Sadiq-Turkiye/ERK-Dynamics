"use client";
import { site } from "@/content/site";
import { Logo } from "./Logo";
import { nav, productCategories } from "@/content/navigation";
import { publishedProducts } from "@/content/products";
import { useReloadOnSamePageLink } from "@/hooks/useReloadOnSamePageLink";
import { externalLinkProps } from "@/lib/links";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const PRODUCTS_NAV_HREF = "products-services";
const EXOSKELETON_CATEGORY = "Exoskeleton";
const EXCLUSIVE_NOTE = "Exclusive distributor for Türkiye";

const productHref = (slug: string) => `/products/${slug}`;

export function SiteHeader() {
  const pathname = usePathname();
  return <HeaderForPath key={pathname} pathname={pathname} />;
}

function HeaderForPath({ pathname }: { pathname: string }) {
  const currentPath = pathname.replace(/\/+$/, "") || "/";
  const isProduct = currentPath.startsWith("/products/");
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [exoskeletonsOpen, setExoskeletonsOpen] = useState(false);
  const scrolled = useScrolledPast(24);
  const onDark = useHeaderOnDark(isProduct);
  useReloadOnSamePageLink();

  const toggleMenu = () => {
    const nextOpen = !open;
    setOpen(nextOpen);
    // Opening the menu on a product page expands the path to that product.
    if (nextOpen) {
      setProductsOpen(isProduct);
      setExoskeletonsOpen(isProduct);
    }
  };

  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header
        className={`header ${onDark ? "on-dark" : ""} ${scrolled ? "scrolled" : ""} ${open ? "menu-open" : ""}`}
      >
        <Logo />
        <nav className="desktop-nav" aria-label="Primary">
          {nav.map(([href, label]) =>
            href === PRODUCTS_NAV_HREF ? (
              <DesktopProductsMenu
                key={href}
                label={label}
                currentPath={currentPath}
                isProduct={isProduct}
              />
            ) : (
              <Link
                key={href}
                href={`/${href}`}
                className={currentPath === `/${href}` ? "active" : ""}
              >
                {label}
              </Link>
            ),
          )}
        </nav>
        <div className="header-actions">
          <button
            className="menu-button"
            onClick={toggleMenu}
            aria-expanded={open}
            aria-controls="site-menu"
          >
            <span>{open ? "Close" : "Menu"}</span>
            <i />
            <i />
          </button>
        </div>
      </header>
      <div
        id="site-menu"
        className={`menu-panel ${open ? "open" : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="menu-grid">
          <div className="menu-links">
            {nav.map(([href, label], i) =>
              href === PRODUCTS_NAV_HREF ? (
                <MobileProductsMenu
                  key={href}
                  label={label}
                  index={i}
                  currentPath={currentPath}
                  productsOpen={productsOpen}
                  exoskeletonsOpen={exoskeletonsOpen}
                  onNavigate={() => setOpen(false)}
                  onToggleProducts={() => {
                    setProductsOpen((current) => !current);
                    if (productsOpen) setExoskeletonsOpen(false);
                  }}
                  onToggleExoskeletons={() => setExoskeletonsOpen((current) => !current)}
                />
              ) : (
                <Link key={href} href={`/${href}`}>
                  <small>0{i + 1}</small>
                  {label}
                </Link>
              ),
            )}
          </div>
          <aside>
            <p className="eyebrow">DIRECT ACCESS</p>
            {publishedProducts.map((product) => (
              <Link key={product.slug} href={productHref(product.slug)}>
                {product.name} <span className="site-arrow" aria-hidden="true" />
              </Link>
            ))}
            <Link href="/become-a-partner">
              Become a partner <span className="site-arrow" aria-hidden="true" />
            </Link>
            <div className="menu-contact">
              <a href={site.phoneHref}>{site.phone}</a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

function DesktopProductsMenu({
  label,
  currentPath,
  isProduct,
}: {
  label: string;
  currentPath: string;
  isProduct: boolean;
}) {
  return (
    <div className="nav-products">
      <Link
        href={`/${PRODUCTS_NAV_HREF}`}
        className={currentPath === `/${PRODUCTS_NAV_HREF}` || isProduct ? "active" : ""}
        aria-haspopup="true"
      >
        {label}
      </Link>
      <div className="nav-products-dropdown">
        <div className="nav-products-dropdown-head">
          <div>
            <span className="nav-products-eyebrow">Product categories</span>
            <strong></strong>
          </div>
          <Link href="/products-services">
            View all technologies <span className="site-arrow" aria-hidden="true" />
          </Link>
        </div>
        <div className="nav-products-grid">
          {productCategories.map((category) =>
            category.name === EXOSKELETON_CATEGORY ? (
              <div
                key={category.name}
                className={`nav-product-category nav-product-category--exoskeletons ${isProduct ? "is-current" : ""}`}
              >
                <strong>{category.name}</strong>
                <div className="nav-exoskeleton-products">
                  <ExoskeletonLinks currentPath={currentPath} labelTag="b" />
                </div>
                <p className="nav-exoskeleton-note">{EXCLUSIVE_NOTE}</p>
              </div>
            ) : (
              <a
                key={category.name}
                className="nav-product-category"
                href={category.href}
                {...externalLinkProps}
              >
                <strong>{category.name}</strong>
                <i>
                  Visit Think Metric <span className="site-arrow" aria-hidden="true" />
                </i>
              </a>
            ),
          )}
        </div>
      </div>
    </div>
  );
}

function MobileProductsMenu({
  label,
  index,
  currentPath,
  productsOpen,
  exoskeletonsOpen,
  onNavigate,
  onToggleProducts,
  onToggleExoskeletons,
}: {
  label: string;
  index: number;
  currentPath: string;
  productsOpen: boolean;
  exoskeletonsOpen: boolean;
  onNavigate: () => void;
  onToggleProducts: () => void;
  onToggleExoskeletons: () => void;
}) {
  return (
    <div className={`menu-product-group ${productsOpen ? "is-open" : ""}`}>
      <div className="menu-disclosure">
        <Link className="menu-disclosure-link" href={`/${PRODUCTS_NAV_HREF}`} onClick={onNavigate}>
          <small>0{index + 1}</small>
          <span>{label}</span>
        </Link>
        <button
          className="menu-disclosure-toggle"
          type="button"
          aria-expanded={productsOpen}
          aria-controls="mobile-product-categories"
          aria-label={`${productsOpen ? "Hide" : "Show"} product categories`}
          onClick={onToggleProducts}
        >
          <i className="menu-chevron" aria-hidden="true" />
        </button>
      </div>
      <div
        id="mobile-product-categories"
        className="menu-product-categories"
        hidden={!productsOpen}
      >
        {productCategories.map((category) =>
          category.name === EXOSKELETON_CATEGORY ? (
            <div
              key={category.name}
              className={`menu-exoskeleton-category ${exoskeletonsOpen ? "is-open" : ""}`}
            >
              <button
                className="menu-category-disclosure"
                type="button"
                aria-expanded={exoskeletonsOpen}
                aria-controls="mobile-exoskeleton-products"
                onClick={onToggleExoskeletons}
              >
                <strong>{category.name}</strong>
                <i className="menu-chevron" aria-hidden="true" />
              </button>
              <div
                id="mobile-exoskeleton-products"
                className="menu-exoskeleton-products"
                hidden={!exoskeletonsOpen}
              >
                <ExoskeletonLinks currentPath={currentPath} labelTag="span" />
                <p className="menu-exoskeleton-note">{EXCLUSIVE_NOTE}</p>
              </div>
            </div>
          ) : (
            <a key={category.name} href={category.href} {...externalLinkProps}>
              <strong>{category.name}</strong>
            </a>
          ),
        )}
      </div>
    </div>
  );
}

function ExoskeletonLinks({
  currentPath,
  labelTag: Label,
}: {
  currentPath: string;
  labelTag: "b" | "span";
}) {
  return publishedProducts.map((product) => {
    const href = productHref(product.slug);
    const isCurrent = currentPath === href;
    return (
      <Link
        key={product.slug}
        href={href}
        className={isCurrent ? "is-active" : ""}
        aria-current={isCurrent ? "page" : undefined}
      >
        <Label>{product.name}</Label>
      </Link>
    );
  });
}

/** True once the page has scrolled further than `offset` pixels. */
function useScrolledPast(offset: number) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > offset);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [offset]);
  return scrolled;
}

/**
 * Product pages open on a dark hero, so the header starts in its dark style and
 * switches back while it sits over a `[data-header-light]` section.
 */
function useHeaderOnDark(isProduct: boolean) {
  const [onDark, setOnDark] = useState(isProduct);
  useEffect(() => {
    if (!isProduct) return;
    const probeY = 40;
    const update = () => {
      const lights = document.querySelectorAll<HTMLElement>("[data-header-light]");
      const overLight = Array.from(lights).some((element) => {
        const rect = element.getBoundingClientRect();
        return rect.top <= probeY && rect.bottom >= probeY;
      });
      setOnDark(!overLight);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isProduct]);
  return onDark;
}
