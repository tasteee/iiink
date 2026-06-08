export type NavChild = {
  label: string
  route: string
}

export type NavItem = {
  label: string
  route: string
  children: NavChild[]
}

export const navigation: NavItem[] = [
  {
    label: 'Overview',
    route: '/',
    children: [
      { label: 'Dashboard', route: '/dashboard' },
      { label: 'Portfolio Summary', route: '/portfolio-summary' },
      { label: 'Recent Activity', route: '/recent-activity' },
      { label: 'Exceptions', route: '/exceptions' },
    ],
  },
  {
    label: 'Loan Link',
    route: '/loan-link',
    children: [
      { label: 'Loan Search', route: '/loan-link/search' },
      { label: 'Facility Details', route: '/loan-link/facilities' },
      { label: 'Borrowers', route: '/loan-link/borrowers' },
      { label: 'Documents', route: '/loan-link/documents' },
    ],
  },
  {
    label: 'Trade Management',
    route: '/trade-management',
    children: [
      { label: 'Trade Blotter', route: '/trade-management/blotter' },
      { label: 'Pending Allocations', route: '/trade-management/allocations' },
      { label: 'Settlement Queue', route: '/trade-management/settlements' },
      { label: 'Trade Exceptions', route: '/trade-management/exceptions' },
    ],
  },
  {
    label: 'Portfolio Surveillance',
    route: '/portfolio-surveillance',
    children: [
      { label: 'Compliance Tests', route: '/portfolio-surveillance/compliance-tests' },
      { label: 'Concentration Limits', route: '/portfolio-surveillance/concentration-limits' },
      { label: 'Collateral Quality', route: '/portfolio-surveillance/collateral-quality' },
      { label: 'Watchlist', route: '/portfolio-surveillance/watchlist' },
    ],
  },
  {
    label: 'Deal Management',
    route: '/deal-management',
    children: [
      { label: 'Deal List', route: '/deal-management/deals' },
      { label: 'Tranches', route: '/deal-management/tranches' },
      { label: 'Payment Dates', route: '/deal-management/payment-dates' },
      { label: 'Waterfall Rules', route: '/deal-management/waterfall-rules' },
    ],
  },
  {
    label: 'Collateral',
    route: '/collateral',
    children: [
      { label: 'Collateral Pool', route: '/collateral/pool' },
      { label: 'Asset Eligibility', route: '/collateral/eligibility' },
      { label: 'Ratings', route: '/collateral/ratings' },
      { label: 'Price Marks', route: '/collateral/price-marks' },
    ],
  },
  {
    label: 'Reporting',
    route: '/reporting',
    children: [
      { label: 'Investor Reports', route: '/reporting/investor-reports' },
      { label: 'Trustee Reports', route: '/reporting/trustee-reports' },
      { label: 'Monthly Packages', route: '/reporting/monthly-packages' },
      { label: 'Data Extracts', route: '/reporting/data-extracts' },
    ],
  },
  {
    label: 'Administration',
    route: '/administration',
    children: [
      { label: 'User Access', route: '/administration/user-access' },
      { label: 'Role Assignments', route: '/administration/role-assignments' },
      { label: 'Audit Log', route: '/administration/audit-log' },
      { label: 'Reference Data', route: '/administration/reference-data' },
    ],
  },
]
