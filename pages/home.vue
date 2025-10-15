<template>
	<div class="container mx-auto flex flex-col gap-8">
		<!--		<YourGoals />-->
		<div class="w-full">
			<div>
				<p class="text-xl py-2 inline">Goals/Plan</p>
				<a
					class="link inline pl-5 text-blue-500 text-sm"
					@click="navigateTo('editGoals')"
					>edit</a
				>
			</div>
			<div
				v-if="goals"
				class="px-2 py-2"
				v-html="goals"></div>
			<p v-else>No Goals Set</p>
		</div>

		<div class="mx-auto">
			<p class="text-xl py-2">Are you following your macro plan?</p>
			<div
				v-if="!loading"
				class="flex flex-wrap gap-0">
				<div class="w-1/2 md:w-1/4 h-full p-2">
					<LineChart
						class="w-1/2 md:w-1/4 h-full p-2"
						:chart-data="allData.isGrowingStables"
						range="2"
						:labels="false" />
				</div>

				<div class="w-1/2 md:w-1/4 h-full p-2">
					<LineChart
						class="w-1/2 md:w-1/4 h-full p-2"
						:chart-data="allData.stickingToPlan"
						range="2"
						:labels="false" />
				</div>

				<div class="w-1/2 md:w-1/4 h-full p-2">
					<LineChart
						class="w-1/2 md:w-1/4 h-full p-2"
						:chart-data="allData.risk"
						range="11"
						:labels="false" />
				</div>

				<div class="w-1/2 md:w-1/4 h-full p-2">
					<LineChart
						class="w-1/2 md:w-1/4 h-full p-2"
						:chart-data="allData.numTokensHeld"
						range="6" />
				</div>
			</div>
		</div>

		<div class="mx-auto">
			<p class="text-xl py-2">Daily Conditions:</p>
			<div
				v-if="!loading"
				class="flex flex-wrap">
				<div class="w-1/2 md:w-1/4 h-full p-2">
					<LineChart
						:chart-data="allData.euphoria"
						range="11"
						:labels="false" />
				</div>

				<div class="w-1/2 md:w-1/4 h-full p-2">
					<LineChart
						class="w-1/2 md:w-1/4 h-full p-2"
						:chart-data="allData.marketDirection"
						range="11"
						:labels="false" />
				</div>

				<div class="w-1/2 md:w-1/4 h-full p-2">
					<LineChart
						class="w-1/2 md:w-1/4 h-full p-2"
						:chart-data="allData.marketSentiment"
						range="11"
						:labels="false" />
				</div>

				<div class="w-1/2 md:w-1/4 h-full p-2">
					<LineChart
						class="w-1/2 md:w-1/4 h-full p-2"
						:chart-data="allData.sleep"
						range="11"
						:labels="false" />
				</div>

				<div class="w-1/2 md:w-1/4 h-full p-2">
					<LineChart
						class="w-1/2 md:w-1/4 h-full p-2"
						:chart-data="allData.areTradersRiskOff"
						range="11"
						:labels="false" />
				</div>

				<div class="w-1/2 md:w-1/4 h-full p-2">
					<LineChart
						class="w-1/2 md:w-1/4 h-full p-2"
						:chart-data="allData.topSignals"
						range="11"
						:labels="false" />
				</div>
			</div>
		</div>

		<!--		<div class="mx-auto w-full">-->
		<!--			<p class="text-xl py-2">Macro Levels:</p>-->
		<!--			<div-->
		<!--				v-if="!macroLoading"-->
		<!--				class="flex flex-wrap gap-0"-->
		<!--				v-for="data in macroData">-->
		<!--				<div class="w-1/2 md:w-1/4 h-full p-2">-->
		<!--					<LineChart-->
		<!--						class="w-1/2 md:w-1/4 h-full p-2"-->
		<!--						:chart-data="data"-->
		<!--						range="6"-->
		<!--						:labels="false" />-->
		<!--				</div>-->
		<!--			</div>-->
		<!--		</div>-->

		<div class="divider"></div>
		<div class="text-center text-3xl">
			<p>Last Macro Risk Factor</p>
			<p>{{ parseFloat(lastPulseCheckScore).toFixed(0) }}%</p>
		</div>

		<div class="flex flex-wrap w-full gap-6 justify-evenly">
			<div
				v-for="(k, v) in macroImages"
				class="w-full lg:w-[48%] py-4">
				<p class="text-center text-2xl pb-2">{{ k[0] }}</p>
				<img
					:src="k[1]"
					class="w-full object-contain"
					alt="" />
			</div>
		</div>
	</div>
