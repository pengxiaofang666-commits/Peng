import { create } from 'zustand'

interface AppState {
  activityId: string
  timeRange: string
  couponType: string
  analysisMode: string
  scene: 'pre' | 'in' // 'pre' for Pre-campaign, 'in' for In-campaign
  setFilters: (filters: Partial<AppState>) => void
  activeTab: string
  setActiveTab: (tab: string) => void
  setScene: (scene: 'pre' | 'in') => void
}

export const useStore = create<AppState>((set) => ({
  activityId: '618',
  timeRange: 'all',
  couponType: 'all',
  analysisMode: 'analysis',
  scene: 'in', // Default to in-campaign based on previous implementation
  setFilters: (filters) => set((state) => ({ ...state, ...filters })),
  activeTab: 'overview',
  setActiveTab: (tab) => set({ activeTab: tab }),
  setScene: (scene) => set({ scene, activeTab: 'overview' }) // Reset to overview when switching scenes
}))
