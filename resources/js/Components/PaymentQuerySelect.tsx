import type { PageProps } from '@/types'
import { router, usePage } from '@inertiajs/react'
import { Select, type ComboboxData } from '@mantine/core'

export type PaymentQuerySelectProps = {
	only?: string[]
	except?: string[]
}

export default function PaymentQuerySelect(props: PaymentQuerySelectProps) {
	const { only = [], except = [] } = props

	const paymentQuery = usePage<PageProps>().props.paymentQuery
	const pageQuery = usePage<PageProps>().props.pageQuery

	const handleChange = (payment: string | null) => {
		router.reload({
			data: {
				payment,
				...(pageQuery && pageQuery !== '1' ? { page: 1 } : null),
			},
			only: ['paymentQuery', ...only],
			except,
			replace: true,
		})
	}

	return (
		<Select
			aria-label="Payment"
			placeholder="Payment"
			data={['Cash', 'GCash']}
			defaultValue={paymentQuery}
			w={120}
			clearable
			onChange={handleChange}
		/>
	)
}
