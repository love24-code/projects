package ui;

import javax.swing.BorderFactory;
import javax.swing.JButton;
import javax.swing.JFrame;
import javax.swing.JLabel;
import javax.swing.JPanel;

import java.awt.BorderLayout;
import java.awt.Dimension;
import java.awt.FlowLayout;

public class DeckFrame extends JFrame {

    private static final long serialVersionUID = 1L;

    private static final String TITLE =
            "Card Deck Visualizer";

    private static final int MIN_WIDTH = 800;
    private static final int MIN_HEIGHT = 450;

    private final DeckPanel deckPanel;
    private final JButton shuffleButton;
    private final JButton resetButton;
    private final JLabel statusLabel;

    public DeckFrame(int width, int height) {
        super(TITLE);

        setLayout(new BorderLayout());

        deckPanel = new DeckPanel();

        shuffleButton = new JButton("Shuffle Deck");
        resetButton = new JButton("Reset Deck");

        statusLabel = new JLabel(
                "Total cards: " + deckPanel.getCardCount()
        );

        shuffleButton.setToolTipText(
                "Randomize the order of all 52 cards"
        );

        resetButton.setToolTipText(
                "Restore the original card order"
        );

        shuffleButton.addActionListener(e -> {
            deckPanel.shuffleAndRedrawDeck();

            statusLabel.setText(
                    "Deck shuffled | Total cards: "
                    + deckPanel.getCardCount()
            );
        });

        resetButton.addActionListener(e -> {
            deckPanel.resetAndRedrawDeck();

            statusLabel.setText(
                    "Deck reset | Total cards: "
                    + deckPanel.getCardCount()
            );
        });

        JPanel controlPanel = new JPanel(
                new FlowLayout(FlowLayout.CENTER, 15, 10)
        );

        controlPanel.setBorder(
                BorderFactory.createEmptyBorder(5, 5, 5, 5)
        );

        controlPanel.add(shuffleButton);
        controlPanel.add(resetButton);

        JPanel statusPanel = new JPanel(
                new FlowLayout(FlowLayout.LEFT)
        );

        statusPanel.add(statusLabel);

        JPanel bottomPanel = new JPanel(
                new BorderLayout()
        );

        bottomPanel.add(
                controlPanel,
                BorderLayout.CENTER
        );

        bottomPanel.add(
                statusPanel,
                BorderLayout.SOUTH
        );

        add(deckPanel, BorderLayout.CENTER);
        add(bottomPanel, BorderLayout.SOUTH);

        setSize(width, height);

        setMinimumSize(
                new Dimension(MIN_WIDTH, MIN_HEIGHT)
        );

        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);

        setLocationRelativeTo(null);
    }
}