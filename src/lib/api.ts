import type { Metadata } from "next";
import type {
  CateringProduct,
  MenuCategory,
  MenuCategoryIcon,
  MenuCategorySlug,
} from "@/data/menus";
import type { ServicePackage, ServiceSlug } from "@/data/services";
import type { FooterLinkItem, NavItem } from "@/types/hospitality";

export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000"
).replace(/\/+$/, "");

export class ApiError extends Error {
  status: number;
  errors: Record<string, string[]>;

  constructor(
    message: string,
    status: number,
    errors: Record<string, string[]> = {}
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

/* -------------------------------------------------------------------------- */
/* API v1 Response Types (mirrors backend/docs/API_CONTRACT.md)                */
/* -------------------------------------------------------------------------- */

export interface ApiSocialLink {
  platform: string;
  label: string;
  url: string;
}

export interface ApiNavItem {
  label: string;
  href: string;
  slug?: string;
  meta?: string;
  icon?: string | null;
  children?: ApiNavItem[];
}

export interface ApiBootstrapData {
  site: {
    brand: string;
    tagline: string;
    announcement: string;
    location: string;
    address: string;
    phone_display: string;
    phone_href: string;
    email: string;
    hours: string;
    response_sla: string;
    description: string;
    footer_copyright: string;
    logo_main_url: string | null;
    logo_white_url: string | null;
    favicon_url: string | null;
    footer_bg_url: string | null;
    social_links: ApiSocialLink[];
  };
  navigation: {
    header: ApiNavItem[];
    footer_company: FooterLinkItem[];
    footer_services: FooterLinkItem[];
    footer_legal: FooterLinkItem[];
  };
  categories_summary: Array<{
    id: number;
    slug: string;
    index: string;
    title: string;
    item_count_label: string;
    href: string;
  }>;
  services_summary: Array<{
    id: number;
    slug: string;
    title: string;
    guest_range_label: string;
    href: string;
  }>;
  seo_defaults: {
    meta_title: string;
    meta_description: string;
    meta_keywords: string;
    og_image_url: string | null;
  };
}

export interface ApiCateringCategory {
  id: number;
  slug: string;
  index: string;
  title: string;
  item_count_label: string;
  description: string;
  icon: string | null;
  image_url: string | null;
  href: string;
  items_count?: number;
  items?: ApiCateringItem[];
}

export interface ApiCateringItem {
  id: number;
  slug: string;
  category_id: number;
  category_slug: string | null;
  category_title: string | null;
  course: string | null;
  name: string;
  description: string | null;
  price: number;
  price_unit: string;
  formatted_price: string;
  serves_label: string | null;
  min_order_qty: number;
  tag: string | null;
  dietary_tags: string[];
  allergens: string[];
  image_url: string | null;
  href: string;
  is_featured: boolean;
  available: boolean;
}

export interface ApiServicePackage {
  id: number;
  slug: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  min_guests: number;
  max_guests: number | null;
  guest_range_label: string;
  starting_price: number;
  price_prefix: string | null;
  starting_price_unit: string;
  formatted_starting_price: string;
  image_url: string | null;
  image_alt: string;
  highlights: string[];
  included: string[];
  cta_label: string;
  cta_href: string;
  href: string;
}

export interface ApiProcessStep {
  id: number;
  step_number: string;
  title: string;
  description: string;
  icon: string | null;
}

export interface ApiFaq {
  id: number;
  category: string;
  question: string;
  answer: string;
}

export interface ApiCmsSection {
  page_slug: string;
  section_key: string;
  label: string;
  content: Record<string, unknown>;
}

export interface ApiTestimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  avatar_url: string | null;
  rating: number;
  is_featured: boolean;
}

export interface ApiTeamMember {
  id: number;
  name: string;
  role: string;
  bio: string | null;
  image_url: string | null;
}

export interface ApiGalleryMoment {
  id: number;
  image_url: string | null;
  alt_text: string | null;
  caption: string | null;
  location: string | null;
}

export interface ApiCmsEvent {
  id: number;
  slug: string;
  category: string;
  title: string;
  subtitle: string | null;
  starting_price: number | null;
  price_unit: string | null;
  formatted_price: string | null;
  image_url: string | null;
  href: string;
}

export interface ApiPartnerBrand {
  id: number;
  name: string;
  subtitle: string | null;
  variant: string;
  logo_url: string | null;
}

export interface ApiPageSeo {
  meta_title?: string | null;
  meta_description?: string | null;
  og_image_url?: string | null;
}

export interface ApiHomeData {
  seo?: ApiPageSeo;
  cms_sections: Record<string, ApiCmsSection>;
  categories: ApiCateringCategory[];
  products: ApiCateringItem[];
  packages: ApiServicePackage[];
  process_steps: ApiProcessStep[];
  testimonials: ApiTestimonial[];
  team_members: ApiTeamMember[];
  moments: ApiGalleryMoment[];
  events: ApiCmsEvent[];
  partner_brands: ApiPartnerBrand[];
}

export interface ApiPageData {
  slug: string;
  seo?: ApiPageSeo;
  cms_sections: Record<string, ApiCmsSection>;
  faqs?: ApiFaq[];
  events?: ApiCmsEvent[];
  moments?: ApiGalleryMoment[];
  team_members?: ApiTeamMember[];
  testimonials?: ApiTestimonial[];
  process_steps?: ApiProcessStep[];
  partner_brands?: ApiPartnerBrand[];
}

export interface ProposalPayload {
  name: string;
  email: string;
  phone?: string;
  event_date?: string;
  event_time?: string;
  event_type?: string;
  occasion?: string;
  guest_count?: number;
  venue?: string;
  service_package_slug?: string;
  selected_items?: unknown[];
  budget_range?: string;
  dietary_notes?: string;
  inquiry_type?: "proposal" | "quick_inquiry" | "booking_drawer";
}

export interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  event_date?: string;
  guest_count?: number;
  service_slug?: string;
  category_slug?: string;
  message: string;
}

