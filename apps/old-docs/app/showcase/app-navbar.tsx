'use client'

import { Search, Bell, Menu } from 'lucide-react'
import { USBButton } from '@iiink/trust/components/usb-button'
import { useShell } from './shell-context'
import { UserAvatarMenu } from './user-avatar-menu'

export function AppNavbar() {
	const { toggleMobile } = useShell()
	return (
		<header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-card/95 px-5 backdrop-blur supports-backdrop-filter:bg-card/80">
			<div className="flex items-center gap-2 lg:hidden">
				<button
					onClick={toggleMobile}
					aria-label="Toggle navigation"
					className="flex size-9 items-center justify-center rounded-md text-text-secondary transition-colors hover:bg-secondary"
				>
					<Menu className="size-5" />
				</button>
				<div className="flex size-8 items-center justify-center rounded-md bg-brand-blue">
					<span className="text-sm font-extrabold text-white">US</span>
				</div>
				<span className="text-sm font-extrabold tracking-tight text-text-leader">U.S. Bank</span>
			</div>

			<div className="relative hidden max-w-md flex-1 md:block">
				<Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-sub" />
				<input
					type="search"
					placeholder="Search accounts, payees, transactions"
					className="h-9 w-full rounded-md border border-border bg-secondary pl-9 pr-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-sub focus-visible:border-brand-blue focus-visible:bg-card"
				/>
			</div>

			<div className="flex items-center gap-2">
				<USBButton kind="outlined" color="neutral" size="small" className="hidden sm:inline-flex">
					Help
				</USBButton>
				<button
					aria-label="Notifications"
					className="relative flex size-9 items-center justify-center rounded-md text-text-secondary transition-colors hover:bg-secondary"
				>
					<Bell className="size-5" />
					<span className="absolute right-2 top-2 size-1.5 rounded-full bg-brand-red" />
				</button>
				<UserAvatarMenu />
			</div>
		</header>
	)
}
