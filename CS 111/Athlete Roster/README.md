
# Athlete Roster Management System

## Overview

A command-line application developed in C++ for CS111
(Introduction to Computer Science). The application allows
users to manage an athlete roster through an interactive menu.

This project was originally developed as undergraduate
coursework and later refined to improve readability,
input validation, documentation, and usability.

## Features

- Add players to the roster
- Remove existing players
- Display a numbered roster
- Display the total number of players
- Validate player names
- Reject empty and numeric names
- Remove unnecessary whitespace
- Handle invalid menu selections

## Technologies

- C++17
- Standard Template Library (STL)
- GCC/G++
- Visual Studio Code
- GDB

## Skills Demonstrated

- Functions and modular programming
- Vectors and strings
- Loops and conditional statements
- Pass-by-reference
- Input validation
- Header files and header guards
- Debugging and testing

## Project Structure

- main.cpp - Main application logic
- library.cpp - Function implementations
- library.h - Function declarations
- README.md - Project documentation

## Compilation

Compile using G++:

```bash
g++ -std=c++17 -Wall -Wextra main.cpp library.cpp -o roster.exe
```

Run on Windows using PowerShell:

```powershell
.\roster.exe
```

## Future Improvements

- Object-oriented player management
- Jersey numbers and player positions
- Case-insensitive searching
- Duplicate player detection
- Persistent data storage
- Interactive graphical interface
- Automated unit testing

## Author

Denay Stokely

California State University San Marcos

October 2023

## Project Status

Original academic project with post-completion code
quality and usability improvements.
