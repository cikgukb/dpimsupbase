import {
  BarChart3,
  BookOpenCheck,
  CalendarDays,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  Database,
  HandHeart,
  Handshake,
  Home,
  Library,
  Menu,
  PlaySquare,
  Search,
  ShieldCheck,
  UserCheck,
  Users,
  XCircle,
} from 'lucide-react'
import { NavLink, Route, Routes } from 'react-router-dom'
import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { isSupabaseConfigured } from './lib/supabase'
import { formatDate, formatMoney, formatTime } from './lib/format'
import { useDpimData } from './hooks/useDpimData'
import type { BusinessCard, BusinessProfile, ContentItem, MatchRequest, NavItem } from './types'

const navItems: NavItem[] = [
  { path: '/', label: 'Utama', icon: Home },
  { path: '/scan', label: 'Scan', icon: Camera },
  { path: '/directory', label: 'Direktori', icon: Library },
  { path: '/matching', label: 'Matching', icon: Handshake },
  { path: '/events', label: 'Acara', icon: CalendarDays },
  { path: '/contribute', label: 'Sumbangan', icon: HandHeart },
  { path: '/learn', label: 'Tips & Hadis', icon: BookOpenCheck },
  { path: '/videos', label: 'Video', icon: PlaySquare },
  { path: '/admin', label: 'Admin', icon: BarChart3, adminOnly: true },
]

function DpimLogo() {
  return (
    <div className="brand-mark" aria-label="Dewan Perdagangan Islam Malaysia">
      <svg viewBox="0 0 256 256" aria-hidden="true">
        <rect width="256" height="256" fill="#fff" />
        <circle cx="72" cy="111" r="6" fill="#e51d34" />
        <circle cx="127" cy="68" r="6" fill="#e51d34" />
        <g fill="#075f54" transform="skewX(-9)">
          <rect x="91" y="54" width="10" height="70" rx="5" />
          <rect x="108" y="55" width="10" height="69" rx="5" />
          <rect x="124" y="82" width="10" height="42" rx="5" />
          <rect x="140" y="83" width="10" height="41" rx="5" />
          <rect x="156" y="84" width="10" height="40" rx="5" />
        </g>
        <text x="128" y="150" fill="#075f54" fontFamily="Arial, Helvetica, sans-serif" fontSize="17" fontWeight="800" textAnchor="middle">
          DEWAN PERDAGANGAN
        </text>
        <text x="128" y="172" fontFamily="Arial, Helvetica, sans-serif" fontSize="16" fontWeight="800" textAnchor="middle">
          <tspan fill="#e51d34">ISLAM</tspan>
          <tspan fill="#075f54"> MALAYSIA</tspan>
        </text>
      </svg>
    </div>
  )
}

