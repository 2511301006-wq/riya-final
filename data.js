/* ============================================
   NexusPolitik — Article Data Store
   Uses localStorage for persistence
   ============================================ */

const CATEGORY_MAP = {
    'antigravity-diplomacy': { label: 'Antigravity & Diplomacy', emoji: '🚀', color: '#00f0ff' },
    'quantum-geopolitics':   { label: 'Quantum Geopolitics',     emoji: '⚛️', color: '#7b61ff' },
    'space-governance':      { label: 'Space Governance',        emoji: '🌍', color: '#00d4aa' },
    'ai-warfare':            { label: 'AI & Warfare Ethics',     emoji: '🤖', color: '#ff6b6b' },
    'climate-tech':          { label: 'Climate Tech Politics',   emoji: '🌱', color: '#ffd93d' },
    'biotech-policy':        { label: 'Biotech & Policy',        emoji: '🧬', color: '#ff9ff3' }
};

const BANNER_GRADIENTS = [
    'linear-gradient(135deg, #0a1628 0%, #1a1a4e 50%, #0d3b66 100%)',
    'linear-gradient(135deg, #1a0a2e 0%, #2d1b69 50%, #11998e 100%)',
    'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
    'linear-gradient(135deg, #000428 0%, #004e92 100%)',
    'linear-gradient(135deg, #141e30 0%, #243b55 100%)',
    'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)'
];

