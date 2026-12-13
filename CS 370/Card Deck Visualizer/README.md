# Card Deck Visualizer

A self-contained Java Swing application that generates, displays, shuffles, and resets a standard 52-card playing deck using custom Java 2D graphics.

## Project Overview

Originally developed as a CS 370 laboratory assignment at California State University San Marcos, this project demonstrates object-oriented programming, graphical user interface development, event-driven programming, and software testing.

The original implementation relied on external playing card images. The refactored version generates playing cards programmatically, eliminating external image dependencies and improving portability, maintainability, and usability.

## Features

- Automatic generation of 52 unique playing cards
- Four standard suits and 13 ranks
- Custom card rendering using Java 2D
- Red and black suit coloring
- Rounded card borders and antialiased graphics
- Interactive deck shuffling
- Reset functionality
- Dynamic application status messages
- Responsive card scaling
- Card identification tooltips
- Automated deck validation tests
- No external libraries or image dependencies

## Technologies Used

| Technology | Purpose |
|---|---|
| Java | Core application development |
| Java Swing | Graphical user interface |
| Java 2D | Custom card rendering |
| Java Collections Framework | Deck storage and manipulation |
| Java Enums | Card suit and rank representation |
| Git | Version control |

## Project Structure

```text
Card Deck Visualizer/
├── model/
│   ├── Card.java
│   └── DeckData.java
├── ui/
│   ├── CardComponent.java
│   ├── DeckFrame.java
│   └── DeckPanel.java
├── test/
│   └── DeckDataTest.java
├── Main.java
└── README.md
```

## Application Architecture

The application separates data representation, deck management, graphical rendering, and user interaction.

| Component | Responsibility |
|---|---|
| Main.java | Launches the application on the Event Dispatch Thread |
| Card.java | Represents an immutable playing card |
| DeckData.java | Generates, stores, shuffles, and resets the deck |
| CardComponent.java | Renders individual playing cards |
| DeckPanel.java | Manages the card grid and graphical updates |
| DeckFrame.java | Manages the application window and user controls |
| DeckDataTest.java | Validates card and deck functionality |

## How It Works

### Deck Generation

The application generates a standard playing card deck by combining four suits with thirteen ranks.

- Hearts: 13 cards
- Diamonds: 13 cards
- Clubs: 13 cards
- Spades: 13 cards

This produces 52 unique playing cards in a predictable initial order.

### Card Rendering

Each playing card is rendered programmatically using Java 2D. The rendering process includes:

- Rounded rectangular card backgrounds
- Rank and suit labels
- Centered suit symbols
- Rotated corner labels
- Suit-specific coloring
- Antialiasing
- Proportional scaling

This approach removes the need for external image files.

### Deck Shuffling

The application uses `Collections.shuffle()` to randomize the order of the cards while preserving the original deck size and card identities.

A configurable random generator supports reproducible shuffling during automated testing.

### Reset Functionality

The Reset Deck button regenerates the original ordered deck.

### Event-Driven Programming

Swing action listeners handle user interactions, while the Event Dispatch Thread manages graphical interface initialization and updates.

## Getting Started

### Prerequisites

- Java Development Kit (JDK)
- Java 21 recommended
- A desktop environment supporting Java Swing
- PowerShell or another command-line terminal

No additional dependencies are required.

### Clone the Repository

```bash
git clone https://github.com/love24-code/projects.git
```

### Navigate to the Project

```powershell
cd "projects/CS 370/Card Deck Visualizer"
```

### Compile the Application

```powershell
$files = Get-ChildItem -Recurse -File -Filter "*.java"
javac -encoding UTF-8 -d out $files.FullName
```

### Run the Application

```powershell
java -cp out Main
```

## User Instructions

1. Launch the application.
2. View the complete deck of 52 playing cards.
3. Select **Shuffle Deck** to randomize the card order.
4. Select **Reset Deck** to restore the original order.
5. Hover over individual cards to view their identities.
6. Resize the application window to adjust the card display.

## Testing

The project includes a dependency-free automated test suite.

Run the tests using:

```powershell
java -cp out test.DeckDataTest
```

### Test Coverage

| Test | Validation |
|---|---|
| Deck Size | Exactly 52 cards |
| Card Uniqueness | No duplicate cards |
| Suit Distribution | 13 cards per suit |
| Rank Distribution | Four cards per rank |
| Shuffle Order | Order changes for a selected random seed |
| Shuffle Preservation | All original cards remain present |
| Reproducibility | Identical seeds produce identical shuffled orders |
| Reset Functionality | Original card order is restored |
| Encapsulation | External modification is prevented |
| Card Equality | Correct equality and hash code behavior |

## Software Engineering Principles

This project demonstrates:

- Object-oriented programming
- Encapsulation
- Abstraction
- Immutable data models
- Separation of concerns
- Modular software architecture
- Event-driven programming
- Custom graphical rendering
- Automated testing
- Reproducible randomization
- Resource management

## Refactoring Improvements

| Original Implementation | Refactored Implementation |
|---|---|
| External PNG image dependency | Programmatically generated cards |
| Swing labels stored in the data model | Independent Card objects |
| Mutable deck exposed externally | Unmodifiable deck snapshots |
| Hardcoded configuration values | Named constants |
| Basic shuffle interface | Shuffle and reset controls |
| Incorrect application title | Descriptive application title |
| Fixed-size card images | Proportional graphical scaling |
| No automated tests provided | Ten automated tests |

## Limitations

- Supports a standard 52-card deck without jokers.
- Uses minimalist card graphics rather than illustrated face cards.
- Requires a graphical desktop environment.
- Does not currently implement card game rules or multiplayer functionality.
- Automated tests validate deck logic rather than graphical rendering.

## Future Enhancements

- Additional card designs and themes
- Animated card shuffling
- Card dealing and drawing functionality
- Alternative shuffling algorithms
- Shuffle probability and statistical analysis
- Interactive card games
- Automated graphical interface testing
- Browser-based portfolio demonstration

## Academic Context

**Institution:** California State University San Marcos

**Course:** CS 370

**Assignment:** Lab 4

**Project Type:** Java GUI Application

This project was originally developed as coursework and subsequently refactored to improve software quality, portability, documentation, and maintainability while preserving its original educational objectives.

## Author

**Denay Stokely**

- GitHub: https://github.com/love24-code
- LinkedIn: https://www.linkedin.com/in/denay-stokely