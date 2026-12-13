package test;

import ui.LineRenderer;
import model.LineData;

import javax.swing.JFrame;
import javax.swing.JPanel;
import javax.swing.SwingUtilities;

import java.awt.Color;
import java.awt.Dimension;
import java.awt.Graphics;
import java.awt.Graphics2D;
import java.util.List;

/**
 * Visual test for line rendering and scaling.
 */
public class LineRendererTest {

    public static void main(String[] args) {

        SwingUtilities.invokeLater(() -> {

            JFrame frame =
                    new JFrame("Line Renderer Test");

            List<LineData> testLines = createTestLines();

            LineRenderer lineRenderer =
                    new LineRenderer();

            JPanel testPanel = new JPanel() {

                @Override
                protected void paintComponent(Graphics g) {

                    super.paintComponent(g);

                    Graphics2D g2d =
                            (Graphics2D) g.create();

                    try {
                        lineRenderer.drawLines(
                                g2d,
                                testLines,
                                getWidth(),
                                getHeight());

                        g2d.setColor(Color.BLACK);

                        g2d.drawString(
                                "Line Renderer Test - Resize to see scaling!",
                                10, 20);

                    } finally {
                        g2d.dispose();
                    }
                }
            };

            testPanel.setBackground(Color.LIGHT_GRAY);

            testPanel.setPreferredSize(
                    new Dimension(400, 400));

            frame.add(testPanel);

            frame.pack();

            frame.setDefaultCloseOperation(
                    JFrame.EXIT_ON_CLOSE);

            frame.setLocationRelativeTo(null);
            frame.setVisible(true);
        });
    }

    private static List<LineData> createTestLines() {

        return List.of(
                new LineData(1.0, 2, Color.RED),
                new LineData(2.5, 4, Color.GREEN),
                new LineData(4.0, 6, Color.BLUE),
                new LineData(5.5, 3, Color.YELLOW),
                new LineData(7.0, 5, Color.MAGENTA)
        );
    }
}