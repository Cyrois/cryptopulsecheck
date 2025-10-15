<template>
	<div class="mx-auto flex flex-col gap-8">
		<p class="text-xl py-2 inline">Enter Your Updated Goal/Plan</p>
		<TextEditor
			:initial-data="goals"
			ref="editor" />
		<button
			class="btn btn-active btn-primary w-20"
			@click="saveGoals">
			Save
		</button>
	</div>
</template>

<script setup>
	import { storeToRefs } from "pinia"

	const macroGoals = useMacroGoals()
	const { goals } = storeToRefs(macroGoals)

	const editor = ref(null)

	const saveGoals = () => {
		let goals = editor.value.getData()
		$firebase.$storeMacroGoals(goals)
	}
</script>
