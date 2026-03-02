import Link from "next/link";
import Image from "next/image";
import { getRecipes, recipeImageUrl } from "@/lib/strapi/api";

const PLACEHOLDER_RECIPES: { title: string; slug: string; excerpt: string }[] = [
  { title: "Čorba od povrća", slug: "corba-od-povrca", excerpt: "Koristi KolMix dodatak jelima." },
  { title: "Pileća supa", slug: "pileca-supa", excerpt: "S KolMix začinima za supe." },
  { title: "Začinjeno meso", slug: "zacinjeno-meso", excerpt: "Recept s KolMix mješavinama." },
];

export async function RecipesSection() {
  const recipes = await getRecipes(6);
  const useStrapi = recipes.length > 0;

  const items = useStrapi
    ? recipes.map((r) => ({
        title: r.title,
        slug: r.slug,
        excerpt: r.excerpt ?? null,
        imageUrl: recipeImageUrl(r),
      }))
    : PLACEHOLDER_RECIPES.map((r) => ({
        title: r.title,
        slug: r.slug,
        excerpt: r.excerpt,
        imageUrl: null as string | null,
      }));

  return (
    <section className="py-16 md:py-24 bg-kolmix-neutral">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-kolmix-primary font-semibold tracking-[0.2em] uppercase text-sm mb-2">
              Recepti
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-kolmix-dark">
              Kuhajte s KolMixom
            </h2>
          </div>
          <Link
            href="/recepti"
            className="text-kolmix-primary font-semibold hover:underline"
          >
            Svi recepti →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.slice(0, 6).map((recipe) => (
            <Link
              key={recipe.slug}
              href={"/recepti/" + recipe.slug}
              className="group flex flex-col rounded-2xl overflow-hidden bg-kolmix-light border border-kolmix-neutral shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-[16/10] relative bg-kolmix-accent2/20">
                {recipe.imageUrl ? (
                  <Image
                    src={recipe.imageUrl}
                    alt={recipe.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-kolmix-dark/30 font-display text-4xl">
                    🍲
                  </div>
                )}
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-display font-bold text-lg text-kolmix-dark group-hover:text-kolmix-primary transition-colors">
                  {recipe.title}
                </h3>
                {recipe.excerpt && (
                  <p className="text-sm text-kolmix-text/80 mt-1 line-clamp-2">
                    {recipe.excerpt}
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
