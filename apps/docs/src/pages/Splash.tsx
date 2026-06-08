// import { useEffect } from 'react'
// import { Card, CardHeader, CardTitle, CardDescription } from '@iiink/trust/components/card.tsx'
// import { Badge } from '@iiink/trust/components/badge.tsx'
// import { Separator } from '@iiink/trust/components/separator.tsx'
// import { useLocation } from 'wouter'
// import { USBButton } from '@iiink/trust/components/usb-button.js'
// import { AlignLeft, Grid2x2, Zap, ShieldCheck, Type, Layers } from 'lucide-react'

// export const Splash = () => {
// 	const [, setLocation] = useLocation()

// 	useEffect((): (() => void) => {
// 		const htmlElement = document.documentElement
// 		const previousOverflow = htmlElement.style.overflow
// 		htmlElement.style.overflow = 'auto'

// 		return (): void => {
// 			htmlElement.style.overflow = previousOverflow
// 		}
// 	}, [])

// 	const handleGetStarted = (): void => {
// 		setLocation('/docs')
// 	}

// 	const handleScrollToFeatures = (e: React.MouseEvent<HTMLAnchorElement>): void => {
// 		e.preventDefault()
// 		document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
// 	}

// 	const handleScrollToComponents = (e: React.MouseEvent<HTMLAnchorElement>): void => {
// 		e.preventDefault()
// 		document.getElementById('components')?.scrollIntoView({ behavior: 'smooth' })
// 	}

// 	return (
// 		<div className="min-h-screen bg-background text-foreground font-sans antialiased">
// 			{/* Brand accent line */}
// 			<div className="h-0.75 w-full bg-primary"></div>

// 			{/* Navbar */}
// 			<header className="sticky top-0.75 z-50 w-full bg-card border-b border-border">
// 				<div className="flex items-center justify-between px-8 h-14 max-w-6xl mx-auto w-full">
// 					<button
// 						className="flex items-center gap-2 font-semibold text-sm tracking-tight text-foreground hover:text-primary transition-colors"
// 						onClick={(): void => {
// 							window.scrollTo({ top: 0, behavior: 'smooth' })
// 						}}
// 					>
// 						<div className="w-5 h-5 bg-primary"></div>
// 						Trust UI
// 					</button>

// 					<nav className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
// 						<a href="#features" className="hover:text-foreground transition-colors" onClick={handleScrollToFeatures}>
// 							Philosophy
// 						</a>
// 						<a href="#components" className="hover:text-foreground transition-colors" onClick={handleScrollToComponents}>
// 							Components
// 						</a>
// 						<a href="https://github.com" className="hover:text-foreground transition-colors">
// 							GitHub
// 						</a>
// 					</nav>

// 					<div className="flex items-center gap-3">
// 						<button
// 							className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
// 							onClick={handleGetStarted}
// 						>
// 							Documentation
// 						</button>
// 						<USBButton size="small" onClick={handleGetStarted}>
// 							Get Started
// 						</USBButton>
// 					</div>
// 				</div>
// 			</header>

// 			{/* Hero */}
// 			<section className="border-b border-border bg-card">
// 				<div className="max-w-6xl mx-auto px-8 py-28">
// 					<div className="max-w-3xl">
// 						<Badge variant="outline" className="mb-6 text-primary border-primary/30 bg-primary/5">
// 							PROPOSAL
// 						</Badge>
// 						<h1 className="text-5xl font-semibold tracking-tight text-foreground mb-6 leading-[1.1]">
// 							A design system built for
// 							<br />
// 							enterprise complexity.
// 						</h1>
// 						<p className="text-lg text-muted-foreground mb-10 max-w-xl leading-relaxed">
// 							Trust is a meticulously crafted React component library with a strict design language. Neutrality, structure,
// 							and precision exist on every layer.
// 						</p>
// 						<div className="flex items-center gap-3">
// 							<USBButton size="large" onClick={handleGetStarted}>
// 								Explore Components
// 							</USBButton>
// 							<USBButton
// 								kind="outlined"
// 								size="large"
// 								onClick={(e: React.MouseEvent<HTMLButtonElement>): void => {
// 									e.preventDefault()
// 									document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
// 								}}
// 							>
// 								Read the Philosophy
// 							</USBButton>
// 						</div>
// 					</div>
// 				</div>
// 			</section>

