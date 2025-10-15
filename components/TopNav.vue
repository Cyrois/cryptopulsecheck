<template>
	<div class="navbar fixed bg-stone-900 flex justify-between border-b-2 border-white z-30">
		<div class="flex gap-2">
			<a
				class="btn btn-ghost text-xl"
				@click="navigateTo('/')">
				<img
					src="/Bitcoin.svg.png"
					class="max-w-full max-h-full"
					alt="" />
			</a>
			<PulseCheck />
			<WeeklyCheck />
		</div>
		<div class="max-sm:hidden">
			<p class="text-center text-base">Sign in as: {{ user.email }}</p>
		</div>
	</div>
</template>

<script setup>
	const { $firebase } = useNuxtApp()
	const user = $firebase.$getCurrentUser()
</script>

<style scoped></style>
