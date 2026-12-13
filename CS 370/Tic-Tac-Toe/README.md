# Tic-Tac-Toe

A console-based, two-player Tic-Tac-Toe game developed in Java that demonstrates object-oriented programming, game-state management, input validation, and control flow.

## Project Overview

Originally developed as a CS 370 coursework project at California State University San Marcos, this application allows two players to compete on a standard 3×3 Tic-Tac-Toe board.

The application was subsequently refactored to improve code readability, maintainability, error handling, and user experience while preserving its original educational objectives.

## Features

- Two-player gameplay
- Interactive 3×3 game board
- Automatic player switching
- Horizontal, vertical, and diagonal win detection
- Draw detection
- Game-state management
- Input validation and error handling
- Occupied-square detection
- Labeled row and column coordinates
- Replay and reset functionality
- No external dependencies

## Technologies Used

| Technology | Purpose |
|---|---|
| Java | Application development |
| Java Scanner | Console input handling |
| Java Arrays | Board representation and initialization |
| Java Enums | Game-state representation |
| Git | Version control |

## Project Structure

```text
Tic-Tac-Toe/
├── TicTacToe.java
└── README.md
```

## Game Logic

The game uses a two-dimensional character array to represent the board. Players alternate between X and O until a winning combination is detected or all nine squares are occupied.

An enumeration represents the three possible game states:

- `WIN`: A player completes a winning combination.
- `DRAW`: All squares are occupied without a winner.
- `CONTINUE`: The game remains active.

The application checks all eight possible winning combinations, including three rows, three columns, and two diagonals.

## Example Gameplay

```text
========== TIC-TAC-TOE ==========

        0      1      2
     +------+------+------+
  0  |  X   |  X   |  X   |
     +------+------+------+
  1  |  O   |  O   |      |
     +------+------+------+
  2  |      |      |      |
     +------+------+------+

Player X wins!
Play again? (Y/N):
```

## Getting Started

### Prerequisites

- Java Development Kit (JDK)
- Java 21 recommended
- Command-line terminal

### Clone the Repository

```bash
git clone https://github.com/love24-code/projects.git
```

### Navigate to the Project

```powershell
cd "projects/CS 370/Tic-Tac-Toe"
```

### Compile

```powershell
javac -d out TicTacToe.java
```

### Run

```powershell
java -cp out TicTacToe
```

## How to Play

1. Player X begins the game.
2. Enter a row and column between 0 and 2.
3. Players alternate turns.
4. The first player to complete a row, column, or diagonal wins.
5. If all squares are occupied without a winner, the game ends in a draw.
6. Enter Y to play again or N to exit.

## Refactoring Improvements

| Original Implementation | Refactored Implementation |
|---|---|
| Hardcoded board dimensions | Named constants |
| Basic coordinate validation | Comprehensive input validation |
| Non-numeric input could terminate the game | Exception handling |
| Unlabeled game board | Row and column labels |
| Game status managed by the console loop | Internal game-state management |
| Winner inferred from current player | Dedicated winner tracking |
| Moves possible after game completion | Completed-game protection |
| Single-game execution | Replay and reset functionality |

## Software Engineering Concepts

- Object-oriented programming
- Encapsulation
- Enumerations
- Multidimensional arrays
- Exception handling
- State management
- Input validation
- Conditional logic
- Resource management

## Limitations

- Supports local two-player gameplay only.
- Uses a fixed 3×3 board.
- Requires a command-line interface.
- Does not include an automated test suite.
- Does not currently support computer-controlled opponents.

## Future Enhancements

A separate advanced portfolio version may include:

- Artificial intelligence opponents
- Minimax algorithm
- Alpha-beta pruning
- Multiple difficulty levels
- Graphical user interface
- Game statistics and score tracking
- Automated unit testing
- Interactive browser-based gameplay

## Academic Context

**Institution:** California State University San Marcos

**Course:** CS 370

**Project Type:** Java Console Application

This project preserves the original coursework objectives while incorporating improvements in software quality, reliability, and usability.

## Author

**Denay Stokely**

- GitHub: https://github.com/love24-code
- LinkedIn: https://www.linkedin.com/in/denay-stokely