export interface SubmissionResponse {
  reference_number: string;
  status: string;
  message: string;
}

/* -------------------------------------------------------------------------- */
/* Internal Fetch Helper                                                      */
/* -------------------------------------------------------------------------- */

function extractApiError(
  status: number,
  body: unknown
): ApiError {
  if (status === 429) {
    return new ApiError(
      "Too many requests. Please wait a moment and try again.",
      429
    );
  }

  if (body && typeof body === "object") {
    const obj = body as {
      message?: unknown;
      errors?: Record<string, string[]>;
    };
    const msg =
      typeof obj.message === "string" && obj.message.trim() !== ""
        ? obj.message
        : `Request failed with status ${status}.`;
    return new ApiError(msg, status, obj.errors ?? {});
  }

  return new ApiError(`Request failed with status ${status}.`, status);
}

async function apiGet<T>(path: string): Promise<T> {
  const url = `${API_BASE_URL}${path}`;
  const res = await fetch(url, {
    method: "GET",
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  if (!res.ok) {
    let body: unknown = null;
    try {
      body = await res.json();
    } catch {
      body = null;
    }
    throw extractApiError(res.status, body);
  }

  return (await res.json()) as T;
}

async function apiPost<T>(path: string, payload: unknown): Promise<T> {
  const url = `${API_BASE_URL}${path}`;
  let res: Response;

  try {
    res = await fetch(url, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new ApiError(
      "Unable to reach the catering server right now. Please try again shortly.",
      0
    );
  }

  let body: unknown = null;
  try {
    body = await res.json();
  } catch {
    body = null;
  }

  if (!res.ok) {
    throw extractApiError(res.status, body);
  }

  return body as T;
}

/* -------------------------------------------------------------------------- */
/* Public API Methods                                                         */
/* -------------------------------------------------------------------------- */

export async function fetchBootstrap(): Promise<ApiBootstrapData | null> {
  try {
    const json = await apiGet<{ data: ApiBootstrapData }>("/api/v1/bootstrap");
    return json.data;
  } catch (err) {
    console.warn("[api] fetchBootstrap failed, using local fallback:", err);
    return null;
  }
}

export async function fetchHome(): Promise<ApiHomeData | null> {
  try {
    const json = await apiGet<{ data: ApiHomeData }>("/api/v1/home");
    return json.data;
  } catch (err) {
    console.warn("[api] fetchHome failed, using local fallback:", err);
    return null;
  }
}

export async function fetchMenuCategories(): Promise<ApiCateringCategory[] | null> {
  try {
    const json = await apiGet<{ data: ApiCateringCategory[] }>(
      "/api/v1/menus/categories"
    );
    return json.data;
  } catch (err) {
    console.warn("[api] fetchMenuCategories failed, using local fallback:", err);
    return null;
  }
}

export async function fetchMenuCategoryBySlug(
  slug: string
): Promise<{
  category: ApiCateringCategory;
  other_categories: ApiCateringCategory[];
} | null | "not_found"> {
  try {
    const json = await apiGet<{
      data: {
        category: ApiCateringCategory;
        other_categories: ApiCateringCategory[];
      };
    }>(`/api/v1/menus/categories/${encodeURIComponent(slug)}`);
    return json.data;
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) {
      return "not_found";
    }
    console.warn(`[api] fetchMenuCategoryBySlug(${slug}) failed:`, err);
    return null;
  }
}

export async function fetchProducts(params?: {
  q?: string;
  category?: string;
  featured?: boolean;
}): Promise<ApiCateringItem[] | null> {
  const qs = new URLSearchParams();
  if (params?.q) qs.set("q", params.q);
  if (params?.category) qs.set("category", params.category);
  if (params?.featured) qs.set("featured", "1");
  const suffix = qs.toString() ? `?${qs.toString()}` : "";

  try {
    const json = await apiGet<{ data: ApiCateringItem[] }>(
      `/api/v1/products${suffix}`
    );
    return json.data;
  } catch (err) {
    console.warn("[api] fetchProducts failed, using local fallback:", err);
    return null;
  }
}

export async function fetchProductBySlug(
  slug: string
): Promise<{
  product: ApiCateringItem;
  related_products: ApiCateringItem[];
} | null | "not_found"> {
  try {
    const json = await apiGet<{
      data: {
        product: ApiCateringItem;
        related_products: ApiCateringItem[];
      };
    }>(`/api/v1/products/${encodeURIComponent(slug)}`);
    return json.data;
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) {
      return "not_found";
    }
    console.warn(`[api] fetchProductBySlug(${slug}) failed:`, err);
    return null;
  }
}

export async function fetchServices(): Promise<{
  packages: ApiServicePackage[];
  process_steps: ApiProcessStep[];
  faqs: ApiFaq[];
} | null> {
  try {
    const json = await apiGet<{
      data: {
        packages: ApiServicePackage[];
        process_steps: ApiProcessStep[];
        faqs: ApiFaq[];
      };
    }>("/api/v1/services");
    return json.data;
  } catch (err) {
    console.warn("[api] fetchServices failed, using local fallback:", err);
    return null;
  }
}

export async function fetchServiceBySlug(
  slug: string
): Promise<{
  package: ApiServicePackage;
  other_packages: ApiServicePackage[];
} | null | "not_found"> {
  try {
    const json = await apiGet<{
      data: {
        package: ApiServicePackage;
        other_packages: ApiServicePackage[];
      };
    }>(`/api/v1/services/${encodeURIComponent(slug)}`);
    return json.data;
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) {
      return "not_found";
    }
    console.warn(`[api] fetchServiceBySlug(${slug}) failed:`, err);
    return null;
  }
}

