// Published figures and rules used on the site. Each was checked against the linked page on
// 19 Dec 2026. They describe Nigeria's electricity market and NERC's rules, not Tarivo's results.

export const URLS = {
  meters: 'https://thewhistler.ng/4-56-million-electricity-customers-still-without-meters-nerc/',
  complaints: 'https://www.legit.ng/business-economy/energy/1728304-nerc-releases-number-nigerians-complained-outrageous-electricity-billing/',
  bandA: 'https://nairametrics.com/2024/05/06/naira-appreciation-nerc-approves-8-1-electricity-tariff-cut-for-band-a-customers-for-all-discos/',
  comp: 'https://businessday.ng/energy/article/nerc-orders-refunds-for-premium-electricity-customers-hit-by-grid-failures/',
  bands: 'https://nerc.gov.ng/faq/electricity-tariffs',
  caps: 'https://nerc.gov.ng/faq/capping/',
  downgrade: 'https://nairametrics.com/2024/11/22/nerc-to-discos-supply-20hrs-electricity-to-band-a-customers-or-downgrade-them/'
};

export const STATS = [
  { figure: '4.56m', text: 'active electricity customers were still without meters in October 2026, when the metering rate was 64.69%. Unmetered customers get estimated bills.', source: 'The Whistler, Nov 2026, citing NERC', url: URLS.meters },
  { figure: '34.35%', text: 'of the 8,305 complaints made directly to NERC in 2025 were about billing, the largest category. 46.24% of those complaints were resolved.', source: 'Legit.ng, Sep 2026, citing NERC', url: URLS.complaints },
  { figure: '708,699', text: 'complaints were received by the distribution companies (DisCos) in 2025.', source: 'Legit.ng, Sep 2026, citing NERC', url: URLS.complaints },
  { figure: '₦206.80', text: 'per kWh was the Band A tariff after NERC\'s 8.1% cut in May 2024, down from ₦225 set the month before.', source: 'Nairametrics, May 2024', url: URLS.bandA }
];

export const RULES = [
  { title: 'Bands promise hours', text: 'Under NERC\'s service-based tariff, Band A promises at least 20 hours of supply a day, Band B 16, Band C 12, Band D 8 and Band E 4.', source: 'NERC FAQ', url: URLS.bands },
  { title: 'Band A must deliver 20 hours', text: 'NERC has told DisCos to give Band A customers 20 hours a day, or downgrade customers they cannot supply.', source: 'Nairametrics, Nov 2024', url: URLS.downgrade },
  { title: 'Estimated bills have a cap', text: 'NERC publishes energy caps for each distribution feeder, and directs DisCos to adjust estimated bills that go above them.', source: 'NERC FAQ', url: URLS.caps },
  { title: 'Compensation orders', text: 'Directive NERC/2026/002 ordered compensation for Band A customers on feeders that got under 18 hours a day in February and March 2026: 20% of the energy cap or average monthly bill.', source: 'BusinessDay, Jun 2026', url: URLS.comp }
];

export const LIMIT_NOTE = 'Tarivo checks bills and prepares disputes for your team. It is not NERC or a DisCo, is not connected to or endorsed by either, and cannot promise a refund or credit.';

export const SOURCE_NOTE = 'These figures describe Nigeria\'s electricity market and NERC\'s rules as reported between 2023 and 2026. Tariffs and orders change often; check the current NERC orders. None of them is a result achieved by Tarivo, which has no customers yet.';
