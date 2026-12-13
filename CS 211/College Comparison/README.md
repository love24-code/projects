# College Comparison System

## Project Overview

A C++ application designed to analyze and compare colleges based on cost and acceptance rates. The application processes college information from a CSV dataset, calculates descriptive statistics, retrieves specific college information, and organizes records using multiple sorting algorithms.

Originally developed as a computer science coursework assignment at California State University San Marcos and subsequently refined for portfolio presentation.

## Features

- CSV dataset processing
- College cost and acceptance rate comparison
- Average college cost calculation
- Identification of the most and least expensive colleges
- College information retrieval using linear search
- Alphabetical sorting using bubble sort
- Cost-based sorting using selection sort
- Acceptance rate sorting using insertion sort
- Input and dataset validation
- Error handling
- Formatted console output

## Algorithms

| Algorithm | Purpose | Worst-Case Time Complexity |
|---|---|---|
| Linear Search | Retrieve college information | O(n) |
| Bubble Sort | Sort colleges alphabetically | O(n²) |
| Selection Sort | Sort colleges by descending cost | O(n²) |
| Insertion Sort | Sort colleges by ascending acceptance rate | O(n²) |

## Programming Concepts

- Structures
- Arrays
- Searching and sorting algorithms
- File input and output
- CSV processing
- Functions and modular programming
- Statistical calculations
- Input validation
- Algorithm optimization
- Error handling

## Technologies

- C++17
- GCC
- CSV
- Git and GitHub

## Project Structure

```text
College Comparison/
├── main.cpp
├── library.cpp
├── library.h
├── california.csv
└── README.md
```

## Compilation

```bash
g++ -std=c++17 -Wall -Wextra main.cpp library.cpp -o college_comparison.exe
```

## Execution

```powershell
.\college_comparison.exe
```

## Sample Dataset

| University | Cost | Acceptance Rate |
|---|---:|---:|
| UCLA | $13,393 | 11% |
| UC Berkeley | $17,652 | 14% |
| UC Irvine | $11,633 | 29% |
| UC Santa Barbara | $17,333 | 29% |
| San Diego State University | $6,867 | 38% |
| Cal Poly San Luis Obispo | $20,708 | 33% |

The dataset contains historical coursework sample values and should not be interpreted as current university tuition or admission statistics.

## Limitations

- Maximum capacity of 10 college records
- Exact, case-sensitive college name searches
- Static CSV dataset
- Command-line interface
- Limited college comparison criteria

## Future Development

A separate advanced version may incorporate:

- Nationwide and international university datasets
- Interactive comparison dashboard
- Advanced search and filtering
- Tuition and financial aid comparisons
- Geographic visualization
- Personalized university recommendations
- Database integration
- Interactive data visualizations

## Author

Denay Stokely

California State University San Marcos — Computer Science

April 2024 

## Academic Context

Originally developed as a computer science coursework assignment and refined for professional portfolio presentation while preserving the original algorithmic and programming concepts.