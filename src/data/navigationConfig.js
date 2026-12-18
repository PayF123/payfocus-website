export const NAVIGATION_ITEMS = [
  {
    id: 'home',
    label: 'Home',
    path: '/',
    inTopNav: true,
  },
  {
    id: 'products',
    label: 'Products',
    path: '/products/orchestration',
    inTopNav: true,
    isDropdown: true,
    children: [
      {
        id: 'orchestration',
        label: 'Payment Orchestration',
        path: '/products/orchestration',
        tagline: 'Multi-gateway smart routing, auto-fallback & unified reconciliation',
        badge: 'CORE',
      },
      {
        id: 'payouts',
        label: 'Payouts Platform',
        path: '/products/payouts',
        tagline: '24x7 IMPS, NEFT, RTGS & UPI instant and bulk disbursements',
        badge: '24x7',
      },
    ],
  },
  {
    id: 'developers',
    label: 'Developers',
    path: '/developers',
    inTopNav: true,
    isDropdown: true,
    children: [
      {
        id: 'collections',
        label: 'Collections (Pay-in APIs)',
        path: '/developers#collections',
        tagline: 'Upcoming pay-in APIs, payment links & reconciliation specs',
        badge: 'PAY-IN',
      },
      {
        id: 'payouts',
        label: 'Payouts (Payout APIs)',
        path: '/developers#payouts',
        tagline: 'Upcoming payout APIs, beneficiary verification & rail specs',
        badge: 'PAYOUT',
      },
    ],
  },
  {
    id: 'white-papers',
    label: 'White Papers',
    path: '/white-papers',
    inTopNav: true,
  },
  {
    id: 'about',
    label: 'About Us',
    path: '/about',
    inTopNav: true,
  },
  {
    id: 'contact',
    label: 'Contact',
    path: '/contact',
    inTopNav: true,
  },
];

export const LOGIN_NAV_ITEM = {
  id: 'login',
  label: 'Login',
  path: '/login',
};

export const BANKING_PARTNERS = [
  { name: 'HDFC Bank', short: 'HDFC', accent: '#1D4ED8' },
  { name: 'ICICI Bank', short: 'ICICI', accent: '#C2410C' },
  { name: 'IndusInd Bank', short: 'INDUSIND', accent: '#9F1239' },
  { name: 'Kotak Bank', short: 'KOTAK', accent: '#DC2626' },
  { name: 'Karur Vysya Bank', short: 'KVB', accent: '#047857' },
  { name: 'Suryoday Bank', short: 'SURYODAY', accent: '#D97706' },
  { name: 'Yes Bank', short: 'YES', accent: '#1E40AF' },
];

export function isRouteActive(item, pathname) {
  if (item.path === '/') {
    return pathname === '/';
  }
  if (item.id === 'products') {
    return pathname.startsWith('/products');
  }
  if (item.id === 'developers') {
    return pathname.startsWith('/developers');
  }
  return pathname === item.path || pathname.startsWith(`${item.path}/`);
}

const DEVELOPER_ANCHOR_LABELS = {
  collections: 'Collections',
  payouts: 'Payouts',
};

const ORCHESTRATION_ANCHOR_LABELS = {
  'architecture-flow': 'Architecture Flow',
  'setup-steps': '3-Step Setup',
  'core-capabilities': 'Core Capabilities',
  'live-router-preview': 'Live Router Preview',
};

const PAYOUTS_ANCHOR_LABELS = {
  'batch-overview': 'Live Batch Overview',
  'disbursement-modes': '3 Ways to Disburse',
  'payout-capabilities': 'Key Capabilities',
  'rails-matrix': 'Rails & SLA Matrix',
};

export const PAGE_SECTIONS = {
  '/products/orchestration': [
    { id: 'architecture-flow', label: 'Architecture Flow' },
    { id: 'setup-steps', label: '3-Step Setup' },
    { id: 'core-capabilities', label: 'Core Capabilities' },
    { id: 'live-router-preview', label: 'Live Router Preview' },
  ],
  '/products/payouts': [
    { id: 'batch-overview', label: 'Live Batch Overview' },
    { id: 'disbursement-modes', label: '3 Ways to Disburse' },
    { id: 'payout-capabilities', label: 'Key Capabilities' },
    { id: 'rails-matrix', label: 'Rails & SLA Matrix' },
  ],
  '/developers': [
    { id: 'collections', label: 'Collections' },
    { id: 'payouts', label: 'Payouts' },
  ],
};

export function getBreadcrumbs(pathname, hash, activeSectionId = '') {
  const cleanHash = activeSectionId || (hash ? hash.replace('#', '') : '');

  if (pathname === '/') {
    return [{ label: 'Home', path: '/' }];
  }

  if (pathname === '/products/orchestration') {
    const crumbs = [
      { label: 'Home', path: '/' },
      { label: 'Products', path: '/products/orchestration' },
      { label: 'Payment Orchestration', path: '/products/orchestration' },
    ];
    const secId = cleanHash && ORCHESTRATION_ANCHOR_LABELS[cleanHash] ? cleanHash : 'architecture-flow';
    crumbs.push({
      label: ORCHESTRATION_ANCHOR_LABELS[secId],
      path: `/products/orchestration#${secId}`,
      isSection: true,
      sectionId: secId,
    });
    return crumbs;
  }

  if (pathname === '/products/payouts') {
    const crumbs = [
      { label: 'Home', path: '/' },
      { label: 'Products', path: '/products/orchestration' },
      { label: 'Payouts Platform', path: '/products/payouts' },
    ];
    const secId = cleanHash && PAYOUTS_ANCHOR_LABELS[cleanHash] ? cleanHash : 'batch-overview';
    crumbs.push({
      label: PAYOUTS_ANCHOR_LABELS[secId],
      path: `/products/payouts#${secId}`,
      isSection: true,
      sectionId: secId,
    });
    return crumbs;
  }

  if (pathname === '/developers') {
    const secId = cleanHash && DEVELOPER_ANCHOR_LABELS[cleanHash] ? cleanHash : 'collections';
    return [
      { label: 'Home', path: '/' },
      { label: 'Developers', path: '/developers' },
      {
        label: DEVELOPER_ANCHOR_LABELS[secId],
        path: `/developers#${secId}`,
        isSection: true,
        sectionId: secId,
      },
    ];
  }

  const map = {
    '/white-papers': [{ label: 'Home', path: '/' }, { label: 'White Papers', path: '/white-papers' }],
    '/about': [
      { label: 'Home', path: '/' },
      { label: 'About Us', path: '/about' },
      ...(cleanHash === 'compliance'
        ? [{ label: 'Security & Compliance', path: '/about#compliance' }]
        : []),
    ],
    '/contact': [{ label: 'Home', path: '/' }, { label: 'Contact', path: '/contact' }],
    '/login': [{ label: 'Home', path: '/' }, { label: 'Login', path: '/login' }],
  };

  return map[pathname] || [{ label: 'Home', path: '/' }];
}
