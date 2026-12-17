
import {
    Database,
    BrainCircuit,
    CalendarDays,
    Layers,
    Target,
    ShieldCheck,
    GitBranch,
    AlertTriangle,
    Rocket,
    BookOpen,
    ExternalLink,
    Flag
} from "lucide-react";

import { getMotorsport } from "../config/motorsports";

const f1Datasets = [
    "circuits.csv",
    "constructor_results.csv",
    "constructor_standings.csv",
    "constructors.csv",
    "driver_standings.csv",
    "drivers.csv",
    "lap_times.csv",
    "pit_stops.csv",
    "qualifying.csv",
    "races.csv",
    "results.csv",
    "seasons.csv",
    "status.csv"
];

const featureCategories = [
    {
        title: "Championship Performance",
        description:
            "Current championship standings and accumulated season performance."
    },
    {
        title: "Race Performance",
        description:
            "Race results, accumulated wins, and finishing position statistics."
    },
    {
        title: "Qualifying Performance",
        description:
            "Qualifying results and starting position information."
    },
    {
        title: "Historical Driver Performance",
        description:
            "Historical competitor performance available before the prediction checkpoint."
    },
    {
        title: "Historical Constructor Performance",
        description:
            "Historical team performance and constructor-related statistics."
    }
];

const evaluationMetrics = [
    {
        name: "Top-1 Accuracy",
        description:
            "The proportion of season checkpoints where the highest-ranked competitor became the eventual champion.",
        direction: "Higher is better"
    },
    {
        name: "Top-3 Accuracy",
        description:
            "The proportion of season checkpoints where the eventual champion appeared among the three highest-ranked competitors.",
        direction: "Higher is better"
    },
    {
        name: "Champion F1-Score",
        description:
            "The harmonic mean of precision and recall for the champion class.",
        direction: "Higher is better"
    },
    {
        name: "Log Loss",
        description:
            "Evaluates classifier probability estimates and penalizes confident incorrect predictions.",
        direction: "Lower is better"
    },
    {
        name: "Brier Score",
        description:
            "Measures the mean squared difference between classifier probability estimates and observed binary outcomes.",
        direction: "Lower is better"
    }
];

const pipelineStages = [
    {
        title: "Data Collection",
        description:
            "Collect historical motorsport datasets.",
        icon: Database
    },
    {
        title: "Data Preprocessing",
        description:
            "Clean, integrate, and validate historical records.",
        icon: ShieldCheck
    },
    {
        title: "Feature Engineering",
        description:
            "Generate predictive features using season checkpoint information.",
        icon: Layers
    },
    {
        title: "Chronological Splitting",
        description:
            "Separate historical seasons into training, validation, and testing datasets.",
        icon: CalendarDays
    },
    {
        title: "Model Training",
        description:
            "Train machine learning models and evaluate hyperparameter configurations.",
        icon: BrainCircuit
    },
    {
        title: "Model Evaluation",
        description:
            "Evaluate predictions using classification and ranking metrics.",
        icon: Target
    },
    {
        title: "Dashboard Integration",
        description:
            "Export predictions and evaluation results for interactive visualization.",
        icon: Flag
    }
];

