import type { CareerCluster, InstructionalArea, KPI, Article, DecaEvent } from '@/types';

// ─── CAREER CLUSTERS ─────────────────────────────────────────────────────────

export const clusters: CareerCluster[] = [
  {
    id: 'cluster-finance',
    name: 'Finance',
    emoji: '💰',
    description: 'Explore financial analysis, risk management, and the economic forces that drive business decisions.',
    instructionalAreaIds: ['ia-financial-analysis', 'ia-operations-finance', 'ia-economics-finance'],
    events: ['event-bfs', 'event-pfn', 'event-afm'],
  },
  {
    id: 'cluster-entrepreneurship',
    name: 'Entrepreneurship',
    emoji: '🚀',
    description: 'Learn to identify opportunities, build business plans, and innovate within organizations.',
    instructionalAreaIds: ['ia-info-mgmt-ent', 'ia-entrepreneurship'],
    events: ['event-pen', 'event-ent'],
  },
  {
    id: 'cluster-bmo',
    name: 'Business Management & Operations',
    emoji: '⚙️',
    description: 'Master customer relations, emotional intelligence, and the operational backbone of any business.',
    instructionalAreaIds: ['ia-customer-relations', 'ia-emotional-intelligence'],
    events: ['event-pbm', 'event-bmo'],
  },
  {
    id: 'cluster-marketing',
    name: 'Marketing',
    emoji: '📈',
    description: 'Develop expertise in promotion, communications, and the marketing mix that drives growth.',
    instructionalAreaIds: ['ia-promotion', 'ia-communications'],
    events: ['event-pmk', 'event-mcs', 'event-mds'],
  },
  {
    id: 'cluster-hospitality',
    name: 'Hospitality & Tourism',
    emoji: '🏨',
    description: 'Understand the economics, operations, and service excellence behind hospitality businesses.',
    instructionalAreaIds: ['ia-economics-hospitality'],
    events: ['event-pht', 'event-hlm', 'event-qsr'],
  },
  {
    id: 'cluster-sports',
    name: 'Sports & Entertainment Marketing',
    emoji: '🏆',
    description: 'Apply marketing principles to sports, entertainment, and event-based businesses.',
    instructionalAreaIds: ['ia-promotion-sports', 'ia-product-mgmt'],
    events: ['event-sem'],
  },
  {
    id: 'cluster-retail',
    name: 'Buying, Merchandising & Retail',
    emoji: '🛍️',
    description: 'Explore pricing strategies, channel management, and retail merchandising.',
    instructionalAreaIds: ['ia-pricing'],
    events: ['event-bmr', 'event-rms'],
  },
];

// ─── DECA EVENTS ─────────────────────────────────────────────────────────────

export const decaEvents: DecaEvent[] = [
  // Finance
  { id: 'event-bfs', name: 'Principles of Finance', clusterId: 'cluster-finance', abbreviation: 'PFN' },
  { id: 'event-pfn', name: 'Personal Financial Literacy', clusterId: 'cluster-finance', abbreviation: 'PFL' },
  { id: 'event-afm', name: 'Accounting Applications Series', clusterId: 'cluster-finance', abbreviation: 'ACT' },
  // Entrepreneurship
  { id: 'event-pen', name: 'Principles of Entrepreneurship', clusterId: 'cluster-entrepreneurship', abbreviation: 'PEN' },
  { id: 'event-ent', name: 'Entrepreneurship Series', clusterId: 'cluster-entrepreneurship', abbreviation: 'ENT' },
  // Business Management & Operations
  { id: 'event-pbm', name: 'Principles of Business Management & Admin', clusterId: 'cluster-bmo', abbreviation: 'PBM' },
  { id: 'event-bmo', name: 'Business Management & Admin Series', clusterId: 'cluster-bmo', abbreviation: 'BMO' },
  // Marketing
  { id: 'event-pmk', name: 'Principles of Marketing', clusterId: 'cluster-marketing', abbreviation: 'PMK' },
  { id: 'event-mcs', name: 'Marketing Communications Series', clusterId: 'cluster-marketing', abbreviation: 'MCS' },
  { id: 'event-mds', name: 'Marketing Management Series', clusterId: 'cluster-marketing', abbreviation: 'MDS' },
  // Hospitality
  { id: 'event-pht', name: 'Principles of Hospitality & Tourism', clusterId: 'cluster-hospitality', abbreviation: 'PHT' },
  { id: 'event-hlm', name: 'Hotel & Lodging Management Series', clusterId: 'cluster-hospitality', abbreviation: 'HLM' },
  { id: 'event-qsr', name: 'Quick Serve Restaurant Management Series', clusterId: 'cluster-hospitality', abbreviation: 'QSR' },
  // Sports & Entertainment
  { id: 'event-sem', name: 'Sports & Entertainment Marketing Series', clusterId: 'cluster-sports', abbreviation: 'SEM' },
  // Retail
  { id: 'event-bmr', name: 'Buying & Merchandising Operations Research', clusterId: 'cluster-retail', abbreviation: 'BMR' },
  { id: 'event-rms', name: 'Retail Merchandising Series', clusterId: 'cluster-retail', abbreviation: 'RMS' },
];

// ─── INSTRUCTIONAL AREAS ─────────────────────────────────────────────────────

export const instructionalAreas: InstructionalArea[] = [
  // Finance cluster
  {
    id: 'ia-financial-analysis',
    name: 'Financial Analysis',
    clusterId: 'cluster-finance',
    description: 'Evaluate businesses, projects, and budgets using financial statements and key ratios to assess performance and guide strategy.',
    kpiIds: [
      'kpi-fin-1', 'kpi-fin-2', 'kpi-fin-3', 'kpi-fin-4', 'kpi-fin-5',
      'kpi-fin-6', 'kpi-fin-7', 'kpi-fin-8', 'kpi-fin-9', 'kpi-fin-10',
    ],
  },
  {
    id: 'ia-operations-finance',
    name: 'Operations',
    clusterId: 'cluster-finance',
    description: 'Manage internal business functions to control costs, maintain data security, and operate ethically and efficiently.',
    kpiIds: [
      'kpi-ops-fin-1', 'kpi-ops-fin-2', 'kpi-ops-fin-3', 'kpi-ops-fin-4', 'kpi-ops-fin-5',
    ],
  },
  {
    id: 'ia-economics-finance',
    name: 'Economics',
    clusterId: 'cluster-finance',
    description: 'Apply macro and microeconomic principles — supply and demand, inflation, business cycles — to understand how external forces shape business decisions.',
    kpiIds: [
      'kpi-econ-fin-1', 'kpi-econ-fin-2', 'kpi-econ-fin-3', 'kpi-econ-fin-4', 'kpi-econ-fin-5',
    ],
  },
  // Entrepreneurship cluster
  {
    id: 'ia-info-mgmt-ent',
    name: 'Information Management',
    clusterId: 'cluster-entrepreneurship',
    description: 'Assess information needs, gather reliable data, and apply analysis to drive sound business decisions.',
    kpiIds: [
      'kpi-im-1', 'kpi-im-2', 'kpi-im-3', 'kpi-im-4', 'kpi-im-5',
      'kpi-im-6', 'kpi-im-7', 'kpi-im-8', 'kpi-im-9', 'kpi-im-10',
    ],
  },
  {
    id: 'ia-entrepreneurship',
    name: 'Entrepreneurship',
    clusterId: 'cluster-entrepreneurship',
    description: 'Discover, evaluate, and launch new business opportunities through innovation and strategic planning.',
    kpiIds: [
      'kpi-ent-1', 'kpi-ent-2', 'kpi-ent-3', 'kpi-ent-4', 'kpi-ent-5',
      'kpi-ent-6', 'kpi-ent-7', 'kpi-ent-8', 'kpi-ent-9', 'kpi-ent-10',
    ],
  },
  // BMO cluster
  {
    id: 'ia-customer-relations',
    name: 'Customer Relations',
    clusterId: 'cluster-bmo',
    description: 'Build lasting customer relationships through empathy, responsiveness, and a genuine service mindset.',
    kpiIds: [
      'kpi-cr-1', 'kpi-cr-2', 'kpi-cr-3', 'kpi-cr-4', 'kpi-cr-5',
      'kpi-cr-6', 'kpi-cr-7', 'kpi-cr-8', 'kpi-cr-9', 'kpi-cr-10',
    ],
  },
  {
    id: 'ia-emotional-intelligence',
    name: 'Emotional Intelligence',
    clusterId: 'cluster-bmo',
    description: 'Identify, understand, and manage emotions in yourself and others to lead more effectively.',
    kpiIds: [
      'kpi-ei-1', 'kpi-ei-2', 'kpi-ei-3', 'kpi-ei-4', 'kpi-ei-5',
      'kpi-ei-6', 'kpi-ei-7', 'kpi-ei-8', 'kpi-ei-9', 'kpi-ei-10',
    ],
  },
  // Marketing cluster
  {
    id: 'ia-promotion',
    name: 'Promotion',
    clusterId: 'cluster-marketing',
    description: 'Communicate value to target audiences through advertising, PR, digital marketing, and the full promotional mix.',
    kpiIds: [
      'kpi-promo-1', 'kpi-promo-2', 'kpi-promo-3', 'kpi-promo-4', 'kpi-promo-5',
      'kpi-promo-6', 'kpi-promo-7', 'kpi-promo-8', 'kpi-promo-9', 'kpi-promo-10',
    ],
  },
  {
    id: 'ia-communications',
    name: 'Communications',
    clusterId: 'cluster-marketing',
    description: 'Master verbal, written, and nonverbal communication to connect with customers and colleagues effectively.',
    kpiIds: [
      'kpi-comm-1', 'kpi-comm-2', 'kpi-comm-3', 'kpi-comm-4', 'kpi-comm-5',
    ],
  },
  // Hospitality cluster
  {
    id: 'ia-economics-hospitality',
    name: 'Economics',
    clusterId: 'cluster-hospitality',
    description: 'Use supply and demand, inflation, and business-cycle principles to make smarter pricing and operations decisions in hospitality.',
    kpiIds: [
      'kpi-econ-hosp-1', 'kpi-econ-hosp-2', 'kpi-econ-hosp-3', 'kpi-econ-hosp-4', 'kpi-econ-hosp-5',
    ],
  },
  // Sports & Entertainment cluster
  {
    id: 'ia-promotion-sports',
    name: 'Promotion',
    clusterId: 'cluster-sports',
    description: 'Apply promotional strategies — advertising, PR, digital media, and sponsorships — to sports and entertainment brands.',
    kpiIds: [
      'kpi-promo-1', 'kpi-promo-2', 'kpi-promo-3', 'kpi-promo-4', 'kpi-promo-5',
    ],
  },
  {
    id: 'ia-product-mgmt',
    name: 'Product/Service Management',
    clusterId: 'cluster-sports',
    description: 'Develop, position, and manage sports and entertainment products across their lifecycle.',
    kpiIds: [
      'kpi-psm-1', 'kpi-psm-2', 'kpi-psm-3', 'kpi-psm-4', 'kpi-psm-5',
    ],
  },
  // Retail cluster
  {
    id: 'ia-pricing',
    name: 'Pricing',
    clusterId: 'cluster-retail',
    description: 'Set prices that reflect value, cover costs, meet business goals, and comply with legal standards.',
    kpiIds: [
      'kpi-price-1', 'kpi-price-2', 'kpi-price-3', 'kpi-price-4', 'kpi-price-5',
      'kpi-price-6', 'kpi-price-7', 'kpi-price-8', 'kpi-price-9', 'kpi-price-10',
    ],
  },
];

