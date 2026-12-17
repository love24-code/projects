
import {
    Target,
    Trophy,
    Users,
    CheckCircle,
    XCircle,
    Info
} from "lucide-react";

import PredictionFilters from "../components/PredictionFilters";
import PredictionTable from "../components/PredictionTable";
import StatCard from "../components/StatCard";

import { getMotorsport } from "../config/motorsports";

const modelLabels = {
    random_forest: "Random Forest",
    xgboost: "XGBoost"
};

function Predictions({
    data,
    activeSeries,
    selectedYear,
    setSelectedYear,
    selectedCheckpoint,
    setSelectedCheckpoint,
    selectedModel,
    setSelectedModel
}) {
    const series = getMotorsport(activeSeries);

    const accentColor = series?.color || "#E10600";

    const {
        metadata,
        predictions = []
    } = data;

    const modelName =
        modelLabels[selectedModel] || selectedModel;

    // Filter predictions using the current selections
    const filteredPredictions = predictions
        .filter(
            (prediction) =>
                Number(prediction.year) ===
                    Number(selectedYear) &&
                prediction.checkpoint ===
                    selectedCheckpoint
        )
        .sort(
            (a, b) =>
                a.prediction_rank - b.prediction_rank
        );

    // Identify the model's predicted champion
    const predictedChampion = filteredPredictions.find(
        (prediction) =>
            Number(prediction.predicted_champion) === 1
    );

    // Identify the actual championship winner
    const actualChampion = filteredPredictions.find(
        (prediction) =>
            Number(prediction.champion) === 1
    );

    // Determine whether the prediction was correct
    const canEvaluate =
        Boolean(predictedChampion && actualChampion);

    const isCorrect =
        canEvaluate &&
        predictedChampion.participant_id ===
            actualChampion.participant_id;

    const participantType =
        metadata.participant_type ||
        series?.participantType ||
        "driver";

    return (
        <div className="predictions-page">

            {/* Interactive prediction filters */}
            <PredictionFilters
                metadata={metadata}
                selectedYear={selectedYear}
                setSelectedYear={setSelectedYear}
                selectedCheckpoint={selectedCheckpoint}
                setSelectedCheckpoint={setSelectedCheckpoint}
                selectedModel={selectedModel}
                setSelectedModel={setSelectedModel}
            />

            {/* Prediction summary */}
            <section className="prediction-summary">

                <div className="section-heading">

                    <h2>Prediction Summary</h2>

                    <p>
                        {metadata.series_name}
                        {" · "}
                        {selectedYear}
                        {" · "}
                        {selectedCheckpoint} Checkpoint
                        {" · "}
                        {modelName}
                    </p>

                </div>

                <div className="stats-grid">

                    <StatCard
                        title="Predicted Champion"
                        value={
                            predictedChampion?.participant_name ||
                            "N/A"
                        }
                        icon={Target}
                        description="Model's selected championship winner"
                        accentColor={accentColor}
                    />

                    <StatCard
                        title="Actual Champion"
                        value={
                            actualChampion?.participant_name ||
                            "N/A"
                        }
                        icon={Trophy}
                        description="Historical championship winner"
                        accentColor="#eab308"
                    />

                    <StatCard
                        title="Prediction Result"
                        value={
                            !canEvaluate
                                ? "Unavailable"
                                : isCorrect
                                    ? "Correct"
                                    : "Incorrect"
                        }
                        icon={
                            !canEvaluate
                                ? Info
                                : isCorrect
                                    ? CheckCircle
                                    : XCircle
                        }
                        description="Top-1 championship prediction"
                        accentColor={
                            !canEvaluate
                                ? "#9ca3af"
                                : isCorrect
                                    ? "#22c55e"
                                    : "#ef4444"
                        }
                    />

                    <StatCard
                        title="Competitors Evaluated"
                        value={filteredPredictions.length}
                        icon={Users}
                        description="Participants at selected checkpoint"
                        accentColor={accentColor}
                    />

                </div>

            </section>

            {/* Historical prediction outcome */}
            {canEvaluate && (
                <section
                    className={`prediction-outcome ${
                        isCorrect
                            ? "outcome-correct"
                            : "outcome-incorrect"
                    }`}
                >

                    {isCorrect ? (
                        <CheckCircle size={24} />
                    ) : (
                        <XCircle size={24} />
                    )}

                    <div>

                        <h3>
                            {isCorrect
                                ? "Correct Championship Prediction"
                                : "Incorrect Championship Prediction"}
                        </h3>

                        <p>
                            {isCorrect
                                ? `${modelName} correctly identified ` +
                                  `${actualChampion.participant_name} ` +
                                  `as the ${selectedYear} champion ` +
                                  `at the ${selectedCheckpoint} checkpoint.`
                                : `${modelName} predicted ` +
                                  `${predictedChampion.participant_name}, ` +
                                  `but ${actualChampion.participant_name} ` +
                                  `became the eventual champion.`}
                        </p>

                    </div>

                </section>
            )}

            {/* Championship prediction rankings */}
            <PredictionTable
                predictions={predictions}
                selectedYear={selectedYear}
                selectedCheckpoint={selectedCheckpoint}
                participantType={participantType}
                accentColor={accentColor}
            />

            {/* Prediction methodology note */}
            <section className="prediction-methodology-note">

                <Info size={20} />

                <div>

                    <h3>Understanding These Predictions</h3>

                    <p>
                        These predictions were generated by trained
                        machine learning models using historical
                        season checkpoint data from held-out test
                        seasons.
                    </p>

                    <p>
                        Model scores are raw classifier outputs,
                        not calibrated championship probabilities.
                        Actual championship results are displayed
                        for retrospective model evaluation.
                    </p>

                </div>

            </section>

        </div>
    );
}

export default Predictions;