function Methodology({
    data,
    activeSeries
}) {
    const series = getMotorsport(activeSeries);

    const accentColor = series?.color || "#E10600";

    const {
        metadata,
        featureImportance = []
    } = data;

    const isFormulaOne = activeSeries === "f1";

    return (
        <div className="methodology-page">

            {/* Page introduction */}
            <section className="page-introduction">

                <h2>Research & Methodology</h2>

                <p>
                    Explore the data, machine learning methodology,
                    evaluation framework, and technical architecture
                    behind Grid Intelligence.
                </p>

            </section>

            {/* Research objective */}
            <section className="methodology-card">

                <div className="methodology-heading">

                    <Target
                        size={24}
                        style={{ color: accentColor }}
                    />

                    <h2>Research Objective</h2>

                </div>

                <p>
                    Grid Intelligence investigates whether historical
                    motorsport performance and current-season
                    information can be used to predict eventual
                    championship winners before a season concludes.
                </p>

                <p>
                    The project approaches championship prediction
                    as a supervised binary classification problem.
                    Each competitor at a season checkpoint is
                    classified as either the eventual champion
                    or a non-champion.
                </p>

                <p>
                    Competitors are subsequently ranked using
                    model-generated scores to identify the
                    most likely championship candidates.
                </p>

            </section>

            {/* Dataset documentation */}
            <section className="methodology-card">

                <div className="methodology-heading">

                    <Database
                        size={24}
                        style={{ color: accentColor }}
                    />

                    <h2>Dataset & Data Collection</h2>

                </div>

                <p>
                    The selected dataset contains historical
                    {` ${metadata.series_name} `}
                    information covering
                    {" "}
                    {metadata.dataset_start_year}
                    {" through "}
                    {metadata.dataset_end_year}.
                </p>

                {isFormulaOne && (
                    <>

                        <div className="dataset-grid">

                            <div className="dataset-item">
                                <span>Historical Coverage</span>
                                <strong>1950–2024</strong>
                            </div>

                            <div className="dataset-item">
                                <span>Source CSV Files</span>
                                <strong>13</strong>
                            </div>

                            <div className="dataset-item">
                                <span>Championship Observations</span>
                                <strong>7,096</strong>
                            </div>

                            <div className="dataset-item">
                                <span>Engineered Features</span>
                                <strong>38</strong>
                            </div>

                            <div className="dataset-item">
                                <span>Champion Observations</span>
                                <strong>224</strong>
                            </div>

                            <div className="dataset-item">
                                <span>Non-Champion Observations</span>
                                <strong>6,872</strong>
                            </div>

                        </div>

                        <h3>Source Datasets</h3>

                        <div className="dataset-file-grid">

                            {f1Datasets.map((filename) => (
                                <div
                                    key={filename}
                                    className="dataset-file"
                                >

                                    <Database size={16} />

                                    <span>{filename}</span>

                                </div>
                            ))}

                        </div>

                        <a
                            className="methodology-link"
                            href="https://www.kaggle.com/datasets/rohanrao/formula-1-world-championship-1950-2020"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            View Original Kaggle Dataset
                            <ExternalLink size={16} />
                        </a>

                    </>
                )}

            </section>

            {/* Machine learning pipeline */}
            <section className="methodology-card">

                <div className="methodology-heading">

                    <GitBranch
                        size={24}
                        style={{ color: accentColor }}
                    />

                    <h2>Machine Learning Pipeline</h2>

                </div>

                <div className="pipeline-container">

                    {pipelineStages.map((stage, index) => {

                        const Icon = stage.icon;

                        return (
                            <div
                                className="pipeline-step"
                                key={stage.title}
                            >

                                <div
                                    className="pipeline-step-number"
                                    style={{
                                        backgroundColor: accentColor
                                    }}
                                >
                                    {index + 1}
                                </div>

                                <Icon
                                    size={24}
                                    style={{ color: accentColor }}
                                />

                                <div className="pipeline-step-content">

                                    <h3>{stage.title}</h3>

                                    <p>{stage.description}</p>

                                </div>

                            </div>
                        );
                    })}

                </div>

            </section>

            {/* Data preprocessing */}
            <section className="methodology-card">

                <div className="methodology-heading">

                    <ShieldCheck
                        size={24}
                        style={{ color: accentColor }}
                    />

                    <h2>Data Preprocessing</h2>

                </div>

                <ul className="methodology-list">

                    <li>
                        Integrate historical datasets using
                        shared identifiers.
                    </li>

                    <li>
                        Validate historical competitor and
                        race records.
                    </li>

                    <li>
                        Remove repeated race-competitor records.
                    </li>

                    <li>
                        Construct season checkpoint observations.
                    </li>

                    <li>
                        Handle missing numerical feature values
                        using training-derived statistics during
                        model selection.
                    </li>

                    <li>
                        Exclude checkpoints where the eventual
                        champion is not represented among
                        participating competitors.
                    </li>

                    <li>
                        Construct predictive features using
                        information available at the corresponding
                        checkpoint.
                    </li>

                </ul>

                {isFormulaOne && (
                    <div className="methodology-note">

                        <p>
                            During Formula 1 preprocessing,
                            170 repeated race-driver records
                            were removed. The 1956 season's
                            25% checkpoint was also excluded
                            because the eventual champion
                            was not represented.
                        </p>

                    </div>
                )}

            </section>

            {/* Feature engineering */}
            <section className="methodology-card">

                <div className="methodology-heading">

                    <Layers
                        size={24}
                        style={{ color: accentColor }}
                    />

                    <h2>Feature Engineering</h2>

                </div>

                <p>
                    The selected model contains
                    {" "}
                    {featureImportance.length}
                    {" "}
                    exported predictive feature importance records.
                </p>

                <div className="methodology-feature-grid">

                    {featureCategories.map((category) => (
                        <div
                            key={category.title}
                            className="methodology-feature-card"
                        >

                            <h3>{category.title}</h3>

                            <p>{category.description}</p>

                        </div>
                    ))}

                </div>

            </section>

            {/* Chronological data splitting */}
            <section className="methodology-card">

                <div className="methodology-heading">

                    <CalendarDays
                        size={24}
                        style={{ color: accentColor }}
                    />

                    <h2>Chronological Data Splitting</h2>

                </div>

                <p>
                    Motorsport championship prediction is
                    time-dependent. Historical seasons are
                    separated chronologically rather than
                    randomly distributing observations across
                    training and testing datasets.
                </p>

                {isFormulaOne && (

                    <div className="data-split-grid">

                        <div className="data-split-card training-split">

                            <span>Training Dataset</span>

                            <h3>1950–2001</h3>

                            <p>52 seasons</p>

                            <p>Initial model training</p>

                        </div>

                        <div className="data-split-card validation-split">

                            <span>Validation Dataset</span>

                            <h3>2002–2012</h3>

                            <p>11 seasons</p>

                            <p>Hyperparameter selection</p>

                        </div>

                        <div className="data-split-card testing-split">

                            <span>Test Dataset</span>

                            <h3>2013–2024</h3>

                            <p>12 seasons</p>

                            <p>Held-out model evaluation</p>

                        </div>

                    </div>

                )}

                <p>
                    After hyperparameter selection, the final
                    models are trained using the combined
                    training and validation datasets before
                    evaluation on the held-out test seasons.
                </p>

            </section>

            {/* Championship checkpoints */}
            <section className="methodology-card">

                <div className="methodology-heading">

                    <Flag
                        size={24}
                        style={{ color: accentColor }}
                    />

                    <h2>Championship Prediction Checkpoints</h2>

                </div>

                <p>
                    Predictions are generated at defined stages
                    of each season to investigate how model
                    performance changes as additional information
                    becomes available.
                </p>

                <div className="checkpoint-grid">

                    {metadata.checkpoints.map((checkpoint) => (

                        <div
                            key={checkpoint}
                            className="checkpoint-card"
                        >

                            <strong style={{ color: accentColor }}>
                                {checkpoint}%
                            </strong>

                            <span>Season Completion</span>

                            <div className="score-track">

                                <div
                                    className="score-fill"
                                    style={{
                                        width: `${checkpoint}%`,
                                        backgroundColor: accentColor
                                    }}
                                />

                            </div>

                        </div>

                    ))}

                </div>

            </section>

            {/* Machine learning algorithms */}
            <section className="methodology-card">

                <div className="methodology-heading">

                    <BrainCircuit
                        size={24}
                        style={{ color: accentColor }}
                    />

                    <h2>Machine Learning Models</h2>

                </div>

                <div className="methodology-model-grid">

                    <div className="methodology-model-card">

                        <h3>Random Forest</h3>

                        <p>
                            An ensemble learning algorithm that
                            combines multiple decision trees
                            to generate classification predictions.
                        </p>

                        <h4>Example Tuned Hyperparameters</h4>

                        <ul className="methodology-list">
                            <li>Number of estimators</li>
                            <li>Maximum tree depth</li>
                            <li>Minimum samples per leaf</li>
                        </ul>

                    </div>

                    <div className="methodology-model-card">

                        <h3>XGBoost</h3>

                        <p>
                            A gradient boosting algorithm that
                            sequentially builds decision trees
                            to improve predictive performance
                            by optimizing an objective function.
                        </p>

                        <h4>Model Selection</h4>

                        <p>
                            Hyperparameter configurations are
                            evaluated using validation
                            Top-1 Accuracy.
                        </p>

                    </div>

                    <div className="methodology-model-card">

                        <h3>Championship Leader Baseline</h3>

                        <p>
                            A non-machine-learning benchmark
                            that selects the current championship
                            leader as the predicted eventual champion.
                        </p>

                        <p>
                            This baseline helps determine whether
                            trained machine learning models provide
                            improvements over a simpler approach.
                        </p>

                    </div>

                </div>

            </section>

            {/* Evaluation framework */}
            <section className="methodology-card">

                <div className="methodology-heading">

                    <Target
                        size={24}
                        style={{ color: accentColor }}
                    />

                    <h2>Evaluation Framework</h2>

                </div>

                {isFormulaOne && (

                    <p>
                        The Formula 1 dataset contains significant
                        class imbalance, with approximately 3.16%
                        of observations representing eventual
                        champions. Therefore, conventional binary
                        classification accuracy alone would not
                        adequately measure model performance.
                    </p>

                )}

                <div className="table-container">

                    <table className="analysis-table">

                        <thead>
                            <tr>
                                <th>Metric</th>
                                <th>Description</th>
                                <th>Objective</th>
                            </tr>
                        </thead>

                        <tbody>

                            {evaluationMetrics.map((metric) => (

                                <tr key={metric.name}>

                                    <td>{metric.name}</td>

                                    <td>{metric.description}</td>

                                    <td>{metric.direction}</td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </section>

            {/* Research limitations */}
            <section className="methodology-card">

                <div className="methodology-heading">

                    <AlertTriangle
                        size={24}
                        color="#eab308"
                    />

                    <h2>Research Limitations</h2>

                </div>

                <ul className="methodology-list">

                    <li>
                        Historical data may contain missing
                        or inconsistent records.
                    </li>

                    <li>
                        Motorsport regulations, scoring systems,
                        and competitive environments change
                        over time.
                    </li>

                    <li>
                        Championship prediction datasets contain
                        substantial class imbalance.
                    </li>

                    <li>
                        Unpredictable events such as mechanical
                        failures, injuries, penalties, and
                        unexpected performance changes may
                        affect championship outcomes.
                    </li>

                    <li>
                        Raw classifier scores are not necessarily
                        calibrated championship probabilities.
                    </li>

                    <li>
                        Feature importance does not establish
                        causal relationships.
                    </li>

                    <li>
                        Historical model performance does not
                        guarantee future predictive accuracy.
                    </li>

                    <li>
                        The current platform displays precomputed
                        historical predictions rather than
                        real-time model inference.
                    </li>

                </ul>

            </section>

            {/* Future development */}
            <section className="methodology-card">

                <div className="methodology-heading">

                    <Rocket
                        size={24}
                        style={{ color: accentColor }}
                    />

                    <h2>Future Development</h2>

                </div>

                <ul className="methodology-list">

                    <li>Integrate newly completed racing seasons.</li>

                    <li>
                        Expand championship prediction to
                        Formula 2 and Formula 3.
                    </li>

                    <li>
                        Develop series-specific models for
                        Formula E, IndyCar, NASCAR, MotoGP,
                        and endurance racing.
                    </li>

                    <li>
                        Implement backend model inference
                        using a Python API.
                    </li>

                    <li>
                        Introduce automated motorsport data
                        collection and preprocessing pipelines.
                    </li>

                    <li>
                        Investigate probability calibration
                        and championship simulation.
                    </li>

                    <li>
                        Incorporate SHAP analysis and other
                        explainable AI techniques.
                    </li>

                    <li>
                        Explore individual race outcome
                        predictions.
                    </li>

                    <li>
                        Develop interactive cross-motorsport
                        model comparisons.
                    </li>

                </ul>

            </section>

            {/* Project background */}
            <section className="methodology-card">

                <div className="methodology-heading">

                    <BookOpen
                        size={24}
                        style={{ color: accentColor }}
                    />

                    <h2>Project Background</h2>

                </div>

                <p>
                    Grid Intelligence originated as a university
                    artificial intelligence research project
                    investigating Formula 1 championship prediction
                    using historical motorsport data.
                </p>

                <p>
                    The project has been expanded into an
                    interactive machine learning analytics
                    platform designed to support multiple
                    motorsport disciplines, reusable data
                    pipelines, and model evaluation tools.
                </p>

            </section>

        </div>
    );
}

export default Methodology;
