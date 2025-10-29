import { create } from 'zustand'

interface MovieStore {
	searchQuery: string
	setSearchQuery: (value: string) => void
	selectedMovieId: number | null
	setSelectedMovieId: (id: number | null) => void
}

export const useMovieStore = create<MovieStore>((set) => ({
	searchQuery: '',
	setSearchQuery: (value) => set({ searchQuery: value }),
	selectedMovieId: null,
	setSelectedMovieId: (id) => set({ selectedMovieId: id }),
}))
