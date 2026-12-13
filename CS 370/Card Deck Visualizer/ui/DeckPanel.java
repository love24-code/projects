package ui;

import model.Card;
import model.DeckData;

import javax.swing.BorderFactory;
import javax.swing.JPanel;
import java.awt.Color;
import java.awt.GridLayout;

public class DeckPanel extends JPanel {

    private static final long serialVersionUID = 1L;

    private static final int COLUMNS = 13;
    private static final int HORIZONTAL_GAP = 5;
    private static final int VERTICAL_GAP = 10;
    private static final int PADDING = 15;

    private static final Color TABLE_COLOR =
            new Color(0, 81, 44);

    private final DeckData deck;

    public DeckPanel() {
        deck = new DeckData();

        setBackground(TABLE_COLOR);

        setLayout(new GridLayout(
                0,
                COLUMNS,
                HORIZONTAL_GAP,
                VERTICAL_GAP
        ));

        setBorder(BorderFactory.createEmptyBorder(
                PADDING,
                PADDING,
                PADDING,
                PADDING
        ));

        drawDeck();
    }

    private void drawDeck() {
        removeAll();

        for (Card card : deck.getDeck()) {
            add(new CardComponent(card));
        }

        revalidate();
        repaint();
    }

    public void shuffleAndRedrawDeck() {
        deck.shuffleDeck();
        drawDeck();
    }

    public void resetAndRedrawDeck() {
        deck.resetDeck();
        drawDeck();
    }

    public int getCardCount() {
        return deck.getDeckSize();
    }
}