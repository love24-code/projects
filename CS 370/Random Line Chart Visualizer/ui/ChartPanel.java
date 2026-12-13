package ui;

import generator.LineGenerator;
import model.LineData;

import javax.swing.JPanel;
import java.awt.Color;
import java.awt.Graphics;
import java.awt.Graphics2D;
import java.util.List;

/**
 * Displays the grid and randomly generated vertical lines.
 */
public class ChartPanel extends JPanel {

    private static final long serialVersionUID = 1L;

    private final GridRenderer gridRenderer;
    private final LineRenderer lineRenderer;
    private final LineGenerator lineGenerator;

    private List<LineData> lines;

    public ChartPanel() {

        setBackground(Color.LIGHT_GRAY);

        gridRenderer = new GridRenderer();
        lineRenderer = new LineRenderer();
        lineGenerator = new LineGenerator();

        regenerateLines();
    }

    /**
     * Paints the grid and generated lines.
     */
    @Override
    protected void paintComponent(Graphics g) {

        super.paintComponent(g);

        Graphics2D g2d = (Graphics2D) g.create();

        try {
            int width = getWidth();
            int height = getHeight();

            gridRenderer.drawGrid(g2d, width, height);

            lineRenderer.drawLines(
                    g2d, lines, width, height);

        } finally {
            g2d.dispose();
        }
    }

    /**
     * Generates new line data and refreshes the display.
     */
    public void regenerateAndRepaint() {

        regenerateLines();
        repaint();
    }

    /**
     * Updates the stored line data.
     */
    private void regenerateLines() {

        lines = lineGenerator.generateLines();
    }
}