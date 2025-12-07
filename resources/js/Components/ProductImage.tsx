import type { ProductImage } from '@/types'
import {
	AspectRatio,
	Center,
	Image,
	Text,
	type MantineRadius,
} from '@mantine/core'

type ProductImageProps = {
	image: ProductImage
	ratio?: number
	width?: number | string
	radius?: MantineRadius
}

export default function ProductImage(props: ProductImageProps) {
	const { image, ratio = 3 / 2, width, radius } = props

	return (
		<AspectRatio
			ratio={ratio}
			w={width}
		>
			{image ? (
				<Image
					src={`/storage/products/${image.name}`}
					alt={image.name}
					radius={radius}
				/>
			) : (
				<Center>
					<Text
						size="xs"
						tt={'uppercase'}
						fw={500}
						c={'dimmed'}
					>
						No Image
					</Text>
				</Center>
			)}
		</AspectRatio>
	)
}
