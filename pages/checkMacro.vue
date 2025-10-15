<template>
	<div class="container mx-auto flex flex-col gap-12">
		<div>
			<p class="text-center text-3xl">Macro Pulse Check</p>
			<p class="text-center">Last Updated: {{ lastUpdated }}</p>
		</div>

		<form
			id="pulseCheckForm"
			class="flex flex-col gap-12 px-5 md:pd-10">
			<div class="question">
				<img
					src="/screenshots/fear_and_greed.png"
					class="chart_ss"
					alt="" />
				<p class="pt-4 inline">
					Fear and Greed
					<span>
						(<a
							href="https://www.bitcoinmagazinepro.com/charts/bitcoin-fear-and-greed-index/"
							target="_blank"
							class="underline"
							>Link</a
						>):
					</span>
				</p>
				<span class="tip">(Tip: Looking for extended periods of 90+ greed)</span>

				<p class="inline">
					<input
						name="fearAndGreed"
						type="range"
						min="1"
						max="5"
						v-model="fearAndGreed"
						class="range range-accent" />
					<MacroLabels />
				</p>
			</div>

			<div class="question">
				<img
					src="/screenshots/addresses-greater-than-10-btc.png"
					class="chart_ss"
					alt="" />
				<p class="pt-4 inline">
					Addresses Greater than 10 BTC
					<span>
						(<a
							href="https://www.bitcoinmagazinepro.com/charts/addresses-greater-than-10-btc/"
							target="_blank"
							class="underline"
							>Link</a
						>):
					</span>
				</p>
				<span class="tip">(Tip: Looking for lower lows)</span>

				<input
					name="addressesMoreThan10"
					type="range"
					min="1"
					max="5"
					v-model="addressesMoreThan10"
					class="range range-accent" />
				<MacroLabels />
			</div>

			<div class="question">
				<img
					src="/screenshots/addresses-greater-than-100-btc.png"
					class="chart_ss"
					alt="" />
				<p class="pt-4 inline">
					Addresses Greater than 100 BTC
					<span>
						(<a
							href="https://www.bitcoinmagazinepro.com/charts/addresses-greater-than-100-btc/"
							target="_blank"
							class="underline"
							>Link</a
						>):
					</span>
				</p>
				<span class="tip">(Tip: Looking for trend to reverse)</span>

				<input
					name="addressesMoreThan100"
					type="range"
					min="1"
					max="5"
					v-model="addressesMoreThan100"
					class="range range-accent" />
				<MacroLabels />
			</div>

			<div class="question">
				<img
					src="/screenshots/addresses-greater-than-1000-btc.png"
					class="chart_ss"
					alt="" />
				<p class="pt-4 inline">
					Addresses Greater than 1000 BTC
					<span>
						(<a
							href="https://www.bitcoinmagazinepro.com/charts/addresses-greater-than-1000-btc/"
							target="_blank"
							class="underline"
							>Link</a
						>):
					</span>
				</p>
				<span class="tip">(Tip: Looking for whales to dump)</span>

				<input
					name="addressesMoreThan1000"
					type="range"
					min="1"
					max="5"
					v-model="addressesMoreThan1000"
					class="range range-accent" />
				<MacroLabels />
			</div>

			<div class="question">
				<img
					src="/screenshots/bitcoin-active-addresses.png"
					class="chart_ss"
					alt="" />
				<p class="pt-4 inline">
					Active Addresses
					<span>
						(<a
							href="https://www.bitcoinmagazinepro.com/charts/bitcoin-active-addresses/"
							target="_blank"
							class="underline"
							>Link</a
						>):
					</span>
				</p>
				<span class="tip">(Tip: Trend to 1.2m would be a top signal)</span>

				<input
					name="activeAddresses"
					type="range"
					min="1"
					max="5"
					v-model="activeAddresses"
					class="range range-accent" />
				<MacroLabels />
			</div>

			<div class="question">
				<img
					src="/screenshots/pi-cycle-top-indicator.png"
					class="chart_ss"
					alt="" />
				<p class="pt-4 inline">
					PI Cycle Top
					<span>
						(<a
							href="https://www.bitcoinmagazinepro.com/charts/pi-cycle-top-indicator/"
							target="_blank"
							class="underline"
							>Link</a
						>):
					</span>
				</p>
				<span class="tip">(Tip: Looking for a trend above the green and death cross)</span>
				<input
					name="piCycleTop"
					type="range"
					min="1"
					max="5"
					v-model="piCycleTop"
					class="range range-accent" />
				<MacroLabels />
			</div>

			<div class="question">
				<img
					src="/screenshots/relative-unrealized-profit--loss.png"
					class="chart_ss"
					alt="" />
				<p class="pt-4 inline">
					NUPL Score
					<span>
						(<a
							href="https://www.bitcoinmagazinepro.com/charts/relative-unrealized-profit--loss/"
							target="_blank"
							class="underline"
							>Link</a
						>):
					</span>
				</p>
				<span class="tip">(Tip: Looking for previous ATH areas)</span>

				<input
					name="nuplScore"
					type="range"
					min="1"
					max="5"
					v-model="nuplScore"
					class="range range-accent" />
				<MacroLabels />
			</div>

			<div class="question">
				<img
					src="/screenshots/mvrv-zscore.png"
					class="chart_ss"
					alt="" />
				<p class="pt-4 inline">
					MVRV Z-Score

					<span>
						(<a
							href="https://www.bitcoinmagazinepro.com/charts/mvrv-zscore/"
							target="_blank"
							class="underline"
							>Link</a
						>):
					</span>
				</p>
				<span class="tip">(Tip: Looking for previous ATH areas)</span>

				<input
					name="mvrvScore"
					type="range"
					min="1"
					max="5"
					v-model="mvrvScore"
					class="range range-accent" />
				<MacroLabels />
			</div>

			<div class="question">
				<img
					src="/screenshots/rhodl-ratio.png"
					class="chart_ss"
					alt="" />
				<p class="pt-4 inline">
					RHOLD Ratio

					<span>
						(<a
							href="https://www.bitcoinmagazinepro.com/charts/rhodl-ratio/"
							target="_blank"
							class="underline"
							>Link</a
						>):
					</span>
				</p>
				<span class="tip">(Tip: Looking for Previous ATH areas or prolonged consolidation)</span>

				<input
					name="rhodlRatio"
					type="range"
					min="1"
					max="5"
					v-model="rhodlRatio"
					class="range range-accent" />
				<MacroLabels />
			</div>

			<div class="question">
				<img
					src="/screenshots/long-term-holder-supply.png"
					class="chart_ss"
					alt="" />
				<p class="pt-4 inline">
					Long Term Holder Supply
					<span>
						(<a
							href="https://www.bitcoinmagazinepro.com/charts/long-term-holder-supply/"
							target="_blank"
							class="underline"
							>Link</a
						>):
					</span>
				</p>
				<span class="tip">(Tip: Looking for lower Lows)</span>

				<input
					name="longTermSupply"
					type="range"
					min="1"
					max="5"
					v-model="longTermSupply"
					class="range range-accent" />
				<MacroLabels />
			</div>

			<div class="question">
				<img
					src="/screenshots/short-term-holder-supply.png"
					class="chart_ss"
					alt="" />
				<p class="pt-4 inline">
					Short Term Holder Supply
					<span>
						(<a
							href="https://www.bitcoinmagazinepro.com/charts/short-term-holder-supply/"
							target="_blank"
							class="underline"
							>Link</a
						>):
					</span>
				</p>
				<span class="tip">(Tip: Looking for a spike in activity)</span>

				<input
					name="shortTermSupply"
					type="range"
					min="1"
					max="5"
					v-model="shortTermSupply"
					class="range range-accent" />
				<MacroLabels />
			</div>

			<div class="question">
				<p class="pt-4">
					Altcoin Season (<a
						href="https://www.blockchaincenter.net/en/altcoin-season-index/"
						target="_blank"
						class="underline"
						>Link</a
					>)
				</p>
				<span class="tip">(Tip: Looking for prolonged altcoin szn)</span>
				<input
					name="altcoinSeason"
					type="range"
					min="1"
					max="5"
					v-model="altcoinSeason"
					class="range range-accent" />
				<MacroLabels />
			</div>

			<div class="question">
				<p class="pt-4">
					Google Trends (<a
						href="https://trends.google.com/trends/explore?date=today%205-y&geo=CA&q=bitcoin&hl=en-GB"
						target="_blank"
						class="underline"
						>Link</a
					>):
				</p>
				<input
					name="googleTrends"
					type="range"
					min="1"
					max="5"
					v-model="googleTrends"
					class="range range-accent" />
				<MacroLabels />
			</div>

			<div class="question">
				<p class="pt-4">
					Coinbase App Rank (<a
						href="https://x.com/COINAppRankBot"
						target="_blank"
						>https://x.com/COINAppRankBot</a
					>):
				</p>
				<input
					name="coinbaseRank"
					type="range"
					min="1"
					max="5"
					v-model="coinbaseRank"
					class="range range-accent" />
				<MacroLabels />
			</div>

			<div class="question">
				<p class="pt-4">Bitcoin Dominance (3D- Weekly):</p>
				<input
					name="btcDominance"
					type="range"
					min="1"
					max="5"
					v-model="btcDominance"
					class="range range-accent" />
				<MacroLabels />
			</div>

			<div class="question">
				<p class="pt-4">USDT Dominance (3D- Weekly):</p>
				<input
					name="usdtDominance"
					type="range"
					min="1"
					max="5"
					v-model="usdtDominance"
					class="range range-accent" />
				<MacroLabels />
			</div>

			<div class="question">
				<p class="pt-4">Lumber/Gold Ratio (3D- Weekly):</p>
				<input
					name="lumberGoldRatio"
					type="range"
					min="1"
					max="5"
					v-model="lumberGoldRatio"
					class="range range-accent" />
				<MacroLabels />
			</div>

			<div class="question">
				<p class="pt-4">Technical Structure of BTC (3D- Weekly):</p>
				<input
					name="weeklyBTCStructure"
					type="range"
					min="1"
					max="5"
					v-model="weeklyBTCStructure"
					class="range range-accent" />
				<MacroLabels />
			</div>

			<div class="question">
				<p class="pt-4">Technical Structure of DXY (3D- Weekly):</p>
				<input
					name="weeklyDXYStructure"
					type="range"
					min="1"
					max="5"
					v-model="weeklyDXYStructure"
					class="range range-accent" />
				<MacroLabels />
			</div>

			<div class="question">
				<p class="pt-4">Inverted Yield Curve</p>
				<input
					name="yieldCurve"
					type="range"
					min="1"
					max="5"
					v-model="yieldCurve"
					class="range range-accent" />
				<MacroLabels />
			</div>

			<div class="question">
				<p class="pt-4">Trad Fi Indices</p>
				<input
					name="tradfiIndices"
					type="range"
					min="1"
					max="5"
					v-model="tradfiIndices"
					class="range range-accent" />
				<MacroLabels />
			</div>

			<div class="question">
				<p class="pt-4">TOTAL</p>
				<input
					name="cryptoTotal"
					type="range"
					min="1"
					max="5"
					v-model="cryptoTotal"
					class="range range-accent" />
				<MacroLabels />
			</div>

			<button
				class="btn btn-accent mt-5 w-32 mx-auto"
				:class="{ 'btn-disabled': !isAdmin }"
				@click="submitPulseCheck">
				Submit
			</button>
		</form>
	</div>