function App() {
  const data = useDpimData()

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <DpimLogo />
        <nav className="side-nav" aria-label="Navigasi utama">
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} end={item.path === '/'}>
              <item.icon size={18} />
              <span>{item.label}</span>
              {item.adminOnly && <small>Admin</small>}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <Database size={17} />
          <span>{isSupabaseConfigured ? 'Supabase live' : 'Data demo lokal'}</span>
        </div>
      </aside>

      <div className="workspace">
        <header className="topbar">
          <button className="icon-button" aria-label="Buka menu">
            <Menu size={20} />
          </button>
          <div>
            <p className="eyeline">DPIM Business Network</p>
            <h1>Pusat Tindakan</h1>
          </div>
          <label className="search-box">
            <Search size={17} />
            <input placeholder="Cari ahli, syarikat, industri..." />
          </label>
          <div className="user-chip">
            <span>{data.currentUser.avatar}</span>
            <div>
              <strong>{data.currentUser.name}</strong>
              <small>{roleLabel(data.currentUser.role)}</small>
            </div>
          </div>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Dashboard {...data} />} />
            <Route path="/scan" element={<ScanPage {...data} />} />
            <Route path="/directory" element={<DirectoryPage {...data} />} />
            <Route path="/matching" element={<MatchingPage {...data} />} />
            <Route path="/events" element={<EventsPage {...data} />} />
            <Route path="/contribute" element={<ContributePage {...data} />} />
            <Route path="/learn" element={<LearnPage {...data} />} />
            <Route path="/videos" element={<VideosPage {...data} />} />
            <Route path="/admin" element={<AdminPage {...data} />} />
          </Routes>
        </main>
      </div>

      <nav className="bottom-nav" aria-label="Navigasi mobile">
        {navItems.slice(0, 5).map((item) => (
          <NavLink key={item.path} to={item.path} end={item.path === '/'}>
            <item.icon size={20} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

type Data = ReturnType<typeof useDpimData>

function Dashboard({
  analytics,
  cards,
  content,
  currentUser,
  events,
  matches,
}: Data) {
  const latestTip = content.find((item) => item.type === 'tip')
  const nextEvent = events[0]

  return (
    <div className="page-stack">
      <section className="member-hero">
        <div>
          <p className="eyeline">Assalamualaikum,</p>
          <h2>{currentUser.name}</h2>
          <span className="status-pill approved">
            <ShieldCheck size={16} /> {roleLabel(currentUser.role)}
          </span>
        </div>
        <div className="hero-actions">
          <QuickAction to="/scan" icon={Camera} label="Scan Kad" />
          <QuickAction to="/directory" icon={Library} label="Direktori" />
          <QuickAction to="/matching" icon={Handshake} label="Matching" />
          <QuickAction to="/events" icon={CalendarDays} label="Acara" />
        </div>
      </section>

      <section className="stats-grid">
        <StatCard label="Ahli diluluskan" value={analytics.approvedMembers} icon={Users} trend="+18% bulan ini" />
        <StatCard label="Menunggu kelulusan" value={analytics.pendingMembers} icon={UserCheck} tone="warn" />
        <StatCard label="Imbasan kad" value={analytics.scanTotal} icon={Camera} trend="+27% bulan ini" />
        <StatCard label="Intro diterima" value={analytics.accepted} icon={CheckCircle2} trend="Metrik matching" />
        <StatCard label="RSVP acara" value={analytics.rsvpTotal} icon={CalendarDays} trend="Total aktif" />
      </section>

      <section className="dashboard-grid">
        <Panel title="Imbasan Kad Terkini" link="/scan">
          {cards.slice(0, 3).map((card) => (
            <CardReviewRow key={card.id} card={card} />
          ))}
        </Panel>
        <Panel title="Permintaan Matching" link="/matching">
          {matches.slice(0, 3).map((match) => (
            <MatchRow key={match.id} match={match} />
          ))}
        </Panel>
        <Panel title="Acara Akan Datang" link="/events">
          <EventMini event={nextEvent} />
        </Panel>
        <Panel title="Tips Pemasaran Percuma" link="/learn">
          <div className="content-note">
            <strong>{latestTip?.title}</strong>
            <p>{latestTip?.excerpt}</p>
          </div>
        </Panel>
      </section>
    </div>
  )
}

function ScanPage({ actions, cards, businesses }: Data) {
  const [activeCard, setActiveCard] = useState<BusinessCard | null>(cards[0] ?? null)
  const duplicate = activeCard
    ? businesses.some(
        (business) =>
          business.email === activeCard.extracted.email ||
          business.phone === activeCard.extracted.phone ||
          business.company.toLowerCase() === activeCard.extracted.company.toLowerCase(),
      )
    : false

  return (
    <div className="page-stack">
      <PageHeader
        title="Scan Kad Bisnes"
        description="Imbas gambar kad, semak hasil AI, kemudian sync ke direktori rasmi."
        action={<button onClick={() => setActiveCard(actions.extractCard())}>Simulasi AI Scan</button>}
      />
      <section className="two-column">
        <div className="scan-dropzone">
          <Camera size={38} />
          <h3>Ambil atau upload gambar kad</h3>
          <p>Dalam produksi, gambar disimpan ke bucket `business-card-images` sebelum Edge Function extract field.</p>
          <input type="file" accept="image/*" aria-label="Upload business card" />
        </div>
        <div className="review-panel">
          <h3>Semakan sebelum sync</h3>
          {activeCard ? (
            <>
              <div className="confidence">
                <span>Confidence AI</span>
                <strong>{Math.round(activeCard.confidence * 100)}%</strong>
              </div>
              {duplicate && (
                <div className="warning-box">Kemungkinan duplicate ditemui berdasarkan email, telefon atau syarikat.</div>
              )}
              <div className="form-grid">
                {Object.entries(activeCard.extracted).map(([key, value]) => (
                  <label key={key}>
                    <span>{fieldLabel(key)}</span>
                    <input defaultValue={value} />
                  </label>
                ))}
              </div>
              <button className="primary" onClick={() => actions.syncCard(activeCard)}>
                Sync ke Direktori Rasmi
              </button>
            </>
          ) : (
            <EmptyState title="Belum ada kad disemak" action="Mulakan scan pertama" />
          )}
        </div>
      </section>
    </div>
  )
}

function DirectoryPage({ businesses, actions }: Data) {
  const [query, setQuery] = useState('')
  const filtered = useMemo(
    () =>
      businesses.filter((business) =>
        [business.name, business.company, business.industry, business.location, ...business.offers, ...business.needs]
          .join(' ')
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [businesses, query],
  )

  return (
    <div className="page-stack">
      <PageHeader title="Direktori Bisnes" description="Database rasmi ahli yang sudah diluluskan." />
      <label className="wide-search">
        <Search size={18} />
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari nama, industri, lokasi..." />
      </label>
      <div className="directory-list">
        {filtered.map((business) => (
          <BusinessCardRow key={business.id} business={business} onIntro={() => actions.requestIntro(business.ownerId, `Intro kepada ${business.company}`)} />
        ))}
      </div>
    </div>
  )
}

function MatchingPage({ actions, matches }: Data) {
  return (
    <div className="page-stack">
      <PageHeader title="Business Matching" description="Intro dikira berjaya apabila penerima accept request." />
      <div className="table-card">
        {matches.map((match) => (
          <div className="table-row" key={match.id}>
            <div>
              <strong>{match.purpose}</strong>
              <span>{formatDate(match.createdAt)}</span>
            </div>
            <StatusBadge status={match.status} />
            <div className="row-actions">
              <button onClick={() => actions.updateMatch(match.id, 'accepted')}>Terima</button>
              <button className="ghost-danger" onClick={() => actions.updateMatch(match.id, 'declined')}>Tolak</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function EventsPage({ actions, events }: Data) {
  return (
    <div className="page-stack">
      <PageHeader title="Makluman Acara" description="Lihat acara rasmi dan hantar RSVP." />
      <div className="cards-grid">
        {events.map((event) => (
          <article className="event-card" key={event.id}>
            <div className="date-badge">
              <strong>{new Date(event.date).getDate()}</strong>
              <span>{new Intl.DateTimeFormat('ms-MY', { month: 'short' }).format(new Date(event.date))}</span>
            </div>
            <div>
              <h3>{event.title}</h3>
              <p>{formatDate(event.date)} - {formatTime(event.date)}</p>
              <p>{event.venue}</p>
              <button className={event.userRsvp ? 'confirmed' : 'primary'} onClick={() => actions.toggleRsvp(event.id)}>
                {event.userRsvp ? 'Anda RSVP' : 'RSVP'}
              </button>
            </div>
            <span className="metric">{event.rsvpCount} RSVP</span>
          </article>
        ))}
      </div>
    </div>
  )
}

function ContributePage({ actions, pledges }: Data) {
  const [category, setCategory] = useState('zakat')
  return (
    <div className="page-stack">
      <PageHeader title="Apa Boleh Sumbang" description="Pledge direkod untuk follow-up rasmi admin DPIM." />
      <section className="two-column">
        <div className="review-panel">
          <h3>Daftar pledge baru</h3>
          <label>
            <span>Jenis sumbangan</span>
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="zakat">Zakat</option>
              <option value="wang">Wang</option>
              <option value="kepakaran">Kepakaran</option>
              <option value="vendor_produk">Vendor / Produk</option>
              <option value="masa_tenaga">Masa / Tenaga</option>
            </select>
          </label>
          <button className="primary" onClick={() => actions.addPledge(category as never, 'Pledge baru daripada ahli DPIM', category === 'zakat' ? 1000 : undefined)}>
            Hantar Pledge
          </button>
        </div>
        <Panel title="Pledge Aktif">
          {pledges.map((pledge) => (
            <div className="pledge-row" key={pledge.id}>
              <span>{pledge.category.replace('_', ' / ')}</span>
              <strong>{pledge.amount ? formatMoney(pledge.amount) : pledge.description}</strong>
            </div>
          ))}
        </Panel>
      </section>
    </div>
  )
}

function LearnPage({ actions, content }: Data) {
  return (
    <div className="page-stack">
      <PageHeader
        title="Tips, Hadis & Zakat"
        description="AI boleh bantu draft tips, tetapi semua kandungan perlu review sebelum publish."
        action={<button onClick={actions.generateTipDraft}>Jana Draft AI</button>}
      />
      <div className="cards-grid">
        {content.filter((item) => item.type !== 'video').map((item) => (
          <ContentCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}

function VideosPage({ content }: Data) {
  const video = content.find((item) => item.type === 'video')
  return (
    <div className="page-stack">
      <PageHeader title="Ruangan Video" description="Video rasmi, ceramah, dan kisah tokoh untuk ahli." />
      <section className="video-panel">
        <iframe
          title="Biografi Ir. Sholah Athiyah"
          src="https://www.youtube.com/embed/nBgvH3oGze0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
        <div>
          <h3>{video?.title}</h3>
          <p>{video?.excerpt}</p>
          <a href={video?.source} target="_blank" rel="noreferrer">Buka di YouTube</a>
        </div>
      </section>
    </div>
  )
}

function AdminPage({ actions, analytics, auditLogs, content, profiles }: Data) {
  const pending = profiles.filter((profile) => profile.role === 'pending_member')
  return (
    <div className="page-stack">
      <PageHeader title="Dashboard Admin" description="Analitik operasi dan semakan rasmi DPIM." />
      <section className="stats-grid">
        <StatCard label="Pending members" value={analytics.pendingMembers} icon={UserCheck} tone="warn" />
        <StatCard label="Approved members" value={analytics.approvedMembers} icon={Users} />
        <StatCard label="Accepted intros" value={analytics.accepted} icon={Handshake} />
        <StatCard label="Content review" value={analytics.draftContent} icon={ClipboardCheck} tone="warn" />
        <StatCard label="Pledge value" value={formatMoney(analytics.pledgeTotal)} icon={HandHeart} />
      </section>
      <section className="dashboard-grid">
        <Panel title="Approve Members">
          {pending.map((profile) => (
            <div className="approval-row" key={profile.id}>
              <span>{profile.avatar}</span>
              <div>
                <strong>{profile.name}</strong>
                <p>{profile.company} - {profile.title}</p>
              </div>
              <button onClick={() => actions.approveMember(profile.id)}>Approve</button>
            </div>
          ))}
        </Panel>
        <Panel title="Kandungan Menunggu Semakan">
          {content.filter((item) => item.status !== 'published').map((item) => (
            <ContentCard compact key={item.id} item={item} />
          ))}
        </Panel>
        <Panel title="Audit Log">
          {auditLogs.map((log) => (
            <div className="audit-row" key={log.id}>
              <strong>{log.action}</strong>
              <span>{log.actor} - {formatDate(log.createdAt)}</span>
            </div>
          ))}
        </Panel>
      </section>
    </div>
  )
}

function QuickAction({ icon: Icon, label, to }: { icon: typeof Home; label: string; to: string }) {
  return (
    <NavLink className="quick-action" to={to}>
      <Icon size={22} />
      <span>{label}</span>
    </NavLink>
  )
}

function StatCard({ icon: Icon, label, tone, trend, value }: { icon: typeof Home; label: string; tone?: 'warn'; trend?: string; value: number | string }) {
  return (
    <article className="stat-card">
      <div className={tone === 'warn' ? 'stat-icon warn' : 'stat-icon'}>
        <Icon size={19} />
      </div>
      <span>{label}</span>
      <strong>{value}</strong>
      {trend && <small>{trend}</small>}
    </article>
  )
}

function PageHeader({ action, description, title }: { action?: ReactNode; description: string; title: string }) {
  return (
    <section className="page-header">
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      {action}
    </section>
  )
}

function Panel({ children, link, title }: { children: ReactNode; link?: string; title: string }) {
  return (
    <section className="panel">
      <header>
        <h3>{title}</h3>
        {link && <NavLink to={link}>Lihat semua</NavLink>}
      </header>
      <div className="panel-body">{children}</div>
    </section>
  )
}

function CardReviewRow({ card }: { card: BusinessCard }) {
  return (
    <div className="review-row">
      <div className="card-thumb">{card.extracted.company.slice(0, 2).toUpperCase()}</div>
      <div>
        <strong>{card.extracted.name}</strong>
        <p>{card.extracted.company}</p>
      </div>
      <span className={card.status === 'duplicate' ? 'badge danger' : 'badge'}>{statusText(card.status)}</span>
    </div>
  )
}

function MatchRow({ match }: { match: MatchRequest }) {
  return (
    <div className="match-row">
      <Handshake size={18} />
      <div>
        <strong>{match.purpose}</strong>
        <p>{formatDate(match.createdAt)}</p>
      </div>
      <StatusBadge status={match.status} />
    </div>
  )
}

function EventMini({ event }: { event: { title: string; date: string; venue: string; rsvpCount: number } }) {
  return (
    <div className="event-mini">
      <div className="date-badge">
        <strong>{new Date(event.date).getDate()}</strong>
        <span>{new Intl.DateTimeFormat('ms-MY', { month: 'short' }).format(new Date(event.date))}</span>
      </div>
      <div>
        <strong>{event.title}</strong>
        <p>{event.venue}</p>
        <span>{event.rsvpCount} RSVP</span>
      </div>
    </div>
  )
}

function BusinessCardRow({ business, onIntro }: { business: BusinessProfile; onIntro: () => void }) {
  return (
    <article className="business-row">
      <div className="avatar">{business.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}</div>
      <div className="business-main">
        <h3>{business.name}</h3>
        <p>{business.title} - {business.company}</p>
        <div className="tag-row">
          <span>{business.industry}</span>
          <span>{business.location}</span>
          {business.offers.slice(0, 2).map((offer) => <span key={offer}>{offer}</span>)}
        </div>
      </div>
      <button onClick={onIntro}>Minta Intro</button>
    </article>
  )
}

function ContentCard({ compact, item }: { compact?: boolean; item: ContentItem }) {
  return (
    <article className={compact ? 'content-card compact' : 'content-card'}>
      <div className="content-icon">{item.type === 'hadis' ? <BookOpenCheck size={20} /> : <ClipboardCheck size={20} />}</div>
      <div>
        <span className="eyeline">{item.type}</span>
        <h3>{item.title}</h3>
        <p>{item.excerpt}</p>
        {item.type === 'hadis' && !item.source && <div className="warning-box">Sumber wajib sebelum publish.</div>}
      </div>
      <span className="badge">{item.status}</span>
    </article>
  )
}

function StatusBadge({ status }: { status: MatchRequest['status'] }) {
  const icons = {
    accepted: CheckCircle2,
    declined: XCircle,
    pending: ClipboardCheck,
  }
  const Icon = icons[status]
  return (
    <span className={`status-badge ${status}`}>
      <Icon size={15} />
      {status === 'accepted' ? 'Diterima' : status === 'declined' ? 'Ditolak' : 'Menunggu'}
    </span>
  )
}

function EmptyState({ action, title }: { action: string; title: string }) {
  return (
    <div className="empty-state">
      <Camera size={28} />
      <strong>{title}</strong>
      <p>{action}</p>
    </div>
  )
}

function roleLabel(role: string) {
  if (role === 'admin') return 'Pentadbir'
  if (role === 'approved_member') return 'Ahli Diluluskan'
  return 'Menunggu Kelulusan'
}

function statusText(status: string) {
  if (status === 'synced') return 'Disync'
  if (status === 'duplicate') return 'Duplicate'
  return 'Semakan'
}

function fieldLabel(key: string) {
  const labels: Record<string, string> = {
    address: 'Alamat',
    company: 'Nama syarikat',
    email: 'Email',
    name: 'Nama',
    phone: 'No telefon',
    title: 'Jawatan',
  }
  return labels[key] ?? key
}

export default App
