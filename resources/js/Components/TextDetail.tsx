import {
	createPolymorphicComponent,
	Text,
	type MantineSize,
	type TextProps,
} from '@mantine/core'
import { forwardRef } from 'react'

export type TextDetailProps = TextProps & {
	label: string
	value: React.ReactNode
	labelSize?: MantineSize | number
}

const TextDetail = createPolymorphicComponent<'p', TextDetailProps>(
	forwardRef<HTMLParagraphElement, TextDetailProps>((props, ref) => {
		const { label, value, labelSize = 'xs', ...rest } = props

		return (
			<Text
				{...rest}
				ref={ref}
			>
				<Text
					component="span"
					fz={labelSize}
				>
					{label}:
				</Text>{' '}
				<Text
					component="span"
					fw={500}
					tt={'capitalize'}
				>
					{value}
				</Text>
			</Text>
		)
	}),
)

export default TextDetail
