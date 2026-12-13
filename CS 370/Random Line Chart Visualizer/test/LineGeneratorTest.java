package test;

import generator.LineGenerator;
import model.LineData;

import java.util.List;
import java.util.Random;

/**
 * Tests randomized line generation.
 */
public class LineGeneratorTest {

    private static final int EXPECTED_LINES = 12;
    private static final long RANDOM_SEED = 42;
    private static final double TOLERANCE = 0.000001;

    public static void main(String[] args) {

        System.out.println("=== Line Generator Test ===\n");

        LineGenerator generator =
                new LineGenerator(new Random(RANDOM_SEED));

        List<LineData> lines = generator.generateLines();

        // Test 1: Number of generated lines.
        check(lines.size() == EXPECTED_LINES,
                "Incorrect number of lines.");

        System.out.println("PASS: Line count");

        // Test 2: Column positions and spacing.
        for (int i = 0; i < lines.size(); i++) {

            double expectedColumn =
                    1.0 + i * 8.0 / (EXPECTED_LINES - 1);

            check(Math.abs(lines.get(i).getColumnIndex()
                    - expectedColumn) < TOLERANCE,
                    "Incorrect column position.");
        }

        System.out.println("PASS: Column positions");

        // Test 3: Height range.
        for (LineData line : lines) {

            check(line.getHeightInCells() >= 1
                    && line.getHeightInCells() <= 9,
                    "Invalid line height.");
        }

        System.out.println("PASS: Height range");

        // Test 4: Color validation.
        for (LineData line : lines) {

            check(line.getColor() != null,
                    "Line color cannot be null.");
        }

        System.out.println("PASS: Color validation");

        // Test 5: Reproducibility.
        LineGenerator secondGenerator =
                new LineGenerator(new Random(RANDOM_SEED));

        List<LineData> secondLines =
                secondGenerator.generateLines();

        check(secondLines.size() == lines.size(),
                "Generated line counts do not match.");

        for (int i = 0; i < lines.size(); i++) {

            LineData first = lines.get(i);
            LineData second = secondLines.get(i);

            check(
                    Math.abs(first.getColumnIndex()
                            - second.getColumnIndex()) < TOLERANCE
                    && first.getHeightInCells()
                            == second.getHeightInCells()
                    && first.getColor().equals(second.getColor()),
                    "Seeded generation is not reproducible."
            );
        }

        System.out.println("PASS: Reproducibility");

        // Display generated data.
        System.out.println("\nGenerated Lines:");

        for (int i = 0; i < lines.size(); i++) {

            LineData line = lines.get(i);

            System.out.printf(
                    "Line %2d: column=%.2f, height=%d, "
                    + "color=rgb(%d,%d,%d)%n",
                    i + 1,
                    line.getColumnIndex(),
                    line.getHeightInCells(),
                    line.getColor().getRed(),
                    line.getColor().getGreen(),
                    line.getColor().getBlue()
            );
        }

        System.out.println("\nAll 5 tests passed.");
    }

    private static void check(
            boolean condition, String message) {

        if (!condition) {
            throw new AssertionError(message);
        }
    }
}