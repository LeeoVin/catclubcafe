import Panel from '@/Components/Panel'
import TextDetail from '@/Components/TextDetail'
import { actionIconSize } from '@/lib/icon-sizes'
import type { Product } from '@/types'
import { Link } from '@inertiajs/react'
import { Button, Divider, Group, Stack, Text, Title } from '@mantine/core'
import { IconArrowLeft } from '@tabler/icons-react'
import ProductImagesAddFormButton from './Partials/ProductImagesAddFormButton'
import ProductImagesGrid from './Partials/ProductImagesGrid'
import AuthorizedLayout from '@/Layouts/AuthorizedLayout'
import ProductsUpdateFormAction from './Partials/ProductsUpdateFormAction'
import type { ProductSelectOptionsType } from './Default'

export type ShowProps = {
	product: Product
	selectOptions: ProductSelectOptionsType
}

export default function Show(props: ShowProps) {
	const { product, selectOptions } = props

	return (
		<AuthorizedLayout>
			<Stack component={'section'}>
				<Group justify="space-between">
					<Button
						component={Link}
						href={route('authorized.products.index')}
						leftSection={<IconArrowLeft size={actionIconSize} />}
						style={{ alignSelf: 'start' }}
					>
						Back to Products
					</Button>

					<ProductsUpdateFormAction
						product={product}
						selectOptions={selectOptions}
					/>
				</Group>

				<Panel component={Stack}>
					<header>
						<Title>{product.name}</Title>
						<Text>{product.description}</Text>
					</header>

					<Divider />

					<Stack gap={'xs'}>
						<TextDetail
							label="Supplier"
							value={product.supplier.name}
						/>

						<TextDetail
							label="Brand"
							value={product.brand.name}
						/>

						<TextDetail
							label="Type"
							value={product.type}
						/>

						<TextDetail
							label="Category"
							value={product.category.name}
						/>

						<TextDetail
							label="Price"
							value={product.price}
						/>
					</Stack>
				</Panel>

				<Panel component={Stack}>
					<ProductImagesAddFormButton productId={product.id} />

					<Divider />

					<ProductImagesGrid images={product.images} />
				</Panel>
			</Stack>
		</AuthorizedLayout>
	)
}