// 			{/* Stats strip */}
// 			<section className="border-b border-border bg-background">
// 				<div className="max-w-6xl mx-auto px-8 py-10 grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
// 					<div className="px-8 first:pl-0">
// 						<div className="text-3xl font-semibold text-foreground tabular-nums">60+</div>
// 						<div className="text-sm text-muted-foreground mt-1">Components</div>
// 					</div>
// 					<div className="px-8">
// 						<div className="text-3xl font-semibold text-foreground tabular-nums">4px</div>
// 						<div className="text-sm text-muted-foreground mt-1">Spacing baseline</div>
// 					</div>
// 					<div className="px-8">
// 						<div className="text-3xl font-semibold text-foreground tabular-nums">WCAG</div>
// 						<div className="text-sm text-muted-foreground mt-1">AA accessible</div>
// 					</div>
// 					<div className="px-8">
// 						<div className="text-3xl font-semibold text-foreground tabular-nums">0</div>
// 						<div className="text-sm text-muted-foreground mt-1">Runtime overhead</div>
// 					</div>
// 				</div>
// 			</section>

// 			{/* Philosophy / Features */}
// 			<section id="features" className="border-b border-border bg-card">
// 				<div className="max-w-6xl mx-auto px-8 py-24">
// 					<div className="mb-16">
// 						<h2 className="text-3xl font-semibold tracking-tight text-foreground mb-3">Built on clear principles.</h2>
// 						<p className="text-base text-muted-foreground max-w-xl leading-relaxed">
// 							Every decision in Trust traces back to a small set of core constraints. No decoration for its own sake. No
// 							ambiguity about intent.
// 						</p>
// 					</div>

// 					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
// 						<FeatureCard
// 							icon={<Type size={18} strokeWidth={2} />}
// 							title="Structured Typography"
// 							description="Meticulous line heights, tabular figures, and a strict type scale. Reading complex data should require zero effort."
// 						/>
// 						<FeatureCard
// 							icon={<Grid2x2 size={18} strokeWidth={2} />}
// 							title="4px Baseline Grid"
// 							description="Every spacing value is a multiple of four. Layouts are predictable, aligned, and never feel off by a pixel."
// 						/>
// 						<FeatureCard
// 							icon={<ShieldCheck size={18} strokeWidth={2} />}
// 							title="WCAG AA by Default"
// 							description="Color contrast, focus rings, ARIA attributes — accessibility is baked in, not bolted on."
// 						/>
// 						<FeatureCard
// 							icon={<Layers size={18} strokeWidth={2} />}
// 							title="Composable Primitives"
// 							description="Components are built on Radix UI primitives. Every interaction, state, and keyboard behavior is handled correctly."
// 						/>
// 						<FeatureCard
// 							icon={<Zap size={18} strokeWidth={2} />}
// 							title="Zero Runtime Overhead"
// 							description="Pure Tailwind CSS classes. No CSS-in-JS, no style injection, no extra rendering work at runtime."
// 						/>
// 						<FeatureCard
// 							icon={<AlignLeft size={18} strokeWidth={2} />}
// 							title="Neutral by Design"
// 							description="The palette, spacing, and motion are deliberately restrained so that your data and content take center stage."
// 						/>
// 					</div>
// 				</div>
// 			</section>

// 			{/* Component Demos */}
// 			<section id="components" className="border-b border-border bg-background">
// 				<div className="max-w-6xl mx-auto px-8 py-24">
// 					<div className="mb-16">
// 						<h2 className="text-3xl font-semibold tracking-tight text-foreground mb-3">Every component, considered.</h2>
// 						<p className="text-base text-muted-foreground max-w-xl leading-relaxed">
// 							Drop-in components that handle information density without visual noise. Fully typed, fully accessible, fully
// 							documented.
// 						</p>
// 					</div>

