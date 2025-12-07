import type { Stock } from '@/types'
import { Badge, Box, Card, Stack, Text, Title } from '@mantine/core'
import { useId } from 'react'
import ProductImage from './ProductImage'

export type StockCardProps = {
	stock: Stock
	onClick?: () => void
}

export default function StockCard(props: StockCardProps) {
	const { stock, onClick } = props

	const productId = useId()

	return (
		<Card
			renderRoot={(props) => (
				<Box
					{...props}
					onClick={onClick}
				/>
			)}
			aria-labelledby={productId}
			sx={(_, u) => ({
				transition: 'scale 0.2s ease',
				position: 'relative',
				cursor: 'pointer',

				'&:hover': {
					scale: 1.05,
				},

				[u.light]: {
					borderColor: 'var(--border-color)',
				},
			})}
		>
			<Card.Section>
				<ProductImage image={stock.product.images[0]} />
			</Card.Section>

			<Stack
				mt={'md'}
				h={'100%'}
			>
				<Stack
					gap={4}
					mb={8}
				>
					<Title
						id={productId}
						order={4}
						fz={'sm'}
					>
						{stock.product.name}
					</Title>

					<Badge
						variant="light"
						size="sm"
					>
						{stock.product.category.name}
					</Badge>
				</Stack>

				<Text
					mt={'auto'}
					fw={500}
				>
					{stock.product.srp + ' '}
					{stock.product.off && (
						<Text
							component="sup"
							fz={'xs'}
							fw={500}
							c={'dimmed'}
						>
							{`-${stock.product.off}`}
						</Text>
					)}
				</Text>

				<Badge
					size="xs"
					color={stock.quantity > 0 ? 'green' : 'red'}
					sx={() => ({
						position: 'absolute',
						top: 'var(--mantine-spacing-xs)',
						right: 'var(--mantine-spacing-xs)',
					})}
				>
					{stock.quantity > 0 ? `Available: ${stock.quantity}` : 'Out of Stock'}
				</Badge>
			</Stack>
		</Card>
	)
}
