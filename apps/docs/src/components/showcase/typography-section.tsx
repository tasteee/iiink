import { SectionBlock, Specimen } from './section-block'

const scale = [
  { name: 'Display', cls: 'text-5xl font-extrabold tracking-tight text-text-leader', spec: '48 / 800 / -0.02em', sample: 'Banking, refined.' },
  { name: 'Heading 1', cls: 'text-4xl font-extrabold tracking-tight text-text-leader', spec: '36 / 800', sample: 'Accounts overview' },
  { name: 'Heading 2', cls: 'text-3xl font-bold tracking-tight text-text-leader', spec: '30 / 700', sample: 'Recent activity' },
  { name: 'Heading 3', cls: 'text-2xl font-bold tracking-tight text-text-leader', spec: '24 / 700', sample: 'Transfers & payments' },
  { name: 'Heading 4', cls: 'text-xl font-semibold text-text-primary', spec: '20 / 600', sample: 'Statement summary' },
  { name: 'Title', cls: 'text-lg font-semibold text-text-primary', spec: '18 / 600', sample: 'Available balance' },
  { name: 'Body Large', cls: 'text-base font-normal leading-relaxed text-text-primary', spec: '16 / 400', sample: 'A seamless, dependable banking experience built on clarity and trust.' },
  { name: 'Body', cls: 'text-sm font-normal leading-relaxed text-text-primary', spec: '14 / 400', sample: 'We are the people you have banked with all your life.' },
  { name: 'Caption', cls: 'text-xs font-medium text-text-secondary', spec: '12 / 500', sample: 'Updated 2 minutes ago' },
  { name: 'Overline', cls: 'text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-text-sub', spec: '11 / 600 / caps', sample: 'FDIC Insured' },
]

const weights = [
  { label: 'Regular', w: 'font-normal', n: '400' },
  { label: 'Medium', w: 'font-medium', n: '500' },
  { label: 'Semibold', w: 'font-semibold', n: '600' },
  { label: 'Bold', w: 'font-bold', n: '700' },
  { label: 'Extrabold', w: 'font-extrabold', n: '800' },
]

export function TypographySection() {
  return (
    <SectionBlock
      id="typography"
      index="02"
      title="Typography"
      description="A geometric grotesque set on a deliberate scale. Bolder, darker, larger type asserts ownership—everything beneath and to its right belongs to its context. Lighter, smaller type carries supporting information."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <Specimen label="Type scale" className="lg:col-span-2">
          <div className="flex flex-col divide-y divide-border">
            {scale.map((s) => (
              <div
                key={s.name}
                className="grid grid-cols-[7rem_1fr] items-baseline gap-4 py-4 first:pt-0 last:pb-0"
              >
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-text-primary">
                    {s.name}
                  </span>
                  <span className="font-mono text-[0.625rem] tabular-nums text-text-sub">
                    {s.spec}
                  </span>
                </div>
                <p className={`${s.cls} text-pretty`}>{s.sample}</p>
              </div>
            ))}
          </div>
        </Specimen>

        <div className="flex flex-col gap-6">
          <Specimen label="Weights">
            <div className="flex flex-col divide-y divide-border">
              {weights.map((w) => (
                <div
                  key={w.n}
                  className="flex items-baseline justify-between py-3 first:pt-0 last:pb-0"
                >
                  <span className={`text-xl text-text-leader ${w.w}`}>Aa</span>
                  <div className="flex flex-col items-end">
                    <span className="text-xs font-medium text-text-primary">
                      {w.label}
                    </span>
                    <span className="font-mono text-[0.625rem] text-text-sub">
                      {w.n}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Specimen>

          <Specimen label="Numerics">
            <p className="font-mono text-3xl font-bold tabular-nums tracking-tight text-text-leader">
              $48,209.17
            </p>
            <p className="mt-1 text-xs text-text-secondary">
              Tabular figures keep ledgers and balances in perfect vertical
              alignment.
            </p>
            <div className="mt-3 flex flex-col gap-1 font-mono text-sm tabular-nums text-text-primary">
              <div className="flex justify-between">
                <span>Checking</span>
                <span>$12,840.00</span>
              </div>
              <div className="flex justify-between">
                <span>Savings</span>
                <span>$35,369.17</span>
              </div>
            </div>
          </Specimen>
        </div>
      </div>

      <Specimen label="Hierarchy in context" className="mt-6">
        <div className="max-w-2xl">
          <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-text-sub">
            Wealth Management
          </span>
          <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-text-leader">
            Your portfolio is performing as planned
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
            We are aware that markets move, and we are committed to steady,
            transparent guidance. This summary reflects positions as of market
            close.
          </p>
          <p className="mt-3 text-xs text-text-sub">
            Past performance does not guarantee future results.
          </p>
        </div>
      </Specimen>
    </SectionBlock>
  )
}
