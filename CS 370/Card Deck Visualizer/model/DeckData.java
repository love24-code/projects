package model;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Objects;
import java.util.Random;

public class DeckData {

    public static final int DECK_SIZE = 52;

    private final List<Card> deck;
    private final Random random;

    public DeckData() {
        this(new Random());
    }

    public DeckData(Random random) {
        this.random = Objects.requireNonNull(random);
        this.deck = new ArrayList<>(DECK_SIZE);

        generateDeck();
    }

    private void generateDeck() {
        deck.clear();

        for (Card.Suit suit : Card.Suit.values()) {
            for (Card.Rank rank : Card.Rank.values()) {
                deck.add(new Card(suit, rank));
            }
        }
    }

    public List<Card> getDeck() {
        return Collections.unmodifiableList(
                new ArrayList<>(deck)
        );
    }

    public void shuffleDeck() {
        Collections.shuffle(deck, random);
    }

    public int getDeckSize() {
        return deck.size();
    }

    public void resetDeck() {
        generateDeck();
    }
}