package ui;

import model.LineData;

import java.awt.Graphics2D;
import java.awt.BasicStroke;
import java.awt.RenderingHints;
import java.awt.geom.Line2D;
import java.util.List;

/**
 * Renders vertical lines using grid-based coordinates.
 */
public class LineRenderer {

    private static final float LINE_THICKNESS = 10.0f;

    /**
     * Converts grid coordinates to pixel positions
     * and renders each line.
     */
    public void drawLines(
            Graphics2D g2d,
            List<LineData> lines,
            int width,
            int height) {

        if (lines == null || lines.isEmpty()
                || width <= 0 || height <= 0) {
            return;
        }

        Graphics2D graphics = (Graphics2D) g2d.create();

        try {
            graphics.setRenderingHint(
                    RenderingHints.KEY_ANTIALIASING,
                    RenderingHints.VALUE_ANTIALIAS_ON
            );

            graphics.setStroke(
                    new BasicStroke(LINE_THICKNESS));

            for (LineData line : lines) {

                double x = line.getX(width);
                double y1 = line.getY1(
                        height, LINE_THICKNESS);
                double y2 = line.getY2(
                        height, LINE_THICKNESS);

                graphics.setColor(line.getColor());

                graphics.draw(
                        new Line2D.Double(x, y1, x, y2));
            }

        } finally {
            graphics.dispose();
        }
    }
}