// 					<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
// 						<Card className="overflow-hidden py-0">
// 							<div className="h-44 bg-neutral-b border-b border-border flex items-center justify-center">
// 								<USBButton>Primary Action</USBButton>
// 							</div>
// 							<CardHeader className="py-5">
// 								<div className="text-xs font-mono text-muted-foreground mb-1">{'<USBButton />'}</div>
// 								<CardTitle>Buttons</CardTitle>
// 								<CardDescription>
// 									Solid, outlined, and ghost variants across three sizes and two brand colors.
// 								</CardDescription>
// 							</CardHeader>
// 						</Card>

// 						<Card className="overflow-hidden py-0">
// 							<div className="h-44 bg-neutral-b border-b border-border flex flex-col items-center justify-center gap-3">
// 								<Badge variant="default">Active</Badge>
// 								<Badge variant="secondary">Pending</Badge>
// 								<Badge variant="outline">Canceled</Badge>
// 							</div>
// 							<CardHeader className="py-5">
// 								<div className="text-xs font-mono text-muted-foreground mb-1">{'<Badge />'}</div>
// 								<CardTitle>Badges</CardTitle>
// 								<CardDescription>
// 									Status indicators with semantic color variants for tabular data and lists.
// 								</CardDescription>
// 							</CardHeader>
// 						</Card>

// 						<Card className="overflow-hidden py-0">
// 							<div className="h-44 bg-neutral-b border-b border-border p-6 flex flex-col justify-center gap-3">
// 								<div className="flex flex-col gap-2">
// 									<div className="h-3 w-3/4 bg-neutral-d animate-pulse"></div>
// 									<div className="h-3 w-full bg-neutral-d animate-pulse"></div>
// 									<div className="h-3 w-5/6 bg-neutral-d animate-pulse"></div>
// 									<div className="h-3 w-1/2 bg-neutral-d animate-pulse"></div>
// 								</div>
// 							</div>
// 							<CardHeader className="py-5">
// 								<div className="text-xs font-mono text-muted-foreground mb-1">{'<Skeleton />'}</div>
// 								<CardTitle>Loading States</CardTitle>
// 								<CardDescription>
// 									Perceptually smooth skeleton loaders that match your exact layout geometry.
// 								</CardDescription>
// 							</CardHeader>
// 						</Card>
// 					</div>
// 				</div>
// 			</section>

// 			{/* CTA */}
// 			<section className="bg-neutral-h">
// 				<div className="max-w-6xl mx-auto px-8 py-28">
// 					<div className="max-w-2xl">
// 						<h2 className="text-4xl font-semibold tracking-tight text-neutral-a mb-4 leading-tight">
// 							Ready to build with Trust?
// 						</h2>
// 						<p className="text-base text-neutral-f mb-10 leading-relaxed">
// 							Install the package, read the documentation, and start shipping UIs that look exactly as they should —
// 							precise, clear, and professional.
// 						</p>
// 						<div className="flex items-center gap-3">
// 							<USBButton size="large" color="neutral" onClick={handleGetStarted}>
// 								Get Started
// 							</USBButton>
// 							<USBButton kind="outlined" size="large" color="neutral" onClick={handleGetStarted}>
// 								Read the Docs
// 							</USBButton>
// 						</div>
// 					</div>
// 				</div>
// 			</section>

// 			{/* Footer */}
// 			<footer className="bg-background border-t border-border">
// 				<div className="max-w-6xl mx-auto px-8 py-8 flex items-center gap-4">
// 					<div className="flex items-center gap-2 font-semibold text-sm tracking-tight text-foreground">
// 						<div className="w-4 h-4 bg-primary"></div>
// 						Trust UI
// 					</div>
// 					<Separator orientation="vertical" className="h-4" />
// 					<p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Trust Design System.</p>
// 				</div>
// 			</footer>
// 		</div>
// 	)
// }

// type FeatureCardPropsT = {
// 	icon: React.ReactNode
// 	title: string
// 	description: string
// }

// const FeatureCard = (props: FeatureCardPropsT): React.JSX.Element => {
// 	return (
// 		<div className="border border-border p-6 bg-background">
// 			<div className="w-8 h-8 bg-primary/10 text-primary flex items-center justify-center mb-4">{props.icon}</div>
// 			<h3 className="text-sm font-semibold text-foreground mb-2">{props.title}</h3>
// 			<p className="text-sm text-muted-foreground leading-relaxed">{props.description}</p>
// 		</div>
// 	)
// }

