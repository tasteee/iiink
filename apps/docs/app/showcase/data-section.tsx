'use client'

import * as React from 'react'
import { ArrowUpRight, ArrowDownRight, MoreHorizontal, TrendingUp } from 'lucide-react'

import { SectionBlock, Specimen } from './section-block'
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
	CardAction
} from '@iiink/trust/components/card'

import { Badge } from '@iiink/trust/components/badge'
import { Checkbox } from '@iiink/trust/components/checkbox'
import { Progress } from '@iiink/trust/components/progress'
import { USBButton } from '@iiink/trust/components/usb-button'

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@iiink/trust/components/table'

const metrics = [
	{ label: 'Total balance', value: '$48,209.17', delta: '+2.4%', up: true },
	{ label: 'Monthly spend', value: '$3,142.88', delta: '-8.1%', up: false },
	{ label: 'Savings rate', value: '23.6%', delta: '+1.2%', up: true }
]

const transactions = [
	{
		id: 'TXN-4471',
		merchant: 'Lakeside Grocers',
		date: 'Jun 04',
		category: 'Groceries',
		amount: '-$84.21',
		status: 'Posted'
	},
	{
		id: 'TXN-4470',
		merchant: 'Payroll Deposit',
		date: 'Jun 03',
		category: 'Income',
		amount: '+$3,200.00',
		status: 'Posted'
	},
	{
		id: 'TXN-4469',
		merchant: 'Metro Transit',
		date: 'Jun 02',
		category: 'Transport',
		amount: '-$2.50',
		status: 'Posted'
	},
	{
		id: 'TXN-4468',
		merchant: 'Northwind Utilities',
		date: 'Jun 01',
		category: 'Bills',
		amount: '-$142.09',
		status: 'Pending'
	}
]

const grid = [
	{
		acct: 'Everyday Checking',
		num: '•••• 4419',
		util: 12,
		balance: '$12,840.00',
		tier: 'Personal'
	},
	{
		acct: 'Standard Savings',
		num: '•••• 8820',
		util: 64,
		balance: '$35,369.17',
		tier: 'Personal'
	},
	{
		acct: 'Operating Account',
		num: '•••• 1102',
		util: 41,
		balance: '$88,204.55',
		tier: 'Business'
	}
]

