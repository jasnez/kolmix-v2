/**
 * Tipovi za Strapi 5 API (Recepti, Novosti).
 * Prilagodi poljima koja koristi tvoj Strapi.
 */

export interface StrapiImage {
  id: number;
  url: string;
  alternativeText?: string | null;
  width?: number;
  height?: number;
}

export interface StrapiRecipe {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  excerpt?: string | null;
  image?: StrapiImage | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface StrapiArticle {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  excerpt?: string | null;
  publishedAt?: string | null;
  /** Strapi polje za naslovnu sliku članka */
  cover?: StrapiImage | null;
  image?: StrapiImage | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface StrapiMeta {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface StrapiResponse<T> {
  data: T;
  meta?: { pagination?: StrapiMeta };
}
