import { Group, Stack, Text, ThemeIcon, type MantineColor } from '@mantine/core'
import { useId } from 'react'
import Panel from './Panel'

export type StatusCardLinkProps = {
	label: string
	value: React.ReactNode
	icon: React.ReactNode
	iconColor?: MantineColor
	column?: string | number
}

export default function StatusCard(props: StatusCardLinkProps) {
	const { label, value, icon, iconColor, column } = props

	const statusId = useId()

	return (
		<Panel
			aria-labelledby={statusId}
			style={{ gridColumn: column }}
		>
			<Group
				wrap="nowrap"
				gap={'md'}
			>
				<ThemeIcon
					variant="light"
					size={56}
					color={iconColor}
				>
					{icon}
				</ThemeIcon>

				<Stack gap={4}>
					<Text
						component="div"
						fz={'xl'}
						fw={500}
					>
						{value}
					</Text>

					<Text
						id={statusId}
						fz={'xs'}
						fw={700}
						tt={'uppercase'}
						c={'dimmed'}
					>
						{label}
					</Text>
				</Stack>
			</Group>
		</Panel>
	)
}
