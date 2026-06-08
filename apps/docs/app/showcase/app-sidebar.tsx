'use client'

import { SidebarNav } from './sidebar-nav'
import { useShell } from './shell-context'
import { clsx } from 'clsx'
import { X } from 'lucide-react'

const sections = [
	{ id: 'color', label: 'Color' },
	{ id: 'typography', label: 'Typography' },
	{ id: 'buttons', label: 'Buttons' },
	{ id: 'controls', label: 'Controls & Inputs' },
	{ id: 'feedback', label: 'Overlays & Feedback' },
	{ id: 'data', label: 'Cards & Data' }
]

function Brand() {
	return (
		<div className="flex items-center gap-2.5">
			<div className="flex size-8 items-center justify-center rounded-md bg-brand-blue">
				<span className="text-sm font-extrabold text-white">US</span>
			</div>
			<div className="flex flex-col leading-tight">
				<span className="text-sm font-extrabold tracking-tight text-text-leader">U.S. Bank</span>
				<span className="text-[0.625rem] font-medium uppercase tracking-[0.12em] text-text-sub">Design System</span>
			</div>
		</div>
	)
}

function SidebarBody({ onNavigate }: { onNavigate?: () => void }) {
	return (
		<>
			{/* Primary nav (the only region that swaps) */}
			<nav className="flex-1 overflow-y-auto p-3">
				<SidebarNav onNavigate={onNavigate} />
			</nav>

			{/* Section jumplist (static) */}
			<nav className="flex flex-col gap-1 border-t border-border p-3">
				<span className="px-2 pb-1 pt-2 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-text-sub">
					On this page
				</span>
				{sections.map((s) => (
					<a
						key={s.id}
						href={`#${s.id}`}
						onClick={onNavigate}
						className="rounded-md px-2.5 py-1.5 text-sm text-text-secondary transition-colors hover:bg-secondary hover:text-text-primary"
					>
						{s.label}
					</a>
				))}
			</nav>

			<div className="border-t border-border p-4">
				<p className="text-xs leading-relaxed text-text-sub">Member FDIC. Equal Housing Lender.</p>
			</div>
		</>
	)
}

export function AppSidebar() {
	const { mobileOpen, setMobileOpen } = useShell()

	return (
		<>
			{/* Desktop: static, sticky */}
			<aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-border bg-card lg:flex">
				<div className="flex h-16 shrink-0 items-center border-b border-border px-5">
					<Brand />
				</div>
				<SidebarBody />
			</aside>

			{/* Mobile: overlay drawer */}
			<div
				className={clsx('fixed inset-0 z-50 lg:hidden', mobileOpen ? 'pointer-events-auto' : 'pointer-events-none')}
				aria-hidden={!mobileOpen}
			>
				<div
					onClick={() => setMobileOpen(false)}
					className={clsx(
						'absolute inset-0 bg-text-leader/40 transition-opacity duration-300',
						mobileOpen ? 'opacity-100' : 'opacity-0'
					)}
				/>
				<aside
					className={clsx(
						'absolute left-0 top-0 flex h-full w-72 max-w-[85%] flex-col border-r border-border bg-card transition-transform duration-300 ease-out',
						mobileOpen ? 'translate-x-0' : '-translate-x-full'
					)}
				>
					<div className="flex h-16 shrink-0 items-center justify-between border-b border-border px-5">
						<Brand />
						<button
							onClick={() => setMobileOpen(false)}
							aria-label="Close navigation"
							className="flex size-9 items-center justify-center rounded-md text-text-secondary transition-colors hover:bg-secondary"
						>
							<X className="size-5" />
						</button>
					</div>
					<SidebarBody onNavigate={() => setMobileOpen(false)} />
				</aside>
			</div>
		</>
	)
}
