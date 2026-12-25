import React, { useState, useEffect, useRef } from 'react';
import {
  Zap,
  Globe,
  Factory,
  Sun,
  Moon,
  BookOpen,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  XCircle,
  Link2,
  Sliders,
  Info,
  HelpCircle,
  TrendingUp,
  TrendingDown,
  ShieldAlert,
  Play,
  RotateCcw,
  Award,
  Sparkles
} from 'lucide-react';

const STORIES = [
  {
    id: 'ai-grid',
    title: 'AI Data Centers & The Power Grid',
    shortTitle: 'AI & Power Grid',
    category: 'Energy Transition',
    readTime: '3 min read',
    icon: Zap,
    source: 'EcoDomino Curated Brief',
    toggles: [
      {
        id: 'doubleDemand',
        label: 'Data Center Load Doubles Again',
        description: 'Hyperscalers accelerate AI cluster buildouts faster than utilities can add transmission.'
      },
      {
        id: 'cleanMandate',
        label: 'Strict 24/7 Clean Power Mandate',
        description: 'Regulators require new data centers to match every megawatt-hour with zero-carbon power.'
      }
    ],
    article: [
      {
        text: 'Every prompt sent to a modern AI model runs on rows of specialized chips drawing constant, massive electricity. As tech giants rush to build gigawatt-scale campuses, local utilities face an unexpected bottleneck: building high-voltage transmission lines takes 7 to 10 years, while a data center can go up in 18 months. In regions with tight supply, operators run into ',
        jargon: {
          term: 'grid curtailment',
          definition: 'When a grid operator intentionally restricts or shuts down power delivery (or renewable output) because local wires cannot safely carry the load.'
        },
        after: '—forcing utilities to keep older gas and coal plants online longer than planned.'
      },
      {
        text: 'Upgrading substations and peaker plants costs billions. Because regulated utilities earn a guaranteed rate of return on capital expenditures, they have a quiet incentive to approve massive infrastructure expansions. Those costs rarely stay strictly on tech companies’ invoices; through rate-base adjustments, part of the bill is socialized across local households and small businesses.'
      },
      {
        text: 'Meanwhile, clean energy goals collide with reliability fears. Utilities face the risk of ',
        jargon: {
          term: 'stranded assets',
          definition: 'Energy infrastructure—like fossil-fuel plants or pipelines—that loses its economic value before the end of its expected lifespan due to policy shifts or cleaner alternatives.'
        },
        after: ', pushing them to demand long-term contracts before committing to either new gas turbines or nuclear restarts.'
      }
    ],
    rippleChain: (toggles) => [
      {
        order: 'Trigger',
        title: toggles.doubleDemand ? 'Hyper-Scale AI Surge (2x Load)' : 'Booming AI Data Center Demand',
        detail: toggles.doubleDemand
          ? 'Unprecedented electricity demand overwhelms regional interconnection queues, triggering multi-year waitlists for new grid hookups.'
          : 'New AI training campuses require 24/7 baseload power equivalent to small cities.',
        blocker: 'Breakthroughs in chip efficiency and smaller, specialized AI models lowering power per query.'
      },
      {
        order: '1st-Order',
        title: toggles.cleanMandate ? 'Nuclear & Storage Rush' : 'Delayed Fossil Plant Retirements',
        detail: toggles.cleanMandate
          ? 'Tech firms lock up existing nuclear plants and utility-scale batteries to meet strict 24/7 carbon-free rules.'
          : 'Utilities extend the life of natural gas and coal plants to prevent summer and winter blackouts.',
        blocker: 'Faster federal permitting reform that accelerates interstate high-voltage transmission.'
      },
      {
        order: '2nd-Order',
        title: 'Multi-Billion Grid Upgrade Spending',
        detail: 'Utilities pour capital into substations, transformers, and long-distance lines to serve growing peak loads.',
        blocker: 'On-site microgrids and direct tech-company funding that isolates grid upgrades from public rate bases.'
      },
      {
        order: '3rd-Order',
        title: 'Higher Household Electricity Bills',
        detail: 'Regulated utilities recover infrastructure costs across all ratepayers, nudging up monthly utility bills for families.',
        blocker: 'State utility commissions creating separate "large-load" tariff classes so tech firms pay the full upgrade cost.'
      }
    ],
    stakeholders: (toggles) => [
      {
        group: 'Regulated Utilities',
        status: 'win',
        role: 'Earn guaranteed returns on every billion spent upgrading transmission and substations.'
      },
      {
        group: 'Nuclear & Battery Developers',
        status: 'win',
        role: toggles.cleanMandate
          ? 'Command record price premiums from tech giants desperate for 24/7 carbon-free power.'
          : 'Benefit from long-term power purchase agreements backed by deep-pocketed cloud firms.'
      },
      {
        group: 'Residential Ratepayers',
        status: 'lose',
        role: 'Absorb a share of grid expansion and wholesale capacity price spikes on monthly bills.'
      },
      {
        group: 'State Climate Targets',
        status: toggles.cleanMandate ? 'win' : 'lose',
        role: toggles.cleanMandate
          ? 'Accelerated by strict matching rules that pull clean baseload tech to market faster.'
          : 'Pushed off track when aging gas and coal plants stay open to preserve reliability.'
      }
    ],
    quiz: {
      question: '12 months after a state passes a law requiring data centers to pay 100% of their own grid-upgrade costs, what is the most likely outcome?',
      options: [
        {
          text: 'Tech companies build more on-site generation (batteries, solar, or gas) and relocate new campuses to states with cheaper surplus power.',
          correct: true,
          feedback: 'Correct! Large-load firms actively arbitrage electricity costs and interconnection timelines across states—and fund on-site power when grid hookups get expensive.'
        },
        {
          text: 'Household electricity bills immediately drop by 40% across the country.',
          correct: false,
          feedback: 'Not quite—it protects households from future upgrade spikes, but existing transmission costs and inflation remain in the rate base.'
        },
        {
          text: 'All AI development stops until 2035.',
          correct: false,
          feedback: 'Unlikely. Capital simply shifts toward regions with existing surplus capacity or faster permitting.'
        }
      ]
    }
  },
  {
    id: 'critical-minerals',
    title: 'Critical Minerals & The EV Trade War',
    shortTitle: 'EVs & Minerals',
    category: 'Trade & Resources',
    readTime: '3 min read',
    icon: Globe,
    source: 'EcoDomino Curated Brief',
    toggles: [
      {
        id: 'doubleTariff',
        label: 'Double Tariffs on Imported EVs & Panels',
        description: 'Governments raise border duties steeply to shield domestic clean-tech manufacturing.'
      },
      {
        id: 'exportBan',
        label: 'Stricter Rare Earth Export Controls',
        description: 'Major refining nations limit outbound shipments of processed lithium, graphite, and magnets.'
      }
    ],
    article: [
      {
        text: 'Electric vehicles, wind turbines, and grid batteries swap oil barrels for critical minerals—lithium, cobalt, nickel, graphite, and rare earth elements. Because refining capacity is heavily concentrated in just a few countries, environmental policy has fused with national security. When governments slap tariffs on foreign EVs or solar panels, they try to spark domestic factories, but they also risk ',
        jargon: {
          term: 'carbon leakage',
          definition: 'When stricter climate rules or costs in one country push polluting production to another country with weaker rules—keeping global emissions flat or higher.'
        },
        after: ' and higher sticker prices at home.'
      },
      {
        text: 'Export controls tighten the vise. Even when a country mines raw lithium domestically, it often lacks the chemical plants to turn rock into battery-grade material. Automakers caught in the middle scramble to sign multi-year offtake agreements, paying a "friend-shoring" premium to secure supply chains outside rival jurisdictions.'
      },
      {
        text: 'The hidden domino lands on consumers and emerging markets: slower adoption of affordable EVs in the West keeps combustion cars on the road longer, while subsidized excess manufacturing abroad floods developing economies with cheap clean tech.'
      }
    ],
    rippleChain: (toggles) => [
      {
        order: 'Trigger',
        title: toggles.exportBan ? 'Strict Export Controls + Tariffs' : 'Clean-Tech Tariffs & Subsidies',
        detail: toggles.exportBan
          ? 'Export restrictions on refined graphite and rare earth magnets collide with higher import tariffs.'
          : 'Governments pair domestic subsidies with border tariffs to rebuild local battery and EV supply chains.',
        blocker: 'Multilateral trade agreements creating trusted "minerals clubs" with shared environmental standards.'
      },
      {
        order: '1st-Order',
        title: 'Supply Chain Re-Routing',
        detail: 'Automakers pay higher premiums to lock in non-rival mining and refining contracts years in advance.',
        blocker: 'Battery chemistry breakthroughs (like sodium-ion) that eliminate scarce metals like cobalt and lithium.'
      },
      {
        order: '2nd-Order',
        title: toggles.doubleTariff ? 'Sticker Shock on Domestic EVs' : 'Slower Price Parity for EVs',
        detail: toggles.doubleTariff
          ? 'Doubled tariffs shield local plants but push affordable entry-level EVs further out of reach for middle-income buyers.'
          : 'Higher input and labor costs delay the moment EVs cost less upfront than comparable gas cars.',
        blocker: 'Rapid domestic factory scaling and battery recycling cutting per-kilowatt-hour costs.'
      },
      {
        order: '3rd-Order',
        title: 'Delayed Decarbonization vs. Industrial Reshoring',
        detail: 'Drivers hold onto older gas cars longer, trading near-term emissions reductions for long-term supply-chain resilience.',
        blocker: 'Targeted consumer point-of-sale rebates that offset higher domestic manufacturing costs.'
      }
    ],
    stakeholders: (toggles) => [
      {
        group: 'Domestic Miners & Refiners',
        status: 'win',
        role: 'Capture generous tax credits and guaranteed buyer demand from automakers diversifying supply.'
      },
      {
        group: 'Local Battery Manufacturers',
        status: 'win',
        role: toggles.doubleTariff
          ? 'Shielded from low-cost foreign imports, giving them breathing room to scale factories.'
          : 'Benefit from subsidies designed to offset higher domestic labor and energy costs.'
      },
      {
        group: 'Car Buyers & Importers',
        status: 'lose',
        role: 'Face fewer budget-friendly EV options and higher upfront prices during the transition.'
      },
      {
        group: 'Legacy Refining Exporters',
        status: toggles.exportBan ? 'lose' : 'win',
        role: toggles.exportBan
          ? 'Lose long-term share as restrictions push rivals to build synthetic and alternative plants.'
          : 'Retain dominant pricing power over global battery-grade mineral shipments.'
      }
    ],
    quiz: {
      question: '12 months after a major exporter restricts refined graphite shipments for EV batteries, what is the biggest unintended side effect?',
      options: [
        {
          text: 'Global automakers permanently abandon electric vehicles.',
          correct: false,
          feedback: 'EV investment continues; companies instead search for substitute materials and alternative suppliers.'
        },
        {
          text: 'Prices spike temporarily while rivals accelerate synthetic graphite plants and non-graphite battery research.',
          correct: true,
          feedback: 'Spot on! Weaponizing a chokepoint creates short-term leverage but speeds up innovation and diversification that erode that monopoly over time.'
        },
        {
          text: 'Gasoline prices drop to zero.',
          correct: false,
          feedback: 'If anything, slower EV adoption keeps global oil demand slightly higher for longer.'
        }
      ]
    }
  },
  {
    id: 'housing-chemicals',
    title: 'War Costs, Chemical Makers & The Housing Slump',
    shortTitle: 'War & Housing',
    category: 'Geopolitics & Supply Chains',
    readTime: '3 min read',
    icon: Factory,
    source: 'Reuters (Dec 17, 2026)',
    toggles: [
      {
        id: 'hormuzDisruption',
        label: 'Prolonged Strait of Hormuz Disruption',
        description: 'Energy and feedstock prices surge further as Middle East shipping routes stay strained.'
      },
      {
        id: 'rateCut',
        label: 'Emergency Mortgage Rate Relief',
        description: 'Lower borrowing costs bring buyers back to housing starts and renovations.'
      }
    ],
    article: [
      {
        text: 'Chemical makers sit quietly inside every new house—supplying PVC pipes, insulation, sealants, and architectural coatings. In late 2026, those producers are caught in a two-sided vise: disruptions from the 2026 Iran war are driving up energy and ',
        jargon: {
          term: 'feedstock costs',
          definition: 'Raw inputs—often oil, natural gas, or petrochemicals—used to manufacture plastics, resins, paints, and other industrial materials.'
        },
        after: ' while high mortgage rates and affordability pressures stall U.S. homebuilding.'
      },
      {
        text: 'Homebuilder D.R. Horton reported a 23% jump in order cancellations year-over-year, while PulteGroup cited stretched affordability and high monthly payments. Paint giant Sherwin-Williams saw single-family home completions fall by a high single-digit percentage in the third quarter, and the American Chemistry Council expects U.S. chemical volumes (excluding pharmaceuticals) to decline in 2026 before rebounding in 2027.'
      },
      {
        text: 'The catch for buyers is that weaker demand does not automatically lower prices. Some specialty materials firms have begun shifting from traditional supply-demand pricing to ',
        jargon: {
          term: 'cost pass-through surcharges',
          definition: 'Contract clauses that let suppliers automatically tack sudden energy, freight, or raw-material spikes onto customer invoices instead of absorbing the loss.'
        },
        after: '—protecting their own margins while pushing inflation back onto builders and households.'
      }
    ],
    rippleChain: (toggles) => [
      {
        order: 'Trigger',
        title: toggles.hormuzDisruption ? 'Escalating War & Hormuz Bottleneck' : '2026 Iran War + High Mortgage Rates',
        detail: toggles.hormuzDisruption
          ? 'Strained Middle East shipping lanes drive oil, gas, and petrochemical feedstock prices sharply higher worldwide.'
          : 'Geopolitical conflict disrupts Middle East shipping and energy feedstocks while borrowing costs sideline prospective homebuyers.',
        blocker: 'A diplomatic ceasefire reopening energy routes or central bank rate cuts restoring affordability.'
      },
      {
        order: '1st-Order',
        title: toggles.rateCut ? 'Stabilizing Housing Orders' : 'Housing Cancellations & Softer Orders',
        detail: toggles.rateCut
          ? 'Lower mortgage rates coax sidelined buyers back into the market, easing cancellation rates for builders.'
          : 'D.R. Horton cancellations rise 23% and single-family completions slide, shrinking orders for PVC, insulation, sealants, and coatings.',
        blocker: 'Government housing subsidies or builder rate-buydown incentives keeping closings moving.'
      },
      {
        order: '2nd-Order',
        title: 'Chemical Margin Squeeze',
        detail: 'Producers face shifting factory volumes at the exact same moment oil, gas, and freight volatility keeps replacement costs elevated.',
        blocker: 'Lower U.S. natural gas feedstock prices giving North American plants a cost cushion over Asian rivals.'
      },
      {
        order: '3rd-Order',
        title: 'Hidden Cost Pass-Through & Surcharges',
        detail: 'Specialty chemical suppliers add surcharge clauses to protect profits—keeping renovation, paint, and new-build prices sticky even in a slump.',
        blocker: 'Increased domestic competition or inventory gluts forcing suppliers to eat higher input costs.'
      }
    ],
    stakeholders: (toggles) => [
      {
        group: 'Specialty Materials Makers',
        status: 'win',
        role: 'Protected by high switching costs and surcharge clauses that pass war-driven input spikes downstream.'
      },
      {
        group: 'North American Chemical Plants',
        status: 'win',
        role: 'Relatively advantaged over Asian and Gulf competitors thanks to ample domestic feedstock supply.'
      },
      {
        group: 'Commodity Coatings & PVC Suppliers',
        status: toggles.rateCut ? 'win' : 'lose',
        role: toggles.rateCut
          ? 'Benefit quickly if lower mortgage rates revive single-family completions and repainting demand.'
          : 'Squeezed from both sides as falling single-family completions cut volumes while input costs stay volatile.'
      },
      {
        group: 'Prospective Homebuyers & Renovators',
        status: toggles.rateCut ? 'win' : 'lose',
        role: toggles.rateCut
          ? 'Gain breathing room on monthly payments, though sticky material prices remain a headwind.'
          : 'Hit simultaneously by elevated mortgage rates, builder labor shortages, and sticky material prices.'
      }
    ],
    quiz: {
      question: 'If U.S. housing starts fall sharply next quarter while Middle East shipping stays disrupted, what happens to industrial chemical prices?',
      options: [
        {
          text: 'They drop steeply across the board as factories clear excess stock.',
          correct: false,
          feedback: 'Not necessarily—feedstock, energy, and freight spikes can push replacement costs up even when construction demand slows.'
        },
        {
          text: 'They stay sticky or split by region, as suppliers use surcharges to pass rising feedstock and freight costs to buyers.',
          correct: true,
          feedback: 'Spot on! Lower demand softens volumes, but volatile energy, shipping, and feedstock costs keep prices elevated—especially where specialty firms hold pricing power.'
        },
        {
          text: 'They freeze completely until mortgage rates drop below 4%.',
          correct: false,
          feedback: 'Chemical markets reprice continuously as energy, freight, and inventory conditions shift.'
        }
      ]
    }
  },
  {
    id: 'eco-activism',
    title: 'Eco-Activism, Litigation & The Cost of Delay',
    shortTitle: 'Eco-Activism',
    category: 'Law, Protest & Power',
    readTime: '3 min read',
    icon: ShieldAlert,
    source: 'EcoDomino Curated Brief',
    toggles: [
      {
        id: 'strictCrackdowns',
        label: 'Harsher Protest & Permitting Penalties',
        description: 'States raise criminal penalties for disruptions and limit public-comment delays on energy projects.'
      },
      {
        id: 'climateCourts',
        label: 'Binding Climate Litigation Waves',
        description: 'Courts force faster disclosure of transition risks and pause high-emission permits.'
      }
    ],
    article: [
      {
        text: 'Environmental movements rarely move markets by persuasion alone; they shift risk premiums. Youth lawsuits, shareholder resolutions, pipeline blockades, and local zoning fights all target the same chokepoints: insurance, credit, and ',
        jargon: {
          term: 'social license to operate',
          definition: 'The ongoing acceptance a company needs from local communities, regulators, and voters to keep a project running without costly delays or boycotts.'
        },
        after: '.'
      },
      {
        text: 'When activists turn a routine permit into a three-year legal battle, financing math changes. Higher interest carry and uncertain timelines can push marginal projects into ',
        jargon: {
          term: 'strategic litigation',
          definition: 'Lawsuits filed not just to win damages, but to set legal precedents, force public discovery, or slow down contested infrastructure.'
        },
        after: '—sometimes blocking fossil pipelines, and sometimes stalling wind farms, mines, and transmission lines too.'
      },
      {
        text: 'The political-economy twist is asymmetric: well-capitalized incumbents can often absorb legal fees and wait out protests, whereas smaller developers and frontline communities face steeper hurdles—sparking backlash laws that reshape who gets to protest and who gets heard.'
      }
    ],
    rippleChain: (toggles) => [
      {
        order: 'Trigger',
        title: toggles.climateCourts ? 'Climate Lawsuits & Permit Injunctions' : 'Sustained Eco-Activism & Blockades',
        detail: toggles.climateCourts
          ? 'Courts freeze or scrutinize energy and land permits over emissions disclosures and cumulative impacts.'
          : 'Campaigns target banks, insurers, and permitting boards to raise the reputational and schedule risk of projects.',
        blocker: 'Clearer statutory timelines, early community benefit agreements, or negotiated settlements.'
      },
      {
        order: '1st-Order',
        title: toggles.strictCrackdowns ? 'Chilled Dissent & Faster Dockets' : 'Schedule Slippage & Legal Costs',
        detail: toggles.strictCrackdowns
          ? 'Steeper penalties deter street disruptions, shifting pressure toward investor campaigns and ballot measures.'
          : 'Appeals, injunctions, and compliance reviews stretch build times and inflate legal budgets.',
        blocker: 'Transparent environmental impact standards that survive court review on the first pass.'
      },
      {
        order: '2nd-Order',
        title: 'Repriced Risk & Capital Flight',
        detail: 'Lenders demand higher yields or exit contested sectors, altering which energy and mining assets get built.',
        blocker: 'Public backstops, sovereign guarantees, or standardized transition-finance rules.'
      },
      {
        order: '3rd-Order',
        title: 'Uneven Transition & Political Backlash',
        detail: 'Delays can lock in legacy generation longer than intended or fuel polarization over costs, jobs, and civil liberties.',
        blocker: 'Broad coalitions pairing emissions rules with visible local air-quality, grid, and wage gains.'
      }
    ],
    stakeholders: (toggles) => [
      {
        group: 'Specialized Climate Litigators',
        status: 'win',
        role: 'Gain leverage through discovery, injunctions, and precedent—especially when courts enforce disclosure rules.'
      },
      {
        group: 'Incumbent Balance-Sheet Giants',
        status: toggles.strictCrackdowns ? 'win' : 'lose',
        role: toggles.strictCrackdowns
          ? 'Benefit from fewer site disruptions and faster approvals once legal hurdles clear.'
          : 'Face higher carrying costs when multi-year disputes stall flagship expansions.'
      },
      {
        group: 'Small Clean-Tech & Grid Builders',
        status: 'lose',
        role: 'Often lack legal reserves to survive protracted siting fights and permitting delays.'
      },
      {
        group: 'Frontline & Protest Communities',
        status: toggles.strictCrackdowns ? 'lose' : 'win',
        role: toggles.strictCrackdowns
          ? 'Face higher legal exposure and narrower avenues for direct mobilization.'
          : 'Win stronger bargaining power to demand pollution caps and community agreements.'
      }
    ],
    quiz: {
      question: '12 months after courts begin pausing both fossil pipelines and major transmission lines over permitting challenges, what is the most likely ripple effect?',
      options: [
        {
          text: 'Project timelines lengthen across the board, raising financing costs and complicating both reliability and emissions goals.',
          correct: true,
          feedback: 'Right—permitting friction is technology-agnostic in court, so slowing wires and storage can keep older plants running even when campaigners target fossils.'
        },
        {
          text: 'Legal fees disappear because companies stop applying for permits.',
          correct: false,
          feedback: 'Companies usually adapt their permitting strategy and legal spending rather than abandoning the market entirely.'
        },
        {
          text: 'Local zoning boards lose all say over land use.',
          correct: false,
          feedback: 'Local land-use authority typically remains central unless preempted by specific state or federal statutes.'
        }
      ]
    }
  }
];

