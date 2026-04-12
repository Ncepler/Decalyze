// ALL DECA events, instructional areas, and KPIs extracted from CLAUDE.md
// This file is used by SeedOnMount to seed Convex with reference data.

export interface EventData {
  externalId: string;
  name: string;
  clusterId: string;
  abbreviation: string;
}

export interface IaData {
  externalId: string;
  name: string;
  eventId: string;
  clusterId: string;
  kpiIds: string[]; // externalIds of KPI records
}

export interface KpiData {
  externalId: string;
  statement: string;
  articleIds: string[];
}

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function kpiId(statement: string): string {
  return 'kpi-' + slugify(statement);
}

function iaId(eventName: string, iaName: string): string {
  return 'ia-' + slugify(eventName) + '-' + slugify(iaName);
}

function eventExternalId(name: string): string {
  return 'event-' + slugify(name);
}

// ─── EVENTS ─────────────────────────────────────────────────────────────────

export const ALL_EVENTS: EventData[] = [
  // Finance
  { externalId: eventExternalId('Accounting Applications Series'), name: 'Accounting Applications Series', clusterId: 'cluster-finance', abbreviation: 'AAA' },
  { externalId: eventExternalId('Business Finance Series'), name: 'Business Finance Series', clusterId: 'cluster-finance', abbreviation: 'BFS' },
  { externalId: eventExternalId('Principles of Finance'), name: 'Principles of Finance', clusterId: 'cluster-finance', abbreviation: 'PFN' },
  { externalId: eventExternalId('Personal Financial Literacy'), name: 'Personal Financial Literacy', clusterId: 'cluster-finance', abbreviation: 'PFL' },
  { externalId: eventExternalId('Financial Services TDM'), name: 'Financial Services TDM', clusterId: 'cluster-finance', abbreviation: 'FST' },
  { externalId: eventExternalId('Finance Operations Research'), name: 'Finance Operations Research', clusterId: 'cluster-finance', abbreviation: 'FOR' },
  { externalId: eventExternalId('Financial Consulting'), name: 'Financial Consulting', clusterId: 'cluster-finance', abbreviation: 'FNC' },
  { externalId: eventExternalId('Financial Literacy Project'), name: 'Financial Literacy Project', clusterId: 'cluster-finance', abbreviation: 'FLP' },
  // Entrepreneurship
  { externalId: eventExternalId('Entrepreneurship Series'), name: 'Entrepreneurship Series', clusterId: 'cluster-entrepreneurship', abbreviation: 'ENT' },
  { externalId: eventExternalId('Principles of Entrepreneurship'), name: 'Principles of Entrepreneurship', clusterId: 'cluster-entrepreneurship', abbreviation: 'PEN' },
  { externalId: eventExternalId('Entrepreneurship TDM'), name: 'Entrepreneurship TDM', clusterId: 'cluster-entrepreneurship', abbreviation: 'ETDM' },
  { externalId: eventExternalId('Innovation Plan'), name: 'Innovation Plan', clusterId: 'cluster-entrepreneurship', abbreviation: 'INP' },
  { externalId: eventExternalId('Start-Up Business Plan'), name: 'Start-Up Business Plan', clusterId: 'cluster-entrepreneurship', abbreviation: 'SUBP' },
  { externalId: eventExternalId('Independent Business Plan'), name: 'Independent Business Plan', clusterId: 'cluster-entrepreneurship', abbreviation: 'IBP' },
  { externalId: eventExternalId('International Business Plan'), name: 'International Business Plan', clusterId: 'cluster-entrepreneurship', abbreviation: 'INTBP' },
  { externalId: eventExternalId('Business Growth'), name: 'Business Growth', clusterId: 'cluster-entrepreneurship', abbreviation: 'BGP' },
  { externalId: eventExternalId('Franchise Business Plan'), name: 'Franchise Business Plan', clusterId: 'cluster-entrepreneurship', abbreviation: 'FBP' },
  // Business Management & Operations
  { externalId: eventExternalId('Human Resources Management Series'), name: 'Human Resources Management Series', clusterId: 'cluster-bmo', abbreviation: 'HRMS' },
  { externalId: eventExternalId('Principles of Business Management and Administration'), name: 'Principles of Business Management and Administration', clusterId: 'cluster-bmo', abbreviation: 'PBM' },
  { externalId: eventExternalId('Business Law and Ethics TDM'), name: 'Business Law and Ethics TDM', clusterId: 'cluster-bmo', abbreviation: 'BLETDM' },
  { externalId: eventExternalId('Business Services Operations Research'), name: 'Business Services Operations Research', clusterId: 'cluster-bmo', abbreviation: 'BSOR' },
  { externalId: eventExternalId('Business Solutions Project'), name: 'Business Solutions Project', clusterId: 'cluster-bmo', abbreviation: 'BSP' },
  { externalId: eventExternalId('Career Development Project'), name: 'Career Development Project', clusterId: 'cluster-bmo', abbreviation: 'CDP' },
  { externalId: eventExternalId('Community Giving Project'), name: 'Community Giving Project', clusterId: 'cluster-bmo', abbreviation: 'CGP' },
  // Marketing
  { externalId: eventExternalId('Marketing Communications Series'), name: 'Marketing Communications Series', clusterId: 'cluster-marketing', abbreviation: 'MCS' },
  { externalId: eventExternalId('Business Services Marketing Series'), name: 'Business Services Marketing Series', clusterId: 'cluster-marketing', abbreviation: 'BSMS' },
  { externalId: eventExternalId('Apparel and Accessories Series'), name: 'Apparel and Accessories Series', clusterId: 'cluster-marketing', abbreviation: 'APAS' },
  { externalId: eventExternalId('Automotive Services Marketing Series'), name: 'Automotive Services Marketing Series', clusterId: 'cluster-marketing', abbreviation: 'ASMS' },
  { externalId: eventExternalId('Principles of Marketing'), name: 'Principles of Marketing', clusterId: 'cluster-marketing', abbreviation: 'PMK' },
  { externalId: eventExternalId('Marketing Management TDM'), name: 'Marketing Management TDM', clusterId: 'cluster-marketing', abbreviation: 'MMTDM' },
  { externalId: eventExternalId('Integrated Marketing Campaign Event'), name: 'Integrated Marketing Campaign – Event', clusterId: 'cluster-marketing', abbreviation: 'IMCE' },
  { externalId: eventExternalId('Integrated Marketing Campaign Product'), name: 'Integrated Marketing Campaign – Product', clusterId: 'cluster-marketing', abbreviation: 'IMCP' },
  { externalId: eventExternalId('Integrated Marketing Campaign Service'), name: 'Integrated Marketing Campaign – Service', clusterId: 'cluster-marketing', abbreviation: 'IMCS' },
  { externalId: eventExternalId('Professional Selling'), name: 'Professional Selling', clusterId: 'cluster-marketing', abbreviation: 'PS' },
  { externalId: eventExternalId('Sales Project'), name: 'Sales Project', clusterId: 'cluster-marketing', abbreviation: 'SP' },
  { externalId: eventExternalId('Community Awareness Project'), name: 'Community Awareness Project', clusterId: 'cluster-marketing', abbreviation: 'CAP' },
  // Hospitality & Tourism
  { externalId: eventExternalId('Hotel and Lodging Management Series'), name: 'Hotel and Lodging Management Series', clusterId: 'cluster-hospitality', abbreviation: 'HLM' },
  { externalId: eventExternalId('Quick Serve Restaurant Management Series'), name: 'Quick Serve Restaurant Management Series', clusterId: 'cluster-hospitality', abbreviation: 'QSR' },
  { externalId: eventExternalId('Restaurant and Food Service Management Series'), name: 'Restaurant and Food Service Management Series', clusterId: 'cluster-hospitality', abbreviation: 'RFSMS' },
  { externalId: eventExternalId('Principles of Hospitality and Tourism'), name: 'Principles of Hospitality and Tourism', clusterId: 'cluster-hospitality', abbreviation: 'PHT' },
  { externalId: eventExternalId('Hospitality Services TDM'), name: 'Hospitality Services TDM', clusterId: 'cluster-hospitality', abbreviation: 'HSTDM' },
  { externalId: eventExternalId('Travel and Tourism TDM'), name: 'Travel and Tourism TDM', clusterId: 'cluster-hospitality', abbreviation: 'TTTDM' },
  { externalId: eventExternalId('Hospitality and Tourism Operations Research'), name: 'Hospitality and Tourism Operations Research', clusterId: 'cluster-hospitality', abbreviation: 'HTOR' },
  { externalId: eventExternalId('Hospitality and Tourism Professional Selling'), name: 'Hospitality and Tourism Professional Selling', clusterId: 'cluster-hospitality', abbreviation: 'HTPS' },
  // Sports & Entertainment Marketing
  { externalId: eventExternalId('Sports and Entertainment Marketing Series'), name: 'Sports and Entertainment Marketing Series', clusterId: 'cluster-sports', abbreviation: 'SEM' },
  { externalId: eventExternalId('Sports and Entertainment Marketing TDM'), name: 'Sports and Entertainment Marketing TDM', clusterId: 'cluster-sports', abbreviation: 'SEMTDM' },
  { externalId: eventExternalId('Sports and Entertainment Marketing Operations Research'), name: 'Sports and Entertainment Marketing Operations Research', clusterId: 'cluster-sports', abbreviation: 'SEMOR' },
  // Buying, Merchandising & Retail
  { externalId: eventExternalId('Retail Merchandising Series'), name: 'Retail Merchandising Series', clusterId: 'cluster-retail', abbreviation: 'RMS' },
  { externalId: eventExternalId('Food Marketing Series'), name: 'Food Marketing Series', clusterId: 'cluster-retail', abbreviation: 'FMS' },
  { externalId: eventExternalId('Buying and Merchandising TDM'), name: 'Buying and Merchandising TDM', clusterId: 'cluster-retail', abbreviation: 'BMTDM' },
  { externalId: eventExternalId('Buying and Merchandising Operations Research'), name: 'Buying and Merchandising Operations Research', clusterId: 'cluster-retail', abbreviation: 'BMOR' },
];

// ─── RAW EVENT/IA/KPI DATA ─────────────────────────────────────────────────

// Structure: [eventName, clusterId, [ [iaName, [kpi1, kpi2, kpi3, kpi4]], ... ] ]
type RawEvent = [string, string, Array<[string, string[]]>];

