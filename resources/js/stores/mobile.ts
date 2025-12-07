import { create } from 'zustand'

export type MobileState = {
	isNavbarOpened: boolean
	isAsideOpened: boolean

	toggleNavbar: () => void

	openAside: () => void
	closeAside: () => void
}

export const useMobile = create<MobileState>()((set) => ({
	isNavbarOpened: false,
	isAsideOpened: false,

	toggleNavbar: () =>
		set((state) => ({ isNavbarOpened: !state.isNavbarOpened })),

	openAside: () => set(() => ({ isAsideOpened: true })),
	closeAside: () => set(() => ({ isAsideOpened: false })),
}))
