import React, { useState, useEffect } from 'react';
import {
  Zap,
  Globe,
  ShieldAlert,
  ArrowDown,
  ChevronRight,
  ChevronDown,
  Sparkles,
  BookOpen,
  GitBranch,
  Sun,
  Moon,
  Coffee,
  Link2,
  X,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Minus,
  HelpCircle,
  Info,
  SlidersHorizontal
} from 'lucide-react';

// Static JSON dataset powering EcoDomino (100% offline, zero backend required)
const STORIES = [
  {
    id: 'ai-grid',
    title: 'AI Data Centers & The Power Grid',
    shortTitle: 'AI & Power Grid',
    category: 'Energy Transition',
    readTime: '4 min read',
    icon: 'zap',
    subtitle:
      'Why booming artificial intelligence demand is colliding with clean energy targets, aging transmission lines, and household electricity bills.',
    quietIncentive:
      'Regulated investor-owned utilities typically earn a guaranteed profit margin (return on equity) on capital they spend building new power plants and transmission lines—not on helping customers save electricity.',
    jargon: {
      rate_base: {
        label: 'rate-base expansion',
        def: 'When a regulated utility builds new infrastructure (substations, gas plants, poles), the cost is added to its "rate base"—the total asset value on which regulators guarantee a fixed profit percentage paid by ratepayers.'
      },
      grid_curtailment: {
        label: 'grid curtailment',
        def: 'Deliberately shutting down wind or solar farms even when the sun is shining or wind is blowing, because local power lines cannot carry the extra electricity to where it is needed.'
      },
      peaker_plants: {
        label: 'peaker plants',
        def: 'Expensive, rarely used natural gas power plants that switch on only during extreme heat waves or sudden surges in demand, often locking in higher carbon emissions for decades.'
      }
    },
    article: [
      'After two decades of nearly flat electricity demand in the United States and Europe, the sudden boom in artificial intelligence has flipped the script overnight. A single hyperscale AI data center can draw as much power as 100,000 homes—and it needs that electricity 24 hours a day, with zero tolerance for flickers.',
      'In theory, tech giants have pledged to match every megawatt-hour with renewable energy. In practice, wind and solar face bottlenecks. Because building long-distance transmission lines takes seven to ten years, grids frequently suffer from {{grid_curtailment}}—wasting clean power in rural areas while urban data center hubs scramble for reliable supply.',
      'To bridge the gap, regional utilities are proposing {{rate_base}} on a historic scale: delaying the retirement of coal units and fast-tracking new natural gas {{peaker_plants}}. Because the infrastructure cost is spread across every customer on the grid, households end up quietly financing the physical backbone of the AI boom through higher monthly delivery charges.',
      'The result is a quiet political-economy collision: cities that want the tax revenue and tech prestige of data centers must decide whether regular families—or Big Tech itself—should absorb the cost of keeping the lights on.'
    ],
    whatIfToggles: [
      {
        id: 'clean_247',
        label: 'Mandate 100% 24/7 Clean Energy',
        description: 'Require new data centers to match power hourly with carbon-free sources.',
        badge: 'Policy Shock'
      },
      {
        id: 'remove_cap',
        label: 'Remove Utility Rate-Cap',
        description: 'Let utilities pass grid upgrade costs directly onto household bills faster.',
        badge: 'Pricing Rule'
      }
    ],
    rippleChain: [
      {
        step: 'Trigger',
        title: 'Hyperscale AI Cluster Approved',
        summary: 'Tech firms sign contracts for 500MW of round-the-clock power.',
        why: 'Training frontier AI models requires dense racks of GPUs running continuously, creating an immediate spike in local baseload demand.',
        example: 'Northern Virginia and Ireland have both seen data centers grow to consume over 20% of regional electricity.',
        breaker: 'Strict moratoriums on new grid connections until transmission upgrades are finished.',
        overrides: {
          clean_247: {
            summary: 'Tech firms must fund nuclear restarts, geothermal, and giant battery banks.',
            why: 'Without access to fossil backup, hyperscalers must pay a steep premium for firm, carbon-free power around the clock.'
          }
        }
      },
      {
        step: '1st-Order Effect',
        title: 'Utilities Delay Fossil Retirements',
        summary: 'Aging gas and coal plants stay open years past schedule.',
        why: 'Grid operators fear blackouts during summer peaks and prioritize immediate reliability over long-term climate pledges.',
        example: 'Multiple Midwestern utilities pushed back coal plant closures specifically to serve incoming data center loads.',
        breaker: 'Rapid deployment of grid-scale lithium-iron-phosphate (LFP) batteries.',
        overrides: {
          clean_247: {
            title: 'Surge in Firm Clean-Tech Orders',
            summary: 'Nuclear restarts and long-duration storage attract billions in tech capital.',
            why: 'Big Tech uses its massive balance sheet to underwrite first-of-a-kind clean energy projects.'
          },
          remove_cap: {
            title: 'Accelerated Grid Spending Spree',
            summary: 'Utilities fast-track expensive new gas peaker plants and substations.',
            why: 'With rate caps lifted, utilities face less regulatory pushback when recovering capital costs immediately.'
          }
        }
      },
      {
        step: '2nd-Order Effect',
        title: 'Wholesale Power Prices Rise',
        summary: 'Competition for scarce grid capacity drives up auction prices.',
        why: 'In wholesale capacity markets, the most expensive plant needed to meet peak demand sets the clearing price for everyone.',
        example: 'PJM capacity auction prices jumped dramatically in 2024–2025 amid rising load forecasts and tight supply.',
        breaker: 'Special "large-load tariffs" that force data centers to pay for dedicated generation.',
        overrides: {
          remove_cap: {
            summary: 'Monthly household bills jump 12–18% within a year.',
            why: 'Delivery fees climb immediately to fund substation and peaker plant construction.'
          }
        }
      },
      {
        step: '3rd-Order Hidden Effect',
        title: 'Voter Backlash Against Green Mandates',
        summary: 'Households blame climate policies for higher electricity bills.',
        why: 'When bills rise, voters rarely distinguish between AI load growth, utility profit margins, and renewable subsidies.',
        example: 'Local political campaigns increasingly target both data center tax breaks and state renewable mandates simultaneously.',
        breaker: 'Transparent utility billing showing exactly how much cost comes from industrial load vs. clean energy.',
        overrides: {
          clean_247: {
            title: 'Clean Tech Costs Fall for Everyone Else',
            summary: 'Big Tech absorbs the early-adopter cost curve of next-gen nuclear and storage.',
            why: 'Just as early subsidies lowered solar costs, hyperscaler demand accelerates manufacturing scale.'
          }
        }
      }
    ],
    stakeholders: [
      {
        name: 'Regulated Utilities',
        role: 'Build & operate grid assets',
        baseStatus: 'win',
        baseReason: 'More substations and power plants expand their guaranteed profit base.',
        overrides: {
          remove_cap: {
            status: 'win',
            reason: 'Faster cost recovery boosts short-term earnings and reduces regulatory friction.'
          }
        }
      },
      {
        name: 'Household Ratepayers',
        role: 'Monthly electric bill payers',
        baseStatus: 'pay',
        baseReason: 'Shared transmission upgrades raise fixed monthly delivery charges.',
        overrides: {
          remove_cap: {
            status: 'pay',
            reason: 'Absorb immediate bill spikes with fewer regulatory protections.'
          },
          clean_247: {
            status: 'mixed',
            reason: 'Short-term tightness persists, but Big Tech bears more of the new-build cost.'
          }
        }
      },
      {
        name: 'Fossil Gas Producers',
        role: 'Supply peaker plants',
        baseStatus: 'win',
        baseReason: 'Data center reliability needs lock in decades of gas demand.',
        overrides: {
          clean_247: {
            status: 'pay',
            reason: 'Loses lucrative long-term data center supply contracts to clean firm power.'
          }
        }
      },
      {
        name: 'Next-Gen Clean Tech',
        role: 'Nuclear, geothermal, storage',
        baseStatus: 'mixed',
        baseReason: 'Strong interest, but gas remains cheaper and faster to permit today.',
        overrides: {
          clean_247: {
            status: 'win',
            reason: 'Massive guaranteed contracts unlock financing for commercial scale.'
          }
        }
      }
    ],
    quiz: {
      question:
        'Suppose a state waives property taxes for a massive AI data center without requiring it to pay upfront for grid upgrades. What is most likely to happen 12 months later?',
      options: [
        'Household electricity bills drop due to economies of scale.',
        'The utility proposes a rate hike across all customers to fund new substations.',
        'Wind and solar farms automatically double their output overnight.'
      ],
      correctIndex: 1,
      explanation:
        'Because grid upgrades are typically socialized across the entire rate base, inviting massive new demand without dedicated "large-load" cost allocation pushes upgrade expenses onto everyday households and small businesses.'
    }
  },
  {
    id: 'ev-minerals',
    title: 'Critical Minerals & The EV Trade War',
    shortTitle: 'EV & Minerals',
    category: 'Geopolitics & Trade',
    readTime: '4 min read',
    icon: 'globe',
    subtitle:
      'How rare earth export controls, tariffs, and clean-tech subsidies reshape supply chains—creating surprising winners and losers.',
    quietIncentive:
      'Domestic automakers and unions lobby for high tariffs to buy time to retool factories—even if higher tariffs slow overall EV adoption and raise sticker prices for buyers.',
    jargon: {
      export_controls: {
        label: 'export controls',
        def: 'Government restrictions limiting where strategic raw materials (like gallium, graphite, or rare earth magnets) can be shipped, used as geopolitical leverage during trade disputes.'
      },
      carbon_leakage: {
        label: 'carbon leakage',
        def: 'When strict environmental rules or tariffs in one country cause emissions-intensive manufacturing to simply relocate to a country with looser rules—resulting in no net drop in global emissions.'
      },
      subsidy_war: {
        label: 'subsidy war',
        def: 'A race between rival governments to hand out tax credits and grants so that battery factories and clean-tech jobs land inside their own borders.'
      }
    },
    article: [
      'A century ago, global energy power meant controlling oil straits. Today, it increasingly means controlling the chemical refining of lithium, cobalt, graphite, and rare earth elements. While mining happens on every continent, the vast majority of battery-grade refining is concentrated in China.',
      'When Western governments launched a {{subsidy_war}} and slapped steep tariffs on imported electric vehicles and solar panels, the goal was clear: reshore manufacturing jobs and reduce strategic vulnerability. In response, rival capitals threatened {{export_controls}} on key mineral inputs needed for defense and clean-tech motors.',
      'Trade barriers, however, rarely stay neat. Higher domestic EV prices mean drivers keep older gasoline cars longer—slowing decarbonization in the short term. Meanwhile, manufacturers sometimes reroute components through third countries, creating {{carbon_leakage}} as processing shifts to jurisdictions with dirtier grids and weaker labor standards.',
      'In the middle sit resource-rich developing nations, suddenly courted by both sides and gaining rare leverage to demand local processing factories rather than simply exporting raw ore.'
    ],
    whatIfToggles: [
      {
        id: 'double_tariff',
        label: 'Double Tariffs on EVs & Solar',
        description: 'Raise import duties dramatically to shield domestic factories.',
        badge: 'Trade Barrier'
      },
      {
        id: 'fast_mining',
        label: 'Fast-Track Domestic Mining',
        description: 'Cut permitting timelines for local lithium and copper mines in half.',
        badge: 'Permitting Reform'
      }
    ],
    rippleChain: [
      {
        step: 'Trigger',
        title: 'Tariffs & Export Controls Escalate',
        summary: 'Major economies restrict clean-tech imports and critical mineral flows.',
        why: 'Energy security and industrial jobs become top national security priorities.',
        example: 'Sweeping tariffs on imported EVs, batteries, and solar cells paired with restrictions on graphite and gallium.',
        breaker: 'Allied trade pacts that pool mineral refining standards and share tax credits.',
        overrides: {
          double_tariff: {
            summary: 'Imported EVs and solar panels become effectively priced out of the domestic market.',
            why: 'Politicians aim to create a completely sheltered market for domestic automakers.'
          }
        }
      },
      {
        step: '1st-Order Effect',
        title: 'Domestic Supply Chains Scramble',
        summary: 'Automakers pay higher prices for non-Chinese lithium and battery packs.',
        why: 'Building new refining plants from scratch takes years and costs far more in high-wage economies.',
        example: 'Battery makers pivot toward allied suppliers in Australia, Chile, and North America.',
        breaker: 'Breakthrough battery chemistries (like sodium-ion) that avoid scarce minerals.',
        overrides: {
          fast_mining: {
            title: 'Local Mineral Projects Break Ground',
            summary: 'Streamlined environmental reviews unlock domestic lithium and copper.',
            why: 'Investors gain certainty when permitting timelines shrink from 10 years to 3–5 years.'
          }
        }
      },
      {
        step: '2nd-Order Effect',
        title: 'Slower Consumer Adoption',
        summary: 'Higher sticker prices keep budget-conscious buyers in gas cars longer.',
        why: 'Without affordable entry-level models, EV adoption plateaus among middle-income households.',
        example: 'Survey data consistently shows upfront price as the #1 barrier to buying an EV.',
        breaker: 'Targeted point-of-sale rebates for low- and middle-income drivers.',
        overrides: {
          double_tariff: {
            summary: 'Solar installation rates stall and EV sticker prices jump sharply.',
            why: 'Domestic factories cannot scale fast enough to replace low-cost imports immediately.'
          }
        }
      },
      {
        step: '3rd-Order Hidden Effect',
        title: 'New Leverage for Resource Nations',
        summary: 'Emerging economies demand local refineries before granting mine licenses.',
        why: 'With major powers competing for non-aligned supply, mining nations can negotiate better terms.',
        example: 'Indonesia banned raw nickel ore exports to force foreign firms to build smelters locally.',
        breaker: 'Synthetic substitutes or aggressive urban battery recycling programs.',
        overrides: {
          fast_mining: {
            title: 'Rural Environmental Friction',
            summary: 'Local water-use protests erupt near newly fast-tracked mine sites.',
            why: 'Moving mines closer to home shifts the ecological footprint—and political resistance—domestically.'
          }
        }
      }
    ],
    stakeholders: [
      {
        name: 'Domestic Automakers',
        role: 'Build EVs & gas vehicles',
        baseStatus: 'win',
        baseReason: 'Tariffs shield domestic market share from lower-cost foreign competitors.',
        overrides: {
          double_tariff: {
            status: 'win',
            reason: 'Near-total protection from cheap imports buys years to catch up.'
          }
        }
      },
      {
        name: 'EV & Solar Consumers',
        role: 'Everyday buyers',
        baseStatus: 'pay',
        baseReason: 'Fewer low-cost choices mean higher upfront sticker prices.',
        overrides: {
          double_tariff: {
            status: 'pay',
            reason: 'Prices spike while affordable entry-level imports disappear.'
          }
        }
      },
      {
        name: 'Domestic Miners',
        role: 'Extract lithium & copper',
        baseStatus: 'mixed',
        baseReason: 'High demand, but slow local permitting delays revenue.',
        overrides: {
          fast_mining: {
            status: 'win',
            reason: 'Faster approvals turn deposits into cash-flowing assets years earlier.'
          }
        }
      },
      {
        name: 'Local Mine Communities',
        role: 'Live near extraction sites',
        baseStatus: 'mixed',
        baseReason: 'Gain jobs and tax revenue, but worry about groundwater and land impact.',
        overrides: {
          fast_mining: {
            status: 'pay',
            reason: 'Shorter reviews can reduce community input and environmental safeguards.'
          }
        }
      }
    ],
    quiz: {
      question:
        'If a country doubles tariffs on imported solar panels before building enough domestic factories, what happens 12 months later?',
      options: [
        'Domestic solar factories immediately match the low cost of imports.',
        'Utility-scale solar projects get delayed or cancelled due to higher panel prices.',
        'Electricity demand automatically shrinks to compensate.'
      ],
      correctIndex: 1,
      explanation:
        'Tariffs raise import costs immediately, while building competitive domestic manufacturing takes several years. In the gap, project developers face higher costs and delay installations.'
    }
  },
  {
    id: 'flood-insurance',
    title: 'Flood Risk & Home Insurance',
    shortTitle: 'Flood & Insurance',
    category: 'Climate Adaptation',
    readTime: '4 min read',
    icon: 'shield',
    subtitle:
      'How extreme weather ripples through private insurance markets, mortgage lending, home values, and taxpayer-backed bailouts.',
    quietIncentive:
      'Coastal municipalities rely heavily on property taxes from high-value homes, creating a strong incentive to approve new development—even in flood-prone zones—while federal programs absorb catastrophic losses.',
    jargon: {
      loss_ratio: {
        label: 'loss ratio',
        def: 'The percentage of insurance premiums an insurer pays out in claims. When extreme weather pushes the loss ratio above 100%, insurers lose money and either hike rates or exit the state.'
      },
      stranded_assets: {
        label: 'stranded assets',
        def: 'Physical assets—like coastal homes or fossil-fuel plants—that suffer unexpected, permanent drops in market value because of climate risk, policy shifts, or uninsurability.'
      },
      moral_hazard: {
        label: 'moral hazard',
        def: 'When people take greater risks (like rebuilding repeatedly in a floodplain) because someone else—such as a taxpayer-backed insurance pool—absorbs the catastrophic financial downside.'
      }
    },
    article: [
      'For decades, climate change felt like a distant graph. Today, its sharpest economic signal arrives in an annual envelope: the homeowner insurance renewal notice. As severe storms, flash floods, and wildfires strike more frequently, insurers are seeing their {{loss_ratio}} soar past sustainable levels.',
      'Unlike governments, insurance companies reprice risk every 12 months. When state regulators cap how much private insurers can raise rates, companies simply stop writing new policies and leave. Homeowners are then pushed into state-run "insurers of last resort"—which are often underfunded and backed by every taxpayer in the state.',
      'The real domino falls in the mortgage market. Banks will not issue a 30-year loan without valid hazard insurance. If coverage becomes unaffordable or unavailable, buyers disappear, turning once-booming properties into {{stranded_assets}} and shrinking local tax bases.',
      'Yet reforming subsidized flood insurance is politically explosive. Ending subsidies fights {{moral_hazard}} by forcing prices to reflect true risk—but it also hits working-class families who bought homes decades ago long before today’s flood maps existed.'
    ],
    whatIfToggles: [
      {
        id: 'end_subsidies',
        label: 'End Federal Flood Subsidies',
        description: 'Force flood insurance to reflect true actuarial climate risk.',
        badge: 'Market Pricing'
      },
      {
        id: 'carbon_tax',
        label: 'Add a $50/ton Carbon Tax',
        description: 'Price emissions directly to fund coastal resilience and home buyouts.',
        badge: 'Fiscal Policy'
      }
    ],
    rippleChain: [
      {
        step: 'Trigger',
        title: 'Consecutive Billion-Dollar Floods',
        summary: 'Extreme rainfall overwhelms aging storm drains and coastal levees.',
        why: 'Warmer air holds more moisture, turning once-in-a-century storms into frequent events.',
        example: 'Private insurers have scaled back coverage across parts of Florida, Louisiana, and California.',
        breaker: 'Strict building codes, elevated foundations, and restored coastal wetlands.',
        overrides: {
          carbon_tax: {
            summary: 'Carbon tax revenue begins funding seawalls, drainage, and voluntary buyouts.',
            why: 'Direct resilience funding lowers expected future damage on high-risk properties.'
          }
        }
      },
      {
        step: '1st-Order Effect',
        title: 'Insurers Hike Rates or Exit',
        summary: 'Reinsurance costs spike globally and premiums double in high-risk ZIP codes.',
        why: 'Insurers must price next year’s storms accurately to avoid insolvency.',
        example: 'State-run insurer-of-last-resort pools surge to record policy counts.',
        breaker: 'Parametric insurance payouts that settle quickly without lengthy claim disputes.',
        overrides: {
          end_subsidies: {
            summary: 'Actuarial pricing triples premiums in repeat-flood coastal zones overnight.',
            why: 'Removing government discounts reveals the true cost of rebuilding after storms.'
          }
        }
      },
      {
        step: '2nd-Order Effect',
        title: 'Mortgage & Property Value Squeeze',
        summary: 'High carrying costs shrink the pool of buyers who qualify for loans.',
        why: 'Mortgage lenders count insurance premiums toward a borrower’s debt-to-income limit.',
        example: 'All-cash buyers gain bargaining power over traditional financed homebuyers.',
        breaker: 'Long-term resilience upgrades that earn certified insurance discounts.',
        overrides: {
          end_subsidies: {
            summary: 'Uninsurable homes drop sharply in resale value.',
            why: 'Buyers discount properties heavily when annual insurance costs rival mortgage payments.'
          }
        }
      },
      {
        step: '3rd-Order Hidden Effect',
        title: 'Municipal Tax Crunch',
        summary: 'Lower home values squeeze city budgets for schools, roads, and fire services.',
        why: 'Local governments depend on property taxes to fund basic public infrastructure.',
        example: 'Coastal towns face a tough choice: raise tax rates on remaining residents or cut services.',
        breaker: 'Planned managed-retreat programs funded jointly by state and federal grants.',
        overrides: {
          carbon_tax: {
            title: 'Funded Transition & Buyout Pool',
            summary: 'Revenues help relocate willing households out of the highest-risk zones.',
            why: 'Giving communities an exit ramp eases the shock of declining coastal property values.'
          }
        }
      }
    ],
    stakeholders: [
      {
        name: 'Inland Taxpayers',
        role: 'Backstop public pools',
        baseStatus: 'pay',
        baseReason: 'Indirectly subsidize underpriced policies and disaster bailouts in high-risk zones.',
        overrides: {
          end_subsidies: {
            status: 'win',
            reason: 'No longer forced to subsidize repeat rebuilding in high-risk floodplains.'
          }
        }
      },
      {
        name: 'Coastal Homeowners',
        role: 'Hold property equity',
        baseStatus: 'mixed',
        baseReason: 'Shielded partly by subsidies today, but face rising out-of-pocket premiums.',
        overrides: {
          end_subsidies: {
            status: 'pay',
            reason: 'Face sudden premium spikes and potential drops in home resale value.'
          },
          carbon_tax: {
            status: 'mixed',
            reason: 'Pay higher fuel costs, but gain access to resilience grants and buyouts.'
          }
        }
      },
      {
        name: 'Private Insurers',
        role: 'Underwrite hazard risk',
        baseStatus: 'pay',
        baseReason: 'Squeezed between surging disaster payouts and state caps on rate increases.',
        overrides: {
          end_subsidies: {
            status: 'win',
            reason: 'Risk-accurate pricing restores profitability and encourages private capital back.'
          }
        }
      },
      {
        name: 'Resilience Builders',
        role: 'Drainage & elevation firms',
        baseStatus: 'win',
        baseReason: 'Rising risk drives demand for seawalls, pumps, and fortified roofs.',
        overrides: {
          carbon_tax: {
            status: 'win',
            reason: 'Dedicated carbon-tax revenue funds a boom in adaptation infrastructure.'
          }
        }
      }
    ],
    quiz: {
      question:
        'What is the most likely 12-month ripple effect when private insurers completely exit a flood-prone coastal county?',
      options: [
        'Home prices immediately skyrocket due to lower monthly costs.',
        'Homeowners shift onto taxpayer-backed pools and mortgage approvals slow down.',
        'Local property taxes automatically drop to zero.'
      ],
      correctIndex: 1,
      explanation:
        'When private insurers leave, homeowners rely on state-run insurers of last resort. Because lenders require hazard insurance, higher or scarcer coverage makes it harder for buyers to secure mortgages.'
    }
  }
];

