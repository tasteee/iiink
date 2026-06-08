import { ArrowRight } from 'lucide-react'
import { USBButton } from '@iiink/trust/components/usb-button'
import { SectionBlock, Specimen } from './section-block'

const kinds = ['solid', 'outlined', 'ghost'] as const
const colors = ['primary', 'secondary', 'neutral'] as const
const sizes = ['small', 'medium', 'large'] as const

const colorLabel: Record<(typeof colors)[number], string> = {
	primary: 'Primary · Blue',
	secondary: 'Secondary · Red',
	neutral: 'Neutral · Gray'
}

export function ButtonsSection() {
	return (
		<SectionBlock
			id="buttons"
			index="03"
			title="Buttons"
			description='Every action expressed across kind="solid | outlined | ghost", color="primary | secondary | neutral", and size="small | medium | large". Solid brand buttons earn a single, feathered ascending lift on hover—the only shadow in the system beyond text legibility.'
		>
			<div className="grid gap-6 lg:grid-cols-3">
				{kinds.map((kind) => (
					<Specimen key={kind} label={`kind="${kind}"`}>
						<div className="flex flex-col gap-6">
							{colors.map((color) => (
								<div key={color} className="flex flex-col gap-3">
									<span className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-text-sub">
										{colorLabel[color]}
									</span>
									<div className="flex flex-wrap items-center gap-3">
										{sizes.map((size) => (
											<USBButton key={size} kind={kind} color={color} size={size}>
												{size === 'small' ? 'Action' : size === 'medium' ? 'Continue' : 'Open account'}
											</USBButton>
										))}
									</div>
								</div>
							))}
						</div>
					</Specimen>
				))}
			</div>

			<div className="mt-6 grid gap-6 lg:grid-cols-2">
				<Specimen label="With icons">
					<div className="flex flex-wrap items-center gap-3">
						<USBButton kind="solid" color="primary" size="large">
							Transfer funds
							<ArrowRight />
						</USBButton>
						<USBButton kind="outlined" color="neutral" size="medium">
							View statement
							<ArrowRight />
						</USBButton>
						<USBButton kind="ghost" color="secondary" size="medium">
							Cancel
						</USBButton>
					</div>
				</Specimen>

				<Specimen label="Disabled state">
					<div className="flex flex-wrap items-center gap-3">
						<USBButton kind="solid" color="primary" disabled>
							Unavailable
						</USBButton>
						<USBButton kind="outlined" color="neutral" disabled>
							Unavailable
						</USBButton>
						<USBButton kind="ghost" color="primary" disabled>
							Unavailable
						</USBButton>
					</div>
				</Specimen>
			</div>
		</SectionBlock>
	)
}
