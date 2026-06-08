```tsx
const commonAttributes = elements.registerAttributes({
	color: {
		name: 'color',
		type: String,
		default: 'neutral',
		isSingular: true,
		values: ['neutral', 'primary', 'secondary', 'danger'],
		classNameMap: {
			neutral: 'isNeutral',
			primary: 'isPrimary',
			secondary: 'isSecondary',
			danger: 'isDanger'
		}
	},
	size: {
		name: 'size',
		type: String,
		default: 'medium',
		isSingular: true,
		values: ['small', 'medium', 'large'],
		classNameMap: {
			small: 'isSmall',
			medium: 'isMedium',
			large: 'isLarge'
		}
	},
	kind: {
		name: 'kind',
		type: String,
		default: 'solid',
		isSingular: true,
		values: ['solid', 'outlined', 'ghost'],
		classNameMap: {
			solid: 'isSolid',
			outlined: 'isOutlined',
			ghost: 'isGhost'
		}
	},
	isDisabled: {
		name: 'is-disabled',
		type: Boolean,
		default: false,
		classNameMap: {
			true: 'isDisabled',
			false: ''
		}
	},
	isHidden: {
		name: 'is-hidden',
		type: Boolean,
		default: false,
		classNameMap: {
			true: 'isHidden',
			false: ''
		}
	}
})

const buttonSchema = elements.schema({
	tag: 'ink-button',
	extends: HTMLButtonElement,
	attributes: {
		color: elements.common.attributes.color,
		size: elements.common.attributes.size,
		kind: elements.common.attributes.kind,
		isDisabled: elements.common.attributes.isDisabled,
		isHidden: elements.common.attributes.isHidden
	}
})

// `self` receives coerced, typed attribute values
// plus pre-computed `classNames` derived from each
// attribute's classNameMap. No mapping logic in render.

buttonSchema.renderer((self) => {
	return (
		<button disabled={self.isDisabled} hidden={self.isHidden} className={self.classNames}>
			<slot />
		</button>
	)
})
```
