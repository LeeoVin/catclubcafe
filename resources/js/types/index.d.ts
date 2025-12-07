import { Config } from 'ziggy-js'

export interface Role {
	id: string
	name: string
	displayName: string
}

export interface User {
	id: string
	firstName: string
	lastName: string
	fullName: string
	email: string
	emailVerifiedAt?: Date
	contactNumber: string
	address: string
	isActive: boolean
	createdAt: Date

	roles: Role[]
	expenses: Expense[]
	orders: Order[]
	payments: Payment[]
	activityLogs: ActivityLog[]
}

export interface Supplier {
	id: string
	name: string
	email: string
	contactNumber: string
	address: string
	createdAt: Date

	products: Product[]
}

export interface Product {
	id: string
	supplier_id: string
	brand_id: string
	category_id: string
	name: string
	description: string
	type: string
	price: number
	off: number
	srp: number
	isActive: boolean
	createdAt: Date

	supplier: Supplier
	brand: Brand
	category: Category
	stock: Stock

	images: ProductImage[]
	orderItems: OrderItem[]
}

export interface ProductImage {
	id: string
	name: string
}

export interface Category {
	id: string
	name: string
	createdAt: Date

	products: Product[]
}

export interface Brand {
	id: string
	name: string
	createdAt: Date

	products: Product[]
}

export interface Expense {
	id: string
	description: string
	amount: number
	image: string
	date: Date

	user: User
}

export interface Stock {
	id: string
	product_id: string
	quantity: number
	createdAt: Date

	product: Product
}

export interface Order {
	id: string
	type: string
	createdAt: Date

	user: User
	payment: Payment
	items: OrderItem[]
}

export interface OrderItem {
	id: string
	price: number
	quantity: number
	createdAt: Date

	order: Order
	product: Product
}

export interface Payment {
	id: string
	subTotalAmount: number
	totalAmount: number
	method: string
	referenceCode: string
	discount: number
	amount: number
	change: number
	createdAt: Date

	user: User
	order: Order
}

export interface ActivityLog {
	id: string
	description: string
	ipAddress: string
	userAgent: string
	createdAt: Date

	user: User
}

export type PageProps<
	T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
	auth: {
		user: User
	}
	ziggy: Config & { location: string }
	message?: string
	pageQuery?: string
	searchQuery?: string
	typeQuery?: string
	categoryQuery?: string
	paymentQuery?: string
	statusQuery?: string
	fromQuery?: string
	toQuery?: string
	compareFromQuery?: string
	compareToQuery?: string
}

export type PaginateLinksType = {
	next: string | null
	prev: string | null
}

export type PaginateMetaType = {
	current_page: number
	last_page: number
	path: string
}

export type ResourcePaginated<T> = {
	data: T
	links: PaginateLinksType
	meta: PaginateMetaType
}
