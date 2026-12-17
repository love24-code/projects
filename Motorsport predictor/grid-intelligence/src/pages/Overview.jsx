
import {
    Target,
    Trophy,
    Layers,
    CalendarDays,
    Users,
    SlidersHorizontal,
    Database,
    BrainCircuit
} from "lucide-react";

import StatCard from "../components/StatCard";
import MotorsportSelector from "../components/MotorsportSelector";
import ModelComparisonChart from "../components/ModelComparisonChart";
import CheckpointAccuracyChart from "../components/CheckpointAccuracyChart";

import { getMotorsport } from "../config/motorsports";

const modelLabels = {
    random_forest: "Random Forest",
    xgboost: "XGBoost"
};

// Convert decimal accuracy into a percentage
function formatPercentage(value) {
    if (value == null || !Number.isFinite(Number(value))) {
        return "N/A";
    }

    return `${(Number(value) * 100).toFixed(1)}%`;
}

function Overview({
    data,
    activeSeries,
    setActiveSeries,
    selectedModel = "random_forest"
}) {
    const series = getMotorsport(activeSeries);

    const accentColor = series?.color || "#E10600";

    const {
        metadata,
        predictions = [],
        modelComparison = [],
        checkpointAccuracy = [],
        featureImportance = [],
        modelTuning = []
    } = data;

    // Retrieve the selected model's test results
    const testMetrics = modelComparison.find(
        (record) =>
            record.model === selectedModel &&
            record.split === "test"
    );

    // Retrieve the championship leader baseline
    const baselineMetrics = modelComparison.find(
        (record) =>
            record.model === "championship_leader_baseline" &&
            record.split === "test"
    );

    const modelName =
        modelLabels[selectedModel] || selectedModel;

    // Calculate historical dataset coverage
    const historicalSeasons =
        metadata.dataset_end_year -
        metadata.dataset_start_year + 1;

    const testSeasons =
        metadata.test_end_year -
        metadata.test_start_year + 1;

    return (
        <div className="overview-page">

            {/* Motorsport introduction */}
            <section className="overview-hero">

                <div className="overview-hero-content">

                    <span className="overview-eyebrow">
                        Motorsport Intelligence Platform
                    </span>

                    <h2>
                        {metadata.series_name}
                        {" "}
                        Championship Intelligence
                    </h2>

                    <p>
                        Explore historical championship predictions,
                        machine learning performance, and the
                        factors that influence model predictions.
                    </p>

                    <div className="overview-hero-tags">

                        <span>
                            <Database size={15} />
                            Historical Data
                        </span>

                        <span>
                            <BrainCircuit size={15} />
                            Machine Learning
                        </span>

                        <span>
                            <Target size={15} />
                            Championship Prediction
                        </span>

                    </div>

                </div>

                <MotorsportSelector
                    activeSeries={activeSeries}
                    setActiveSeries={setActiveSeries}
                />

            </section>

            {/* Key performance indicators */}
            <section className="overview-statistics">

                <div className="section-heading">
                    <h2>Performance Overview</h2>

                    <p>
                        {modelName} · Held-out test evaluation
                    </p>
                </div>

                <div className="stats-grid">

                    <StatCard
                        title="Top-1 Accuracy"
                        value={formatPercentage(
                            testMetrics?.top1_accuracy
                        )}
                        icon={Target}
                        description="Correct championship predictions"
                        accentColor={accentColor}
                    />

                    <StatCard
                        title="Top-3 Accuracy"
                        value={formatPercentage(
                            testMetrics?.top3_accuracy
                        )}
                        icon={Trophy}
                        description="Champion ranked within the top three"
                        accentColor={accentColor}
                    />

                    <StatCard
                        title="Champion F1-Score"
                        value={formatPercentage(
                            testMetrics?.champion_f1
                        )}
                        icon={BrainCircuit}
                        description="Champion-class precision and recall"
                        accentColor={accentColor}
                    />

                    <StatCard
                        title="Predictive Features"
                        value={featureImportance.length}
                        icon={Layers}
                        description="Engineered model features"
                        accentColor={accentColor}
                    />

                    <StatCard
                        title="Historical Season Range"
                        value={historicalSeasons}
                        icon={CalendarDays}
                        description={
                            `${metadata.dataset_start_year} – ` +
                            `${metadata.dataset_end_year}`
                        }
                        accentColor={accentColor}
                    />

                    <StatCard
                        title="Prediction Records"
                        value={predictions.length.toLocaleString()}
                        icon={Users}
                        description={`${modelName} test predictions`}
                        accentColor={accentColor}
                    />

                    <StatCard
                        title="Tuning Experiments"
                        value={modelTuning.length}
                        icon={SlidersHorizontal}
                        description="Hyperparameter combinations evaluated"
                        accentColor={accentColor}
                    />

                    <StatCard
                        title="Baseline Top-1 Accuracy"
                        value={formatPercentage(
                            baselineMetrics?.top1_accuracy
                        )}
                        icon={Trophy}
                        description="Championship leader benchmark"
                        accentColor={accentColor}
                    />

                </div>

            </section>

            {/* Machine learning visualizations */}
            <section className="overview-charts">

                <ModelComparisonChart
                    modelComparison={modelComparison}
                    split="test"
                />

                <CheckpointAccuracyChart
                    checkpointAccuracy={checkpointAccuracy}
                />

            </section>

            {/* Dataset information */}
            <section className="dataset-card">

                <div className="section-heading">
                    <h2>Dataset Overview</h2>

                    <p>
                        Historical data and model evaluation coverage
                    </p>
                </div>

                <div className="dataset-grid">

                    <div className="dataset-item">
                        <span>Motorsport</span>
                        <strong>{metadata.series_name}</strong>
                    </div>

                    <div className="dataset-item">
                        <span>Historical Dataset</span>

                        <strong>
                            {metadata.dataset_start_year}
                            {" – "}
                            {metadata.dataset_end_year}
                        </strong>
                    </div>

                    <div className="dataset-item">
                        <span>Test Dataset</span>

                        <strong>
                            {metadata.test_start_year}
                            {" – "}
                            {metadata.test_end_year}
                        </strong>
                    </div>

                    <div className="dataset-item">
                        <span>Test Seasons</span>
                        <strong>{testSeasons}</strong>
                    </div>

                    <div className="dataset-item">
                        <span>Available Models</span>

                        <strong>
                            {metadata.models.length}
                        </strong>
                    </div>

                    <div className="dataset-item">
                        <span>Season Checkpoints</span>

                        <strong>
                            {metadata.checkpoints
                                .map((checkpoint) =>
                                    `${checkpoint}%`
                                )
                                .join(", ")}
                        </strong>
                    </div>

                    <div className="dataset-item">
                        <span>Prediction Type</span>
                        <strong>Championship</strong>
                    </div>

                    <div className="dataset-item">
                        <span>Data Mode</span>
                        <strong>Historical</strong>
                    </div>

                </div>

            </section>

        </div>
    );
}

export default Overview;
