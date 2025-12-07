import Panel from '@/Components/Panel'
import Layout from '@/Layouts/Layout'
import { Head, Link, useForm } from '@inertiajs/react'
import {
	Anchor,
	Button,
	Group,
	PasswordInput,
	SimpleGrid,
	Stack,
	TextInput,
	Title,
} from '@mantine/core'

export default function Register() {
	const { data, setData, post, processing, errors } = useForm({
		first_name: '',
		last_name: '',
		email: '',
		contact_number: '',
		address: '',
		password: '',
		password_confirmation: '',
	})

	const handleRegister: React.FormEventHandler = (e) => {
		e.preventDefault()

		post(route('register'), {
			replace: true,
		})
	}

	return (
		<>
			<Head title="Register" />

			<Layout>
				<Panel
					renderRoot={(props) => (
						<Stack
							{...props}
							component={'section'}
						/>
					)}
					w={'100%'}
					maw={450}
					mx={'auto'}
				>
					<Stack component={'header'}>
						<Title>Register</Title>
					</Stack>

					<form onSubmit={handleRegister}>
						<Stack>
							<Stack gap={'sm'}>
								<SimpleGrid cols={2}>
									<TextInput
										label="First Name"
										value={data.first_name}
										error={errors.first_name}
										autoComplete="given-name"
										required
										autoFocus
										onChange={(e) => setData('first_name', e.target.value)}
									/>

									<TextInput
										label="Last Name"
										value={data.last_name}
										error={errors.last_name}
										autoComplete="family-name"
										required
										autoFocus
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
									autoFocus
									onChange={(e) => setData('contact_number', e.target.value)}
								/>

								<TextInput
									label="Address"
									value={data.address}
									error={errors.address}
									autoComplete="address-line1"
									required
									autoFocus
									onChange={(e) => setData('address', e.target.value)}
								/>

								<SimpleGrid cols={2}>
									<PasswordInput
										label="Password"
										value={data.password}
										error={errors.password}
										autoComplete="new-password"
										required
										onChange={(e) => setData('password', e.target.value)}
									/>

									<PasswordInput
										label="Confirm Password"
										value={data.password_confirmation}
										error={errors.password_confirmation}
										autoComplete="new-password"
										required
										onChange={(e) =>
											setData('password_confirmation', e.target.value)
										}
									/>
								</SimpleGrid>
							</Stack>

							<Group justify="end">
								<Anchor
									component={Link}
									href={route('login')}
									size="sm"
									fw={500}
								>
									Already registered?
								</Anchor>

								<Button
									type="submit"
									loading={processing}
								>
									Register
								</Button>
							</Group>
						</Stack>
					</form>
				</Panel>
			</Layout>
		</>
	)
}