// Theme token configurations for Light, Dark, and Sepia reading modes
const THEMES = {
  light: {
    bg: 'bg-[#FAF9F6]',
    surface: 'bg-white',
    surfaceSubtle: 'bg-[#F3F1EC]',
    border: 'border-[#E2DFD7]',
    text: 'text-[#1E2421]',
    textMuted: 'text-[#5A635E]',
    accent: 'text-[#2F5D50]',
    accentBg: 'bg-[#2F5D50]',
    accentSoft: 'bg-[#E6EFEA]',
    accentBorder: 'border-[#B7CFC3]',
    costText: 'text-[#9A3412]',
    costBg: 'bg-[#FEF2EC]',
    costBorder: 'border-[#F4C7B2]',
    amberBg: 'bg-[#FEF8EB]',
    amberBorder: 'border-[#EBD29B]',
    amberText: 'text-[#854D0E]',
    pillActive: 'bg-[#2F5D50] text-white border-[#2F5D50]',
    pillInactive: 'bg-white text-[#3F4843] border-[#D8D4CA] hover:border-[#2F5D50]'
  },
  dark: {
    bg: 'bg-[#121614]',
    surface: 'bg-[#1A201D]',
    surfaceSubtle: 'bg-[#222A26]',
    border: 'border-[#2E3833]',
    text: 'text-[#E9EDE9]',
    textMuted: 'text-[#9BA8A1]',
    accent: 'text-[#6EE7B7]',
    accentBg: 'bg-[#2F6F5E]',
    accentSoft: 'bg-[#1E332B]',
    accentBorder: 'border-[#365B4D]',
    costText: 'text-[#FDBA74]',
    costBg: 'bg-[#362019]',
    costBorder: 'border-[#613426]',
    amberBg: 'bg-[#2E2716]',
    amberBorder: 'border-[#57461E]',
    amberText: 'text-[#FCD34D]',
    pillActive: 'bg-[#3B826E] text-white border-[#3B826E]',
    pillInactive: 'bg-[#1A201D] text-[#C8D1CC] border-[#2E3833] hover:border-[#6EE7B7]'
  },
  sepia: {
    bg: 'bg-[#F4ECD8]',
    surface: 'bg-[#FBF6EA]',
    surfaceSubtle: 'bg-[#ECE2C8]',
    border: 'border-[#D9CCA9]',
    text: 'text-[#2C2519]',
    textMuted: 'text-[#6B5E46]',
    accent: 'text-[#2E5948]',
    accentBg: 'bg-[#2E5948]',
    accentSoft: 'bg-[#E2EAD8]',
    accentBorder: 'border-[#B8C9AC]',
    costText: 'text-[#8C3316]',
    costBg: 'bg-[#F5E0D5]',
    costBorder: 'border-[#DFB5A1]',
    amberBg: 'bg-[#F5E9C9]',
    amberBorder: 'border-[#D9C082]',
    amberText: 'text-[#784A0E]',
    pillActive: 'bg-[#2E5948] text-[#FBF6EA] border-[#2E5948]',
    pillInactive: 'bg-[#FBF6EA] text-[#453A28] border-[#D1C39E] hover:border-[#2E5948]'
  }
};

