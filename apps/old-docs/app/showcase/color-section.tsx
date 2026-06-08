import { SectionBlock, Specimen } from './section-block'

const neutrals = [
  { name: 'neutral-a', hex: '#FFFFFF', cls: 'bg-neutral-a', ring: true },
  { name: 'neutral-b', hex: '#EEEEEE', cls: 'bg-neutral-b' },
  { name: 'neutral-c', hex: '#E0E0E0', cls: 'bg-neutral-c' },
  { name: 'neutral-d', hex: '#CCCCCC', cls: 'bg-neutral-d' },
  { name: 'neutral-e', hex: '#999999', cls: 'bg-neutral-e' },
  { name: 'neutral-f', hex: '#666666', cls: 'bg-neutral-f', light: true },
  { name: 'neutral-g', hex: '#333333', cls: 'bg-neutral-g', light: true },
  { name: 'neutral-h', hex: '#1A1A1A', cls: 'bg-neutral-h', light: true },
]

const brand = [
  { name: 'Brand Blue', role: 'primary', hex: '#00438F', cls: 'bg-brand-blue' },
  { name: 'Brand Red', role: 'secondary', hex: '#D8273F', cls: 'bg-brand-red' },
]

const textRoles = [
  { name: 'leader', token: 'neutral-h', cls: 'text-text-leader', weight: 'font-extrabold' },
  { name: 'primary', token: 'neutral-g', cls: 'text-text-primary', weight: 'font-semibold' },
  { name: 'secondary', token: 'neutral-f', cls: 'text-text-secondary', weight: 'font-medium' },
  { name: 'sub', token: 'neutral-e', cls: 'text-text-sub', weight: 'font-normal' },
]

export function ColorSection() {
  return (
    <SectionBlock
      id="color"
      index="01"
      title="Color"
      description="Neutrals carry the system. Brand colors appear only as accents, highlights, and calls to action. Surfaces and borders—never barely-different fills—communicate relationship and hierarchy."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <Specimen label="Grayscale ramp" className="lg:col-span-2">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {neutrals.map((n) => (
              <div key={n.name} className="flex flex-col gap-2">
                <div
                  className={`h-16 rounded-md ${n.cls} ${
                    n.ring ? 'border border-border' : ''
                  }`}
                />
                <div className="flex flex-col">
                  <span className="font-mono text-xs font-semibold text-text-primary">
                    {n.name}
                  </span>
                  <span className="font-mono text-[0.6875rem] tabular-nums text-text-sub">
                    {n.hex}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Specimen>

        <Specimen label="Brand accents">
          <div className="flex flex-col gap-3">
            {brand.map((b) => (
              <div
                key={b.name}
                className={`flex items-end justify-between rounded-md ${b.cls} p-4`}
              >
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-white">{b.name}</span>
                  <span className="font-mono text-[0.6875rem] uppercase tracking-wide text-white/80">
                    {b.role}
                  </span>
                </div>
                <span className="font-mono text-xs tabular-nums text-white/90">
                  {b.hex}
                </span>
              </div>
            ))}
            <p className="mt-1 text-xs leading-relaxed text-text-secondary">
              Reserved for the single most important action in any given
              context. Scarcity is the point.
            </p>
          </div>
        </Specimen>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Specimen label="Text roles">
          <div className="flex flex-col divide-y divide-border">
            {textRoles.map((t) => (
              <div
                key={t.name}
                className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
              >
                <span className={`text-lg ${t.cls} ${t.weight}`}>
                  {t.name.charAt(0).toUpperCase() + t.name.slice(1)} text
                </span>
                <span className="font-mono text-xs text-text-sub">
                  {t.token}
                </span>
              </div>
            ))}
          </div>
        </Specimen>

        <Specimen label="Surfaces & relationship">
          <div className="rounded-md border border-border bg-background p-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-text-sub">
              Page background
            </p>
            <div className="rounded-md border border-border bg-card p-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-text-sub">
                Card surface
              </p>
              <div className="rounded-md border border-border bg-secondary p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-text-sub">
                  Inset surface
                </p>
                <p className="mt-2 text-sm text-text-primary">
                  Nesting reads through borders and distinct fills—accessible,
                  never ambiguous.
                </p>
              </div>
            </div>
          </div>
        </Specimen>
      </div>
    </SectionBlock>
  )
}
