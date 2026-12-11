// featured: card shows in the homepage "Selected work" list.
// category: Strategy | Systems | Scale (the Work page buckets, in that order).
// Every entry ends with a trailing comma, so appending a case can't break the file.
// highlight: card gets the star + emphasis treatment on the work page (one per bucket).
const allCases = [
  {
    slug: "sell-to-customers-who-dont-need-you",
    published: "2026-04-24",
    updated: "2026-09-24",
    question: "How do you sell to customers who think they don't need you?",
    subtitle: "Limited penetration → 115% YoY growth",
    category: "Strategy",
    client: "Novo Nordisk",
    context: "India",
    featured: false,
    problem: "Novo Nordisk had a GLP-1 treatment with proven benefits for a specialist segment, but those specialists didn't see it as their job. They had identity barriers, incumbent loyalty, and professional ego that made conventional sales approaches useless. The stated brief was 'get specialists to recommend our GLP-1.' The real challenge was changing entrenched professional behaviour without attacking the expertise that defined them.",
    what_i_did: "Conducted 40-50 ethnographic interviews with specialists to map their actual decision-making psychology. Discovered the insight to position as 'and not or': complement the incumbent rather than displace it. Designed a 6-month content calendar and sales enablement programme built around validating their current practice first, then introducing GLP-1s as an enhancement.",
    outcomes: [
      { number: "115%", label: "YoY growth in specialist recommendations" },
      { number: "40–50", label: "specialist interviews conducted" },
      { number: "6", label: "month content and enablement programme" }
    ],
    learnings: [
      "Market entry isn't about convincing people they're wrong. It's about showing them how to be even more right.",
      "You can't message your way around identity barriers. Attack their choices, lose the conversation. Validate their expertise, earn permission to suggest.",
      "Complement beats compete when changing entrenched behaviour."
    ]
  },
  {
    slug: "edtech-market-that-doesnt-exist",
    archived: true, // Dec 2026: off-frame for the current positioning. Not built or listed; URL redirects to /work.
    published: "2026-04-24",
    updated: "2026-09-24",
    question: "How do you define an edtech market that doesn't exist yet?",
    subtitle: "Emerging segment to 5K downloads",
    category: "Entering",
    client: "Hobby learning startup",
    context: "India",
    featured: false,
    problem: "An early-stage hobby learning platform was operating blind. While K-12 and test prep EdTech had proven models, hobby learning had detectable buzz but no clear path to profitability. The founding team had no market sizing, no segment clarity, and was burning budget targeting 'everyone interested in hobbies'...competing against free YouTube alternatives with no clear reason to win.",
    what_i_did: "Built a bottom-up market sizing model and designed a three-dimensional segmentation framework. Identified three user archetypes (Strategic Learners, Deep Learners, Surface Learners), mapped purchase triggers across cultural and seasonal moments, and benchmarked 8 competitors to find white space. The research became the centrepiece of their Series A pitch.",
    outcomes: [
      { number: "5000", label: "downloads in first quarter post-launch" },
      { number: "250", label: "paid conversions (5% rate, above 3% benchmark)" }
    ],
    learnings: [
      "In emerging categories, you're defining why the category exists.",
      "Demographics tell you where to fish. Psychographics tell you what bait to use. That's the difference between market research and market understanding.",
      "The addressable market was small enough to be ignored by big EdTech players, large enough to build a venture-scale business. Constraints force clarity."
    ]
  },
  {
    slug: "policy-ambition-to-business-strategy",
    archived: true, // Dec 2026: off-frame for the current positioning. Not built or listed; URL redirects to /work.
    published: "2026-04-24",
    updated: "2026-09-24",
    question: "How do you turn policy ambition into business strategy?",
    subtitle: "India's first green hydrogen publication",
    category: "Finding",
    client: "KPMG",
    context: "India",
    featured: false,
    problem: "India had announced ambitious green hydrogen targets but there was a fundamental gap: policy ambition without business strategy. Industry players wanted to invest but lacked frameworks. Policymakers needed private sector roadmaps. Existing publications explained why green hydrogen mattered but nobody had written the playbook for how Indian industry could actually adopt it.",
    what_i_did: "Co-authored KPMG India's first publication on green hydrogen strategy. Developed a 5 focus area framework covering centre-state alignment, indigenous supply chain development, demand-side impetus, procurement policy, and access to finance. Coordinated with KPMG's UK climate team to synthesise international learnings with India-specific realities.",
    outcomes: [
      { number: "5", label: "critical policy focus areas defined" },
      { number: "1st", label: "KPMG India publication on green hydrogen" }
    ],
    learnings: [
      "Global frameworks that claim to work everywhere usually don't. The best work combines global learning with local reality.",
      "Writing for influence requires different skills than writing for analysis.",
      "Thought leadership is about helping others decide what to do."
    ]
  },
  {
    slug: "pharma-ecommerce-first-mover",
    archived: true, // Dec 2026: off-frame for the current positioning. Not built or listed; URL redirects to /work.
    published: "2026-04-24",
    updated: "2026-09-24",
    question: "How do you become a first-mover in pharma e-commerce distribution?",
    subtitle: "5M impressions in 3 months",
    category: "Entering",
    client: "Novo Nordisk",
    context: "India",
    featured: false,
    problem: "E-commerce platforms were transforming healthcare access, but prescription medication faced regulatory complexity that kept most pharma companies out. Novo Nordisk India had no digital distribution presence, no e-commerce partnerships, and internal risk aversion. If a public failure happened, it would be a brand issue. There was no precedent, no playbook, and no guaranteed regulatory path.",
    what_i_did: "Evaluated major e-commerce platforms against healthcare maturity, patient verification capabilities, and brand safety. Negotiated a partnership model addressing pricing parity, co-marketing responsibilities, and performance metrics. Built the internal business case with traffic analysis, conversion assumptions, and patient LTV projections. Executed a phased rollout.",
    outcomes: [
      { number: "5M+", label: "impressions in 3 months" },
      { number: "1st", label: "pharma e-commerce partnership at Novo Nordisk India" }
    ],
    learnings: [
      "First-mover advantage comes with solving the complexity others won't touch.",
      "Internal business case was as important as the external strategy.",
      "Phased rollout (pilot, validate, scale) is the way to move fast in regulated industries without blowing up."
    ]
  },
  {
    slug: "enter-worlds-most-complex-healthcare-market",
    published: "2026-04-24",
    updated: "2026-09-24",
    question: "How do you enter the world's most complex healthcare market?",
    subtitle: "Vast market → 5 target states, 7 channels, first 100 customers",
    category: "Strategy",
    client: "AI startup",
    context: "Singapore",
    featured: true,
    homeTag: "Strategy",
    highlight: true,
    problem: "A Singapore-based AI startup had developed birth defect screening technology with real potential in India. What they didn't have was a strategy for entering a market of 1.4 billion people, wildly different healthcare systems, and complex regulatory landscapes. The conventional advice (target major metros, build brand awareness, scale gradually) would have burned their runway chasing the wrong customers.",
    what_i_did: "Built a market entry strategy from scratch using PCPNDT Act registration data as an unconventional TAM proxy. Developed a multi-factor scoring model across healthcare infrastructure and market readiness indicators to identify 5 priority states. Mapped 7 distinct acquisition channels and built a detailed database of the first 100 target customers: not just names, but decision-maker contacts, AI readiness scores, and warm introduction pathways.",
    outcomes: [
      { number: "5", label: "priority states identified from 28+ evaluated" },
      { number: "7", label: "acquisition channels mapped" },
      { number: "100", label: "target customers with contact intelligence" }
    ],
    learnings: [
      "India's complexity is a feature. You get to choose which markets to play in rather than being forced into one competitive arena.",
      "Hospitals already using healthcare AI became the highest-value target list. Selling AI to AI users is easier than selling to sceptics.",
      "Constraints force clarity. Limited runway forced us to choose, and that constraint produced a better strategy than unlimited resources would have."
    ]
  },
  {
    slug: "patterns-7000-people-7-countries",
    published: "2026-04-24",
    updated: "2026-09-24",
    question: "How do you find patterns across 7000 people in 7 countries?",
    subtitle: "Fragmented research → one global consumer framework",
    category: "Systems",
    client: "Novo Nordisk",
    context: "Denmark",
    featured: false,
    problem: "Novo Nordisk's obesity care business was growing rapidly but had a fundamental problem: no unified understanding of who they were serving. Research was scattered across markets, built on different methodologies that made cross-market comparison impossible. Regional teams were operating on local assumptions. Without a consistent consumer view, the global brand strategy would be built on bias rather than truth.",
    what_i_did: "Designed and executed a global consumer segmentation from scratch. Facilitated cross-market stakeholder alignment to separate universal constructs from genuine local variation. Led cluster analysis that identified 4 universal segments across all markets. Built an interactive dashboard giving global and regional teams a common consumer language for the first time.",
    outcomes: [
      { number: "7000", label: "respondents across 7 countries" },
      { number: "4", label: "universal segments identified and validated" },
      { number: "+17%", label: "projected global brand preference" }
    ],
    learnings: [
      "The hardest part was deciding which cultural differences were real and which were just methodological noise. That distinction is a judgement call, and it changes everything downstream.",
      "Global frameworks don't work if they're just local frameworks made bigger. You have to design for portability from the start.",
      "The psychological relationship with obesity was more predictive than the healthcare system or geography."
    ]
  },
  {
    slug: "manage-300k-across-10-partners",
    archived: true, // Dec 2026: off-frame for the current positioning. Not built or listed; URL redirects to /work.
    published: "2026-04-24",
    updated: "2026-09-24",
    question: "How do you manage £300k across 10 partners you've never worked with?",
    subtitle: "30mn impressions in 3 months",
    category: "Building",
    client: "Novo Nordisk",
    context: "UK",
    featured: false,
    problem: "Market share was declining. The mandate was to lead the affiliate's first-ever media planning and buying initiative for the GLP-1 obesity portfolio, with £300k, 10+ unknown partners, and leadership watching closely. Everything had to be built from scratch while moving fast.",
    what_i_did: "Evaluated 15+ potential channels across reach, relevance, brand safety, and cost-efficiency. Built a distributed partner ecosystem rather than a single agency: media planning, creative, and analytics handled separately for best-in-class execution. Developed creative briefs for each channel and audience. Built performance tracking from scratch and managed weekly cross-partner optimisation through rapid iteration on early data.",
    outcomes: [
      { number: "30M", label: "impressions in 3 months" },
      { number: "10", label: "partners vetted and coordinated" },
      { number: "£300K", label: "media investment managed" },
    ],
    learnings: [
      "Strategic thinking translates across domains. I had never led media planning at this scale before. The key was knowing what questions to ask, even when I didn't know all the answers.",
      "There's a natural tension between building it right and moving fast. The discipline was establishing good processes while accepting imperfect execution in wave 1.",
      "Ten partners, multiple channels, cross-functional stakeholders, zero precedent. The skill was maintaining strategic clarity while orchestrating tactical execution."
    ]
  },
  {
    slug: "launch-campaign-social-media-suspended",
    archived: true, // Dec 2026: off-frame for the current positioning. Not built or listed; URL redirects to /work.
    published: "2026-04-24",
    updated: "2026-09-24",
    question: "How do you launch a campaign when social media got you suspended?",
    subtitle: "3-year paralysis to affiliate's highest CSAT score",
    category: "Entering",
    client: "Novo Nordisk",
    context: "UK",
    featured: false,
    problem: "Novo Nordisk UK hadn't run a LinkedIn campaign in three years. An ABPI suspension for previous social media misconduct had left the entire marketing team paralysed by compliance fear. 15+ stakeholders across legal, compliance, medical affairs, brand, and commercial, each with veto power. Competitors were dominating the digital health conversation while the team stayed silent.",
    what_i_did: "Mapped all 15 stakeholders by risk tolerance. Decided to bring complete mockups (exact copy, visual assets, ABPI compliance checklists) to what was supposed to be a concept meeting. Used a sequential approval strategy: medical affairs first, then legal, then brand, then presented to the full group with '3 functions already approved' momentum. Presented using a Shark Tank-style pitch format with a built-in kill-switch protocol.",
    outcomes: [
      { number: "1st", label: "approved social campaign in 3 years" },
      { number: "Highest", label: "ever CSAT for a webinar series" },
      { number: "15+", label: "stakeholders aligned across functions" }
    ],
    learnings: [
      "Influence isn't always about better arguments. Sometimes it's about addressing the unstated emotional barriers disguised as process concerns.",
      "PowerPoint decks don't reduce anxiety. Finished mockups, clear escalation protocols, and 'here's exactly what happens' specificity do.",
      "Breaking organisational paralysis requires understanding what's really blocking progress."
    ]
  },
  {
    slug: "ai-pilot-that-actually-works",
    published: "2026-04-24",
    updated: "2026-09-24",
    question: "How do you build an AI pilot that actually works?",
    subtitle: "10% time reduction, new team formation",
    category: "Scale",
    client: "Novo Nordisk",
    context: "Denmark",
    featured: false,
    problem: "Strategic intelligence teams at Novo Nordisk were drowning in manual processes while AI hype was everywhere in the company. Most 'AI initiatives' were solutions looking for problems: proof-of-concepts that never scaled and made teams more cynical about technology-enabled change. AI was failing because teams were solving the wrong problems.",
    what_i_did: "Flipped the question from 'what can AI do?' to 'what's slowing us down, and is AI the right solution?' Mapped workflows across Customer Insights, Competitive Intelligence, and Forecasting to find the highest-pain, highest-frequency process: knowledge discovery. Designed an AI-powered search tool, ran a phased pilot starting with 10 power users, iterated rapidly, and scaled to 50+ colleagues. Established AI champions and documented best practices.",
    outcomes: [
      { number: "10%", label: "reduction in turnaround time" },
      { number: "50+", label: "colleagues trained across 3 functions" },
      { number: "1", label: "dedicated AI in Insights team formed" }
    ],
    learnings: [
      "The technology was the easy part. I underestimated how much change management was needed for a 'simple' tool.",
      "Starting small was critical. Focusing on one high-pain process, proving value, then scaling built momentum and credibility.",
      "Innovation is about solving the right problem with the right tool at the right time."
    ]
  },
  {
    slug: "give-executives-time-back",
    archived: true, // Dec 2026: off-frame for the current positioning. Not built or listed; URL redirects to /work.
    published: "2026-04-24",
    updated: "2026-09-24",
    question: "How do you give busy execs time back?",
    subtitle: "Days of reporting to 75% faster decision-making",
    category: "Building",
    client: "Viacom18",
    context: "India",
    featured: false,
    problem: "Viacom18's leadership needed instant visibility into OTT viewership performance, but data was scattered across 10+ disconnected systems. Analysts spent hours pulling from each source, manually updating Excel spreadsheets, and reconciling conflicting numbers. A question like 'how did X perform?' should take 5 minutes. It was taking hours of analyst time and multiple emails.",
    what_i_did: "Started with the decisions executives actually needed to make, then worked backward to the data and visualisations that would enable them. Mapped all 10+ sources, built connectors for automated refresh, created a unified data model. Built a Power BI dashboard with four layers (executive, business unit, operational, competitive), each calibrated to its audience.",
    outcomes: [
      { number: "75%", label: "faster decision-making (hours → minutes)" },
      { number: "10+", label: "data sources unified" },
      { number: "Real-time", label: "visibility achieved" }
    ],
    learnings: [
      "The real problem was understanding what decisions executives needed to make and working backward to the data.",
      "My first dashboard had too many metrics because I wanted to be comprehensive. Simplifying to essentials paradoxically increased adoption.",
      "The 75% number came from tracking time from 'executive asks question' to 'executive receives actionable answer' before and after. Measuring ROI requires discipline."
    ]
  },
  {
    slug: "fix-customer-feedback-nobody-trusts",
    archived: true, // Dec 2026: off-frame for the current positioning. Not built or listed; URL redirects to /work.
    published: "2026-04-24",
    updated: "2026-09-24",
    question: "How do you fix a customer feedback system that nobody trusts?",
    subtitle: "7% submission boost, strategic redesign",
    category: "Finding",
    client: "Tata Steel",
    context: "India",
    featured: false,
    problem: "Tata Steel's Aashiyana platform had an NPS system that technically worked (data flowed, dashboards updated), but nobody believed the numbers. The system was measuring 'did our website load properly?' when leadership needed to know 'are we delighting customers through the entire purchase-to-installation journey?' Collecting feedback before customers had experienced anything was producing noise.",
    what_i_did: "Redesigned the NPS approach based on Reichheld's methodology. Moved capture from website popup to post-delivery completion (the first moment customers had experienced enough to form loyalty judgements). Compressed follow-up questions from 5-6 to maximum 2. Added respondent segmentation to ensure only target customers received surveys. Proposed an episode-based architecture breaking the full customer journey into measurable, actionable stages.",
    outcomes: [
      { number: "7%", label: "increase in NPS submission rate" },
      { number: "1st", label: "reliable post-delivery loyalty baseline" },
      { number: "5", label: "customer journey episodes mapped" }
    ],
    learnings: [
      "Measurement architecture is product design. The original system failed because it was designed for data collection convenience, not customer experience truth.",
      "Timing equals legitimacy. Asking for loyalty ratings before customers have experienced anything meaningful trains them to ignore your surveys.",
      "Episodes equal actionability. 'Overall experience' scores are too vague to fix. 'Installation episode' scores tell you exactly which installers need training."
    ]
  },
  {
    slug: "scale-ai-across-30-countries",
    published: "2026-04-24",
    updated: "2026-09-24",
    question: "How do you roll out Generative AI across 30+ countries?",
    subtitle: "A licence everyone has → a tool the majority actually use",
    category: "Scale",
    client: "Clinton Health Access Initiative",
    context: "USA",
    featured: true,
    highlight: true,
    homeTag: "Scale",
    problem: "CHAI bought access to generative AI tools for teams in 30+ countries. That decision took an afternoon. Getting people to use them was the real problem: thousands of staff, each in a different healthcare system, each starting from a different level of technical comfort, each choosing every day whether to open the tool or fall back on the way they already knew. Some workflows touched sensitive health data, which raised the stakes for anyone trying it for the first time. The brief read like a software rollout. The work was behaviour change at organisational scale.",
    what_i_did: "Ran it in stages instead of one launch. Progressive pilots to find which use cases actually stuck. Internal resources and training so people had a low-stakes way in. Governance for the things that matter, sensitive data especially, so a first-timer could use AI without worrying they'd break something. That took the organisation from a handful of early adopters to the majority of staff. The question has since shifted from 'is anyone using this' to 'what are the best users doing,' surfacing those use cases and scaling them across teams. Part-time engagement with CHAI's US HQ, ongoing.",
    outcomes: [
      { number: "30+", label: "countries in rollout scope" },
      { number: ">80%", label: "of staff now active users, up from early adopters" },
      { number: "3", label: "phases: pilots, enablement, governance" }
    ],
    learnings: [
      "AI licences are like gym memberships. Leadership buys them in an afternoon. Using them is a behaviour thousands of people have to choose every single day.",
      "Most of this job was human change management wearing an AI systems-design hat.",
      "Governance isn't what slows adoption down. Done right, it's what lets a nervous first-timer try AI without fear of breaking something."
    ]
  },
  {
    slug: "shape-market-maternal-ai-devices",
    published: "2026-04-24",
    updated: "2026-09-24",
    question: "How do you shape a market for AI-assisted ultrasound?",
    subtitle: "Niche idea → program design, donor narrative, and playbook",
    category: "Strategy",
    client: "Clinton Health Access Initiative",
    context: "USA",
    featured: false,
    homeTag: "Market shaping",
    problem: "'AI-assisted ultrasound will help pregnant women in low-income countries.' Probably true. But an organisation can't fund 'probably true.' The space was new and thinly mapped: no clear read on which devices were real, no evidence on whether the clinics that needed them could actually use them, and nothing a donor could write a cheque against. The idea had to become a program someone could fund and run.",
    what_i_did: "Started on supply: who actually makes these devices, and which of them are real. Mapped manufacturers against the things that decide whether a device survives contact with a rural clinic: commercial terms, evidence of real deployments, existing partnerships, service networks. Then demand: went through the literature on prior pilots to pull out what had worked, built a demand assessment, and took it into several countries to hear directly from the people who would have to deploy it. Fused both sides into three deliverables: a market-shaping strategy for internal use, a donor-facing narrative for fundraising, and a product annex holding the detailed breakdowns.",
    outcomes: [
      { number: "3", label: "core deliverables: strategy, donor narrative, product annex" },
      { number: "Multi-country", label: "demand assessment with prospective deployers" },
      { number: "1", label: "playbook for a space that had none" }
    ],
    learnings: [
      "A promising idea and a fundable program are not the same thing. The gap between them is supply detail, demand evidence, and a narrative a donor can act on.",
      "The test for a device is whether it survives contact with a rural clinic: service network, commercial terms, someone to call when it breaks.",
      "A demand assessment run from a desk is a guess. The useful version means sitting with the people who'd deploy the thing."
    ]
  },
  {
    slug: "find-signal-in-ai-hype",
    archived: true, // Dec 2026: off-frame for the current positioning. Not built or listed; URL redirects to /work.
    published: "2026-04-24",
    updated: "2026-09-24",
    question: "How do you find the signal in AI hype?",
    subtitle: "Invite-only community for FAANG & F500 execs",
    category: "Finding",
    client: "LevelUp Labs",
    context: "USA",
    featured: false,
    problem: "Most conversations about AI are noise. Think vendor pitches, 'AI-everything' hype, and second-hand takes from people who haven't shipped. The real signal lives with practitioners who've deployed and hit walls. That signal needs a closed, high-trust room to exist.",
    what_i_did: "Community Associate for Chai & AI, LevelUp Labs' invite-only community for AI practitioners from FAANG and Fortune 500 firms. Hosting monthly sessions on AI and productivity, curating conversations focused on shipped work rather than hype ('I tried deploying for X use case, hit Y walls, anyone seen Z paper?'), building use cases, and contributing to the 12K+ Substack.",
    outcomes: [
      { number: "12K+", label: "Substack subscribers" },
      { number: "Monthly", label: "sessions for FAANG + F500 AI practitioners" }
    ],
    learnings: [
      "Community in progress. Full reflection coming as it grows."
    ]
  },
  {
    slug: "build-a-ceo-an-ai-workforce",
    published: "2026-04-24",
    updated: "2026-09-24",
    question: "How do you build a CEO an AI workforce that actually holds?",
    subtitle: "Hundred small extractions → one dedicated agent each",
    category: "Scale",
    client: "$2.6B public tech company",
    context: "USA",
    featured: false,
    problem: "A public company CEO's time wasn't disappearing into big decisions. It was leaking into the hundred small extractions that come before one: dig through this report, summarise that call, draft the first pass of everything. A single assistant trying to cover all of that just becomes one more thing to manage.",
    what_i_did: "Mapped where the hours actually went, not where he assumed they went. Built one agent per job (research, synthesis, meeting prep, drafting), each wired directly into the tools he already used. The requirement: the system had to run without hand-holding through a day that changes every 20 minutes. Now expanding the same architecture company-wide.",
    outcomes: [
      { number: "4", label: "agents in daily use" },
      { number: "Company-wide", label: "rollout now underway" }
    ],
    learnings: [
      "Most of what ate his day was never actually his job: research, synthesis, first drafts. That's what the agents took over.",
      "One agent per job outperformed one assistant trying to do everything.",
      "The hard part was behavioural design, figuring out what he'd trust enough to stop double-checking."
    ]
  },
  {
    slug: "brand-for-millions-across-15-countries",
    published: "2026-04-24",
    updated: "2026-09-24",
    question: "How do you define a brand for millions of people across 15 countries?",
    seoTitle: "How do you define one brand across 15 countries?",
    subtitle: "Double-digit global preference boost",
    category: "Strategy",
    client: "Novo Nordisk",
    context: "Denmark",
    featured: false,
    problem: "Novo Nordisk needed brand positioning that worked for millions of people across 15+ countries with different healthcare systems, cultural attitudes, and regulatory environments. GLP-1 market had evolved from niche specialty to consumer-influenced phenomenon. The brand needed to succeed in both clinical credibility with healthcare providers and consumer appeal with patients...simultaneously, globally.",
    what_i_did: "Served on the core team developing global brand strategy for Novo Nordisk's leading obesity medication. Structured analysis across three lines of inquiry: market dynamics, consumer psychology, and clinical differentiation. Translated the 7000-person segmentation research into actionable positioning inputs. Developed the positioning framework balancing emotional and functional benefits, tested across stakeholder groups, built for global consistency with local flexibility.",
    outcomes: [
      { number: "15+", label: "countries covered in positioning" },
      { number: "Double-digit", label: "projected global preference improvement" },
      { number: "3", label: "strategic pillars developed" }
    ],
    learnings: [
      "Universal psychological patterns exist across markets, but you have to design your research to find them. Assuming local uniqueness produces local insights.",
      "The hardest creative tension in global brand work: maintaining a core that travels, while giving markets enough flexibility to feel local ownership.",
      "Brand strategy is only as good as its translation into execution. Shared language across regions and functions matters as much as the strategy itself."
    ]
  },
  {
    slug: "build-a-signal-scanner-for-a-pe-firm",
    published: "2026-04-24",
    updated: "2026-09-24",
    question: "How do you turn a thousand updates into one brief a team actually reads?",
    seoTitle: "How do you turn a thousand updates into one brief?",
    subtitle: "Thousand daily updates → one standing brief for a 10-person team",
    category: "Systems",
    client: "Foodtech PE firm",
    context: "USA",
    featured: false,
    problem: "A foodtech-focused PE firm's ten-person team had deal flow, portfolio activity, and competitor movement arriving from every direction, more volume than anyone could triage alone, with no shared way to tell which update actually mattered today.",
    what_i_did: "Defined what counted as signal for this specific portfolio instead of generic market news. Built a scoring layer that filters noise before it reaches the team, then delivered it as one standing brief the whole team reads together, instead of a dashboard people had to remember to check.",
    outcomes: [
      { number: "10", label: "team members reading one shared brief" },
      { number: "1", label: "standing brief replacing scattered updates" }
    ],
    learnings: [
      "Cutting volume mattered more than speeding delivery up.",
      "The actual work was editorial judgement: deciding what didn't need to reach anyone."
    ]
  },
  {
    slug: "ai-roadmap-that-pays-back",
    published: "2026-12-01",
    updated: "2026-12-01",
    question: "How do you turn AI wish lists into ROI?",
    subtitle: "6 wish lists → 29 use cases, each tied to revenue or cost",
    category: "Strategy",
    client: "Large enterprise",
    context: "Southeast Asia",
    featured: false,
    problem: "A large enterprise wanted a fast answer to where AI would pay off. Business units came with their own wishes. Each list made sense on its own. Put together, they overlapped, competed for the same budget, and none of them said what the return would be.",
    what_i_did: "Started with the outside view: where AI is already paying off in the sector and where it is still mostly slides. Ran on-site workshops with all business units. Then built the business case: every use case tied to a revenue or cost lever, with build and run costs, go-live timing, a three- and five-year value view. Added what keeps it honest after the workshop: a scoring model, risk framework where every tier has a named approver, and an operating model that says who owns what. Closed by picking the first process to redesign end to end, with its own value and ROI case.",
    outcomes: [
      { number: "29", label: "use cases sized by revenue or cost lever" },
      { number: "3 & 5 yr", label: "value case" },
      { number: "30", label: "working days, kickoff to final roadmap" }
    ],
    learnings: [
      "Adoption costs as much as the build. The recommendation was at least $1 of change (training, process redesign) for every $1 spent building.",
      "Every use case had to name its lever: revenue or cost. Exciting isn't a lever.",
      "We parked one promising use case because it had no baseline numbers. You can't prove ROI against nothing."
    ]
  },
  {
    slug: "build-a-media-tech-business",
    published: "2026-12-01",
    updated: "2026-12-01",
    question: "How do you build a media-tech business?",
    subtitle: "1M+ → nearly 2M subscribers, on a data and AI stack the team runs",
    category: "Systems",
    client: "Creator-led media business",
    context: "United States",
    featured: true,
    highlight: true,
    homeTag: "Systems",
    problem: "The channel had gone from tens of thousands to over a million subscribers in months. Growth wasn't the problem. Repeating it was. Which idea to make, which title and thumbnail to ship, where viewers drop off and what they watch next: all of it ran on instinct and one or two people's memory, with hundreds of past wins sitting in screenshots nobody could search.",
    what_i_did: "Came in as the founder's Chief Strategy and AI Officer (their name for the role) and turned the channel's decisions into systems. Built the data layer first: past tests, analytics exports and transcripts in one place. Then the tools on top of it: a forecast for every new upload, a weekly early warning, a list of older videos worth a new title or thumbnail, a scorecard for each upload's team review, a competitor radar, and AI assistants the team uses to check hooks and audience fit. The packaging checklist rewrites itself every day from the newest tests. Everything runs on a schedule, without anyone maintaining it.",
    outcomes: [
      { number: "1M+ → nearly 2M", label: "subscribers over the engagement" },
      { number: "10+", label: "live tools and AI assistants built for the team" },
      { number: "407", label: "past tests turned into rules that update daily" }
    ],
    learnings: [
      "Growth wasn't the problem; repeating it was. The job was to find the decision behind every number.",
      "Documents are static. Agent loops keep themselves current.",
      "Turning screenshots into rows was the unglamorous step everything else depends on."
    ]
  },
];

// Archived cases stay here for reference but are hidden everywhere: build, listings, browser fallbacks.
const cases = allCases.filter(c => !c.archived);

if (typeof module !== 'undefined') module.exports = cases;
