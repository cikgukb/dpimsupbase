import type { LucideIcon } from 'lucide-react'

export type MemberRole = 'pending_member' | 'approved_member' | 'admin'
export type RequestStatus = 'pending' | 'accepted' | 'declined'
export type ContentStatus = 'draft' | 'review' | 'published' | 'archived'
export type PledgeCategory = 'zakat' | 'wang' | 'kepakaran' | 'vendor_produk' | 'masa_tenaga'

export interface Profile {
  id: string
  name: string
  email: string
  role: MemberRole
  company: string
  title: string
  avatar: string
  joinedAt: string
}

export interface BusinessProfile {
  id: string
  ownerId: string
  name: string
  company: string
  title: string
  phone: string
  email: string
  address: string
  industry: string
  location: string
  offers: string[]
  needs: string[]
  status: 'active' | 'pending_review'
}

export interface BusinessCard {
  id: string
  ownerId: string
  imageUrl: string
  extracted: Pick<BusinessProfile, 'name' | 'company' | 'title' | 'phone' | 'email' | 'address'>
  confidence: number
  status: 'review' | 'synced' | 'duplicate'
  capturedAt: string
}

export interface MatchRequest {
  id: string
  requesterId: string
  targetId: string
  purpose: string
  status: RequestStatus
  createdAt: string
}

export interface EventItem {
  id: string
  title: string
  date: string
  venue: string
  rsvpCount: number
  userRsvp?: boolean
}

export interface ContributionPledge {
  id: string
  profileId: string
  category: PledgeCategory
  amount?: number
  description: string
  status: 'new' | 'contacted' | 'fulfilled'
}

export interface ContentItem {
  id: string
  type: 'tip' | 'hadis' | 'video'
  title: string
  excerpt: string
  source?: string
  status: ContentStatus
}

export interface AuditLog {
  id: string
  actor: string
  action: string
  createdAt: string
}

export interface NavItem {
  path: string
  label: string
  icon: LucideIcon
  adminOnly?: boolean
}
