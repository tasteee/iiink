'use client'

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { clsx } from 'clsx'
/**
 * U.S. Bank branded button.
 *
 * API:
 *   kind  = "solid" | "ghost" | "outlined"
 *   size  = "small" | "medium" | "large"
 *   color = "primary" | "secondary" | "neutral"
 *
 * primary   -> brand blue   (#00438F)
 * secondary -> brand red    (#D8273F)
 * neutral   -> grayscale ramp
 *
 * Flat by default. Only solid+primary/secondary receive the feathered
 * ascending CTA lift on hover via the `.cta-lift` utility.
 */
const usbButton = cva(
	'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-semibold tracking-tight outline-none transition-colors disabled:pointer-events-none disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background [&_svg]:pointer-events-none [&_svg]:shrink-0 shrink-0',
	{
		variants: {
			kind: {
				solid: '',
				outlined: 'bg-transparent border',
				ghost: 'bg-transparent'
			},
			size: {
				small: "h-8 px-3 text-[0.8125rem] [&_svg:not([class*='size-'])]:size-4",
				medium: "h-10 px-5 text-sm [&_svg:not([class*='size-'])]:size-4",
				large: "h-12 px-7 text-base [&_svg:not([class*='size-'])]:size-5"
			},
			color: {
				primary: '',
				secondary: '',
				neutral: ''
			}
		},
		compoundVariants: [
			// SOLID
			{
				kind: 'solid',
				color: 'primary',
				class: 'cta-lift bg-brand-blue text-white hover:bg-brand-blue-hover'
			},
			{
				kind: 'solid',
				color: 'secondary',
				class: 'cta-lift bg-brand-red text-white hover:bg-brand-red-hover'
			},
			{
				kind: 'solid',
				color: 'neutral',
				class: 'bg-neutral-h text-neutral-a hover:bg-neutral-g'
			},
			// OUTLINED
			{
				kind: 'outlined',
				color: 'primary',
				class: 'border-brand-blue text-brand-blue hover:bg-brand-blue/5'
			},
			{
				kind: 'outlined',
				color: 'secondary',
				class: 'border-brand-red text-brand-red hover:bg-brand-red/5'
			},
			{
				kind: 'outlined',
				color: 'neutral',
				class: 'border-neutral-d text-text-primary hover:bg-neutral-b hover:border-neutral-e'
			},
			// GHOST
			{
				kind: 'ghost',
				color: 'primary',
				class: 'text-brand-blue hover:bg-brand-blue/8'
			},
			{
				kind: 'ghost',
				color: 'secondary',
				class: 'text-brand-red hover:bg-brand-red/8'
			},
			{
				kind: 'ghost',
				color: 'neutral',
				class: 'text-text-primary hover:bg-neutral-b'
			}
		],
		defaultVariants: {
			kind: 'solid',
			size: 'medium',
			color: 'primary'
		}
	}
)

export interface USBButtonProps extends Omit<React.ComponentProps<'button'>, 'color'>, VariantProps<typeof usbButton> {
	asChild?: boolean
}

function USBButton({ className, kind, size, color, asChild = false, ...props }: USBButtonProps) {
	const Comp = asChild ? Slot : 'button'
	return <Comp data-slot="usb-button" className={clsx(usbButton({ kind, size, color }), className)} {...props} />
}

export { USBButton, usbButton }