const THEMES = {
  light: {
    bg: 'bg-stone-50',
    surface: 'bg-white',
    text: 'text-stone-900',
    muted: 'text-stone-600',
    border: 'border-stone-200',
    accent: 'text-emerald-800',
    accentBg: 'bg-emerald-900',
    badgeWin: 'bg-emerald-100 text-emerald-900 border-emerald-200',
    badgeLose: 'bg-rose-100 text-rose-900 border-rose-200',
    nodeActive: 'border-emerald-700 bg-emerald-50/70'
  },
  sepia: {
    bg: 'bg-[#f4efe6]',
    surface: 'bg-[#fbf7f0]',
    text: 'text-[#3b3126]',
    muted: 'text-[#6e5f4f]',
    border: 'border-[#dfd5c5]',
    accent: 'text-[#5b4636]',
    accentBg: 'bg-[#5b4636]',
    badgeWin: 'bg-[#dce7d5] text-[#2e4728] border-[#c2d4b8]',
    badgeLose: 'bg-[#f0d8d5] text-[#6b2d26] border-[#dfb9b4]',
    nodeActive: 'border-[#5b4636] bg-[#ede4d4]'
  },
  dark: {
    bg: 'bg-slate-950',
    surface: 'bg-slate-900',
    text: 'text-slate-100',
    muted: 'text-slate-400',
    border: 'border-slate-800',
    accent: 'text-emerald-400',
    accentBg: 'bg-emerald-600',
    badgeWin: 'bg-emerald-950/80 text-emerald-300 border-emerald-800',
    badgeLose: 'bg-rose-950/80 text-rose-300 border-rose-800',
    nodeActive: 'border-emerald-500 bg-slate-800/90'
  }
};

