import Layout from '@/Layouts/Layout'
import { AspectRatio, Image, Stack, Text, Title } from '@mantine/core'
import { Carousel } from '@mantine/carousel'
import CategoryCard from '@/Components/CategoryCard'
import type { Category } from '@/types'

type DefaultProps = {
	categories: Category[]
}

export default function Default(props: DefaultProps) {
	const { categories } = props

	return (
		<Layout>
			<AspectRatio
				component={'section'}
				ratio={16 / 9}
			>
				<Image
					src={'/images/Hero.png'}
					alt="Hero"
					radius={'lg'}
				/>
			</AspectRatio>

			<Stack
				gap={48}
				my={48}
			>
				{categories.length > 0 && (
					<Stack
						component={'section'}
						aria-labelledby="products-title"
					>
						<Title
							order={2}
							id="products-title"
							ta={'center'}
						>
							Categories
						</Title>
						<Carousel
							slideSize={{
								base: '50%',
								xs: '33.33%',
								md: '25%',
								lg: '20%',
							}}
							slideGap={'md'}
							slidesToScroll={'auto'}
							align={'start'}
						>
							{categories.map((category) => (
								<Carousel.Slide key={category.id}>
									<CategoryCard
										category={category}
										href={route('store', { category: category.name })}
									/>
								</Carousel.Slide>
							))}
						</Carousel>
					</Stack>
				)}

				<Stack
					maw={768}
					mt={32}
					mb={16}
					align="center"
					mx={'auto'}
				>
					<Title order={2}>About</Title>

					<Text ta={'center'}>
						Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem quas
						aperiam, soluta officia minus et alias esse praesentium odit, a
						reprehenderit neque aspernatur beatae tenetur itaque corrupti?
						Architecto deleniti quibusdam officiis eligendi dolorum, maiores et
						dolorem. Natus totam ab incidunt.
					</Text>
				</Stack>
			</Stack>
		</Layout>
	)
}
