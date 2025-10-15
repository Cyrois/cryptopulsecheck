<template>
	<div class="text-center">
		<!-- You can open the modal using ID.showModal() method -->
		<button
			:key="lastPulseCheck"
			class="btn btn-primary disabled:bg-grey-100"
			:class="{ 'btn-disabled': hasUserCheckedToday }"
			@click="checkPulse">
			{{ hasUserCheckedToday ? "Already Done Today" : "Daily Pulse Check" }}
		</button>
	</div>
</template>

<script setup>
	import { storeToRefs } from "pinia"

	const pulseCheckStore = usePulseStore()
	const { loading } = storeToRefs(pulseCheckStore)
	const lastPulseCheck = ref(null)
	const hasUserCheckedToday = ref(true)

	watch(
		[() => pulseCheckStore.getTodaysPulseCheck(), loading],
		([newPulseCheck, newLoading]) => {
			lastPulseCheck.value = newPulseCheck
			hasUserCheckedToday.value = !!newPulseCheck || newLoading
		},
		{ immediate: true },
	)

	const checkPulse = () => navigateTo("checkPulse")
</script>
