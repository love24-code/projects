package generator;

import model.LineData;
import java.awt.Color;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.Random;

/**
 * Generates randomized line data for the chart.
 */
public class LineGenerator {

    private static final int NUMBER_OF_LINES = 12;
    private static final int MAX_GRID_CELLS = 9;

    private static final double FIRST_COLUMN = 1.0;
    private static final double LAST_COLUMN = 9.0;

    private static final int RGB_RANGE = 256;

    private final Random random;

    // Default constructor.
    public LineGenerator() {
        this(new Random());
    }

    // Allows controlled random generation for testing.
    public LineGenerator(Random random) {
        this.random = Objects.requireNonNull(
                random, "Random generator cannot be null.");
    }

    /**
     * Generates lines using grid coordinates.
     */
    public List<LineData> generateLines() {

        List<LineData> lines = new ArrayList<>(NUMBER_OF_LINES);

        double spacing = (LAST_COLUMN - FIRST_COLUMN)
                / (NUMBER_OF_LINES - 1);

        for (int i = 0; i < NUMBER_OF_LINES; i++) {

            double columnIndex = FIRST_COLUMN + i * spacing;

            int heightInCells = 1
                    + random.nextInt(MAX_GRID_CELLS);

            Color color = generateRandomColor();

            lines.add(new LineData(
                    columnIndex,
                    heightInCells,
                    color
            ));
        }

        return lines;
    }

    /**
     * Generates a random RGB color.
     */
    private Color generateRandomColor() {

        return new Color(
                random.nextInt(RGB_RANGE),
                random.nextInt(RGB_RANGE),
                random.nextInt(RGB_RANGE)
        );
    }
}