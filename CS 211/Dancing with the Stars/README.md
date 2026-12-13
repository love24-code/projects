# Dancing with the Stars Scoreboard

## Project Overview

A C++ console-based application that processes and displays Dancing with the Stars competition data, including celebrity contestants, professional dance partners, weekly scores, elimination status, and song information.

Originally developed as a CS 211 coursework project, the application was later refactored to improve data processing, input validation, memory initialization, output formatting, and code organization.

## Features

- File-based contestant data processing
- Celebrity and professional partner tracking
- Weekly competition scoreboard
- Elimination status tracking
- Missing score representation
- Competition summary statistics
- Weekly song information
- Input validation and error handling
- Modular program structure

## Technologies Used

- C++17
- Structures
- Arrays
- File input streams
- String manipulation
- String streams
- Exception handling
- Formatted console output

## Project Structure

| File | Description |
|---|---|
| `main.cpp` | Main application and competition summary |
| `library.h` | Data structures, constants, and function declarations |
| `input.cpp` | Data collection, validation, and display functions |
| `input.dat` | Contestant scores, elimination status, and song information |

## Compilation and Execution

Compile using a C++17-compatible compiler:

```bash
g++ -std=c++17 -Wall -Wextra main.cpp input.cpp -o dwts.exe
```

Run on Windows:

```powershell
.\dwts.exe
```

The `input.dat` file must be located in the program's working directory.

## Sample Results

| Metric | Result |
|---|---:|
| Total contestant couples | 14 |
| Recorded weeks | 9 |
| Remaining couples | 5 |
| Eliminated couples | 9 |
| Elimination percentage | 64.29% |
| Song entries | 9 |

## Improvements from Original Implementation

- Added header guards and named constants.
- Initialized contestant data structures.
- Improved file processing and score validation.
- Removed redundant display functions.
- Implemented elimination tracking.
- Added formatted scoreboard headings.
- Implemented song collection and display.
- Added competition summary statistics.
- Improved file error handling.

## Current Limitations

- Supports a maximum of 20 contestant couples and nine weeks.
- Requires a blank line separating contestant records from song information.
- Assumes song entries are listed in weekly order.
- Malformed contestant records may interrupt data collection.
- Results reflect the supplied coursework dataset rather than official final competition standings.

## Future Enhancements

A future standalone portfolio version may include:

- Interactive contestant search and filtering
- Weekly contestant rankings
- Historical season comparisons
- Performance trend analysis
- Interactive data visualizations
- Elimination probability predictions using machine learning
- Support for international Dancing with the Stars competitions
- Dynamic dataset management

## Author

Denay Stokely

Computer Science — California State University San Marcos

April 2024

Originally developed for CS 211.