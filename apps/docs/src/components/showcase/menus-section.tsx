'use client'

import * as React from 'react'
import {
	ChevronDown,
	Bold,
	Italic,
	Underline,
	AlignLeft,
	AlignCenter,
	AlignRight,
	List,
	Download,
	Filter,
	Plus,
	ArrowUpRight,
	CreditCard,
	Settings,
	LogOut,
	ShieldCheck,
	TrendingUp
} from 'lucide-react'

import { SectionBlock, Specimen } from './section-block'
import { USBButton } from '@iiink/trust/components/usb-button'
import { Separator } from '@iiink/trust/components/separator'
import { Label } from '@iiink/trust/components/label'
import { Input } from '@iiink/trust/components/input'
import { Avatar, AvatarFallback } from '@iiink/trust/components/avatar'
import { Toggle } from '@iiink/trust/components/toggle'
import { ToggleGroup, ToggleGroupItem } from '@iiink/trust/components/toggle-group'
import { Popover, PopoverContent, PopoverTrigger } from '@iiink/trust/components/popover'
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@iiink/trust/components/hover-card'
import {
	Menubar,
	MenubarContent,
	MenubarItem,
	MenubarMenu,
	MenubarSeparator,
	MenubarShortcut,
	MenubarTrigger
} from '@iiink/trust/components/menubar'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuShortcut,
	DropdownMenuTrigger
} from '@iiink/trust/components/dropdown-menu'

