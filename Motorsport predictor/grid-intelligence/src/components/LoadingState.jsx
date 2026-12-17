
import {
    LoaderCircle,
    Flag
} from "lucide-react";

function LoadingState({
    title = "Loading Grid Intelligence",
    message = "Retrieving motorsport analytics and model predictions...",
    accentColor = "#E10600"
}) {
    return (
        <section
            className="loading-state"
            role="status"
            aria-live="polite"
            aria-busy="true"
        >

            {/* Loading animation */}
            <div className="loading-animation">

                <LoaderCircle
                    size={64}
                    className="loading-spinner"
                    style={{ color: accentColor }}
                    aria-hidden="true"
                />

                <Flag
                    size={24}
                    className="loading-center-icon"
                    style={{ color: accentColor }}
                    aria-hidden="true"
                />

            </div>

            {/* Loading information */}
            <div className="loading-content">

                <h2>{title}</h2>

                <p>{message}</p>

            </div>

            {/* Animated loading dots */}
            <div
                className="loading-dots"
                aria-hidden="true"
            >
                <span
                    style={{ backgroundColor: accentColor }}
                />

                <span
                    style={{ backgroundColor: accentColor }}
                />

                <span
                    style={{ backgroundColor: accentColor }}
                />
            </div>

        </section>
    );
}

export default LoadingState;
