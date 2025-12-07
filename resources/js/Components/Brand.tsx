import { Link } from '@inertiajs/react'
import { AspectRatio, Image, rem, Text, UnstyledButton } from '@mantine/core'

export default function Brand() {
	return (
		<UnstyledButton
			component={Link}
			href="/"
			sx={(theme) => ({
				display: 'flex',
				alignItems: 'center',
				columnGap: theme.spacing.xs,
			})}
		>
			<AspectRatio w={40}>
				<Image
					src={'/images/Logo.png'}
					alt="Cat Club Logo"
				/>
			</AspectRatio>

			<Text
				component="span"
				size="lg"
				fw={700}
				visibleFrom="xs"
				sx={{
					whiteSpace: 'nowrap',
				}}
			>
				Cat Club Cafe
			</Text>
		</UnstyledButton>
	)
}
