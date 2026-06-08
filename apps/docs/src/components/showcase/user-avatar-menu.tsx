'use client'

import { useEffect, useRef, useState } from 'react'
import { Minus, Plus, Sun, Moon, LogOut } from 'lucide-react'
import { Avatar, AvatarFallback } from '@iiink/trust/components/avatar'
import { useTheme, themeOptionList, scaleBoundaries } from './theme-context'

type NavLinkT = {
	label: string
	href: string
}

const accountNavLinks: NavLinkT[] = [
	{ label: 'Your profile', href: '#profile' },
	{ label: 'Account settings', href: '#settings' },
	{ label: 'Activity log', href: '#activity' }
]

const darkThemeValues = ['default-dark', 'accessible-dark']

export const UserAvatarMenu = () => {
	const themeControls = useTheme()
	const [isOpen, setIsOpen] = useState(false)
	const containerRef = useRef<HTMLDivElement>(null)

	useEffect(() => {
		if (!isOpen) {
			return
		}
		const handlePointerDown = (pointerEvent: MouseEvent) => {
			const containerElement = containerRef.current
			if (!containerElement) {
				return
			}
			const clickedTarget = pointerEvent.target as Node
			const clickedInside = containerElement.contains(clickedTarget)
			if (clickedInside) {
				return
			}
			setIsOpen(false)
		}
		const handleEscape = (keyboardEvent: KeyboardEvent) => {
			if (keyboardEvent.key !== 'Escape') {
				return
			}
			setIsOpen(false)
		}
		document.addEventListener('mousedown', handlePointerDown)
		document.addEventListener('keydown', handleEscape)
		return () => {
			document.removeEventListener('mousedown', handlePointerDown)
			document.removeEventListener('keydown', handleEscape)
		}
	}, [isOpen])

	const toggleOpen = () => {
		setIsOpen(!isOpen)
	}

	const currentThemeIsDark = darkThemeValues.includes(themeControls.theme)
	const darkToggleLabel = currentThemeIsDark ? 'Switch to light variant' : 'Switch to dark variant'
	const DarkToggleIcon = currentThemeIsDark ? Sun : Moon

	const handleLogout = () => {
		console.log('logout')
	}

	const scaleIsAtMinimum = themeControls.uiScalePercent <= scaleBoundaries.minimum
	const scaleIsAtMaximum = themeControls.uiScalePercent >= scaleBoundaries.maximum

	return (
		<div ref={containerRef} className="relative">
			<button
				type="button"
				onClick={toggleOpen}
				aria-haspopup="menu"
				aria-expanded={isOpen}
				aria-label="Open account menu"
				className="rounded-full outline-none ring-offset-2 ring-offset-card transition-shadow focus-visible:ring-2 focus-visible:ring-ring"
			>
				<Avatar className="size-9">
					<AvatarFallback className="bg-brand-blue text-xs font-semibold text-white">AR</AvatarFallback>
				</Avatar>
			</button>

			{isOpen ? (
				<div
					role="menu"
					className="absolute right-0 top-12 z-50 w-72 overflow-hidden rounded-lg border border-border bg-popover shadow-lg"
				>
					<div className="border-b border-border px-2 py-2">
						<p className="px-2 pb-1 pt-1 text-xs font-semibold uppercase tracking-wide text-text-sub">Anita Reyes</p>
						{accountNavLinks.map((navLink) => (
							<a
								key={navLink.href}
								href={navLink.href}
								role="menuitem"
								className="block rounded-md px-2 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-secondary"
							>
								{navLink.label}
							</a>
						))}
					</div>

					<div className="space-y-4 px-3 py-3">
						<div>
							<p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-text-secondary">UI scale</p>
							<div className="flex items-center justify-between rounded-md border border-input bg-secondary p-1">
								<button
									type="button"
									onClick={themeControls.decreaseScale}
									disabled={scaleIsAtMinimum}
									aria-label="Decrease UI scale"
									className="flex size-8 items-center justify-center rounded text-text-primary transition-colors hover:bg-card disabled:cursor-not-allowed disabled:opacity-40"
								>
									<Minus className="size-4" />
								</button>
								<span className="min-w-14 text-center text-sm font-semibold tabular-nums text-text-leader">
									{themeControls.uiScalePercent}%
								</span>
								<button
									type="button"
									onClick={themeControls.increaseScale}
									disabled={scaleIsAtMaximum}
									aria-label="Increase UI scale"
									className="flex size-8 items-center justify-center rounded text-text-primary transition-colors hover:bg-card disabled:cursor-not-allowed disabled:opacity-40"
								>
									<Plus className="size-4" />
								</button>
							</div>
						</div>

						<div>
							<p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-text-secondary">Theme</p>
							<div role="radiogroup" aria-label="Theme" className="grid grid-cols-2 gap-1.5">
								{themeOptionList.map((themeOption) => {
									const optionIsActive = themeControls.theme === themeOption.value
									const activeClasses = 'border-brand-blue bg-brand-blue text-white'
									const inactiveClasses = 'border-input bg-secondary text-text-primary hover:bg-card'
									const appliedClasses = optionIsActive ? activeClasses : inactiveClasses
									const selectThisTheme = () => {
										themeControls.setTheme(themeOption.value)
									}
									return (
										<button
											key={themeOption.value}
											type="button"
											role="radio"
											aria-checked={optionIsActive}
											onClick={selectThisTheme}
											className={`rounded-md border px-2.5 py-2 text-xs font-semibold transition-colors ${appliedClasses}`}
										>
											{themeOption.label}
										</button>
									)
								})}
							</div>
						</div>
					</div>

					<div className="flex items-center gap-1 border-t border-border px-3 py-2">
						<button
							type="button"
							onClick={themeControls.toggleDarkVariant}
							aria-label={darkToggleLabel}
							title={darkToggleLabel}
							className="flex size-9 items-center justify-center rounded-md text-text-secondary transition-colors hover:bg-secondary hover:text-text-primary"
						>
							<DarkToggleIcon className="size-5" />
						</button>
						<button
							type="button"
							onClick={handleLogout}
							aria-label="Log out"
							title="Log out"
							className="flex size-9 items-center justify-center rounded-md text-text-secondary transition-colors hover:bg-secondary hover:text-destructive"
						>
							<LogOut className="size-5" />
						</button>
					</div>
				</div>
			) : null}
		</div>
	)
}
