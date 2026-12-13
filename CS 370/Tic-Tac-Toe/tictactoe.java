import java.util.Arrays;
import java.util.Scanner;

public class TicTacToe {

    private static final int BOARD_SIZE = 3;
    private static final char EMPTY = ' ';
    private static final char PLAYER_X = 'X';
    private static final char PLAYER_O = 'O';

    public enum GameStatus {
        WIN, DRAW, CONTINUE
    }

    private final char[][] board;
    private char currentPlayer;
    private char winner;
    private GameStatus status;

    public TicTacToe() {
        board = new char[BOARD_SIZE][BOARD_SIZE];
        resetGame();
    }

    // Initialize or reset the game.
    public void resetGame() {
        for (char[] row : board) {
            Arrays.fill(row, EMPTY);
        }

        currentPlayer = PLAYER_X;
        winner = EMPTY;
        status = GameStatus.CONTINUE;
    }

    // Display the current board.
    public void printBoard() {
        System.out.println(" _______________________ ");

        for (int i = 0; i < BOARD_SIZE; i++) {
            System.out.println("|       |       |       |");

            System.out.printf(
                    "|   %c   |   %c   |   %c   |%n",
                    board[i][0],
                    board[i][1],
                    board[i][2]
            );

            System.out.println("|_______|_______|_______|");
        }
    }

    // Validate board coordinates.
    private boolean isValidPosition(int row, int col) {
        return row >= 0 && row < BOARD_SIZE
                && col >= 0 && col < BOARD_SIZE;
    }

    // Make a move and update the game state.
    public boolean makeMove(int row, int col) {

        if (status != GameStatus.CONTINUE) {
            return false;
        }

        if (!isValidPosition(row, col)) {
            return false;
        }

        if (board[row][col] != EMPTY) {
            return false;
        }

        board[row][col] = currentPlayer;

        if (checkWin(currentPlayer)) {
            winner = currentPlayer;
            status = GameStatus.WIN;
        } else if (isBoardFull()) {
            status = GameStatus.DRAW;
        } else {
            switchPlayer();
        }

        return true;
    }

    // Return the current game status.
    public GameStatus checkGameStatus() {
        return status;
    }

    // Check whether the specified player has won.
    private boolean checkWin(char player) {

        // Check rows and columns.
        for (int i = 0; i < BOARD_SIZE; i++) {

            if (board[i][0] == player
                    && board[i][1] == player
                    && board[i][2] == player) {
                return true;
            }

            if (board[0][i] == player
                    && board[1][i] == player
                    && board[2][i] == player) {
                return true;
            }
        }

        // Check the main diagonal.
        if (board[0][0] == player
                && board[1][1] == player
                && board[2][2] == player) {
            return true;
        }

        // Check the opposite diagonal.
        return board[0][2] == player
                && board[1][1] == player
                && board[2][0] == player;
    }

    // Check whether every square is occupied.
    private boolean isBoardFull() {
        for (char[] row : board) {
            for (char cell : row) {
                if (cell == EMPTY) {
                    return false;
                }
            }
        }

        return true;
    }

    // Switch between players.
    private void switchPlayer() {
        currentPlayer = (currentPlayer == PLAYER_X)
                ? PLAYER_O
                : PLAYER_X;
    }

    // Return the current player.
    public char getCurrentPlayer() {
        return currentPlayer;
    }

    // Return the winning player.
    public char getWinner() {
        return winner;
    }

    // Return the value of a board square.
    public char getCell(int row, int col) {
        if (!isValidPosition(row, col)) {
            throw new IndexOutOfBoundsException(
                    "Invalid board coordinates."
            );
        }

        return board[row][col];
    }

    // Return the board dimensions.
    public int getBoardSize() {
        return BOARD_SIZE;
    }

    // Read and validate a board coordinate.
private Integer readCoordinate(Scanner scanner, String prompt) {

    while (true) {

        System.out.print(prompt);

        if (!scanner.hasNextLine()) {
            return null;
        }

        String input = scanner.nextLine().trim();

        try {
            int coordinate = Integer.parseInt(input);

            if (coordinate >= 0 && coordinate < BOARD_SIZE) {
                return coordinate;
            }

            System.out.println(
                    "Invalid position. Enter a number from 0 to 2."
            );

        } catch (NumberFormatException e) {
            System.out.println(
                    "Invalid input. Please enter a whole number."
            );
        }
    }
}

    // Main game loop.
public void play() {

    try (Scanner scanner = new Scanner(System.in)) {

        while (status == GameStatus.CONTINUE) {

            printBoard();

            System.out.println(
                    "Player " + currentPlayer + "'s turn."
            );

            Integer row = readCoordinate(
                    scanner,
                    "Enter row (0, 1 or 2): "
            );

            if (row == null) {
                System.out.println("Game ended.");
                return;
            }

            Integer col = readCoordinate(
                    scanner,
                    "Enter column (0, 1 or 2): "
            );

            if (col == null) {
                System.out.println("Game ended.");
                return;
            }

            if (getCell(row, col) != EMPTY) {
                System.out.println(
                        "Square already occupied. Try again."
                );
                continue;
            }

            if (!makeMove(row, col)) {
                System.out.println(
                        "Invalid move. Try again."
                );
            }
        }

        printBoard();

        if (status == GameStatus.WIN) {
            System.out.println(
                    "Player " + winner + " wins."
            );
        } else {
            System.out.println("The game is a draw.");
        }
    }
}
}