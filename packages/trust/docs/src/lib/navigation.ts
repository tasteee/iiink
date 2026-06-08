export type NavChild = {
	label: string
	route: string
}

export type NavItem = {
	label: string
	route: string
	children: NavChild[]
}

export const navigation: NavItem[] = [
	{
		label: 'Overview',
		route: '/docs',
		children: [
			{ label: 'Introduction', route: '/docs' },
			{ label: 'Installation', route: '/docs/installation' },
			{ label: 'Theming', route: '/docs/theming' },
			{ label: 'Typography', route: '/docs/typography' }
		]
	},
	{
		label: 'Components',
		route: '/docs/components',
		children: [
			{ label: 'Button', route: '/docs/components/button' },
			{ label: 'Card', route: '/docs/components/card' },
			{ label: 'Dialog', route: '/docs/components/dialog' },
			{ label: 'Badge', route: '/docs/components/badge' }
		]
	}
]
