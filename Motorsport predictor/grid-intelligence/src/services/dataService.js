
const DATA_ROOT = `${import.meta.env.BASE_URL}data`;

// Load a JSON file for a specific motorsport
async function fetchJSON(seriesId, filename) {
    const url = `${DATA_ROOT}/${seriesId}/${filename}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(
            `Failed to load ${filename}: ${response.status}`
        );
    }

    return response.json();
}

// Load motorsport metadata
export function getMetadata(seriesId) {
    return fetchJSON(seriesId, "metadata.json");
}

// Load championship predictions
export function getPredictions(seriesId, model) {
    return fetchJSON(
        seriesId,
        `${model}_predictions.json`
    );
}

// Load model evaluation metrics
export function getModelComparison(seriesId) {
    return fetchJSON(
        seriesId,
        "model_comparison.json"
    );
}

// Load accuracy by season checkpoint
export function getCheckpointAccuracy(seriesId) {
    return fetchJSON(
        seriesId,
        "checkpoint_accuracy_comparison.json"
    );
}

// Load feature importance
export function getFeatureImportance(seriesId, model) {
    return fetchJSON(
        seriesId,
        `${model}_feature_importance.json`
    );
}

// Load hyperparameter tuning results
export function getModelTuning(seriesId, model) {
    return fetchJSON(
        seriesId,
        `${model}_tuning.json`
    );
}

// Load all dashboard data
export async function getDashboardData(
    seriesId,
    model = "random_forest"
) {
    const [
        metadata,
        predictions,
        modelComparison,
        checkpointAccuracy,
        featureImportance,
        modelTuning
    ] = await Promise.all([
        getMetadata(seriesId),
        getPredictions(seriesId, model),
        getModelComparison(seriesId),
        getCheckpointAccuracy(seriesId),
        getFeatureImportance(seriesId, model),
        getModelTuning(seriesId, model)
    ]);

    return {
        metadata,
        predictions,
        modelComparison,
        checkpointAccuracy,
        featureImportance,
        modelTuning
    };
}
