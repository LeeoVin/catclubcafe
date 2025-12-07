import { actionIconSize } from '@/lib/icon-sizes'
import type { User } from '@/types'
import { useForm } from '@inertiajs/react'
import {
	Button,
	Modal,
	Stack,
	MultiSelect,
	ActionIcon,
	Tooltip,
} from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { notifications } from '@mantine/notifications'
import { IconUserEdit } from '@tabler/icons-react'

interface FormState {
	id: string
	roles: string[]
}

type EmployeeUpdateRoleFormActionProps = {
	employee: User
}

export default function EmployeeUpdateRoleFormAction(
	props: EmployeeUpdateRoleFormActionProps,
) {
	const { employee } = props

	const { data, setData, setDefaults, patch, processing, errors, reset } =
		useForm<FormState>({
			id: employee.id,
			roles: employee.roles.map((role) => role.name),
		})

	const [opened, { open, close }] = useDisclosure(false)

	const handleCreate: React.FormEventHandler = (e) => {
		e.preventDefault()

		patch(route('authorized.employees.update', employee.id), {
			preserveScroll: true,
			onSuccess: ({ props }: any) => {
				close()
				setDefaults()

				notifications.show({
					title: 'Employee Role Updated',
					message: props.message,
					color: 'green',
				})
			},
		})
	}

	const handleClose = () => {
		close()
		reset()
	}

	return (
		<>
			<Tooltip label="Edit Employee Role">
				<ActionIcon onClick={open}>
					<IconUserEdit size={actionIconSize} />
				</ActionIcon>
			</Tooltip>

			<Modal
				title="Edit Employee Role"
				opened={opened}
				onClose={handleClose}
			>
				<form onSubmit={handleCreate}>
					<Stack>
						<MultiSelect
							label="Roles"
							data={[
								{ label: 'Accounting', value: 'accounting' },
								{ label: 'Marketing', value: 'marketing' },
								{ label: 'Barista', value: 'barista' },
							]}
							value={data.roles}
							error={errors.roles}
							required
							onChange={(e) => setData('roles', e)}
						/>

						<Button
							type="submit"
							loading={processing}
							fullWidth
						>
							Update
						</Button>
					</Stack>
				</form>
			</Modal>
		</>
	)
}
