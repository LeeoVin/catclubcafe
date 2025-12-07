import {
	AppShellFooter,
	AppShellHeader,
	AppShellNavbar,
	Badge,
	Burger,
	Button,
	Card,
	Checkbox,
	Container,
	createTheme,
	Divider,
	HoverCard,
	MantineProvider,
	Menu,
	MenuDivider,
	MenuDropdown,
	ModalTitle,
	NavLink,
	NumberFormatter,
	Pagination,
	Paper,
} from '@mantine/core'
import { Notifications } from '@mantine/notifications'
import { ModalsProvider } from '@mantine/modals'
import { mainColor } from './lib/colors'
import { Carousel } from '@mantine/carousel'
import { emotionTransform, MantineEmotionProvider } from '@mantine/emotion'

const theme = createTheme({
	primaryColor: 'main',
	defaultRadius: 'md',
	cursorType: 'pointer',

	colors: {
		main: mainColor,
	},

	components: {
		// Form Components

		Checkbox: Checkbox.extend({
			defaultProps: {
				radius: 'sm',
			},
		}),

		// Button Components

		Button: Button.extend({
			defaultProps: {
				tt: 'uppercase',
			},
		}),

		Burger: Burger.extend({
			defaultProps: {
				size: 'sm',
			},
		}),

		// Containment Components

		AppShellHeader: AppShellHeader.extend({
			defaultProps: {
				sx: (_, u) => ({
					[u.light]: {
						borderColor: 'var(--border-color)',
					},
				}),
			},
		}),

		AppShellNavbar: AppShellNavbar.extend({
			defaultProps: {
				sx: (_, u) => ({
					[u.light]: {
						borderColor: 'var(--border-color)',
					},
				}),
			},
		}),

		AppShellFooter: AppShellFooter.extend({
			defaultProps: {
				zIndex: -1,
				sx: (_, u) => ({
					[u.light]: {
						borderColor: 'var(--border-color)',
					},
				}),
			},
		}),

		Container: Container.extend({
			defaultProps: {
				size: 'lg',
				py: { base: 'md' },
				mih: 'calc(100dvh - var(--app-shell-header-height))',
			},
		}),

		Paper: Paper.extend({
			defaultProps: {
				sx: (_, u) => ({
					[u.light]: {
						borderColor: 'var(--border-color)',
					},
				}),
			},
		}),

		Card: Card.extend({
			defaultProps: {
				bg: 'var(--mantine-color-body)',
				shadow: 'sm',
				withBorder: true,
				sx: (_, u) => ({
					[u.light]: {
						borderColor: 'var(--border-color)',
					},
				}),
			},
		}),

		// Overlay Components

		Menu: Menu.extend({
			defaultProps: {
				position: 'bottom-end',
				shadow: 'sm',
			},
		}),

		MenuDropdown: MenuDropdown.extend({
			defaultProps: {
				bg: 'var(--mantine-color-body)',
				sx: (_, u) => ({
					[u.light]: {
						borderColor: 'var(--border-color)',
					},
				}),
			},
		}),

		MenuDivider: MenuDivider.extend({
			defaultProps: {
				sx: (_, u) => ({
					[u.light]: {
						borderColor: 'var(--border-color)',
					},
				}),
			},
		}),

		HoverCard: HoverCard.extend({
			defaultProps: {
				shadow: 'sm',
				withArrow: true,
				arrowPosition: 'center',
				arrowSize: 10,
			},
		}),

		ModalTitle: ModalTitle.extend({
			defaultProps: {
				fw: 700,
			},
		}),

		// Data Display Components

		NumberFormatter: NumberFormatter.extend({
			defaultProps: {
				prefix: '₱',
				decimalScale: 2,
				fixedDecimalScale: true,
				thousandSeparator: true,
			},
		}),

		Carousel: Carousel.extend({
			styles: (theme) => ({
				viewport: {
					padding: theme.spacing.xs,
					margin: `calc(${theme.spacing.xs} * -1)`,
				},
			}),
		}),

		Badge: Badge.extend({
			defaultProps: {
				sx: {
					minWidth: 'max-content',
				},
			},
		}),

		// Navigations Components

		NavLink: NavLink.extend({
			defaultProps: {
				sx: (theme, u) => ({
					'&:hover': {
						[u.light]: {
							backgroundColor: 'var(--background-color)',
						},
					},
				}),
			},
		}),

		Pagination: Pagination.extend({
			defaultProps: {
				hideWithOnePage: true,
			},
		}),

		// Other Components

		Divider: Divider.extend({
			defaultProps: {
				sx: (_, u) => ({
					[u.light]: {
						borderColor: 'var(--border-color)',
					},
				}),
			},
		}),
	},
})

export default function Providers(props: React.PropsWithChildren) {
	const { children } = props

	return (
		<MantineProvider
			stylesTransform={emotionTransform}
			theme={theme}
		>
			<MantineEmotionProvider>
				<Notifications
					position="top-right"
					autoClose={5000}
				/>
				<ModalsProvider>{children}</ModalsProvider>
			</MantineEmotionProvider>
		</MantineProvider>
	)
}
