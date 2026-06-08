import type { Metadata } from 'next'
import { Manrope } from 'next/font/google'
import { AppShell } from './showcase/app-shell'
import localFont from 'next/font/local'
import './globals.css'

const geistSans = localFont({
	src: './fonts/GeistVF.woff',
	variable: '--font-geist-sans'
})

const geistMono = localFont({
	src: './fonts/GeistMonoVF.woff',
	variable: '--font-geist-mono'
})

const geometric = Manrope({
	subsets: ['latin'],
	variable: '--font-geometric',
	weight: ['400', '500', '600', '700', '800']
})

export const metadata: Metadata = {
	title: 'Trust | Design Language',

	description: `
    A premium, geometrically precise design language for data-rich dashboards
    Built on neutral surfaces with strategic brand accents.
  `
}

export default function RootLayout(props: any) {
	return (
		<html lang="en" className={`bg-background ${geometric.variable}`}>
			<body className="font-sans antialiased">
				<AppShell>{props.children}</AppShell>
			</body>
		</html>
	)
}
