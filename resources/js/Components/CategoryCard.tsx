import type { Category } from '@/types'
import { Badge, Card, Stack, Title } from '@mantine/core'
import { useId } from 'react'
import ProductImage from './ProductImage'
import { Link } from '@inertiajs/react'

export type CategoryCardProps = {
	category: Category
	href: string
}

export default function CategoryCard(props: CategoryCardProps) {
	const { category, href } = props

	const productId = useId()

	return (
		<Card
			component={Link}
			href={href}
			aria-labelledby={productId}
		>
			<Card.Section>
				<ProductImage image={category.products[0].images[0]} />
			</Card.Section>

			<Stack
				mt={'md'}
				gap={4}
				h={'100%'}
			>
				<Title
					id={productId}
					order={4}
					fz={'sm'}
				>
					{category.products[0].name}
				</Title>

				<Badge size="xs">{category.name}</Badge>
			</Stack>
		</Card>
	)
}