const DEFAULT_ARTICLES = [
    {
        id: 'art-001',
        title: 'Antigravity Propulsion and the End of Geopolitical Borders',
        excerpt: 'If antigravity technology becomes viable, the concept of national borders — defined by mountains, rivers, and oceans — may become obsolete overnight. What does this mean for sovereignty?',
        content: `<p>For centuries, the geography of Earth has dictated the boundaries of nations. Mountain ranges, rivers, oceans, and deserts have served as natural barriers that shaped empires, trade routes, and military strategies. But what happens when a technology emerges that renders terrain irrelevant?</p>

<h2>The Promise of Antigravity</h2>
<p>Antigravity propulsion — the theoretical ability to counteract gravitational force — would revolutionize transportation in ways that make even the jet age seem primitive. Vehicles could move freely in three dimensions without regard for topography, weather, or existing infrastructure.</p>

<p>The implications for international relations are staggering. Consider these scenarios:</p>

<blockquote>If any nation can bypass natural barriers at will, the very concept of a defensible border ceases to exist. This is not merely a military problem — it is an existential challenge to the Westphalian state system.</blockquote>

<h2>Sovereignty in a Post-Terrain World</h2>
<p>The Treaty of Westphalia in 1648 established the modern concept of territorial sovereignty. For nearly four centuries, this framework has assumed that states control defined geographic areas. Antigravity technology challenges this assumption at its core.</p>

<p>Nations would need entirely new frameworks for:</p>
<ul>
<li><strong>Airspace management</strong> — Current aviation agreements assume flight corridors and controlled airspace. Antigravity vehicles operating at any altitude would make these frameworks obsolete.</li>
<li><strong>Trade regulation</strong> — Customs checkpoints rely on channeling goods through defined entry points. Free-moving transport would bypass these entirely.</li>
<li><strong>Military defense</strong> — Fortifications, naval blockades, and geographic strategic depth would lose their meaning.</li>
</ul>

<h2>A New Diplomatic Framework</h2>
<p>The international community would need to develop an entirely new body of law governing movement, sovereignty, and security in a post-gravity world. This could include three-dimensional territorial claims extending from Earth's surface to orbit, new concepts of "proximity sovereignty," and global governance bodies specifically tasked with managing antigravity technology.</p>

<p>The question is not whether this technology will emerge — it is whether our diplomatic institutions will be ready when it does.</p>`,
        category: 'antigravity-diplomacy',
        author: 'Dr. Elena Vasquez',
        date: '2026-04-28',
        readTime: 8,
        likes: 142,
        featured: true,
        tags: ['antigravity', 'sovereignty', 'borders', 'diplomacy', 'Westphalia']
    },
    {
        id: 'art-002',
        title: 'Quantum Computing and the Death of Diplomatic Secrecy',
        excerpt: 'Quantum computers capable of breaking RSA encryption could expose every classified diplomatic communication in history. Are foreign ministries prepared for this paradigm shift?',
        content: `<p>In the corridors of every foreign ministry, encrypted cables have long been the lifeblood of diplomacy. From the Zimmermann Telegram to modern-day WikiLeaks, the security of diplomatic communications has shaped the course of history. Quantum computing threatens to unravel this entire system.</p>

<h2>The Quantum Threat to Encryption</h2>
<p>RSA encryption, the backbone of modern digital security, relies on the difficulty of factoring large prime numbers. A sufficiently powerful quantum computer running Shor's algorithm could break RSA-2048 encryption in hours — a task that would take classical computers millions of years.</p>

<blockquote>When quantum computers can decrypt any message, the concept of diplomatic confidentiality — a cornerstone of international relations since the Congress of Vienna — will fundamentally change.</blockquote>

<h2>Harvest Now, Decrypt Later</h2>
<p>Intelligence agencies worldwide are already engaged in a strategy known as "harvest now, decrypt later." They are intercepting and storing encrypted diplomatic communications with the expectation that future quantum computers will be able to decrypt them. This means that today's most sensitive negotiations may become public knowledge within a decade.</p>

<h2>The Race for Quantum-Safe Diplomacy</h2>
<p>The response to this threat has spawned a new field: post-quantum cryptography. Nations are racing to develop and deploy encryption methods that can withstand quantum attacks. But the transition will take years, and the geopolitical implications of being early — or late — to this transition are enormous.</p>

<p>Countries that achieve quantum computing capability first will have an unprecedented intelligence advantage. This "quantum gap" could become the defining power asymmetry of the 21st century, far surpassing the nuclear divide of the Cold War.</p>`,
        category: 'quantum-geopolitics',
        author: 'Prof. James Chen',
        date: '2026-04-25',
        readTime: 7,
        likes: 98,
        featured: true,
        tags: ['quantum computing', 'encryption', 'intelligence', 'cybersecurity']
    },
    {
        id: 'art-003',
        title: 'The Outer Space Treaty at 60: Still Fit for Purpose?',
        excerpt: 'As private companies plan Mars colonies and nations eye lunar resources, the 1967 Outer Space Treaty faces its greatest test. Can Cold War-era law govern a new space race?',
        content: `<p>The Outer Space Treaty of 1967, formally the Treaty on Principles Governing the Activities of States in the Exploration and Use of Outer Space, was a remarkable achievement of Cold War diplomacy. Signed at the height of the space race, it established that outer space shall be free for exploration by all nations and cannot be claimed by sovereignty.</p>

<h2>A Treaty for a Different Era</h2>
<p>But the treaty was written for a world where only two superpowers had meaningful space capabilities. Today, dozens of nations and private corporations are active in space. SpaceX plans Mars colonization. NASA's Artemis program aims to establish a permanent lunar presence. China has built its own space station. India has demonstrated anti-satellite capabilities.</p>

<h2>The Resource Question</h2>
<p>Perhaps the most contentious issue is space resource extraction. The Outer Space Treaty declares that celestial bodies cannot be subject to "national appropriation." But does mining an asteroid constitute appropriation? The United States and Luxembourg have passed national laws permitting their citizens to own extracted space resources. Many nations view this as a violation of the treaty's spirit.</p>

<blockquote>The Moon Agreement of 1979 attempted to address resource extraction by declaring celestial resources the "common heritage of mankind." But none of the major spacefaring nations ratified it — a telling indicator of the tensions ahead.</blockquote>

<h2>Toward a New Framework</h2>
<p>What we need is a new international agreement that addresses the realities of 21st-century space activity: resource rights, environmental protection for celestial bodies, jurisdiction over permanent settlements, and the governance of commercial activities in space.</p>`,
        category: 'space-governance',
        author: 'Ambassador Sarah Kim',
        date: '2026-04-22',
        readTime: 9,
        likes: 115,
        featured: true,
        tags: ['space treaty', 'lunar resources', 'space law', 'governance']
    },
    {
        id: 'art-004',
        title: 'Autonomous Weapons and the Future of the Geneva Conventions',
        excerpt: 'As AI-powered lethal autonomous weapons become reality, existing international humanitarian law faces an unprecedented challenge. Who is accountable when a machine decides to kill?',
        content: `<p>The development of lethal autonomous weapons systems (LAWS) — weapons that can select and engage targets without human intervention — represents one of the most profound challenges to international humanitarian law since the development of nuclear weapons.</p>

<h2>The Accountability Gap</h2>
<p>International humanitarian law is built on the principle of individual criminal responsibility. A soldier who commits a war crime can be tried and punished. A commander who orders illegal attacks bears command responsibility. But when an AI system makes a targeting decision that results in civilian casualties, who bears responsibility?</p>

<p>The programmer? The commanding officer who deployed the system? The manufacturer? The head of state who authorized its use? This "accountability gap" threatens to undermine the entire framework of the laws of war.</p>

<h2>The Campaign to Ban Killer Robots</h2>
<p>A growing coalition of nations, NGOs, and AI researchers has called for a preemptive ban on fully autonomous weapons. They argue that the decision to take a human life should never be delegated to a machine. However, major military powers — including the United States, Russia, and China — have resisted binding restrictions, arguing that AI-enabled weapons could actually reduce civilian casualties through greater precision.</p>

<blockquote>The fundamental question is not whether AI can make better targeting decisions than humans — it may well be able to. The question is whether we want to live in a world where the decision to kill is made by algorithms.</blockquote>`,
        category: 'ai-warfare',
        author: 'Dr. Raj Patel',
        date: '2026-04-18',
        readTime: 10,
        likes: 187,
        featured: false,
        tags: ['autonomous weapons', 'AI', 'Geneva Conventions', 'ethics', 'warfare']
    },
    {
        id: 'art-005',
        title: 'Geoengineering: Who Gets to Control the Global Thermostat?',
        excerpt: 'Solar radiation management could cool the planet — but deploying it without global consensus could trigger international conflict. The governance challenge of the century.',
        content: `<p>As climate change accelerates, a controversial set of technologies known as geoengineering — deliberate large-scale intervention in Earth's climate system — is moving from science fiction to serious policy discussion. The most debated approach, solar radiation management (SRM), involves reflecting a small percentage of sunlight back into space to cool the planet.</p>

<h2>The Unilateral Temptation</h2>
<p>What makes SRM uniquely concerning from a geopolitical perspective is that it is both relatively cheap and could be deployed by a single nation. A country severely impacted by climate change could theoretically begin stratospheric aerosol injection for a few billion dollars per year — a fraction of its climate damage costs.</p>

<h2>Winners and Losers</h2>
<p>Climate modeling suggests that SRM would not cool the planet uniformly. It could alter monsoon patterns, affecting agriculture in South and Southeast Asia. It could change precipitation patterns across Africa. One nation's solution could become another nation's disaster.</p>

<blockquote>Geoengineering governance is perhaps the most complex international cooperation challenge humanity has ever faced. It requires global consensus on interventions that will inevitably create winners and losers.</blockquote>

<h2>Building a Governance Framework</h2>
<p>The international community urgently needs a governance framework for geoengineering that includes mechanisms for inclusive decision-making, compensation for adversely affected nations, monitoring and accountability, and the ability to halt deployment if unexpected effects emerge.</p>`,
        category: 'climate-tech',
        author: 'Dr. Amara Osei',
        date: '2026-04-15',
        readTime: 8,
        likes: 93,
        featured: false,
        tags: ['geoengineering', 'climate change', 'governance', 'solar radiation']
    },
    {
        id: 'art-006',
        title: 'CRISPR Diplomacy: Gene Editing and the New Bioethics Arms Race',
        excerpt: 'As gene-editing technology advances, nations face diverging regulatory approaches that could create a new kind of international competition — with humanity itself as the battleground.',
        content: `<p>The CRISPR-Cas9 revolution has made gene editing faster, cheaper, and more precise than anyone imagined possible. While the technology holds enormous promise for treating genetic diseases, it also raises profound questions about human enhancement, bioweapons, and the very definition of what it means to be human.</p>

<h2>The Regulatory Divide</h2>
<p>Nations have taken dramatically different approaches to regulating gene editing. While most Western countries have banned human germline editing (changes that are inherited by future generations), enforcement varies widely. China's regulatory environment, despite tightening after the He Jiankui scandal, remains less restrictive in practice.</p>

<h2>Enhancement and Inequality</h2>
<p>If genetic enhancement becomes possible — increasing intelligence, physical capabilities, or disease resistance — it could create a new axis of global inequality. Nations or individuals with access to enhancement technologies would gain fundamental advantages over those without.</p>

<blockquote>The prospect of genetically enhanced populations raises questions that make nuclear nonproliferation look straightforward. At least nuclear weapons don't reproduce.</blockquote>

<h2>Toward International Bioethics Governance</h2>
<p>The international community needs a robust framework for governing gene editing that balances scientific freedom with ethical constraints, ensures equitable access to therapeutic applications, prevents the development of biological weapons, and establishes clear lines around human enhancement.</p>`,
        category: 'biotech-policy',
        author: 'Dr. Yuki Tanaka',
        date: '2026-04-12',
        readTime: 7,
        likes: 76,
        featured: false,
        tags: ['CRISPR', 'gene editing', 'bioethics', 'regulation']
    },
    {
        id: 'art-007',
        title: 'The Antigravity Arms Race: Military Implications of Gravity Control',
        excerpt: 'If a single nation achieves antigravity technology, it would possess the most transformative military advantage since nuclear weapons. How should the world prepare?',
        content: `<p>The military implications of antigravity technology would be difficult to overstate. A nation capable of deploying vehicles and weapons platforms that can hover indefinitely, accelerate without regard for terrain, and operate in three dimensions without the constraints of aerodynamics would possess an overwhelming military advantage.</p>

<h2>Beyond Air Superiority</h2>
<p>Current military doctrine is built around concepts of air superiority, naval dominance, and territorial control. Antigravity would collapse these categories into a single domain. An antigravity vehicle would be simultaneously an aircraft, a submarine, and a land vehicle — rendering existing force structures obsolete.</p>

<h2>The Deterrence Problem</h2>
<p>Nuclear deterrence works because all parties understand the catastrophic consequences of nuclear war. But antigravity-based military superiority wouldn't necessarily involve mass destruction — it would simply make conventional resistance futile. This creates a deterrence gap that existing strategic frameworks cannot address.</p>

<blockquote>The nation that first achieves antigravity capability faces a choice that will define human civilization: use it for dominance, or share it for collective advancement.</blockquote>

<h2>A Call for Preemptive Governance</h2>
<p>Unlike nuclear weapons, which were developed and then governed, the international community has the opportunity to establish governance frameworks for antigravity technology before it exists. This would be unprecedented — and absolutely necessary.</p>`,
        category: 'antigravity-diplomacy',
        author: 'Gen. Marcus Webb (Ret.)',
        date: '2026-04-08',
        readTime: 6,
        likes: 203,
        featured: false,
        tags: ['antigravity', 'military', 'arms race', 'deterrence']
    },
    {
        id: 'art-008',
        title: 'Digital Sovereignty: How Nations Are Building Quantum Internet Walls',
        excerpt: 'The race to build national quantum communication networks is creating a new digital Iron Curtain. What happens when information itself becomes a geopolitical weapon?',
        content: `<p>China's successful deployment of the Micius quantum satellite and its 2,000-kilometer quantum key distribution network between Beijing and Shanghai signaled the beginning of a new era in information geopolitics. Quantum communication networks promise theoretically unbreakable encryption — and the nations that control them will control the flow of information.</p>

<h2>The New Digital Divide</h2>
<p>As nations race to build sovereign quantum communication infrastructure, a new form of digital divide is emerging. Countries with quantum networks will be able to communicate with absolute security, while those without will remain vulnerable to quantum-enabled surveillance.</p>

<h2>Implications for Global Governance</h2>
<p>The United Nations, international financial institutions, and other global governance bodies rely on secure communications between member states. If some nations can guarantee the security of their communications while others cannot, it creates a fundamental asymmetry in international institutions.</p>

<blockquote>We are witnessing the emergence of a quantum curtain — an invisible but impenetrable barrier between nations that possess quantum communication technology and those that do not.</blockquote>`,
        category: 'quantum-geopolitics',
        author: 'Prof. Li Wei',
        date: '2026-04-05',
        readTime: 6,
        likes: 64,
        featured: false,
        tags: ['quantum internet', 'digital sovereignty', 'encryption', 'China']
    },
    {
        id: 'art-009',
        title: 'Mars Governance: Designing Democracy for the Red Planet',
        excerpt: 'As Mars colonization timelines accelerate, the question of governance structures for off-world settlements becomes urgent. Will Mars be democratic — and whose democracy?',
        content: `<p>SpaceX's stated goal of establishing a self-sustaining Mars colony raises governance questions that political theorists haven't grappled with since the founding of the American republic. How should a Mars settlement be governed? What rights should colonists have? And who has the authority to make these decisions?</p>

<h2>The Corporate Colony Problem</h2>
<p>If private companies establish the first Mars settlements, they will initially function as corporate entities operating under their home country's jurisdiction. But as settlements grow and become self-sustaining, the question of self-governance becomes inevitable. History offers cautionary tales: the East India Company's governance of India shows the dangers of corporate sovereignty.</p>

<h2>Constitutional Questions</h2>
<p>A Mars constitution would need to address questions that Earth-based constitutions take for granted: who controls life support systems? How are scarce resources allocated? What are the reproductive rights of colonists when population growth directly impacts resource consumption?</p>

<blockquote>The governance of Mars will be humanity's greatest political experiment — an opportunity to build political institutions from scratch, informed by millennia of experience with both the successes and failures of governance on Earth.</blockquote>`,
        category: 'space-governance',
        author: 'Dr. Priya Sharma',
        date: '2026-04-01',
        readTime: 8,
        likes: 149,
        featured: false,
        tags: ['Mars', 'colonization', 'governance', 'democracy', 'SpaceX']
    }
];

/* ---- Storage helpers ---- */
function getStoredArticles() {
    try {
        const stored = localStorage.getItem('nexuspolitik_articles');
        return stored ? JSON.parse(stored) : null;
    } catch { return null; }
}

function saveArticles(articles) {
    try {
        localStorage.setItem('nexuspolitik_articles', JSON.stringify(articles));
    } catch (e) { console.warn('Storage full', e); }
}

function initArticles() {
    let articles = getStoredArticles();
    if (!articles || articles.length === 0) {
        articles = [...DEFAULT_ARTICLES];
        saveArticles(articles);
    }
    return articles;
}

function getAllArticles() {
    return initArticles();
}

function getArticleById(id) {
    return getAllArticles().find(a => a.id === id);
}

function addArticle(article) {
    const articles = getAllArticles();
    articles.unshift(article);
    saveArticles(articles);
    return article;
}

function generateId() {
    return 'art-' + Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

function formatDate(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

function getCategoryInfo(cat) {
    return CATEGORY_MAP[cat] || { label: cat, emoji: '📄', color: '#888' };
}

function getBannerGradient(index) {
    return BANNER_GRADIENTS[index % BANNER_GRADIENTS.length];
}
