<template>
	<div class="max-w-xs mx-auto h-full flex flex-col">
		<form
			class="flex flex-col gap-4 my-auto"
			@submit.prevent="signIn">
			<p class="text-center text-3xl pb-10">Crypto Pulse Check</p>
			<input
				type="text"
				id="email"
				v-model="email"
				autocomplete="email"
				placeholder="Username/Email"
				class="input w-full" />
			<input
				type="password"
				id="password"
				v-model="password"
				autocomplete="current-password"
				placeholder="Password"
				class="input w-full" />
			<button
				class="btn"
				type="submit">
				Sign In
			</button>
			<p class="mt-10">Don't have account:</p>
			<button
				class="btn"
				type="button"
				@click="signUp">
				Sign Up
			</button>

			<button
				class="btn btn-link"
				type="button"
				@click="forgotPassword">
				Forgot Password
			</button>
		</form>
	</div>
</template>

<script setup>
	import { getAuth, sendPasswordResetEmail } from "firebase/auth"

	const { $firebase } = useNuxtApp()
	const email = ref("")
	const password = ref("")

	const forgotPassword = () => {
		const auth = getAuth()
		const email = document.getElementById("email").value

		sendPasswordResetEmail(auth, email)
			.then(() => {
				alert("Password reset email sent!")
			})
			.catch((error) => {
				console.error("Error sending reset email:", error)
				alert("Error sending reset email. Please try again.")
			})
	}

	const signIn = () => {
		$firebase.$signIn(email.value, password.value)
	}

	const signUp = () => {
		navigateTo("/signUp")
	}
</script>

<style scoped></style>
