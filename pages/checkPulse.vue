<template>
	<div class="container mx-auto flex flex-col gap-12">
		<p class="text-center text-3xl">Pulse Check</p>

		<form
			id="pulseCheckForm"
			class="flex flex-col gap-12 px-5 md:pd-10">
			<p class="text-xl py-2 underline">Are you following your macro plan?</p>

			<div>
				<p>Am I growing a stable coin supply or have you cashed out since to last time you answered?</p>
				<div class="form-control w-52">
					<label class="label cursor-pointer">
						<span class="label-text">No</span>
						<input
							name="isGrowingStables"
							type="checkbox"
							class="toggle toggle-primary"
							v-model="initialIsGrowingStables" />
						<span class="label-text">Yes</span>
					</label>
				</div>
			</div>

			<div>
				<p>Have you stuck to your macro plan?</p>
				<div class="form-control w-52">
					<label class="label cursor-pointer">
						<span class="label-text">No</span>
						<input
							name="stickingToPlan"
							type="checkbox"
							class="toggle toggle-primary"
							v-model="initalStickingToPlan" />
						<span class="label-text">Yes</span>
					</label>
				</div>
			</div>

			<div>
				<p>How much risk are you taking? Related to past experience.</p>
				<input
					name="risk"
					type="range"
					min="1"
					max="10"
					v-model="initalRisk"
					class="range range-primary" />
				<div class="flex w-full justify-between px-2 text-xs">
					<span>1</span>
					<span>2</span>
					<span>3</span>
					<span>4</span>
					<span>5</span>
					<span>6</span>
					<span>7</span>
					<span>8</span>
					<span>9</span>
					<span>10</span>
				</div>
			</div>

			<div>
				<p>How many other tokens do you have? 0, 5, 10, 15, 20+</p>
				<input
					name="numTokensHeld"
					type="range"
					min="1"
					max="6"
					v-model="initalNumTokensHeld"
					class="range range-primary" />
				<div class="flex w-full justify-between px-2 text-xs">
					<span>0</span>
					<span><5</span>
					<span>5-10</span>
					<span>11-15</span>
					<span>16-20</span>
					<span>20+</span>
				</div>
			</div>

			<div class="divider"></div>
			<p class="text-xl py-2 underline">Daily Conditions:</p>

			<div>
				<p>Are you feeling euphoric?</p>
				<input
					name="euphoria"
					type="range"
					min="1"
					max="10"
					v-model="initalEuphoria"
					class="range range-primary" />
				<div class="flex w-full justify-between px-2 text-xs">
					<span>1</span>
					<span>2</span>
					<span>3</span>
					<span>4</span>
					<span>5</span>
					<span>6</span>
					<span>7</span>
					<span>8</span>
					<span>9</span>
					<span>10</span>
				</div>
			</div>

			<div>
				<p>Where is the market heading?</p>
				<input
					name="marketDirection"
					type="range"
					min="1"
					max="10"
					v-model="initalMarketDirection"
					class="range range-primary" />
				<div class="flex w-full justify-between px-2 text-xs">
					<span>Lower</span>
					<span>2</span>
					<span>3</span>
					<span>4</span>
					<span>Neutral</span>
					<span>6</span>
					<span>7</span>
					<span>8</span>
					<span>9</span>
					<span>Higher</span>
				</div>
			</div>

			<div>
				<p>How would you rate market sentiment?</p>
				<input
					name="marketSentiment"
					type="range"
					min="1"
					max="10"
					v-model="initialMarketSentiment"
					class="range range-primary" />
				<div class="flex w-full justify-between px-2 text-xs">
					<span>Bearish</span>
					<span>2</span>
					<span>3</span>
					<span>4</span>
					<span>Neutral</span>
					<span>6</span>
					<span>7</span>
					<span>8</span>
					<span>9</span>
					<span>Bullish</span>
				</div>
			</div>

			<div>
				<p>How is your sleep?</p>
				<input
					name="sleep"
					type="range"
					min="1"
					max="10"
					v-model="initalSleep"
					class="range range-primary" />
				<div class="flex w-full justify-between px-2 text-xs">
					<span>1</span>
					<span>2</span>
					<span>3</span>
					<span>4</span>
					<span>5</span>
					<span>6</span>
					<span>7</span>
					<span>8</span>
					<span>9</span>
					<span>10</span>
				</div>
			</div>

			<div>
				<p>How many pros are mentioning to risk off?</p>
				<input
					name="areTradersRiskOff"
					type="range"
					min="0"
					max="10"
					v-model="initialAreTradersRiskOff"
					class="range range-primary" />
				<div class="flex w-full justify-between px-2 text-xs">
					<span>0</span>
					<span>1</span>
					<span>2</span>
					<span>3</span>
					<span>4</span>
					<span>5</span>
					<span>6</span>
					<span>7</span>
					<span>8</span>
					<span>9</span>
					<span>10</span>
				</div>
			</div>

			<div>
				<p>How many of the following top signals are present? <strong>Don't Ignore them for too long!</strong></p>
				<ul class="pl-10 list-disc">
					<li>Normies/Retail Buying</li>
					<li>Dino Szn</li>
					<li>Are you Increasing Leverage</li>
					<li>EZ Money Szn</li>
					<li>PnL Screenshots (even thinking about)</li>
					<li>Starting to think about how rich you will be</li>
					<li>Ignoring Macro Goals</li>
				</ul>
				<input
					name="topSignals"
					type="range"
					min="0"
					max="5"
					v-model="topSignals"
					class="range range-primary" />
				<div class="flex w-full justify-between px-2 text-xs">
					<span>0</span>
					<span>1</span>
					<span>2</span>
					<span>3</span>
					<span>4</span>
					<span>5</span>
				</div>
			</div>

			<button
				class="btn btn-primary mt-5 w-32 mx-auto"
				@click="submitPulseCheck">
				Submit
			</button>
		</form>
	</div>
</template>

<script setup>
	const { $firebase } = useNuxtApp()

	const pulseCheckStore = usePulseStore()
	const lastPulseCheck = pulseCheckStore.getLastPulseCheck()
	const initalEuphoria = ref(lastPulseCheck.euphoria ?? 5)
	const initalMarketDirection = ref(lastPulseCheck.marketDirection ?? 5)
	const initalNumTokensHeld = ref(lastPulseCheck.numTokensHeld ?? 1)
	const initalRisk = ref(lastPulseCheck.risk ?? 5)
	const initalSleep = ref(lastPulseCheck.sleep ?? 5)
	const initalStickingToPlan = ref(lastPulseCheck.stickingToPlan ?? false)
	const initialMarketSentiment = ref(lastPulseCheck.marketSentiment ?? 5)
	const initialIsGrowingStables = ref(lastPulseCheck.isGrowingStables ?? false)
	const initialAreTradersRiskOff = ref(lastPulseCheck.areTradersRiskOff ?? 1)
	const topSignals = ref(lastPulseCheck.topSignals ?? 0)

	const submitPulseCheck = (e) => {
		e.preventDefault()

		let form = document.getElementById("pulseCheckForm")
		const jsonResult = convertFormToJSON(form)
		$firebase.$storePulseCheck(jsonResult)
	}

	const convertFormToJSON = (form) => {
		const formData = new FormData(form)
		return Object.fromEntries(formData.entries())
	}
</script>

<style scoped></style>
