import type { StrapiRecipe, StrapiArticle, StrapiResponse } from "./types";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? "";

function getStrapiMediaUrl(url: string | undefined): string {
  if (!url) return "";
  if (url.startsWith("http")) return url;
  return `${STRAPI_URL.replace(/\/$/, "")}${url.startsWith("/") ? "" : "/"}${url}`;
}

/** Izvlači URL iz Strapi media objekta (flat ili nested format). */
function getMediaUrl(media: unknown): string | undefined {
  if (!media || typeof media !== "object") return undefined;
  const m = media as Record<string, unknown>;
  if (typeof m.url === "string") return m.url;
  if (m.data && typeof m.data === "object") {
    const d = (m.data as Record<string, unknown>).attributes ?? m.data;
    if (d && typeof d === "object" && typeof (d as Record<string, unknown>).url === "string") {
      return (d as Record<string, string>).url;
    }
  }
  return undefined;
}

export function recipeImageUrl(recipe: StrapiRecipe): string {
  const url = getMediaUrl(recipe.image) ?? recipe.image?.url;
  return url ? getStrapiMediaUrl(url) : "/images/featured/novi-proizvodi.jpg";
}

export function articleImageUrl(article: StrapiArticle): string {
  const url = getMediaUrl(article.cover) ?? article.cover?.url ?? getMediaUrl(article.image) ?? article.image?.url;
  return url ? getStrapiMediaUrl(url) : "/images/featured/novi-proizvodi.jpg";
}

/**
 * Dohvata recepte iz Strapi 5 REST API.
 * Vraća prazan niz ako STRAPI_URL nije postavljen ili API ne odgovara.
 */
export async function getRecipes(limit = 6): Promise<StrapiRecipe[]> {
  if (!STRAPI_URL) return [];
  try {
    const populate = "populate=image";
    const res = await fetch(
      `${STRAPI_URL}/api/recipes?pagination[pageSize]=${limit}&sort=createdAt:desc&${populate}`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return [];
    const json = (await res.json()) as StrapiResponse<StrapiRecipe[]>;
    const data = json.data;
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

/**
 * Dohvata novosti/članke iz Strapi 5 REST API.
 * Vraća prazan niz ako STRAPI_URL nije postavljen ili API ne odgovara.
 */
export async function getArticles(limit = 3): Promise<StrapiArticle[]> {
  if (!STRAPI_URL) return [];
  try {
    const populate = "populate=cover";
    const res = await fetch(
      `${STRAPI_URL}/api/articles?pagination[pageSize]=${limit}&sort=publishedAt:desc&${populate}`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return [];
    const json = (await res.json()) as StrapiResponse<StrapiArticle[]>;
    const data = json.data;
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}
