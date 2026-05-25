import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type {
  FamilyMember,
  FamilyMemberInput,
  FamilyProfile,
  WeeklyGuideDay,
} from '../domain/types'
import { createId } from '../utils/formatters'
import { clearPersistedFamilyData } from '../utils/privacy'

type LegacyMember = Omit<FamilyMember, 'specialFeeding' | 'trainingGoal'> & {
  specialFeeding?: FamilyMember['specialFeeding'] | string
  trainingGoal?: FamilyMember['trainingGoal']
}

type FamilyStore = FamilyProfile & {
  weeklyGuide: WeeklyGuideDay[] | null
  updatedAt: string | null
  setFamilyProfile: (familyName: string, privacyAccepted: boolean) => void
  addMember: (member: FamilyMemberInput) => void
  updateMember: (memberId: string, member: FamilyMemberInput) => void
  removeMember: (memberId: string) => void
  setWeeklyGuide: (guide: WeeklyGuideDay[]) => void
  resetAll: () => void
}

const initialState: FamilyProfile & {
  weeklyGuide: WeeklyGuideDay[] | null
  updatedAt: string | null
} = {
  id: createId(),
  familyName: '',
  members: [],
  privacyAccepted: false,
  weeklyGuide: null,
  updatedAt: null,
}

function nowIso() {
  return new Date().toISOString()
}

function normalizeSpecialFeeding(value: LegacyMember['specialFeeding']) {
  if (Array.isArray(value)) return value
  if (!value || value === 'ninguna') return []
  return [value as FamilyMember['specialFeeding'][number]]
}

function normalizeMember(member: FamilyMemberInput | LegacyMember): FamilyMemberInput {
  return {
    ...member,
    displayName: member.displayName.trim(),
    weightKg: member.weightKg || undefined,
    trainingGoal: member.trainingGoal ?? 'general',
    specialFeeding: normalizeSpecialFeeding(member.specialFeeding),
  }
}

export const useFamilyStore = create<FamilyStore>()(
  persist(
    (set) => ({
      ...initialState,
      setFamilyProfile: (familyName, privacyAccepted) =>
        set((state) => ({
          familyName: familyName.trim(),
          privacyAccepted,
          id: state.id || createId(),
          updatedAt: nowIso(),
        })),
      addMember: (member) =>
        set((state) => {
          if (state.members.length >= 10) return state

          const normalized = normalizeMember(member)
          const newMember: FamilyMember = {
            ...normalized,
            id: createId(),
          }

          return {
            members: [...state.members, newMember],
            weeklyGuide: null,
            updatedAt: nowIso(),
          }
        }),
      updateMember: (memberId, member) =>
        set((state) => {
          const normalized = normalizeMember(member)

          return {
            members: state.members.map((item) =>
              item.id === memberId
                ? {
                    ...item,
                    ...normalized,
                  }
                : item,
            ),
            weeklyGuide: null,
            updatedAt: nowIso(),
          }
        }),
      removeMember: (memberId) =>
        set((state) => ({
          members: state.members.filter((member) => member.id !== memberId),
          weeklyGuide: null,
          updatedAt: nowIso(),
        })),
      setWeeklyGuide: (guide) =>
        set({
          weeklyGuide: guide,
          updatedAt: nowIso(),
        }),
      resetAll: () => {
        clearPersistedFamilyData()
        set({
          ...initialState,
          id: createId(),
          members: [],
          weeklyGuide: null,
          updatedAt: nowIso(),
        })
      },
    }),
    {
      name: 'nutinexo-family-store',
      version: 2,
      storage: createJSONStorage(() => localStorage),
      migrate: (persisted) => {
        const state = persisted as FamilyStore

        return {
          ...state,
          members: (state.members ?? []).map((member) => ({
            ...member,
            ...normalizeMember(member),
          })),
        }
      },
      partialize: (state) => ({
        id: state.id,
        familyName: state.familyName,
        members: state.members,
        privacyAccepted: state.privacyAccepted,
        weeklyGuide: state.weeklyGuide,
        updatedAt: state.updatedAt,
      }),
    },
  ),
)
