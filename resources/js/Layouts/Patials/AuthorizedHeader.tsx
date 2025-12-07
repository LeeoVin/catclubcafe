import Topbar from '@/Components/Topbar'
import UserMenu from '@/Components/UserMenu'
import { useAuthorizedMobile } from '@/stores/authorized-mobile'
import { Burger } from '@mantine/core'

export default function AuthorizedHeader() {
	const isNavbarOpened = useAuthorizedMobile((state) => state.isNavbarOpened)
	const openNavbar = useAuthorizedMobile((state) => state.openNavbar)

	return (
		<Topbar>
			<Burger
				opened={isNavbarOpened}
				size={'sm'}
				hiddenFrom="lg"
				onClick={openNavbar}
			/>

			<Topbar.Content>
				<UserMenu />
			</Topbar.Content>
		</Topbar>
	)
}
