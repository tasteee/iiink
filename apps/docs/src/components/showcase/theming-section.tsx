import { SectionBlock, Specimen } from './section-block'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@iiink/trust/components/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@iiink/trust/components/table'
import { Badge } from '@iiink/trust/components/badge'

const cssVariables = [
	{ name: '--background', description: 'Default background color of the app.' },
	{ name: '--foreground', description: 'Default text color of the app.' },
	{ name: '--card', description: 'Background color of cards.' },
	{ name: '--card-foreground', description: 'Text color of cards.' },
	{ name: '--popover', description: 'Background color of popovers (dropdowns, menus).' },
	{ name: '--popover-foreground', description: 'Text color of popovers.' },
	{ name: '--primary', description: 'Primary brand action color.' },
	{ name: '--primary-foreground', description: 'Text color on primary elements.' },
	{ name: '--secondary', description: 'Secondary subdued action color.' },
	{ name: '--secondary-foreground', description: 'Text color on secondary elements.' },
	{ name: '--muted', description: 'Background color of muted elements.' },
	{ name: '--muted-foreground', description: 'Text color of muted text.' },
	{ name: '--accent', description: 'Background color of accented elements, like hovers.' },
	{ name: '--accent-foreground', description: 'Text color of accented elements.' },
	{ name: '--destructive', description: 'Background color for destructive actions (errors, deletes).' },
	{ name: '--destructive-foreground', description: 'Text color on destructive elements.' },
	{ name: '--border', description: 'Default border color.' },
	{ name: '--input', description: 'Border color for inputs.' },
	{ name: '--ring', description: 'Focus ring color.' },
	{ name: '--radius', description: 'Default border radius for components.' }
]

export function ThemingSection() {
	return (
		<SectionBlock
			id="theming"
			index="08"
			title="Theming"
			description="The application uses a CSS variable driven theming system powered by Tailwind CSS and next-themes. Themes are defined globally in globals.css."
		>
			<div className="flex flex-col gap-6">
				<Specimen label="How it works">
					<p className="mb-4 text-sm leading-relaxed text-text-secondary">
						Our theming system relies on the{' '}
						<span className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">ThemeProvider</span> from{' '}
						<span className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">next-themes</span>, which automatically
						injects a class or data attribute to the HTML document. This enables our CSS variables to seamlessly switch
						between modes like light and dark.
					</p>
					<div className="rounded-md bg-secondary/30 p-4 font-mono text-sm border">
						<pre>
							<code className="text-text-primary text-xs">
								{`import { ThemeProvider } from "@repo/trust/theme-provider"

function App({ children }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </ThemeProvider>
  )
}`}
							</code>
						</pre>
					</div>
				</Specimen>

				<Specimen label="Theme configuration & tokens" contentClassName="p-0">
					<Table>
						<TableHeader>
							<TableRow>
								<TableHead>Variable</TableHead>
								<TableHead>Role / Description</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{cssVariables.map((variable) => (
								<TableRow key={variable.name}>
									<TableCell className="font-mono text-xs whitespace-nowrap">{variable.name}</TableCell>
									<TableCell className="text-xs text-text-secondary">{variable.description}</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</Specimen>

				<Specimen label="Registering a new theme">
					<p className="mb-4 text-sm leading-relaxed text-text-secondary">
						To register a new theme, append a new CSS selector inside your{' '}
						<span className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">globals.css</span> (or your main stylesheet)
						containing overrides for the design tokens. You also need to pass the new theme name to your ThemeProvider via
						next-themes configuration.
					</p>
					<div className="rounded-md bg-secondary/30 p-4 font-mono text-sm border">
						<pre>
							<code className="text-text-primary text-xs">
								{`.theme-ocean {
  --background: oklch(0.95 0.05 220);
  --foreground: oklch(0.2 0.05 220);
  --primary: oklch(0.5 0.1 220);
  /* Override other required tokens... */
}`}
							</code>
						</pre>
					</div>
					<p className="mt-4 text-sm leading-relaxed text-text-secondary">
						Then, update your theme toggler or config to include{' '}
						<span className="font-mono text-xs px-1 py-0.5 rounded border border-border">ocean</span> as an available
						option.
					</p>
				</Specimen>
			</div>
		</SectionBlock>
	)
}
