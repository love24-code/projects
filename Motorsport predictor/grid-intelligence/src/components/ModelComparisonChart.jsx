
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend
} from "recharts";

import { Info } from "lucide-react";

const modelLabels = {
    random_forest: "Random Forest",
    xgboost: "XGBoost",
    championship_leader_baseline: "Leader Baseline"
};

function toPercentage(value) {
    if (value == null || !Number.isFinite(Number(value))) {
        return null;
    }

    return Number((Number(value) * 100).toFixed(2));
}

function ModelComparisonChart({
    modelComparison = [],
    split = "test"
}) {
    // Select the appropriate evaluation dataset
    const chartData = modelComparison
        .filter((record) => record.split === split)
        .map((record) => ({
            model: modelLabels[record.model] || record.model,
            top1: toPercentage(record.top1_accuracy),
            top3: toPercentage(record.top3_accuracy),
            f1: toPercentage(record.champion_f1)
        }));

    if (chartData.length === 0) {
        return (
            <section className="chart-empty">
                <Info size={28} />

                <h3>No model comparison data available</h3>
            </section>
        );
    }

    return (
        <section className="chart-card">

            {/* Chart heading */}
            <div className="chart-header">
                <h2>Model Performance Comparison</h2>

                <p>
                    {split === "test"
                        ? "Held-out test dataset performance"
                        : "Training and validation dataset performance"}
                </p>
            </div>

            {/* Performance chart */}
            <div
                className="chart-container"
                style={{ width: "100%", height: 340 }}
            >
                <ResponsiveContainer width="100%" height="100%">

                    <BarChart
                        data={chartData}
                        margin={{
                            top: 20,
                            right: 20,
                            left: 0,
                            bottom: 10
                        }}
                        barCategoryGap="20%"
                    >

                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#30343e"
                            vertical={false}
                        />

                        <XAxis
                            dataKey="model"
                            stroke="#9ca3af"
                            tick={{ fontSize: 12 }}
                            axisLine={false}
                            tickLine={false}
                        />

                        <YAxis
                            domain={[0, 100]}
                            ticks={[0, 25, 50, 75, 100]}
                            tickFormatter={(value) => `${value}%`}
                            stroke="#9ca3af"
                            axisLine={false}
                            tickLine={false}
                        />

                        <Tooltip
                            cursor={{
                                fill: "rgba(255, 255, 255, 0.04)"
                            }}
                            contentStyle={{
                                backgroundColor: "#191d27",
                                border: "1px solid #30343e",
                                borderRadius: "8px",
                                color: "#ffffff"
                            }}
                            formatter={(value) =>
                                `${Number(value).toFixed(2)}%`
                            }
                        />

                        <Legend />

                        <Bar
                            dataKey="top1"
                            name="Top-1 Accuracy"
                            fill="#E10600"
                            radius={[4, 4, 0, 0]}
                            maxBarSize={45}
                        />

                        <Bar
                            dataKey="top3"
                            name="Top-3 Accuracy"
                            fill="#3b82f6"
                            radius={[4, 4, 0, 0]}
                            maxBarSize={45}
                        />

                        <Bar
                            dataKey="f1"
                            name="Champion F1-Score"
                            fill="#22c55e"
                            radius={[4, 4, 0, 0]}
                            maxBarSize={45}
                        />

                    </BarChart>

                </ResponsiveContainer>
            </div>

            {/* Metric explanation */}
            <div className="chart-note">
                <Info size={16} />

                <p>
                    The championship leader baseline uses
                    championship standings rather than a trained
                    machine learning model. Metrics not calculated
                    for the baseline are omitted.
                </p>
            </div>

        </section>
    );
}

export default ModelComparisonChart;
