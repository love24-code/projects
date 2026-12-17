
import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend
} from "recharts";

import { Info } from "lucide-react";

const modelConfig = [
    {
        id: "random_forest",
        label: "Random Forest",
        color: "#E10600"
    },
    {
        id: "xgboost",
        label: "XGBoost",
        color: "#3b82f6"
    },
    {
        id: "championship_leader_baseline",
        label: "Leader Baseline",
        color: "#9ca3af"
    }
];

function CheckpointAccuracyChart({
    checkpointAccuracy = []
}) {
    // Extract and sort available checkpoints
    const checkpoints = [
        ...new Set(
            checkpointAccuracy.map(
                (record) => record.checkpoint
            )
        )
    ].sort(
        (a, b) => parseFloat(a) - parseFloat(b)
    );

    // Transform evaluation records into chart data
    const chartData = checkpoints.map((checkpoint) => {

        const row = { checkpoint };

        modelConfig.forEach((model) => {

            const record = checkpointAccuracy.find(
                (item) =>
                    item.checkpoint === checkpoint &&
                    item.model === model.id
            );

            row[model.id] =
                record?.accuracy != null &&
                Number.isFinite(Number(record.accuracy))
                    ? Number(
                        (Number(record.accuracy) * 100)
                            .toFixed(2)
                    )
                    : null;
        });

        return row;
    });

    // Handle missing evaluation data
    if (chartData.length === 0) {
        return (
            <section className="chart-empty">
                <Info size={28} />

                <h3>No checkpoint accuracy data available</h3>
            </section>
        );
    }

    return (
        <section className="chart-card">

            {/* Chart heading */}
            <div className="chart-header">
                <h2>Accuracy by Season Checkpoint</h2>

                <p>
                    Compare championship prediction performance
                    as the season progresses.
                </p>
            </div>

            {/* Checkpoint accuracy chart */}
            <div
                className="chart-container"
                style={{
                    width: "100%",
                    height: 340
                }}
            >
                <ResponsiveContainer
                    width="100%"
                    height="100%"
                >
                    <LineChart
                        data={chartData}
                        margin={{
                            top: 20,
                            right: 25,
                            left: 0,
                            bottom: 15
                        }}
                    >

                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#30343e"
                            vertical={false}
                        />

                        <XAxis
                            dataKey="checkpoint"
                            stroke="#9ca3af"
                            tick={{ fontSize: 12 }}
                            axisLine={false}
                            tickLine={false}
                            padding={{
                                left: 20,
                                right: 20
                            }}
                        />

                        <YAxis
                            domain={[0, 100]}
                            ticks={[0, 25, 50, 75, 100]}
                            tickFormatter={(value) =>
                                `${value}%`
                            }
                            stroke="#9ca3af"
                            axisLine={false}
                            tickLine={false}
                        />

                        <Tooltip
                            contentStyle={{
                                backgroundColor: "#191d27",
                                border: "1px solid #30343e",
                                borderRadius: "8px",
                                color: "#ffffff"
                            }}
                            labelFormatter={(label) =>
                                `${label} of Season`
                            }
                            formatter={(value) =>
                                `${Number(value).toFixed(2)}%`
                            }
                        />

                        <Legend />

                        {modelConfig.map((model) => (
                            <Line
                                key={model.id}
                                type="linear"
                                dataKey={model.id}
                                name={model.label}
                                stroke={model.color}
                                strokeWidth={3}
                                strokeDasharray={
                                    model.id ===
                                    "championship_leader_baseline"
                                        ? "6 4"
                                        : undefined
                                }
                                dot={{
                                    r: 5,
                                    fill: model.color,
                                    strokeWidth: 0
                                }}
                                activeDot={{ r: 7 }}
                                connectNulls={false}
                            />
                        ))}

                    </LineChart>
                </ResponsiveContainer>
            </div>

            {/* Chart explanation */}
            <div className="chart-note">
                <Info size={16} />

                <p>
                    Each checkpoint measures how often the
                    highest-ranked competitor became the
                    eventual champion across held-out test
                    seasons. The dashed line represents the
                    championship leader baseline.
                </p>
            </div>

        </section>
    );
}

export default CheckpointAccuracyChart;