function getRank(score) {
  if (score >= 160) return 'Policy Architect';
  if (score >= 100) return 'Grid Whisperer';
  if (score >= 40) return 'Systems Thinker';
  return 'Observer';
}

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [storyId, setStoryId] = useState(STORIES[0].id);
  const [mobileTab, setMobileTab] = useState('article');
  const [expandedNode, setExpandedNode] = useState(0);
  const [activeJargon, setActiveJargon] = useState(null);
  const [toggleState, setToggleState] = useState({});
  const [quizAnswer, setQuizAnswer] = useState({});
  const [urlInput, setUrlInput] = useState('');
  const [urlNotice, setUrlNotice] = useState(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [flippedGroups, setFlippedGroups] = useState({});
  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem('ecodomino_progress');
      return saved
        ? JSON.parse(saved)
        : { score: 0, decoded: [], quizzesPassed: [], playedChains: [] };
    } catch {
      return { score: 0, decoded: [], quizzesPassed: [], playedChains: [] };
    }
  });

  const playTimerRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem('ecodomino_progress', JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [progress]);

  useEffect(() => {
    return () => {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    };
  }, [storyId]);

  const t = THEMES[theme];
  const story = STORIES.find((s) => s.id === storyId) || STORIES[0];
  const currentToggles = toggleState[story.id] || {};
  const rippleNodes = story.rippleChain(currentToggles);
  const stakeholders = story.stakeholders(currentToggles);

  const handleToggle = (id) => {
    const prevStakeholders = story.stakeholders(currentToggles);
    const nextToggles = {
      ...currentToggles,
      [id]: !currentToggles[id]
    };
    const nextStakeholders = story.stakeholders(nextToggles);

    const newlyFlipped = {};
    nextStakeholders.forEach((st, idx) => {
      if (prevStakeholders[idx] && prevStakeholders[idx].status !== st.status) {
        newlyFlipped[st.group] = `${prevStakeholders[idx].status.toUpperCase()} → ${st.status.toUpperCase()}`;
      }
    });

    setToggleState((prev) => ({
      ...prev,
      [story.id]: nextToggles
    }));

    if (Object.keys(newlyFlipped).length > 0) {
      setFlippedGroups(newlyFlipped);
      setTimeout(() => setFlippedGroups({}), 2600);
    }
  };

  const handleResetScenario = () => {
    if (playTimerRef.current) clearInterval(playTimerRef.current);
    setIsPlaying(false);
    setExpandedNode(0);
    setFlippedGroups({});
    setToggleState((prev) => ({
      ...prev,
      [story.id]: {}
    }));
  };

  const handlePlayChain = () => {
    if (isPlaying) {
      clearInterval(playTimerRef.current);
      setIsPlaying(false);
      return;
    }

    setIsPlaying(true);
    let step = 0;
    setExpandedNode(0);

    playTimerRef.current = setInterval(() => {
      step += 1;
      if (step >= rippleNodes.length) {
        clearInterval(playTimerRef.current);
        setIsPlaying(false);
        setProgress((prev) => {
          if (prev.playedChains.includes(story.id)) return prev;
          return {
            ...prev,
            score: prev.score + 15,
            playedChains: [...prev.playedChains, story.id]
          };
        });
      } else {
        setExpandedNode(step);
      }
    }, 1100);
  };

  const handleJargonClick = (term) => {
    const isOpening = activeJargon !== term;
    setActiveJargon(isOpening ? term : null);

    if (isOpening) {
      setProgress((prev) => {
        if (prev.decoded.includes(term)) return prev;
        return {
          ...prev,
          score: prev.score + 10,
          decoded: [...prev.decoded, term]
        };
      });
    }
  };

  const handleQuizClick = (idx, isCorrect) => {
    setQuizAnswer((prev) => ({ ...prev, [story.id]: idx }));
    if (isCorrect) {
      setProgress((prev) => {
        if (prev.quizzesPassed.includes(story.id)) return prev;
        return {
          ...prev,
          score: prev.score + 50,
          quizzesPassed: [...prev.quizzesPassed, story.id]
        };
      });
    }
  };

  const handleUrlSubmit = (e) => {
    e.preventDefault();
    if (!urlInput.trim()) return;
    setUrlNotice(true);
    setTimeout(() => setUrlNotice(false), 5000);
  };

  return (
    <div className={`min-h-screen transition-colors duration-200 ${t.bg} ${t.text} font-sans`}>
      <header className={`sticky top-0 z-30 border-b ${t.border} ${t.surface}/95 backdrop-blur`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className={`w-8 h-8 rounded-lg ${t.accentBg} text-white flex items-center justify-center font-serif font-bold text-lg`}>
                E
              </div>
              <div>
                <h1 className="font-serif font-bold text-lg leading-none tracking-tight">EcoDomino</h1>
                <p className={`text-[11px] ${t.muted}`}>Political economy of the environment</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border ${t.border} ${t.bg} text-[11px] font-semibold`}
                title="Earn points by decoding jargon (+10), playing ripple chains (+15), and passing quizzes (+50)"
              >
                <Award className={`w-3.5 h-3.5 ${t.accent}`} />
                <span>{progress.score} pts</span>
                <span className={`hidden sm:inline ${t.muted}`}>• {getRank(progress.score)}</span>
              </div>

              <div className={`flex items-center rounded-lg border ${t.border} p-0.5`}>
                {[
                  { id: 'light', icon: Sun, label: 'Light' },
                  { id: 'sepia', icon: BookOpen, label: 'Sepia' },
                  { id: 'dark', icon: Moon, label: 'Dark' }
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setTheme(m.id)}
                    className={`flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium transition ${
                      theme === m.id ? `${t.accentBg} text-white` : t.muted
                    }`}
                    title={`${m.label} mode`}
                  >
                    <m.icon className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{m.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <form onSubmit={handleUrlSubmit} className="flex items-center gap-2 flex-1 max-w-md">
            <div className={`flex items-center gap-2 flex-1 px-3 py-1.5 rounded-lg border ${t.border} ${t.bg}`}>
              <Link2 className={`w-3.5 h-3.5 shrink-0 ${t.muted}`} />
              <input
                type="url"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="Paste a climate/energy article URL..."
                className="bg-transparent outline-none text-xs w-full placeholder:opacity-60"
              />
            </div>
            <button
              type="submit"
              className={`px-3 py-1.5 rounded-lg text-xs font-medium ${t.accentBg} text-white hover:opacity-90 transition shrink-0`}
            >
              Analyze
            </button>
          </form>
        </div>

        {urlNotice && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-2">
            <div className={`text-xs px-3 py-1.5 rounded-md border ${t.border} ${t.bg} flex items-center gap-2`}>
              <Info className="w-3.5 h-3.5 shrink-0" />
              <span>Demo mode: this static site runs 100% free with zero backend. Pick one of the curated stories below to explore its live ripple map.</span>
            </div>
          </div>
        )}

        <div className={`border-t ${t.border}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-2 overflow-x-auto">
            {STORIES.map((s) => {
              const Icon = s.icon;
              const active = s.id === story.id;
              return (
                <button
                  key={s.id}
                  onClick={() => {
                    if (playTimerRef.current) clearInterval(playTimerRef.current);
                    setIsPlaying(false);
                    setStoryId(s.id);
                    setExpandedNode(0);
                    setActiveJargon(null);
                    setFlippedGroups({});
                  }}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border whitespace-nowrap transition ${
                    active
                      ? `${t.accentBg} text-white border-transparent`
                      : `${t.border} ${t.muted} hover:opacity-90`
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {s.shortTitle}
                  {progress.quizzesPassed.includes(s.id) && (
                    <CheckCircle2 className="w-3 h-3 opacity-90" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <div className={`lg:hidden flex border-b ${t.border} ${t.surface}`}>
        {['article', 'map'].map((tab) => (
          <button
            key={tab}
            onClick={() => setMobileTab(tab)}
            className={`flex-1 py-2.5 text-xs font-semibold uppercase tracking-wider border-b-2 transition ${
              mobileTab === tab
                ? `border-emerald-700 ${t.accent}`
                : `border-transparent ${t.muted}`
            }`}
          >
            {tab === 'article' ? 'Article & Quiz' : 'Ripple Map & Matrix'}
          </button>
        ))}
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className={`lg:col-span-6 space-y-6 ${mobileTab === 'article' ? 'block' : 'hidden lg:block'}`}>
          <article className={`rounded-2xl border ${t.border} ${t.surface} p-6 sm:p-8 shadow-sm`}>
            <div className="flex flex-wrap items-center gap-2 mb-3 text-xs">
              <span className={`font-semibold uppercase tracking-wider ${t.accent}`}>{story.category}</span>
              <span className={t.muted}>•</span>
              <span className={t.muted}>{story.readTime}</span>
              <span className={t.muted}>•</span>
              <span className={t.muted}>{story.source}</span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-bold leading-tight mb-5">
              {story.title}
            </h2>

            <div className="font-serif text-base sm:text-[17px] leading-relaxed space-y-4">
              {story.article.map((para, idx) => (
                <p key={idx}>
                  {para.text}
                  {para.jargon && (
                    <span className="relative inline-block">
                      <button
                        type="button"
                        onClick={() => handleJargonClick(para.jargon.term)}
                        className={`underline decoration-dotted underline-offset-4 font-semibold ${t.accent} hover:opacity-80`}
                      >
                        {para.jargon.term}
                      </button>
                      {activeJargon === para.jargon.term && (
                        <span
                          className={`absolute z-20 left-0 top-7 w-72 p-3 rounded-xl border ${t.border} ${t.surface} shadow-xl text-left font-sans text-xs leading-normal ${t.text}`}
                        >
                          <span className="flex items-center justify-between font-bold mb-1">
                            <span>{para.jargon.term}</span>
                            <span className={`text-[10px] ${t.accent}`}>+10 pts</span>
                          </span>
                          <span className={t.muted}>{para.jargon.definition}</span>
                        </span>
                      )}
                    </span>
                  )}
                  {para.after}
                </p>
              ))}
            </div>
            <p className={`mt-5 text-[11px] font-sans ${t.muted}`}>
              Tip: Click any <span className={`underline decoration-dotted ${t.accent}`}>dotted-underlined term</span> to decode the jargon and earn +10 pts.
            </p>
          </article>

          <div className={`rounded-2xl border ${t.border} ${t.surface} p-6 shadow-sm`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <HelpCircle className={`w-4 h-4 ${t.accent}`} />
                <h3 className="text-xs font-bold uppercase tracking-wider">Predict the Next Domino</h3>
              </div>
              <span className={`text-[11px] font-semibold ${t.accent}`}>
                {progress.quizzesPassed.includes(story.id) ? 'Solved ✓' : '+50 pts'}
              </span>
            </div>
            <p className="font-serif font-semibold text-base mb-4">{story.quiz.question}</p>
            <div className="space-y-2.5">
              {story.quiz.options.map((opt, idx) => {
                const selected = quizAnswer[story.id] === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleQuizClick(idx, opt.correct)}
                    className={`w-full text-left p-3 rounded-xl border text-sm transition ${
                      selected
                        ? opt.correct
                          ? t.badgeWin
                          : t.badgeLose
                        : `${t.border} hover:opacity-90`
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {selected ? (
                        opt.correct ? (
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        )
                      ) : (
                        <ArrowRight className={`w-4 h-4 shrink-0 mt-0.5 ${t.muted}`} />
                      )}
                      <div>
                        <span className="font-medium">{opt.text}</span>
                        {selected && (
                          <p className="mt-1.5 text-xs opacity-90">{opt.feedback}</p>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className={`lg:col-span-6 space-y-6 ${mobileTab === 'map' ? 'block' : 'hidden lg:block'}`}>
          <div className={`rounded-2xl border ${t.border} ${t.surface} p-5 shadow-sm`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Sliders className={`w-4 h-4 ${t.accent}`} />
                <h3 className="text-xs font-bold uppercase tracking-wider">What If? Scenario Toggles</h3>
              </div>
              <button
                onClick={handleResetScenario}
                className={`flex items-center gap-1 text-[11px] font-medium ${t.muted} hover:opacity-80`}
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {story.toggles.map((tg) => {
                const active = !!currentToggles[tg.id];
                return (
                  <button
                    key={tg.id}
                    onClick={() => handleToggle(tg.id)}
                    className={`text-left p-3 rounded-xl border transition ${
                      active ? t.nodeActive : t.border
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-bold">{tg.label}</span>
                      <span
                        className={`w-8 h-4 rounded-full flex items-center px-0.5 transition shrink-0 ${
                          active ? t.accentBg : 'bg-stone-300'
                        }`}
                      >
                        <span
                          className={`w-3 h-3 rounded-full bg-white transition-transform ${
                            active ? 'translate-x-4' : 'translate-x-0'
                          }`}
                        />
                      </span>
                    </div>
                    <p className={`text-[11px] leading-snug ${t.muted}`}>{tg.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className={`rounded-2xl border ${t.border} ${t.surface} p-5 shadow-sm`}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider">Interactive Ripple Chain</h3>
                <span className={`text-[11px] ${t.muted}`}>Click any domino or auto-play the chain</span>
              </div>
              <button
                onClick={handlePlayChain}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${t.accentBg} text-white hover:opacity-90 transition`}
              >
                <Play className={`w-3 h-3 ${isPlaying ? 'animate-pulse' : ''}`} />
                {isPlaying ? 'Playing...' : 'Play Chain'}
              </button>
            </div>
            <div className="space-y-2.5">
              {rippleNodes.map((node, idx) => {
                const isOpen = expandedNode === idx;
                return (
                  <div key={idx} className="relative">
                    <button
                      onClick={() => setExpandedNode(isOpen ? -1 : idx)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all duration-300 ${
                        isOpen ? `${t.nodeActive} scale-[1.01]` : `${t.border} hover:opacity-90`
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <span className={`text-[10px] font-bold uppercase tracking-wider ${t.accent}`}>
                            {node.order}
                          </span>
                          <h4 className="font-semibold text-sm">{node.title}</h4>
                        </div>
                        {isOpen ? (
                          <ChevronUp className={`w-4 h-4 shrink-0 ${t.muted}`} />
                        ) : (
                          <ChevronDown className={`w-4 h-4 shrink-0 ${t.muted}`} />
                        )}
                      </div>
                      {isOpen && (
                        <div className={`mt-2.5 pt-2.5 border-t ${t.border} space-y-2 text-xs leading-relaxed`}>
                          <p>{node.detail}</p>
                          <div className={`flex items-start gap-1.5 ${t.muted}`}>
                            <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                            <span>
                              <strong className={t.text}>What could stop it:</strong> {node.blocker}
                            </span>
                          </div>
                        </div>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className={`rounded-2xl border ${t.border} ${t.surface} p-5 shadow-sm`}>
            <h3 className="text-xs font-bold uppercase tracking-wider mb-3">Who Wins, Who Pays</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {stakeholders.map((st, idx) => {
                const isWin = st.status === 'win';
                const flipLabel = flippedGroups[st.group];
                return (
                  <div
                    key={idx}
                    className={`p-3 rounded-xl border text-xs transition-all duration-300 ${
                      isWin ? t.badgeWin : t.badgeLose
                    } ${flipLabel ? 'ring-2 ring-amber-400 scale-[1.02]' : ''}`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-bold">{st.group}</span>
                      {flipLabel ? (
                        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-amber-400 text-stone-950 text-[9px] font-bold">
                          <Sparkles className="w-2.5 h-2.5" />
                          {flipLabel}
                        </span>
                      ) : isWin ? (
                        <TrendingUp className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <TrendingDown className="w-3.5 h-3.5 shrink-0" />
                      )}
                    </div>
                    <p className="opacity-90 leading-snug">{st.role}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
