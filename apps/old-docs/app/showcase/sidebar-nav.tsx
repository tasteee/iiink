'use client'

import { useState, useRef, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { ChevronRight, ChevronLeft } from 'lucide-react'
import { navigation, type NavItem } from './navigation'
import { clsx } from 'clsx'

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
	const router = useRouter()
	const pathname = usePathname()

	// mode = which list is rendered; show = whether it is settled in view
	const [mode, setMode] = useState<'main' | 'children'>('main')
	const [activeParent, setActiveParent] = useState<NavItem | null>(null)
	const [show, setShow] = useState(true)
	const timers = useRef<ReturnType<typeof setTimeout>[]>([])

	useEffect(() => {
		return () => timers.current.forEach(clearTimeout)
	}, [])

	const transitionTo = (nextMode: 'main' | 'children', parent: NavItem | null) => {
		// slide/fade the current list out
		setShow(false)
		const t = setTimeout(() => {
			setActiveParent(parent)
			setMode(nextMode)
			// render hidden, then settle in on the next frames
			requestAnimationFrame(() => requestAnimationFrame(() => setShow(true)))
		}, 300)
		timers.current.push(t)
	}

	const openChildren = (item: NavItem) => {
		router.push(item.route)
		onNavigate?.()
		transitionTo('children', item)
	}

	const goToChild = (route: string) => {
		router.push(route)
		onNavigate?.()
	}

	const backToMain = () => transitionTo('main', null)

	const layerClasses = clsx(
		'flex flex-col gap-0.5 transition-all duration-300 ease-out',
		show ? 'translate-x-0 opacity-100' : 'translate-x-3 opacity-0'
	)

	return (
		<div className="relative overflow-hidden">
			{mode === 'main' ? (
				<div className={layerClasses}>
					<span className="px-2 pb-1 pt-2 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-text-sub">
						Banking
					</span>
					{navigation.map((item) => {
						const active = pathname === item.route || (item.route !== '/' && pathname.startsWith(item.route))
						return (
							<button
								key={item.route}
								onClick={() => openChildren(item)}
								className={clsx(
									'group flex items-center justify-between gap-3 rounded-md px-2.5 py-2 text-left text-sm font-semibold transition-colors',
									active
										? 'bg-brand-blue/8 text-brand-blue'
										: 'text-text-secondary hover:bg-secondary hover:text-text-primary'
								)}
							>
								<span className="truncate">{item.label}</span>
								<ChevronRight
									className="size-4 shrink-0 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
									aria-hidden
								/>
							</button>
						)
					})}
				</div>
			) : (
				<div className={layerClasses}>
					<button
						onClick={backToMain}
						className="group mb-1 flex items-center gap-1.5 rounded-md px-2 py-2 text-left transition-colors hover:bg-secondary"
					>
						<ChevronLeft
							className="size-4 shrink-0 text-text-sub transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:text-text-primary"
							aria-hidden
						/>
						<span className="flex flex-col leading-tight">
							<span className="text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-text-sub">Back</span>
							<span className="truncate text-sm font-extrabold tracking-tight text-text-leader">{activeParent?.label}</span>
						</span>
					</button>
					<div className="my-1 h-px bg-border" />
					{activeParent?.children.map((child) => {
						const active = pathname === child.route
						return (
							<button
								key={child.route}
								onClick={() => goToChild(child.route)}
								className={clsx(
									'rounded-md px-2.5 py-2 text-left text-sm transition-colors',
									active
										? 'bg-brand-blue/8 font-semibold text-brand-blue'
										: 'font-medium text-text-secondary hover:bg-secondary hover:text-text-primary'
								)}
							>
								{child.label}
							</button>
						)
					})}
				</div>
			)}
		</div>
	)
}
