package ui;

import javax.swing.JButton;
import javax.swing.JFrame;
import java.awt.BorderLayout;
import java.awt.Dimension;

/**
 * Main application window for the random line chart.
 */
public class ChartFrame extends JFrame {

    private static final long serialVersionUID = 1L;

    private static final int MINIMUM_WIDTH = 300;
    private static final int MINIMUM_HEIGHT = 300;

    private final ChartPanel chartPanel;
    private final JButton redrawButton;

    public ChartFrame(int width, int height) {

        super("Random Line Chart");

        setLayout(new BorderLayout());

        chartPanel = new ChartPanel();
        redrawButton = new JButton("Redraw");

        redrawButton.setToolTipText(
                "Generate new random lines");

        redrawButton.addActionListener(
                e -> chartPanel.regenerateAndRepaint());

        add(chartPanel, BorderLayout.CENTER);
        add(redrawButton, BorderLayout.SOUTH);

        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);

        setMinimumSize(new Dimension(
                MINIMUM_WIDTH, MINIMUM_HEIGHT));

        setSize(width, height);
        setResizable(true);

        // Center the window on the screen.
        setLocationRelativeTo(null);
    }
}