function StoryIcon({ type, className }) {
  switch (type) {
    case 'zap':
      return <Zap className={className} />;
    case 'globe':
      return <Globe className={className} />;
    case 'shield':
      return <ShieldAlert className={className} />;
    default:
      return <BookOpen className={className} />;
  }
}

export default function App() {
  const [themeKey, setThemeKey] = useState('light');
  const [activeStoryId, setActiveStoryId] = useState(STORIES[0].id);
  const [mobileTab, setMobileTab] = useState('article'); // 'article' | 'map'
  const [activeToggles, setActiveToggles] = useState({});
  const [expandedNode, setExpandedNode] = useState(0);
  const [activeJargon, setActiveJargon] = useState(null);
  const [quizChoice, setQuizChoice] = useState(null);
  const [urlInput, setUrlInput] = useState('');
  const [showUrlNotice, setShowUrlNotice] = useState(false);

  const t = THEMES[themeKey];
  const story = STORIES.find((s) => s.id === activeStoryId) || STORIES[0];

  // Reset per-story interactive states when switching stories
  useEffect(() => {
    setActiveToggles({});
    setExpandedNode(0);
    setActiveJargon(null);
    setQuizChoice(null);
  }, [activeStoryId]);

  const handleToggle = (toggleId) => {
    setActiveToggles((prev) => ({
      ...prev,
      [toggleId]: !prev[toggleId]
    }));
  };

  const handleUrlSubmit = (e) => {
    e.preventDefault();
    if (!urlInput.trim()) return;
    setShowUrlNotice(true);
  };

  // Resolve ripple node with any active "What If?" toggle overrides
  const getResolvedNode = (node) => {
    let resolved = { ...node, modified: false };
    Object.keys(activeToggles).forEach((toggleId) => {
      if (activeToggles[toggleId] && node.overrides && node.overrides[toggleId]) {
        resolved = {
          ...resolved,
          ...node.overrides[toggleId],
          modified: true
        };
      }
    });
    return resolved;
  };

  // Resolve stakeholder status with any active "What If?" toggle overrides
  const getResolvedStakeholder = (item) => {
    let status = item.baseStatus;
    let reason = item.baseReason;
    let modified = false;
    Object.keys(activeToggles).forEach((toggleId) => {
      if (activeToggles[toggleId] && item.overrides && item.overrides[toggleId]) {
        const ov = item.overrides[toggleId];
        status = ov.status || status;
        reason = ov.reason || reason;
        modified = true;
      }
    });
    return { ...item, status, reason, modified };
  };

  // Render article paragraphs with inline clickable jargon terms
  const renderArticleParagraph = (text, pIdx) => {
    const parts = text.split(/(\{\{.*?\}\})/g);
    return (
      <p key={pIdx} className="mb-5 text-[17px] leading-[1.8]" style={{ fontFamily: 'Georgia, Cambria, "Times New Roman", serif' }}>
        {parts.map((part, idx) => {
          const match = part.match(/^\{\{(.*?)\}\}$/);
          if (!match) return <React.Fragment key={idx}>{part}</React.Fragment>;
          const termKey = match[1];
          const term = story.jargon[termKey];
          if (!term) return null;
          const isOpen = activeJargon === termKey;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveJargon(isOpen ? null : termKey)}
              className={`inline border-b-2 border-dotted font-medium transition-colors px-0.5 rounded-sm ${
                isOpen ? `${t.accentBg} text-white border-transparent` : `${t.accent} border-current hover:opacity-80`
              }`}
              title="Click for plain-English definition"
            >
              {term.label}
            </button>
          );
        })}
      </p>
    );
  };

  const anyToggleActive = Object.values(activeToggles).some(Boolean);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${t.bg} ${t.text}`}>
      {/* Top Navigation Bar */}
      <header className={`sticky top-0 z-30 border-b ${t.border} ${t.surface} bg-opacity-95 backdrop-blur-sm`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Brand Mark */}
          <div className="flex items-center gap-2.5">
            <div className={`w-9 h-9 rounded-lg ${t.accentBg} text-white flex items-center justify-center shadow-sm`}>
              <GitBranch className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight leading-none" style={{ fontFamily: 'Georgia, serif' }}>
                EcoDomino
              </h1>
              <p className={`text-[11px] uppercase tracking-wider font-medium ${t.textMuted}`}>
                Political Economy Lab
              </p>
            </div>
          </div>

          {/* URL / Topic Input (Static Demo Mode) */}
          <form onSubmit={handleUrlSubmit} className="hidden md:flex items-center flex-1 max-w-md mx-4">
            <div className={`flex items-center w-full rounded-full border ${t.border} ${t.surfaceSubtle} px-3 py-1.5`}>
              <Link2 className={`w-4 h-4 mr-2 shrink-0 ${t.textMuted}`} />
              <input
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="Paste a climate or energy article URL..."
                className="bg-transparent text-sm w-full focus:outline-none placeholder:opacity-70"
              />
              <button
                type="submit"
                className={`ml-2 text-xs font-semibold px-3 py-1 rounded-full ${t.accentBg} text-white hover:opacity-90 transition shrink-0`}
              >
                Analyze
              </button>
            </div>
          </form>

          {/* Theme Switcher */}
          <div className={`flex items-center p-1 rounded-full border ${t.border} ${t.surfaceSubtle}`}>
            {[
              { id: 'light', icon: Sun, label: 'Light' },
              { id: 'sepia', icon: Coffee, label: 'Sepia' },
              { id: 'dark', icon: Moon, label: 'Dark' }
            ].map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => setThemeKey(id)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition ${
                  themeKey === id ? `${t.surface} shadow-sm ${t.text}` : `${t.textMuted} hover:opacity-80`
                }`}
                aria-label={`Switch to ${label} mode`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Story Selector Bar */}
        <div className={`border-t ${t.border} ${t.surfaceSubtle}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className={`text-xs font-semibold uppercase tracking-wider mr-1 shrink-0 ${t.textMuted}`}>
              Stories:
            </span>
            {STORIES.map((s) => {
              const isActive = s.id === activeStoryId;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveStoryId(s.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition shrink-0 ${
                    isActive ? t.pillActive : t.pillInactive
                  }`}
                >
                  <StoryIcon type={s.icon} className="w-3.5 h-3.5" />
                  <span>{s.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Helpful Offline Static Mode Notice for URL Paste */}
      {showUrlNotice && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
          <div className={`rounded-xl border ${t.amberBorder} ${t.amberBg} ${t.amberText} p-3.5 flex items-start justify-between gap-3 text-sm`}>
            <div className="flex items-start gap-2.5">
              <Info className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Offline Static Demo Mode</p>
                <p className="opacity-90 mt-0.5">
                  EcoDomino runs 100% locally in your browser with zero backend or API keys, so it cannot fetch live web URLs directly. Explore the 3 interactive stories above to see how the causal ripple engine works!
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setShowUrlNotice(false);
                setUrlInput('');
              }}
              className="p-1 rounded hover:bg-black/5"
              aria-label="Close notice"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Tab Switcher */}
      <div className="lg:hidden max-w-7xl mx-auto px-4 pt-4">
        <div className={`grid grid-cols-2 p-1 rounded-xl border ${t.border} ${t.surfaceSubtle}`}>
          <button
            type="button"
            onClick={() => setMobileTab('article')}
            className={`flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-semibold transition ${
              mobileTab === 'article' ? `${t.surface} shadow-sm ${t.text}` : t.textMuted
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Article
          </button>
          <button
            type="button"
            onClick={() => setMobileTab('map')}
            className={`flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-semibold transition ${
              mobileTab === 'map' ? `${t.surface} shadow-sm ${t.text}` : t.textMuted
            }`}
          >
            <GitBranch className="w-4 h-4" />
            Ripple Map
          </button>
        </div>
      </div>

      {/* Main Split-Screen Workspace */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT PANEL: Editorial Article + Jargon Decoder + Quiz */}
          <article className={`lg:col-span-6 ${mobileTab === 'article' ? 'block' : 'hidden lg:block'}`}>
            <div className={`rounded-2xl border ${t.border} ${t.surface} p-6 sm:p-8 shadow-sm`}>
              <div className="flex items-center gap-2 mb-3">
                <span className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${t.accentSoft} ${t.accent}`}>
                  <StoryIcon type={story.icon} className="w-3.5 h-3.5" />
                  {story.category}
                </span>
                <span className={`text-xs ${t.textMuted}`}>• {story.readTime}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold leading-tight mb-3" style={{ fontFamily: 'Georgia, Cambria, "Times New Roman", serif' }}>
                {story.title}
              </h2>
              <p className={`text-base sm:text-lg leading-relaxed mb-6 ${t.textMuted}`} style={{ fontFamily: 'Georgia, serif' }}>
                {story.subtitle}
              </p>

              {/* Inline Jargon Popover Card */}
              {activeJargon && story.jargon[activeJargon] && (
                <div className={`mb-6 rounded-xl border ${t.accentBorder} ${t.accentSoft} p-4 text-sm transition-all`}>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className={`text-xs font-bold uppercase tracking-wider ${t.accent} mb-1`}>
                        Plain-English Decoder
                      </p>
                      <p className="font-bold capitalize mb-1">{story.jargon[activeJargon].label}</p>
                      <p className="leading-relaxed opacity-90">{story.jargon[activeJargon].def}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveJargon(null)}
                      className="p-1 rounded hover:bg-black/10"
                      aria-label="Close definition"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              <div className={`border-t ${t.border} pt-6`}>
                {story.article.map((paragraph, idx) => renderArticleParagraph(paragraph, idx))}
              </div>

              <p className={`text-xs mt-2 flex items-center gap-1.5 ${t.textMuted}`}>
                <HelpCircle className="w-3.5 h-3.5" />
                Tip: Click any dotted-underlined term in the article for a plain-English definition.
              </p>

              {/* Predict the Next Domino Quiz */}
              <div className={`mt-8 rounded-xl border ${t.border} ${t.surfaceSubtle} p-5`}>
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className={`w-4 h-4 ${t.accent}`} />
                  <h3 className="text-sm font-bold uppercase tracking-wider">Predict the Next Domino</h3>
                </div>
                <p className="text-sm font-medium mb-4 leading-relaxed">{story.quiz.question}</p>

                <div className="space-y-2.5">
                  {story.quiz.options.map((opt, idx) => {
                    const selected = quizChoice === idx;
                    const isCorrect = idx === story.quiz.correctIndex;
                    let btnStyle = `${t.surface} ${t.border} hover:opacity-90`;
                    if (quizChoice !== null) {
                      if (isCorrect) btnStyle = `${t.accentSoft} ${t.accentBorder} ${t.accent}`;
                      else if (selected && !isCorrect) btnStyle = `${t.costBg} ${t.costBorder} ${t.costText}`;
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setQuizChoice(idx)}
                        className={`w-full text-left px-4 py-3 rounded-lg border text-sm font-medium transition flex items-start gap-2.5 ${btnStyle}`}
                      >
                        <span className="shrink-0 mt-0.5">
                          {quizChoice !== null && isCorrect ? (
                            <CheckCircle2 className="w-4 h-4" />
                          ) : quizChoice !== null && selected ? (
                            <AlertCircle className="w-4 h-4" />
                          ) : (
                            <span className="w-4 h-4 inline-flex items-center justify-center rounded-full border border-current text-[10px]">
                              {String.fromCharCode(65 + idx)}
                            </span>
                          )}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {quizChoice !== null && (
                  <div className={`mt-4 p-3.5 rounded-lg text-sm leading-relaxed border ${t.border} ${t.surface}`}>
                    <span className="font-bold">
                      {quizChoice === story.quiz.correctIndex ? 'Spot on. ' : 'Not quite. '}
                    </span>
                    {story.quiz.explanation}
                  </div>
                )}
              </div>
            </div>
          </article>

          {/* RIGHT PANEL: "What If?" Toggles + Ripple Effect Chain + Who Wins, Who Pays */}
          <aside className={`lg:col-span-6 space-y-6 lg:sticky lg:top-32 ${mobileTab === 'map' ? 'block' : 'hidden lg:block'}`}>
            {/* Interactive "What If?" Toggles */}
            <section className={`rounded-2xl border ${t.border} ${t.surface} p-5 shadow-sm`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className={`w-4 h-4 ${t.accent}`} />
                  <h3 className="text-sm font-bold uppercase tracking-wider">What If? Scenario Toggles</h3>
                </div>
                {anyToggleActive && (
                  <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${t.amberBg} ${t.amberText} border ${t.amberBorder}`}>
                    Modified by Scenario
                  </span>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {story.whatIfToggles.map((tog) => {
                  const isOn = !!activeToggles[tog.id];
                  return (
                    <button
                      key={tog.id}
                      type="button"
                      onClick={() => handleToggle(tog.id)}
                      className={`text-left p-3.5 rounded-xl border transition-all flex flex-col justify-between ${
                        isOn ? `${t.accentSoft} ${t.accentBorder}` : `${t.surfaceSubtle} ${t.border} hover:opacity-90`
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <span className={`text-[10px] font-bold uppercase tracking-wider ${isOn ? t.accent : t.textMuted}`}>
                          {tog.badge}
                        </span>
                        <span
                          className={`w-8 h-4.5 rounded-full p-0.5 transition-colors flex items-center ${
                            isOn ? `${t.accentBg} justify-end` : 'bg-gray-400/50 justify-start'
                          }`}
                        >
                          <span className="w-3.5 h-3.5 rounded-full bg-white shadow-sm block" />
                        </span>
                      </div>
                      <p className="text-sm font-bold leading-snug mb-1">{tog.label}</p>
                      <p className={`text-xs leading-snug ${t.textMuted}`}>{tog.description}</p>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Interactive Ripple Effect Chain */}
            <section className={`rounded-2xl border ${t.border} ${t.surface} p-5 shadow-sm`}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <GitBranch className={`w-4 h-4 ${t.accent}`} />
                  <h3 className="text-sm font-bold uppercase tracking-wider">Interactive Ripple Effect Chain</h3>
                </div>
                <span className={`text-xs ${t.textMuted}`}>Click any domino</span>
              </div>

              <div className="space-y-2">
                {story.rippleChain.map((rawNode, idx) => {
                  const node = getResolvedNode(rawNode);
                  const isOpen = expandedNode === idx;
                  return (
                    <React.Fragment key={idx}>
                      <div
                        className={`rounded-xl border transition-all overflow-hidden ${
                          isOpen ? `${t.accentBorder} ${t.surfaceSubtle}` : `${t.border} ${t.surface} hover:opacity-95`
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setExpandedNode(isOpen ? -1 : idx)}
                          className="w-full text-left p-4 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                              <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${t.accentSoft} ${t.accent}`}>
                                {node.step}
                              </span>
                              {node.modified && (
                                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${t.amberBg} ${t.amberText}`}>
                                  Updated
                                </span>
                              )}
                            </div>
                            <h4 className="font-bold text-sm sm:text-base">{node.title}</h4>
                            <p className={`text-xs sm:text-sm mt-0.5 ${t.textMuted}`}>{node.summary}</p>
                          </div>
                          {isOpen ? (
                            <ChevronDown className={`w-4 h-4 shrink-0 ${t.textMuted}`} />
                          ) : (
                            <ChevronRight className={`w-4 h-4 shrink-0 ${t.textMuted}`} />
                          )}
                        </button>

                        {isOpen && (
                          <div className={`px-4 pb-4 pt-2 border-t ${t.border} text-xs sm:text-sm space-y-2.5`}>
                            <div>
                              <span className="font-bold">Why this link happens: </span>
                              <span className={t.textMuted}>{node.why}</span>
                            </div>
                            <div>
                              <span className="font-bold">Real-world example: </span>
                              <span className={t.textMuted}>{node.example}</span>
                            </div>
                            <div className={`p-2.5 rounded-lg border ${t.border} ${t.surface}`}>
                              <span className={`font-bold ${t.accent}`}>What could break this chain: </span>
                              <span className={t.textMuted}>{node.breaker}</span>
                            </div>
                          </div>
                        )}
                      </div>

                      {idx < story.rippleChain.length - 1 && (
                        <div className="flex justify-center">
                          <ArrowDown className={`w-4 h-4 ${t.textMuted} opacity-60`} />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </section>

            {/* Who Wins, Who Pays Matrix */}
            <section className={`rounded-2xl border ${t.border} ${t.surface} p-5 shadow-sm`}>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-4">Who Wins, Who Pays</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                {story.stakeholders.map((rawItem, idx) => {
                  const item = getResolvedStakeholder(rawItem);
                  let badgeClass = `${t.surfaceSubtle} ${t.border} ${t.textMuted}`;
                  let label = 'Mixed';
                  let Icon = Minus;

                  if (item.status === 'win') {
                    badgeClass = `${t.accentSoft} ${t.accentBorder} ${t.accent}`;
                    label = 'Benefits';
                    Icon = TrendingUp;
                  } else if (item.status === 'pay') {
                    badgeClass = `${t.costBg} ${t.costBorder} ${t.costText}`;
                    label = 'Pays Cost';
                    Icon = TrendingDown;
                  }

                  return (
                    <div key={idx} className={`rounded-xl border ${t.border} ${t.surfaceSubtle} p-3.5`}>
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <div>
                          <p className="font-bold text-sm leading-tight">{item.name}</p>
                          <p className={`text-[11px] ${t.textMuted}`}>{item.role}</p>
                        </div>
                        <span className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border shrink-0 ${badgeClass}`}>
                          <Icon className="w-3 h-3" />
                          {label}
                        </span>
                      </div>
                      <p className={`text-xs leading-relaxed ${t.textMuted}`}>{item.reason}</p>
                      {item.modified && (
                        <p className={`text-[10px] font-semibold mt-1.5 ${t.amberText}`}>
                          • Shifted by active scenario
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Quiet Financial Incentive Callout */}
              <div className={`rounded-xl border ${t.amberBorder} ${t.amberBg} p-4`}>
                <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${t.amberText}`}>
                  The Quiet Financial Incentive
                </p>
                <p className={`text-sm leading-relaxed ${t.amberText}`}>{story.quietIncentive}</p>
              </div>
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
}
