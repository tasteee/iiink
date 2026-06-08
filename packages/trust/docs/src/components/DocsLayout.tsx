import { useLocation, useRoute } from 'wouter'
import { Search, ChevronRight } from 'lucide-react'
import { navigation } from '../lib/navigation.ts'
import { DocsPage } from '../pages/DocsPage.tsx'
import { clsx } from 'clsx'

export const DocsLayout = (): JSX.Element => {
	const [location, setLocation] = useLocation()

	return (
		<div className="flex min-h-screen flex-col bg-white">
			{/* Top Navbar */}
			<header className="sticky top-0 z-40 w-full border-b border-[#e5e4e7] bg-white/80 backdrop-blur">
				<div className="flex h-14 items-center px-6 max-w-7xl mx-auto w-full">
					<div className="flex items-center gap-4 cursor-pointer" onClick={() => setLocation('/')}>
						<div className="w-5 h-5 rounded bg-[#08060d]"></div>
						<span className="font-bold tracking-tight">Trust</span>
					</div>
					<div className="flex flex-1 items-center justify-between space-x-2 sm:space-x-4 md:justify-end">
						<div className="w-full sm:w-64 max-w-sm relative">
							<div className="relative">
								<Search className="absolute left-2.5 top-2 h-4 w-4 text-[#6b6375]" />
								<input
									type="search"
									placeholder="Search docs..."
									className="flex h-8 w-full rounded-md border border-[#e5e4e7] bg-[#fbfcfa] px-3 font-mono py-1 text-sm text-[#08060d] shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-[#6b6375] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#08060d] disabled:cursor-not-allowed disabled:opacity-50 pl-9"
								/>
							</div>
						</div>
						<nav className="flex items-center space-x-6 text-sm font-medium">
							<a href="/docs" className="transition-colors hover:text-[#08060d] text-[#08060d]">
								Docs
							</a>
							<a href="/" className="transition-colors hover:text-[#08060d] text-[#6b6375] hidden sm:inline-block">
								Components
							</a>
						</nav>
					</div>
				</div>
			</header>

			<div className="flex-1 w-full max-w-7xl mx-auto">
				<div className="flex-1 items-start md:grid md:grid-cols-[220px_minmax(0,1fr)] lg:grid-cols-[240px_minmax(0,1fr)]">
					{/* Sidebar */}
					<aside className="fixed top-14 z-30 -ml-2 hidden h-[calc(100vh-3.5rem)] w-full shrink-0 md:sticky md:block overflow-y-auto pt-6 pr-6 pb-10">
						<div className="w-full">
							{navigation.map((group, index) => (
								<div key={index} className="pb-8">
									<h4 className="mb-2 px-2 text-sm font-semibold tracking-tight text-[#08060d]">{group.label}</h4>
									<div className="grid grid-flow-row auto-rows-max text-sm gap-1">
										{group.children.map((item, itemIndex) => {
											const isActive = location === item.route
											return (
												<button
													key={itemIndex}
													onClick={() => setLocation(item.route)}
													className={clsx(
														'flex w-full items-center rounded-md border border-transparent px-2 py-1.5 text-left text-sm transition-colors',
														isActive ? 'bg-[#f4f3ec] text-[#08060d] font-medium' : 'text-[#6b6375] hover:underline'
													)}
												>
													{item.label}
												</button>
											)
										})}
									</div>
								</div>
							))}
						</div>
					</aside>

					{/* Main Content */}
					<main className="relative py-6 lg:gap-10 lg:py-8 xl:grid xl:grid-cols-[1fr_200px] px-6">
						<div className="mx-auto w-full min-w-0">
							<DocsPage />
						</div>
					</main>
				</div>
			</div>
		</div>
	)
}
