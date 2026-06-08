'use client'

import { ShellProvider } from './shell-context'
import { ThemeProvider } from './theme-context'
import { AppSidebar } from './app-sidebar'
import { AppNavbar } from './app-navbar'
import { Toaster } from '@iiink/trust/components/sonner'

export function AppShell({ children }: { children: React.ReactNode }) {
	return (
		<ThemeProvider>
			<ShellProvider>
				<div className="flex h-screen overflow-hidden bg-background">
					<AppSidebar />
					<div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
						<AppNavbar />
						<main id="main-content" className="min-h-0 flex-1 overflow-y-auto">
							{children}
						</main>
					</div>
					<Toaster position="bottom-right" />
				</div>
			</ShellProvider>
		</ThemeProvider>
	)
}