const RAW: RawEvent[] = [
  // ── FINANCE ──────────────────────────────────────────────────────────────
  ['Accounting Applications Series', 'cluster-finance', [
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Draw conclusions based on information analysis',
      'Explain the principles of data analysis',
      'Apply information to accomplish a task',
    ]],
    ['Financial-Information Management', [
      'Discuss the nature of information management',
      'Maintain data security',
      'Explain the role of ethics in information management',
      'Store information for future use',
    ]],
    ['Information Management', [
      'Assess information needs',
      'Obtain needed information efficiently',
      'Evaluate quality and source of information',
      'Describe current business trends',
    ]],
    ['Economics', [
      'Explain the principles of supply and demand',
      'Identify factors affecting a business\'s profit',
      'Explain the concept of productivity',
      'Describe the economic impact of inflation on business',
    ]],
    ['Compliance', [
      'Describe health and safety regulations in business',
      'Follow established security procedures/policies',
      'Explain legal issues associated with information management',
      'Discuss the role of ethics in operations',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Select and utilize appropriate formats for professional writing',
      'Write professional e-mails',
      'Explain the nature of effective written communications',
    ]],
  ]],

  ['Business Finance Series', 'cluster-finance', [
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Draw conclusions based on information analysis',
      'Translate research findings into actionable business recommendations',
      'Explain the principles of data analysis',
    ]],
    ['Financial-Information Management', [
      'Discuss the nature of information management',
      'Maintain data security',
      'Access information in the database system',
      'Discuss the nature of data mining',
    ]],
    ['Investing', [
      'Identify factors affecting a business\'s profit',
      'Determine the impact of business cycles on business activities',
      'Explain the economic impact of interest-rate fluctuations',
      'Explain the nature of global trade',
    ]],
    ['Managing Risk', [
      'Determine factors affecting business risk',
      'Explain the nature of operations',
      'Explain routine security precautions',
      'Protect company information and intangibles',
    ]],
    ['Economics', [
      'Explain the principles of supply and demand',
      'Describe the economic impact of inflation on business',
      'Explain the concept of Gross Domestic Product',
      'Determine the impact of business cycles on business activities',
    ]],
    ['Strategic Management', [
      'Explain how organizations adapt to today\'s markets',
      'Describe factors that affect the business environment',
      'Explain the organizational design of businesses',
      'Discuss the global environment in which businesses operate',
    ]],
    ['Professional Development', [
      'Explain the nature of effective verbal communications',
      'Make oral presentations',
      'Select and utilize appropriate formats for professional writing',
      'Explain the nature of staff communication',
    ]],
    ['Operations', [
      'Explain the nature of overhead/operating costs',
      'Explain the employee\'s role in expense control',
      'Streamline work processes',
      'Organize and prioritize work',
    ]],
  ]],

  ['Principles of Finance', 'cluster-finance', [
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Draw conclusions based on information analysis',
      'Apply information to accomplish a task',
      'Explain the principles of data analysis',
    ]],
    ['Financial-Information Management', [
      'Discuss the nature of information management',
      'Explain the role of ethics in information management',
      'Maintain data security',
      'Store information for future use',
    ]],
    ['Earning Income', [
      'Explain the role of business in society',
      'Identify factors affecting a business\'s profit',
      'Describe types of business activities',
      'Explain the concept of private enterprise',
    ]],
    ['Saving', [
      'Explain the principles of supply and demand',
      'Describe the economic impact of inflation on business',
      'Determine factors affecting business risk',
      'Explain the economic impact of interest-rate fluctuations',
    ]],
    ['Investing', [
      'Determine the impact of business cycles on business activities',
      'Explain the economic impact of interest-rate fluctuations',
      'Explain the nature of global trade',
      'Identify factors affecting a business\'s profit',
    ]],
    ['Spending', [
      'Describe the functions of prices in markets',
      'Discuss the measure of consumer spending as an economic indicator',
      'Explain the concept of productivity',
      'Describe the economic impact of inflation on business',
    ]],
    ['Managing Credit', [
      'Determine factors affecting business risk',
      'Explain the economic impact of interest-rate fluctuations',
      'Describe the nature of taxes',
      'Explain the nature of business ethics',
    ]],
    ['Economics', [
      'Explain the principles of supply and demand',
      'Describe the functions of prices in markets',
      'Explain the concept of competition',
      'Determine the relationship between government and business',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Write professional e-mails',
      'Explain the nature of effective written communications',
    ]],
  ]],

  ['Personal Financial Literacy', 'cluster-finance', [
    ['Earning Income', [
      'Explain the role of business in society',
      'Identify factors affecting a business\'s profit',
      'Describe types of business activities',
      'Explain the concept of private enterprise',
    ]],
    ['Saving', [
      'Describe the economic impact of inflation on business',
      'Explain the economic impact of interest-rate fluctuations',
      'Determine factors affecting business risk',
      'Discuss the measure of consumer spending as an economic indicator',
    ]],
    ['Investing', [
      'Determine the impact of business cycles on business activities',
      'Explain the economic impact of interest-rate fluctuations',
      'Explain the nature of global trade',
      'Identify factors affecting a business\'s profit',
    ]],
    ['Spending', [
      'Describe the functions of prices in markets',
      'Discuss the measure of consumer spending as an economic indicator',
      'Explain the concept of productivity',
      'Describe the economic impact of inflation on business',
    ]],
    ['Managing Credit', [
      'Explain the economic impact of interest-rate fluctuations',
      'Determine factors affecting business risk',
      'Describe the nature of taxes',
      'Explain the nature of business ethics',
    ]],
    ['Managing Risk', [
      'Determine factors affecting business risk',
      'Explain routine security precautions',
      'Follow established security procedures/policies',
      'Protect company information and intangibles',
    ]],
  ]],

  ['Financial Services TDM', 'cluster-finance', [
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Draw conclusions based on information analysis',
      'Translate research findings into actionable business recommendations',
      'Explain the principles of data analysis',
    ]],
    ['Financial-Information Management', [
      'Discuss the nature of information management',
      'Maintain data security',
      'Explain the role of ethics in information management',
      'Describe data mining tools and techniques',
    ]],
    ['Investing', [
      'Determine the impact of business cycles on business activities',
      'Explain the economic impact of interest-rate fluctuations',
      'Explain the nature of global trade',
      'Identify factors affecting a business\'s profit',
    ]],
    ['Managing Credit', [
      'Explain the economic impact of interest-rate fluctuations',
      'Determine factors affecting business risk',
      'Describe the nature of taxes',
      'Explain the nature of business ethics',
    ]],
    ['Risk Management', [
      'Determine factors affecting business risk',
      'Explain the nature of operations',
      'Explain routine security precautions',
      'Protect company information and intangibles',
    ]],
    ['Economics', [
      'Explain the principles of supply and demand',
      'Describe the economic impact of inflation on business',
      'Explain the economic impact of interest-rate fluctuations',
      'Determine the impact of business cycles on business activities',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Write professional e-mails',
      'Choose appropriate channel for workplace communication',
    ]],
    ['Customer Relations', [
      'Explain the nature of positive customer relations',
      'Handle customer/client complaints',
      'Build and maintain relationships with customers',
      'Discuss the nature of customer relationship management',
    ]],
    ['Selling', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Employ communication styles appropriate to target audience',
      'Provide legitimate responses to inquiries',
    ]],
  ]],

  ['Finance Operations Research', 'cluster-finance', [
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Translate research findings into actionable business recommendations',
      'Draw conclusions based on information analysis',
      'Explain the principles of data analysis',
    ]],
    ['Financial-Information Management', [
      'Conduct an environmental scan to obtain business information',
      'Monitor internal records for business information',
      'Discuss the nature of data mining',
      'Access information in the database system',
    ]],
    ['Information Management', [
      'Assess information needs',
      'Obtain needed information efficiently',
      'Evaluate quality and source of information',
      'Apply information to accomplish a task',
    ]],
    ['Strategic Management', [
      'Explain how organizations adapt to today\'s markets',
      'Describe factors that affect the business environment',
      'Discuss the global environment in which businesses operate',
      'Explain the organizational design of businesses',
    ]],
    ['Economics', [
      'Explain the principles of supply and demand',
      'Identify factors affecting a business\'s profit',
      'Determine the impact of business cycles on business activities',
      'Describe the economic impact of inflation on business',
    ]],
    ['Operations', [
      'Explain the nature of operations',
      'Explain the nature of overhead/operating costs',
      'Streamline work processes',
      'Explain the nature of project management',
    ]],
    ['Project Management', [
      'Explain the nature of project management',
      'Plan project',
      'Develop project plan',
      'Evaluate project success',
    ]],
    ['Communications', [
      'Write persuasive messages',
      'Write executive summaries',
      'Prepare simple written reports',
      'Select and utilize appropriate formats for professional writing',
    ]],
  ]],

  ['Financial Consulting', 'cluster-finance', [
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Draw conclusions based on information analysis',
      'Translate research findings into actionable business recommendations',
      'Explain the principles of data analysis',
    ]],
    ['Financial-Information Management', [
      'Discuss the nature of information management',
      'Maintain data security',
      'Explain the role of ethics in information management',
      'Access information in the database system',
    ]],
    ['Investing', [
      'Determine the impact of business cycles on business activities',
      'Explain the economic impact of interest-rate fluctuations',
      'Identify factors affecting a business\'s profit',
      'Explain the nature of global trade',
    ]],
    ['Managing Credit', [
      'Explain the economic impact of interest-rate fluctuations',
      'Determine factors affecting business risk',
      'Describe the nature of taxes',
      'Explain the nature of business ethics',
    ]],
    ['Saving', [
      'Describe the economic impact of inflation on business',
      'Explain the economic impact of interest-rate fluctuations',
      'Determine factors affecting business risk',
      'Discuss the measure of consumer spending as an economic indicator',
    ]],
    ['Risk Management', [
      'Determine factors affecting business risk',
      'Explain routine security precautions',
      'Protect company information and intangibles',
      'Follow established security procedures/policies',
    ]],
    ['Customer Relations', [
      'Explain the nature of positive customer relations',
      'Handle customer/client complaints',
      'Build and maintain relationships with customers',
      'Discuss the nature of customer relationship management',
    ]],
    ['Selling', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Provide legitimate responses to inquiries',
      'Employ communication styles appropriate to target audience',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Make oral presentations',
      'Demonstrate active listening skills',
      'Write professional e-mails',
    ]],
    ['Economics', [
      'Explain the principles of supply and demand',
      'Describe the economic impact of inflation on business',
      'Explain the economic impact of interest-rate fluctuations',
      'Determine the impact of business cycles on business activities',
    ]],
    ['Professional Development', [
      'Make oral presentations',
      'Select and utilize appropriate formats for professional writing',
      'Explain the nature of staff communication',
      'Participate in a staff meeting',
    ]],
  ]],

  ['Financial Literacy Project', 'cluster-finance', [
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Draw conclusions based on information analysis',
      'Translate research findings into actionable business recommendations',
      'Explain the principles of data analysis',
    ]],
    ['Financial-Information Management', [
      'Discuss the nature of information management',
      'Explain the role of ethics in information management',
      'Maintain data security',
      'Store information for future use',
    ]],
    ['Earning Income', [
      'Explain the role of business in society',
      'Identify factors affecting a business\'s profit',
      'Describe types of business activities',
      'Explain the concept of private enterprise',
    ]],
    ['Saving', [
      'Describe the economic impact of inflation on business',
      'Explain the economic impact of interest-rate fluctuations',
      'Determine factors affecting business risk',
      'Discuss the measure of consumer spending as an economic indicator',
    ]],
    ['Investing', [
      'Determine the impact of business cycles on business activities',
      'Explain the economic impact of interest-rate fluctuations',
      'Identify factors affecting a business\'s profit',
      'Explain the nature of global trade',
    ]],
    ['Spending', [
      'Describe the functions of prices in markets',
      'Discuss the measure of consumer spending as an economic indicator',
      'Describe the economic impact of inflation on business',
      'Explain the concept of productivity',
    ]],
    ['Managing Credit', [
      'Explain the economic impact of interest-rate fluctuations',
      'Determine factors affecting business risk',
      'Describe the nature of taxes',
      'Explain the nature of business ethics',
    ]],
    ['Economics', [
      'Explain the principles of supply and demand',
      'Describe the functions of prices in markets',
      'Describe the economic impact of inflation on business',
      'Determine the impact of business cycles on business activities',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Write professional e-mails',
      'Select and utilize appropriate formats for professional writing',
      'Explain the nature of effective written communications',
    ]],
    ['Project Management', [
      'Explain the nature of project management',
      'Plan project',
      'Develop project plan',
      'Evaluate project success',
    ]],
  ]],

  // ── ENTREPRENEURSHIP ─────────────────────────────────────────────────────
  ['Entrepreneurship Series', 'cluster-entrepreneurship', [
    ['Entrepreneurship', [
      'Identify the impact of small business/entrepreneurship on market economies',
      'Explain the concept of private enterprise',
      'Describe types of business models',
      'Explain the organizational design of businesses',
    ]],
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Adapt written correspondence to targeted audiences',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Draw conclusions based on information analysis',
      'Translate research findings into actionable business recommendations',
      'Explain the principles of data analysis',
    ]],
    ['Strategic Management', [
      'Explain how organizations adapt to today\'s markets',
      'Describe factors that affect the business environment',
      'Discuss the global environment in which businesses operate',
      'Explain the nature of business ethics',
    ]],
    ['Operations', [
      'Explain the nature of operations',
      'Explain the nature of overhead/operating costs',
      'Explain the nature of project management',
      'Streamline work processes',
    ]],
    ['Risk Management', [
      'Determine factors affecting business risk',
      'Explain routine security precautions',
      'Protect company information and intangibles',
      'Follow established security procedures/policies',
    ]],
    ['Channel Management', [
      'Explain the concept of supply chain',
      'Explain the benefits of supply chain collaboration',
      'Explain the nature and scope of purchasing',
      'Select vendors',
    ]],
    ['Economics', [
      'Explain the principles of supply and demand',
      'Identify the impact of small business/entrepreneurship on market economies',
      'Describe the economic impact of inflation on business',
      'Explain the concept of competition',
    ]],
    ['Market Planning', [
      'Conduct an environmental scan to obtain business information',
      'Monitor internal records for business information',
      'Describe current business trends',
      'Assess information needs',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Make oral presentations',
      'Defend ideas objectively',
      'Participate in group discussions',
    ]],
    ['Human Resources Management', [
      'Explain the nature of staff communication',
      'Choose appropriate channel for workplace communication',
      'Participate in a staff meeting',
      'Explain the nature of effective verbal communications',
    ]],
    ['Information Management', [
      'Assess information needs',
      'Obtain needed information efficiently',
      'Conduct an environmental scan to obtain business information',
      'Monitor internal records for business information',
    ]],
    ['Marketing-Information Management', [
      'Conduct an environmental scan to obtain business information',
      'Monitor internal records for business information',
      'Interpret statistical findings',
      'Describe current business trends',
    ]],
    ['Pricing', [
      'Describe the functions of prices in markets',
      'Explain the principles of supply and demand',
      'Identify factors affecting a business\'s profit',
      'Explain the concept of competition',
    ]],
    ['Product/Service Management', [
      'Describe types of business models',
      'Identify quality-control measures',
      'Explain the concept of production',
      'Describe crucial elements of a quality culture',
    ]],
    ['Professional Development', [
      'Make oral presentations',
      'Explain the nature of effective verbal communications',
      'Select and utilize appropriate formats for professional writing',
      'Participate in a staff meeting',
    ]],
    ['Promotion', [
      'Employ communication styles appropriate to target audience',
      'Adapt written correspondence to targeted audiences',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Quality Management', [
      'Identify quality-control measures',
      'Utilize quality control methods at work',
      'Describe crucial elements of a quality culture',
      'Resolve problems with suppliers quality issues',
    ]],
    ['Selling', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Provide legitimate responses to inquiries',
      'Employ communication styles appropriate to target audience',
    ]],
  ]],

  ['Principles of Entrepreneurship', 'cluster-entrepreneurship', [
    ['Entrepreneurship', [
      'Identify the impact of small business/entrepreneurship on market economies',
      'Explain the concept of private enterprise',
      'Describe types of business models',
      'Determine factors affecting business risk',
    ]],
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Adapt written correspondence to targeted audiences',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Draw conclusions based on information analysis',
      'Identify factors affecting a business\'s profit',
      'Apply information to accomplish a task',
    ]],
    ['Economics', [
      'Explain the principles of supply and demand',
      'Describe the economic impact of inflation on business',
      'Identify the impact of small business/entrepreneurship on market economies',
      'Explain the concept of competition',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Write professional e-mails',
      'Explain the nature of effective written communications',
    ]],
    ['Professional Development', [
      'Make oral presentations',
      'Explain the nature of effective verbal communications',
      'Select and utilize appropriate formats for professional writing',
      'Participate in a staff meeting',
    ]],
    ['Information Management', [
      'Assess information needs',
      'Obtain needed information efficiently',
      'Conduct an environmental scan to obtain business information',
      'Evaluate quality and source of information',
    ]],
    ['Customer Relations', [
      'Explain the nature of positive customer relations',
      'Handle customer/client complaints',
      'Build and maintain relationships with customers',
      'Develop rapport with customers',
    ]],
  ]],

  ['Entrepreneurship TDM', 'cluster-entrepreneurship', [
    ['Entrepreneurship', [
      'Identify the impact of small business/entrepreneurship on market economies',
      'Describe types of business models',
      'Explain the concept of private enterprise',
      'Explain the organizational design of businesses',
    ]],
    ['Strategic Management', [
      'Explain how organizations adapt to today\'s markets',
      'Describe factors that affect the business environment',
      'Discuss the global environment in which businesses operate',
      'Explain the nature of business ethics',
    ]],
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Adapt written correspondence to targeted audiences',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Draw conclusions based on information analysis',
      'Translate research findings into actionable business recommendations',
      'Identify factors affecting a business\'s profit',
    ]],
    ['Risk Management', [
      'Determine factors affecting business risk',
      'Explain routine security precautions',
      'Protect company information and intangibles',
      'Follow established security procedures/policies',
    ]],
    ['Economics', [
      'Explain the principles of supply and demand',
      'Describe the economic impact of inflation on business',
      'Identify the impact of small business/entrepreneurship on market economies',
      'Explain the concept of competition',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Make oral presentations',
      'Defend ideas objectively',
      'Participate in group discussions',
    ]],
    ['Operations', [
      'Explain the nature of operations',
      'Explain the nature of overhead/operating costs',
      'Streamline work processes',
      'Explain the nature of project management',
    ]],
    ['Market Planning', [
      'Conduct an environmental scan to obtain business information',
      'Describe current business trends',
      'Monitor internal records for business information',
      'Assess information needs',
    ]],
  ]],

  ['Innovation Plan', 'cluster-entrepreneurship', [
    ['Entrepreneurship', [
      'Identify the impact of small business/entrepreneurship on market economies',
      'Describe types of business models',
      'Explain the concept of private enterprise',
      'Explain the organizational design of businesses',
    ]],
    ['Strategic Management', [
      'Explain how organizations adapt to today\'s markets',
      'Describe factors that affect the business environment',
      'Discuss the global environment in which businesses operate',
      'Explain the nature of business ethics',
    ]],
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Adapt written correspondence to targeted audiences',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Product/Service Management', [
      'Describe types of business models',
      'Identify quality-control measures',
      'Explain the concept of production',
      'Describe crucial elements of a quality culture',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Draw conclusions based on information analysis',
      'Translate research findings into actionable business recommendations',
      'Identify factors affecting a business\'s profit',
    ]],
    ['Risk Management', [
      'Determine factors affecting business risk',
      'Explain routine security precautions',
      'Protect company information and intangibles',
      'Follow established security procedures/policies',
    ]],
    ['Project Management', [
      'Explain the nature of project management',
      'Plan project',
      'Develop project plan',
      'Evaluate project success',
    ]],
    ['Communications', [
      'Make oral presentations',
      'Write executive summaries',
      'Prepare simple written reports',
      'Defend ideas objectively',
    ]],
  ]],

  ['Start-Up Business Plan', 'cluster-entrepreneurship', [
    ['Entrepreneurship', [
      'Identify the impact of small business/entrepreneurship on market economies',
      'Describe types of business models',
      'Explain the concept of private enterprise',
      'Explain the organizational design of businesses',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Draw conclusions based on information analysis',
      'Translate research findings into actionable business recommendations',
      'Explain the principles of data analysis',
    ]],
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Adapt written correspondence to targeted audiences',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Strategic Management', [
      'Explain how organizations adapt to today\'s markets',
      'Describe factors that affect the business environment',
      'Discuss the global environment in which businesses operate',
      'Explain the nature of business ethics',
    ]],
    ['Operations', [
      'Explain the nature of operations',
      'Explain the nature of overhead/operating costs',
      'Streamline work processes',
      'Explain the concept of supply chain',
    ]],
    ['Risk Management', [
      'Determine factors affecting business risk',
      'Explain routine security precautions',
      'Protect company information and intangibles',
      'Follow established security procedures/policies',
    ]],
    ['Human Resources Management', [
      'Explain the nature of staff communication',
      'Choose appropriate channel for workplace communication',
      'Participate in a staff meeting',
      'Explain the nature of effective verbal communications',
    ]],
    ['Communications', [
      'Make oral presentations',
      'Write executive summaries',
      'Prepare simple written reports',
      'Select and utilize appropriate formats for professional writing',
    ]],
    ['Economics', [
      'Explain the principles of supply and demand',
      'Identify the impact of small business/entrepreneurship on market economies',
      'Describe the economic impact of inflation on business',
      'Explain the concept of competition',
    ]],
  ]],

  ['Independent Business Plan', 'cluster-entrepreneurship', [
    ['Entrepreneurship', [
      'Identify the impact of small business/entrepreneurship on market economies',
      'Describe types of business models',
      'Explain the concept of private enterprise',
      'Explain the organizational design of businesses',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Draw conclusions based on information analysis',
      'Translate research findings into actionable business recommendations',
      'Explain the principles of data analysis',
    ]],
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Adapt written correspondence to targeted audiences',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Strategic Management', [
      'Explain how organizations adapt to today\'s markets',
      'Describe factors that affect the business environment',
      'Discuss the global environment in which businesses operate',
      'Explain the nature of business ethics',
    ]],
    ['Operations', [
      'Explain the nature of operations',
      'Explain the nature of overhead/operating costs',
      'Streamline work processes',
      'Explain the concept of supply chain',
    ]],
    ['Risk Management', [
      'Determine factors affecting business risk',
      'Explain routine security precautions',
      'Protect company information and intangibles',
      'Follow established security procedures/policies',
    ]],
    ['Human Resources Management', [
      'Explain the nature of staff communication',
      'Choose appropriate channel for workplace communication',
      'Participate in a staff meeting',
      'Explain the nature of effective verbal communications',
    ]],
    ['Communications', [
      'Make oral presentations',
      'Write executive summaries',
      'Prepare simple written reports',
      'Select and utilize appropriate formats for professional writing',
    ]],
    ['Economics', [
      'Explain the principles of supply and demand',
      'Describe the economic impact of inflation on business',
      'Explain the concept of competition',
      'Identify the impact of small business/entrepreneurship on market economies',
    ]],
    ['Project Management', [
      'Explain the nature of project management',
      'Plan project',
      'Develop project plan',
      'Evaluate project success',
    ]],
  ]],

  ['International Business Plan', 'cluster-entrepreneurship', [
    ['Entrepreneurship', [
      'Describe types of business models',
      'Explain the concept of private enterprise',
      'Identify the impact of small business/entrepreneurship on market economies',
      'Explain the organizational design of businesses',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Draw conclusions based on information analysis',
      'Translate research findings into actionable business recommendations',
      'Explain the principles of data analysis',
    ]],
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Discuss the impact of cultural and social environments on global trade',
      'Explain cultural considerations that impact global business relations',
      'Adapt written correspondence to targeted audiences',
    ]],
    ['Strategic Management', [
      'Discuss the global environment in which businesses operate',
      'Explain the impact of major trade alliances on business activities',
      'Describe the impact of the political environment on world trade',
      'Explain the impact of a country\'s economic development on world trade',
    ]],
    ['Operations', [
      'Explain the nature of operations',
      'Explain the nature of overhead/operating costs',
      'Streamline work processes',
      'Explain the concept of supply chain',
    ]],
    ['Risk Management', [
      'Determine factors affecting business risk',
      'Describe the determinants of exchange rates and their effects',
      'Explain the impact of major trade alliances on business activities',
      'Protect company information and intangibles',
    ]],
    ['Economics', [
      'Explain the nature of global trade',
      'Discuss the global environment in which businesses operate',
      'Explain the impact of a country\'s economic development on world trade',
      'Describe the impact of the political environment on world trade',
    ]],
    ['Communications', [
      'Explain cultural considerations that impact global business relations',
      'Adapt written correspondence to targeted audiences',
      'Make oral presentations',
      'Write executive summaries',
    ]],
    ['Channel Management', [
      'Explain the concept of supply chain',
      'Explain the benefits of supply chain collaboration',
      'Explain the nature and scope of purchasing',
      'Select vendors',
    ]],
    ['Market Planning', [
      'Conduct an environmental scan to obtain business information',
      'Describe current business trends',
      'Discuss the impact of cultural and social environments on global trade',
      'Explain cultural considerations that impact global business relations',
    ]],
  ]],

  ['Business Growth', 'cluster-entrepreneurship', [
    ['Entrepreneurship', [
      'Identify the impact of small business/entrepreneurship on market economies',
      'Describe types of business models',
      'Explain the concept of private enterprise',
      'Explain the organizational design of businesses',
    ]],
    ['Strategic Management', [
      'Explain how organizations adapt to today\'s markets',
      'Describe factors that affect the business environment',
      'Discuss the global environment in which businesses operate',
      'Explain the nature of business ethics',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Draw conclusions based on information analysis',
      'Translate research findings into actionable business recommendations',
      'Identify factors affecting a business\'s profit',
    ]],
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Adapt written correspondence to targeted audiences',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Operations', [
      'Explain the nature of operations',
      'Explain the nature of overhead/operating costs',
      'Streamline work processes',
      'Explain the concept of supply chain',
    ]],
    ['Human Resources Management', [
      'Explain the nature of staff communication',
      'Choose appropriate channel for workplace communication',
      'Participate in a staff meeting',
      'Explain the nature of effective verbal communications',
    ]],
    ['Risk Management', [
      'Determine factors affecting business risk',
      'Explain routine security precautions',
      'Protect company information and intangibles',
      'Follow established security procedures/policies',
    ]],
    ['Economics', [
      'Explain the principles of supply and demand',
      'Describe the economic impact of inflation on business',
      'Explain the concept of competition',
      'Determine the impact of business cycles on business activities',
    ]],
    ['Communications', [
      'Make oral presentations',
      'Write executive summaries',
      'Prepare simple written reports',
      'Defend ideas objectively',
    ]],
  ]],

  ['Franchise Business Plan', 'cluster-entrepreneurship', [
    ['Entrepreneurship', [
      'Describe types of business models',
      'Explain the concept of private enterprise',
      'Identify the impact of small business/entrepreneurship on market economies',
      'Explain the organizational design of businesses',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Draw conclusions based on information analysis',
      'Translate research findings into actionable business recommendations',
      'Explain the principles of data analysis',
    ]],
    ['Strategic Management', [
      'Explain how organizations adapt to today\'s markets',
      'Describe factors that affect the business environment',
      'Explain the organizational design of businesses',
      'Discuss the global environment in which businesses operate',
    ]],
    ['Operations', [
      'Explain the nature of operations',
      'Explain the nature of overhead/operating costs',
      'Streamline work processes',
      'Explain the concept of supply chain',
    ]],
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Adapt written correspondence to targeted audiences',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Risk Management', [
      'Determine factors affecting business risk',
      'Explain routine security precautions',
      'Protect company information and intangibles',
      'Follow established security procedures/policies',
    ]],
    ['Business Law', [
      'Explain the nature of business ethics',
      'Explain legal issues associated with information management',
      'Describe health and safety regulations in business',
      'Discuss the role of ethics in operations',
    ]],
    ['Communications', [
      'Make oral presentations',
      'Write executive summaries',
      'Prepare simple written reports',
      'Select and utilize appropriate formats for professional writing',
    ]],
    ['Economics', [
      'Explain the principles of supply and demand',
      'Describe the economic impact of inflation on business',
      'Explain the concept of competition',
      'Identify factors affecting a business\'s profit',
    ]],
  ]],

  // ── BUSINESS MANAGEMENT & OPERATIONS ─────────────────────────────────────
  ['Human Resources Management Series', 'cluster-bmo', [
    ['Human Resources Management', [
      'Explain the nature of staff communication',
      'Choose appropriate channel for workplace communication',
      'Participate in a staff meeting',
      'Facilitate group discussions',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Explain the nature of staff communication',
      'Choose appropriate channel for workplace communication',
    ]],
    ['Emotional Intelligence', [
      'Demonstrate active listening skills',
      'Interpret others\' nonverbal cues',
      'Defend ideas objectively',
      'Participate in problem-solving groups',
    ]],
    ['Professional Development', [
      'Make oral presentations',
      'Explain the nature of effective verbal communications',
      'Select and utilize appropriate formats for professional writing',
      'Participate in a staff meeting',
    ]],
    ['Operations', [
      'Explain the nature of operations',
      'Describe health and safety regulations in business',
      'Maintain a safe work environment',
      'Follow safety precautions',
    ]],
    ['Strategic Management', [
      'Explain how organizations adapt to today\'s markets',
      'Describe factors that affect the business environment',
      'Explain the organizational design of businesses',
      'Explain the nature of business ethics',
    ]],
    ['Business Law', [
      'Explain the nature of business ethics',
      'Describe health and safety regulations in business',
      'Explain legal issues associated with information management',
      'Discuss the role of ethics in operations',
    ]],
    ['Compliance', [
      'Describe health and safety regulations in business',
      'Report noncompliance with business health and safety regulations',
      'Follow established security procedures/policies',
      'Discuss the role of ethics in operations',
    ]],
    ['Risk Management', [
      'Determine factors affecting business risk',
      'Explain routine security precautions',
      'Protect company information and intangibles',
      'Follow established security procedures/policies',
    ]],
    ['Information Management', [
      'Assess information needs',
      'Obtain needed information efficiently',
      'Maintain customer records',
      'Store information for future use',
    ]],
  ]],

  ['Principles of Business Management and Administration', 'cluster-bmo', [
    ['Operations', [
      'Explain the nature of operations',
      'Describe health and safety regulations in business',
      'Maintain a safe work environment',
      'Follow safety precautions',
    ]],
    ['Strategic Management', [
      'Explain how organizations adapt to today\'s markets',
      'Describe factors that affect the business environment',
      'Explain the organizational design of businesses',
      'Explain the nature of business ethics',
    ]],
    ['Human Resources Management', [
      'Explain the nature of staff communication',
      'Choose appropriate channel for workplace communication',
      'Participate in a staff meeting',
      'Facilitate group discussions',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Write professional e-mails',
      'Choose appropriate channel for workplace communication',
    ]],
    ['Economics', [
      'Explain the principles of supply and demand',
      'Describe the functions of prices in markets',
      'Explain the concept of competition',
      'Determine the relationship between government and business',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Identify factors affecting a business\'s profit',
      'Draw conclusions based on information analysis',
      'Apply information to accomplish a task',
    ]],
    ['Information Management', [
      'Assess information needs',
      'Obtain needed information efficiently',
      'Maintain customer records',
      'Store information for future use',
    ]],
    ['Professional Development', [
      'Make oral presentations',
      'Explain the nature of effective verbal communications',
      'Select and utilize appropriate formats for professional writing',
      'Participate in a staff meeting',
    ]],
    ['Business Law', [
      'Explain the nature of business ethics',
      'Describe health and safety regulations in business',
      'Explain legal issues associated with information management',
      'Discuss the role of ethics in operations',
    ]],
  ]],

  ['Business Law and Ethics TDM', 'cluster-bmo', [
    ['Business Law', [
      'Explain the nature of business ethics',
      'Describe health and safety regulations in business',
      'Explain legal issues associated with information management',
      'Discuss the role of ethics in operations',
    ]],
    ['Compliance', [
      'Describe health and safety regulations in business',
      'Report noncompliance with business health and safety regulations',
      'Follow established security procedures/policies',
      'Discuss the role of ethics in operations',
    ]],
    ['Risk Management', [
      'Determine factors affecting business risk',
      'Explain routine security precautions',
      'Protect company information and intangibles',
      'Maintain data security',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Defend ideas objectively',
      'Participate in group discussions',
      'Write professional e-mails',
    ]],
    ['Emotional Intelligence', [
      'Demonstrate active listening skills',
      'Interpret others\' nonverbal cues',
      'Defend ideas objectively',
      'Participate in problem-solving groups',
    ]],
    ['Professional Development', [
      'Make oral presentations',
      'Explain the nature of effective verbal communications',
      'Select and utilize appropriate formats for professional writing',
      'Participate in a staff meeting',
    ]],
    ['Strategic Management', [
      'Explain the nature of business ethics',
      'Explain how organizations adapt to today\'s markets',
      'Describe factors that affect the business environment',
      'Discuss the role of ethics in operations',
    ]],
    ['Operations', [
      'Explain the nature of operations',
      'Discuss the role of ethics in operations',
      'Follow established security procedures/policies',
      'Protect company information and intangibles',
    ]],
  ]],

  ['Business Services Operations Research', 'cluster-bmo', [
    ['Operations', [
      'Explain the nature of operations',
      'Explain the nature of overhead/operating costs',
      'Streamline work processes',
      'Explain the nature of project management',
    ]],
    ['Strategic Management', [
      'Explain how organizations adapt to today\'s markets',
      'Describe factors that affect the business environment',
      'Discuss the global environment in which businesses operate',
      'Explain the organizational design of businesses',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Draw conclusions based on information analysis',
      'Translate research findings into actionable business recommendations',
      'Identify factors affecting a business\'s profit',
    ]],
    ['Information Management', [
      'Assess information needs',
      'Conduct an environmental scan to obtain business information',
      'Monitor internal records for business information',
      'Evaluate quality and source of information',
    ]],
    ['Project Management', [
      'Explain the nature of project management',
      'Plan project',
      'Develop project plan',
      'Evaluate project success',
    ]],
    ['Communications', [
      'Write executive summaries',
      'Prepare simple written reports',
      'Write persuasive messages',
      'Select and utilize appropriate formats for professional writing',
    ]],
    ['Quality Management', [
      'Identify quality-control measures',
      'Utilize quality control methods at work',
      'Describe crucial elements of a quality culture',
      'Resolve problems with suppliers quality issues',
    ]],
    ['Risk Management', [
      'Determine factors affecting business risk',
      'Explain routine security precautions',
      'Protect company information and intangibles',
      'Follow established security procedures/policies',
    ]],
  ]],

  ['Business Solutions Project', 'cluster-bmo', [
    ['Strategic Management', [
      'Explain how organizations adapt to today\'s markets',
      'Describe factors that affect the business environment',
      'Discuss the global environment in which businesses operate',
      'Explain the nature of business ethics',
    ]],
    ['Operations', [
      'Explain the nature of operations',
      'Explain the nature of overhead/operating costs',
      'Streamline work processes',
      'Explain the nature of project management',
    ]],
    ['Project Management', [
      'Explain the nature of project management',
      'Plan project',
      'Develop project plan',
      'Evaluate project success',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Draw conclusions based on information analysis',
      'Translate research findings into actionable business recommendations',
      'Identify factors affecting a business\'s profit',
    ]],
    ['Communications', [
      'Make oral presentations',
      'Write executive summaries',
      'Prepare simple written reports',
      'Defend ideas objectively',
    ]],
    ['Information Management', [
      'Assess information needs',
      'Conduct an environmental scan to obtain business information',
      'Monitor internal records for business information',
      'Evaluate quality and source of information',
    ]],
    ['Quality Management', [
      'Identify quality-control measures',
      'Utilize quality control methods at work',
      'Describe crucial elements of a quality culture',
      'Resolve problems with suppliers quality issues',
    ]],
    ['Risk Management', [
      'Determine factors affecting business risk',
      'Explain routine security precautions',
      'Protect company information and intangibles',
      'Follow established security procedures/policies',
    ]],
    ['Human Resources Management', [
      'Explain the nature of staff communication',
      'Choose appropriate channel for workplace communication',
      'Facilitate group discussions',
      'Participate in a staff meeting',
    ]],
  ]],

  ['Career Development Project', 'cluster-bmo', [
    ['Professional Development', [
      'Make oral presentations',
      'Explain the nature of effective verbal communications',
      'Select and utilize appropriate formats for professional writing',
      'Participate in a staff meeting',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Write professional e-mails',
      'Write business letters',
      'Select and utilize appropriate formats for professional writing',
    ]],
    ['Emotional Intelligence', [
      'Demonstrate active listening skills',
      'Interpret others\' nonverbal cues',
      'Defend ideas objectively',
      'Participate in problem-solving groups',
    ]],
    ['Human Resources Management', [
      'Explain the nature of staff communication',
      'Choose appropriate channel for workplace communication',
      'Facilitate group discussions',
      'Participate in a staff meeting',
    ]],
    ['Information Management', [
      'Assess information needs',
      'Obtain needed information efficiently',
      'Evaluate quality and source of information',
      'Store information for future use',
    ]],
    ['Project Management', [
      'Explain the nature of project management',
      'Plan project',
      'Develop project plan',
      'Evaluate project success',
    ]],
    ['Knowledge Management', [
      'Describe current business trends',
      'Identify ways that technology impacts business',
      'Explain the role of information systems',
      'Discuss principles of computer systems',
    ]],
  ]],

  ['Community Giving Project', 'cluster-bmo', [
    ['Project Management', [
      'Explain the nature of project management',
      'Plan project',
      'Develop project plan',
      'Evaluate project success',
    ]],
    ['Communications', [
      'Make oral presentations',
      'Write persuasive messages',
      'Write informational messages',
      'Adapt written correspondence to targeted audiences',
    ]],
    ['Strategic Management', [
      'Explain how organizations adapt to today\'s markets',
      'Describe factors that affect the business environment',
      'Explain the nature of business ethics',
      'Explain the role of business in society',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Identify factors affecting a business\'s profit',
      'Draw conclusions based on information analysis',
      'Apply information to accomplish a task',
    ]],
    ['Operations', [
      'Explain the nature of operations',
      'Explain the nature of project management',
      'Coordinate activities with those of other departments',
      'Streamline work processes',
    ]],
    ['Human Resources Management', [
      'Explain the nature of staff communication',
      'Choose appropriate channel for workplace communication',
      'Facilitate group discussions',
      'Participate in a staff meeting',
    ]],
    ['Professional Development', [
      'Make oral presentations',
      'Explain the nature of effective verbal communications',
      'Participate in group discussions',
      'Participate in a staff meeting',
    ]],
  ]],

  // ── MARKETING ──────────────────────────────────────────────────────────────
  ['Marketing Communications Series', 'cluster-marketing', [
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
      'Adapt written correspondence to targeted audiences',
    ]],
    ['Promotion', [
      'Employ communication styles appropriate to target audience',
      'Adapt written correspondence to targeted audiences',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Make oral presentations',
      'Write persuasive messages',
      'Employ communication styles appropriate to target audience',
    ]],
    ['Marketing-Information Management', [
      'Conduct an environmental scan to obtain business information',
      'Monitor internal records for business information',
      'Interpret statistical findings',
      'Describe current business trends',
    ]],
    ['Market Planning', [
      'Conduct an environmental scan to obtain business information',
      'Describe current business trends',
      'Monitor internal records for business information',
      'Assess information needs',
    ]],
    ['Customer Relations', [
      'Explain the nature of positive customer relations',
      'Handle customer/client complaints',
      'Build and maintain relationships with customers',
      'Discuss the nature of customer relationship management',
    ]],
    ['Product/Service Management', [
      'Describe types of business models',
      'Identify quality-control measures',
      'Explain the concept of production',
      'Describe crucial elements of a quality culture',
    ]],
  ]],

  ['Business Services Marketing Series', 'cluster-marketing', [
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
      'Adapt written correspondence to targeted audiences',
    ]],
    ['Selling', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Provide legitimate responses to inquiries',
      'Employ communication styles appropriate to target audience',
    ]],
    ['Customer Relations', [
      'Explain the nature of positive customer relations',
      'Handle customer/client complaints',
      'Build and maintain relationships with customers',
      'Discuss the nature of customer relationship management',
    ]],
    ['Promotion', [
      'Employ communication styles appropriate to target audience',
      'Adapt written correspondence to targeted audiences',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Market Planning', [
      'Conduct an environmental scan to obtain business information',
      'Describe current business trends',
      'Monitor internal records for business information',
      'Assess information needs',
    ]],
    ['Marketing-Information Management', [
      'Conduct an environmental scan to obtain business information',
      'Interpret statistical findings',
      'Describe current business trends',
      'Monitor internal records for business information',
    ]],
    ['Product/Service Management', [
      'Describe types of business models',
      'Identify quality-control measures',
      'Explain the concept of production',
      'Describe crucial elements of a quality culture',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Write professional e-mails',
      'Choose appropriate channel for workplace communication',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Identify factors affecting a business\'s profit',
      'Draw conclusions based on information analysis',
      'Apply information to accomplish a task',
    ]],
  ]],

  ['Apparel and Accessories Series', 'cluster-marketing', [
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
      'Adapt written correspondence to targeted audiences',
    ]],
    ['Selling', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Provide legitimate responses to inquiries',
      'Employ communication styles appropriate to target audience',
    ]],
    ['Customer Relations', [
      'Explain the nature of positive customer relations',
      'Handle customer/client complaints',
      'Build and maintain relationships with customers',
      'Accommodate special needs/specific requests of customers',
    ]],
    ['Product/Service Management', [
      'Describe types of business models',
      'Identify quality-control measures',
      'Explain the concept of production',
      'Describe crucial elements of a quality culture',
    ]],
    ['Promotion', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Adapt written correspondence to targeted audiences',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Market Planning', [
      'Conduct an environmental scan to obtain business information',
      'Describe current business trends',
      'Monitor internal records for business information',
      'Assess information needs',
    ]],
    ['Marketing-Information Management', [
      'Conduct an environmental scan to obtain business information',
      'Interpret statistical findings',
      'Describe current business trends',
      'Monitor internal records for business information',
    ]],
    ['Channel Management', [
      'Explain the concept of supply chain',
      'Explain the benefits of supply chain collaboration',
      'Explain the nature and scope of purchasing',
      'Select vendors',
    ]],
    ['Pricing', [
      'Describe the functions of prices in markets',
      'Explain the principles of supply and demand',
      'Identify factors affecting a business\'s profit',
      'Explain the concept of competition',
    ]],
  ]],

  ['Automotive Services Marketing Series', 'cluster-marketing', [
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
      'Adapt written correspondence to targeted audiences',
    ]],
    ['Selling', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Provide legitimate responses to inquiries',
      'Employ communication styles appropriate to target audience',
    ]],
    ['Customer Relations', [
      'Explain the nature of positive customer relations',
      'Handle customer/client complaints',
      'Build and maintain relationships with customers',
      'Discuss the nature of customer relationship management',
    ]],
    ['Product/Service Management', [
      'Describe types of business models',
      'Identify quality-control measures',
      'Explain the concept of production',
      'Describe crucial elements of a quality culture',
    ]],
    ['Promotion', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Adapt written correspondence to targeted audiences',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Market Planning', [
      'Conduct an environmental scan to obtain business information',
      'Describe current business trends',
      'Monitor internal records for business information',
      'Assess information needs',
    ]],
    ['Marketing-Information Management', [
      'Conduct an environmental scan to obtain business information',
      'Interpret statistical findings',
      'Describe current business trends',
      'Monitor internal records for business information',
    ]],
    ['Pricing', [
      'Describe the functions of prices in markets',
      'Explain the principles of supply and demand',
      'Identify factors affecting a business\'s profit',
      'Explain the concept of competition',
    ]],
    ['Operations', [
      'Explain the nature of operations',
      'Explain the nature of overhead/operating costs',
      'Maintain a safe work environment',
      'Streamline work processes',
    ]],
  ]],

  ['Principles of Marketing', 'cluster-marketing', [
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
      'Adapt written correspondence to targeted audiences',
    ]],
    ['Market Planning', [
      'Conduct an environmental scan to obtain business information',
      'Describe current business trends',
      'Monitor internal records for business information',
      'Assess information needs',
    ]],
    ['Marketing-Information Management', [
      'Conduct an environmental scan to obtain business information',
      'Interpret statistical findings',
      'Describe current business trends',
      'Monitor internal records for business information',
    ]],
    ['Product/Service Management', [
      'Describe types of business models',
      'Identify quality-control measures',
      'Explain the concept of production',
      'Describe crucial elements of a quality culture',
    ]],
    ['Pricing', [
      'Describe the functions of prices in markets',
      'Explain the principles of supply and demand',
      'Identify factors affecting a business\'s profit',
      'Explain the concept of competition',
    ]],
    ['Promotion', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Adapt written correspondence to targeted audiences',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Channel Management', [
      'Explain the concept of supply chain',
      'Explain the benefits of supply chain collaboration',
      'Explain the nature and scope of purchasing',
      'Select vendors',
    ]],
    ['Selling', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Provide legitimate responses to inquiries',
      'Employ communication styles appropriate to target audience',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Write professional e-mails',
      'Choose appropriate channel for workplace communication',
    ]],
    ['Economics', [
      'Explain the principles of supply and demand',
      'Describe the functions of prices in markets',
      'Explain the concept of competition',
      'Identify factors affecting a business\'s profit',
    ]],
    ['Customer Relations', [
      'Explain the nature of positive customer relations',
      'Handle customer/client complaints',
      'Build and maintain relationships with customers',
      'Discuss the nature of customer relationship management',
    ]],
  ]],

  ['Marketing Management TDM', 'cluster-marketing', [
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
      'Adapt written correspondence to targeted audiences',
    ]],
    ['Strategic Management', [
      'Explain how organizations adapt to today\'s markets',
      'Describe factors that affect the business environment',
      'Discuss the global environment in which businesses operate',
      'Explain the nature of business ethics',
    ]],
    ['Market Planning', [
      'Conduct an environmental scan to obtain business information',
      'Describe current business trends',
      'Monitor internal records for business information',
      'Assess information needs',
    ]],
    ['Marketing-Information Management', [
      'Conduct an environmental scan to obtain business information',
      'Interpret statistical findings',
      'Describe current business trends',
      'Monitor internal records for business information',
    ]],
    ['Product/Service Management', [
      'Describe types of business models',
      'Identify quality-control measures',
      'Explain the concept of production',
      'Describe crucial elements of a quality culture',
    ]],
    ['Promotion', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Adapt written correspondence to targeted audiences',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Pricing', [
      'Describe the functions of prices in markets',
      'Explain the principles of supply and demand',
      'Identify factors affecting a business\'s profit',
      'Explain the concept of competition',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Make oral presentations',
      'Defend ideas objectively',
      'Participate in group discussions',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Draw conclusions based on information analysis',
      'Translate research findings into actionable business recommendations',
      'Identify factors affecting a business\'s profit',
    ]],
    ['Customer Relations', [
      'Explain the nature of positive customer relations',
      'Handle customer/client complaints',
      'Build and maintain relationships with customers',
      'Discuss the nature of customer relationship management',
    ]],
  ]],

  ['Integrated Marketing Campaign Event', 'cluster-marketing', [
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
      'Adapt written correspondence to targeted audiences',
    ]],
    ['Promotion', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Adapt written correspondence to targeted audiences',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Market Planning', [
      'Conduct an environmental scan to obtain business information',
      'Describe current business trends',
      'Monitor internal records for business information',
      'Assess information needs',
    ]],
    ['Marketing-Information Management', [
      'Conduct an environmental scan to obtain business information',
      'Interpret statistical findings',
      'Describe current business trends',
      'Monitor internal records for business information',
    ]],
    ['Communications', [
      'Make oral presentations',
      'Write executive summaries',
      'Write persuasive messages',
      'Employ communication styles appropriate to target audience',
    ]],
    ['Customer Relations', [
      'Explain the nature of positive customer relations',
      'Build and maintain relationships with customers',
      'Discuss the nature of customer relationship management',
      'Determine ways of reinforcing company image through employee performance',
    ]],
    ['Product/Service Management', [
      'Describe types of business models',
      'Identify quality-control measures',
      'Explain the concept of production',
      'Describe crucial elements of a quality culture',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Identify factors affecting a business\'s profit',
      'Draw conclusions based on information analysis',
      'Apply information to accomplish a task',
    ]],
    ['Project Management', [
      'Explain the nature of project management',
      'Plan project',
      'Develop project plan',
      'Evaluate project success',
    ]],
  ]],

  ['Integrated Marketing Campaign Product', 'cluster-marketing', [
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
      'Adapt written correspondence to targeted audiences',
    ]],
    ['Promotion', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Adapt written correspondence to targeted audiences',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Market Planning', [
      'Conduct an environmental scan to obtain business information',
      'Describe current business trends',
      'Monitor internal records for business information',
      'Assess information needs',
    ]],
    ['Marketing-Information Management', [
      'Conduct an environmental scan to obtain business information',
      'Interpret statistical findings',
      'Describe current business trends',
      'Monitor internal records for business information',
    ]],
    ['Communications', [
      'Make oral presentations',
      'Write executive summaries',
      'Write persuasive messages',
      'Employ communication styles appropriate to target audience',
    ]],
    ['Product/Service Management', [
      'Describe types of business models',
      'Identify quality-control measures',
      'Explain the concept of production',
      'Describe crucial elements of a quality culture',
    ]],
    ['Pricing', [
      'Describe the functions of prices in markets',
      'Explain the principles of supply and demand',
      'Identify factors affecting a business\'s profit',
      'Explain the concept of competition',
    ]],
    ['Project Management', [
      'Explain the nature of project management',
      'Plan project',
      'Develop project plan',
      'Evaluate project success',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Identify factors affecting a business\'s profit',
      'Draw conclusions based on information analysis',
      'Translate research findings into actionable business recommendations',
    ]],
    ['Channel Management', [
      'Explain the concept of supply chain',
      'Explain the benefits of supply chain collaboration',
      'Explain the nature and scope of purchasing',
      'Select vendors',
    ]],
  ]],

  ['Integrated Marketing Campaign Service', 'cluster-marketing', [
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
      'Adapt written correspondence to targeted audiences',
    ]],
    ['Promotion', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Adapt written correspondence to targeted audiences',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Market Planning', [
      'Conduct an environmental scan to obtain business information',
      'Describe current business trends',
      'Monitor internal records for business information',
      'Assess information needs',
    ]],
    ['Marketing-Information Management', [
      'Conduct an environmental scan to obtain business information',
      'Interpret statistical findings',
      'Describe current business trends',
      'Monitor internal records for business information',
    ]],
    ['Communications', [
      'Make oral presentations',
      'Write executive summaries',
      'Write persuasive messages',
      'Employ communication styles appropriate to target audience',
    ]],
    ['Product/Service Management', [
      'Describe types of business models',
      'Identify quality-control measures',
      'Explain the concept of production',
      'Describe crucial elements of a quality culture',
    ]],
    ['Pricing', [
      'Describe the functions of prices in markets',
      'Explain the principles of supply and demand',
      'Identify factors affecting a business\'s profit',
      'Explain the concept of competition',
    ]],
    ['Project Management', [
      'Explain the nature of project management',
      'Plan project',
      'Develop project plan',
      'Evaluate project success',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Identify factors affecting a business\'s profit',
      'Draw conclusions based on information analysis',
      'Translate research findings into actionable business recommendations',
    ]],
    ['Customer Relations', [
      'Explain the nature of positive customer relations',
      'Handle customer/client complaints',
      'Build and maintain relationships with customers',
      'Discuss the nature of customer relationship management',
    ]],
  ]],

  ['Professional Selling', 'cluster-marketing', [
    ['Selling', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Provide legitimate responses to inquiries',
      'Employ communication styles appropriate to target audience',
    ]],
    ['Customer Relations', [
      'Explain the nature of positive customer relations',
      'Handle customer/client complaints',
      'Build and maintain relationships with customers',
      'Discuss the nature of customer relationship management',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Make oral presentations',
      'Employ communication styles appropriate to target audience',
    ]],
    ['Emotional Intelligence', [
      'Demonstrate active listening skills',
      'Interpret others\' nonverbal cues',
      'Defend ideas objectively',
      'Participate in problem-solving groups',
    ]],
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Adapt written correspondence to targeted audiences',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Product/Service Management', [
      'Describe types of business models',
      'Identify quality-control measures',
      'Explain the concept of production',
      'Describe crucial elements of a quality culture',
    ]],
    ['Promotion', [
      'Employ communication styles appropriate to target audience',
      'Adapt written correspondence to targeted audiences',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Identify factors affecting a business\'s profit',
      'Draw conclusions based on information analysis',
      'Apply information to accomplish a task',
    ]],
    ['Professional Development', [
      'Make oral presentations',
      'Explain the nature of effective verbal communications',
      'Select and utilize appropriate formats for professional writing',
      'Participate in a staff meeting',
    ]],
  ]],

  ['Sales Project', 'cluster-marketing', [
    ['Selling', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Provide legitimate responses to inquiries',
      'Employ communication styles appropriate to target audience',
    ]],
    ['Customer Relations', [
      'Explain the nature of positive customer relations',
      'Handle customer/client complaints',
      'Build and maintain relationships with customers',
      'Discuss the nature of customer relationship management',
    ]],
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Adapt written correspondence to targeted audiences',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Make oral presentations',
      'Employ communication styles appropriate to target audience',
    ]],
    ['Promotion', [
      'Employ communication styles appropriate to target audience',
      'Adapt written correspondence to targeted audiences',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Identify factors affecting a business\'s profit',
      'Draw conclusions based on information analysis',
      'Apply information to accomplish a task',
    ]],
    ['Professional Development', [
      'Make oral presentations',
      'Explain the nature of effective verbal communications',
      'Select and utilize appropriate formats for professional writing',
      'Participate in a staff meeting',
    ]],
    ['Project Management', [
      'Explain the nature of project management',
      'Plan project',
      'Develop project plan',
      'Evaluate project success',
    ]],
  ]],

  ['Community Awareness Project', 'cluster-marketing', [
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
      'Adapt written correspondence to targeted audiences',
    ]],
    ['Promotion', [
      'Employ communication styles appropriate to target audience',
      'Adapt written correspondence to targeted audiences',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Communications', [
      'Make oral presentations',
      'Write persuasive messages',
      'Write informational messages',
      'Adapt written correspondence to targeted audiences',
    ]],
    ['Project Management', [
      'Explain the nature of project management',
      'Plan project',
      'Develop project plan',
      'Evaluate project success',
    ]],
    ['Customer Relations', [
      'Explain the nature of positive customer relations',
      'Build and maintain relationships with customers',
      'Determine ways of reinforcing company image through employee performance',
      'Identify company\'s brand promise',
    ]],
    ['Marketing-Information Management', [
      'Conduct an environmental scan to obtain business information',
      'Describe current business trends',
      'Interpret statistical findings',
      'Monitor internal records for business information',
    ]],
    ['Market Planning', [
      'Conduct an environmental scan to obtain business information',
      'Describe current business trends',
      'Assess information needs',
      'Monitor internal records for business information',
    ]],
  ]],

  // ── HOSPITALITY & TOURISM ─────────────────────────────────────────────────
  ['Hotel and Lodging Management Series', 'cluster-hospitality', [
    ['Operations', [
      'Explain the nature of operations',
      'Describe health and safety regulations in business',
      'Maintain a safe work environment',
      'Explain the nature of overhead/operating costs',
    ]],
    ['Customer Relations', [
      'Explain the nature of positive customer relations',
      'Handle customer/client complaints',
      'Build and maintain relationships with customers',
      'Explain the nature of guest recovery',
    ]],
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
      'Adapt written correspondence to targeted audiences',
    ]],
    ['Human Resources Management', [
      'Explain the nature of staff communication',
      'Choose appropriate channel for workplace communication',
      'Facilitate group discussions',
      'Participate in a staff meeting',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Identify factors affecting a business\'s profit',
      'Draw conclusions based on information analysis',
      'Explain the principles of data analysis',
    ]],
    ['Product/Service Management', [
      'Describe types of business models',
      'Identify quality-control measures',
      'Describe crucial elements of a quality culture',
      'Explain the concept of production',
    ]],
    ['Quality Management', [
      'Identify quality-control measures',
      'Utilize quality control methods at work',
      'Describe crucial elements of a quality culture',
      'Resolve problems with suppliers quality issues',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Write professional e-mails',
      'Choose appropriate channel for workplace communication',
    ]],
    ['Selling', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Provide legitimate responses to inquiries',
      'Employ communication styles appropriate to target audience',
    ]],
    ['Risk Management', [
      'Determine factors affecting business risk',
      'Explain routine security precautions',
      'Maintain a safe work environment',
      'Follow safety precautions',
    ]],
    ['Economics', [
      'Explain the principles of supply and demand',
      'Describe the functions of prices in markets',
      'Describe the economic impact of inflation on business',
      'Explain the concept of competition',
    ]],
  ]],

  ['Quick Serve Restaurant Management Series', 'cluster-hospitality', [
    ['Operations', [
      'Explain the nature of operations',
      'Describe health and safety regulations in business',
      'Maintain a safe work environment',
      'Explain the nature of overhead/operating costs',
    ]],
    ['Customer Relations', [
      'Explain the nature of positive customer relations',
      'Handle customer/client complaints',
      'Build and maintain relationships with customers',
      'Explain the nature of guest recovery',
    ]],
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
      'Adapt written correspondence to targeted audiences',
    ]],
    ['Human Resources Management', [
      'Explain the nature of staff communication',
      'Choose appropriate channel for workplace communication',
      'Facilitate group discussions',
      'Participate in a staff meeting',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Identify factors affecting a business\'s profit',
      'Draw conclusions based on information analysis',
      'Explain the principles of data analysis',
    ]],
    ['Product/Service Management', [
      'Describe types of business models',
      'Identify quality-control measures',
      'Describe crucial elements of a quality culture',
      'Explain the concept of production',
    ]],
    ['Quality Management', [
      'Identify quality-control measures',
      'Utilize quality control methods at work',
      'Describe crucial elements of a quality culture',
      'Resolve problems with suppliers quality issues',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Write professional e-mails',
      'Choose appropriate channel for workplace communication',
    ]],
    ['Risk Management', [
      'Determine factors affecting business risk',
      'Describe health and safety regulations in business',
      'Report noncompliance with business health and safety regulations',
      'Follow safety precautions',
    ]],
    ['Compliance', [
      'Describe health and safety regulations in business',
      'Report noncompliance with business health and safety regulations',
      'Follow established security procedures/policies',
      'Follow safety precautions',
    ]],
    ['Economics', [
      'Explain the principles of supply and demand',
      'Describe the functions of prices in markets',
      'Describe the economic impact of inflation on business',
      'Identify factors affecting a business\'s profit',
    ]],
  ]],

  ['Restaurant and Food Service Management Series', 'cluster-hospitality', [
    ['Operations', [
      'Explain the nature of operations',
      'Describe health and safety regulations in business',
      'Maintain a safe work environment',
      'Explain the nature of overhead/operating costs',
    ]],
    ['Customer Relations', [
      'Explain the nature of positive customer relations',
      'Handle customer/client complaints',
      'Build and maintain relationships with customers',
      'Explain the nature of guest recovery',
    ]],
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
      'Adapt written correspondence to targeted audiences',
    ]],
    ['Human Resources Management', [
      'Explain the nature of staff communication',
      'Choose appropriate channel for workplace communication',
      'Facilitate group discussions',
      'Participate in a staff meeting',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Identify factors affecting a business\'s profit',
      'Draw conclusions based on information analysis',
      'Explain the principles of data analysis',
    ]],
    ['Product/Service Management', [
      'Describe types of business models',
      'Identify quality-control measures',
      'Describe crucial elements of a quality culture',
      'Explain the concept of production',
    ]],
    ['Quality Management', [
      'Identify quality-control measures',
      'Utilize quality control methods at work',
      'Describe crucial elements of a quality culture',
      'Resolve problems with suppliers quality issues',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Write professional e-mails',
      'Choose appropriate channel for workplace communication',
    ]],
    ['Risk Management', [
      'Determine factors affecting business risk',
      'Describe health and safety regulations in business',
      'Report noncompliance with business health and safety regulations',
      'Follow safety precautions',
    ]],
    ['Compliance', [
      'Describe health and safety regulations in business',
      'Report noncompliance with business health and safety regulations',
      'Follow established security procedures/policies',
      'Follow safety precautions',
    ]],
  ]],

  ['Principles of Hospitality and Tourism', 'cluster-hospitality', [
    ['Operations', [
      'Explain the nature of operations',
      'Describe health and safety regulations in business',
      'Maintain a safe work environment',
      'Explain the nature of overhead/operating costs',
    ]],
    ['Customer Relations', [
      'Explain the nature of positive customer relations',
      'Handle customer/client complaints',
      'Build and maintain relationships with customers',
      'Explain the nature of guest recovery',
    ]],
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
      'Adapt written correspondence to targeted audiences',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Write professional e-mails',
      'Choose appropriate channel for workplace communication',
    ]],
    ['Economics', [
      'Explain the principles of supply and demand',
      'Describe the functions of prices in markets',
      'Describe the economic impact of inflation on business',
      'Identify factors affecting a business\'s profit',
    ]],
    ['Professional Development', [
      'Make oral presentations',
      'Explain the nature of effective verbal communications',
      'Select and utilize appropriate formats for professional writing',
      'Participate in a staff meeting',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Identify factors affecting a business\'s profit',
      'Draw conclusions based on information analysis',
      'Apply information to accomplish a task',
    ]],
    ['Product/Service Management', [
      'Describe types of business models',
      'Identify quality-control measures',
      'Describe crucial elements of a quality culture',
      'Explain the concept of production',
    ]],
  ]],

  ['Hospitality Services TDM', 'cluster-hospitality', [
    ['Operations', [
      'Explain the nature of operations',
      'Describe health and safety regulations in business',
      'Maintain a safe work environment',
      'Explain the nature of overhead/operating costs',
    ]],
    ['Customer Relations', [
      'Explain the nature of positive customer relations',
      'Handle customer/client complaints',
      'Build and maintain relationships with customers',
      'Explain the nature of guest recovery',
    ]],
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
      'Adapt written correspondence to targeted audiences',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Make oral presentations',
      'Defend ideas objectively',
    ]],
    ['Product/Service Management', [
      'Describe types of business models',
      'Identify quality-control measures',
      'Describe crucial elements of a quality culture',
      'Explain the concept of production',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Identify factors affecting a business\'s profit',
      'Draw conclusions based on information analysis',
      'Explain the principles of data analysis',
    ]],
    ['Quality Management', [
      'Identify quality-control measures',
      'Utilize quality control methods at work',
      'Describe crucial elements of a quality culture',
      'Resolve problems with suppliers quality issues',
    ]],
    ['Strategic Management', [
      'Explain how organizations adapt to today\'s markets',
      'Describe factors that affect the business environment',
      'Explain the nature of business ethics',
      'Explain the organizational design of businesses',
    ]],
  ]],

  ['Travel and Tourism TDM', 'cluster-hospitality', [
    ['Operations', [
      'Explain the nature of operations',
      'Explain the nature of overhead/operating costs',
      'Maintain a safe work environment',
      'Streamline work processes',
    ]],
    ['Customer Relations', [
      'Explain the nature of positive customer relations',
      'Handle customer/client complaints',
      'Build and maintain relationships with customers',
      'Explain the nature of guest recovery',
    ]],
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
      'Adapt written correspondence to targeted audiences',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Make oral presentations',
      'Defend ideas objectively',
    ]],
    ['Product/Service Management', [
      'Describe types of business models',
      'Identify quality-control measures',
      'Describe crucial elements of a quality culture',
      'Explain the concept of production',
    ]],
    ['Market Planning', [
      'Conduct an environmental scan to obtain business information',
      'Describe current business trends',
      'Discuss the impact of cultural and social environments on global trade',
      'Explain cultural considerations that impact global business relations',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Identify factors affecting a business\'s profit',
      'Draw conclusions based on information analysis',
      'Explain the principles of data analysis',
    ]],
    ['Strategic Management', [
      'Explain how organizations adapt to today\'s markets',
      'Discuss the global environment in which businesses operate',
      'Describe factors that affect the business environment',
      'Explain cultural considerations that impact global business relations',
    ]],
    ['Channel Management', [
      'Explain the concept of supply chain',
      'Explain the benefits of supply chain collaboration',
      'Explain the nature and scope of purchasing',
      'Select vendors',
    ]],
  ]],

  ['Hospitality and Tourism Operations Research', 'cluster-hospitality', [
    ['Operations', [
      'Explain the nature of operations',
      'Explain the nature of overhead/operating costs',
      'Streamline work processes',
      'Explain the nature of project management',
    ]],
    ['Strategic Management', [
      'Explain how organizations adapt to today\'s markets',
      'Describe factors that affect the business environment',
      'Discuss the global environment in which businesses operate',
      'Explain the organizational design of businesses',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Draw conclusions based on information analysis',
      'Translate research findings into actionable business recommendations',
      'Identify factors affecting a business\'s profit',
    ]],
    ['Marketing-Information Management', [
      'Conduct an environmental scan to obtain business information',
      'Interpret statistical findings',
      'Describe current business trends',
      'Monitor internal records for business information',
    ]],
    ['Project Management', [
      'Explain the nature of project management',
      'Plan project',
      'Develop project plan',
      'Evaluate project success',
    ]],
    ['Quality Management', [
      'Identify quality-control measures',
      'Utilize quality control methods at work',
      'Describe crucial elements of a quality culture',
      'Resolve problems with suppliers quality issues',
    ]],
    ['Communications', [
      'Write executive summaries',
      'Prepare simple written reports',
      'Write persuasive messages',
      'Select and utilize appropriate formats for professional writing',
    ]],
    ['Customer Relations', [
      'Explain the nature of positive customer relations',
      'Handle customer/client complaints',
      'Build and maintain relationships with customers',
      'Explain the nature of guest recovery',
    ]],
    ['Risk Management', [
      'Determine factors affecting business risk',
      'Explain routine security precautions',
      'Maintain a safe work environment',
      'Follow safety precautions',
    ]],
  ]],

  ['Hospitality and Tourism Professional Selling', 'cluster-hospitality', [
    ['Selling', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Provide legitimate responses to inquiries',
      'Employ communication styles appropriate to target audience',
    ]],
    ['Customer Relations', [
      'Explain the nature of positive customer relations',
      'Handle customer/client complaints',
      'Build and maintain relationships with customers',
      'Explain the nature of guest recovery',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Make oral presentations',
      'Employ communication styles appropriate to target audience',
    ]],
    ['Emotional Intelligence', [
      'Demonstrate active listening skills',
      'Interpret others\' nonverbal cues',
      'Defend ideas objectively',
      'Participate in problem-solving groups',
    ]],
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Adapt written correspondence to targeted audiences',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Product/Service Management', [
      'Describe types of business models',
      'Identify quality-control measures',
      'Describe crucial elements of a quality culture',
      'Explain the concept of production',
    ]],
    ['Professional Development', [
      'Make oral presentations',
      'Explain the nature of effective verbal communications',
      'Select and utilize appropriate formats for professional writing',
      'Participate in a staff meeting',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Identify factors affecting a business\'s profit',
      'Draw conclusions based on information analysis',
      'Apply information to accomplish a task',
    ]],
  ]],

  // ── SPORTS & ENTERTAINMENT MARKETING ─────────────────────────────────────
  ['Sports and Entertainment Marketing Series', 'cluster-sports', [
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
      'Adapt written correspondence to targeted audiences',
    ]],
    ['Promotion', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Adapt written correspondence to targeted audiences',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Selling', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Provide legitimate responses to inquiries',
      'Employ communication styles appropriate to target audience',
    ]],
    ['Customer Relations', [
      'Explain the nature of positive customer relations',
      'Handle customer/client complaints',
      'Build and maintain relationships with customers',
      'Discuss the nature of customer relationship management',
    ]],
    ['Product/Service Management', [
      'Describe types of business models',
      'Identify quality-control measures',
      'Explain the concept of production',
      'Describe crucial elements of a quality culture',
    ]],
    ['Market Planning', [
      'Conduct an environmental scan to obtain business information',
      'Describe current business trends',
      'Monitor internal records for business information',
      'Assess information needs',
    ]],
    ['Marketing-Information Management', [
      'Conduct an environmental scan to obtain business information',
      'Interpret statistical findings',
      'Describe current business trends',
      'Monitor internal records for business information',
    ]],
    ['Channel Management', [
      'Explain the concept of supply chain',
      'Explain the benefits of supply chain collaboration',
      'Explain the nature and scope of purchasing',
      'Select vendors',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Identify factors affecting a business\'s profit',
      'Draw conclusions based on information analysis',
      'Apply information to accomplish a task',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Make oral presentations',
      'Employ communication styles appropriate to target audience',
    ]],
  ]],

  ['Sports and Entertainment Marketing TDM', 'cluster-sports', [
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
      'Adapt written correspondence to targeted audiences',
    ]],
    ['Promotion', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Adapt written correspondence to targeted audiences',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Market Planning', [
      'Conduct an environmental scan to obtain business information',
      'Describe current business trends',
      'Monitor internal records for business information',
      'Assess information needs',
    ]],
    ['Marketing-Information Management', [
      'Conduct an environmental scan to obtain business information',
      'Interpret statistical findings',
      'Describe current business trends',
      'Monitor internal records for business information',
    ]],
    ['Product/Service Management', [
      'Describe types of business models',
      'Identify quality-control measures',
      'Explain the concept of production',
      'Describe crucial elements of a quality culture',
    ]],
    ['Strategic Management', [
      'Explain how organizations adapt to today\'s markets',
      'Describe factors that affect the business environment',
      'Discuss the global environment in which businesses operate',
      'Explain the nature of business ethics',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Draw conclusions based on information analysis',
      'Translate research findings into actionable business recommendations',
      'Identify factors affecting a business\'s profit',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Make oral presentations',
      'Defend ideas objectively',
      'Participate in group discussions',
    ]],
    ['Customer Relations', [
      'Explain the nature of positive customer relations',
      'Handle customer/client complaints',
      'Build and maintain relationships with customers',
      'Discuss the nature of customer relationship management',
    ]],
  ]],

  ['Sports and Entertainment Marketing Operations Research', 'cluster-sports', [
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
      'Adapt written correspondence to targeted audiences',
    ]],
    ['Strategic Management', [
      'Explain how organizations adapt to today\'s markets',
      'Describe factors that affect the business environment',
      'Discuss the global environment in which businesses operate',
      'Explain the nature of business ethics',
    ]],
    ['Marketing-Information Management', [
      'Conduct an environmental scan to obtain business information',
      'Interpret statistical findings',
      'Describe current business trends',
      'Monitor internal records for business information',
    ]],
    ['Operations', [
      'Explain the nature of operations',
      'Explain the nature of overhead/operating costs',
      'Streamline work processes',
      'Explain the nature of project management',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Draw conclusions based on information analysis',
      'Translate research findings into actionable business recommendations',
      'Identify factors affecting a business\'s profit',
    ]],
    ['Project Management', [
      'Explain the nature of project management',
      'Plan project',
      'Develop project plan',
      'Evaluate project success',
    ]],
    ['Communications', [
      'Write executive summaries',
      'Prepare simple written reports',
      'Write persuasive messages',
      'Select and utilize appropriate formats for professional writing',
    ]],
    ['Market Planning', [
      'Conduct an environmental scan to obtain business information',
      'Describe current business trends',
      'Monitor internal records for business information',
      'Assess information needs',
    ]],
  ]],

  // ── BUYING, MERCHANDISING & RETAIL ────────────────────────────────────────
  ['Retail Merchandising Series', 'cluster-retail', [
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
      'Adapt written correspondence to targeted audiences',
    ]],
    ['Channel Management', [
      'Explain the concept of supply chain',
      'Explain the benefits of supply chain collaboration',
      'Explain the nature and scope of purchasing',
      'Select vendors',
    ]],
    ['Product/Service Management', [
      'Describe types of business models',
      'Identify quality-control measures',
      'Explain the concept of production',
      'Describe crucial elements of a quality culture',
    ]],
    ['Pricing', [
      'Describe the functions of prices in markets',
      'Explain the principles of supply and demand',
      'Identify factors affecting a business\'s profit',
      'Explain the concept of competition',
    ]],
    ['Selling', [
      'Explain the nature of effective verbal communications',
      'Demonstrate active listening skills',
      'Provide legitimate responses to inquiries',
      'Employ communication styles appropriate to target audience',
    ]],
    ['Customer Relations', [
      'Explain the nature of positive customer relations',
      'Handle customer/client complaints',
      'Build and maintain relationships with customers',
      'Discuss the nature of customer relationship management',
    ]],
    ['Operations', [
      'Explain the nature of operations',
      'Explain the nature of overhead/operating costs',
      'Maintain a safe work environment',
      'Streamline work processes',
    ]],
    ['Marketing-Information Management', [
      'Conduct an environmental scan to obtain business information',
      'Interpret statistical findings',
      'Describe current business trends',
      'Monitor internal records for business information',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Identify factors affecting a business\'s profit',
      'Draw conclusions based on information analysis',
      'Apply information to accomplish a task',
    ]],
    ['Promotion', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Adapt written correspondence to targeted audiences',
      'Distinguish between using social media for business and personal purposes',
    ]],
  ]],

  ['Food Marketing Series', 'cluster-retail', [
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
      'Adapt written correspondence to targeted audiences',
    ]],
    ['Channel Management', [
      'Explain the concept of supply chain',
      'Explain the benefits of supply chain collaboration',
      'Explain the nature and scope of purchasing',
      'Select vendors',
    ]],
    ['Product/Service Management', [
      'Describe types of business models',
      'Identify quality-control measures',
      'Explain the concept of production',
      'Describe crucial elements of a quality culture',
    ]],
    ['Pricing', [
      'Describe the functions of prices in markets',
      'Explain the principles of supply and demand',
      'Identify factors affecting a business\'s profit',
      'Explain the concept of competition',
    ]],
    ['Operations', [
      'Explain the nature of operations',
      'Describe health and safety regulations in business',
      'Maintain a safe work environment',
      'Explain the nature of overhead/operating costs',
    ]],
    ['Marketing-Information Management', [
      'Conduct an environmental scan to obtain business information',
      'Interpret statistical findings',
      'Describe current business trends',
      'Monitor internal records for business information',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Identify factors affecting a business\'s profit',
      'Draw conclusions based on information analysis',
      'Apply information to accomplish a task',
    ]],
    ['Customer Relations', [
      'Explain the nature of positive customer relations',
      'Handle customer/client complaints',
      'Build and maintain relationships with customers',
      'Discuss the nature of customer relationship management',
    ]],
    ['Promotion', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Adapt written correspondence to targeted audiences',
      'Distinguish between using social media for business and personal purposes',
    ]],
    ['Compliance', [
      'Describe health and safety regulations in business',
      'Report noncompliance with business health and safety regulations',
      'Follow established security procedures/policies',
      'Follow safety precautions',
    ]],
  ]],

  ['Buying and Merchandising TDM', 'cluster-retail', [
    ['Marketing', [
      'Employ communication styles appropriate to target audience',
      'Describe the impact of a person\'s social media brand on organizational objectives',
      'Distinguish between using social media for business and personal purposes',
      'Adapt written correspondence to targeted audiences',
    ]],
    ['Channel Management', [
      'Explain the concept of supply chain',
      'Explain the benefits of supply chain collaboration',
      'Explain the nature and scope of purchasing',
      'Select vendors',
    ]],
    ['Product/Service Management', [
      'Describe types of business models',
      'Identify quality-control measures',
      'Explain the concept of production',
      'Describe crucial elements of a quality culture',
    ]],
    ['Pricing', [
      'Describe the functions of prices in markets',
      'Explain the principles of supply and demand',
      'Identify factors affecting a business\'s profit',
      'Explain the concept of competition',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Identify factors affecting a business\'s profit',
      'Draw conclusions based on information analysis',
      'Apply information to accomplish a task',
    ]],
    ['Marketing-Information Management', [
      'Conduct an environmental scan to obtain business information',
      'Interpret statistical findings',
      'Describe current business trends',
      'Monitor internal records for business information',
    ]],
    ['Operations', [
      'Explain the nature of operations',
      'Explain the nature of overhead/operating costs',
      'Streamline work processes',
      'Explain the concept of supply chain',
    ]],
    ['Strategic Management', [
      'Explain how organizations adapt to today\'s markets',
      'Describe factors that affect the business environment',
      'Discuss the global environment in which businesses operate',
      'Explain the nature of business ethics',
    ]],
    ['Communications', [
      'Explain the nature of effective verbal communications',
      'Make oral presentations',
      'Defend ideas objectively',
      'Participate in group discussions',
    ]],
  ]],

  ['Buying and Merchandising Operations Research', 'cluster-retail', [
    ['Channel Management', [
      'Explain the concept of supply chain',
      'Explain the benefits of supply chain collaboration',
      'Explain the nature and scope of purchasing',
      'Select vendors',
    ]],
    ['Product/Service Management', [
      'Describe types of business models',
      'Identify quality-control measures',
      'Explain the concept of production',
      'Describe crucial elements of a quality culture',
    ]],
    ['Operations', [
      'Explain the nature of operations',
      'Explain the nature of overhead/operating costs',
      'Streamline work processes',
      'Explain the concept of supply chain',
    ]],
    ['Financial Analysis', [
      'Interpret statistical findings',
      'Draw conclusions based on information analysis',
      'Translate research findings into actionable business recommendations',
      'Identify factors affecting a business\'s profit',
    ]],
    ['Marketing-Information Management', [
      'Conduct an environmental scan to obtain business information',
      'Interpret statistical findings',
      'Describe current business trends',
      'Monitor internal records for business information',
    ]],
    ['Strategic Management', [
      'Explain how organizations adapt to today\'s markets',
      'Describe factors that affect the business environment',
      'Discuss the global environment in which businesses operate',
      'Explain the nature of business ethics',
    ]],
    ['Project Management', [
      'Explain the nature of project management',
      'Plan project',
      'Develop project plan',
      'Evaluate project success',
    ]],
    ['Communications', [
      'Write executive summaries',
      'Prepare simple written reports',
      'Write persuasive messages',
      'Select and utilize appropriate formats for professional writing',
    ]],
    ['Pricing', [
      'Describe the functions of prices in markets',
      'Explain the principles of supply and demand',
      'Identify factors affecting a business\'s profit',
      'Explain the concept of competition',
    ]],
  ]],
];

// ─── BUILD IAs and KPIs from RAW data ───────────────────────────────────────

// Deduplicate KPIs by statement
const kpiMap = new Map<string, KpiData>();

function getOrCreateKpi(statement: string): string {
  const id = kpiId(statement);
  if (!kpiMap.has(id)) {
    kpiMap.set(id, { externalId: id, statement, articleIds: [] });
  }
  return id;
}

export const ALL_IAS: IaData[] = [];

for (const [eventName, clusterId, ias] of RAW) {
  const evtId = eventExternalId(eventName);
  for (const [iaName, kpiStatements] of ias) {
    const kpiIds = kpiStatements.map(getOrCreateKpi);
    ALL_IAS.push({
      externalId: iaId(eventName, iaName),
      name: iaName,
      eventId: evtId,
      clusterId,
      kpiIds,
    });
  }
}

export const ALL_KPIS: KpiData[] = Array.from(kpiMap.values());
