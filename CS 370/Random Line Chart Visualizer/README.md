# Random Line Chart Visualizer

## Project Overview

The Random Line Chart Visualizer is a Java desktop application that generates and displays randomized vertical lines within a responsive 10×10 grid. Built using Java Swing and Java 2D, the application demonstrates object-oriented programming, graphical rendering, event-driven programming, and modular software architecture.

Originally developed as a CS 370 coursework project at California State University San Marcos, the application was subsequently refactored to improve code quality, maintainability, input validation, and component testing.

## Features

- Interactive Java Swing graphical interface.
- Random generation of 12 vertical lines.
- Randomized RGB colors and line heights.
- Responsive 10×10 grid.
- Dynamic coordinate scaling based on window dimensions.
- Redraw button for generating new line data.
- Input validation and immutable data fields.
- Isolated graphics contexts and antialiased line rendering.
- Reproducible random generation for automated testing.
- Individual component tests.

## Technologies Used

| Technology | Purpose |
|---|---|
| Java | Core programming language |
| Java Swing | Graphical user interface |
| Java AWT | Graphics and event handling |
| Java 2D | Grid and line rendering |
| Git | Version control |
| Visual Studio Code | Development environment |

## Project Structure

```text
Random Line Chart Visualizer/
├── generator/
│   └── LineGenerator.java
├── model/
│   ├── DrawingPanel.java
│   ├── LineData.java
│   └── MainFrame.java
├── test/
│   ├── GridRendererTest.java
│   ├── LineGeneratorTest.java
│   └── LineRendererTest.java
├── ui/
│   ├── ChartFrame.java
│   ├── ChartPanel.java
│   ├── GridRenderer.java
│   └── LineRenderer.java
├── Main.java
└── README.md
```

## Application Architecture

The application follows a modular architecture that separates data generation, data representation, graphical rendering, and user interaction.

| Component | Responsibility |
|---|---|
| Main | Application entry point |
| ChartFrame | Main window and user controls |
| ChartPanel | Coordinates data generation and rendering |
| LineGenerator | Generates randomized line data |
| LineData | Stores line properties and calculates pixel coordinates |
| GridRenderer | Renders the responsive grid |
| LineRenderer | Renders colored vertical lines |

## How It Works

1. The application initializes its graphical interface on the Swing Event Dispatch Thread.
2. The line generator creates 12 evenly spaced vertical lines.
3. Each line receives a randomized height between one and nine grid cells and a randomized RGB color.
4. The grid renderer draws a 10×10 grid based on the current panel dimensions.
5. The line renderer converts grid coordinates into pixel coordinates.
6. When the user clicks Redraw, the application generates new line data and refreshes the display.
7. When the window is resized, the grid and line coordinates adjust to the available drawing area.

## Installation and Usage

### Prerequisites

- Java Development Kit (JDK)
- Java 21 LTS recommended
- Git (optional)

No external libraries or dependencies are required.

### Clone the Repository

```bash
git clone https://github.com/love24-code/projects.git
```

Navigate to the project directory:

```powershell
cd "projects/CS 370/Random Line Chart Visualizer"
```

### Compile the Application

Using PowerShell:

```powershell
$files = Get-ChildItem -Recurse -Filter "*.java"
javac -d out $files.FullName
```

### Run the Application

```bash
java -cp out Main
```

Click the Redraw button to generate a new set of randomized lines. Resize the application window to observe responsive grid and line scaling.

## Testing

The project includes automated validation and visual component tests.

### Line Generator Test

```bash
java -cp out test.LineGeneratorTest
```

Validates:

- Number of generated lines.
- Column positions and spacing.
- Line height range.
- Non-null color values.
- Reproducibility using a fixed random seed.

### Grid Renderer Test

```bash
java -cp out test.GridRendererTest
```

Provides visual verification of grid rendering and responsive resizing.

### Line Renderer Test

```bash
java -cp out test.LineRendererTest
```

Provides visual verification of line positions, heights, colors, and coordinate scaling using five predefined lines.

## Alternative Implementation

The project also retains an alternative implementation from the original coursework.

```bash
java -cp out model.MainFrame
```

This implementation generates 10 randomly positioned lines using pixel-based coordinates rather than the grid-based coordinate system used by the primary application.

It is preserved to demonstrate a different approach to graphical rendering. Unlike the primary implementation, its line coordinates do not dynamically scale when the window is resized.

## Technical Concepts Demonstrated

- Object-oriented programming
- Encapsulation and immutable data
- Constructor overloading
- Modular software architecture
- Separation of concerns
- Event-driven programming
- Coordinate transformations
- Random number generation
- Input validation
- Graphics resource management
- Deterministic testing
- Graphical user interface development

## Code Quality Improvements

The original coursework implementation was refactored to incorporate:

- Named constants instead of hardcoded values.
- Input validation and null checking.
- Immutable component references.
- Seeded random number generation.
- Automated component validation.
- Improved graphics context management.
- Antialiased line rendering.
- Improved window behavior.
- Consistent code formatting and documentation.

## Future Enhancements

- Customizable grid dimensions.
- User-controlled number of generated lines.
- Adjustable line thickness.
- Custom color palettes.
- Light and dark interface themes.
- Animation and transition effects.
- Export generated charts as image files.
- Expanded automated testing using JUnit.
- Browser-based interactive visualization.

## Author

**Denay Stokely**

B.S. Computer Science  
Minors in Mathematics and Political Science  
California State University San Marcos

- [GitHub](https://github.com/love24-code)
- [LinkedIn](https://www.linkedin.com/in/denay-stokely)

## Project Status

Academic coursework project with subsequent code quality, documentation, and maintainability improvements.