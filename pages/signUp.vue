<template>
	<div class="max-w-xs mx-auto h-full flex flex-col">
		<form
			class="flex flex-col gap-4 my-auto"
			@submit.prevent="signUp">
			<p class="text-center text-3xl pb-10">Sign Up</p>
			<input
				type="text"
				id="email"
				v-model="email"
				autocomplete="email"
				placeholder="Email"
				class="input w-full" />
			<input
				type="password"
				id="password"
				v-model="password"
				autocomplete="current-password"
				placeholder="Password"
				class="input w-full" />
			<input
					type="password"
					id="password"
					v-model="confirmPassword"
					placeholder="Confirm Password"
					class="input w-full" />
			<button
				class="btn"
				type="submit">
				Get Started
			</button>
		</form>
	</div>
</template>

<script setup>
	const { $firebase } = useNuxtApp()

  const email = ref("")
	const password = ref("")
	const confirmPassword = ref("")

	const signUp = () => {
		if(password.value.length < 6) {
			alert("Your password must be at least 6 characters")
			return
		}
		if(password.value !== confirmPassword.value) {
			alert("Passwords don't match")
			return
		}

		$firebase.$signUp(email.value, password.value)
	}
</script>

<style scoped></style>
