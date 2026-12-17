
import fs from "node:fs";
import path from "node:path";

const DATA_DIR = path.resolve("public", "data", "f1");

let passed = 0;
let failed = 0;

function validate(condition, message) {
    if (condition) {
        console.log(`PASS: ${message}`);
        passed++;
    } else {
        console.error(`FAIL: ${message}`);
        failed++;
    }
}

function readJSON(filename) {
    const filePath = path.join(DATA_DIR, filename);

    if (!fs.existsSync(filePath)) {
        throw new Error(`Missing file: ${filename}`);
    }

    return JSON.parse(
        fs.readFileSync(filePath, "utf8")
    );
}

function validatePredictions(model, metadata) {
    const predictions = readJSON(
        `${model}_predictions.json`
    );

    console.log(`\n--- ${model} ---`);

    validate(
        Array.isArray(predictions) &&
        predictions.length > 0,
        "Prediction records exist"
    );

    validate(
        predictions.length === 769,
        "Expected 769 test prediction records"
    );

    validate(
        predictions.every(row =>
            row.series_id === "f1" &&
            row.model === model
        ),
        "Series and model identifiers are correct"
    );

    validate(
        predictions.every(row =>
            Number.isInteger(Number(row.year)) &&
            Number(row.year) >= metadata.test_start_year &&
            Number(row.year) <= metadata.test_end_year
        ),
        "Predictions are within the test period"
    );

    validate(
        predictions.every(row =>
            metadata.checkpoints
                .map(value => `${value}%`)
                .includes(row.checkpoint)
        ),
        "Checkpoint values are valid"
    );

    validate(
        predictions.every(row =>
            typeof row.model_score === "number" &&
            Number.isFinite(row.model_score) &&
            row.model_score >= 0 &&
            row.model_score <= 1
        ),
        "Model scores are between 0 and 1"
    );

    validate(
        predictions.every(row =>
            typeof row.participant_name === "string" &&
            row.participant_name.trim().length > 0
        ),
        "Participant names are available"
    );

    const groups = new Map();

    for (const row of predictions) {
        const key = `${row.year}-${row.checkpoint}`;

        if (!groups.has(key)) {
            groups.set(key, []);
        }

        groups.get(key).push(row);
    }

    validate(
        groups.size === 36,
        "All 36 test season checkpoints exist"
    );

    validate(
        [...groups.values()].every(rows =>
            rows.filter(row =>
                Number(row.predicted_champion) === 1
            ).length === 1
        ),
        "Exactly one predicted champion per checkpoint"
    );

    validate(
        [...groups.values()].every(rows =>
            rows.filter(row =>
                Number(row.champion) === 1
            ).length === 1
        ),
        "Exactly one actual champion per checkpoint"
    );

    validate(
        [...groups.values()].every(rows => {
            const sorted = [...rows].sort(
                (a, b) =>
                    a.prediction_rank - b.prediction_rank
            );

            return sorted.every(
                (row, index) =>
                    row.prediction_rank === index + 1
            );
        }),
        "Prediction rankings are consecutive"
    );

    validate(
        [...groups.values()].every(rows => {
            const sorted = [...rows].sort(
                (a, b) =>
                    a.prediction_rank - b.prediction_rank
            );

            return sorted.every(
                (row, index) =>
                    index === 0 ||
                    sorted[index - 1].model_score >=
                        row.model_score
            );
        }),
        "Rankings follow descending model scores"
    );

    validate(
        [...groups.values()].every(rows =>
            rows.some(row =>
                row.prediction_rank === 1 &&
                Number(row.predicted_champion) === 1
            )
        ),
        "Rank-one participant is the predicted champion"
    );

    validate(
        [...groups.values()].every(rows =>
            new Set(
                rows.map(row => row.participant_id)
            ).size === rows.length
        ),
        "No duplicate participants within checkpoints"
    );

    const featureImportance = readJSON(
        `${model}_feature_importance.json`
    );

    validate(
        featureImportance.length === 38,
        "Expected 38 predictive features"
    );

    validate(
        featureImportance.every(row =>
            typeof row.importance === "number" &&
            Number.isFinite(row.importance) &&
            row.importance >= 0
        ),
        "Feature importance scores are valid"
    );

    const tuning = readJSON(
        `${model}_tuning.json`
    );

    const expectedTuning =
        model === "random_forest" ? 18 : 8;

    validate(
        tuning.length === expectedTuning,
        `Expected ${expectedTuning} tuning experiments`
    );

    validate(
        tuning.every(row =>
            typeof row.validation_top1_accuracy === "number" &&
            row.validation_top1_accuracy >= 0 &&
            row.validation_top1_accuracy <= 1
        ),
        "Validation accuracy values are valid"
    );

    return groups;
}

