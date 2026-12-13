import javax.swing.SwingUtilities;
import ui.ChartFrame;

/**
 * Entry point for the Random Line Chart Visualizer.
 */
public class Main {

    private static final int WINDOW_WIDTH = 400;
    private static final int WINDOW_HEIGHT = 424;

    public static void main(String[] args) {

        SwingUtilities.invokeLater(() -> {

            ChartFrame frame = new ChartFrame(
                    WINDOW_WIDTH, WINDOW_HEIGHT);

            frame.setVisible(true);
        });
    }
}