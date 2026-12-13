package ui;

import java.awt.Color;
import java.awt.BasicStroke;
import java.awt.Graphics2D;
import java.awt.geom.Line2D;

/**
 * Renders a responsive 10x10 grid.
 */
public class GridRenderer {

    private static final int GRID_DIVISIONS = 10;
    private static final float GRID_THICKNESS = 1.0f;
    private static final Color GRID_COLOR = Color.BLACK;

    /**
     * Draws the grid based on the current panel dimensions.
     */
    public void drawGrid(Graphics2D g2d, int width, int height) {

        if (width <= 0 || height <= 0) {
            return;
        }

        Graphics2D graphics = (Graphics2D) g2d.create();

        try {
            graphics.setColor(GRID_COLOR);
            graphics.setStroke(new BasicStroke(GRID_THICKNESS));

            double cellWidth = (double) width / GRID_DIVISIONS;
            double cellHeight = (double) height / GRID_DIVISIONS;

            for (int i = 0; i <= GRID_DIVISIONS; i++) {

                double x = cellWidth * i;
                double y = cellHeight * i;

                // Draw horizontal grid line.
                graphics.draw(
                        new Line2D.Double(0, y, width, y));

                // Draw vertical grid line.
                graphics.draw(
                        new Line2D.Double(x, 0, x, height));
            }

        } finally {
            graphics.dispose();
        }
    }
}