try {
    console.log("GRID INTELLIGENCE DATA VALIDATION");
    console.log("================================");

    const metadata = readJSON("metadata.json");

    validate(
        metadata.series_id === "f1",
        "Formula 1 metadata identifier"
    );

    validate(
        metadata.dataset_start_year === 1950 &&
        metadata.dataset_end_year === 2024,
        "Historical dataset range is correct"
    );

    validate(
        metadata.test_start_year === 2013 &&
        metadata.test_end_year === 2024,
        "Test dataset range is correct"
    );

    validate(
        JSON.stringify(metadata.checkpoints) ===
        JSON.stringify([25, 50, 75]),
        "Expected championship checkpoints"
    );

    validate(
        metadata.models.includes("random_forest") &&
        metadata.models.includes("xgboost"),
        "Both machine learning models are available"
    );

    const modelComparison = readJSON(
        "model_comparison.json"
    );

    validate(
        modelComparison.length === 6,
        "Expected six model comparison records"
    );

    const checkpointAccuracy = readJSON(
        "checkpoint_accuracy_comparison.json"
    );

    validate(
        checkpointAccuracy.length === 9,
        "Expected nine checkpoint accuracy records"
    );

    for (const model of metadata.models) {
        const groups = validatePredictions(
            model,
            metadata
        );

        const correct = [...groups.values()].filter(
            rows => rows.some(row =>
                Number(row.predicted_champion) === 1 &&
                Number(row.champion) === 1
            )
        ).length;

        const calculatedAccuracy =
            correct / groups.size;

        const reportedMetrics = modelComparison.find(
            row =>
                row.model === model &&
                row.split === "test"
        );

        validate(
            reportedMetrics &&
            Math.abs(
                calculatedAccuracy -
                reportedMetrics.top1_accuracy
            ) < 0.000001,
            "Calculated Top-1 accuracy matches model report"
        );

        console.log(
            `Calculated Top-1 accuracy: ${
                (calculatedAccuracy * 100).toFixed(2)
            }%`
        );

        for (const checkpoint of metadata.checkpoints) {
            const label = `${checkpoint}%`;

            const checkpointGroups =
                [...groups.values()].filter(
                    rows => rows[0].checkpoint === label
                );

            const checkpointCorrect =
                checkpointGroups.filter(
                    rows => rows.some(row =>
                        Number(row.predicted_champion) === 1 &&
                        Number(row.champion) === 1
                    )
                ).length;

            const report = checkpointAccuracy.find(
                row =>
                    row.model === model &&
                    row.checkpoint === label
            );

            validate(
                report &&
                Number(report.correct) === checkpointCorrect &&
                Number(report.total) === checkpointGroups.length,
                `${label} checkpoint matches evaluation report`
            );
        }
    }

} catch (error) {
    console.error(`\nERROR: ${error.message}`);
    failed++;
}

console.log("\n================================");
console.log(`Passed: ${passed}`);
console.log(`Failed: ${failed}`);
console.log(`Total:  ${passed + failed}`);

if (failed > 0) {
    process.exitCode = 1;
    console.error("Data validation failed.");
} else {
    console.log("All data validation checks passed.");
}
