import { ArrowRight, ArrowUpRight, LibraryBig } from "lucide-react"
import Link from "next/link"

import { CoverImage } from "@/components/collection/collection-card"
import { authHref } from "@/lib/domain/auth"
import type { ExploreCategory } from "@/lib/domain/explore"
import { itemCount } from "@/lib/domain/format"

const exploreHref = "/inicio?aba=sugestoes"

export function Welcome({
  examples,
  covers,
}: {
  examples: ExploreCategory[]
  covers: Record<string, string[]>
}) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-6xl flex-col px-5 sm:px-9 lg:px-12">
      <header className="flex items-center justify-between border-b border-line py-5 sm:py-6">
        <Link href="/" className="display text-2xl tracking-tight sm:text-3xl">
          Vitrine<span className="text-brand">.</span>
        </Link>
        <nav aria-label="Principal" className="flex gap-6 text-sm sm:gap-9">
          <Link href={exploreHref} className="text-muted-foreground hover:text-foreground">
            Explorar
          </Link>
          <Link href={authHref("/login", "/")} className="hover:text-brand">
            Entrar
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        <section className="grid items-center gap-8 pt-12 pb-9 sm:py-14 md:grid-cols-[1.1fr_1fr] md:gap-4 lg:py-20">
          <div>
            <h1 className="font-display text-[clamp(2.65rem,6.15vw,4.75rem)] leading-[1.04] font-normal tracking-[-0.045em]">
              Suas listas de<br />
              <em className="text-brand">coisas favoritas.</em>
            </h1>
            <p className="mt-6 max-w-[26rem] text-base leading-relaxed text-muted-foreground lg:text-lg">
              Dê notas aos filmes que viu, guarde lugares para conhecer e escolha quais listas
              compartilhar com os amigos.
            </p>
            <Link
              href={authHref("/cadastro", exploreHref)}
              className="mt-8 inline-flex min-h-12 items-center gap-5 rounded-full bg-foreground px-6 text-[0.95rem] font-medium text-background transition-colors hover:bg-brand"
            >
              Criar conta grátis <ArrowRight aria-hidden size={18} />
            </Link>
          </div>
          {/* Arte vetorial decorativa, sem requisições a serviços de imagem. */}
          <div
            aria-hidden
            className="mx-auto aspect-[5/4] w-full max-w-72 bg-[url('/colecoes.svg')] bg-contain bg-center bg-no-repeat sm:max-w-sm md:max-w-none"
          />
        </section>

        {examples.length > 0 && (
          <section aria-labelledby="exemplos" className="border-t border-line pt-8 pb-14 sm:pt-10">
            <div className="mb-4 flex items-baseline justify-between gap-2">
              <h2 id="exemplos" className="font-display text-2xl tracking-tight sm:text-3xl">
                Listas públicas
              </h2>
              <Link
                href={exploreHref}
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
              >
                Ver todas <ArrowRight aria-hidden size={15} />
              </Link>
            </div>
            <ul className="grid gap-x-12 md:grid-cols-2">
              {examples.map((category) => {
                const photo = covers[category.id]?.[0]
                return (
                  <li key={category.id} className="min-w-0 border-b border-line last:border-0 md:[&:nth-last-child(2):nth-child(odd)]:border-0">
                    <Link
                      href={`/categoria/${category.id}`}
                      className="group flex items-center gap-4 py-5"
                    >
                      <span
                        aria-hidden
                        className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-lg bg-surface-hi text-2xl sm:size-20"
                      >
                        {photo ? (
                          <CoverImage url={photo} />
                        ) : (
                          category.icon || <LibraryBig className="text-brand" />
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium group-hover:text-brand sm:text-lg">
                          {category.name}
                        </span>
                        <span className="mt-0.5 block truncate text-sm text-muted-foreground">
                          @{category.owner.username} · {itemCount(category.total)}
                        </span>
                        <span className="mt-1 block truncate text-sm text-muted-foreground">
                          {category.preview.map((item) => item.name).join(" · ")}
                        </span>
                      </span>
                      <ArrowUpRight aria-hidden size={18} className="shrink-0 text-muted-foreground group-hover:text-brand" />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>
        )}
      </main>

      <footer className="flex items-center justify-between border-t border-line py-7 text-xs text-muted-foreground">
        <span>Vitrine</span>
        <nav aria-label="Textos legais" className="flex gap-5">
          <Link href="/termos" className="hover:text-foreground">Termos</Link>
          <Link href="/privacidade" className="hover:text-foreground">Privacidade</Link>
        </nav>
      </footer>
    </div>
  )
}