export function DataSection() {
	const [selected, setSelected] = React.useState<string[]>(['Standard Savings'])

	const toggle = (acct: string) =>
		setSelected((prev) => (prev.includes(acct) ? prev.filter((a) => a !== acct) : [...prev, acct]))

	return (
		<SectionBlock
			id="data"
			index="06"
			title="Cards & Data Display"
			description="The dense core of the dashboard. Cards establish ownership of their contents; tables and data grids reconcile information with geometric alignment and tabular figures."
		>
			{/* Metric cards */}
			<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{metrics.map((m) => (
					<Card key={m.label} className="gap-4 rounded-lg shadow-none">
						<CardHeader>
							<CardDescription className="text-xs font-semibold uppercase tracking-wide text-text-sub">
								{m.label}
							</CardDescription>
							<CardTitle className="font-mono text-3xl font-bold tabular-nums tracking-tight text-text-leader">
								{m.value}
							</CardTitle>
							<CardAction>
								<Badge
									variant="outline"
									className={m.up ? 'border-brand-blue/30 text-brand-blue' : 'border-brand-red/30 text-brand-red'}
								>
									{m.up ? <ArrowUpRight className="size-3" /> : <ArrowDownRight className="size-3" />}
									{m.delta}
								</Badge>
							</CardAction>
						</CardHeader>
						<CardFooter>
							<span className="text-xs text-text-secondary">Compared to last 30 days</span>
						</CardFooter>
					</Card>
				))}
			</div>

			{/* Feature card */}
			<div className="mt-6 grid gap-6 lg:grid-cols-3">
				<Card className="rounded-lg lg:col-span-1">
					<CardHeader>
						<CardTitle className="text-lg font-bold text-text-leader">Savings goal</CardTitle>
						<CardDescription className="text-text-secondary">Emergency fund — target $40,000</CardDescription>
					</CardHeader>
					<CardContent className="flex flex-col gap-3">
						<div className="flex items-baseline justify-between">
							<span className="font-mono text-2xl font-bold tabular-nums text-text-leader">$35,369</span>
							<span className="text-sm font-semibold text-brand-blue">88%</span>
						</div>
						<Progress value={88} />
						<p className="text-xs leading-relaxed text-text-secondary">
							On pace to reach your goal by August. We will nudge you if anything changes.
						</p>
					</CardContent>
					<CardFooter className="border-t">
						<USBButton kind="solid" color="primary" size="small" className="w-full">
							<TrendingUp /> Add to savings
						</USBButton>
					</CardFooter>
				</Card>

				{/* Transaction table */}
				<Card className="rounded-lg lg:col-span-2">
					<CardHeader className="border-b">
						<CardTitle className="text-lg font-bold text-text-leader">Recent transactions</CardTitle>
						<CardDescription className="text-text-secondary">Everyday Checking · last 4 entries</CardDescription>
						<CardAction>
							<button className="text-text-sub transition-colors hover:text-text-primary">
								<MoreHorizontal className="size-5" />
							</button>
						</CardAction>
					</CardHeader>
					<CardContent>
						<Table>
							<TableHeader>
								<TableRow className="border-border hover:bg-transparent">
									<TableHead className="text-xs font-semibold uppercase tracking-wide text-text-sub">Merchant</TableHead>
									<TableHead className="text-xs font-semibold uppercase tracking-wide text-text-sub">Date</TableHead>
									<TableHead className="text-xs font-semibold uppercase tracking-wide text-text-sub">Category</TableHead>
									<TableHead className="text-right text-xs font-semibold uppercase tracking-wide text-text-sub">
										Amount
									</TableHead>
									<TableHead className="text-right text-xs font-semibold uppercase tracking-wide text-text-sub">
										Status
									</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{transactions.map((t) => (
									<TableRow key={t.id} className="border-border">
										<TableCell className="font-medium text-text-primary">{t.merchant}</TableCell>
										<TableCell className="text-text-secondary">{t.date}</TableCell>
										<TableCell className="text-text-secondary">{t.category}</TableCell>
										<TableCell
											className={`text-right font-mono tabular-nums ${
												t.amount.startsWith('+') ? 'text-brand-blue' : 'text-text-primary'
											}`}
										>
											{t.amount}
										</TableCell>
										<TableCell className="text-right">
											<Badge
												variant="outline"
												className={t.status === 'Posted' ? 'text-text-secondary' : 'border-brand-red/30 text-brand-red'}
											>
												{t.status}
											</Badge>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</CardContent>
				</Card>
			</div>

			{/* Data grid with selection */}
			<Specimen label="Data grid · selectable" className="mt-6" contentClassName="p-0">
				<Table>
					<TableHeader>
						<TableRow className="border-border hover:bg-transparent">
							<TableHead className="w-12 pl-6" />
							<TableHead className="text-xs font-semibold uppercase tracking-wide text-text-sub">Account</TableHead>
							<TableHead className="text-xs font-semibold uppercase tracking-wide text-text-sub">Number</TableHead>
							<TableHead className="text-xs font-semibold uppercase tracking-wide text-text-sub">Tier</TableHead>
							<TableHead className="w-48 text-xs font-semibold uppercase tracking-wide text-text-sub">
								Utilization
							</TableHead>
							<TableHead className="pr-6 text-right text-xs font-semibold uppercase tracking-wide text-text-sub">
								Balance
							</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{grid.map((row) => {
							const isSel = selected.includes(row.acct)
							return (
								<TableRow
									key={row.acct}
									data-state={isSel ? 'selected' : undefined}
									className="border-border data-[state=selected]:bg-brand-blue/5"
								>
									<TableCell className="pl-6">
										<Checkbox checked={isSel} onCheckedChange={() => toggle(row.acct)} aria-label={`Select ${row.acct}`} />
									</TableCell>
									<TableCell className="font-semibold text-text-leader">{row.acct}</TableCell>
									<TableCell className="font-mono text-text-secondary">{row.num}</TableCell>
									<TableCell>
										<Badge variant="secondary">{row.tier}</Badge>
									</TableCell>
									<TableCell>
										<div className="flex items-center gap-2">
											<Progress value={row.util} className="h-1.5 flex-1" />
											<span className="font-mono text-xs tabular-nums text-text-secondary">{row.util}%</span>
										</div>
									</TableCell>
									<TableCell className="pr-6 text-right font-mono font-semibold tabular-nums text-text-leader">
										{row.balance}
									</TableCell>
								</TableRow>
							)
						})}
					</TableBody>
				</Table>
				<div className="flex items-center justify-between border-t border-border bg-secondary px-6 py-3">
					<span className="text-xs text-text-secondary">
						{selected.length} of {grid.length} selected
					</span>
					<USBButton kind="ghost" color="primary" size="small">
						Export selection
					</USBButton>
				</div>
			</Specimen>
		</SectionBlock>
	)
}
