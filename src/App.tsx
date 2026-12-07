import { useState } from 'react'
import { Play, Menu, X, ArrowUpRight, Mail, MessageCircle } from 'lucide-react'

const EMAIL = 'keerthanans1993@gmail.com'
const WHATSAPP = 'https://wa.me/917736355848'

const NAV = [
  { label: 'ABOUT', href: '#about' },
  { label: 'RESULTS', href: '#results' },
  { label: 'JOYPLAN', href: '#joyplan' },
  { label: 'WORK', href: '#work' },
  { label: 'PROCESS', href: '#process' },
  { label: 'TALK', href: '#talk' },
]

function Logo() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 256 256" fill="none" aria-label="Keerthana logo">
      <path
        d="M 0 0 L 96 0 L 96 104 L 176 0 L 256 0 L 256 40 L 160 128 L 256 216 L 256 256 L 176 256 L 96 152 L 96 256 L 0 256 Z"
        fill="white"
      />
    </svg>
  )
}

function Pixel({ children }: { children: React.ReactNode }) {
  return <span className="font-pixel font-normal text-[1.25em] inline-block leading-none align-baseline">{children}</span>
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="font-pixel text-base tracking-widest text-white/50 uppercase mb-3">{children}</p>
}

function SectionTitle({ kicker, title, pixel }: { kicker: string; title: string; pixel: string }) {
  return (
    <div className="mb-10 sm:mb-14">
      <Label>{kicker}</Label>
      <h2 className="text-3xl sm:text-4xl md:text-5xl uppercase tracking-wide font-normal" style={{ lineHeight: 0.85 }}>
        {title} <Pixel>{pixel}</Pixel>
      </h2>
    </div>
  )
}

/* ── Data (Meta Ads Manager exports, 6 Nov – 5 Dec 2026) ── */
const TOP_STATS = [
  { value: '426', label: 'Leads & WhatsApp chats generated' },
  { value: '₹19.9K', label: 'Ad spend managed across 3 brands' },
  { value: '85K+', label: 'Impressions delivered' },
  { value: '₹26', label: 'Cost per demo-booking lead (Joyplan)' },
]

const JOYPLAN_CAMPAIGNS = [
  { name: 'Demo booking leads', goal: 'Instant-form leads', result: '126 leads', cost: '₹26.27 / lead', spend: '₹3,310', note: '30.4K impressions · 321 link clicks' },
  { name: 'South India video leads', goal: 'Instant-form leads (live)', result: '32 leads', cost: '₹33.59 / lead', spend: '₹1,075', note: '1,954 3-sec video plays' },
  { name: 'South India dealership', goal: 'Partner / dealer leads', result: '29 leads', cost: '₹68.40 / lead', spend: '₹1,983', note: 'B2B channel recruitment' },
  { name: 'Sales executive hiring', goal: 'WhatsApp conversations', result: '78 chats', cost: '₹7.36 / chat', spend: '₹574', note: 'Talent pipeline for the sales team' },
  { name: 'Calicut sales hiring', goal: 'Instant-form leads', result: '31 leads', cost: '₹15.83 / lead', spend: '₹491', note: 'Hyper-local, Kozhikode branch' },
  { name: 'Kerala & Bengaluru awareness', goal: 'Reach', result: '8,132 reached', cost: '₹3.60 CPM', spend: '₹29', note: 'Warm-up audience for retargeting' },
]

const THREE_SIXTY = [
  { title: 'Paid acquisition', body: 'Meta lead-form, WhatsApp and video campaigns for demo bookings, dealerships and hiring across Kerala, Karnataka and South India.' },
  { title: 'Website & funnel', body: 'joyplanindia.com built around one action: book a free 30-minute demo. Lead form, demo-format picker, WhatsApp hand-off.' },
  { title: 'Positioning', body: '“Measure Smarter. Design Faster. Impress Better.” A laser device + 2D/3D design app sold to interior designers, architects, civil engineers and modular-kitchen makers.' },
  { title: 'Content & creative', body: 'Reels, explainer video and static creatives tested per profession, plus pricing-led messaging for Starter, Professional and Business plans.' },
  { title: 'Sales enablement', body: 'Lead routing to the sales team, follow-up scripts and dealer recruitment. Marketing and sales share one pipeline.' },
  { title: 'Hiring marketing', body: 'Recruitment campaigns that filled the sales team pipeline at ₹7–16 per candidate conversation.' },
]

