import Link from "next/link";
import { PageBackground } from "@/components/page-background";

function primaryLinkClass() {
  return "inline-flex min-h-11 items-center rounded-lg bg-accent px-4 text-sm font-medium text-on-accent transition-colors hover:bg-accent-hover press";
}

function secondaryLinkClass() {
  return "inline-flex min-h-11 items-center rounded-lg border border-border-control px-4 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent press";
}

export function NotFoundContent() {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="relative isolate flex min-h-dvh flex-col overflow-hidden"
    >
      <PageBackground />

      <div className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-6 pb-16 pt-28 sm:px-10 sm:pb-24 sm:pt-32">
        <h1 className="sr-only">404, halaman tidak ditemukan</h1>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="font-mono text-sm text-accent">// 404</p>
            <p
              aria-hidden="true"
              className="mt-3 font-mono text-[clamp(5rem,18vw,10rem)] font-semibold leading-[0.8] tracking-tight text-foreground"
            >
              404
            </p>
            <p className="mt-5 font-mono text-[11px] text-muted">
              HTTP/1.1 404 Not Found
            </p>
          </div>

          <div
            role="group"
            aria-label="Log terminal 404"
            className="overflow-hidden rounded-lg border border-border bg-surface"
          >
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-muted/40"
              />
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-muted/40"
              />
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-accent/70"
              />
              <span className="ml-2 font-mono text-[11px] text-muted">
                ady@portfolio: ~
              </span>
            </div>

            <div className="space-y-3 px-4 py-4 font-mono text-[12px] leading-5 text-muted">
              <p>
                <span className="text-accent">$</span>{" "}
                <span className="text-foreground">curl -I /halaman-ini</span>
                <br />
                HTTP/1.1 404 Not Found
              </p>
              <p>
                <span className="text-accent">$</span>{" "}
                <span className="text-foreground">whoami</span>
                <br />
                ady · works on my machine
              </p>
              <p>
                <span className="text-accent">$</span>{" "}
                <span className="text-foreground">status</span>
                <br />
                Tested on 1 laptop ✔ (other laptops: unknown)
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-8 border-t border-border pt-8 md:grid-cols-2">
          <section lang="id" aria-labelledby="not-found-id">
            <h2
              id="not-found-id"
              className="text-balance text-2xl font-semibold tracking-tight"
            >
              Halaman ini tidak ada di mesin ini.
            </h2>
            <p className="mt-3 max-w-md text-pretty leading-relaxed text-muted">
              Mungkin ada di laptop saya. Di laptop lain: tidak diketahui. Pilih
              jalur yang sudah teruji:
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              <li>
                <Link href="/" prefetch={false} className={primaryLinkClass()}>
                  Beranda
                </Link>
              </li>
              <li>
                <Link
                  href="/#projects"
                  prefetch={false}
                  className={secondaryLinkClass()}
                >
                  Lihat proyek
                </Link>
              </li>
              <li>
                <Link
                  href="/#contact"
                  prefetch={false}
                  className={secondaryLinkClass()}
                >
                  Hubungi
                </Link>
              </li>
            </ul>
          </section>

          <section
            lang="en"
            aria-labelledby="not-found-en"
            className="md:border-l md:border-border md:pl-8"
          >
            <h2
              id="not-found-en"
              className="text-balance text-2xl font-semibold tracking-tight"
            >
              This page is missing on this machine.
            </h2>
            <p className="mt-3 max-w-md text-pretty leading-relaxed text-muted">
              It might be on mine. On other laptops: unknown. Pick a path that
              has been tested:
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              <li>
                <Link
                  href="/en/"
                  prefetch={false}
                  className={primaryLinkClass()}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/en/#projects"
                  prefetch={false}
                  className={secondaryLinkClass()}
                >
                  View projects
                </Link>
              </li>
              <li>
                <Link
                  href="/en/#contact"
                  prefetch={false}
                  className={secondaryLinkClass()}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
