package ui;

import model.Card;

import javax.swing.JComponent;
import java.awt.Color;
import java.awt.Dimension;
import java.awt.Font;
import java.awt.FontMetrics;
import java.awt.Graphics;
import java.awt.Graphics2D;
import java.awt.RenderingHints;
import java.util.Objects;

public class CardComponent extends JComponent {

    private static final long serialVersionUID = 1L;

    private static final int CARD_WIDTH = 60;
    private static final int CARD_HEIGHT = 90;
    private static final int CORNER_RADIUS = 10;

    private static final Color RED_SUIT =
            new Color(190, 30, 45);

    private final Card card;

    public CardComponent(Card card) {
        this.card = Objects.requireNonNull(card);

        setPreferredSize(
                new Dimension(CARD_WIDTH, CARD_HEIGHT)
        );

        setToolTipText(
                card.getRank().name() + " of "
                + card.getSuit().name()
        );
    }

    @Override
    protected void paintComponent(Graphics g) {
        super.paintComponent(g);

        Graphics2D g2 = (Graphics2D) g.create();

        try {
            g2.setRenderingHint(
                    RenderingHints.KEY_ANTIALIASING,
                    RenderingHints.VALUE_ANTIALIAS_ON
            );

            g2.setRenderingHint(
                    RenderingHints.KEY_TEXT_ANTIALIASING,
                    RenderingHints.VALUE_TEXT_ANTIALIAS_ON
            );

            double scale = Math.min(
                    (getWidth() - 4.0) / CARD_WIDTH,
                    (getHeight() - 4.0) / CARD_HEIGHT
            );

            if (scale <= 0) {
                return;
            }

            double x = (getWidth() - CARD_WIDTH * scale) / 2;
            double y = (getHeight() - CARD_HEIGHT * scale) / 2;

            g2.translate(x, y);
            g2.scale(scale, scale);

            drawCardBackground(g2);
            drawCardDetails(g2);

        } finally {
            g2.dispose();
        }
    }

    private void drawCardBackground(Graphics2D g2) {
        g2.setColor(Color.WHITE);

        g2.fillRoundRect(
                0, 0,
                CARD_WIDTH, CARD_HEIGHT,
                CORNER_RADIUS, CORNER_RADIUS
        );

        g2.setColor(Color.LIGHT_GRAY);

        g2.drawRoundRect(
                0, 0,
                CARD_WIDTH, CARD_HEIGHT,
                CORNER_RADIUS, CORNER_RADIUS
        );
    }

    private void drawCardDetails(Graphics2D g2) {
        String rank = card.getRank().getLabel();
        String suit = card.getSuit().getSymbol();

        g2.setColor(
                card.getSuit().isRed()
                        ? RED_SUIT
                        : Color.BLACK
        );

        Font cornerFont = new Font(
                Font.SANS_SERIF, Font.BOLD, 12
        );

        // Top-left rank and suit
        g2.setFont(cornerFont);
        g2.drawString(rank, 6, 14);
        g2.drawString(suit, 6, 27);

        // Large center suit
        g2.setFont(
                new Font(Font.SANS_SERIF, Font.BOLD, 32)
        );

        FontMetrics metrics = g2.getFontMetrics();

        int centerX =
                (CARD_WIDTH - metrics.stringWidth(suit)) / 2;

        int centerY =
                (CARD_HEIGHT - metrics.getHeight()) / 2
                + metrics.getAscent();

        g2.drawString(suit, centerX, centerY);

        // Rotated bottom-right rank and suit
        Graphics2D rotated = (Graphics2D) g2.create();

        try {
            rotated.translate(CARD_WIDTH, CARD_HEIGHT);
            rotated.rotate(Math.PI);

            rotated.setFont(cornerFont);
            rotated.drawString(rank, 6, 14);
            rotated.drawString(suit, 6, 27);

        } finally {
            rotated.dispose();
        }
    }
}