const WORK = [
  {
    tag: 'Sustainable fashion · E-commerce',
    title: 'Dear Tomorrow',
    role: '360° digital marketing & brand strategy · 2025 – present',
    points: [
      'Meta Ads end-to-end: targeting, creative testing, performance tracking',
      'STP, customer personas, value propositions and full-funnel mapping',
      'WordPress + WooCommerce store, product pages and SEO content',
      'Ad creatives and social assets in Canva',
    ],
  },
  {
    tag: 'CRM app · SaaS',
    title: 'CRM product launch',
    role: 'Go-to-market & sales · ongoing',
    points: [
      'Working closely with the product team during the app build',
      'Positioning, ideal-customer profile and sales messaging',
      'Lead generation and demo funnel for early customers',
      'Feedback loop from sales calls back into the product',
    ],
  },
  {
    tag: 'Agency · Zelto Tech',
    title: 'Multi-brand performance',
    role: 'Performance marketing · 09/2026 – present',
    points: [
      '85 WhatsApp chats at ₹2.28 each for a Bengaluru sales hiring drive',
      'B2B accounting leads in Dubai & KSA (high-ticket, international)',
      'Holiday-season WhatsApp campaign for a travel stays brand (live)',
      'Google Ads, GA4, Tag Manager tracking and reporting',
    ],
  },
]

const PROCESS = [
  { n: '01', title: 'Research', body: 'Market, competitors, Google Trends and Similarweb. Who buys, why, and what they compare you to.' },
  { n: '02', title: 'Position', body: 'STP, personas and one clear promise. The ad, the page and the sales call say the same thing.' },
  { n: '03', title: 'Build the funnel', body: 'Landing page or instant form, WhatsApp hand-off, tracking with GA4, GTM and Zapier.' },
  { n: '04', title: 'Launch & test', body: 'Small budgets, several creatives and audiences. Cut what loses fast, scale what wins.' },
  { n: '05', title: 'Report & scale', body: 'Cost per lead, lead quality and what sales says. Plain numbers every week.' },
]

