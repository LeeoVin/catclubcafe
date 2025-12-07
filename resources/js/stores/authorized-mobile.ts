import { create } from 'zustand'

export type AuthorizedMobileState = {
	isNavbarOpened: boolean

	openNavbar: () => void
	closeNavbar: () => void
}

export const useAuthorizedMobile = create<AuthorizedMobileState>()((set) => ({
	isNavbarOpened: false,

	openNavbar: () => set(() => ({ isNavbarOpened: true })),
	closeNavbar: () => set(() => ({ isNavbarOpened: false })),
}))
