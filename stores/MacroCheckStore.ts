import { defineStore } from "pinia"

// Define interfaces for the data structure
interface MacroPulse {
	activeAddresses: string
	addressesMoreThan10: string
	addressesMoreThan100: string
	addressesMoreThan1000: string
	altcoinSeason: string
	btcDominance: string
	createdAt: string
	fearAndGreed: string
	googleTrends: string
	longTermSupply: string
	mvrvScore: string
	rhodlRatio: string
	shortTermSupply: string
	user: string
	nuplScore: string
	usdtDominance: string
	lumberGoldRatio: string
	coinbaseRank: string
	weeklyBTCStructure: string
	weeklyDXYStructure: string
	yieldCurve: string
	piCycleTop: string
	tradfiIndices: string
	cryptoTotal: string
}

interface MacroPulseState {
	checks: MacroPulse[]
	macroLoading: boolean
}

function convertJsonToPulse(json: any): MacroPulse {
	return {
		activeAddresses: json.activeAddresses,
		addressesMoreThan10: json.addressesMoreThan10,
		addressesMoreThan100: json.addressesMoreThan100,
		addressesMoreThan1000: json.addressesMoreThan1000,
		altcoinSeason: json.altcoinSeason,
		btcDominance: json.btcDominance,
		createdAt: json.createdAt,
		fearAndGreed: json.fearAndGreed,
		googleTrends: json.googleTrends,
		longTermSupply: json.longTermSupply,
		mvrvScore: json.mvrvScore,
		rhodlRatio: json.rhodlRatio,
		shortTermSupply: json.shortTermSupply,
		user: json.user,
		nuplScore: json.nuplScore,
		usdtDominance: json.usdtDominance,
		lumberGoldRatio: json.lumberGoldRatio,
		coinbaseRank: json.coinbaseRank,
		weeklyBTCStructure: json.weeklyBTCStructure,
		weeklyDXYStructure: json.weeklyDXYStructure,
		yieldCurve: json.yieldCurve,
		piCycleTop: json.piCycleTop,
		tradfiIndices: json.tradfiIndices,
		cryptoTotal: json.cryptoTotal,
	}
}

const sortByCreatedAt = (data: MacroPulse[]): MacroPulse[] => {
	return data.sort((a, b) => {
		const dateA = new Date(a.createdAt)
		const dateB = new Date(b.createdAt)
		return dateA.getTime() - dateB.getTime()
	})
}

// Define the Pinia store
// @ts-ignore
export const useMacroStore = defineStore("macroStore", {
	state: (): MacroPulseState => ({
		checks: [],
		macroLoading: false,
	}),

	getters: {
		getTodaysPulseCheck: (state: MacroPulseState) => () => {
			const { $utilities } = useNuxtApp()
			// @ts-ignore
			const date = $utilities.$getCurrentDate()
			// console.log(date)
			// console.log(state.checks.find((check: any) => check.createdAt === date))
			return state.checks.find((check: any) => check.createdAt === date)
		},
		getLastPulseCheck: (state: MacroPulseState) => () => {
			if (!state.checks.length) {
				return
			}

			return state.checks.reduce((newest, current) => {
				if (!newest) return current

				const newestDate = new Date(newest.createdAt)
				const currentDate = new Date(current.createdAt)

				return currentDate > newestDate ? current : newest
			})
		},
		getAllPulseChecks: (state: MacroPulseState) => () => {
			return sortByCreatedAt(state.checks)
		},
	},

	actions: {
		setLoading(loading: boolean) {
			this.macroLoading = loading
		},
		storeChecksFromJson(checks: any) {
			checks.forEach((check: any) => {
				this.checks.push(convertJsonToPulse(check))
			})
		},
		clear() {
			this.checks = []
		},
	},

	persist: true,
})