const TOOLS = ['Meta Ads Manager', 'Google Ads', 'GA4', 'Tag Manager', 'TikTok Ads', 'WordPress', 'WooCommerce', 'Shopify', 'Zapier', 'Canva', 'Google Trends', 'Similarweb', 'ChatGPT', 'Claude']

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="relative w-full bg-black text-white">
      {/* ═════════ HERO (single locked viewport) ═════════ */}
      <section className="relative min-h-screen lg:h-screen w-full overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover lg:scale-[1.2]"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260725_114042_d2ed2a89-f2fa-449b-9609-da456344257b.mp4"
          autoPlay
          muted
          loop
          playsInline
        />

        <div className="relative z-10 flex min-h-screen lg:h-full flex-col px-5 sm:px-6 md:px-10 lg:px-14">
          {/* 1. Navbar */}
          <nav className="flex items-center justify-between py-6">
            <a href="#" aria-label="Home"><Logo /></a>
            <div className="hidden md:flex gap-8 text-sm tracking-wide">
              {NAV.map((l) => (
                <a key={l.label} href={l.href} className="hover:opacity-70 transition-opacity">{l.label}</a>
              ))}
            </div>
            <button className="md:hidden p-2 hover:opacity-70 transition-opacity" onClick={() => setMenuOpen(true)} aria-label="Open menu">
              <Menu size={24} />
            </button>
          </nav>

          {/* 2. Meta grid */}
          <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            <div>
              <h2 className="text-lg md:text-xl tracking-wide leading-tight">
                <span className="font-normal">KEERTHANA</span>
                <br />
                <span className="font-pixel text-2xl md:text-3xl">N S SUNDER</span>
              </h2>
              <p className="text-[10px] text-white/50 mt-3">*</p>
              <p className="font-pixel mt-1 text-xs text-white/60 leading-relaxed">
                Civil engineer turned marketer -
                <br />
                I plan a funnel the way
                <br />
                I'd plan a building:
                <br />
                foundation first
              </p>
            </div>

            <div className="text-right lg:text-left">
              <h2 className="text-lg md:text-xl tracking-wide leading-tight">
                <span className="font-normal">PERFORMANCE &</span>
                <br />
                <span className="font-pixel text-2xl md:text-3xl">360° MARKETING</span>
              </h2>
            </div>

            <div>
              <Label>What I Do</Label>
              <p className="text-sm text-white/90 leading-relaxed max-w-[260px]">
                I build the whole growth engine: brand strategy, positioning, funnels, ads, websites and automation, so strangers
                become customers
              </p>
            </div>

            <div className="text-right lg:text-left">
              <Label>Services</Label>
              <ul className="text-sm text-white/90 leading-relaxed space-y-0.5">
                <li>Meta & Google Ads</li>
                <li>Lead Generation & WhatsApp Funnels</li>
                <li>Brand Strategy & Positioning</li>
                <li>Website & E-commerce (WP/Shopify)</li>
                <li>Tracking: GA4, GTM, Zapier</li>
                <li>Content & Ad Creatives</li>
              </ul>
            </div>
          </div>

          {/* 3. Spacer */}
          <div className="flex-1" />

          {/* 4. Bottom */}
          <div className="pb-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-end">
              <h1
                className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] tracking-wide uppercase font-normal"
                style={{ lineHeight: 0.72 }}
              >
                I TURN ADS
                <br />
                INTO <Pixel>QUALIFIED</Pixel>
                <br />
                LEADS & 360°
                <br />
                <Pixel>GROWTH</Pixel>
              </h1>

              <div className="flex flex-col gap-4 sm:gap-6 justify-end">
                <a
                  href="#joyplan"
                  className="self-start flex items-center gap-3 border border-white/30 px-6 py-3 backdrop-blur-sm bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <Play size={14} fill="white" />
                  <span className="text-sm tracking-wider">SEE THE JOYPLAN CASE</span>
                </a>

                <div className="self-start lg:self-end flex flex-wrap items-stretch gap-2 sm:gap-3 text-sm text-white/80">
                  <div className="bg-[#0B0B0B] px-3 sm:px-4 py-2 flex items-center gap-2">
                    <span className="font-bold text-sm sm:text-base tracking-tight">426</span>
                    <span className="text-white/50 text-xs">leads & chats</span>
                  </div>
                  <div className="bg-[#0B0B0B] px-3 sm:px-4 py-2 flex items-center gap-2">
                    <span className="font-bold text-lg sm:text-xl">₹26</span>
                    <span className="text-white/50 text-xs">per demo lead</span>
                  </div>
                  <div className="bg-[#0B0B0B] px-3 sm:px-4 py-2 flex items-center gap-2">
                    <span className="font-bold text-[10px] sm:text-xs tracking-tight">META · GOOGLE · GA4</span>
                    <span className="text-white/50 text-xs">x3 brands</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 sm:mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 pt-4">
              <p className="text-xs text-white/60">
                Open to freelance, contract or full-time.{' '}
                <a href="#talk" className="text-red-500 hover:text-red-400 transition-colors">Schedule a call</a>
              </p>
              <p className="text-xs text-white/60 sm:text-right">
                16 live campaigns &bull; 3 brands &bull; last 30 days, 6 Nov – 5 Dec 2026
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═════════ RESULTS ═════════ */}
      <section id="results" className="px-5 sm:px-6 md:px-10 lg:px-14 py-20 sm:py-28 border-t border-white/10">
        <SectionTitle kicker="Proof, not promises" title="The last" pixel="30 days" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
          {TOP_STATS.map((s) => (
            <div key={s.label} className="bg-black p-6 sm:p-8">
              <p className="font-pixel text-5xl sm:text-6xl leading-none">{s.value}</p>
              <p className="mt-3 text-sm text-white/60 max-w-[200px]">{s.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-white/40">Source: Meta Ads Manager exports, 6 Nov – 5 Dec 2026, 7-day click / 1-day view attribution.</p>
      </section>

      {/* ═════════ JOYPLAN CASE STUDY ═════════ */}
      <section id="joyplan" className="px-5 sm:px-6 md:px-10 lg:px-14 py-20 sm:py-28 border-t border-white/10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 mb-14">
          <div>
            <Label>Featured case · 360° marketing</Label>
            <h2 className="text-4xl sm:text-5xl md:text-6xl uppercase tracking-wide font-normal" style={{ lineHeight: 0.8 }}>
              JOYPLAN <Pixel>INDIA</Pixel>
            </h2>
            <a
              href="https://joyplanindia.com"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm text-red-500 hover:text-red-400 transition-colors"
            >
              joyplanindia.com <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="text-white/80 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              Joyplan sells a laser measurement device and a 2D/3D interior design app (floor plans, 3D views, CAD export, AI-assisted
              design) to interior designers, architects, civil engineers and modular-kitchen businesses. Head office in Bengaluru,
              branch in Kozhikode.
            </p>
            <p>
              I run its marketing end to end: paid ads, the website funnel, positioning, content and the hand-off to sales.
              My civil engineering degree and interior design diploma mean I speak the customer's language. I know what a site
              measurement costs a designer in time.
            </p>
          </div>
        </div>

        {/* 360 grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 mb-14">
          {THREE_SIXTY.map((t, i) => (
            <div key={t.title} className="bg-black p-6 sm:p-8">
              <p className="font-pixel text-white/40 text-lg">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-2 text-lg tracking-wide uppercase">{t.title}</h3>
              <p className="mt-2 text-sm text-white/60 leading-relaxed">{t.body}</p>
            </div>
          ))}
        </div>

        {/* campaign table */}
        <div className="flex items-end justify-between flex-wrap gap-4 mb-6">
          <h3 className="text-xl sm:text-2xl uppercase tracking-wide">Joyplan campaigns <span className="font-pixel text-white/50">· 6 Nov – 5 Dec</span></h3>
          <div className="flex gap-2 text-sm">
            <span className="bg-[#0B0B0B] px-4 py-2"><b>296</b> <span className="text-white/50 text-xs">leads & chats</span></span>
            <span className="bg-[#0B0B0B] px-4 py-2"><b>₹7,462</b> <span className="text-white/50 text-xs">total spend</span></span>
            <span className="bg-[#0B0B0B] px-4 py-2"><b>₹25</b> <span className="text-white/50 text-xs">blended cost / result</span></span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="text-left text-white/40 font-pixel text-base tracking-widest uppercase border-b border-white/10">
                <th className="py-3 pr-4 font-normal">Campaign</th>
                <th className="py-3 pr-4 font-normal">Objective</th>
                <th className="py-3 pr-4 font-normal">Result</th>
                <th className="py-3 pr-4 font-normal">Cost</th>
                <th className="py-3 pr-4 font-normal">Spend</th>
                <th className="py-3 font-normal">Note</th>
              </tr>
            </thead>
            <tbody>
              {JOYPLAN_CAMPAIGNS.map((c) => (
                <tr key={c.name} className="border-b border-white/10">
                  <td className="py-4 pr-4">{c.name}</td>
                  <td className="py-4 pr-4 text-white/60">{c.goal}</td>
                  <td className="py-4 pr-4 font-semibold">{c.result}</td>
                  <td className="py-4 pr-4 text-white/80">{c.cost}</td>
                  <td className="py-4 pr-4 text-white/60">{c.spend}</td>
                  <td className="py-4 text-white/50">{c.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ═════════ OTHER WORK ═════════ */}
      <section id="work" className="px-5 sm:px-6 md:px-10 lg:px-14 py-20 sm:py-28 border-t border-white/10">
        <SectionTitle kicker="Selected work" title="More brands I" pixel="grow" />
        <div className="grid md:grid-cols-3 gap-px bg-white/10">
          {WORK.map((w) => (
            <article key={w.title} className="bg-black p-6 sm:p-8 flex flex-col">
              <p className="font-pixel text-sm tracking-widest text-white/50 uppercase">{w.tag}</p>
              <h3 className="mt-3 text-2xl uppercase tracking-wide">{w.title}</h3>
              <p className="mt-1 text-xs text-white/50">{w.role}</p>
              <ul className="mt-6 space-y-2 text-sm text-white/80 leading-relaxed">
                {w.points.map((p) => (
                  <li key={p} className="flex gap-2"><span className="text-red-500">•</span>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* ═════════ PROCESS ═════════ */}
      <section id="process" className="px-5 sm:px-6 md:px-10 lg:px-14 py-20 sm:py-28 border-t border-white/10">
        <SectionTitle kicker="How I work" title="From research to" pixel="revenue" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {PROCESS.map((p) => (
            <div key={p.n} className="border-t border-white/30 pt-4">
              <p className="font-pixel text-3xl text-white/40">{p.n}</p>
              <h3 className="mt-2 uppercase tracking-wide">{p.title}</h3>
              <p className="mt-2 text-sm text-white/60 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═════════ ABOUT ═════════ */}
      <section id="about" className="px-5 sm:px-6 md:px-10 lg:px-14 py-20 sm:py-28 border-t border-white/10">
        <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-16 items-start">
          <img
            src={`${import.meta.env.BASE_URL}keerthana.jpg`}
            alt="Keerthana N S Sunder"
            className="w-full max-w-md aspect-[4/5] object-cover object-top grayscale hover:grayscale-0 transition-all duration-700"
          />
          <div>
            <Label>About</Label>
            <h2 className="text-3xl sm:text-4xl md:text-5xl uppercase tracking-wide font-normal" style={{ lineHeight: 0.85 }}>
              Engineer's mind, <Pixel>marketer's</Pixel> instinct
            </h2>
            <div className="mt-8 space-y-4 text-white/80 leading-relaxed max-w-2xl">
              <p>
                I'm Keerthana, a performance and digital marketer based in Wayanad, Kerala, working with brands across India and
                the Gulf. I started in civil engineering and interior design, so I'm used to measuring before I build and
                checking the numbers before I scale.
              </p>
              <p>
                Today I run Meta and Google campaigns at Zelto Tech, lead 360° marketing for Joyplan India, built Dear Tomorrow's
                brand and store from the ground up, and work with a CRM product team on its go-to-market and sales.
                I've completed the AI-Powered Performance Marketing program at Entri Elevate.
              </p>
            </div>

            <div className="mt-10 grid sm:grid-cols-2 gap-8">
              <div>
                <Label>Education</Label>
                <ul className="text-sm text-white/80 space-y-2">
                  <li>B.Tech, Civil Engineering · M.G. University</li>
                  <li>Master Diploma, Interior & Exterior Design · Dream Zone, Kochi</li>
                  <li>AI-Powered Performance Marketing · Entri Elevate (completed)</li>
                </ul>
              </div>
              <div>
                <Label>Tools</Label>
                <div className="flex flex-wrap gap-2">
                  {TOOLS.map((t) => (
                    <span key={t} className="bg-[#0B0B0B] border border-white/10 px-3 py-1 text-xs text-white/80">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═════════ TALK ═════════ */}
      <section id="talk" className="px-5 sm:px-6 md:px-10 lg:px-14 py-24 sm:py-32 border-t border-white/10">
        <Label>Let's talk</Label>
        <h2 className="text-4xl sm:text-6xl md:text-7xl uppercase tracking-wide font-normal" style={{ lineHeight: 0.8 }}>
          Ready to build a <Pixel>brand</Pixel>
          <br />
          that actually <Pixel>sells?</Pixel>
        </h2>
        <p className="mt-8 max-w-xl text-white/70 leading-relaxed">
          Open to freelance, contract or full-time work. Tell me where your business is stuck: positioning, website, ads,
          follow-up or automation. I'll show you where I'd start.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="flex items-center gap-3 bg-red-500 hover:bg-red-400 transition-colors px-6 py-3 text-sm tracking-wider">
            <MessageCircle size={16} /> WHATSAPP ME
          </a>
          <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 border border-white/30 px-6 py-3 bg-white/5 hover:bg-white/10 transition-colors text-sm tracking-wider">
            <Mail size={16} /> {EMAIL}
          </a>
        </div>
        <div className="mt-24 pt-6 border-t border-white/10 flex flex-wrap justify-between gap-4 text-xs text-white/40">
          <span className="flex items-center gap-3"><Logo /> Keerthana N S Sunder · Wayanad, Kerala</span>
          <span>© 2026</span>
        </div>
      </section>

      {/* ═════════ MOBILE MENU ═════════ */}
      <div
        className={`fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-6">
          <Logo />
          <button className="p-2 hover:opacity-70 transition-opacity" onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <X size={24} />
          </button>
        </div>
        <nav className="flex flex-col items-center justify-center flex-1 gap-8">
          {NAV.map((l, i) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className={`text-2xl tracking-widest transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: menuOpen ? `${100 + i * 60}ms` : '0ms' }}
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  )
}
