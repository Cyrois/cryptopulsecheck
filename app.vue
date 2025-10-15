<template>
  <NuxtLayout>
		<NuxtPage />
	</NuxtLayout>
</template>

<script setup>
  const { $firebase } = useNuxtApp()
	$firebase.$init()
</script>