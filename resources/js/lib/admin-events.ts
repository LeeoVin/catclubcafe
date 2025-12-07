import type {
	Brand,
	Category,
	Expense,
	Order,
	Product,
	Supplier,
	User,
} from '@/types'
import { router } from '@inertiajs/react'
import { notifications } from '@mantine/notifications'

interface BaseEvent {
	userName: string
}

interface SupplierEvent extends BaseEvent {
	supplier: Supplier
}

interface BrandEvent extends BaseEvent {
	brand: Brand
}

interface CategoryEvent extends BaseEvent {
	category: Category
}

interface ProductEvent extends BaseEvent {
	product: Product
}

interface ExpenseEvent extends BaseEvent {
	expense: Expense
}

interface UserEvent extends BaseEvent {
	user: User
}

interface OrderEvent extends BaseEvent {
	order: Order
}

const refreshData = (only: string[]) => {
	router.reload({
		only: [...only, 'activityLogs'],
		replace: true,
	})
}

export const adminEventsEnter = (userId: string) => {
	window.Echo.private(`users.${userId}`)
		// Supplier
		.listen('SupplierCreated', ({ supplier, userName }: SupplierEvent) => {
			refreshData(['suppliers'])

			notifications.show({
				id: supplier.id,
				title: 'Supplier Created',
				message: `New supplier "${supplier.name}" was created by ${userName}.`,
				color: 'green',
			})
		})
		.listen('SupplierUpdated', ({ supplier, userName }: SupplierEvent) => {
			refreshData(['suppliers'])

			notifications.show({
				id: supplier.id,
				title: 'Supplier Updated',
				message: `The supplier "${supplier.name}" was updated by ${userName}.`,
				color: 'green',
			})
		})
		// Brand
		.listen('BrandCreated', ({ brand, userName }: BrandEvent) => {
			refreshData(['brands'])

			notifications.show({
				id: brand.id,
				title: 'Brand Created',
				message: `New brand "${brand.name}" was created by ${userName}.`,
				color: 'green',
			})
		})
		.listen('BrandUpdated', ({ brand, userName }: BrandEvent) => {
			refreshData(['brands'])

			notifications.show({
				id: brand.id,
				title: 'Brand Updated',
				message: `The brand "${brand.name}" was updated by ${userName}.`,
				color: 'green',
			})
		})
		// Category
		.listen('CategoryCreated', ({ category, userName }: CategoryEvent) => {
			refreshData(['categories'])

			notifications.show({
				id: category.id,
				title: 'Category Created',
				message: `New category "${category.name}" was created by ${userName}.`,
				color: 'green',
			})
		})
		.listen('CategoryUpdated', ({ category, userName }: CategoryEvent) => {
			refreshData(['categories'])

			notifications.show({
				id: category.id,
				title: 'Category Updated',
				message: `The category "${category.name}" was updated by ${userName}.`,
				color: 'green',
			})
		})
		// Product
		.listen('ProductCreated', ({ product, userName }: ProductEvent) => {
			refreshData(['products'])

			notifications.show({
				id: product.id,
				title: 'Product Created',
				message: `New product "${product.name}" was created by ${userName}.`,
				color: 'green',
			})
		})
		.listen('ProductUpdated', ({ product, userName }: ProductEvent) => {
			refreshData(['products'])

			notifications.show({
				id: product.id,
				title: 'Product Updated',
				message: `The product "${product.name}" was updated by ${userName}.`,
				color: 'green',
			})
		})
		// Stock
		.listen('StockedIn', ({ product, userName }: ProductEvent) => {
			refreshData(['stocks', 'products'])

			notifications.show({
				id: product.id,
				title: 'Stocked In',
				message: `The product "${product.name}" was stocked in by ${userName}.`,
				color: 'green',
			})
		})
		.listen('StockedOut', ({ product, userName }: ProductEvent) => {
			refreshData(['stocks', 'products'])

			notifications.show({
				id: product.id,
				title: 'Stocked Out',
				message: `The product "${product.name}" was stocked out by ${userName}.`,
				color: 'green',
			})
		})
		// Expense
		.listen('ExpenseCreated', ({ expense, userName }: ExpenseEvent) => {
			refreshData(['expenses'])

			notifications.show({
				id: expense.id,
				title: 'Expense Created',
				message: `New expense was created by ${userName}.`,
				color: 'green',
			})
		})
		// Employee
		.listen('EmployeeCreated', ({ user, userName }: UserEvent) => {
			refreshData(['employees'])

			notifications.show({
				id: user.id,
				title: 'Employee Created',
				message: `New employee "${user.fullName}" was created by ${userName}.`,
				color: 'green',
			})
		})
		.listen('EmployeeRoleUpdated', ({ user, userName }: UserEvent) => {
			refreshData(['employees'])

			notifications.show({
				id: user.id,
				title: 'Employee Role Updated',
				message: `The employee "${user.fullName}" role was updated by ${userName}.`,
				color: 'green',
			})
		})
		// Admin
		.listen('AdminCreated', ({ user, userName }: UserEvent) => {
			refreshData(['admins'])

			notifications.show({
				id: user.id,
				title: 'Admin Created',
				message: `New admin "${user.fullName}" was created by ${userName}.`,
				color: 'green',
			})
		})
		// Order
		.listen('OrderCreated', ({ order, userName }: OrderEvent) => {
			refreshData(['orders'])

			notifications.show({
				id: order.id,
				title: 'Order Created',
				message: `New order was created by ${userName}.`,
				color: 'green',
			})
		})
		.listen('OrderCancelled', ({ order, userName }: OrderEvent) => {
			refreshData(['orders'])

			notifications.show({
				id: order.id,
				title: 'Order Cancelled',
				message: `The order "${order.id}" was cancelled by ${userName}.`,
				color: 'red',
			})
		})
}

export const adminEventsLeave = (userId: string) => {
	window.Echo.leave(`users.${userId}`)
}
