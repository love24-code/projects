# Spotify Streams Analytics

## Project Overview

A C++ console-based application that processes and analyzes a dataset of popular Spotify songs from 2023. The application allows users to explore songs by artist, genre, and total stream count through an interactive menu.

Originally developed as part of CS 111 coursework, this project was later refined to improve functionality, input validation, data processing, code organization, and usability while preserving its introductory programming foundations.

## Features

- Load song records from an external data file.
- Validate and clean incoming data.
- Filter songs by artist.
- Filter songs by genre.
- Rank songs by total streams in descending order.
- Display the complete dataset in a formatted table.
- Format stream counts with thousands separators.
- Validate menu selections.
- Support multiple operations within a single session.
- Handle missing files and invalid song records.

## Technologies and Programming Concepts

- C++17
- Structures (`struct`)
- Fixed-size arrays
- File input and processing
- String manipulation
- Linear search
- Bubble sort
- Exception handling
- Input validation
- Modular programming
- Formatted console output

## Project Structure

```text
Spotify Streams/
├── main.cpp
├── library.cpp
├── library.h
├── input.dat
└── README.md
```

| File | Description |
|---|---|
| main.cpp | Application entry point and menu control |
| library.cpp | Data processing, filtering, sorting, and display functions |
| library.h | Song structure, constants, and function declarations |
| input.dat | Original Spotify song dataset |
| README.md | Project documentation |

## Compilation and Execution

Compile using a C++17-compatible compiler:

```bash
g++ -std=c++17 -Wall -Wextra main.cpp library.cpp -o spotify.exe
```

Run on Windows:

```powershell
.\spotify.exe
```

Ensure that `input.dat` is located in the working directory.

## Application Menu

## Dataset

The original coursework dataset contains 10 songs with the following attributes:

- Song title
- Artist
- Genre
- Total streams

Original dataset attribution:

[Spotify — Top Songs, Artists, Podcasts, Albums, and Trends of 2023](https://newsroom.spotify.com/2023-11-29/top-songs-artists-podcasts-albums-trends-2023/)

## Improvements from Original Coursework

- Corrected the song data structure.
- Improved file parsing and record validation.
- Implemented artist and genre filtering.
- Implemented descending stream-count sorting.
- Preserved the original dataset order during sorting.
- Improved table formatting.
- Added menu input validation and continuous execution.
- Improved code readability and documentation.

## Current Limitations

- Fixed capacity of 10 songs.
- Artist and genre searches are case-sensitive.
- Searches require exact matches.
- Uses a static historical dataset.
- Operates through a command-line interface.

## Future Development

A separate advanced version may incorporate larger datasets, statistical analysis, database integration, interactive visualizations, dynamic filtering, and an interactive web-based dashboard.

This version intentionally preserves the foundational programming concepts introduced in CS 111.

## Author

Denay Stokely

- Course: CS 111
- Language: C++
- November 2023