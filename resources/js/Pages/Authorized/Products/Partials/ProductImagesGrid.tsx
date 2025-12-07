import {
	SimpleGrid,
	Stack,
	AspectRatio,
	Button,
	Image,
	Text,
	Title,
	Card,
} from '@mantine/core'
import ProductImagesUpdateFormButton from './ProductImagesUpdateFormButton'
import type { ProductImage } from '@/types'
import { notifications } from '@mantine/notifications'
import { router } from '@inertiajs/react'
import { modals } from '@mantine/modals'
import { randomStrNumber } from '@/lib/helpers'

export type ProductImagesGridProps = {
	images: ProductImage[]
}

export default function ProductImagesGrid(props: ProductImagesGridProps) {
	const { images } = props

	if (images.length < 1) {
		return (
			<Text
				size="xs"
				tt={'uppercase'}
				fw={500}
				ta={'center'}
			>
				No images yet.
			</Text>
		)
	}

	return (
		<>
			<Title order={5}>Images</Title>

			<SimpleGrid
				type="container"
				cols={{ base: 1, '425px': 2, '768px': 3 }}
			>
				{images.map((image) => (
					<ProductImage
						key={image.id}
						image={image}
					/>
				))}
			</SimpleGrid>
		</>
	)
}

type ProductImageProps = {
	image: ProductImage
}

function ProductImage(props: ProductImageProps) {
	const { image } = props

	const handleDeleteImage = (id: string) => {
		modals.openConfirmModal({
			title: 'Image Deletion',
			children: (
				<Text size="sm">
					Are you sure you want to delete this product image?
				</Text>
			),
			labels: { confirm: 'Delete', cancel: 'Cancel' },
			groupProps: { gap: 'md' },
			confirmProps: { color: 'red' },
			onConfirm: () => {
				router.delete(route('authorized.products.images.destroy', id), {
					preserveScroll: true,
					onSuccess: ({ props }: any) => {
						notifications.show({
							title: 'Product Image Deleted',
							message: props.message,
							color: 'green',
						})
					},
				})
			},
		})
	}

	return (
		<Card
			key={image.id}
			component={Stack}
			gap={'xs'}
			p={'xs'}
		>
			<Card.Section>
				<AspectRatio ratio={4 / 3}>
					<Image
						src={`/storage/products/${image.name}?${randomStrNumber()}`}
						alt={image.name}
						radius={'md'}
					/>
				</AspectRatio>
			</Card.Section>

			<SimpleGrid
				cols={2}
				spacing={'xs'}
			>
				<ProductImagesUpdateFormButton imageId={image.id} />

				<Button
					size="xs"
					color="red"
					onClick={() => handleDeleteImage(image.id)}
				>
					Delete
				</Button>
			</SimpleGrid>
		</Card>
	)
}