// ─── KPIs ─────────────────────────────────────────────────────────────────────

export const kpis: KPI[] = [
  // Financial Analysis
  { id: 'kpi-fin-1', statement: 'Explain the nature of financial analysis', instructionalAreaId: 'ia-financial-analysis', clusterId: 'cluster-finance', historicalFrequency: 10, articleIds: ['article-1', 'article-2'], plainExplanation: 'Financial analysis is the process of evaluating a business\'s financial data to judge its performance and suitability for investment or strategic action. In a DECA roleplay, you\'ll need to explain what this process involves, why it matters, and how a business or analyst would conduct it. Think about what questions financial analysis answers: Is the company profitable? Is it liquid? Is it growing? Every financial decision traces back to this foundational evaluation process.' },
  { id: 'kpi-fin-2', statement: 'Interpret financial statements', instructionalAreaId: 'ia-financial-analysis', clusterId: 'cluster-finance', historicalFrequency: 9, articleIds: ['article-1'], plainExplanation: 'Financial statements — the income statement, balance sheet, and cash flow statement — are the three main reports that tell a company\'s financial story. In a roleplay, you\'re expected to explain what each report shows and what conclusions you can draw. The income statement shows revenue minus expenses (profit or loss). The balance sheet shows what the company owns vs. owes. The cash flow statement shows how money moves in and out. Being able to read and explain these is a core BFS skill.' },
  { id: 'kpi-fin-3', statement: 'Analyze a company\'s financial condition', instructionalAreaId: 'ia-financial-analysis', clusterId: 'cluster-finance', historicalFrequency: 8, articleIds: [], plainExplanation: 'Analyzing a company\'s financial condition means comparing key financial ratios — like the current ratio (liquidity), return on equity (profitability), and debt-to-equity (leverage) — against benchmarks or competitors. In a roleplay, you might be given a company scenario and asked to assess how healthy the business is financially. Ratios give you a quick snapshot: high liquidity means the company can cover short-term bills; high leverage means higher risk.' },
  { id: 'kpi-fin-4', statement: 'Explain the role of finance in business', instructionalAreaId: 'ia-financial-analysis', clusterId: 'cluster-finance', historicalFrequency: 7, articleIds: [], plainExplanation: 'Finance is the backbone of every business decision. It determines how resources are allocated, how risks are managed, and how value is created for stakeholders. In a roleplay, this KPI asks you to explain how the finance function connects to the bigger picture — from budgeting and investment to shareholder returns. Think of finance as the language businesses use to evaluate choices.' },
  { id: 'kpi-fin-5', statement: 'Describe sources of income for a business', instructionalAreaId: 'ia-financial-analysis', clusterId: 'cluster-finance', historicalFrequency: 6, articleIds: [], plainExplanation: 'Businesses earn money in multiple ways beyond just selling products. Revenue streams can include sales income, investment returns, licensing fees, service income, subscription revenue, and more. In a roleplay, knowing the different income sources for a given business type helps you propose diversification strategies or identify vulnerabilities (like over-reliance on one revenue stream).' },
  { id: 'kpi-fin-6', statement: 'Explain the nature of budgets', instructionalAreaId: 'ia-financial-analysis', clusterId: 'cluster-finance', historicalFrequency: 6, articleIds: [], plainExplanation: 'A budget is a formal plan for how a business expects to earn and spend money over a set period — usually monthly, quarterly, or annually. Budgets create accountability and provide a benchmark against which actual results can be compared. In a roleplay, you might be asked to explain why a company needs a budget, how it\'s built, or what to do when actual results deviate from the budget (variance analysis).' },
  { id: 'kpi-fin-7', statement: 'Interpret cash flow statements', instructionalAreaId: 'ia-financial-analysis', clusterId: 'cluster-finance', historicalFrequency: 5, articleIds: [], plainExplanation: 'Cash flow is the lifeblood of a business — a profitable company can still fail if it runs out of cash. The cash flow statement breaks down how cash moves through three activities: operations (day-to-day business), investing (buying/selling assets), and financing (loans, dividends). In a roleplay, interpreting this statement means explaining whether the company is generating enough operational cash to sustain itself.' },
  { id: 'kpi-fin-8', statement: 'Calculate financial ratios', instructionalAreaId: 'ia-financial-analysis', clusterId: 'cluster-finance', historicalFrequency: 5, articleIds: [], plainExplanation: 'Financial ratios translate raw numbers into meaningful insights. Key ratios include the current ratio (current assets ÷ current liabilities, testing liquidity), return on equity (net income ÷ shareholder equity, testing profitability), and debt-to-equity ratio (total debt ÷ equity, testing financial risk). In a roleplay, you may need to calculate a ratio from given data or interpret what a given ratio number means for the business.' },
  { id: 'kpi-fin-9', statement: 'Distinguish between fixed and variable costs', instructionalAreaId: 'ia-financial-analysis', clusterId: 'cluster-finance', historicalFrequency: 4, articleIds: [], plainExplanation: 'Fixed costs stay the same regardless of how much the company produces — think rent, salaries, insurance. Variable costs change directly with output — think materials, shipping, commissions. Understanding this distinction is critical for pricing decisions, break-even analysis, and cost control. In a roleplay, you might be asked to categorize costs or explain how a company could reduce its cost structure during a slow period.' },
  { id: 'kpi-fin-10', statement: 'Explain the concept of return on investment (ROI)', instructionalAreaId: 'ia-financial-analysis', clusterId: 'cluster-finance', historicalFrequency: 3, articleIds: [], plainExplanation: 'ROI measures the gain or loss from an investment relative to its cost: (Gain from Investment − Cost of Investment) ÷ Cost of Investment. A positive ROI means the investment paid off; a negative one means it lost money. In a DECA roleplay, ROI comes up when evaluating whether to launch a new product, run a marketing campaign, or upgrade equipment. It\'s the clearest way to quantify whether a decision was worth it.' },

  // Operations (Finance)
  { id: 'kpi-ops-fin-1', statement: 'Explain the nature of operations', instructionalAreaId: 'ia-operations-finance', clusterId: 'cluster-finance', historicalFrequency: 8, articleIds: [], plainExplanation: 'Operations refers to all the internal activities that keep a business running and creating value from its resources. This includes everything from managing inventory to processing orders to maintaining equipment. In a roleplay, explaining the nature of operations means describing how a business orchestrates its people, processes, and assets to deliver its product or service efficiently.' },
  { id: 'kpi-ops-fin-2', statement: 'Explain the nature of overhead/operating costs', instructionalAreaId: 'ia-operations-finance', clusterId: 'cluster-finance', historicalFrequency: 7, articleIds: [], plainExplanation: 'Overhead (or operating costs) are the expenses a business incurs just to stay open — separate from the cost of producing a specific product. These include rent, utilities, administrative salaries, and insurance. Understanding overhead is critical because it sets the floor for how much revenue a business needs to cover before it can turn a profit. In a roleplay, you might be asked to identify overhead costs or suggest ways to reduce them.' },
  { id: 'kpi-ops-fin-3', statement: 'Explain the employee\'s role in expense control', instructionalAreaId: 'ia-operations-finance', clusterId: 'cluster-finance', historicalFrequency: 6, articleIds: [], plainExplanation: 'Expense control isn\'t just a finance team job — every employee plays a role. Turning off lights, avoiding unnecessary printing, using materials efficiently, and making thoughtful purchasing decisions all add up. In a roleplay, this KPI asks you to explain how frontline and management employees can reduce waste and protect the company\'s bottom line.' },
  { id: 'kpi-ops-fin-4', statement: 'Maintain data security', instructionalAreaId: 'ia-operations-finance', clusterId: 'cluster-finance', historicalFrequency: 5, articleIds: [], plainExplanation: 'Protecting financial records and sensitive business information from unauthorized access is a critical operational responsibility. Data security includes password protection, encryption, access controls, and proper disposal of records. In a DECA roleplay, you might be asked to explain what data security means for a financial firm or how to respond to a data breach scenario.' },
  { id: 'kpi-ops-fin-5', statement: 'Discuss the role of ethics in operations', instructionalAreaId: 'ia-operations-finance', clusterId: 'cluster-finance', historicalFrequency: 4, articleIds: [], plainExplanation: 'Ethical operations means making decisions that are not only profitable but also fair, transparent, and honest — to employees, customers, investors, and the community. In a DECA roleplay, ethics comes up when a business faces pressure to cut corners or misrepresent financial data. Your job is to explain why doing the right thing matters even when it\'s costly.' },

  // Economics (Finance)
  { id: 'kpi-econ-fin-1', statement: 'Explain the principles of supply and demand', instructionalAreaId: 'ia-economics-finance', clusterId: 'cluster-finance', historicalFrequency: 9, articleIds: [], plainExplanation: 'Supply and demand is the foundational law of economics: when demand for a product rises and supply stays the same, prices go up; when supply rises and demand stays the same, prices fall. For DECA roleplays, understanding this helps you explain why prices change, how businesses adjust, and what happens during shortages or surpluses. Price is always moving toward the equilibrium where supply equals demand.' },
  { id: 'kpi-econ-fin-2', statement: 'Describe the functions of prices in markets', instructionalAreaId: 'ia-economics-finance', clusterId: 'cluster-finance', historicalFrequency: 7, articleIds: [], plainExplanation: 'Prices serve as signals in a market economy. A rising price signals that something is scarce and valuable, encouraging more suppliers to enter the market. A falling price signals excess supply, pushing suppliers to cut back. For businesses, price is both a signal to watch and a lever to pull. In a roleplay, explaining the role of prices means explaining how they allocate resources without anyone centrally directing the market.' },
  { id: 'kpi-econ-fin-3', statement: 'Describe the economic impact of inflation on business', instructionalAreaId: 'ia-economics-finance', clusterId: 'cluster-finance', historicalFrequency: 8, articleIds: ['article-2'], plainExplanation: 'Inflation means prices are rising across the economy, which affects businesses in two key ways: it raises input costs (raw materials, labor, rent) and it can reduce consumer purchasing power. Businesses must decide whether to absorb these costs (reducing profit margins) or pass them along to customers (risking lower sales volume). In a roleplay, you might be asked to advise a company on how to respond to an inflationary environment.' },
  { id: 'kpi-econ-fin-4', statement: 'Identify factors affecting a business\'s profit', instructionalAreaId: 'ia-economics-finance', clusterId: 'cluster-finance', historicalFrequency: 7, articleIds: [], plainExplanation: 'Profit is shaped by both internal and external factors. External factors include the overall economy, competition, consumer trends, and taxes. Internal factors include labor costs, overhead, pricing strategy, and operational efficiency. In a DECA roleplay, identifying these factors means analyzing what\'s hurting or helping a given company\'s profitability and recommending specific adjustments.' },
  { id: 'kpi-econ-fin-5', statement: 'Explain the concept of competition', instructionalAreaId: 'ia-economics-finance', clusterId: 'cluster-finance', historicalFrequency: 6, articleIds: [], plainExplanation: 'Competition exists when multiple businesses offer similar products or services to the same customers. Direct competitors sell the same thing; indirect competitors satisfy the same need differently. Competition pushes businesses to improve quality, lower prices, and innovate. In a roleplay, understanding competition means analyzing a market landscape and explaining how a business should position itself to win.' },

  // Information Management (Entrepreneurship)
  { id: 'kpi-im-1', statement: 'Assess information needs', instructionalAreaId: 'ia-info-mgmt-ent', clusterId: 'cluster-entrepreneurship', historicalFrequency: 10, articleIds: [], plainExplanation: 'Before gathering any data, a business must identify what information it actually needs to make a decision. Assessing information needs means asking: What problem am I trying to solve? What decision depends on this? What data would give me confidence? In a DECA roleplay, this KPI is about showing the judge you approach business problems systematically — defining the question before you hunt for the answer.' },
  { id: 'kpi-im-2', statement: 'Obtain needed information efficiently', instructionalAreaId: 'ia-info-mgmt-ent', clusterId: 'cluster-entrepreneurship', historicalFrequency: 9, articleIds: [], plainExplanation: 'Efficiency in information gathering means going directly to the most reliable sources and avoiding information overload. Primary sources (surveys, interviews, experiments) give firsthand data; secondary sources (industry reports, government statistics, academic research) give context. In a roleplay, showing efficiency means explaining your research strategy — not just saying "I\'d look it up," but specifying where and why that source is trustworthy.' },
  { id: 'kpi-im-3', statement: 'Conduct an environmental scan to obtain business information', instructionalAreaId: 'ia-info-mgmt-ent', clusterId: 'cluster-entrepreneurship', historicalFrequency: 8, articleIds: [], plainExplanation: 'An environmental scan is a structured look at the forces outside your business that can affect it — competitors, economic trends, technology shifts, regulatory changes, and consumer behavior. Think of it as taking the temperature of the business world around you. In a DECA roleplay, an environmental scan shows the judge you understand that good decisions require awareness of what\'s happening beyond the company\'s walls.' },
  { id: 'kpi-im-4', statement: 'Evaluate quality and source of information', instructionalAreaId: 'ia-info-mgmt-ent', clusterId: 'cluster-entrepreneurship', historicalFrequency: 7, articleIds: [], plainExplanation: 'Not all information is created equal. Evaluating a source means checking its accuracy (are the facts verifiable?), objectivity (is there a bias or conflict of interest?), currency (is it up to date?), and authority (is the author qualified?). In a roleplay, this KPI asks you to explain how you\'d vet information before basing a business decision on it — because bad data leads to bad strategy.' },
  { id: 'kpi-im-5', statement: 'Draw conclusions based on information analysis', instructionalAreaId: 'ia-info-mgmt-ent', clusterId: 'cluster-entrepreneurship', historicalFrequency: 9, articleIds: [], plainExplanation: 'Data is only valuable when it leads to action. Drawing conclusions means synthesizing what you\'ve gathered — spotting patterns, identifying trends, and making justified recommendations. In a roleplay, this KPI tests your analytical reasoning: can you take a set of facts and say "based on this data, the company should do X because Y"? Clear, confident conclusions impress DECA judges.' },
  { id: 'kpi-im-6', statement: 'Discuss the nature of information management', instructionalAreaId: 'ia-info-mgmt-ent', clusterId: 'cluster-entrepreneurship', historicalFrequency: 6, articleIds: [], plainExplanation: 'Information management is the systematic process of collecting, organizing, storing, maintaining, and using data to support business goals. Good information management means the right people have the right data at the right time. In a DECA roleplay, you might explain how a company should build a system to track customer behavior, inventory, or financial performance — and why that system is a competitive advantage.' },
  { id: 'kpi-im-7', statement: 'Monitor internal records for business information', instructionalAreaId: 'ia-info-mgmt-ent', clusterId: 'cluster-entrepreneurship', historicalFrequency: 5, articleIds: [], plainExplanation: 'Internal records — sales reports, inventory logs, employee performance data, financial statements — are a goldmine of business intelligence. Monitoring them regularly helps a company catch problems early, spot opportunities, and track progress toward goals. In a roleplay, this KPI asks you to explain how a company uses its own data to stay informed and make proactive adjustments.' },
  { id: 'kpi-im-8', statement: 'Apply information to accomplish a task', instructionalAreaId: 'ia-info-mgmt-ent', clusterId: 'cluster-entrepreneurship', historicalFrequency: 7, articleIds: [], plainExplanation: 'Information only has value when it\'s put to work. Applying information means taking what you\'ve gathered and evaluated and using it to complete a specific business task — writing a proposal, adjusting a budget, launching a product, or training staff. In a DECA roleplay, demonstrating this KPI means walking the judge through how you\'d actually use a piece of data to make something happen.' },
  { id: 'kpi-im-9', statement: 'Describe current business trends', instructionalAreaId: 'ia-info-mgmt-ent', clusterId: 'cluster-entrepreneurship', historicalFrequency: 8, articleIds: ['article-1', 'article-2'], plainExplanation: 'Business trends are the broad shifts in how companies operate and compete — things like the rise of AI tools, the shift to e-commerce, growing demand for sustainability, or the gig economy. In a DECA roleplay, describing current trends shows the judge that you\'re paying attention to the real business world. The best roleplays connect a specific trend to a specific business problem and explain why it matters.' },
  { id: 'kpi-im-10', statement: 'Explain the role of ethics in information management', instructionalAreaId: 'ia-info-mgmt-ent', clusterId: 'cluster-entrepreneurship', historicalFrequency: 4, articleIds: [], plainExplanation: 'Ethics in information management means handling data with honesty, transparency, and respect for privacy. Businesses collect sensitive information about customers, employees, and competitors — and how they handle it reveals their values. In a DECA roleplay, this KPI might come up in scenarios involving data breaches, customer privacy, or the temptation to misrepresent information. The answer always involves doing the right thing and having policies that enforce it.' },

  // Entrepreneurship IA
  { id: 'kpi-ent-1', statement: 'Explain the need for entrepreneurial discovery', instructionalAreaId: 'ia-entrepreneurship', clusterId: 'cluster-entrepreneurship', historicalFrequency: 10, articleIds: [], plainExplanation: 'Entrepreneurial discovery is the process of finding unmet needs or underserved markets that represent an opportunity for a new business. It\'s not about inventing something from scratch — it\'s about observing, listening, and recognizing a gap between what currently exists and what customers actually need. In a roleplay, showing entrepreneurial discovery means demonstrating that your business idea solves a real problem, not just a hypothetical one.' },
  { id: 'kpi-ent-2', statement: 'Describe the characteristics of successful entrepreneurs', instructionalAreaId: 'ia-entrepreneurship', clusterId: 'cluster-entrepreneurship', historicalFrequency: 8, articleIds: [], plainExplanation: 'Successful entrepreneurs share a cluster of traits: they tolerate risk, think creatively, bounce back from failure, maintain a clear vision, and adapt quickly when plans don\'t work. They\'re not fearless — they\'re calculated risk-takers who understand what they\'re betting on. In a DECA roleplay, this KPI asks you to explain these characteristics and connect them to a real business scenario.' },
  { id: 'kpi-ent-3', statement: 'Explain the concept of entrepreneurship', instructionalAreaId: 'ia-entrepreneurship', clusterId: 'cluster-entrepreneurship', historicalFrequency: 7, articleIds: [], plainExplanation: 'Entrepreneurship is the act of creating, developing, and managing a business venture to generate profit while taking on financial risks. It\'s fundamentally about creating value through innovation — identifying a better way to solve a problem and building a sustainable business around that solution. In a DECA roleplay, explaining entrepreneurship means going beyond the dictionary definition and connecting it to the actual impact on markets and society.' },
  { id: 'kpi-ent-4', statement: 'Explain the role of business in society', instructionalAreaId: 'ia-entrepreneurship', clusterId: 'cluster-entrepreneurship', historicalFrequency: 6, articleIds: [], plainExplanation: 'Businesses are more than profit-generating machines — they create jobs, fund communities through taxes, drive innovation, and solve social problems. Entrepreneurial businesses specifically push the boundaries of what\'s possible, introducing new technologies and business models that reshape how people live and work. In a DECA roleplay, this KPI asks you to connect a specific business decision to its broader impact on the community.' },
  { id: 'kpi-ent-5', statement: 'Assess opportunities for a new business', instructionalAreaId: 'ia-entrepreneurship', clusterId: 'cluster-entrepreneurship', historicalFrequency: 8, articleIds: [], plainExplanation: 'Not every idea is a good business. Assessing an opportunity means analyzing the market size (is the demand real?), the competitive landscape (can you win?), the business model (can it generate profit?), and the team (do you have the skills?). In a DECA roleplay, you might be asked to evaluate a business idea presented to you and give a recommendation — yes or no, and why.' },
  { id: 'kpi-ent-6', statement: 'Develop a business plan', instructionalAreaId: 'ia-entrepreneurship', clusterId: 'cluster-entrepreneurship', historicalFrequency: 7, articleIds: [], plainExplanation: 'A business plan is a written document that describes a business\'s goals, strategies, market, financial projections, and operational structure. It\'s both a roadmap for the entrepreneur and a pitch document for investors. In a DECA roleplay, you might be asked to outline the components of a business plan or explain why a specific section — like the financial projections or marketing strategy — is essential.' },
  { id: 'kpi-ent-7', statement: 'Describe methods used to evaluate business opportunities', instructionalAreaId: 'ia-entrepreneurship', clusterId: 'cluster-entrepreneurship', historicalFrequency: 6, articleIds: [], plainExplanation: 'Entrepreneurs use structured frameworks to evaluate ideas before investing time and money. SWOT analysis identifies strengths, weaknesses, opportunities, and threats. Market research validates demand. Competitive analysis reveals the landscape. Prototyping tests assumptions cheaply. Financial modeling projects profitability. In a roleplay, knowing these methods means you can walk the judge through a systematic evaluation process rather than just guessing.' },
  { id: 'kpi-ent-8', statement: 'Explain the importance of innovation', instructionalAreaId: 'ia-entrepreneurship', clusterId: 'cluster-entrepreneurship', historicalFrequency: 7, articleIds: [], plainExplanation: 'Innovation is the engine of competitive advantage. Companies that continuously introduce better products, more efficient processes, or new business models outperform those that stand still. Innovation doesn\'t have to be dramatic — incremental improvements that compound over time can be just as powerful as breakthrough inventions. In a DECA roleplay, explaining innovation means connecting it to real business outcomes: higher revenue, lower costs, or stronger customer loyalty.' },
  { id: 'kpi-ent-9', statement: 'Explain the concept of intrapreneurship', instructionalAreaId: 'ia-entrepreneurship', clusterId: 'cluster-entrepreneurship', historicalFrequency: 5, articleIds: [], plainExplanation: 'Intrapreneurship is entrepreneurial thinking applied within an existing organization. Intrapreneurs act like entrepreneurs — generating new ideas, taking calculated risks, and driving innovation — but do so within the structure of a larger company. Many major product lines (like Gmail or Post-it Notes) were born from intrapreneurial projects. In a roleplay, you might be asked how a large company can encourage intrapreneurship to stay competitive.' },
  { id: 'kpi-ent-10', statement: 'Evaluate the risk of starting a new business', instructionalAreaId: 'ia-entrepreneurship', clusterId: 'cluster-entrepreneurship', historicalFrequency: 6, articleIds: [], plainExplanation: 'Starting a business is inherently risky — most new businesses fail within the first five years. The key risks include financial risk (losing your investment), market risk (insufficient demand), operational risk (inability to execute), and competitive risk (established players crushing new entrants). In a DECA roleplay, evaluating these risks means being honest about the challenges, then explaining what mitigations the entrepreneur has in place.' },

  // Customer Relations (BMO)
  { id: 'kpi-cr-1', statement: 'Explain the nature of positive customer relations', instructionalAreaId: 'ia-customer-relations', clusterId: 'cluster-bmo', historicalFrequency: 10, articleIds: ['article-1'], plainExplanation: 'Positive customer relations is a business philosophy — the belief that every customer deserves your best effort, every time. It\'s not just about being polite; it\'s about genuinely caring about the customer\'s success and experience. Businesses with strong customer relations retain more customers, generate more referrals, and recover more quickly from mistakes. In a DECA roleplay, demonstrating this KPI means showing empathy and a commitment to service, not just reciting a script.' },
  { id: 'kpi-cr-2', statement: 'Handle customer/client complaints', instructionalAreaId: 'ia-customer-relations', clusterId: 'cluster-bmo', historicalFrequency: 10, articleIds: [], plainExplanation: 'Handling complaints well is one of the most valuable customer service skills. The process: listen without interrupting, empathize with the customer\'s frustration, apologize without placing blame, resolve the issue or escalate appropriately, and follow up. Research shows customers who have a complaint resolved well often become more loyal than customers who never had a problem. In a DECA roleplay, judges will test whether you stay calm and solution-focused under pressure.' },
  { id: 'kpi-cr-3', statement: 'Interpret business policies to customers/clients', instructionalAreaId: 'ia-customer-relations', clusterId: 'cluster-bmo', historicalFrequency: 8, articleIds: [], plainExplanation: 'Customers often encounter policies that frustrate them — return restrictions, fees, eligibility requirements. Your job is to explain the policy clearly, apply it consistently, emphasize its fairness, and maintain a calm and empathetic tone. In a DECA roleplay, this KPI tests whether you can uphold company policy while still making the customer feel heard and valued. The goal is to leave the customer satisfied even when you can\'t give them exactly what they want.' },
  { id: 'kpi-cr-4', statement: 'Demonstrate a customer service mindset', instructionalAreaId: 'ia-customer-relations', clusterId: 'cluster-bmo', historicalFrequency: 9, articleIds: [], plainExplanation: 'A customer service mindset is an ongoing commitment to going above and beyond — not just meeting expectations, but anticipating needs. It means thinking about the customer\'s experience before, during, and after every interaction. In a DECA roleplay, demonstrating this mindset means proactively offering help, showing genuine interest in the customer\'s outcome, and never treating service as a checkbox activity.' },
  { id: 'kpi-cr-5', statement: 'Reinforce service orientation through communication', instructionalAreaId: 'ia-customer-relations', clusterId: 'cluster-bmo', historicalFrequency: 7, articleIds: [], plainExplanation: 'Every word and action in a customer interaction communicates your priorities. Saying "I\'ll take care of that for you" signals helpfulness. Using the customer\'s name signals attentiveness. Summarizing the next steps signals competence. In a DECA roleplay, reinforcing service orientation through communication means making sure every sentence you speak shows the judge that your purpose is to help — not just to talk.' },
  { id: 'kpi-cr-6', statement: 'Develop rapport with customers', instructionalAreaId: 'ia-customer-relations', clusterId: 'cluster-bmo', historicalFrequency: 7, articleIds: [], plainExplanation: 'Rapport is the foundation of a customer relationship. It\'s built through empathy (understanding the customer\'s perspective), consistency (delivering on promises), and personal connection (remembering preferences, using names, showing genuine interest). In a DECA roleplay, building rapport means treating the judge (as the customer) like a real person — not a prop for the scenario — and making them feel valued from the first moment.' },
  { id: 'kpi-cr-7', statement: 'Build and maintain relationships with customers', instructionalAreaId: 'ia-customer-relations', clusterId: 'cluster-bmo', historicalFrequency: 6, articleIds: [], plainExplanation: 'Long-term customer relationships are more valuable than one-time transactions. Retention is far cheaper than acquisition. Strategies include loyalty programs, personalized communication, proactive service (reaching out before problems arise), and consistent quality. In a DECA roleplay, building and maintaining relationships means proposing specific, actionable strategies — not just saying "we\'ll provide great service."' },
  { id: 'kpi-cr-8', statement: 'Respond to customer inquiries', instructionalAreaId: 'ia-customer-relations', clusterId: 'cluster-bmo', historicalFrequency: 7, articleIds: [], plainExplanation: 'Responding to inquiries effectively means being prompt, accurate, and thorough. It means listening carefully to understand the actual question (not just the surface question), providing a clear and complete answer, and confirming the customer\'s understanding before closing the interaction. In a DECA roleplay, your response to the judge\'s scenario question is your first and most important demonstration of this KPI.' },
  { id: 'kpi-cr-9', statement: 'Determine ways of reinforcing company image through employee performance', instructionalAreaId: 'ia-customer-relations', clusterId: 'cluster-bmo', historicalFrequency: 5, articleIds: [], plainExplanation: 'Employees are the living brand. How they dress, speak, solve problems, and treat customers shapes the company\'s image in the customer\'s mind far more than any advertisement. In a DECA roleplay, this KPI asks you to explain how employee training, performance standards, and culture can be used to consistently reinforce the image a company wants to project.' },
  { id: 'kpi-cr-10', statement: 'Identify a company\'s brand promise', instructionalAreaId: 'ia-customer-relations', clusterId: 'cluster-bmo', historicalFrequency: 4, articleIds: [], plainExplanation: 'A brand promise is the specific commitment a company makes to its customers about the experience they\'ll consistently receive. It\'s not a tagline — it\'s the core expectation the brand sets and must deliver on, every single time. In a DECA roleplay, identifying a brand promise means analyzing a company\'s positioning and articulating the specific value it has committed to delivering.' },

  // Emotional Intelligence (BMO)
  { id: 'kpi-ei-1', statement: 'Describe the nature of emotional intelligence', instructionalAreaId: 'ia-emotional-intelligence', clusterId: 'cluster-bmo', historicalFrequency: 10, articleIds: [], plainExplanation: 'Emotional intelligence (EI) is the ability to recognize, understand, and manage your own emotions — and to recognize and influence the emotions of others. It consists of five components: self-awareness, self-regulation, motivation, empathy, and social skills. Research consistently shows that EI is a stronger predictor of professional success than IQ. In a DECA roleplay, demonstrating EI is as much about how you act as what you say.' },
  { id: 'kpi-ei-2', statement: 'Explain the importance of EI in the workplace', instructionalAreaId: 'ia-emotional-intelligence', clusterId: 'cluster-bmo', historicalFrequency: 8, articleIds: [], plainExplanation: 'High emotional intelligence leads to better communication, more effective teamwork, stronger leadership, and more constructive conflict resolution. In any workplace, emotional outbursts, poor empathy, or inability to handle feedback can derail even the most technically skilled employee. In a DECA roleplay, explaining EI\'s importance means connecting it to concrete business outcomes — not just describing what EI feels like.' },
  { id: 'kpi-ei-3', statement: 'Demonstrate self-awareness', instructionalAreaId: 'ia-emotional-intelligence', clusterId: 'cluster-bmo', historicalFrequency: 8, articleIds: [], plainExplanation: 'Self-awareness means knowing your own emotional state in real time — understanding when you\'re frustrated, anxious, or overconfident, and how those feelings affect your behavior and decisions. It also means knowing your strengths and weaknesses honestly. In a DECA roleplay, demonstrating self-awareness might mean acknowledging the limits of your knowledge or explaining how you\'d manage your own reaction in a difficult customer scenario.' },
  { id: 'kpi-ei-4', statement: 'Practice self-management', instructionalAreaId: 'ia-emotional-intelligence', clusterId: 'cluster-bmo', historicalFrequency: 7, articleIds: [], plainExplanation: 'Self-management is the ability to control disruptive emotions and impulses, stay professional under pressure, and channel feelings productively. It\'s what prevents you from snapping at a rude customer or shutting down under a tough judge question. In a DECA roleplay, self-management shows through your composure, your thoughtful responses, and your ability to stay solution-focused even when the scenario is designed to stress you out.' },
  { id: 'kpi-ei-5', statement: 'Demonstrate empathy', instructionalAreaId: 'ia-emotional-intelligence', clusterId: 'cluster-bmo', historicalFrequency: 8, articleIds: [], plainExplanation: 'Empathy is the ability to understand and share the feelings of another person. In business, empathy enables you to see situations from the customer\'s or colleague\'s perspective, which leads to better communication, fewer conflicts, and stronger relationships. In a DECA roleplay, demonstrating empathy means explicitly acknowledging the other party\'s feelings — "I understand how frustrating this must be" — before moving to a solution.' },
  { id: 'kpi-ei-6', statement: 'Use social skills effectively', instructionalAreaId: 'ia-emotional-intelligence', clusterId: 'cluster-bmo', historicalFrequency: 6, articleIds: [], plainExplanation: 'Social skills in the EI context mean using your interpersonal abilities to build relationships, communicate clearly, influence others positively, and resolve conflict constructively. In a DECA roleplay, strong social skills show up in your eye contact, body language, active listening, and ability to connect with the judge on a human level before diving into the business content.' },
  { id: 'kpi-ei-7', statement: 'Demonstrate motivation', instructionalAreaId: 'ia-emotional-intelligence', clusterId: 'cluster-bmo', historicalFrequency: 5, articleIds: [], plainExplanation: 'Motivation in the EI framework is intrinsic — it\'s the internal drive to achieve, to improve, and to persist even when things get hard. Highly motivated people set ambitious goals, stay committed through setbacks, and bring energy to their work. In a DECA roleplay, demonstrating motivation means showing genuine enthusiasm for solving the problem, not just going through the motions.' },
  { id: 'kpi-ei-8', statement: 'Recognize others\' emotions', instructionalAreaId: 'ia-emotional-intelligence', clusterId: 'cluster-bmo', historicalFrequency: 6, articleIds: [], plainExplanation: 'Recognizing others\' emotions means reading both verbal and nonverbal cues — tone of voice, facial expressions, posture, and word choice — to understand how someone is really feeling, even when they don\'t say it directly. In a DECA roleplay, picking up on the judge\'s tone and adjusting your approach accordingly is a subtle but powerful way to demonstrate this competency.' },
  { id: 'kpi-ei-9', statement: 'Handle stress and pressure professionally', instructionalAreaId: 'ia-emotional-intelligence', clusterId: 'cluster-bmo', historicalFrequency: 7, articleIds: [], plainExplanation: 'Every business environment involves pressure — tight deadlines, unhappy customers, unexpected problems, high-stakes decisions. Handling stress professionally means staying calm, thinking clearly, prioritizing effectively, and not letting anxiety bleed into your communication or decision-making. In a DECA roleplay, the judges are deliberately creating a stressful scenario. How you handle that pressure is part of the score.' },
  { id: 'kpi-ei-10', statement: 'Explain the impact of EI on customer relations', instructionalAreaId: 'ia-emotional-intelligence', clusterId: 'cluster-bmo', historicalFrequency: 6, articleIds: [], plainExplanation: 'Emotionally intelligent employees create better customer experiences. They listen without interrupting, respond with empathy, manage their own frustration even with difficult customers, and leave interactions with customers feeling heard and valued. In a DECA roleplay, connecting EI to customer relations means explaining specifically how each component of EI (self-awareness, empathy, social skills) shows up in a customer interaction.' },

  // Promotion (Marketing)
  { id: 'kpi-promo-1', statement: 'Explain the role of promotion in a marketing function', instructionalAreaId: 'ia-promotion', clusterId: 'cluster-marketing', historicalFrequency: 10, articleIds: ['article-1'], plainExplanation: 'Promotion is one of the four Ps of marketing, and its job is to communicate value. It tells target audiences who you are, what you offer, why it matters, and how to get it. Promotion drives awareness, consideration, and purchase decisions. In a DECA roleplay, explaining the role of promotion means connecting it to a specific business goal — not just listing promotional tools, but explaining how they work together to move customers through the buying journey.' },
  { id: 'kpi-promo-2', statement: 'Explain the types of promotions', instructionalAreaId: 'ia-promotion', clusterId: 'cluster-marketing', historicalFrequency: 9, articleIds: [], plainExplanation: 'The five types of promotion are: (1) Advertising — paid, non-personal mass communication. (2) Personal selling — one-on-one sales interactions. (3) Sales promotion — short-term incentives like coupons and contests. (4) Public relations — earned media and brand reputation management. (5) Direct/digital marketing — targeted messages through email, social media, or search. In a roleplay, knowing these types means you can recommend the right tool for the right situation.' },
  { id: 'kpi-promo-3', statement: 'Describe the promotional mix', instructionalAreaId: 'ia-promotion', clusterId: 'cluster-marketing', historicalFrequency: 8, articleIds: [], plainExplanation: 'The promotional mix is the specific combination of promotional tools a business uses to reach its marketing goals. The right mix depends on the target audience, the product, the budget, and the message. A luxury brand might lean on PR and personal selling; a fast-food chain might combine TV advertising with coupons and social media. In a DECA roleplay, recommending a promotional mix means justifying why each element fits the specific context.' },
  { id: 'kpi-promo-4', statement: 'Explain the use of business ethics in promotion', instructionalAreaId: 'ia-promotion', clusterId: 'cluster-marketing', historicalFrequency: 7, articleIds: [], plainExplanation: 'Ethical promotion means being honest and transparent — representing products accurately, avoiding misleading claims, and not exploiting vulnerable audiences. Unethical promotion — like false advertising, hidden fees, or manipulative targeting — damages consumer trust and exposes businesses to legal liability. In a DECA roleplay, this KPI often comes up when a company is tempted to exaggerate its claims to boost sales, and your job is to explain why honesty is the right strategy.' },
  { id: 'kpi-promo-5', statement: 'Explain the concept of advertising', instructionalAreaId: 'ia-promotion', clusterId: 'cluster-marketing', historicalFrequency: 7, articleIds: [], plainExplanation: 'Advertising is any paid, non-personal communication through a medium (TV, radio, print, digital, outdoor) designed to reach a large audience. Its goal is to create awareness, generate interest, and ultimately drive action. Advertising is best when the message is clear, the audience is well-defined, and the medium matches where the audience actually spends time. In a roleplay, explaining advertising means explaining both its power and its limitations compared to other promotional tools.' },
  { id: 'kpi-promo-6', statement: 'Describe the nature of public relations', instructionalAreaId: 'ia-promotion', clusterId: 'cluster-marketing', historicalFrequency: 6, articleIds: [], plainExplanation: 'Public relations (PR) is the practice of managing the relationship between an organization and its various publics — customers, media, investors, employees, and communities. PR works through earned media (press coverage, influencer endorsements) rather than paid advertising. In a DECA roleplay, PR often comes up in crisis scenarios: a product recall, a controversial decision, or a negative news story. Your job is to explain how PR tools can protect or rebuild the company\'s reputation.' },
  { id: 'kpi-promo-7', statement: 'Describe the concept of digital marketing', instructionalAreaId: 'ia-promotion', clusterId: 'cluster-marketing', historicalFrequency: 8, articleIds: ['article-2'], plainExplanation: 'Digital marketing uses online platforms — search engines, social media, email, websites, and apps — to reach and convert customers. It includes search engine optimization (SEO), pay-per-click advertising, social media marketing, content marketing, and email campaigns. Digital marketing\'s advantage over traditional advertising is its ability to target specific audiences, track performance in real time, and adjust strategies immediately based on data.' },
  { id: 'kpi-promo-8', statement: 'Explain integrated marketing communications (IMC)', instructionalAreaId: 'ia-promotion', clusterId: 'cluster-marketing', historicalFrequency: 6, articleIds: [], plainExplanation: 'Integrated Marketing Communications (IMC) is the strategy of coordinating all promotional channels — advertising, PR, social media, personal selling, direct mail — so they deliver a single, consistent brand message. Without IMC, a company\'s promotions can feel fragmented and confusing. In a DECA roleplay, recommending IMC means explaining how to align all communication channels around one central idea and why consistency builds brand trust.' },
  { id: 'kpi-promo-9', statement: 'Explain the nature of sales promotion', instructionalAreaId: 'ia-promotion', clusterId: 'cluster-marketing', historicalFrequency: 5, articleIds: [], plainExplanation: 'Sales promotion includes short-term incentives designed to stimulate immediate purchase — coupons, discounts, contests, free samples, buy-one-get-one offers, and loyalty points. Unlike advertising, which builds brand awareness over time, sales promotions are designed to drive action now. The risk is that over-reliance on promotions can train customers to only buy when something is on sale, eroding long-term brand value.' },
  { id: 'kpi-promo-10', statement: 'Identify the elements of the promotional budget', instructionalAreaId: 'ia-promotion', clusterId: 'cluster-marketing', historicalFrequency: 4, articleIds: [], plainExplanation: 'A promotional budget allocates spending across the different promotional tools. Common budgeting methods include: percentage-of-sales (spending a fixed % of revenue), competitive parity (matching what competitors spend), objective-and-task (budget based on what\'s needed to hit specific goals), and all-you-can-afford (spending what\'s left after other costs). In a DECA roleplay, demonstrating knowledge of promotional budgeting means recommending an approach and explaining why it fits the business situation.' },

  // Communications (Marketing)
  { id: 'kpi-comm-1', statement: 'Explain the nature of effective verbal communications', instructionalAreaId: 'ia-communications', clusterId: 'cluster-marketing', historicalFrequency: 9, articleIds: [], plainExplanation: 'Effective verbal communication goes beyond just speaking clearly. It involves choosing language appropriate for the audience, maintaining a professional tone, demonstrating business etiquette, and being aware of how your words land. In a DECA roleplay, your verbal communication is constantly being evaluated — not just what you say, but how you say it, how confident you sound, and how well you adapt to the judge\'s cues.' },
  { id: 'kpi-comm-2', statement: 'Demonstrate active listening skills', instructionalAreaId: 'ia-communications', clusterId: 'cluster-marketing', historicalFrequency: 8, articleIds: [], plainExplanation: 'Active listening means giving someone your complete attention, demonstrating engagement through eye contact and body language, and responding in ways that show you truly heard them. It includes paraphrasing back what was said, asking clarifying questions, and resisting the urge to plan your response while the other person is still talking. In a DECA roleplay, active listening is often the difference between answering the judge\'s actual question vs. the question you assumed they asked.' },
  { id: 'kpi-comm-3', statement: 'Employ communication styles appropriate to target audience', instructionalAreaId: 'ia-communications', clusterId: 'cluster-marketing', historicalFrequency: 7, articleIds: [], plainExplanation: 'Effective communicators adapt their style to the audience. Talking to a CEO requires different language and tone than talking to a new customer. A written report requires different structure than a text message. In a DECA roleplay, demonstrating audience-appropriate communication means recognizing who the judge is "playing" and adjusting your vocabulary, depth, and tone accordingly.' },
  { id: 'kpi-comm-4', statement: 'Choose appropriate channel for workplace communication', instructionalAreaId: 'ia-communications', clusterId: 'cluster-marketing', historicalFrequency: 6, articleIds: [], plainExplanation: 'Choosing the right communication channel matters. Urgent issues need a phone call or in-person conversation, not a buried email. Formal decisions need written documentation, not a quick text. Sensitive feedback needs privacy, not a public Slack message. In a DECA roleplay, this KPI might appear when a scenario involves a communication failure — and your job is to identify what channel would have worked better and why.' },
  { id: 'kpi-comm-5', statement: 'Explain the nature of effective written communications', instructionalAreaId: 'ia-communications', clusterId: 'cluster-marketing', historicalFrequency: 7, articleIds: [], plainExplanation: 'Effective written communication has a clear purpose, appropriate tone, active and direct language, correct grammar and spelling, and logical organization. In business, written communication often becomes a permanent record — so errors and ambiguities matter more. In a DECA roleplay, this KPI might come up in scenarios about professional emails, memos, or reports, where you\'re asked to evaluate or improve a piece of written communication.' },

  // Economics (Hospitality)
  { id: 'kpi-econ-hosp-1', statement: 'Explain the principles of supply and demand', instructionalAreaId: 'ia-economics-hospitality', clusterId: 'cluster-hospitality', historicalFrequency: 9, articleIds: [], plainExplanation: 'In hospitality, supply and demand drive pricing every day. A sold-out hotel on New Year\'s Eve charges premium rates because demand exceeds supply. A half-empty restaurant on a Tuesday runs specials because supply exceeds demand. In a DECA roleplay, explaining supply and demand means connecting these forces to real hospitality decisions — room pricing, reservation policies, staffing levels, and menu pricing.' },
  { id: 'kpi-econ-hosp-2', statement: 'Describe the functions of prices in markets', instructionalAreaId: 'ia-economics-hospitality', clusterId: 'cluster-hospitality', historicalFrequency: 7, articleIds: [], plainExplanation: 'Prices signal value and allocate resources in hospitality markets. High prices attract more suppliers (new hotels, new restaurants) and reduce demand (price-sensitive travelers go elsewhere). Low prices do the opposite. Dynamic pricing — changing prices based on real-time demand — is now standard in hotels and airlines. In a DECA roleplay, understanding pricing functions means being able to explain why a hospitality business charges what it charges, and when it should change.' },
  { id: 'kpi-econ-hosp-3', statement: 'Describe the economic impact of inflation on business', instructionalAreaId: 'ia-economics-hospitality', clusterId: 'cluster-hospitality', historicalFrequency: 8, articleIds: [], plainExplanation: 'Inflation hits hospitality businesses hard because their two biggest costs — food and labor — tend to rise faster than inflation during supply chain disruptions or tight labor markets. Hotels and restaurants must decide whether to raise prices (risking customer backlash) or absorb the cost (reducing margins). In a DECA roleplay, advising on inflation means proposing specific strategies: menu engineering, portion adjustments, dynamic pricing, or cost renegotiation with suppliers.' },
  { id: 'kpi-econ-hosp-4', statement: 'Identify factors affecting a business\'s profit', instructionalAreaId: 'ia-economics-hospitality', clusterId: 'cluster-hospitality', historicalFrequency: 7, articleIds: [], plainExplanation: 'In hospitality, profit is affected by occupancy rates, average daily rate, RevPAR (revenue per available room), food and labor costs, seasonality, and local competition. External factors like economic downturns, travel trends, and events (conferences, concerts) also matter. In a DECA roleplay, identifying these factors means analyzing a given business scenario and pinpointing which specific factors are helping or hurting profitability.' },
  { id: 'kpi-econ-hosp-5', statement: 'Explain the concept of competition', instructionalAreaId: 'ia-economics-hospitality', clusterId: 'cluster-hospitality', historicalFrequency: 6, articleIds: [], plainExplanation: 'In hospitality, competition is intense and multi-layered. Direct competitors are other hotels, restaurants, or venues in the same price range and location. Indirect competitors include vacation rentals (Airbnb), meal delivery services, and staycation options. Understanding competition means knowing who your real competitors are, what makes you different, and how to communicate that difference to customers in your target market.' },

  // Product/Service Management (Sports)
  { id: 'kpi-psm-1', statement: 'Explain the nature and scope of the product/service management function', instructionalAreaId: 'ia-product-mgmt', clusterId: 'cluster-sports', historicalFrequency: 9, articleIds: [], plainExplanation: 'Product/service management is the discipline of planning, developing, maintaining, and improving what a business offers — across the full product lifecycle from launch to retirement. In sports and entertainment, this includes managing teams, events, merchandise, streaming rights, and sponsorships as products with their own lifecycles and market positions. In a DECA roleplay, this KPI asks you to explain how a sports or entertainment business manages its offerings strategically.' },
  { id: 'kpi-psm-2', statement: 'Describe the concept of product mix', instructionalAreaId: 'ia-product-mgmt', clusterId: 'cluster-sports', historicalFrequency: 7, articleIds: [], plainExplanation: 'A product mix is the complete set of products and services a company offers. In sports and entertainment, this might include live events, broadcast rights, merchandise, mobile apps, and fan experiences. A well-balanced product mix diversifies revenue and reaches different segments of the fan base. In a DECA roleplay, describing a product mix means identifying all the revenue streams a sports or entertainment business has and explaining how they work together.' },
  { id: 'kpi-psm-3', statement: 'Explain the nature of product/service branding', instructionalAreaId: 'ia-product-mgmt', clusterId: 'cluster-sports', historicalFrequency: 8, articleIds: [], plainExplanation: 'Branding in sports and entertainment creates the emotional connection between a team or artist and their fans. It includes the name, logo, colors, mascot, stadium experience, and the values the brand embodies. Strong sports brands transcend wins and losses — fans stay loyal even through bad seasons because the brand means something to them personally. In a DECA roleplay, branding discussions often involve rebranding scenarios or brand extension opportunities.' },
  { id: 'kpi-psm-4', statement: 'Identify the impact of product life cycles on marketing decisions', instructionalAreaId: 'ia-product-mgmt', clusterId: 'cluster-sports', historicalFrequency: 6, articleIds: [], plainExplanation: 'Products move through four stages: introduction (low awareness, high investment), growth (rising sales, increasing competition), maturity (peak sales, market saturation), and decline (falling demand). Marketing strategy must adapt at each stage. A new league or event needs heavy awareness-building; an established franchise needs retention strategies; a declining sport needs reinvention. In a roleplay, identifying the lifecycle stage helps you recommend the right marketing response.' },
  { id: 'kpi-psm-5', statement: 'Describe the use of technology in product/service management', instructionalAreaId: 'ia-product-mgmt', clusterId: 'cluster-sports', historicalFrequency: 7, articleIds: [], plainExplanation: 'Technology is reshaping sports and entertainment product management. Data analytics tracks fan preferences and optimizes pricing. Apps deliver personalized content and drive merchandise sales. Augmented reality enhances stadium experiences. Streaming platforms create new distribution channels. In a DECA roleplay, discussing technology means identifying specific tools and explaining how they create tangible value for a sports or entertainment business.' },

  // Pricing (Retail)
  { id: 'kpi-price-1', statement: 'Explain the nature and scope of the pricing function', instructionalAreaId: 'ia-pricing', clusterId: 'cluster-retail', historicalFrequency: 10, articleIds: [], plainExplanation: 'Pricing is the only element of the marketing mix that directly generates revenue — everything else creates costs. The pricing function involves setting prices that cover costs, reflect the value customers perceive, remain competitive, and contribute to overall business goals. In a DECA roleplay, explaining pricing\'s scope means going beyond "charging what the market will bear" to discuss the full range of factors a retail business considers when setting prices.' },
  { id: 'kpi-price-2', statement: 'Describe business ethics in pricing', instructionalAreaId: 'ia-pricing', clusterId: 'cluster-retail', historicalFrequency: 7, articleIds: [], plainExplanation: 'Ethical pricing means being transparent, honest, and fair — no hidden fees, no deceptive "original prices," no price-fixing with competitors, and no predatory pricing designed to drive out smaller competitors. Consumers and regulators are increasingly alert to manipulative pricing practices. In a DECA roleplay, ethics in pricing often arises in scenarios where there\'s pressure to use legally or morally questionable tactics to boost revenue.' },
  { id: 'kpi-price-3', statement: 'Explain factors affecting pricing decisions', instructionalAreaId: 'ia-pricing', clusterId: 'cluster-retail', historicalFrequency: 8, articleIds: [], plainExplanation: 'Pricing decisions are shaped by: costs (what\'s the floor?), competition (what are others charging?), demand (how sensitive are customers to price changes?), consumer perception (does the price signal quality or value?), and legal requirements (what pricing practices are prohibited?). In a DECA roleplay, identifying these factors means analyzing a specific retail scenario and explaining which factors are most relevant to the pricing decision being made.' },
  { id: 'kpi-price-4', statement: 'Explain the concept of price elasticity', instructionalAreaId: 'ia-pricing', clusterId: 'cluster-retail', historicalFrequency: 7, articleIds: [], plainExplanation: 'Price elasticity measures how much demand changes when price changes. Elastic products (like discretionary goods) see big demand drops when prices rise — even small increases drive customers away. Inelastic products (like essentials or luxury goods with devoted followings) maintain demand even at higher prices. In a DECA roleplay, applying price elasticity means recommending whether a retail business can afford to raise prices — and by how much — without losing significant sales.' },
  { id: 'kpi-price-5', statement: 'Describe pricing strategies', instructionalAreaId: 'ia-pricing', clusterId: 'cluster-retail', historicalFrequency: 9, articleIds: ['article-2'], plainExplanation: 'Key pricing strategies: Cost-plus (cost + markup); Competitive (match competitors); Penetration (low price to gain market share, raise later); Price skimming (high launch price, lower over time); Value-based (price based on perceived customer value); Psychological pricing ($9.99 vs. $10). In a DECA roleplay, recommending a pricing strategy means picking the one that best fits the product type, target customer, and competitive environment — and explaining your reasoning clearly.' },
  { id: 'kpi-price-6', statement: 'Explain the role of supply and demand in pricing', instructionalAreaId: 'ia-pricing', clusterId: 'cluster-retail', historicalFrequency: 6, articleIds: [], plainExplanation: 'Supply and demand set the price ceiling and floor in any market. When demand is high and supply is limited, prices rise naturally. When supply floods the market or demand falls, prices drop. Retailers must respond to these signals — adjusting inventory, running sales, or changing suppliers. In a DECA roleplay, this KPI is often embedded in scenarios about inventory management, seasonal pricing, or market disruptions.' },
  { id: 'kpi-price-7', statement: 'Identify customers\' motives for buying', instructionalAreaId: 'ia-pricing', clusterId: 'cluster-retail', historicalFrequency: 5, articleIds: [], plainExplanation: 'Customers buy for both rational and emotional reasons. Rational motives include price, quality, durability, and convenience. Emotional motives include status, belonging, nostalgia, and identity. Understanding why customers buy helps retailers price and position products more effectively. A luxury retailer should never lead with low price — that undermines the emotional motive. A discount retailer should never lead with brand story — rational price-consciousness is the driver.' },
  { id: 'kpi-price-8', statement: 'Discuss the nature of profit', instructionalAreaId: 'ia-pricing', clusterId: 'cluster-retail', historicalFrequency: 6, articleIds: [], plainExplanation: 'Profit is the difference between a business\'s revenue and its total costs. Without profit, a business cannot sustain operations, invest in growth, or reward its stakeholders. Sustainable profit requires not just setting prices high enough, but managing costs, maintaining customer loyalty, and continuously adapting to market conditions. In a DECA roleplay, discussing profit means explaining the mechanics of how a retail business generates and protects its margins.' },
  { id: 'kpi-price-9', statement: 'Explain the concept of break-even analysis', instructionalAreaId: 'ia-pricing', clusterId: 'cluster-retail', historicalFrequency: 5, articleIds: [], plainExplanation: 'Break-even analysis identifies the sales volume at which total revenue equals total costs — the point at which the business stops losing money. Beyond break-even, every additional unit sold generates profit. The formula: Break-even point = Fixed Costs ÷ (Price per unit − Variable cost per unit). In a DECA roleplay, break-even analysis might appear when evaluating whether to launch a new product, open a new location, or run a promotion.' },
  { id: 'kpi-price-10', statement: 'Explain legal considerations in pricing', instructionalAreaId: 'ia-pricing', clusterId: 'cluster-retail', historicalFrequency: 4, articleIds: [], plainExplanation: 'Several pricing practices are illegal. Price fixing (competitors agreeing to charge the same price) violates antitrust law. Predatory pricing (pricing below cost to drive out competitors) is illegal in many jurisdictions. Deceptive pricing (false "original" prices on sale items) violates consumer protection laws. In a DECA roleplay, legal considerations in pricing often appear in scenarios where a company is considering a pricing tactic that sounds appealing but crosses a legal or ethical line.' },
];

