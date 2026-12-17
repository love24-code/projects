
import {
    Trophy,
    Target,
    Users,
    Info
} from "lucide-react";

function PredictionTable({
    predictions = [],
    selectedYear,
    selectedCheckpoint,
    participantType = "driver",
    accentColor = "#E10600"
}) {
    // Filter predictions by season and checkpoint
    const filteredPredictions = predictions
        .filter(
            (prediction) =>
                Number(prediction.year) === Number(selectedYear) &&
                prediction.checkpoint === selectedCheckpoint
        )
        .sort(
            (a, b) =>
                a.prediction_rank - b.prediction_rank
        );

    const participantLabel =
        participantType.charAt(0).toUpperCase() +
        participantType.slice(1);

    // Handle unavailable predictions
    if (filteredPredictions.length === 0) {
        return (
            <section className="prediction-table-empty">
                <Info size={32} />

                <h3>No predictions available</h3>

                <p>
                    No prediction records were found for
                    the selected season and checkpoint.
                </p>
            </section>
        );
    }

    return (
        <section className="prediction-table-section">

            {/* Table heading */}
            <div className="prediction-table-header">

                <div>
                    <h2>Championship Rankings</h2>

                    <p>
                        {selectedYear} Season
                        {" · "}
                        {selectedCheckpoint} Checkpoint
                    </p>
                </div>

                <div className="participant-count">
                    <Users size={18} />

                    <span>
                        {filteredPredictions.length}
                        {" "}
                        {participantType}s
                    </span>
                </div>

            </div>

            {/* Prediction table */}
            <div className="table-container">

                <table className="prediction-table">

                    <thead>
                        <tr>
                            <th>Rank</th>
                            <th>{participantLabel}</th>
                            <th>Model Score</th>
                            <th>Prediction</th>
                            <th>Actual Result</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredPredictions.map((prediction) => {

                            const isPredictedChampion =
                                Number(
                                    prediction.predicted_champion
                                ) === 1;

                            const isActualChampion =
                                Number(prediction.champion) === 1;

                            const score =
                                Number(prediction.model_score);

                            const validScore =
                                prediction.model_score != null &&
                                Number.isFinite(score);

                            return (
                                <tr
                                    key={prediction.participant_id}
                                    className={
                                        isPredictedChampion
                                            ? "predicted-champion-row"
                                            : ""
                                    }
                                >

                                    {/* Prediction rank */}
                                    <td>
                                        <span className="rank-number">
                                            {prediction.prediction_rank}
                                        </span>
                                    </td>

                                    {/* Participant name */}
                                    <td>
                                        <div className="participant-name">
                                            {isActualChampion && (
                                                <Trophy
                                                    size={16}
                                                    className="champion-icon"
                                                />
                                            )}

                                            <span>
                                                {prediction.participant_name
                                                    || "Unknown"}
                                            </span>
                                        </div>
                                    </td>

                                    {/* Raw model score */}
                                    <td>
                                        <div className="model-score-cell">

                                            <span className="model-score-value">
                                                {validScore
                                                    ? score.toFixed(4)
                                                    : "N/A"}
                                            </span>

                                            <div className="score-track">
                                                <div
                                                    className="score-fill"
                                                    style={{
                                                        width: validScore
                                                            ? `${Math.max(
                                                                0,
                                                                Math.min(100, score * 100)
                                                            )}%`
                                                            : "0%",
                                                        backgroundColor:
                                                            accentColor
                                                    }}
                                                />
                                            </div>

                                        </div>
                                    </td>

                                    {/* Predicted champion */}
                                    <td>
                                        {isPredictedChampion ? (
                                            <span className="prediction-badge">
                                                <Target size={14} />
                                                Predicted Champion
                                            </span>
                                        ) : (
                                            <span className="neutral-result">
                                                —
                                            </span>
                                        )}
                                    </td>

                                    {/* Actual champion */}
                                    <td>
                                        {isActualChampion ? (
                                            <span className="champion-badge">
                                                <Trophy size={14} />
                                                Champion
                                            </span>
                                        ) : (
                                            <span className="neutral-result">
                                                Non-Champion
                                            </span>
                                        )}
                                    </td>

                                </tr>
                            );
                        })}
                    </tbody>

                </table>

            </div>

            {/* Model score explanation */}
            <div className="prediction-table-note">
                <Info size={16} />

                <p>
                    Model scores represent raw classifier outputs.
                    They are not calibrated championship probabilities
                    and do not necessarily sum to 100%.
                    Actual results are shown for historical evaluation.
                </p>
            </div>

        </section>
    );
}

export default PredictionTable;
