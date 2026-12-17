
import { useState } from "react";

import {
    BrainCircuit,
    Layers,
    TrendingUp,
    Target,
    Search,
    Info
} from "lucide-react";

import StatCard from "../components/StatCard";
import FeatureImportanceChart from "../components/FeatureImportanceChart";

import { getMotorsport } from "../config/motorsports";

const modelLabels = {
    random_forest: "Random Forest",
    xgboost: "XGBoost"
};

// Convert feature identifiers into readable names
function formatFeatureName(feature) {
    return String(feature)
        .replace(/_/g, " ")
        .replace(/\b\w/g, (character) =>
            character.toUpperCase()
        );
}

function FeatureImportance({
    data,
    activeSeries,
    selectedModel,
    setSelectedModel
}) {
    const [searchTerm, setSearchTerm] = useState("");
    const [sortOrder, setSortOrder] = useState("descending");

    const series = getMotorsport(activeSeries);

    const accentColor = series?.color || "#E10600";

    const {
        metadata,
        featureImportance = []
    } = data;

    const modelName =
        modelLabels[selectedModel] || selectedModel;

    // Validate and rank feature importance records
    const rankedFeatures = featureImportance
        .filter(
            (record) =>
                record.importance != null &&
                Number.isFinite(Number(record.importance))
        )
        .sort(
            (a, b) =>
                Number(b.importance) -
                Number(a.importance)
        )
        .map((record, index) => ({
            ...record,
            rank: index + 1,
            importance: Number(record.importance)
        }));

    // Identify the most important feature
    const topFeature = rankedFeatures[0];

    // Calculate total feature importance
    const totalImportance = rankedFeatures.reduce(
        (total, record) =>
            total + record.importance,
        0
    );

    // Calculate the importance of the top five features
    const topFiveImportance = rankedFeatures
        .slice(0, 5)
        .reduce(
            (total, record) =>
                total + record.importance,
            0
        );

    const topFiveShare =
        totalImportance > 0
            ? (topFiveImportance / totalImportance) * 100
            : null;

    // Search and sort the feature table
    const normalizedSearch = searchTerm
        .trim()
        .toLowerCase();

    const filteredFeatures = rankedFeatures
        .filter((record) =>
            String(record.feature)
                .toLowerCase()
                .includes(normalizedSearch) ||
            formatFeatureName(record.feature)
                .toLowerCase()
                .includes(normalizedSearch)
        )
        .sort((a, b) =>
            sortOrder === "descending"
                ? b.importance - a.importance
                : a.importance - b.importance
        );

    return (
        <div className="feature-importance-page">

            {/* Page introduction */}
            <section className="page-introduction">

                <h2>Explainable AI & Feature Importance</h2>

                <p>
                    Investigate the predictive features used
                    by machine learning models to identify
                    potential championship winners.
                </p>

            </section>

            {/* Model selection */}
            <section className="analysis-controls">

                <div className="filter-group">

                    <label htmlFor="feature-model">
                        Machine Learning Model
                    </label>

                    <select
                        id="feature-model"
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

            </section>

            {/* Feature importance summary */}
            <section className="feature-statistics">

                <div className="section-heading">

                    <h2>Feature Analysis Overview</h2>

                    <p>{modelName}</p>

                </div>

                <div className="stats-grid">

                    <StatCard
                        title="Predictive Features"
                        value={rankedFeatures.length}
                        icon={Layers}
                        description="Engineered model features"
                        accentColor={accentColor}
                    />

                    <StatCard
                        title="Most Important Feature"
                        value={
                            topFeature
                                ? formatFeatureName(
                                    topFeature.feature
                                )
                                : "N/A"
                        }
                        icon={Target}
                        description="Highest-ranked predictive feature"
                        accentColor={accentColor}
                    />

                    <StatCard
                        title="Highest Importance Score"
                        value={
                            topFeature
                                ? topFeature.importance.toFixed(4)
                                : "N/A"
                        }
                        icon={TrendingUp}
                        description="Model-assigned feature importance"
                        accentColor={accentColor}
                    />

                    <StatCard
                        title="Top 5 Importance Share"
                        value={
                            topFiveShare != null
                                ? `${topFiveShare.toFixed(2)}%`
                                : "N/A"
                        }
                        icon={BrainCircuit}
                        description="Share of total feature importance"
                        accentColor={accentColor}
                    />

                </div>

            </section>

            {/* Interactive feature importance chart */}
            <FeatureImportanceChart
                featureImportance={featureImportance}
                selectedModel={selectedModel}
                accentColor={accentColor}
            />

            {/* Detailed feature rankings */}
            <section className="analysis-table-card">

                <div className="section-heading">

                    <h2>Detailed Feature Rankings</h2>

                    <p>
                        Explore individual feature importance
                        scores and model-assigned rankings.
                    </p>

                </div>

                {/* Search and sorting controls */}
                <div className="feature-table-controls">

                    <div className="feature-search">

                        <Search
                            size={18}
                            aria-hidden="true"
                        />

                        <input
                            type="search"
                            aria-label="Search predictive features"
                            placeholder="Search features..."
                            value={searchTerm}
                            onChange={(event) =>
                                setSearchTerm(event.target.value)
                            }
                        />

                    </div>

                    <div className="filter-group">

                        <label htmlFor="feature-sort">
                            Sort By
                        </label>

                        <select
                            id="feature-sort"
                            value={sortOrder}
                            onChange={(event) =>
                                setSortOrder(event.target.value)
                            }
                        >
                            <option value="descending">
                                Highest Importance
                            </option>

                            <option value="ascending">
                                Lowest Importance
                            </option>
                        </select>

                    </div>

                </div>

                {/* Feature ranking table */}
                <div className="table-container">

                    <table className="analysis-table feature-table">

                        <thead>

                            <tr>
                                <th>Rank</th>
                                <th>Feature</th>
                                <th>Importance Score</th>
                                <th>Relative Importance</th>
                            </tr>

                        </thead>

                        <tbody>

                            {filteredFeatures.map((record) => {

                                const relativeImportance =
                                    totalImportance > 0
                                        ? (
                                            record.importance /
                                            totalImportance
                                        ) * 100
                                        : 0;

                                return (
                                    <tr key={record.feature}>

                                        <td>
                                            #{record.rank}
                                        </td>

                                        <td>
                                            <div className="feature-name">

                                                <strong>
                                                    {formatFeatureName(
                                                        record.feature
                                                    )}
                                                </strong>

                                                <small>
                                                    {record.feature}
                                                </small>

                                            </div>
                                        </td>

                                        <td>
                                            {record.importance.toFixed(6)}
                                        </td>

                                        <td>

                                            <div className="feature-importance-cell">

                                                <span>
                                                    {relativeImportance.toFixed(2)}%
                                                </span>

                                                <div className="score-track">

                                                    <div
                                                        className="score-fill"
                                                        style={{
                                                            width:
                                                                `${Math.min(
                                                                    100,
                                                                    Math.max(
                                                                        0,
                                                                        relativeImportance
                                                                    )
                                                                )}%`,
                                                            backgroundColor:
                                                                accentColor
                                                        }}
                                                    />

                                                </div>

                                            </div>

                                        </td>

                                    </tr>
                                );
                            })}

                        </tbody>

                    </table>

                </div>

                {/* Empty search results */}
                {filteredFeatures.length === 0 && (
                    <div className="chart-empty">

                        <Search size={28} />

                        <h3>No matching features found</h3>

                        <p>
                            Try searching for a different feature.
                        </p>

                        <button
                            type="button"
                            onClick={() => setSearchTerm("")}
                        >
                            Clear Search
                        </button>

                    </div>
                )}

                <div className="feature-summary">

                    <p>
                        Showing {filteredFeatures.length} of
                        {" "}
                        {rankedFeatures.length} features
                    </p>

                </div>

            </section>

            {/* Explainable AI methodology */}
            <section className="prediction-methodology-note">

                <Info size={20} />

                <div>

                    <h3>Understanding Feature Importance</h3>

                    <p>
                        Feature importance describes the relative
                        importance assigned to predictive features
                        by a trained machine learning model.
                    </p>

                    <p>
                        Random Forest and XGBoost may assign
                        different importance scores because
                        they use different learning algorithms
                        and importance calculation methods.
                    </p>

                    <p>
                        High feature importance does not establish
                        causation or indicate whether increasing
                        a feature increases championship likelihood.
                    </p>

                    <p>
                        Correlated features may distribute
                        importance across multiple variables.
                        These results should be interpreted
                        alongside model performance and
                        motorsport domain knowledge.
                    </p>

                </div>

            </section>

        </div>
    );
}

export default FeatureImportance;
