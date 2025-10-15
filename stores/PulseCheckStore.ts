// EventStore.ts

import { defineStore } from "pinia"
import PulseCheck from "#build/components/pulseCheck.vue"

// Define interfaces for the data structure
interface Pulse {
	createdAt: string
	euphoria: number
	holdingMajors: boolean
	id: string
	marketDirection: number
	numTokensHeld: number
	risk: number
	sleep: number
	stickingToPlan: boolean
	user: string
	marketSentiment: number
	isGrowingStables: boolean
	areTradersRiskOff: number
	topSignals: number
}

interface PulseState {
	checks: Pulse[]
	loading: boolean
}

function convertJsonToPulse(json: any): Pulse {
	return {
		createdAt: json.createdAt,
		euphoria: Number.parseInt(json.euphoria),
		holdingMajors: json.holdingMajors === "on",
		id: json.id,
		marketDirection: Number.parseInt(json.marketDirection),
		numTokensHeld: Number.parseInt(json.numTokensHeld),
		risk: Number.parseInt(json.risk),
		sleep: Number.parseInt(json.sleep),
		stickingToPlan: json.stickingToPlan === "on",
		user: json.user,
		marketSentiment: json.marketSentiment,
		isGrowingStables: json.isGrowingStables === "on",
		areTradersRiskOff: Number.parseInt(json.areTradersRiskOff),
		topSignals: Number.parseInt(json.topSignals),
	}
}

const sortByCreatedAt = (data: PulseCheck[]): PulseCheck[] => {
	return data.sort((a, b) => {
		const dateA = new Date(a.createdAt)
		const dateB = new Date(b.createdAt)
		return dateA.getTime() - dateB.getTime()
	})
}

// Define the Pinia store
// @ts-ignore
export const usePulseStore = defineStore("pulseStore", {
	state: (): PulseState => ({
		checks: [],
		loading: false,
	}),

	getters: {
		getTodaysPulseCheck: (state: PulseState) => () => {
			const { $utilities } = useNuxtApp()
			// @ts-ignore
			const date = $utilities.$getCurrentDate()
			// console.log(date)
			// console.log(state.checks.find((check: any) => check.createdAt === date))
			return state.checks.find((check: any) => check.createdAt === date)
		},
		getLastPulseCheck: (state: PulseState) => () => {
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
		getAllPulseChecks: (state: PulseState) => () => {
			return sortByCreatedAt(state.checks)
		},
	},

	actions: {
		setLoading(loading: boolean) {
			this.loading = loading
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