export async function fetchPage(
  slug: string
): Promise<ApiPageData | null | "not_found"> {
  try {
    const json = await apiGet<{ data: ApiPageData }>(
      `/api/v1/pages/${encodeURIComponent(slug)}`
    );
    return json.data;
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) {
      return "not_found";
    }
    console.warn(`[api] fetchPage(${slug}) failed, using local fallback:`, err);
    return null;
  }
}

export async function submitProposal(
  payload: ProposalPayload
): Promise<SubmissionResponse> {
  const json = await apiPost<{ data: SubmissionResponse }>(
    "/api/v1/proposals",
    payload
  );
  return json.data;
}

export async function submitContact(
  payload: ContactPayload
): Promise<SubmissionResponse> {
  const json = await apiPost<{ data: SubmissionResponse }>(
    "/api/v1/contact",
    payload
  );
  return json.data;
}

/* -------------------------------------------------------------------------- */
/* Storefront View Mappers (preserve exact component contracts)               */
/* -------------------------------------------------------------------------- */

const ICON_FALLBACK: MenuCategoryIcon = "platters";
const KNOWN_ICONS = new Set<string>([
  "breakfast",
  "lunch",
  "sides",
  "platters",
  "hors-doeuvres",
  "themed",
  "vegetarian",
  "desserts",
  "beverages",
]);

