import SimpleTable from '@/Components/SimpleTable'
import TextDetail from '@/Components/TextDetail'
import { useMobile } from '@/stores/mobile'
import { useOrders, type OrderType } from '@/stores/orders'
import { router, usePage } from '@inertiajs/react'
import {
	Button,
	Divider,
	Group,
	Modal,
	NumberFormatter,
	NumberInput,
	Select,
	SimpleGrid,
	Stack,
	Text,
	TextInput,
} from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { modals } from '@mantine/modals'
import { notifications } from '@mantine/notifications'
import { createColumnHelper } from '@tanstack/react-table'
import { useState } from 'react'

const columnHelper = createColumnHelper<OrderType>()

const columns = [
	columnHelper.accessor('product.name', {
		header: 'Product',
	}),
	columnHelper.accessor('price', {
		cell: (info) => <NumberFormatter value={info.getValue()} />,
		header: 'Price',
	}),
	columnHelper.accessor('quantity', {
		header: 'Quantity',
	}),
	columnHelper.accessor(
		(row) => Number(String(row.price).substring(1)) * row.quantity,
		{
			cell: (info) => <NumberFormatter value={info.getValue()} />,
			header: 'Amount',
		},
	),
]

export default function CashierOrderSubmissionFormButton() {
	const errors = usePage().props.errors

	const orders = useOrders((state) => state.orders)

	const subTotalAmount = useOrders((state) => state.subTotalAmount)
	const totalAmount = useOrders((state) => state.totalAmount)

	const type = useOrders((state) => state.type)
	const setType = useOrders((state) => state.setType)

	const method = useOrders((state) => state.method)
	const setMethod = useOrders((state) => state.setMethod)

	const referenceCode = useOrders((state) => state.referenceCode)
	const setReferenceCode = useOrders((state) => state.setReferenceCode)

	const amount = useOrders((state) => state.amount)
	const setAmount = useOrders((state) => state.setAmount)

	const discount = useOrders((state) => state.discount)
	const setDiscount = useOrders((state) => state.setDiscount)

	const change = useOrders((state) => state.change)

	const calculate = useOrders((state) => state.calculate)
	const reset = useOrders((state) => state.reset)

	const closeAside = useMobile((state) => state.closeAside)

	const [opened, { close, open }] = useDisclosure(false)

	const handleAmountChange = (value: number | string) => {
		setAmount(value)
		calculate()
	}

	const handleDiscountChange = (value: number | string) => {
		setDiscount(value)
		calculate()
	}

	const handleSubmit: React.FormEventHandler = (e) => {
		e.preventDefault()

		modals.openConfirmModal({
			title: 'Order Confirmation',
			children: (
				<Text size="sm">
					By clicking <strong>Confirm</strong>, you agree that the order details
					are correct and cannot be modified after submission.
				</Text>
			),
			labels: { confirm: 'Confirm', cancel: 'Cancel' },
			onConfirm: () => {
				const data = {
					orders,
					sub_total_amount: subTotalAmount,
					total_amount: totalAmount,
					type,
					method,
					reference_code: referenceCode,
					discount,
					amount,
					change,
				} as any

				router.post(route('orders.store'), data, {
					preserveScroll: true,
					onSuccess: ({ props }: any) => {
						handleClose()
						closeAside()
						reset()

						notifications.show({
							title: 'Order Submitted',
							message: props.message,
							color: 'green',
						})

						window.open(route('receipt', props.orderId), '_blank')
					},
				})
			},
		})
	}

	const handleClose = () => {
		close()
	}

	return (
		<>
			<Button
				fullWidth
				disabled={orders.length < 1}
				onClick={open}
			>
				Next
			</Button>

			<Modal
				title="Order Submission"
				size={'xl'}
				opened={opened}
				onClose={handleClose}
			>
				<Stack>
					<form onSubmit={handleSubmit}>
						<Stack>
							<SimpleTable
								data={orders}
								columns={columns}
								height={204}
							/>

							<Divider />

							<Stack gap={'sm'}>
								<SimpleGrid cols={2}>
									<Select
										label="Order Type"
										data={[
											{ label: 'Regular', value: 'regular' },
											{ label: 'FoodPanda', value: 'foodpanda' },
											{ label: 'Grab', value: 'grab' },
											{ label: 'Maxim', value: 'maxim' },
										]}
										value={type}
										error={errors.type}
										data-autofocus
										allowDeselect={false}
										required
										onChange={setType}
									/>

									<Select
										label="Payment Method"
										data={[
											{ label: 'Cash', value: 'cash' },
											{ label: 'GCash', value: 'gcash' },
										]}
										value={method}
										error={errors.method}
										data-autofocus
										allowDeselect={false}
										required
										onChange={setMethod}
									/>
								</SimpleGrid>

								{method !== 'cash' && (
									<TextInput
										label="Reference Code"
										value={referenceCode}
										error={errors.reference_code}
										required
										onChange={(e) => setReferenceCode(e.target.value)}
									/>
								)}

								<SimpleGrid cols={2}>
									<NumberInput
										label="Discount (%)"
										value={discount}
										error={errors.discount}
										allowDecimal={false}
										onChange={handleDiscountChange}
									/>

									<NumberInput
										label="Payment Amount"
										value={amount}
										error={errors.amount}
										thousandSeparator
										required
										onChange={handleAmountChange}
									/>
								</SimpleGrid>
							</Stack>

							<Button type="submit">Submit</Button>
						</Stack>
					</form>

					<div>
						<TextDetail
							component={Group}
							align="baseline"
							justify="space-between"
							label="Items"
							value={orders.reduce(
								(prevValue, order) => prevValue + order.quantity,
								0,
							)}
						/>

						<TextDetail
							component={Group}
							align="baseline"
							justify="space-between"
							label="Subtotal"
							value={<NumberFormatter value={subTotalAmount} />}
						/>
					</div>

					<Divider />

					<div>
						<TextDetail
							component={Group}
							align="baseline"
							justify="space-between"
							label="Total"
							size="lg"
							value={<NumberFormatter value={totalAmount} />}
						/>

						<TextDetail
							component={Group}
							align="baseline"
							justify="space-between"
							label="Change"
							value={<NumberFormatter value={change} />}
						/>
					</div>
				</Stack>
			</Modal>
		</>
	)
}
