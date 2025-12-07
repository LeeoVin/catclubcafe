import { menuIconSize } from '@/lib/icon-sizes'
import type { PageProps } from '@/types'
import { Link, router, usePage } from '@inertiajs/react'
import {
	Avatar,
	Box,
	Center,
	Divider,
	isMantineColorScheme,
	Menu,
	rem,
	SegmentedControl,
	Text,
	UnstyledButton,
	useMantineColorScheme,
} from '@mantine/core'
import {
	IconCashRegister,
	IconDeviceDesktop,
	IconLayoutDashboard,
	IconLogout,
	IconMoon,
	IconSun,
	IconUserCircle,
} from '@tabler/icons-react'

export default function UserMenu() {
	const user = usePage<PageProps>().props.auth.user

	if (!user) {
		return null
	}

	const { colorScheme, setColorScheme } = useMantineColorScheme()

	const isAuthorized = user.roles.some(
		(role) => role.name === 'accounting' || role.name === 'admin',
	)

	const isBarista = user.roles.some(
		(role) => role.name === 'barista' || role.name === 'admin',
	)

	const handleColorSchemaChange = (value: string) => {
		setColorScheme(isMantineColorScheme(value) ? value : 'auto')
	}

	const handleLogout = () => {
		router.post(route('logout'), undefined, {
			replace: true,
			onSuccess: () => {
				//
			},
		})
	}

	return (
		<>
			<Divider orientation="vertical" />

			<Menu>
				<Menu.Target>
					<UnstyledButton
						sx={{
							display: 'flex',
							alignItems: 'center',
							columnGap: rem(8),
						}}
					>
						<Avatar
							name={user.fullName}
							color="initials"
						/>

						<Text
							component="span"
							size="xs"
							fw={500}
							tt={'uppercase'}
						>
							{user.fullName}
						</Text>
					</UnstyledButton>
				</Menu.Target>

				<Menu.Dropdown>
					<Box
						px={'sm'}
						py={6}
					>
						<SegmentedControl
							data={[
								{
									value: 'light',
									label: (
										<Center style={{ gap: 6 }}>
											<IconSun style={{ width: rem(16), height: rem(16) }} />
											<span>Light</span>
										</Center>
									),
								},
								{
									value: 'dark',
									label: (
										<Center style={{ gap: 6 }}>
											<IconMoon style={{ width: rem(16), height: rem(16) }} />
											<span>Dark</span>
										</Center>
									),
								},
								{
									value: 'auto',
									label: (
										<Center style={{ gap: 6 }}>
											<IconDeviceDesktop
												style={{ width: rem(16), height: rem(16) }}
											/>
											<span>System</span>
										</Center>
									),
								},
							]}
							value={colorScheme}
							bg={'var(--mantine-color-body)'}
							onChange={handleColorSchemaChange}
						/>
					</Box>

					<Menu.Divider />

					<Menu.Item
						component={Link}
						href={route('profile.show', undefined, false)}
						leftSection={<IconUserCircle size={menuIconSize} />}
					>
						My Profile
					</Menu.Item>

					{isAuthorized && (
						<Menu.Item
							component={Link}
							href={route('authorized.dashboard', undefined, false)}
							leftSection={<IconLayoutDashboard size={menuIconSize} />}
						>
							Dashboard
						</Menu.Item>
					)}

					{isBarista && (
						<Menu.Item
							component={Link}
							href={route('cashier', undefined, false)}
							leftSection={<IconCashRegister size={menuIconSize} />}
						>
							Cashier
						</Menu.Item>
					)}

					{(isAuthorized || isBarista) && <Menu.Divider />}

					<Menu.Item
						leftSection={<IconLogout size={menuIconSize} />}
						onClick={handleLogout}
					>
						Logout
					</Menu.Item>
				</Menu.Dropdown>
			</Menu>
		</>
	)
}
