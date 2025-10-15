<template>
	<div class="text-center">
		<!-- You can open the modal using ID.showModal() method -->
		<button
			:key="lastPulseCheck"
			class="btn btn-accent"
			:class="{ 'btn-disabled': hasUserCheckedToday }"
			@click="checkWeek">
			{{ hasUserCheckedToday ? "Already Done Today" : "Macro Check" }}
		</button>
	</div>
</template>

<script setup>
	import { storeToRefs } from "pinia"

	const macroStore = useMacroStore()
	const { macroLoading } = storeToRefs(macroStore)
	const lastPulseCheck = ref(null)
	const hasUserCheckedToday = ref(true)

	watch(
		[() => macroStore.getTodaysPulseCheck(), macroLoading],
		([newPulseCheck, newLoading]) => {
			lastPulseCheck.value = newPulseCheck
			hasUserCheckedToday.value = !!newPulseCheck || newLoading
		},
		{ immediate: true },
	)

	const checkWeek = () => navigateTo("checkMacro")
</script>