// ─── ARTICLES ────────────────────────────────────────────────────────────────

export const articles: Article[] = [
  {
    id: 'article-1',
    headline: 'How Nike\'s Digital Shift Is Redefining the Promotional Mix',
    sourceName: 'Harvard Business Review',
    sourceUrl: 'https://hbr.org',
    datePublished: '2026-02-15',
    dateAddedToDecalyze: '2026-03-01',
    introSummary: 'Nike spent decades building its brand through television ads and celebrity endorsements. But over the past three years, the company has fundamentally shifted how it communicates with customers — moving the majority of its promotional spending to direct digital channels. This shift illustrates exactly what an integrated promotional mix looks like in practice, and why understanding digital marketing is now a core business competency rather than a specialty.',
    sections: [
      {
        id: 'section-a1-1',
        subheading: 'From Mass Media to Direct Relationship',
        body: 'Nike began pulling back from wholesale retail partnerships with major department stores to invest more heavily in its own digital ecosystem — apps, website, and social media. The goal was to own the customer relationship directly rather than relying on intermediaries. This strategy gave Nike real-time data on customer preferences, enabling far more targeted promotional campaigns than any mass-media approach could achieve.',
        kpiId: 'kpi-promo-7',
      },
      {
        id: 'section-a1-2',
        subheading: 'The Role of the NRC and SNKRS Apps',
        body: 'Nike\'s Running Club and SNKRS apps aren\'t just product catalogs — they\'re promotional platforms. The Running Club app builds community and loyalty through fitness challenges and coaching content, while SNKRS creates excitement and urgency around limited-edition product drops. Both apps reinforce Nike\'s brand identity while driving direct purchase behavior, exemplifying integrated marketing communications in action.',
        kpiId: 'kpi-promo-8',
      },
      {
        id: 'section-a1-3',
        subheading: 'What This Means for the Promotional Mix',
        body: 'Nike\'s approach demonstrates that effective promotion today requires coordinating multiple channels — social media, email, apps, influencer partnerships, and community events — all delivering a consistent brand message. The company still uses advertising, but it\'s now a supporting element rather than the centerpiece. The lesson: the promotional mix must be built around where your audience actually is and what they actually respond to.',
        kpiId: 'kpi-promo-1',
      },
    ],
    kpiIds: ['kpi-promo-1', 'kpi-promo-7', 'kpi-promo-8', 'kpi-cr-1', 'kpi-im-9', 'kpi-fin-1'],
    instructionalAreaIds: ['ia-promotion', 'ia-customer-relations', 'ia-info-mgmt-ent', 'ia-financial-analysis'],
    clusterIds: ['cluster-marketing', 'cluster-bmo', 'cluster-entrepreneurship', 'cluster-finance'],
    highlights: [
      {
        id: 'h-a1-1',
        text: 'Nike\'s shift to direct digital channels gave the company real-time data on customer preferences, enabling far more targeted promotional campaigns than any mass-media approach could achieve.',
        kpiId: 'kpi-promo-7',
        note: 'This illustrates why digital marketing is increasingly central to the promotional mix.',
      },
      {
        id: 'h-a1-2',
        text: 'The NRC and SNKRS apps reinforce Nike\'s brand identity while driving direct purchase behavior, exemplifying integrated marketing communications in action.',
        kpiId: 'kpi-promo-8',
        note: 'IMC means every channel — apps, social, ads — delivers one consistent brand message.',
      },
      {
        id: 'h-a1-3',
        text: 'The promotional mix must be built around where your audience actually is and what they actually respond to — not around what channels feel familiar or comfortable for the company.',
        kpiId: 'kpi-promo-1',
        note: 'This captures the core purpose of the promotional mix: communicating value to the right audience in the right way.',
      },
    ],
    practicePrompt: 'You are a marketing manager at a mid-size athletic apparel brand that currently relies on traditional TV advertising. Leadership wants to shift more budget toward digital channels but isn\'t sure where to start. Based on what you just read about Nike\'s digital strategy, how would you recommend restructuring the promotional mix, and which digital channels would you prioritize first?',
    isActive: true,
    createdAt: '2026-03-01',
    updatedAt: '2026-03-01',
  },
  {
    id: 'article-2',
    headline: 'Inflation Forces Retailers to Rethink Pricing Strategy — Here\'s What\'s Working',
    sourceName: 'Wall Street Journal',
    sourceUrl: 'https://wsj.com',
    datePublished: '2026-01-20',
    dateAddedToDecalyze: '2026-02-10',
    introSummary: 'When inflation rises sharply, retailers face an impossible-sounding challenge: raise prices enough to protect margins without losing the cost-conscious customers they depend on. The companies navigating this best aren\'t just passing costs along — they\'re using the inflationary environment to completely rethink their pricing architecture. This article explores the strategies that are working, and why understanding price elasticity is now a survival skill for retail businesses.',
    sections: [
      {
        id: 'section-a2-1',
        subheading: 'Tiered Pricing: Giving Customers a Choice',
        body: 'Several major retailers responded to inflation by introducing tiered product lines — a value tier for price-sensitive shoppers and a premium tier for quality-focused customers. This approach acknowledges that not all customers have the same sensitivity to price increases. By offering genuine options rather than one-size-fits-all pricing, these retailers preserved volume at the value tier while protecting margins at the premium tier.',
        kpiId: 'kpi-price-5',
      },
      {
        id: 'section-a2-2',
        subheading: 'The Role of Private Labels',
        body: 'Grocery chains and big-box retailers significantly expanded their private-label (store brand) offerings during inflationary periods, giving customers a lower-cost alternative without the retailer having to discount its national brands. Private labels typically carry higher gross margins than branded products, making them doubly attractive: they satisfy price-sensitive shoppers and they\'re more profitable for the retailer.',
        kpiId: 'kpi-price-3',
      },
      {
        id: 'section-a2-3',
        subheading: 'Communicating Value, Not Just Price',
        body: 'The retailers that maintained customer loyalty through inflation focused their communications on value — what customers get for the price — rather than defending the price itself. Messaging that explained why a product was worth the cost, backed by clear quality comparisons, outperformed messaging that simply announced a price increase or apologized for it. The lesson: price perception is as important as price itself.',
        kpiId: 'kpi-econ-fin-3',
      },
    ],
    kpiIds: ['kpi-price-5', 'kpi-price-3', 'kpi-price-4', 'kpi-econ-fin-3', 'kpi-econ-hosp-3', 'kpi-promo-7', 'kpi-im-9', 'kpi-fin-2'],
    instructionalAreaIds: ['ia-pricing', 'ia-economics-finance', 'ia-economics-hospitality', 'ia-promotion', 'ia-info-mgmt-ent', 'ia-financial-analysis'],
    clusterIds: ['cluster-retail', 'cluster-finance', 'cluster-hospitality', 'cluster-marketing', 'cluster-entrepreneurship'],
    highlights: [
      {
        id: 'h-a2-1',
        text: 'Retailers who introduced tiered product lines preserved volume at the value tier while protecting margins at the premium tier — acknowledging that different customers have very different price sensitivity.',
        kpiId: 'kpi-price-4',
        note: 'This is price elasticity in action: some segments are elastic, some are inelastic — and smart pricing treats them differently.',
      },
      {
        id: 'h-a2-2',
        text: 'Private-label expansion satisfied price-sensitive shoppers while delivering higher gross margins for the retailer — a rare strategy that benefits both the customer and the business simultaneously.',
        kpiId: 'kpi-price-5',
        note: 'Private labels are a form of value-based pricing strategy that creates a win-win in inflationary conditions.',
      },
      {
        id: 'h-a2-3',
        text: 'Messaging that explained why a product was worth the cost consistently outperformed messaging that simply announced or apologized for a price increase.',
        kpiId: 'kpi-econ-fin-3',
        note: 'Inflation requires businesses to communicate their value proposition more clearly, not just absorb or pass along costs.',
      },
    ],
    practicePrompt: 'You are the pricing manager at a mid-size grocery chain facing a 12% increase in supplier costs due to inflation. Leadership has asked you to present a pricing strategy that protects the company\'s margins without significantly reducing customer traffic. Based on what you just read, what approach would you recommend, and how would you communicate the price changes to customers?',
    isActive: true,
    createdAt: '2026-02-10',
    updatedAt: '2026-02-10',
  },
];

