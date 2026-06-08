import * as React from 'react'
import { toast } from 'sonner'
import { Bell, ChevronRight, X, AlertTriangle, CheckCircle2 } from 'lucide-react'

import { SectionBlock, Specimen } from './section-block'
import { USBButton } from '@iiink/trust/components/usb-button.tsx'
import { Badge } from '@iiink/trust/components/badge.tsx'
import { Separator } from '@iiink/trust/components/separator.tsx'

import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
	DialogClose
} from '@iiink/trust/components/dialog.tsx'
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator
} from '@iiink/trust/components/breadcrumb.tsx'
import {
	Pagination,
	PaginationContent,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious
} from '@iiink/trust/components/pagination.tsx'

const filters = ['All', 'Deposits', 'Withdrawals', 'Transfers', 'Fees']

export function FeedbackSection() {
	const [active, setActive] = React.useState('All')
	const [tags, setTags] = React.useState(['Pending review', 'High value', 'Recurring'])

	return (
		<SectionBlock
			id="feedback"
			index="05"
			title="Overlays, Navigation & Feedback"
			description="Dialogs, toasts, and wayfinding components. Notifications are calm and reassuring—we acknowledge mistakes and resolve them with grace."
		>
			<div className="grid gap-6 lg:grid-cols-2">
				{/* Dialog */}
				<Specimen label="Dialog">
					<div className="flex flex-col gap-3">
						<p className="text-sm leading-relaxed text-text-secondary">
							Modal confirmation for consequential actions. The brand CTA carries the affirmative; a ghost button retreats.
						</p>
						<Dialog>
							<DialogTrigger asChild>
								<USBButton kind="solid" color="primary">
									Review transfer
								</USBButton>
							</DialogTrigger>
							<DialogContent>
								<DialogHeader>
									<DialogTitle className="text-text-leader">Confirm transfer of $2,500.00</DialogTitle>
									<DialogDescription className="text-text-secondary">
										From Everyday Checking to Standard Savings. Funds move immediately and cannot be reversed.
									</DialogDescription>
								</DialogHeader>
								<DialogFooter>
									<DialogClose asChild>
										<USBButton kind="ghost" color="neutral">
											Cancel
										</USBButton>
									</DialogClose>
									<DialogClose asChild>
										<USBButton
											kind="solid"
											color="primary"
											onClick={() =>
												toast.success('Transfer complete', {
													description: '$2,500.00 moved to Standard Savings.'
												})
											}
										>
											Confirm transfer
										</USBButton>
									</DialogClose>
								</DialogFooter>
							</DialogContent>
						</Dialog>
					</div>
				</Specimen>

				{/* Toasts */}
				<Specimen label="Toasts">
					<div className="flex flex-col gap-3">
						<p className="text-sm leading-relaxed text-text-secondary">
							Transient feedback, never alarming. We confirm success and explain issues plainly.
						</p>
						<div className="flex flex-wrap gap-3">
							<USBButton
								kind="outlined"
								color="neutral"
								size="small"
								onClick={() =>
									toast.success('Payment scheduled', {
										description: 'You will be reminded the day before.'
									})
								}
							>
								<CheckCircle2 /> Success
							</USBButton>
							<USBButton
								kind="outlined"
								color="neutral"
								size="small"
								onClick={() =>
									toast('Statement ready', {
										description: 'Your June statement is available to view.'
									})
								}
							>
								<Bell /> Info
							</USBButton>
							<USBButton
								kind="outlined"
								color="secondary"
								size="small"
								onClick={() =>
									toast.error('Card temporarily blocked', {
										description: 'We noticed unusual activity. Tap to review.'
									})
								}
							>
								<AlertTriangle /> Alert
							</USBButton>
						</div>
					</div>
				</Specimen>
			</div>

			{/* Inline alerts */}
			<div className="mt-6 grid gap-6 lg:grid-cols-3">
				<Specimen label="Inline notice">
					<div className="flex gap-3 rounded-md border border-brand-blue/25 bg-brand-blue/5 p-4">
						<CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-blue" />
						<div className="flex flex-col">
							<span className="text-sm font-semibold text-text-leader">Account verified</span>
							<span className="text-xs leading-relaxed text-text-secondary">Your identity check is complete.</span>
						</div>
					</div>
				</Specimen>
				<Specimen label="Caution notice">
					<div className="flex gap-3 rounded-md border border-brand-red/25 bg-brand-red/5 p-4">
						<AlertTriangle className="mt-0.5 size-5 shrink-0 text-brand-red" />
						<div className="flex flex-col">
							<span className="text-sm font-semibold text-text-leader">Payment past due</span>
							<span className="text-xs leading-relaxed text-text-secondary">
								A minimum of $45.00 is due. We are here to help.
							</span>
						</div>
					</div>
				</Specimen>
				<Specimen label="Neutral notice">
					<div className="flex gap-3 rounded-md border border-border bg-secondary p-4">
						<Bell className="mt-0.5 size-5 shrink-0 text-text-secondary" />
						<div className="flex flex-col">
							<span className="text-sm font-semibold text-text-leader">Maintenance window</span>
							<span className="text-xs leading-relaxed text-text-secondary">Online banking pauses Sunday 2–4 AM CT.</span>
						</div>
					</div>
				</Specimen>
			</div>

			{/* Breadcrumb, pagination, filters, tags, divider */}
			<div className="mt-6 grid gap-6 lg:grid-cols-2">
				<Specimen label="Breadcrumb">
					<Breadcrumb>
						<BreadcrumbList>
							<BreadcrumbItem>
								<BreadcrumbLink href="#" className="text-text-secondary">
									Accounts
								</BreadcrumbLink>
							</BreadcrumbItem>
							<BreadcrumbSeparator />
							<BreadcrumbItem>
								<BreadcrumbLink href="#" className="text-text-secondary">
									Checking
								</BreadcrumbLink>
							</BreadcrumbItem>
							<BreadcrumbSeparator />
							<BreadcrumbItem>
								<BreadcrumbPage className="font-semibold text-text-leader">Transaction detail</BreadcrumbPage>
							</BreadcrumbItem>
						</BreadcrumbList>
					</Breadcrumb>
				</Specimen>

				<Specimen label="Pagination">
					<Pagination>
						<PaginationContent>
							<PaginationItem>
								<PaginationPrevious href="#" />
							</PaginationItem>
							<PaginationItem>
								<PaginationLink href="#">1</PaginationLink>
							</PaginationItem>
							<PaginationItem>
								<PaginationLink href="#" isActive>
									2
								</PaginationLink>
							</PaginationItem>
							<PaginationItem>
								<PaginationLink href="#">3</PaginationLink>
							</PaginationItem>
							<PaginationItem>
								<PaginationNext href="#" />
							</PaginationItem>
						</PaginationContent>
					</Pagination>
				</Specimen>

				<Specimen label="Filters">
					<div className="flex flex-wrap gap-2">
						{filters.map((f) => {
							const isActive = active === f
							return (
								<button
									key={f}
									onClick={() => setActive(f)}
									className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
										isActive
											? 'border-brand-blue bg-brand-blue text-white'
											: 'border-border bg-card text-text-secondary hover:bg-secondary'
									}`}
								>
									{f}
								</button>
							)
						})}
					</div>
				</Specimen>

				<Specimen label="Removable tags">
					<div className="flex flex-wrap gap-2">
						{tags.length === 0 ? (
							<span className="text-xs text-text-sub">No active tags.</span>
						) : (
							tags.map((t) => (
								<span
									key={t}
									className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-text-primary"
								>
									{t}
									<button
										aria-label={`Remove ${t}`}
										onClick={() => setTags((prev) => prev.filter((x) => x !== t))}
										className="text-text-sub transition-colors hover:text-brand-red"
									>
										<X className="size-3" />
									</button>
								</span>
							))
						)}
					</div>
				</Specimen>
			</div>

			{/* Dividers */}
			<Specimen label="Dividers" className="mt-6">
				<div className="flex flex-col gap-4">
					<div className="flex items-center justify-between">
						<span className="text-sm font-semibold text-text-primary">Section A</span>
						<Badge variant="secondary">3 items</Badge>
					</div>
					<Separator />
					<div className="flex items-center gap-4">
						<span className="text-xs text-text-sub">Horizontal</span>
						<Separator orientation="vertical" className="h-4" />
						<span className="text-xs text-text-sub">Vertical</span>
						<Separator orientation="vertical" className="h-4" />
						<span className="text-xs text-text-sub">Inline</span>
					</div>
					<div className="flex items-center gap-3">
						<Separator className="flex-1" />
						<span className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-text-sub">or</span>
						<Separator className="flex-1" />
					</div>
				</div>
			</Specimen>
		</SectionBlock>
	)
}
