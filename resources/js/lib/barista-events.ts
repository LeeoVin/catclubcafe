import type { Product } from '@/types'
import { router } from '@inertiajs/react'
import { notifications } from '@mantine/notifications'

interface ProductEvent {
	product: Product
}

const refreshData = (only: string[]) => {
	router.reload({
		only: [...only, 'activityLogs'],
		replace: true,
	})
}

export const baristaEventsEnter = (userId: string) => {
	window.Echo.private(`users.${userId}`)
		// Product
		.listen('ProductCreated', ({ product }: ProductEvent) => {
			refreshData(['stocks', 'categories'])

			notifications.show({
				id: product.id,
				title: 'Product Created',
				message: `New product \"${product.name}\" .`,
				color: 'green',
			})
		})
		.listen('ProductUpdated', ({ product }: ProductEvent) => {
			refreshData(['stocks', 'categories'])

			notifications.show({
				id: product.id,
				title: 'Product Updated',
				message: `The product \"${product.name}\" was updated.`,
				color: 'green',
			})
		})
		// Stock
		.listen('StockedIn', ({ product }: ProductEvent) => {
			refreshData(['stocks', 'categories'])

			notifications.show({
				id: product.id,
				title: 'Stocked In',
				message: `The product \"${product.name}\" was stocked in.`,
				color: 'green',
			})
		})
		.listen('StockedOut', ({ product }: ProductEvent) => {
			refreshData(['stocks', 'categories'])

			notifications.show({
				id: product.id,
				title: 'Stocked Out',
				message: `The product \"${product.name}\" was stocked out.`,
				color: 'green',
			})
		})
}

export const baristaEventsLeave = (userId: string) => {
	window.Echo.leave(`users.${userId}`)
}