</template>

<script setup>
	//This will be the index page
	import { storeToRefs } from "pinia"

	definePageMeta({
		alias: ["/"],
	})

	const runtimeConfig = useRuntimeConfig()
	const macroImages = ref(Object.entries(runtimeConfig.public.MACRO_IMAGES))

	const macroGoals = useMacroGoals()
	const { goals } = storeToRefs(macroGoals)

	const { $firebase } = useNuxtApp()
	onMounted(() => {
		$firebase.$getAllPulseChecksForUser()
		$firebase.$getAllMacroChecksForUser()
		$firebase.$getMacroGoals()
	})

	const allData = ref({
		euphoria: {
			labels: [],
			datasets: [
				{
					label: "Euphoria",
					backgroundColor: "#3b82f6",
					data: [],
				},
			],
		},
		marketDirection: {
			labels: [],
			datasets: [
				{
					label: "Market Direction",
					backgroundColor: "#3b82f6",
					data: [],
				},
			],
		},
		numTokensHeld: {
			labels: [],
			datasets: [
				{
					label: "Number of Tokens Held",
					backgroundColor: "#3b82f6",
					data: [],
				},
			],
		},
		risk: {
			labels: [],
			datasets: [
				{
					label: "Risk",
					backgroundColor: "#3b82f6",
					data: [],
				},
			],
		},
		sleep: {
			labels: [],
			datasets: [
				{
					label: "Sleep",
					backgroundColor: "#3b82f6",
					data: [],
				},
			],
		},
		stickingToPlan: {
			labels: [],
			datasets: [
				{
					label: "Sticking to the Plan",
					backgroundColor: "#3b82f6",
					data: [],
				},
			],
		},
		marketSentiment: {
			labels: [],
			datasets: [
				{
					label: "Marketing Sentiment",
					backgroundColor: "#3b82f6",
					data: [],
				},
			],
		},
		isGrowingStables: {
			labels: [],
			datasets: [
				{
					label: "Are you Growing Stables?",
					backgroundColor: "#3b82f6",
					data: [],
				},
			],
		},
		areTradersRiskOff: {
			labels: [],
			datasets: [
				{
					label: "Are traders risk off?",
					backgroundColor: "#3b82f6",
					data: [],
				},
			],
		},
		topSignals: {
			labels: [],
			datasets: [
				{
					label: "Top Signals",
					backgroundColor: "#3b82f6",
					data: [],
				},
			],
		},
	})

	const pulseCheckStore = usePulseStore()
	const { loading } = storeToRefs(pulseCheckStore)
	watch(
		[() => pulseCheckStore.getAllPulseChecks(), loading],
		([allPulseChecks, newLoading]) => {
			loading.value = newLoading
			let allEuphoria = []
			let allMarketDirection = []
			let allNumTokensHeld = []
			let allRisk = []
			let allSleep = []
			let allStickingToPlan = []
			let allMarketSentiment = []
			let allIsGrowingStables = []
			let allAreTradersRiskOff = []
			let topSignals = []

			allPulseChecks.forEach((pulse) => {
				allData.value.euphoria.labels.push(pulse.createdAt)
				allEuphoria.push(pulse.euphoria)
				allData.value.marketDirection.labels.push(pulse.createdAt)
				allMarketDirection.push(pulse.marketDirection)
				allData.value.numTokensHeld.labels.push(pulse.createdAt)
				allNumTokensHeld.push(pulse.numTokensHeld)
				allData.value.risk.labels.push(pulse.createdAt)
				allRisk.push(pulse.risk)
				allData.value.sleep.labels.push(pulse.createdAt)
				allSleep.push(pulse.sleep)
				allData.value.stickingToPlan.labels.push(pulse.createdAt)
				allStickingToPlan.push(pulse.stickingToPlan)
				allData.value.marketSentiment.labels.push(pulse.createdAt)
				allMarketSentiment.push(pulse.marketSentiment)
				allData.value.isGrowingStables.labels.push(pulse.createdAt)
				allIsGrowingStables.push(pulse.isGrowingStables)
				allData.value.areTradersRiskOff.labels.push(pulse.createdAt)
				allAreTradersRiskOff.push(pulse.areTradersRiskOff)
				allData.value.topSignals.labels.push(pulse.createdAt)
				topSignals.push(pulse.topSignals)
			})
			allData.value.euphoria.datasets[0].data = allEuphoria
			allData.value.marketDirection.datasets[0].data = allMarketDirection
			allData.value.numTokensHeld.datasets[0].data = allNumTokensHeld
			allData.value.risk.datasets[0].data = allRisk
			allData.value.sleep.datasets[0].data = allSleep
			allData.value.stickingToPlan.datasets[0].data = allStickingToPlan
			allData.value.marketSentiment.datasets[0].data = allMarketSentiment
			allData.value.isGrowingStables.datasets[0].data = allIsGrowingStables
			allData.value.areTradersRiskOff.datasets[0].data = allIsGrowingStables
			allData.value.topSignals.datasets[0].data = topSignals
		},
		{ immediate: true },
	)

	const macroData = ref({
		activeAddresses: {
			labels: [],
			datasets: [
				{
					label: "Active Addresses",
					backgroundColor: "#3b82f6",
					data: [],
				},
			],
		},
		addressesMoreThan10: {
			labels: [],
			datasets: [
				{
					label: "Addresses >10",
					backgroundColor: "#3b82f6",
					data: [],
				},
			],
		},
		addressesMoreThan100: {
			labels: [],
			datasets: [
				{
					label: "Addresses >100",
					backgroundColor: "#3b82f6",
					data: [],
				},
			],
		},
		addressesMoreThan1000: {
			labels: [],
			datasets: [
				{
					label: "Addresses >1000",
					backgroundColor: "#3b82f6",
					data: [],
				},
			],
		},
		altcoinSeason: {
			labels: [],
			datasets: [
				{
					label: "Altcoin Szn",
					backgroundColor: "#3b82f6",
					data: [],
				},
			],
		},
		btcDominance: {
			labels: [],
			datasets: [
				{
					label: "BTC Dominance",
					backgroundColor: "#3b82f6",
					data: [],
				},
			],
		},
		fearAndGreed: {
			labels: [],
			datasets: [
				{
					label: "Fear and Greed",
					backgroundColor: "#3b82f6",
					data: [],
				},
			],
		},
		googleTrends: {
			labels: [],
			datasets: [
				{
					label: "Google Trends",
					backgroundColor: "#3b82f6",
					data: [],
				},
			],
		},
		longTermSupply: {
			labels: [],
			datasets: [
				{
					label: "Long Term Supply",
					backgroundColor: "#3b82f6",
					data: [],
				},
			],
		},
		mvrvScore: {
			labels: [],
			datasets: [
				{
					label: "MVRV z-Score",
					backgroundColor: "#3b82f6",
					data: [],
				},
			],
		},
		rhodlRatio: {
			labels: [],
			datasets: [
				{
					label: "RHODL RATIO",
					backgroundColor: "#3b82f6",
					data: [],
				},
			],
		},
		shortTermSupply: {
			labels: [],
			datasets: [
				{
					label: "Short Term Supply",
					backgroundColor: "#3b82f6",
					data: [],
				},
			],
		},
	})

	const macroStore = useMacroStore()
	const { macroLoading } = storeToRefs(macroStore)
	const lastPulseCheckScore = ref(0)
	watch(
		[() => macroStore.getAllPulseChecks(), macroLoading],
		([allPulseChecks, newLoading]) => {
			macroLoading.value = newLoading
			let activeAddresses = []
			let addressesMoreThan10 = []
			let addressesMoreThan100 = []
			let addressesMoreThan1000 = []
			let altcoinSeason = []
			let btcDominance = []
			let fearAndGreed = []
			let googleTrends = []
			let longTermSupply = []
			let mvrvScore = []
			let rhodlRatio = []
			let shortTermSupply = []

			let lastCheck = allPulseChecks.slice(-1)
			if (lastCheck.length) {
				let cloneCheck = { ...lastCheck[0] }
				delete cloneCheck.createdAt
				delete cloneCheck.user
				let values = Object.values(cloneCheck)
				let sumValues = 0
				values.forEach((val) => (val ? (sumValues += Number.parseInt(val) - 1) : 0))
				//Max value is 5. 1 Should have been 0
				let totalCheck = values.filter((val) => !!val).length * 4
				lastPulseCheckScore.value = (sumValues / totalCheck) * 100
			}

			allPulseChecks.forEach((pulse) => {
				macroData.value.activeAddresses.labels.push(pulse.createdAt)
				activeAddresses.push(pulse.activeAddresses)
				macroData.value.addressesMoreThan10.labels.push(pulse.createdAt)
				addressesMoreThan10.push(pulse.addressesMoreThan10)
				macroData.value.addressesMoreThan100.labels.push(pulse.createdAt)
				addressesMoreThan100.push(pulse.addressesMoreThan100)
				macroData.value.addressesMoreThan1000.labels.push(pulse.createdAt)
				addressesMoreThan1000.push(pulse.addressesMoreThan1000)
				macroData.value.altcoinSeason.labels.push(pulse.createdAt)
				altcoinSeason.push(pulse.altcoinSeason)
				macroData.value.btcDominance.labels.push(pulse.createdAt)
				btcDominance.push(pulse.btcDominance)
				macroData.value.fearAndGreed.labels.push(pulse.createdAt)
				fearAndGreed.push(pulse.fearAndGreed)
				macroData.value.googleTrends.labels.push(pulse.createdAt)
				googleTrends.push(pulse.googleTrends)
				macroData.value.fearAndGreed.labels.push(pulse.createdAt)
				fearAndGreed.push(pulse.fearAndGreed)
				macroData.value.longTermSupply.labels.push(pulse.createdAt)
				longTermSupply.push(pulse.longTermSupply)
				macroData.value.mvrvScore.labels.push(pulse.createdAt)
				mvrvScore.push(pulse.mvrvScore)
				macroData.value.rhodlRatio.labels.push(pulse.createdAt)
				rhodlRatio.push(pulse.rhodlRatio)
				macroData.value.shortTermSupply.labels.push(pulse.createdAt)
				shortTermSupply.push(pulse.shortTermSupply)
			})

			macroData.value.activeAddresses.datasets[0].data = activeAddresses
			macroData.value.addressesMoreThan10.datasets[0].data = addressesMoreThan10
			macroData.value.addressesMoreThan100.datasets[0].data = addressesMoreThan100
			macroData.value.addressesMoreThan1000.datasets[0].data = addressesMoreThan1000
			macroData.value.altcoinSeason.datasets[0].data = altcoinSeason
			macroData.value.btcDominance.datasets[0].data = btcDominance
			macroData.value.fearAndGreed.datasets[0].data = fearAndGreed
			macroData.value.googleTrends.datasets[0].data = googleTrends
			macroData.value.longTermSupply.datasets[0].data = longTermSupply
			macroData.value.mvrvScore.datasets[0].data = mvrvScore
			macroData.value.rhodlRatio.datasets[0].data = rhodlRatio
			macroData.value.shortTermSupply.datasets[0].data = shortTermSupply
		},
		{ immediate: true },
	)

	const showWarning = (data, limit) => {
		let lastElement = data.datasets[0].data.slice(-1)
		return lastElement >= limit
	}
</script>

<style scoped></style>
