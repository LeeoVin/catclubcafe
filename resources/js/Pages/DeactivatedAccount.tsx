import { Link } from '@inertiajs/react'
import {
	AspectRatio,
	Button,
	Center,
	Image,
	Stack,
	Text,
	Title,
} from '@mantine/core'

export default function DeactivatedAccount() {
	return (
		<Center
			w={'100%'}
			h={'100dvh'}
		>
			<Stack align="center">
				<Stack
					align="center"
					gap={0}
				>
					<AspectRatio
						maw={180}
						mb={'md'}
					>
						<Image src={'/images/Logo.png'} />
					</AspectRatio>

					<Title
						c={'main'}
						tt={'uppercase'}
						fz={'xl'}
					>
						Cat Club Cafe
					</Title>
				</Stack>

				<Text
					fw={700}
					fz={'h1'}
				>
					Your account has been deactivated.
				</Text>

				<Button
					component={Link}
					href={route('logout')}
					method="post"
					as="button"
					size="md"
					mx={'auto'}
					mt={'md'}
				>
					Logout
				</Button>
			</Stack>
		</Center>
	)
}
