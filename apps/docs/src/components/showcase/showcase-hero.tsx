import { Badge } from '@iiink/trust/components/badge'

const primaryHeroLinkClassName =
	'inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-brand-blue px-7 font-semibold tracking-tight text-white outline-none transition-colors cta-lift hover:bg-brand-blue-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-40'

const neutralHeroLinkClassName =
	'inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-neutral-d bg-transparent px-7 font-semibold tracking-tight text-text-primary outline-none transition-colors hover:border-neutral-e hover:bg-neutral-b focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-40'

export function ShowcaseHero() {
	return (
		<section className="border-b border-border bg-card">
			<div className="px-6 py-12 md:py-16">
				<div className="max-w-3xl">
					<Badge variant="outline" className="border-brand-blue/30 text-brand-blue">
						Lorem Ipsum Dolor · v0.0
					</Badge>
					<h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight text-text-leader text-balance md:text-5xl">
						Lorem ipsum dolor sit amet, consectetur adipiscing elit.
					</h1>
					<p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary text-pretty">
						Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore
						magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.
					</p>
					<div id="main-buttons" className="mt-6 flex flex-wrap items-center gap-3">
						<a href="#color" className={primaryHeroLinkClassName}>
							Lorem action one
						</a>
						<a href="#data" className={neutralHeroLinkClassName}>
							Lorem action two
						</a>
					</div>

					<dl className="mt-10 grid max-w-xl grid-cols-3 gap-6 border-t border-border pt-6">
						<div>
							<dt className="text-xs font-semibold uppercase tracking-wide text-text-sub">Lorem metric</dt>
							<dd className="mt-1 text-2xl font-bold tabular-nums text-text-leader">2</dd>
						</div>
						<div>
							<dt className="text-xs font-semibold uppercase tracking-wide text-text-sub">Ipsum metric</dt>
							<dd className="mt-1 text-2xl font-bold tabular-nums text-text-leader">8</dd>
						</div>
						<div>
							<dt className="text-xs font-semibold uppercase tracking-wide text-text-sub">Dolor metric</dt>
							<dd className="mt-1 text-2xl font-bold tabular-nums text-text-leader">10</dd>
						</div>
					</dl>
				</div>
			</div>
		</section>
	)
}
