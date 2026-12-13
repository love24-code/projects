package test;

import ui.GridRenderer;

import javax.swing.JFrame;
import javax.swing.JPanel;
import javax.swing.SwingUtilities;

import java.awt.Color;
import java.awt.Dimension;
import java.awt.Graphics;
import java.awt.Graphics2D;

/**
 * Visual test for grid rendering and resizing.
 */
public class GridRendererTest {

    public static void main(String[] args) {

        SwingUtilities.invokeLater(() -> {

            JFrame frame =
                    new JFrame("Grid Renderer Test");

            GridRenderer gridRenderer =
                    new GridRenderer();

            JPanel testPanel = new JPanel() {

                @Override
                protected void paintComponent(Graphics g) {

                    super.paintComponent(g);

                    Graphics2D g2d =
                            (Graphics2D) g.create();

                    try {
                        gridRenderer.drawGrid(
                                g2d,
                                getWidth(),
                                getHeight());

                        g2d.setColor(Color.RED);

                        g2d.drawString(
                                "Grid Renderer Test - 10x10 grid",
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
}