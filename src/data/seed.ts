import type {
  AuditLog,
  BusinessCard,
  BusinessProfile,
  ContentItem,
  ContributionPledge,
  EventItem,
  MatchRequest,
  Profile,
} from '../types'

export const currentUser: Profile = {
  id: 'p-ahmad',
  name: 'Ahmad Faris',
  email: 'ahmad@dpim.org.my',
  role: 'admin',
  company: 'DPIM Business Network',
  title: 'Pentadbir Komuniti',
  avatar: 'AF',
  joinedAt: '2026-05-01',
}

export const profiles: Profile[] = [
  currentUser,
  {
    id: 'p-nurul',
    name: 'Nurul Hidayah',
    email: 'nurul@mutiara.my',
    role: 'approved_member',
    company: 'Mutiara Resources Sdn Bhd',
    title: 'Managing Director',
    avatar: 'NH',
    joinedAt: '2026-04-21',
  },
  {
    id: 'p-farid',
    name: 'Farid Iskandar',
    email: 'farid@amanahfoods.my',
    role: 'approved_member',
    company: 'Amanah Foods',
    title: 'Pengarah Operasi',
    avatar: 'FI',
    joinedAt: '2026-04-28',
  },
  {
    id: 'p-siti',
    name: 'Siti Aisyah',
    email: 'siti@aisyahconsulting.my',
    role: 'pending_member',
    company: 'Aisyah Consulting',
    title: 'Founder',
    avatar: 'SA',
    joinedAt: '2026-05-13',
  },
]

export const businessProfiles: BusinessProfile[] = [
  {
    id: 'b-nurul',
    ownerId: 'p-nurul',
    name: 'Nurul Hidayah',
    company: 'Mutiara Resources Sdn Bhd',
    title: 'Managing Director',
    phone: '+6012-345 7788',
    email: 'nurul@mutiara.my',
    address: 'No 18, Jalan Diplomatik, Putrajaya',
    industry: 'Pembekalan Korporat',
    location: 'Putrajaya',
    offers: ['Bekalan pejabat', 'Hadiah korporat', 'Logistik ringan'],
    needs: ['Rakan pengedaran', 'Pembekal makanan halal'],
    status: 'active',
  },
  {
    id: 'b-farid',
    ownerId: 'p-farid',
    name: 'Farid Iskandar',
    company: 'Amanah Foods',
    title: 'Pengarah Operasi',
    phone: '+6013-778 9920',
    email: 'farid@amanahfoods.my',
    address: 'Seksyen 13, Shah Alam, Selangor',
    industry: 'F&B Halal',
    location: 'Shah Alam',
    offers: ['Katering korporat', 'Produk sejuk beku halal'],
    needs: ['Pembiayaan mesin', 'Saluran hotel'],
    status: 'active',
  },
  {
    id: 'b-hassan',
    ownerId: 'p-hassan',
    name: 'Hassan Basri',
    company: 'Basri Digital',
    title: 'IT Consultant',
    phone: '+6019-621 4450',
    email: 'hassan@basridigital.my',
    address: 'Taman Melawati, Kuala Lumpur',
    industry: 'Teknologi',
    location: 'Kuala Lumpur',
    offers: ['Automasi operasi', 'Dashboard Supabase', 'Latihan AI'],
    needs: ['Rakan jualan B2B', 'Akses komuniti usahawan'],
    status: 'active',
  },
]

export const businessCards: BusinessCard[] = [
  {
    id: 'card-1',
    ownerId: 'p-ahmad',
    imageUrl: '',
    extracted: {
      name: 'Nurul Hidayah',
      company: 'Mutiara Resources Sdn Bhd',
      title: 'Managing Director',
      phone: '+6012-345 7788',
      email: 'nurul@mutiara.my',
      address: 'Putrajaya',
    },
    confidence: 0.94,
    status: 'review',
    capturedAt: '2026-05-12T10:24:00',
  },
]

export const matchRequests: MatchRequest[] = [
  {
    id: 'm-1',
    requesterId: 'p-ahmad',
    targetId: 'p-farid',
    purpose: 'Minta intro untuk katering program DPIM',
    status: 'pending',
    createdAt: '2026-05-13T09:30:00',
  },
  {
    id: 'm-2',
    requesterId: 'p-nurul',
    targetId: 'p-farid',
    purpose: 'Kerjasama pembekalan makanan mentah',
    status: 'accepted',
    createdAt: '2026-05-11T13:10:00',
  },
]

export const events: EventItem[] = [
  {
    id: 'e-1',
    title: 'Forum Usahawan Muslim Malaysia 2026',
    date: '2026-05-17T09:00:00',
    venue: 'Dewan Tun Razak, Kuala Lumpur',
    rsvpCount: 142,
    userRsvp: true,
  },
  {
    id: 'e-2',
    title: 'Bengkel Zero Cost Marketing untuk SME',
    date: '2026-05-24T14:00:00',
    venue: 'Menara DPIM, Shah Alam',
    rsvpCount: 68,
  },
  {
    id: 'e-3',
    title: 'Majlis Penderma & Zakat DPIM 2026',
    date: '2026-06-07T20:30:00',
    venue: 'Hotel Tenera, Bangi',
    rsvpCount: 132,
  },
]

export const pledges: ContributionPledge[] = [
  {
    id: 'pl-1',
    profileId: 'p-nurul',
    category: 'zakat',
    amount: 48650,
    description: 'Zakat perniagaan tahunan untuk diselaraskan dengan sekretariat.',
    status: 'new',
  },
  {
    id: 'pl-2',
    profileId: 'p-farid',
    category: 'kepakaran',
    description: 'Sedia beri slot latihan operasi F&B halal untuk ahli baru.',
    status: 'contacted',
  },
]

export const contentItems: ContentItem[] = [
  {
    id: 'c-1',
    type: 'tip',
    title: '7 Cara Naikkan Jualan Tanpa Kos Iklan',
    excerpt: 'Gunakan testimoni pelanggan, referral ahli, dan follow-up selepas event.',
    status: 'review',
  },
  {
    id: 'c-2',
    type: 'hadis',
    title: 'Hadis: Keutamaan Pemberi Manfaat kepada Orang Lain',
    excerpt: 'Semakan editorial diperlukan sebelum publish.',
    source: 'Sumber hadis perlu disahkan oleh editor DPIM.',
    status: 'review',
  },
  {
    id: 'c-3',
    type: 'video',
    title: 'Biografi Ir. Sholah Athiyah',
    excerpt: 'Video inspirasi ruangan ilmu dan tokoh.',
    source: 'https://youtu.be/nBgvH3oGze0?si=pJvJ-zw5NqaMwDIT',
    status: 'published',
  },
]

export const auditLogs: AuditLog[] = [
  {
    id: 'a-1',
    actor: 'Admin DPIM',
    action: 'Meluluskan profil Nurul Hidayah',
    createdAt: '2026-05-13T11:40:00',
  },
  {
    id: 'a-2',
    actor: 'Sistem AI',
    action: 'Menjana draf tips zero cost marketing',
    createdAt: '2026-05-13T12:20:00',
  },
]
