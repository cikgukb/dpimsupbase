import { useMemo, useState } from 'react'
import {
  auditLogs as auditSeed,
  businessCards as cardSeed,
  businessProfiles as businessSeed,
  contentItems as contentSeed,
  currentUser,
  events as eventSeed,
  matchRequests as matchSeed,
  pledges as pledgeSeed,
  profiles as profileSeed,
} from '../data/seed'
import type {
  BusinessCard,
  BusinessProfile,
  ContentItem,
  ContributionPledge,
  EventItem,
  MatchRequest,
  Profile,
} from '../types'

const extractedFallback: BusinessCard['extracted'] = {
  name: 'Aiman Hakimi',
  company: 'Hakimi Solutions',
  title: 'Pengarah Urusan',
  phone: '+6017-480 9030',
  email: 'aiman@hakimisolutions.my',
  address: 'Cyberjaya, Selangor',
}

export function useDpimData() {
  const [profiles, setProfiles] = useState<Profile[]>(profileSeed)
  const [businesses, setBusinesses] = useState<BusinessProfile[]>(businessSeed)
  const [cards, setCards] = useState<BusinessCard[]>(cardSeed)
  const [matches, setMatches] = useState<MatchRequest[]>(matchSeed)
  const [events, setEvents] = useState<EventItem[]>(eventSeed)
  const [pledges, setPledges] = useState<ContributionPledge[]>(pledgeSeed)
  const [content, setContent] = useState<ContentItem[]>(contentSeed)

  const analytics = useMemo(() => {
    const accepted = matches.filter((match) => match.status === 'accepted').length
    const pendingMembers = profiles.filter((profile) => profile.role === 'pending_member').length
    const approvedMembers = profiles.filter((profile) => profile.role !== 'pending_member').length
    const draftContent = content.filter((item) => item.status === 'review' || item.status === 'draft').length
    const pledgeTotal = pledges.reduce((sum, pledge) => sum + (pledge.amount ?? 0), 0)

    return {
      accepted,
      approvedMembers,
      draftContent,
      pendingMembers,
      pledgeTotal,
      rsvpTotal: events.reduce((sum, event) => sum + event.rsvpCount, 0),
      scanTotal: cards.length,
    }
  }, [cards.length, content, events, matches, pledges, profiles])

  function approveMember(profileId: string) {
    setProfiles((items) =>
      items.map((profile) =>
        profile.id === profileId ? { ...profile, role: 'approved_member' } : profile,
      ),
    )
  }

  function extractCard() {
    const duplicate = businesses.some(
      (profile) =>
        profile.email === extractedFallback.email ||
        profile.phone === extractedFallback.phone ||
        profile.company.toLowerCase() === extractedFallback.company.toLowerCase(),
    )

    const card: BusinessCard = {
      id: `card-${Date.now()}`,
      ownerId: currentUser.id,
      imageUrl: '',
      extracted: extractedFallback,
      confidence: 0.91,
      status: duplicate ? 'duplicate' : 'review',
      capturedAt: new Date().toISOString(),
    }

    setCards((items) => [card, ...items])
    return card
  }

  function syncCard(card: BusinessCard) {
    const newBusiness: BusinessProfile = {
      id: `b-${Date.now()}`,
      ownerId: currentUser.id,
      ...card.extracted,
      industry: 'Perkhidmatan Profesional',
      location: 'Selangor',
      offers: ['Konsultasi operasi', 'Automasi proses'],
      needs: ['Rakan strategik', 'Akses event networking'],
      status: 'active',
    }

    setBusinesses((items) => [newBusiness, ...items])
    setCards((items) =>
      items.map((item) => (item.id === card.id ? { ...item, status: 'synced' } : item)),
    )
  }

  function requestIntro(targetId: string, purpose: string) {
    const request: MatchRequest = {
      id: `m-${Date.now()}`,
      requesterId: currentUser.id,
      targetId,
      purpose,
      status: 'pending',
      createdAt: new Date().toISOString(),
    }

    setMatches((items) => [request, ...items])
  }

  function updateMatch(matchId: string, status: MatchRequest['status']) {
    setMatches((items) =>
      items.map((match) => (match.id === matchId ? { ...match, status } : match)),
    )
  }

  function toggleRsvp(eventId: string) {
    setEvents((items) =>
      items.map((event) => {
        if (event.id !== eventId) return event
        const nextRsvp = !event.userRsvp
        return {
          ...event,
          userRsvp: nextRsvp,
          rsvpCount: event.rsvpCount + (nextRsvp ? 1 : -1),
        }
      }),
    )
  }

  function addPledge(category: ContributionPledge['category'], description: string, amount?: number) {
    setPledges((items) => [
      {
        id: `pl-${Date.now()}`,
        profileId: currentUser.id,
        category,
        amount,
        description,
        status: 'new',
      },
      ...items,
    ])
  }

  function generateTipDraft() {
    const draft: ContentItem = {
      id: `c-${Date.now()}`,
      type: 'tip',
      title: 'AI Draft: Follow-up 24 Jam Selepas Networking',
      excerpt:
        'Hantar mesej ringkas dengan konteks perbualan, satu tawaran jelas, dan ajakan tindakan yang kecil.',
      status: 'review',
    }
    setContent((items) => [draft, ...items])
  }

  return {
    analytics,
    auditLogs: auditSeed,
    businesses,
    cards,
    content,
    currentUser,
    events,
    matches,
    pledges,
    profiles,
    actions: {
      addPledge,
      approveMember,
      extractCard,
      generateTipDraft,
      requestIntro,
      syncCard,
      toggleRsvp,
      updateMatch,
    },
  }
}
