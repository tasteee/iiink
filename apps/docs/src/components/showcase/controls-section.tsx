'use client'

import * as React from 'react'
import { Check, Info, Search, Lock } from 'lucide-react'

import { SectionBlock, Specimen } from './section-block'
import { Badge } from '@iiink/trust/components/badge'
import { Switch } from '@iiink/trust/components/switch'
import { Checkbox } from '@iiink/trust/components/checkbox'
import { Label } from '@iiink/trust/components/label'
import { Input } from '@iiink/trust/components/input'
import { Slider } from '@iiink/trust/components/slider'
import { Progress } from '@iiink/trust/components/progress'
import { Avatar, AvatarFallback } from '@iiink/trust/components/avatar'
import { Separator } from '@iiink/trust/components/separator'
import { RadioGroup, RadioGroupItem } from '@iiink/trust/components/radio-group'
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue
} from '@iiink/trust/components/select'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@iiink/trust/components/tooltip'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@iiink/trust/components/tabs'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@iiink/trust/components/accordion'

export function ControlsSection() {
	const [progress, setProgress] = React.useState(64)

	return (
		<SectionBlock
			id="controls"
			index="04"
			title="Controls & Inputs"
			description="Form primitives tuned for dense, trustworthy data entry. Faint borders define every field; brand color confirms only the active or selected state."
		>
			<div className="grid gap-6 lg:grid-cols-3">
				{/* Badges & Tags */}
				<Specimen label="Badges & tags">
					<div className="flex flex-col gap-4">
						<div className="flex flex-wrap gap-2">
							<Badge className="bg-brand-blue text-white">Primary</Badge>
							<Badge className="bg-brand-red text-white">Alert</Badge>
							<Badge variant="secondary">Neutral</Badge>
							<Badge variant="outline">Outline</Badge>
						</div>
						<Separator />
						<div className="flex flex-wrap gap-2">
							<Badge variant="outline" className="border-brand-blue/30 text-brand-blue">
								<Check className="size-3" /> Verified
							</Badge>
							<Badge variant="outline" className="text-text-secondary">
								Pending
							</Badge>
							<Badge variant="outline" className="border-brand-red/30 text-brand-red">
								Overdue
							</Badge>
						</div>
					</div>
				</Specimen>

				{/* Switch */}
				<Specimen label="Switch">
					<div className="flex flex-col divide-y divide-border">
						<div className="flex items-center justify-between py-3 first:pt-0">
							<div className="flex flex-col">
								<span className="text-sm font-semibold text-text-primary">Paperless statements</span>
								<span className="text-xs text-text-sub">Email delivery only</span>
							</div>
							<Switch defaultChecked />
						</div>
						<div className="flex items-center justify-between py-3">
							<div className="flex flex-col">
								<span className="text-sm font-semibold text-text-primary">Travel notices</span>
								<span className="text-xs text-text-sub">Auto-detect trips</span>
							</div>
							<Switch />
						</div>
						<div className="flex items-center justify-between py-3 last:pb-0">
							<div className="flex flex-col">
								<span className="text-sm font-semibold text-text-sub">Locked setting</span>
								<span className="text-xs text-text-sub">Contact support</span>
							</div>
							<Switch disabled />
						</div>
					</div>
				</Specimen>

				{/* Select */}
				<Specimen label="Select">
					<div className="flex flex-col gap-4">
						<div className="flex flex-col gap-1.5">
							<Label className="text-xs font-semibold text-text-primary">From account</Label>
							<Select defaultValue="checking">
								<SelectTrigger className="w-full">
									<SelectValue placeholder="Choose account" />
								</SelectTrigger>
								<SelectContent>
									<SelectGroup>
										<SelectLabel>Personal</SelectLabel>
										<SelectItem value="checking">Everyday Checking</SelectItem>
										<SelectItem value="savings">Standard Savings</SelectItem>
									</SelectGroup>
									<SelectGroup>
										<SelectLabel>Business</SelectLabel>
										<SelectItem value="ops">Operating Account</SelectItem>
										<SelectItem value="payroll">Payroll Account</SelectItem>
									</SelectGroup>
								</SelectContent>
							</Select>
						</div>
						<div className="flex flex-col gap-1.5">
							<Label className="text-xs font-semibold text-text-primary">Frequency</Label>
							<Select>
								<SelectTrigger className="w-full">
									<SelectValue placeholder="Select frequency" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="once">One time</SelectItem>
									<SelectItem value="weekly">Weekly</SelectItem>
									<SelectItem value="monthly">Monthly</SelectItem>
								</SelectContent>
							</Select>
						</div>
					</div>
				</Specimen>

				{/* Inputs */}
				<Specimen label="Inputs">
					<div className="flex flex-col gap-4">
						<div className="flex flex-col gap-1.5">
							<Label htmlFor="payee" className="text-xs font-semibold text-text-primary">
								Payee name
							</Label>
							<Input id="payee" placeholder="e.g. City of Minneapolis" />
						</div>
						<div className="flex flex-col gap-1.5">
							<Label htmlFor="search" className="text-xs font-semibold text-text-primary">
								Search transactions
							</Label>
							<div className="relative">
								<Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-sub" />
								<Input id="search" className="pl-9" placeholder="Search by merchant" />
							</div>
						</div>
						<div className="flex flex-col gap-1.5">
							<Label htmlFor="locked" className="text-xs font-semibold text-text-sub">
								Account number
							</Label>
							<div className="relative">
								<Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-sub" />
								<Input id="locked" className="pl-9" defaultValue="•••• •••• 4419" disabled />
							</div>
						</div>
					</div>
				</Specimen>

				{/* Checkbox & Radio */}
				<Specimen label="Checkbox & radio">
					<div className="flex flex-col gap-5">
						<div className="flex flex-col gap-3">
							<span className="text-xs font-semibold uppercase tracking-wide text-text-sub">Alerts</span>
							<div className="flex items-center gap-2.5">
								<Checkbox id="c1" defaultChecked />
								<Label htmlFor="c1" className="text-sm text-text-primary">
									Large purchase over $500
								</Label>
							</div>
							<div className="flex items-center gap-2.5">
								<Checkbox id="c2" defaultChecked />
								<Label htmlFor="c2" className="text-sm text-text-primary">
									Low balance warning
								</Label>
							</div>
							<div className="flex items-center gap-2.5">
								<Checkbox id="c3" />
								<Label htmlFor="c3" className="text-sm text-text-primary">
									Foreign transactions
								</Label>
							</div>
						</div>
						<Separator />
						<div className="flex flex-col gap-3">
							<span className="text-xs font-semibold uppercase tracking-wide text-text-sub">Delivery method</span>
							<RadioGroup defaultValue="standard" className="gap-3">
								<div className="flex items-center gap-2.5">
									<RadioGroupItem value="standard" id="r1" />
									<Label htmlFor="r1" className="text-sm text-text-primary">
										Standard (3-5 days)
									</Label>
								</div>
								<div className="flex items-center gap-2.5">
									<RadioGroupItem value="express" id="r2" />
									<Label htmlFor="r2" className="text-sm text-text-primary">
										Express (next day)
									</Label>
								</div>
							</RadioGroup>
						</div>
					</div>
				</Specimen>

				{/* Slider, Progress, Avatar, Tooltip */}
				<Specimen label="Range, progress & identity">
					<div className="flex flex-col gap-6">
						<div className="flex flex-col gap-3">
							<div className="flex items-center justify-between">
								<Label className="text-xs font-semibold text-text-primary">Monthly contribution</Label>
								<span className="font-mono text-xs tabular-nums text-text-secondary">{progress}%</span>
							</div>
							<Slider value={[progress]} onValueChange={(v) => setProgress(v[0] ?? 0)} max={100} step={1} />
						</div>
						<div className="flex flex-col gap-2">
							<div className="flex items-center justify-between">
								<span className="text-xs font-semibold text-text-primary">Savings goal</span>
								<span className="font-mono text-xs tabular-nums text-text-secondary">{progress}%</span>
							</div>
							<Progress value={progress} />
						</div>
						<Separator />
						<div className="flex items-center justify-between">
							<div className="flex -space-x-2">
								{['AR', 'JM', 'KP'].map((i) => (
									<Avatar key={i} className="size-9 border-2 border-card">
										<AvatarFallback className="bg-secondary text-xs font-semibold text-text-primary">{i}</AvatarFallback>
									</Avatar>
								))}
								<Avatar className="size-9 border-2 border-card">
									<AvatarFallback className="bg-brand-blue text-xs font-semibold text-white">+6</AvatarFallback>
								</Avatar>
							</div>
							<TooltipProvider>
								<Tooltip>
									<TooltipTrigger asChild>
										<button className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-blue">
											<Info className="size-4" />
											Shared access
										</button>
									</TooltipTrigger>
									<TooltipContent>9 people can view this account</TooltipContent>
								</Tooltip>
							</TooltipProvider>
						</div>
					</div>
				</Specimen>
			</div>

			{/* Tabs & Accordion */}
			<div className="mt-6 grid gap-6 lg:grid-cols-2">
				<Specimen label="Tabs">
					<Tabs defaultValue="activity">
						<TabsList>
							<TabsTrigger value="activity">Activity</TabsTrigger>
							<TabsTrigger value="scheduled">Scheduled</TabsTrigger>
							<TabsTrigger value="disputes">Disputes</TabsTrigger>
						</TabsList>
						<TabsContent value="activity" className="pt-4">
							<p className="text-sm leading-relaxed text-text-secondary">
								42 transactions posted this cycle. Everything reconciles to your last statement.
							</p>
						</TabsContent>
						<TabsContent value="scheduled" className="pt-4">
							<p className="text-sm leading-relaxed text-text-secondary">
								3 payments are scheduled within the next 7 days.
							</p>
						</TabsContent>
						<TabsContent value="disputes" className="pt-4">
							<p className="text-sm leading-relaxed text-text-secondary">
								No open disputes. We are here to help if something looks wrong.
							</p>
						</TabsContent>
					</Tabs>
				</Specimen>

				<Specimen label="Accordion">
					<Accordion type="single" collapsible defaultValue="a1">
						<AccordionItem value="a1">
							<AccordionTrigger className="text-sm font-semibold text-text-primary">
								How is my deposit insured?
							</AccordionTrigger>
							<AccordionContent className="text-sm leading-relaxed text-text-secondary">
								Deposits are insured by the FDIC up to the maximum allowed by law, per depositor, per ownership category.
							</AccordionContent>
						</AccordionItem>
						<AccordionItem value="a2">
							<AccordionTrigger className="text-sm font-semibold text-text-primary">
								When do transfers settle?
							</AccordionTrigger>
							<AccordionContent className="text-sm leading-relaxed text-text-secondary">
								Internal transfers are immediate. External transfers settle in one to three business days.
							</AccordionContent>
						</AccordionItem>
						<AccordionItem value="a3">
							<AccordionTrigger className="text-sm font-semibold text-text-primary">
								Can I add an authorized user?
							</AccordionTrigger>
							<AccordionContent className="text-sm leading-relaxed text-text-secondary">
								Yes—visit account settings or speak with your local branch.
							</AccordionContent>
						</AccordionItem>
					</Accordion>
				</Specimen>
			</div>
		</SectionBlock>
	)
}
