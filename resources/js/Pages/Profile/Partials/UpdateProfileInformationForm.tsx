import Panel from '@/Components/Panel'
import type { PageProps } from '@/types'
import { Link, useForm, usePage } from '@inertiajs/react'
import {
	Anchor,
	Button,
	Divider,
	SimpleGrid,
	Stack,
	Text,
	TextInput,
	Title,
} from '@mantine/core'
import { notifications } from '@mantine/notifications'
import { IconEdit } from '@tabler/icons-react'

type UpdateProfileInformationProps = {
	mustVerifyEmail: boolean
	status: string
}

export default function UpdateProfileInformation(
	props: UpdateProfileInformationProps,
) {
	const { mustVerifyEmail, status } = props

	const user = usePage<PageProps>().props.auth.user

	const { data, setData, patch, processing, errors } = useForm({
		first_name: user.firstName,
		last_name: user.lastName,
		email: user.email,
		contact_number: user.contactNumber,
		address: user.address,
	})

	const handleSave: React.FormEventHandler = (e) => {
		e.preventDefault()

		patch(route('profile.update'), {
			preserveScroll: true,
			onSuccess: ({ props }: any) => {
				notifications.show({
					title: 'Profile Information Updated',
					message: props.message,
					color: 'green',
				})
			},
		})
	}

	return (
		<Panel component="section">
			<Stack>
				<header>
					<Title order={2}>Profile Information</Title>

					<Text c={'dimmed'}>
						Update your account's profile information and email address.
					</Text>
				</header>

				<Divider />

				<form onSubmit={handleSave}>
					<Stack>
						<SimpleGrid cols={2}>
							<TextInput
								label="First Name"
								value={data.first_name}
								error={errors.first_name}
								autoComplete="given-name"
								autoFocus
								required
								onChange={(e) => setData('first_name', e.target.value)}
							/>

							<TextInput
								label="Last Name"
								value={data.last_name}
								error={errors.last_name}
								autoComplete="family-name"
								required
								onChange={(e) => setData('last_name', e.target.value)}
							/>
						</SimpleGrid>

						<TextInput
							type="email"
							label="Email"
							value={data.email}
							error={errors.email}
							autoComplete="username"
							required
							onChange={(e) => setData('email', e.target.value)}
						/>

						<TextInput
							label="Contact Number"
							value={data.contact_number}
							error={errors.contact_number}
							autoComplete="tel"
							required
							onChange={(e) => setData('contact_number', e.target.value)}
						/>

						<TextInput
							label="Address"
							value={data.address}
							error={errors.address}
							autoComplete="address-line1"
							required
							onChange={(e) => setData('address', e.target.value)}
						/>

						{mustVerifyEmail && user.emailVerifiedAt === null && (
							<Stack gap={4}>
								<Text size="sm">
									Your email address is unverified.
									<Anchor
										component={Link}
										href={route('verification.send')}
										method="post"
										as="button"
									>
										Click here to re-send the verification email.
									</Anchor>
								</Text>

								{status === 'verification-link-sent' && (
									<Text
										size="sm"
										fw={500}
										c={'green'}
									>
										A new verification link has been sent to your email address.
									</Text>
								)}
							</Stack>
						)}

						<div>
							<Button
								type="submit"
								loading={processing}
								leftSection={<IconEdit />}
							>
								Save
							</Button>

							{/* <Transition
						show={recentlySuccessful}
						enter="transition ease-in-out"
						enterFrom="opacity-0"
						leave="transition ease-in-out"
						leaveTo="opacity-0"
					>
						<p className="text-sm text-gray-600">Saved.</p>
					</Transition> */}
						</div>
					</Stack>
				</form>
			</Stack>
		</Panel>
	)
}
