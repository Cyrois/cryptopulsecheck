<template>
	<ClientOnly>
		<div class="w-full h-full indicator">
			<span
				v-if="showWarning"
				class="indicator-item badge badge-secondary"></span>
			<!--			<p>{{ lastCheck }}</p>-->
			<Line
				class="bg-white"
				:data="chartData"
				:options="chartOptions" />
		</div>
	</ClientOnly>
</template>

<script setup>
	import { Line } from "vue-chartjs"
	import {
		Chart as ChartJS,
		CategoryScale,
		LinearScale,
		PointElement,
		LineElement,
		Title,
		Tooltip,
		Legend,
	} from "chart.js"

	const { range, labels, chartData } = defineProps({
		chartData: Object,
		range: {
			type: String,
			default: 11,
		},
		labels: {
			type: Boolean,
			default: true,
		},
		showWarning: {
			type: Boolean,
			default: false,
		},
	})

	onMounted(() => {
		ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)
	})

	const chartOptions = {
		responsive: true,
		maintainAspectRatio: false,
		tension: 0.3,
		scales: {
			x: {
				display: false, // hides the entire x-axis
				// or
				ticks: {
					display: false, // hides just the labels, keeps the gridlines
				},
			},
			y: {
				display: labels, // hides the entire x-axis
				min: -1,
				max: range,
				ticks: {
					display: true,
					callback: function (value, index, values) {
						switch (value) {
							case 6:
								return "20+"
							case 5:
								return "16-20"
							case 4:
								return "11-15"
							case 3:
								return "5-10"
							case 2:
								return "<3"
							case 1:
								return "0"
							case -1:
								return ""
							default:
								return value
						}
					},
				},
			},
		},
		elements: {
			point: {
				radius: 0, // This disables the points
			},
		},
	}
</script>
