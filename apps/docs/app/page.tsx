import { AppFooter } from './showcase/app-footer'
import { ShowcaseHero } from './showcase/showcase-hero'
import { ColorSection } from './showcase/color-section'
import { TypographySection } from './showcase/typography-section'
import { ButtonsSection } from './showcase/buttons-section'
import { ThemingSection } from './showcase/theming-section'
import { ControlsSection } from './showcase/controls-section'
import { FeedbackSection } from './showcase/feedback-section'
import { DataSection } from './showcase/data-section'
import { MenusSection } from './showcase/menus-section'

export default function Page() {
	return (
		<>
			<ShowcaseHero />
			<div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-12 md:py-16">
				<ColorSection />
				<TypographySection />
				<ButtonsSection />
				<ControlsSection />
				<FeedbackSection />
				<DataSection />
				<MenusSection />
				<ThemingSection />
			</div>
			<AppFooter />
		</>
	)
}
