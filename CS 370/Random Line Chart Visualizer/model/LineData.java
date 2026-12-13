package model;

import java.awt.Color;
import java.util.Objects;

/**
 * Stores immutable line data in grid coordinates.
 */
public class LineData {

    private static final int GRID_DIVISIONS = 10;

    private final double columnIndex;
    private final int heightInCells;
    private final Color color;

    public LineData(double columnIndex, int heightInCells, Color color) {

        if (!Double.isFinite(columnIndex)
                || columnIndex < 0
                || columnIndex > GRID_DIVISIONS) {
            throw new IllegalArgumentException(
                    "Column index must be between 0 and 10.");
        }

        if (heightInCells < 1 || heightInCells >= GRID_DIVISIONS) {
            throw new IllegalArgumentException(
                    "Line height must be between 1 and 9 cells.");
        }

        this.columnIndex = columnIndex;
        this.heightInCells = heightInCells;
        this.color = Objects.requireNonNull(color, "Color cannot be null.");
    }

    public double getColumnIndex() {
        return columnIndex;
    }

    public int getHeightInCells() {
        return heightInCells;
    }

    public Color getColor() {
        return color;
    }

    /**
     * Converts the horizontal grid position to pixels.
     */
    public double getX(int panelWidth) {
        double cellWidth = (double) panelWidth / GRID_DIVISIONS;

        return columnIndex * cellWidth;
    }

    /**
     * Calculates the bottom endpoint of the line.
     */
    public double getY1(int panelHeight, float lineThickness) {
        return panelHeight - lineThickness / 2.0;
    }

    /**
     * Calculates the top endpoint of the line.
     */
    public double getY2(int panelHeight, float lineThickness) {
        double cellHeight = (double) panelHeight / GRID_DIVISIONS;
        double lineHeight = heightInCells * cellHeight;

        return getY1(panelHeight, lineThickness) - lineHeight;
    }
}