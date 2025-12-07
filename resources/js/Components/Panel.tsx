import {
	createPolymorphicComponent,
	Paper,
	type PaperProps,
} from '@mantine/core'
import { forwardRef } from 'react'

type PanelProps = PaperProps

const Panel = createPolymorphicComponent<'div', PanelProps>(
	forwardRef<HTMLDivElement, PanelProps>((props, ref) => (
		<Paper
			ref={ref}
			p={'md'}
			shadow="sm"
			withBorder
			{...props}
		/>
	)),
)

export default Panel
