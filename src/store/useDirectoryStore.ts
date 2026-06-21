import { create } from 'zustand'

type DirectoryState = {
  regionId: string
  category: string
  difficulty: string
  setRegionId: (regionId: string) => void
  setCategory: (category: string) => void
  setDifficulty: (difficulty: string) => void
  reset: () => void
}

const defaultState = {
  regionId: 'all',
  category: 'all',
  difficulty: 'all',
}

export const useDirectoryStore = create<DirectoryState>((set) => ({
  ...defaultState,
  setRegionId: (regionId) => set({ regionId }),
  setCategory: (category) => set({ category }),
  setDifficulty: (difficulty) => set({ difficulty }),
  reset: () => set(defaultState),
}))
