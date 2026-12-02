<template>
    <Line :data="chartData" :options="chartOptions" :height="height" />
</template>

<script>
import {
    CategoryScale,
    Chart as ChartJS,
    Legend,
    LineElement,
    LinearScale,
    PointElement,
    Tooltip,
} from "chart.js";
import { Line } from "vue-chartjs";
import { ratingToRank, rankToColor } from "@/ranks.js";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend
);

export default {
    components: { Line },
    props: {
        datapoints: Array,
        height: Number,
    },
    computed: {
        points() {
            return [...(this.datapoints ?? [])].reverse();
        },
        chartData() {
            return {
                labels: this.points.map((dp) => dp.matchesPlayed),
                datasets: [
                    {
                        label: "Rating",
                        data: this.points.map((dp) =>
                            Number(dp.rating.toFixed(0))
                        ),
                        fill: false,
                        borderColor: "#aaaaaa",
                        borderWidth: 1,
                        pointHitRadius: 50,
                        pointBackgroundColor: (ctx) =>
                            rankToColor(
                                ratingToRank(ctx.dataset.data[ctx.dataIndex])
                            ),
                        pointBorderColor: (ctx) =>
                            rankToColor(
                                ratingToRank(ctx.dataset.data[ctx.dataIndex])
                            ),
                    },
                ],
            };
        },
        chartOptions() {
            return {
                responsive: true,
                plugins: {
                    legend: { display: false },
                },
                scales: {
                    x: {
                        ticks: { font: { family: "Lexend Deca" } },
                        grid: { display: false },
                    },
                    y: {
                        ticks: {
                            stepSize: 100,
                            font: { family: "Lexend Deca" },
                        },
                        grid: { color: "#333333" },
                    },
                },
            };
        },
    },
};
</script>