import { Route, Switch } from 'wouter'
import { AppFooter } from '../components/showcase/app-footer'
import { ShowcaseHero } from '../components/showcase/showcase-hero'
import { ColorSection } from '../components/showcase/color-section'
import { TypographySection } from '../components/showcase/typography-section'
import { ButtonsSection } from '../components/showcase/buttons-section'
import { ThemingSection } from '../components/showcase/theming-section'
import { ControlsSection } from '../components/showcase/controls-section'
import { FeedbackSection } from '../components/showcase/feedback-section'
import { DataSection } from '../components/showcase/data-section'
import { MenusSection } from '../components/showcase/menus-section'
import { AppShell } from '../components/showcase/app-shell'
import { createPlaceholderPage } from '../components/placeholder-page'
const PlaceholderPage = createPlaceholderPage()

const SplashHomePage = () => {
	return (
		<>
			<ShowcaseHero />
			<div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-12 md:py-16">
				<ColorSection />
				<TypographySection />
				<ButtonsSection />
				<ControlsSection />
				<FeedbackSection />
				<DataSection />
				<MenusSection />
				<ThemingSection />
			</div>
			<AppFooter />
		</>
	)
}

export const Splash = () => {
	return (
		<AppShell>
			<Switch>
				<Route path="/loan-link/search" component={PlaceholderPage} />
				<Route path="/loan-link/facilities" component={PlaceholderPage} />
				<Route path="/loan-link/borrowers" component={PlaceholderPage} />
				<Route path="/loan-link/documents" component={PlaceholderPage} />
				<Route path="/trade-management/blotter" component={PlaceholderPage} />
				<Route path="/trade-management/allocations" component={PlaceholderPage} />
				<Route path="/trade-management/settlements" component={PlaceholderPage} />
				<Route path="/trade-management/exceptions" component={PlaceholderPage} />
				<Route path="/portfolio-surveillance/compliance-tests" component={PlaceholderPage} />
				<Route path="/portfolio-surveillance/concentration-limits" component={PlaceholderPage} />
				<Route path="/portfolio-surveillance/collateral-quality" component={PlaceholderPage} />
				<Route path="/portfolio-surveillance/watchlist" component={PlaceholderPage} />
				<Route path="/deal-management/deals" component={PlaceholderPage} />
				<Route path="/deal-management/tranches" component={PlaceholderPage} />
				<Route path="/deal-management/payment-dates" component={PlaceholderPage} />
				<Route path="/deal-management/waterfall-rules" component={PlaceholderPage} />
				<Route path="/collateral/pool" component={PlaceholderPage} />
				<Route path="/collateral/eligibility" component={PlaceholderPage} />
				<Route path="/collateral/ratings" component={PlaceholderPage} />
				<Route path="/collateral/price-marks" component={PlaceholderPage} />
				<Route path="/reporting/investor-reports" component={PlaceholderPage} />
				<Route path="/reporting/trustee-reports" component={PlaceholderPage} />
				<Route path="/reporting/monthly-packages" component={PlaceholderPage} />
				<Route path="/reporting/data-extracts" component={PlaceholderPage} />
				<Route path="/administration/user-access" component={PlaceholderPage} />
				<Route path="/administration/role-assignments" component={PlaceholderPage} />
				<Route path="/administration/audit-log" component={PlaceholderPage} />
				<Route path="/administration/reference-data" component={PlaceholderPage} />

				<Route path="/dashboard" component={PlaceholderPage} />
				<Route path="/portfolio-summary" component={PlaceholderPage} />
				<Route path="/recent-activity" component={PlaceholderPage} />
				<Route path="/exceptions" component={PlaceholderPage} />
				<Route path="/loan-link" component={PlaceholderPage} />
				<Route path="/trade-management" component={PlaceholderPage} />
				<Route path="/portfolio-surveillance" component={PlaceholderPage} />
				<Route path="/deal-management" component={PlaceholderPage} />
				<Route path="/collateral" component={PlaceholderPage} />
				<Route path="/reporting" component={PlaceholderPage} />
				<Route path="/administration" component={PlaceholderPage} />
				<Route path="/" component={SplashHomePage} />
			</Switch>
		</AppShell>
	)
}