</template>

<script setup>
	const runtimeConfig = useRuntimeConfig()
	const lastUpdated = ref(runtimeConfig.public.LAST_UPDATED_SCREENSHOTS)

	const { $firebase } = useNuxtApp()
	$firebase.$getAllPulseChecksForUser()
	const isAdmin = true

	const macroStore = useMacroStore()
	const lastPulseCheck = macroStore.getLastPulseCheck()
	const fearAndGreed = ref(lastPulseCheck.fearAndGreed ?? 1)
	const altcoinSeason = ref(lastPulseCheck.altcoinSeason ?? 1)
	const addressesMoreThan10 = ref(lastPulseCheck.addressesMoreThan10 ?? 1)
	const addressesMoreThan100 = ref(lastPulseCheck.addressesMoreThan100 ?? 1)
	const addressesMoreThan1000 = ref(lastPulseCheck.addressesMoreThan1000 ?? 1)
	const activeAddresses = ref(lastPulseCheck.activeAddresses ?? 1)
	const mvrvScore = ref(lastPulseCheck.mvrvScore ?? 1)
	const rhodlRatio = ref(lastPulseCheck.rhodlRatio ?? 1)
	const piCycleTop = ref(lastPulseCheck.piCycleTop ?? 1)
	const nuplScore = ref(lastPulseCheck.nuplScore ?? 1)
	const longTermSupply = ref(lastPulseCheck.longTermSupply ?? 1)
	const shortTermSupply = ref(lastPulseCheck.shortTermSupply ?? 1)
	const googleTrends = ref(lastPulseCheck.googleTrends ?? 1)
	const btcDominance = ref(lastPulseCheck.btcDominance ?? 1)
	const usdtDominance = ref(lastPulseCheck.usdtDominance ?? 1)
	const lumberGoldRatio = ref(lastPulseCheck.lumberGoldRatio ?? 1)
	const coinbaseRank = ref(lastPulseCheck.coinbaseRank ?? 1)
	const weeklyBTCStructure = ref(lastPulseCheck.weeklyBTCStructure ?? 1)
	const weeklyDXYStructure = ref(lastPulseCheck.weeklyDXYStructure ?? 1)
	const yieldCurve = ref(lastPulseCheck.yieldCurve ?? 5)
	const tradfiIndices = ref(lastPulseCheck.tradfiIndices ?? 1)
	const cryptoTotal = ref(lastPulseCheck.cryptoTotal ?? 1)

	const submitPulseCheck = (e) => {
		e.preventDefault()

		let form = document.getElementById("pulseCheckForm")
		const jsonResult = convertFormToJSON(form)
		$firebase.$storeMacroPulseCheck(jsonResult)
	}

	const convertFormToJSON = (form) => {
		const formData = new FormData(form)
		return Object.fromEntries(formData.entries())
	}
</script>

<style lang="scss" scoped>
	.chart_ss {
		@apply max-w-full md:max-h-[70vh] mx-auto;
	}

	.question {
		@apply flex flex-col gap-2;
	}

	.tip {
		@apply text-sm;
	}
</style>
