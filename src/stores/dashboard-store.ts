import { create } from 'zustand'
import { getCookie, setCookie } from '@/lib/cookies'

const DASHBOARD_TEAM = 'dashboard_team'

export type DashboardTeamName = 'Axe Admin' | 'Axe Inc' | 'Axe Corp.'

type DashboardState = {
  activeTeam: DashboardTeamName
  setActiveTeam: (team: DashboardTeamName) => void
}

export const useDashboardStore = create<DashboardState>()((set) => ({
  activeTeam: getInitialTeam(),
  setActiveTeam: (team) => {
    setCookie(DASHBOARD_TEAM, team)
    set({ activeTeam: team })
  },
}))

function getInitialTeam(): DashboardTeamName {
  const cookieState = getCookie(DASHBOARD_TEAM)

  if (cookieState === 'Axe Admin' || cookieState === 'Axe Inc' || cookieState === 'Axe Corp.') {
    return cookieState
  }

  return 'Axe Admin'
}