import Link from "next/link";
import Image from "next/image";
import { getArticles, articleImageUrl } from "@/lib/strapi/api";

const PLACEHOLDER_ARTICLES = [
  { title: "KolMix na sajmu u Kölnu", slug: "kolmix-sajam-koln", excerpt: "Posjetite nas na standu.", date: "2025." },
  { title: "Nove recepture supa", slug: "nove-recepture-supa", excerpt: "Poboljšani okus i sastav.", date: "2025." },
  { title: "Certifikat IFS obnovljen", slug: "ifs-certifikat", excerpt: "Prvi IFS u BiH i dalje kod nas.", date: "2025." },
];

function formatDate(value: string | undefined): string {
  if (!value) return "";
  try {
    const d = new Date(value);
    return d.toLocaleDateString("bs-BA", { year: "numeric", month: "short", day: "numeric" });
  } catch {
    return value;
  }
}

export async function NewsSection() {
  const articles = await getArticles(3);
  const useStrapi = articles.length > 0;

  const items = useStrapi
    ? articles.map((a) => ({
        title: a.title,
        slug: a.slug,
        excerpt: a.excerpt ?? "",
        date: formatDate(a.publishedAt ?? a.createdAt),
        imageUrl: articleImageUrl(a),
      }))
    : PLACEHOLDER_ARTICLES.map((a) => ({
        title: a.title,
        slug: a.slug,
        excerpt: a.excerpt,
        date: a.date,
        imageUrl: null as string | null,
      }));

  return (
    <section className="py-16 md:py-24 bg-kolmix-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-kolmix-primary font-semibold tracking-[0.2em] uppercase text-sm mb-2">
              Novosti
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-kolmix-dark">
              Najnovije s našeg bloga
            </h2>
          </div>
          <Link
            href="/novosti"
            className="text-kolmix-primary font-semibold hover:underline"
          >
            Sve novosti →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((article) => (
            <Link
              key={article.slug}
              href={"/novosti/" + article.slug}
              className="group flex flex-col rounded-2xl overflow-hidden bg-white border border-kolmix-neutral shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-[16/10] relative bg-kolmix-neutral">
                {article.imageUrl ? (
                  <Image
                    src={article.imageUrl}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-kolmix-dark/20 font-display text-3xl">
                    📰
                  </div>
                )}
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <span className="text-xs text-kolmix-text/60 uppercase tracking-wider">
                  {article.date}
                </span>
                <h3 className="font-display font-bold text-lg text-kolmix-dark group-hover:text-kolmix-primary transition-colors mt-1">
                  {article.title}
                </h3>
                {article.excerpt && (
                  <p className="text-sm text-kolmix-text/80 mt-2 line-clamp-2">
                    {article.excerpt}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
