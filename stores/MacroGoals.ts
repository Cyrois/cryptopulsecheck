export const useMacroGoals = defineStore(
	"macroGoals",
	() => {
		const goals = ref("")

		const setGoals = (value: string) => {
			goals.value = value
		}

		const $reset = () => {
			goals.value = ""
		}

		return {
			goals,
			setGoals,
			$reset,
		}
	},
	{
		persist: true,
	},
)
