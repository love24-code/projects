package test;

import model.Card;
import model.DeckData;

import java.util.HashSet;
import java.util.List;
import java.util.Random;

public final class DeckDataTest {

    private static int passed = 0;

    public static void main(String[] args) {

        System.out.println("Running DeckData tests...");
        System.out.println("-------------------------");

        testDeckSize();
        testUniqueCards();
        testSuitDistribution();
        testRankDistribution();
        testShuffle();
        testShufflePreservesCards();
        testReproducibleShuffle();
        testResetDeck();
        testUnmodifiableDeck();
        testCardEquality();

        System.out.println("-------------------------");
        System.out.println("Tests passed: " + passed + "/10");
        System.out.println("All tests passed successfully.");
    }

    private static void check(boolean condition, String message) {

        if (!condition) {
            throw new AssertionError(message);
        }
    }

    private static void pass(String testName) {
        passed++;
        System.out.println("[PASS] " + testName);
    }

    private static void testDeckSize() {

        DeckData deck = new DeckData();

        check(deck.getDeckSize() == 52,
                "Deck must contain 52 cards.");

        pass("Deck size");
    }

    private static void testUniqueCards() {

        DeckData deck = new DeckData();

        HashSet<Card> uniqueCards =
                new HashSet<>(deck.getDeck());

        check(uniqueCards.size() == 52,
                "Deck must contain 52 unique cards.");

        pass("Card uniqueness");
    }

    private static void testSuitDistribution() {

        DeckData deck = new DeckData();

        for (Card.Suit suit : Card.Suit.values()) {

            long count = deck.getDeck()
                    .stream()
                    .filter(card -> card.getSuit() == suit)
                    .count();

            check(count == 13,
                    "Each suit must contain 13 cards.");
        }

        pass("Suit distribution");
    }

    private static void testRankDistribution() {

        DeckData deck = new DeckData();

        for (Card.Rank rank : Card.Rank.values()) {

            long count = deck.getDeck()
                    .stream()
                    .filter(card -> card.getRank() == rank)
                    .count();

            check(count == 4,
                    "Each rank must appear four times.");
        }

        pass("Rank distribution");
    }

    private static void testShuffle() {

        DeckData deck = new DeckData(new Random(42));

        List<Card> original = deck.getDeck();

        deck.shuffleDeck();

        check(!original.equals(deck.getDeck()),
                "Shuffle should change the card order "
                + "for the selected test seed.");

        pass("Shuffle changes order");
    }

    private static void testShufflePreservesCards() {

        DeckData deck = new DeckData();

        HashSet<Card> original =
                new HashSet<>(deck.getDeck());

        deck.shuffleDeck();

        HashSet<Card> shuffled =
                new HashSet<>(deck.getDeck());

        check(original.equals(shuffled),
                "Shuffle must preserve every card.");

        check(deck.getDeckSize() == 52,
                "Shuffle must preserve deck size.");

        pass("Shuffle preserves cards");
    }

    private static void testReproducibleShuffle() {

        DeckData first =
                new DeckData(new Random(42));

        DeckData second =
                new DeckData(new Random(42));

        first.shuffleDeck();
        second.shuffleDeck();

        check(first.getDeck().equals(second.getDeck()),
                "Identical seeds must produce identical orders.");

        pass("Reproducible shuffle");
    }

    private static void testResetDeck() {

        DeckData deck = new DeckData(new Random(42));

        List<Card> original = deck.getDeck();

        deck.shuffleDeck();
        deck.resetDeck();

        check(original.equals(deck.getDeck()),
                "Reset must restore the original order.");

        pass("Reset deck");
    }

    private static void testUnmodifiableDeck() {

        DeckData deck = new DeckData();

        List<Card> cards = deck.getDeck();

        boolean modificationBlocked = false;

        try {
            cards.clear();
        } catch (UnsupportedOperationException e) {
            modificationBlocked = true;
        }

        check(modificationBlocked,
                "Returned deck must be unmodifiable.");

        check(deck.getDeckSize() == 52,
                "Internal deck must remain unchanged.");

        pass("Deck encapsulation");
    }

    private static void testCardEquality() {

        Card first = new Card(
                Card.Suit.HEARTS,
                Card.Rank.ACE
        );

        Card second = new Card(
                Card.Suit.HEARTS,
                Card.Rank.ACE
        );

        Card different = new Card(
                Card.Suit.SPADES,
                Card.Rank.ACE
        );

        check(first.equals(second),
                "Equivalent cards must be equal.");

        check(first.hashCode() == second.hashCode(),
                "Equal cards must have equal hash codes.");

        check(!first.equals(different),
                "Different cards must not be equal.");

        pass("Card equality and hash code");
    }
}