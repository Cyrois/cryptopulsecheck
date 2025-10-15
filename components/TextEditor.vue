<template>
	<ckeditor
		v-if="editor"
		v-model="data"
		:editor="editor"
		:config="config" />
</template>

<script setup>
	import { ref, computed } from "vue"
	import { Ckeditor, useCKEditorCloud } from "@ckeditor/ckeditor5-vue"

	const runtimeConfig = useRuntimeConfig()

	const { initialData } = defineProps({
		initialData: String,
	})

	const cloud = useCKEditorCloud({
		version: "44.0.0",
		premium: true,
	})

	const data = ref(initialData)

	const editor = computed(() => {
		if (!cloud.data.value) {
			return null
		}

		return cloud.data.value.CKEditor.ClassicEditor
	})

	const config = computed(() => {
		if (!cloud.data.value) {
			return null
		}

		const { Essentials, Paragraph, Bold, Italic } = cloud.data.value.CKEditor
		const { FormatPainter } = cloud.data.value.CKEditorPremiumFeatures

		return {
			licenseKey: runtimeConfig.public.CKEDITOR_KEY,
			plugins: [Essentials, Paragraph, Bold, Italic],
			toolbar: ["undo", "redo", "|", "bold", "italic", "|"],
		}
	})

	const getData = () => {
		return data.value
	}

	defineExpose({
		getData,
	})
</script>
