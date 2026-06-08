import { useLocation } from 'wouter'
import { navigation } from './showcase/navigation'

const titleFromPath = (pathname: string): { parent: string | null; label: string } => {
	for (const item of navigation) {
		if (item.route === pathname) return { parent: item.label, label: item.label }
		const child = item.children.find((c) => c.route === pathname)
		if (child) return { parent: item.label, label: child.label }
	}
	const last = pathname.split('/').filter(Boolean).pop() ?? 'Page'
	return {
		parent: null,
		label: last
			.split('-')
			.map((w) => w.charAt(0).toUpperCase() + w.slice(1))
			.join(' ')
	}
}

export const createPlaceholderPage = () => {
	const PlaceholderPage = () => {
		const [pathname] = useLocation()
		const { parent, label } = titleFromPath(pathname)

		return (
			<div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
				<nav className="mb-4 flex items-center gap-2 text-sm">
					{parent && (
						<>
							<span className="font-medium text-text-sub">{parent}</span>
							<span className="text-text-sub">/</span>
						</>
					)}
					<span className="font-semibold text-text-primary">{label}</span>
				</nav>

				<h1 className="text-4xl font-extrabold tracking-tight text-text-leader">{label}</h1>
				<p className="mt-3 max-w-xl leading-relaxed text-text-secondary">
					This is a placeholder view for the <span className="font-semibold text-text-primary">{label}</span> route. Use the
					sidebar to navigate between top-level scopes and their inner pages.
				</p>

				<div className="mt-10 rounded-lg border border-border bg-card p-8">
					<p className="font-mono text-sm text-text-secondary">{pathname}</p>
				</div>
			</div>
		)
	}

	return PlaceholderPage
}
