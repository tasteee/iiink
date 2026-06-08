import { Button } from '@iiink/trust/components/button.tsx'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@iiink/trust/components/card.tsx'
import { Badge } from '@iiink/trust/components/badge.tsx'
import { useLocation } from 'wouter'

export const Splash = (): JSX.Element => {
	const [, setLocation] = useLocation()

	const handleGetStarted = (): void => {
		setLocation('/docs')
	}

	return (
		<div className="min-h-screen bg-white text-[#08060d] font-sans antialiased overflow-hidden">
			{/* Navbar Minimal */}
			<header className="flex items-center justify-between px-8 py-6 max-w-6xl mx-auto w-full">
				<div className="flex items-center gap-2 font-bold text-xl tracking-tighter">
					<div className="w-6 h-6 rounded bg-[#08060d]"></div>
					Trust
				</div>
				<nav className="flex items-center gap-6 text-sm font-medium text-[#6b6375]">
					<a href="#features" className="hover:text-[#08060d] transition-colors">
						Features
					</a>
					<a href="#components" className="hover:text-[#08060d] transition-colors">
						Components
					</a>
					<a href="https://github.com" className="hover:text-[#08060d] transition-colors">
						GitHub
					</a>
				</nav>
			</header>

			{/* Hero Section */}
			<main className="relative flex flex-col items-center justify-center text-center px-6 pt-32 pb-40">
				<div className="absolute inset-0 -z-10 bg-[radial-gradient(#e5e4e7_1px,transparent_1px)] [background-size:24px_24px] opacity-50"></div>
				<Badge variant="outline" className="mb-8 rounded-full border-[#e5e4e7] px-4 py-1.5 shadow-sm text-sm">
					Introducing Trust Design System
				</Badge>
				<h1 className="text-6xl md:text-8xl font-medium tracking-tight text-[#08060d] mb-6 max-w-4xl mx-auto leading-[1.05]">
					Geometrically Precise.
					<br /> Data-Rich. Premium.
				</h1>
				<p className="text-xl md:text-2xl text-[#6b6375] mb-12 max-w-2xl font-light">
					A meticulously crafted design language built for complex enterprise applications, with a focus on neutrality,
					typography, and precise spacing.
				</p>

				<div className="flex items-center gap-4">
					<Button
						size="lg"
						className="rounded-full px-8 text-base bg-[#08060d] hover:bg-[#201d27]"
						onClick={handleGetStarted}
					>
						Get Started
					</Button>
					<Button variant="outline" size="lg" className="rounded-full px-8 text-base">
						View Components
					</Button>
				</div>
			</main>

			{/* Feature / Component Demo Section */}
			<section id="components" className="bg-[#fbfcfa] py-32 px-6 border-y border-[#e5e4e7]">
				<div className="max-w-6xl mx-auto w-full">
					<div className="text-center mb-20 relative">
						<h2 className="text-4xl font-medium tracking-tight mb-4">Crafted for complexity</h2>
						<p className="text-lg text-[#6b6375] max-w-xl mx-auto">
							Components designed to handle dense information without creating cognitive overload.
						</p>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
						<Card className="shadow-none border border-[#e5e4e7] bg-white rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-500">
							<div className="h-48 bg-[#f4f3ec] border-b border-[#e5e4e7] flex items-center justify-center p-8">
								<Button>Action Button</Button>
							</div>
							<CardHeader>
								<CardTitle className="tracking-tight text-lg">Buttons & Actions</CardTitle>
								<CardDescription>Precise hit targets and interactions.</CardDescription>
							</CardHeader>
						</Card>

						<Card className="shadow-none border border-[#e5e4e7] bg-white rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-500 md:-translate-y-8">
							<div className="h-48 bg-[#f4f3ec] border-b border-[#e5e4e7] flex flex-col items-center justify-center p-8 gap-4">
								<Badge variant="default">Active</Badge>
								<Badge variant="secondary">Pending</Badge>
								<Badge variant="outline">Canceled</Badge>
							</div>
							<CardHeader>
								<CardTitle className="tracking-tight text-lg">Badges & Status</CardTitle>
								<CardDescription>Clear, readable status indicators.</CardDescription>
							</CardHeader>
						</Card>

						<Card className="shadow-none border border-[#e5e4e7] bg-white rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-500">
							<div className="h-48 bg-[#f4f3ec] border-b border-[#e5e4e7] p-6">
								<div className="flex flex-col gap-2 opacity-80">
									<div className="h-4 w-3/4 bg-[#e5e4e7] rounded"></div>
									<div className="h-4 w-full bg-[#e5e4e7] rounded"></div>
									<div className="h-4 w-5/6 bg-[#e5e4e7] rounded"></div>
									<div className="h-4 w-1/2 bg-[#e5e4e7] rounded"></div>
								</div>
							</div>
							<CardHeader>
								<CardTitle className="tracking-tight text-lg">Data Tables</CardTitle>
								<CardDescription>Perfectly aligned, readable numbers.</CardDescription>
							</CardHeader>
						</Card>
					</div>
				</div>
			</section>

			{/* Footer */}
			<footer className="py-12 border-t border-[#e5e4e7] text-center text-sm text-[#6b6375] bg-white">
				<p>© 2026 Trust Design System. All rights reserved.</p>
			</footer>
		</div>
	)
}
