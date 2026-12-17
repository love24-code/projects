
import { useState } from "react";

import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip
} from "recharts";

import { Info } from "lucide-react";

const modelLabels = {
    random_forest: "Random Forest",
    xgboost: "XGBoost"
};

// Convert feature identifiers into readable labels
function formatFeatureName(feature) {
    return String(feature)
        .replace(/_/g, " ")
        .replace(/\b\w/g, (character) =>
            character.toUpperCase()
        );
}

function FeatureImportanceChart({
    featureImportance = [],
    selectedModel = "random_forest",
    accentColor = "#E10600"
}) {
    const [featureCount, setFeatureCount] = useState(10);

    // Validate and sort features by importance
    const sortedFeatures = featureImportance
        .filter(
            (record) =>
                record.importance != null &&
                Number.isFinite(Number(record.importance))
        )
        .sort(
            (a, b) =>
                Number(b.importance) -
                Number(a.importance)
        );

    // Select the requested number of features
    const chartData = sortedFeatures
        .slice(0, featureCount)
        .map((record, index) => ({
            rank: index + 1,
            feature: formatFeatureName(record.feature),
            originalFeature: record.feature,
            importance: Number(record.importance)
        }));

    // Adjust chart height according to feature count
    const chartHeight = Math.max(
        350,
        chartData.length * 34 + 60
    );

    if (chartData.length === 0) {
        return (
            <section className="chart-empty">
                <Info size={28} />

                <h3>No feature importance data available</h3>
            </section>
        );
    }

    return (
        <section className="chart-card">

            {/* Chart heading */}
            <div className="chart-header">

                <div>
                    <h2>Feature Importance</h2>

                    <p>
                        {modelLabels[selectedModel] ||
                            selectedModel}
                        {" · "}
                        {sortedFeatures.length} predictive features
                    </p>
                </div>

                {/* Feature count selector */}
                <div className="feature-count-control">

                    <label htmlFor="feature-count">
                        Display Features
                    </label>

                    <select
                        id="feature-count"
                        value={featureCount}
                        onChange={(event) =>
                            setFeatureCount(
                                Number(event.target.value)
                            )
                        }
                    >
                        <option value={5}>Top 5</option>
                        <option value={10}>Top 10</option>
                        <option value={15}>Top 15</option>
                        <option value={20}>Top 20</option>
                        <option value={sortedFeatures.length}>
                            All Features
                        </option>
                    </select>

                </div>

            </div>

            {/* Feature importance chart */}
            <div
                className="chart-container"
                style={{
                    width: "100%",
                    height: chartHeight
                }}
            >
                <ResponsiveContainer
                    width="100%"
                    height="100%"
                >
                    <BarChart
                        data={chartData}
                        layout="vertical"
                        margin={{
                            top: 15,
                            right: 30,
                            left: 10,
                            bottom: 15
                        }}
                    >

                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#30343e"
                            horizontal={false}
                        />

                        <XAxis
                            type="number"
                            stroke="#9ca3af"
                            axisLine={false}
                            tickLine={false}
                            tickFormatter={(value) =>
                                Number(value).toFixed(2)
                            }
                        />

                        <YAxis
                            type="category"
                            dataKey="feature"
                            width={180}
                            interval={0}
                            stroke="#9ca3af"
                            tick={{ fontSize: 12 }}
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
                            formatter={(value) => [
                                Number(value).toFixed(6),
                                "Feature Importance"
                            ]}
                        />

                        <Bar
                            dataKey="importance"
                            name="Feature Importance"
                            fill={accentColor}
                            radius={[0, 4, 4, 0]}
                            maxBarSize={24}
                        />

                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Display information */}
            <div className="feature-summary">
                <p>
                    Showing {chartData.length} of
                    {" "}
                    {sortedFeatures.length} features
                </p>
            </div>

            {/* Interpretation note */}
            <div className="chart-note">
                <Info size={16} />

                <p>
                    Feature importance represents the relative
                    importance assigned to each feature by the
                    selected model. It does not establish causation
                    or indicate whether a feature increases or
                    decreases championship likelihood.
                    Importance measures may differ between models.
                </p>
            </div>

        </section>
    );
}

export default FeatureImportanceChart;