export function mapApiCategoryToStorefront(
  cat: ApiCateringCategory
): MenuCategory {
  const icon =
    cat.icon && KNOWN_ICONS.has(cat.icon)
      ? (cat.icon as MenuCategoryIcon)
      : ICON_FALLBACK;

  return {
    id: cat.slug as MenuCategorySlug,
    slug: cat.slug as MenuCategorySlug,
    index: cat.index,
    title: cat.title,
    itemCountLabel: cat.item_count_label,
    description: cat.description,
    href: cat.href || `/menus/${cat.slug}`,
    image: cat.image_url || "/images/category/breakfast.webp",
    icon,
  };
}

export function mapApiItemToStorefront(item: ApiCateringItem): CateringProduct {
  return {
    id: String(item.id),
    slug: item.slug,
    category: item.category_title || "Catering Menu",
    categorySlug: (item.category_slug || "breakfast") as MenuCategorySlug,
    course: item.course || "",
    name: item.name,
    description: item.description || "",
    price: item.formatted_price,
    serves: item.serves_label || `Min. ${item.min_order_qty} guests`,
    tag: item.tag || "",
    dietaryTags: item.dietary_tags ?? [],
    image: item.image_url || "/images/category/breakfast.webp",
    href: item.href || `/products/${item.slug}`,
  };
}

export function mapApiServiceToStorefront(
  pkg: ApiServicePackage
): ServicePackage {
  return {
    id: pkg.slug as ServiceSlug,
    slug: pkg.slug as ServiceSlug,
    href: `/services/${pkg.slug as ServiceSlug}`,
    eyebrow: pkg.eyebrow,
    title: pkg.title,
    subtitle: pkg.subtitle,
    guestRange: pkg.guest_range_label,
    startingPrice: pkg.formatted_starting_price,
    imageSrc: pkg.image_url || "/images/services/private-dinner.webp",
    imageAlt: pkg.image_alt || pkg.title,
    highlights: pkg.highlights ?? [],
    included: pkg.included ?? [],
    ctaLabel: pkg.cta_label || "Request Proposal",
    ctaHref: pkg.cta_href || "/#proposal",
  };
}

export function buildPageMetadata(
  seo: ApiPageSeo | null | undefined,
  fallback: {
    title: string;
    description: string;
    ogImage?: string | null;
  }
): Metadata {
  const title = seo?.meta_title?.trim() || fallback.title;
  const description = seo?.meta_description?.trim() || fallback.description;
  const ogImage = seo?.og_image_url?.trim() || fallback.ogImage || undefined;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      ...(ogImage ? { images: [{ url: ogImage }] } : {}),
    },
  };
}

export function mapApiNavItems(items: ApiNavItem[]): NavItem[] {
  return items.map((item) => ({
    label: item.label,
    href: item.href,
    ...(item.children && item.children.length > 0
      ? {
          items: item.children.map((child) => ({
            label: child.label,
            href: child.href,
          })),
        }
      : {}),
  }));
}
