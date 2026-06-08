const columns = [
  {
    title: 'Personal',
    links: ['Checking', 'Savings', 'Credit cards', 'Home loans'],
  },
  {
    title: 'Business',
    links: ['Operating accounts', 'Payroll', 'Merchant services', 'Lending'],
  },
  {
    title: 'Support',
    links: ['Help center', 'Find a branch', 'Contact us', 'Accessibility'],
  },
]

export function AppFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-md bg-brand-blue">
                <span className="text-sm font-extrabold text-white">US</span>
              </div>
              <span className="text-base font-extrabold tracking-tight text-text-leader">
                U.S. Bank
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-text-secondary text-pretty">
              The people you have banked with all your life. Traditional values,
              modern convenience, and a quiet commitment to getting it right.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-text-sub">
                {col.title}
              </span>
              <ul className="flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-text-secondary transition-colors hover:text-brand-blue"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-text-sub">
            &copy; {new Date().getFullYear()} U.S. Bank. Member FDIC. Equal
            Housing Lender.
          </p>
          <div className="flex items-center gap-5">
            <a href="#" className="text-xs text-text-sub transition-colors hover:text-text-primary">
              Privacy
            </a>
            <a href="#" className="text-xs text-text-sub transition-colors hover:text-text-primary">
              Terms
            </a>
            <a href="#" className="text-xs text-text-sub transition-colors hover:text-text-primary">
              Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
