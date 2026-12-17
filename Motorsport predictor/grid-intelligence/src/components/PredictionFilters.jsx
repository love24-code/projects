
import {
    CalendarDays,
    Flag,
    BrainCircuit,
    ChevronDown
} from "lucide-react";

const modelLabels = {
    random_forest: "Random Forest",
    xgboost: "XGBoost"
};

function PredictionFilters({
    metadata,
    selectedYear,
    setSelectedYear,
    selectedCheckpoint,
    setSelectedCheckpoint,
    selectedModel,
    setSelectedModel
}) {
    const years = metadata
        ? Array.from(
            {
                length:
                    metadata.test_end_year -
                    metadata.test_start_year + 1
            },
            (_, index) =>
                metadata.test_end_year - index
        )
        : [];

    const checkpoints = metadata?.checkpoints || [];
    const models = metadata?.models || [];

    return (
        <section className="prediction-filters">

            <div className="filters-heading">
                <h2>Championship Predictor</h2>

                <p>
                    Explore historical championship predictions
                    across different seasons, checkpoints,
                    and machine learning models.
                </p>
            </div>

            <div className="filters-grid">

                {/* Season selection */}
                <div className="filter-group">

                    <label htmlFor="season-select">
                        Season
                    </label>

                    <div className="filter-control">

                        <CalendarDays size={18} />

                        <select
                            id="season-select"
                            value={selectedYear}
                            onChange={(event) =>
                                setSelectedYear(
                                    Number(event.target.value)
                                )
                            }
                        >
                            {years.map((year) => (
                                <option
                                    key={year}
                                    value={year}
                                >
                                    {year}
                                </option>
                            ))}
                        </select>

                        <ChevronDown size={16} />

                    </div>
                </div>

                {/* Championship checkpoint */}
                <div className="filter-group">

                    <label htmlFor="checkpoint-select">
                        Season Checkpoint
                    </label>

                    <div className="filter-control">

                        <Flag size={18} />

                        <select
                            id="checkpoint-select"
                            value={selectedCheckpoint}
                            onChange={(event) =>
                                setSelectedCheckpoint(
                                    event.target.value
                                )
                            }
                        >
                            {checkpoints.map((checkpoint) => (
                                <option
                                    key={checkpoint}
                                    value={`${checkpoint}%`}
                                >
                                    {checkpoint}% of Season
                                </option>
                            ))}
                        </select>

                        <ChevronDown size={16} />

                    </div>
                </div>

                {/* Machine learning model */}
                <div className="filter-group">

                    <label htmlFor="model-select">
                        Machine Learning Model
                    </label>

                    <div className="filter-control">

                        <BrainCircuit size={18} />

                        <select
                            id="model-select"
                            value={selectedModel}
                            onChange={(event) =>
                                setSelectedModel(
                                    event.target.value
                                )
                            }
                        >
                            {models.map((model) => (
                                <option
                                    key={model}
                                    value={model}
                                >
                                    {modelLabels[model] || model}
                                </option>
                            ))}
                        </select>

                        <ChevronDown size={16} />

                    </div>
                </div>

            </div>

            <div className="prediction-filter-note">
                <p>
                    Predictions are generated from historical
                    held-out test data, not live race results.
                </p>
            </div>

        </section>
    );
}

export default PredictionFilters;
