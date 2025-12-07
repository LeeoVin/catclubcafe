import CategoryQuerySelect from '@/Components/CategoryQuerySelect'
import PaginateNav from '@/Components/PaginateNav'
import StockCard from '@/Components/StockCard'
import SearchQueryInput from '@/Components/SearchQueryInput'
import {
	AspectRatio,
	Badge,
	Divider,
	Group,
	Image,
	Modal,
	SimpleGrid,
	Stack,
	Text,
	Title,
} from '@mantine/core'
import type { Stock } from '@/types'
import { useDisclosure } from '@mantine/hooks'
import { Carousel } from '@mantine/carousel'
import type { DefaultProps } from '../Default'
import TypeQuerySelect from '@/Components/TypeQuerySelect'

type StoreGridProps = DefaultProps

export default function StoreGrid(props: StoreGridProps) {
	const { stocks, categories } = props

	return (
		<>
			<Group justify="end">
				<TypeQuerySelect
					data={['Hot', 'Cold']}
					only={['stocks']}
				/>

				<CategoryQuerySelect
					data={categories}
					only={['stocks']}
				/>

				<SearchQueryInput only={['stocks']} />
			</Group>

			{stocks.data.length > 0 ? (
				<>
					<SimpleGrid cols={{ base: 2, xs: 3, sm: 4, md: 5 }}>
						{stocks.data.map((stock) => (
							<ProductItem
								key={stock.id}
								stock={stock}
							/>
						))}
					</SimpleGrid>

					<PaginateNav
						links={stocks.links}
						meta={stocks.meta}
						only={['stocks']}
					/>
				</>
			) : (
				<Text
					size="xs"
					ta={'center'}
					tt={'uppercase'}
					fw={500}
					c={'dimmed'}
				>
					No Products
				</Text>
			)}
		</>
	)
}

type ProductItemProps = {
	stock: Stock
}

function ProductItem(props: ProductItemProps) {
	const { stock } = props

	const [opened, { open, close }] = useDisclosure(false)

	const imagesCount = stock.product.images.length

	return (
		<>
			<StockCard
				stock={stock}
				onClick={open}
			/>

			<Modal
				size={'xl'}
				opened={opened}
				onClose={close}
			>
				<Stack>
					{imagesCount > 0 ? (
						<Carousel
							slideGap={'md'}
							withIndicators={imagesCount > 1}
							withControls={imagesCount > 1}
						>
							{stock.product.images.map((image) => (
								<Carousel.Slide key={image.id}>
									<AspectRatio ratio={4 / 3}>
										<Image
											src={`/storage/products/${image.name}`}
											alt={image.name}
											radius={'md'}
										/>
									</AspectRatio>
								</Carousel.Slide>
							))}
						</Carousel>
					) : (
						<Text
							size="xs"
							tt={'uppercase'}
							ta={'center'}
							fw={500}
							c={'dimmed'}
						>
							No Image
						</Text>
					)}

					<Stack gap={'xs'}>
						<div>
							<Title order={2}>{stock.product.name}</Title>
							<Badge variant="light">{stock.product.category.name}</Badge>
						</div>

						<Text
							fw={700}
							fz={36}
						>
							{stock.product.srp + ' '}
							{stock.product.off && (
								<Text
									component="sup"
									fz={'sm'}
									fw={500}
									c={'dimmed'}
								>
									{`-${stock.product.off}`}
								</Text>
							)}
						</Text>

						<Text>{stock.product.description}</Text>
					</Stack>

					<Divider />

					<Text
						size="xs"
						fw={500}
						tt={'uppercase'}
						c={stock.quantity > 0 ? undefined : 'red'}
					>
						{stock.quantity > 0
							? `Available: ${stock.quantity}`
							: 'Out of Stock'}
					</Text>
				</Stack>
			</Modal>
		</>
	)
}
