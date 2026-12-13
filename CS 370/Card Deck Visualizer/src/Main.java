import javax.swing.SwingUtilities;
import ui.DeckFrame;

public final class Main {

    private static final int WINDOW_WIDTH = 1000;
    private static final int WINDOW_HEIGHT = 624;

    private Main() {
        // Prevent instantiation of the entry point class.
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {

            DeckFrame frame = new DeckFrame(
                    WINDOW_WIDTH,
                    WINDOW_HEIGHT
            );

            frame.setVisible(true);
        });
    }
}