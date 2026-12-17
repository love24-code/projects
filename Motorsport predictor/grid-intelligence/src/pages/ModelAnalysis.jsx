
import { useState } from "react";

import {
    Target,
    Trophy,
    BrainCircuit,
    Activity,
    ChartNoAxesCombined,
    SlidersHorizontal,
    Info
} from "lucide-react";

import StatCard from "../components/StatCard";
import ModelComparisonChart from "../components/ModelComparisonChart";
import CheckpointAccuracyChart from "../components/CheckpointAccuracyChart";

import { getMotorsport } from "../config/motorsports";

const modelLabels = {
    random_forest: "Random Forest",
    xgboost: "XGBoost",
    championship_leader_baseline: "Leader Baseline"
};

function formatPercentage(value) {
    if (value == null || !Number.isFinite(Number(value))) {
        return "N/A";
    }

    return `${(Number(value) * 100).toFixed(2)}%`;
}

function formatDecimal(value) {
    if (value == null || !Number.isFinite(Number(value))) {
        return "N/A";
    }

    return Number(value).toFixed(4);
}

function formatParameterName(parameter) {
    return parameter
        .replace(/_/g, " ")
        .replace(/\b\w/g, (character) =>
            character.toUpperCase()
        );
}

function ModelAnalysis({
    data,
    activeSeries,
    selectedModel,
    setSelectedModel
}) {
    const [selectedSplit, setSelectedSplit] =
        useState("test");

    const series = getMotorsport(activeSeries);

    const accentColor = series?.color || "#E10600";

    const {
        metadata,
        modelComparison = [],
        checkpointAccuracy = [],
        modelTuning = []
    } = data;

    const modelName =
        modelLabels[selectedModel] || selectedModel;

    // Retrieve evaluation records for the selected split
    const comparisonRecords = modelComparison.filter(
        (record) => record.split === selectedSplit
    );

    // Retrieve the selected model's evaluation metrics
    const selectedMetrics = comparisonRecords.find(
        (record) => record.model === selectedModel
    );

    // Retrieve the championship leader baseline
    const baselineMetrics = comparisonRecords.find(
        (record) =>
            record.model === "championship_leader_baseline"
    );

    // Calculate improvement over the baseline
    const modelAccuracy = selectedMetrics?.top1_accuracy;
    const baselineAccuracy = baselineMetrics?.top1_accuracy;

    const baselineDifference =
        modelAccuracy != null &&
        baselineAccuracy != null &&
        Number.isFinite(Number(modelAccuracy)) &&
        Number.isFinite(Number(baselineAccuracy))
            ? (
                Number(modelAccuracy) -
                Number(baselineAccuracy)
            ) * 100
            : null;

    // Rank tuning experiments by validation accuracy
    const sortedTuning = modelTuning
        .filter(
            (record) =>
                record.validation_top1_accuracy != null &&
                Number.isFinite(
                    Number(record.validation_top1_accuracy)
                )
        )
        .sort(
            (a, b) =>
                Number(b.validation_top1_accuracy) -
                Number(a.validation_top1_accuracy)
        );

    // Dynamically identify hyperparameter columns
    const excludedColumns = [
        "series_id",
        "series_name",
        "model",
        "validation_top1_accuracy"
    ];

    const parameterColumns = [
        ...new Set(
            sortedTuning.flatMap(
                (record) => Object.keys(record)
            )
        )
    ].filter(
        (column) => !excludedColumns.includes(column)
    );

    return (
        <div className="model-analysis-page">

            {/* Page introduction */}
            <section className="page-introduction">

                <h2>Machine Learning Model Analysis</h2>

                <p>
                    Evaluate model performance, compare
                    championship prediction accuracy, and
                    investigate hyperparameter tuning results.
                </p>

            </section>

            {/* Analysis controls */}
            <section className="analysis-controls">

                <div className="filter-group">

                    <label htmlFor="analysis-model">
                        Machine Learning Model
                    </label>

                    <select
                        id="analysis-model"
                        value={selectedModel}
                        onChange={(event) =>
                            setSelectedModel(event.target.value)
                        }
                    >
                        {metadata.models.map((model) => (
                            <option
                                key={model}
                                value={model}
                            >
                                {modelLabels[model] || model}
                            </option>
                        ))}
                    </select>

                </div>

                <div className="filter-group">

                    <label htmlFor="evaluation-split">
                        Evaluation Dataset
                    </label>

                    <select
                        id="evaluation-split"
                        value={selectedSplit}
                        onChange={(event) =>
                            setSelectedSplit(event.target.value)
                        }
                    >
                        <option value="test">
                            Held-out Test
                        </option>

                        <option value="trainval">
                            Training and Validation
                        </option>
                    </select>

                </div>

            </section>

            {/* Evaluation metrics */}
            <section className="analysis-statistics">

                <div className="section-heading">

                    <h2>Evaluation Metrics</h2>

                    <p>
                        {modelName}
                        {" · "}
                        {selectedSplit === "test"
                            ? "Held-out Test Dataset"
                            : "Training and Validation Dataset"}
                    </p>

                </div>

                <div className="stats-grid">

                    <StatCard
                        title="Top-1 Accuracy"
                        value={formatPercentage(
                            selectedMetrics?.top1_accuracy
                        )}
                        icon={Target}
                        description="Higher is better"
                        accentColor={accentColor}
                    />

                    <StatCard
                        title="Top-3 Accuracy"
                        value={formatPercentage(
                            selectedMetrics?.top3_accuracy
                        )}
                        icon={Trophy}
                        description="Higher is better"
                        accentColor={accentColor}
                    />

                    <StatCard
                        title="Champion F1-Score"
                        value={formatPercentage(
                            selectedMetrics?.champion_f1
                        )}
                        icon={BrainCircuit}
                        description="Higher is better"
                        accentColor={accentColor}
                    />

                    <StatCard
                        title="Log Loss"
                        value={formatDecimal(
                            selectedMetrics?.log_loss
                        )}
                        icon={Activity}
                        description="Lower is better"
                        accentColor={accentColor}
                    />

                    <StatCard
                        title="Brier Score"
                        value={formatDecimal(
                            selectedMetrics?.brier_score
                        )}
                        icon={ChartNoAxesCombined}
                        description="Lower is better"
                        accentColor={accentColor}
                    />

                    <StatCard
                        title="Difference from Baseline"
                        value={
                            baselineDifference == null
                                ? "N/A"
                                : `${baselineDifference > 0
                                    ? "+"
                                    : ""}${baselineDifference.toFixed(2)} pp`
                        }
                        icon={Target}
                        description="Top-1 accuracy difference"
                        accentColor={
                            baselineDifference == null ||
                            baselineDifference === 0
                                ? "#9ca3af"
                                : baselineDifference > 0
                                    ? "#22c55e"
                                    : "#ef4444"
                        }
                    />

                </div>

            </section>

            {/* Model performance chart */}
            <ModelComparisonChart
                modelComparison={modelComparison}
                split={selectedSplit}
            />

            {/* Detailed model comparison table */}
            <section className="analysis-table-card">

                <div className="section-heading">

                    <h2>Detailed Model Comparison</h2>

                    <p>
                        Evaluation results for all available models
                        and the championship leader baseline.
                    </p>

                </div>

                <div className="table-container">

                    <table className="analysis-table">

                        <thead>
                            <tr>
                                <th>Model</th>
                                <th>Top-1 Accuracy</th>
                                <th>Top-3 Accuracy</th>
                                <th>Champion F1</th>
                                <th>Log Loss</th>
                                <th>Brier Score</th>
                            </tr>
                        </thead>

                        <tbody>

                            {comparisonRecords.map((record) => (
                                <tr key={record.model}>

                                    <td>
                                        {modelLabels[record.model] ||
                                            record.model}
                                    </td>

                                    <td>
                                        {formatPercentage(
                                            record.top1_accuracy
                                        )}
                                    </td>

                                    <td>
                                        {formatPercentage(
                                            record.top3_accuracy
                                        )}
                                    </td>

                                    <td>
                                        {formatPercentage(
                                            record.champion_f1
                                        )}
                                    </td>

                                    <td>
                                        {formatDecimal(
                                            record.log_loss
                                        )}
                                    </td>

                                    <td>
                                        {formatDecimal(
                                            record.brier_score
                                        )}
                                    </td>

                                </tr>
                            ))}

                        </tbody>

                    </table>

                </div>

                {comparisonRecords.length === 0 && (
                    <p>No evaluation records available.</p>
                )}

            </section>

            {/* Checkpoint accuracy */}
            <CheckpointAccuracyChart
                checkpointAccuracy={checkpointAccuracy}
            />

            {/* Hyperparameter tuning */}
            <section className="analysis-table-card">

                <div className="section-heading">

                    <h2>
                        <SlidersHorizontal size={22} />
                        {" "}
                        Hyperparameter Tuning
                    </h2>

                    <p>
                        {modelName}
                        {" · "}
                        {sortedTuning.length} evaluated configurations
                    </p>

                </div>

                {sortedTuning.length > 0 ? (

                    <div className="table-container">

                        <table className="analysis-table tuning-table">

                            <thead>

                                <tr>

                                    <th>Rank</th>

                                    {parameterColumns.map((column) => (
                                        <th key={column}>
                                            {formatParameterName(column)}
                                        </th>
                                    ))}

                                    <th>Validation Top-1 Accuracy</th>

                                </tr>

                            </thead>

                            <tbody>

                                {sortedTuning.map((record, index) => (

                                    <tr
                                        key={index}
                                        className={
                                            index === 0
                                                ? "best-tuning-row"
                                                : ""
                                        }
                                    >

                                        <td>{index + 1}</td>

                                        {parameterColumns.map((column) => (
                                            <td key={column}>
                                                {record[column] == null
                                                    ? "N/A"
                                                    : String(record[column])}
                                            </td>
                                        ))}

                                        <td>
                                            {formatPercentage(
                                                record.validation_top1_accuracy
                                            )}
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                ) : (

                    <p>No hyperparameter tuning results available.</p>

                )}

                <div className="chart-note">

                    <Info size={16} />

                    <p>
                        Hyperparameter configurations are ranked
                        using validation Top-1 Accuracy. Held-out
                        test results are not used to select the
                        best configuration.
                    </p>

                </div>

            </section>

            {/* Evaluation methodology */}
            <section className="prediction-methodology-note">

                <Info size={20} />

                <div>

                    <h3>Understanding Model Evaluation</h3>

                    <p>
                        Accuracy and Champion F1-Score evaluate
                        championship prediction performance.
                        Log Loss and Brier Score evaluate the
                        quality of classifier probability estimates.
                    </p>

                    <p>
                        The checkpoint accuracy chart displays
                        held-out test results regardless of the
                        selected evaluation dataset. Hyperparameter
                        tuning results always represent validation
                        performance.
                    </p>

                    <p>
                        Training and validation performance should
                        not be interpreted as independent evidence
                        of model generalization. Held-out test
                        performance provides a more appropriate
                        assessment.
                    </p>

                </div>

            </section>

        </div>
    );
}

export default ModelAnalysis;
