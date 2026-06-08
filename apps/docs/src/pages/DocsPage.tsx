import { useLocation } from 'wouter'
import { Button } from '@iiink/trust/components/button.tsx'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@iiink/trust/components/card.tsx'
import { Badge } from '@iiink/trust/components/badge.tsx'
import { InputGroup } from '@iiink/trust/components/input-group.tsx'
import { Input } from '@iiink/trust/components/input.tsx'

export const DocsPage = () => {
	const [location] = useLocation()

	// Find active nav item just for title
	let title = 'Documentation'
	if (location.includes('/components/button')) title = 'Button'
	else if (location.includes('/components/card')) title = 'Card'
	else if (location.includes('/components/badge')) title = 'Badge'
	else if (location.includes('/components/dialog')) title = 'Dialog'

	return (
		<div className="space-y-10 pb-20 max-w-3xl">
			<div className="space-y-2">
				<h1 className="scroll-m-20 text-4xl font-semibold tracking-tight text-[#08060d]">{title}</h1>
				<p className="text-lg text-[#6b6375]">
					Beautifully designed components that you can copy and paste into your apps. Accessible. Customizable. Open Source.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="scroll-m-20 border-b border-[#e5e4e7] pb-2 text-2xl font-semibold tracking-tight first:mt-0 text-[#08060d]">
					Preview
				</h2>

				<div className="flex min-h-87.5 w-full items-center justify-center rounded-xl border border-[#e5e4e7] bg-[#fbfcfa] p-10">
					{location.includes('/button') && (
						<div className="flex flex-wrap items-center gap-4">
							<Button>Default</Button>
							<Button variant="secondary">Secondary</Button>
							<Button variant="outline">Outline</Button>
							<Button variant="ghost">Ghost</Button>
							<Button variant="destructive">Destructive</Button>
						</div>
					)}

					{location.includes('/card') && (
						<Card className="w-87.5">
							<CardHeader>
								<CardTitle>Create project</CardTitle>
								<CardDescription>Deploy your new project in one-click.</CardDescription>
							</CardHeader>
							<CardContent>
								<form>
									<div className="grid w-full items-center gap-4">
										<div className="flex flex-col space-y-1.5">
											<InputGroup>
												<Input placeholder="Name of your project" />
											</InputGroup>
										</div>
									</div>
								</form>
							</CardContent>
							<CardFooter className="flex justify-between">
								<Button variant="outline">Cancel</Button>
								<Button>Deploy</Button>
							</CardFooter>
						</Card>
					)}

					{location.includes('/badge') && (
						<div className="flex flex-wrap items-center gap-4">
							<Badge>Default</Badge>
							<Badge variant="secondary">Secondary</Badge>
							<Badge variant="outline">Outline</Badge>
							<Badge variant="destructive">Destructive</Badge>
						</div>
					)}

					{!location.includes('/button') && !location.includes('/card') && !location.includes('/badge') && (
						<div className="text-center text-[#6b6375]">Select a component from the sidebar to view.</div>
					)}
				</div>
			</div>
		</div>
	)
}