export function MenusSection() {
	const [textStyles, setTextStyles] = React.useState<string[]>(['bold'])
	const [align, setAlign] = React.useState('left')

	return (
		<SectionBlock
			id="menus"
			index="06"
			title="Menus, Toolbars & Overlays"
			description="Transient surfaces that float above the page. Each shares one popover language: a faint border, a single soft shadow for legibility, and brand color reserved only for the active or selected state."
		>
			<div className="grid gap-6 lg:grid-cols-3">
				{/* Popover */}
				<Specimen label="Popover">
					<div className="flex flex-col gap-3">
						<p className="text-sm leading-relaxed text-text-secondary">
							A click-triggered surface for focused, secondary tasks—filters, quick edits, confirmations.
						</p>
						<Popover>
							<PopoverTrigger asChild>
								<USBButton kind="outlined" color="neutral" size="medium">
									<Filter className="size-4" />
									Filter activity
								</USBButton>
							</PopoverTrigger>
							<PopoverContent align="start" className="w-72">
								<div className="flex flex-col gap-4">
									<div className="flex flex-col gap-1">
										<span className="text-sm font-bold text-text-leader">Filter transactions</span>
										<span className="text-xs text-text-sub">Narrow the activity feed</span>
									</div>
									<Separator />
									<div className="flex flex-col gap-1.5">
										<Label className="text-xs font-semibold text-text-primary">Minimum amount</Label>
										<Input placeholder="$0.00" />
									</div>
									<div className="flex items-center justify-end gap-2">
										<USBButton kind="ghost" color="neutral" size="small">
											Reset
										</USBButton>
										<USBButton kind="solid" color="primary" size="small">
											Apply
										</USBButton>
									</div>
								</div>
							</PopoverContent>
						</Popover>
					</div>
				</Specimen>

				{/* Preview Card (HoverCard) */}
				<Specimen label="Preview card">
					<div className="flex flex-col gap-3">
						<p className="text-sm leading-relaxed text-text-secondary">
							A hover-triggered card that previews context without navigation. Ideal for accounts, payees, or people.
						</p>
						<div className="text-sm text-text-secondary">
							Transfer to{' '}
							<HoverCard openDelay={120} closeDelay={80}>
								<HoverCardTrigger asChild>
									<button className="font-semibold text-brand-blue underline-offset-4 hover:underline">
										Operating Account
									</button>
								</HoverCardTrigger>
								<HoverCardContent align="start" className="w-72">
									<div className="flex flex-col gap-3">
										<div className="flex items-center gap-3">
											<div className="flex size-10 items-center justify-center rounded-md bg-brand-blue/10 text-brand-blue">
												<CreditCard className="size-5" />
											</div>
											<div className="flex flex-col">
												<span className="text-sm font-bold text-text-leader">Operating Account</span>
												<span className="font-mono text-xs tabular-nums text-text-sub">•••• 4419</span>
											</div>
										</div>
										<Separator />
										<div className="flex items-end justify-between">
											<div className="flex flex-col">
												<span className="text-xs text-text-sub">Available balance</span>
												<span className="font-mono text-lg font-bold tabular-nums text-text-leader">$128,540.22</span>
											</div>
											<span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue">
												<TrendingUp className="size-3.5" />
												+2.4%
											</span>
										</div>
									</div>
								</HoverCardContent>
							</HoverCard>
						</div>
					</div>
				</Specimen>

				{/* Menu (dropdown) */}
				<Specimen label="Menu">
					<div className="flex flex-col gap-3">
						<p className="text-sm leading-relaxed text-text-secondary">
							A contextual list of actions launched from a single control.
						</p>
						<DropdownMenu>
							<DropdownMenuTrigger asChild>
								<USBButton kind="solid" color="primary" size="medium">
									Account actions
									<ChevronDown className="size-4" />
								</USBButton>
							</DropdownMenuTrigger>
							<DropdownMenuContent align="start" className="w-56">
								<DropdownMenuLabel>Andrea Russell</DropdownMenuLabel>
								<DropdownMenuSeparator />
								<DropdownMenuItem>
									<ArrowUpRight className="size-4" />
									Send a transfer
									<DropdownMenuShortcut>⌘T</DropdownMenuShortcut>
								</DropdownMenuItem>
								<DropdownMenuItem>
									<ShieldCheck className="size-4" />
									Security center
								</DropdownMenuItem>
								<DropdownMenuItem>
									<Settings className="size-4" />
									Preferences
								</DropdownMenuItem>
								<DropdownMenuSeparator />
								<DropdownMenuItem variant="destructive">
									<LogOut className="size-4" />
									Sign out
								</DropdownMenuItem>
							</DropdownMenuContent>
						</DropdownMenu>
					</div>
				</Specimen>
			</div>

			{/* Menu bar */}
			<div className="mt-6">
				<Specimen label="Menu bar">
					<div className="flex flex-col gap-3">
						<p className="max-w-2xl text-sm leading-relaxed text-text-secondary">
							A persistent horizontal command surface grouping related menus, typical of document and workspace views.
						</p>
						<Menubar>
							<MenubarMenu>
								<MenubarTrigger>Statement</MenubarTrigger>
								<MenubarContent>
									<MenubarItem>
										New report <MenubarShortcut>⌘N</MenubarShortcut>
									</MenubarItem>
									<MenubarItem>
										Open recent <MenubarShortcut>⌘O</MenubarShortcut>
									</MenubarItem>
									<MenubarSeparator />
									<MenubarItem>
										Export PDF <MenubarShortcut>⌘E</MenubarShortcut>
									</MenubarItem>
								</MenubarContent>
							</MenubarMenu>
							<MenubarMenu>
								<MenubarTrigger>View</MenubarTrigger>
								<MenubarContent>
									<MenubarItem>Compact rows</MenubarItem>
									<MenubarItem>Show pending</MenubarItem>
									<MenubarSeparator />
									<MenubarItem>Reset layout</MenubarItem>
								</MenubarContent>
							</MenubarMenu>
							<MenubarMenu>
								<MenubarTrigger>Help</MenubarTrigger>
								<MenubarContent>
									<MenubarItem>Documentation</MenubarItem>
									<MenubarItem>Contact support</MenubarItem>
								</MenubarContent>
							</MenubarMenu>
						</Menubar>
					</div>
				</Specimen>
			</div>

			{/* Toolbar */}
			<div className="mt-6">
				<Specimen label="Toolbar">
					<div className="flex flex-col gap-3">
						<p className="max-w-2xl text-sm leading-relaxed text-text-secondary">
							A grouped band of controls acting on a shared context—formatting, alignment, and primary actions sit on one
							rule.
						</p>
						<div
							role="toolbar"
							aria-label="Document formatting"
							className="flex flex-wrap items-center gap-2 rounded-md border border-border bg-card p-2"
						>
							<ToggleGroup
								type="multiple"
								variant="outline"
								value={textStyles}
								onValueChange={setTextStyles}
								aria-label="Text style"
							>
								<ToggleGroupItem value="bold" aria-label="Bold">
									<Bold className="size-4" />
								</ToggleGroupItem>
								<ToggleGroupItem value="italic" aria-label="Italic">
									<Italic className="size-4" />
								</ToggleGroupItem>
								<ToggleGroupItem value="underline" aria-label="Underline">
									<Underline className="size-4" />
								</ToggleGroupItem>
							</ToggleGroup>

							<Separator orientation="vertical" className="h-7" />

							<ToggleGroup
								type="single"
								variant="outline"
								value={align}
								onValueChange={(v) => v && setAlign(v)}
								aria-label="Alignment"
							>
								<ToggleGroupItem value="left" aria-label="Align left">
									<AlignLeft className="size-4" />
								</ToggleGroupItem>
								<ToggleGroupItem value="center" aria-label="Align center">
									<AlignCenter className="size-4" />
								</ToggleGroupItem>
								<ToggleGroupItem value="right" aria-label="Align right">
									<AlignRight className="size-4" />
								</ToggleGroupItem>
							</ToggleGroup>

							<Separator orientation="vertical" className="h-7" />

							<Toggle variant="outline" aria-label="Toggle list">
								<List className="size-4" />
							</Toggle>

							<div className="ml-auto flex items-center gap-2">
								<USBButton kind="ghost" color="neutral" size="small">
									<Download className="size-4" />
									Export
								</USBButton>
								<USBButton kind="solid" color="primary" size="small">
									<Plus className="size-4" />
									New
								</USBButton>
							</div>
						</div>
					</div>
				</Specimen>
			</div>

			{/* Toggle group & toggle button */}
			<div className="mt-6 grid gap-6 lg:grid-cols-2">
				<Specimen label="Toggle group">
					<div className="flex flex-col gap-5">
						<div className="flex flex-col gap-2">
							<span className="text-xs font-semibold uppercase tracking-wide text-text-sub">Segmented — single select</span>
							<ToggleGroup
								type="single"
								variant="outline"
								defaultValue="month"
								aria-label="Statement period"
								className="w-full"
							>
								<ToggleGroupItem value="week">Week</ToggleGroupItem>
								<ToggleGroupItem value="month">Month</ToggleGroupItem>
								<ToggleGroupItem value="quarter">Quarter</ToggleGroupItem>
								<ToggleGroupItem value="year">Year</ToggleGroupItem>
							</ToggleGroup>
						</div>
						<div className="flex flex-col gap-2">
							<span className="text-xs font-semibold uppercase tracking-wide text-text-sub">Multi select</span>
							<ToggleGroup
								type="multiple"
								variant="outline"
								defaultValue={['deposits']}
								aria-label="Categories"
								className="w-full"
							>
								<ToggleGroupItem value="deposits">Deposits</ToggleGroupItem>
								<ToggleGroupItem value="bills">Bills</ToggleGroupItem>
								<ToggleGroupItem value="fees">Fees</ToggleGroupItem>
							</ToggleGroup>
						</div>
					</div>
				</Specimen>

				<Specimen label="Toggle button">
					<div className="flex flex-col gap-5">
						<div className="flex flex-col gap-2">
							<span className="text-xs font-semibold uppercase tracking-wide text-text-sub">Default</span>
							<div className="flex flex-wrap items-center gap-2">
								<Toggle aria-label="Bold" defaultPressed>
									<Bold className="size-4" />
								</Toggle>
								<Toggle aria-label="Italic">
									<Italic className="size-4" />
								</Toggle>
								<Toggle aria-label="Mute notifications">Notifications</Toggle>
							</div>
						</div>
						<div className="flex flex-col gap-2">
							<span className="text-xs font-semibold uppercase tracking-wide text-text-sub">Outline</span>
							<div className="flex flex-wrap items-center gap-2">
								<Toggle variant="outline" aria-label="Underline" defaultPressed>
									<Underline className="size-4" />
								</Toggle>
								<Toggle variant="outline" aria-label="Pin">
									Pin to top
								</Toggle>
								<Toggle variant="outline" aria-label="Disabled" disabled>
									Disabled
								</Toggle>
							</div>
						</div>
					</div>
				</Specimen>
			</div>
		</SectionBlock>
	)
}
