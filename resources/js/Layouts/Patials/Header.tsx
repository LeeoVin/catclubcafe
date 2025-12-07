import Brand from '@/Components/Brand'
import Topbar, { type TopbarNavItemType } from '@/Components/Topbar'
import UserMenu from '@/Components/UserMenu'
import { useMobile } from '@/stores/mobile'

type HeaderProps = {
	navItems: TopbarNavItemType[]
}

export default function Header(props: HeaderProps) {
	const { navItems } = props

	const isNavbarOpened = useMobile((state) => state.isNavbarOpened)
	const toggleNavbar = useMobile((state) => state.toggleNavbar)

	return (
		<Topbar navItems={navItems}>
			<Brand />

			<Topbar.Content>
				<Topbar.Nav>
					{(items) =>
						items.map((item, i) => (
							<Topbar.NavItem
								key={`topbar-nav-item-${i}`}
								item={item}
							/>
						))
					}
				</Topbar.Nav>

				<UserMenu />
			</Topbar.Content>
		</Topbar>
	)
}
