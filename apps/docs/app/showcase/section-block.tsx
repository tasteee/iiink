import { clsx } from 'clsx'

/**
 * SectionBlock — a labeled showcase region.
 * Heavier, darker heading conveys ownership of everything beneath/right of it.
 */
export function SectionBlock({
	id,
	index,
	title,
	description,
	children,
	className
}: {
	id: string
	index: string
	title: string
	description?: string
	children: React.ReactNode
	className?: string
}) {
	return (
		<section id={id} className={clsx('scroll-mt-24', className)}>
			<header className="mb-6 border-b border-border pb-4">
				<div className="flex items-baseline gap-3">
					<span className="font-mono text-xs font-medium tabular-nums text-text-sub">{index}</span>
					<h2 className="text-2xl font-extrabold tracking-tight text-text-leader text-balance">{title}</h2>
				</div>
				{description ? (
					<p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary text-pretty">{description}</p>
				) : null}
			</header>
			{children}
		</section>
	)
}

/**
 * Specimen — a bordered surface that frames a single demonstration with a
 * quiet caption, reinforcing the "context owns what's inside it" principle.
 */
export function Specimen({
	label,
	children,
	className,
	contentClassName
}: {
	label?: string
	children: React.ReactNode
	className?: string
	contentClassName?: string
}) {
	return (
		<div className={clsx('overflow-hidden rounded-lg border border-border bg-card', className)}>
			{label ? (
				<div className="border-b border-border bg-secondary px-4 py-2">
					<span className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-text-sub">{label}</span>
				</div>
			) : null}
			<div className={clsx('p-6', contentClassName)}>{children}</div>
		</div>
	)
}