// ─── HELPER FUNCTIONS ─────────────────────────────────────────────────────────

export function getClusterById(id: string): CareerCluster | undefined {
  return clusters.find(c => c.id === id);
}

export function getAreaById(id: string): InstructionalArea | undefined {
  return instructionalAreas.find(a => a.id === id);
}

export function getKpiById(id: string): KPI | undefined {
  return kpis.find(k => k.id === id);
}

export function getArticleById(id: string): Article | undefined {
  return articles.find(a => a.id === id);
}

export function getAreasByCluster(clusterId: string): InstructionalArea[] {
  return instructionalAreas.filter(a => a.clusterId === clusterId);
}

export function getKpisByArea(areaId: string): KPI[] {
  return kpis
    .filter(k => k.instructionalAreaId === areaId)
    .sort((a, b) => b.historicalFrequency - a.historicalFrequency);
}

export function getArticlesByKpi(kpiId: string): Article[] {
  return articles
    .filter(a => a.isActive && a.kpiIds.includes(kpiId))
    .sort((a, b) => new Date(b.dateAddedToDecalyze).getTime() - new Date(a.dateAddedToDecalyze).getTime());
}

export function getEventById(id: string): DecaEvent | undefined {
  return decaEvents.find(e => e.id === id);
}

export function getClusterByEvent(eventId: string): CareerCluster | undefined {
  const event = decaEvents.find(e => e.id === eventId);
  if (!event) return undefined;
  return clusters.find(c => c.id === event.clusterId);
}

export function getEventsByCluster(clusterId: string): DecaEvent[] {
  return decaEvents.filter(e => e.clusterId === clusterId);
}

export const US_STATES = [
  'AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA',
  'HI','ID','IL','IN','IA','KS','KY','LA','ME','MD',
  'MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ',
  'NM','NY','NC','ND','OH','OK','OR','PA','RI','SC',
  'SD','TN','TX','UT','VT','VA','WA','WV','WI','WY','DC',
];
