import { type DashboardTeamName } from '@/stores/dashboard-store'

export type DashboardMetric = {
  title: string
  value: string
  change: string
}

export type OverviewPoint = {
  name: string
  total: number
}

export type TrafficPoint = {
  name: string
  clicks: number
  uniques: number
}

export type RankedItem = {
  name: string
  value: number
}

export type RecentSale = {
  name: string
  email: string
  amount: string
  avatarSrc: string
  initials: string
}

export type DashboardPreset = {
  heading: string
  description: string
  overviewMetrics: DashboardMetric[]
  overviewData: OverviewPoint[]
  salesSummary: string
  recentSales: RecentSale[]
  analyticsMetrics: DashboardMetric[]
  trafficDescription: string
  trafficData: TrafficPoint[]
  referrers: RankedItem[]
  devices: RankedItem[]
}

const avatarSet = [
  '/avatars/01.png',
  '/avatars/02.png',
  '/avatars/03.png',
  '/avatars/04.png',
  '/avatars/05.png',
] as const

const dashboardPresets: Record<DashboardTeamName, DashboardPreset> = {
  'Axe Admin': {
    heading: 'Dashboard',
    description: 'Sample operating metrics for the base Axe admin workspace.',
    overviewMetrics: [
      { title: 'Total Revenue', value: '$45,231.89', change: '+20.1% from last month' },
      { title: 'Subscriptions', value: '+2,350', change: '+180.1% from last month' },
      { title: 'Sales', value: '+12,234', change: '+19% from last month' },
      { title: 'Active Now', value: '+573', change: '+201 since last hour' },
    ],
    overviewData: [
      { name: 'Jan', total: 2400 },
      { name: 'Feb', total: 1398 },
      { name: 'Mar', total: 9800 },
      { name: 'Apr', total: 3908 },
      { name: 'May', total: 4800 },
      { name: 'Jun', total: 3800 },
      { name: 'Jul', total: 4300 },
      { name: 'Aug', total: 5200 },
      { name: 'Sep', total: 4100 },
      { name: 'Oct', total: 4600 },
      { name: 'Nov', total: 5400 },
      { name: 'Dec', total: 6200 },
    ],
    salesSummary: 'You made 265 sales this month.',
    recentSales: [
      { name: 'Olivia Martin', email: 'olivia.martin@axeadmin.example', amount: '+$1,999.00', avatarSrc: avatarSet[0], initials: 'OM' },
      { name: 'Jackson Lee', email: 'jackson.lee@axeadmin.example', amount: '+$39.00', avatarSrc: avatarSet[1], initials: 'JL' },
      { name: 'Isabella Nguyen', email: 'isabella.nguyen@axeadmin.example', amount: '+$299.00', avatarSrc: avatarSet[2], initials: 'IN' },
      { name: 'William Kim', email: 'will@axeadmin.example', amount: '+$99.00', avatarSrc: avatarSet[3], initials: 'WK' },
      { name: 'Sofia Davis', email: 'sofia.davis@axeadmin.example', amount: '+$39.00', avatarSrc: avatarSet[4], initials: 'SD' },
    ],
    analyticsMetrics: [
      { title: 'Total Clicks', value: '1,248', change: '+12.4% vs last week' },
      { title: 'Unique Visitors', value: '832', change: '+5.8% vs last week' },
      { title: 'Bounce Rate', value: '42%', change: '-3.2% vs last week' },
      { title: 'Avg. Session', value: '3m 24s', change: '+18s vs last week' },
    ],
    trafficDescription: 'Weekly clicks and unique visitors',
    trafficData: [
      { name: 'Mon', clicks: 540, uniques: 320 },
      { name: 'Tue', clicks: 610, uniques: 360 },
      { name: 'Wed', clicks: 575, uniques: 348 },
      { name: 'Thu', clicks: 690, uniques: 410 },
      { name: 'Fri', clicks: 720, uniques: 438 },
      { name: 'Sat', clicks: 480, uniques: 290 },
      { name: 'Sun', clicks: 530, uniques: 315 },
    ],
    referrers: [
      { name: 'Direct', value: 512 },
      { name: 'Product Hunt', value: 238 },
      { name: 'Twitter', value: 174 },
      { name: 'Blog', value: 104 },
    ],
    devices: [
      { name: 'Desktop', value: 74 },
      { name: 'Mobile', value: 22 },
      { name: 'Tablet', value: 4 },
    ],
  },
  'Axe Inc': {
    heading: 'Axe Inc Dashboard',
    description: 'Enterprise pipeline, renewals, and support demand for the Axe Inc operating group.',
    overviewMetrics: [
      { title: 'Annual Run Rate', value: '$8.4M', change: '+8.6% from last quarter' },
      { title: 'Open Accounts', value: '418', change: '+26 net new this month' },
      { title: 'Renewals Closed', value: '128', change: '+14 vs last month' },
      { title: 'Support Queue', value: '37', change: '-9 since yesterday' },
    ],
    overviewData: [
      { name: 'Jan', total: 3200 },
      { name: 'Feb', total: 3600 },
      { name: 'Mar', total: 3950 },
      { name: 'Apr', total: 4300 },
      { name: 'May', total: 4680 },
      { name: 'Jun', total: 4920 },
      { name: 'Jul', total: 5300 },
      { name: 'Aug', total: 5560 },
      { name: 'Sep', total: 5900 },
      { name: 'Oct', total: 6180 },
      { name: 'Nov', total: 6420 },
      { name: 'Dec', total: 6840 },
    ],
    salesSummary: 'Axe Inc closed 128 renewals and 34 expansions this month.',
    recentSales: [
      { name: 'Mara Patel', email: 'mara.patel@axeinc.example', amount: '+$48,000.00', avatarSrc: avatarSet[0], initials: 'MP' },
      { name: 'Jonas Reed', email: 'jonas.reed@axeinc.example', amount: '+$12,500.00', avatarSrc: avatarSet[1], initials: 'JR' },
      { name: 'Ari Kim', email: 'ari.kim@axeinc.example', amount: '+$8,400.00', avatarSrc: avatarSet[2], initials: 'AK' },
      { name: 'Leah Grant', email: 'leah.grant@axeinc.example', amount: '+$6,900.00', avatarSrc: avatarSet[3], initials: 'LG' },
      { name: 'Noah Silva', email: 'noah.silva@axeinc.example', amount: '+$4,280.00', avatarSrc: avatarSet[4], initials: 'NS' },
    ],
    analyticsMetrics: [
      { title: 'Qualified Leads', value: '2,184', change: '+9.2% vs last week' },
      { title: 'Live Opportunities', value: '356', change: '+18 added this week' },
      { title: 'Escalation Rate', value: '6.4%', change: '-0.8% vs last week' },
      { title: 'Avg. Resolution', value: '2h 18m', change: '-14m vs last week' },
    ],
    trafficDescription: 'Weekly lead flow and account activity',
    trafficData: [
      { name: 'Mon', clicks: 860, uniques: 520 },
      { name: 'Tue', clicks: 910, uniques: 560 },
      { name: 'Wed', clicks: 880, uniques: 548 },
      { name: 'Thu', clicks: 960, uniques: 604 },
      { name: 'Fri', clicks: 1020, uniques: 640 },
      { name: 'Sat', clicks: 700, uniques: 420 },
      { name: 'Sun', clicks: 760, uniques: 458 },
    ],
    referrers: [
      { name: 'Partner Network', value: 402 },
      { name: 'Direct', value: 344 },
      { name: 'Outbound', value: 261 },
      { name: 'Webinars', value: 189 },
    ],
    devices: [
      { name: 'Desktop', value: 68 },
      { name: 'Mobile', value: 24 },
      { name: 'Tablet', value: 8 },
    ],
  },
  'Axe Corp.': {
    heading: 'Axe Corp. Dashboard',
    description: 'Operating snapshots for the startup-focused Axe Corp. business unit.',
    overviewMetrics: [
      { title: 'Monthly Recurring Revenue', value: '$612,480', change: '+11.3% from last month' },
      { title: 'Trial Conversions', value: '842', change: '+73 this month' },
      { title: 'Launches Shipped', value: '19', change: '+4 from last month' },
      { title: 'Daily Active Users', value: '14,208', change: '+612 since yesterday' },
    ],
    overviewData: [
      { name: 'Jan', total: 1800 },
      { name: 'Feb', total: 2200 },
      { name: 'Mar', total: 2600 },
      { name: 'Apr', total: 3000 },
      { name: 'May', total: 3520 },
      { name: 'Jun', total: 3980 },
      { name: 'Jul', total: 4420 },
      { name: 'Aug', total: 4860 },
      { name: 'Sep', total: 5200 },
      { name: 'Oct', total: 5680 },
      { name: 'Nov', total: 6100 },
      { name: 'Dec', total: 6580 },
    ],
    salesSummary: 'Axe Corp. converted 842 trials and shipped 19 launches this month.',
    recentSales: [
      { name: 'Talia Brooks', email: 'talia.brooks@axecorp.example', amount: '+$9,600.00', avatarSrc: avatarSet[0], initials: 'TB' },
      { name: 'Owen Hart', email: 'owen.hart@axecorp.example', amount: '+$7,240.00', avatarSrc: avatarSet[1], initials: 'OH' },
      { name: 'Priya Shah', email: 'priya.shah@axecorp.example', amount: '+$5,880.00', avatarSrc: avatarSet[2], initials: 'PS' },
      { name: 'Evan Cole', email: 'evan.cole@axecorp.example', amount: '+$3,960.00', avatarSrc: avatarSet[3], initials: 'EC' },
      { name: 'Mina Park', email: 'mina.park@axecorp.example', amount: '+$2,410.00', avatarSrc: avatarSet[4], initials: 'MP' },
    ],
    analyticsMetrics: [
      { title: 'Product Sessions', value: '18,420', change: '+15.1% vs last week' },
      { title: 'Activated Workspaces', value: '1,126', change: '+94 vs last week' },
      { title: 'Drop-off Rate', value: '18%', change: '-2.1% vs last week' },
      { title: 'Avg. Session', value: '5m 02s', change: '+22s vs last week' },
    ],
    trafficDescription: 'Weekly usage and activation volume',
    trafficData: [
      { name: 'Mon', clicks: 1240, uniques: 760 },
      { name: 'Tue', clicks: 1310, uniques: 804 },
      { name: 'Wed', clicks: 1285, uniques: 790 },
      { name: 'Thu', clicks: 1390, uniques: 850 },
      { name: 'Fri', clicks: 1455, uniques: 902 },
      { name: 'Sat', clicks: 980, uniques: 608 },
      { name: 'Sun', clicks: 1040, uniques: 642 },
    ],
    referrers: [
      { name: 'In-App Invites', value: 468 },
      { name: 'Organic Search', value: 352 },
      { name: 'Community', value: 214 },
      { name: 'Launch Partners', value: 166 },
    ],
    devices: [
      { name: 'Desktop', value: 61 },
      { name: 'Mobile', value: 31 },
      { name: 'Tablet', value: 8 },
    ],
  },
}

export function getDashboardPreset(team: DashboardTeamName) {
  return dashboardPresets[team]
}