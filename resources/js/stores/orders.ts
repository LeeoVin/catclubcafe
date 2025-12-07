import type { OrderItem } from '@/types'
import { create } from 'zustand'

export type OrderType = Omit<OrderItem, 'order' | 'createdAt'> & {
	maxQuantity: number
}

type OrderState = {
	orders: OrderType[]
	subTotalAmount: number
	totalAmount: number
	type: string | null
	method: string | null
	referenceCode: string
	discount: number | string
	amount: number | string
	change: number

	addOrder: (order: OrderType) => void
	removeOrder: (order: OrderType) => void

	updateQuantity: (order: OrderType) => void

	calculate: () => void

	setType: (orderType: string | null) => void
	setMethod: (paymentMethod: string | null) => void
	setReferenceCode: (referenceCode: string) => void
	setAmount: (amount: number | string) => void
	setDiscount: (discount: number | string) => void

	reset: () => void
}

export const useOrders = create<OrderState>()((set) => ({
	orders: [],
	type: 'regular',
	subTotalAmount: 0,
	totalAmount: 0,
	method: 'cash',
	referenceCode: '',
	discount: 0,
	amount: 0,
	change: 0,

	addOrder: (order) =>
		set((state) => {
			const existingOrder = state.orders.find((item) => item.id === order.id)

			if (existingOrder) {
				return {}
			}

			return { orders: [...state.orders, order] }
		}),

	removeOrder: (order) =>
		set((state) => {
			const orders = state.orders.filter((item) => item.id !== order.id)

			return { orders }
		}),

	updateQuantity: (order) =>
		set((state) => {
			const orders = state.orders.map((item) => {
				if (item.product.id === order.product.id) {
					item.quantity = order.quantity
				}

				return item
			})

			return { orders }
		}),

	calculate: () =>
		set((state) => {
			const amount = state.orders.reduce(
				(value, order) =>
					(value += Number(String(order.price).substring(1)) * order.quantity),
				0,
			)

			const discountedValue = amount * (Number(state.discount) / 100)

			const subTotalAmount = amount
			const totalAmount = amount - discountedValue

			const change =
				totalAmount > 0 && Number(state.amount) > totalAmount
					? Number(state.amount) - totalAmount
					: 0

			return { subTotalAmount, totalAmount, change }
		}),

	setType: (order_type) => set(() => ({ type: order_type })),
	setMethod: (payment_method) => set(() => ({ method: payment_method })),
	setReferenceCode: (reference_code) =>
		set(() => ({ referenceCode: reference_code })),
	setAmount: (amount) => set(() => ({ amount })),
	setDiscount: (discount) => set(() => ({ discount })),

	reset: () =>
		set(() => ({
			orders: [],
			subTotalAmount: 0,
			totalAmount: 0,
			amount: '',
			change: 0,
			discount: 0,
		})),
}))
