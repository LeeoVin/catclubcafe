import {
	AppShell,
	SimpleGrid,
	Text,
	Stack,
	rem,
	Anchor,
	AspectRatio,
	Image,
	Title,
	Flex,
	Divider,
} from '@mantine/core'
import { IconBrandFacebook, IconMapPin, IconPhone } from '@tabler/icons-react'
import type { EmotionSx } from '@mantine/emotion'

const textSx: EmotionSx = (theme, u) => ({
	display: 'flex',
	alignItems: 'center',
	columnGap: rem(4),
	fontSize: theme.fontSizes.sm,

	[u.largerThan('sm')]: {
		justifyContent: 'start',
	},
})

export default function Footer() {
	return (
		<AppShell.Footer
			pos={'static'}
			p={'md'}
		>
			<Stack h={'100%'}>
				<SimpleGrid
					cols={{ base: 1, sm: 2 }}
					h={'100%'}
					px={'md'}
					sx={{ placeItems: 'center' }}
				>
					<Flex
						wrap="nowrap"
						align={'center'}
						gap={'md'}
						direction={{ base: 'column', sm: 'row' }}
					>
						<AspectRatio maw={130}>
							<Image
								src={'/images/Logo.png'}
								alt="Logo"
							/>
						</AspectRatio>

						<Stack
							gap={4}
							ta={{ base: 'center', sm: 'left' }}
						>
							<Title order={2}>Cat Club Cafe</Title>
							<Text size="sm">
								Veritatis, quo molestiae maiores in reiciendis odit! Incidunt
								quia nostrum fugit fuga.
							</Text>
						</Stack>
					</Flex>

					<Stack gap={8}>
						<Text sx={textSx}>
							<IconBrandFacebook />
							<Anchor
								href="https://www.facebook.com/profile.php?id=61557050544431&mibextid=ZbWKwL"
								target="_blank"
								size="sm"
								c={'var(--mantine-color-text)'}
							>
								Follow us on Facebook
							</Anchor>
						</Text>

						<Text sx={textSx}>
							<IconMapPin />
							F. Torres, Davao City, Philippines
						</Text>

						<Text sx={textSx}>
							<IconPhone />
							0919 004 3401
						</Text>
					</Stack>
				</SimpleGrid>

				<Divider />

				<Text
					component="div"
					size="sm"
					mt={'auto'}
					ta={'center'}
					px={'md'}
				>
					Copyright &copy; {new Date().getFullYear()}{' '}
					<Text
						component="span"
						fw={700}
					>
						Cat Club Cafe
					</Text>
				</Text>
			</Stack>
		</AppShell.Footer>
	)
}
