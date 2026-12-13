# College Enrollment and First-Generation Student Analytics

## Project Overview

A C++ command-line application that processes college enrollment datasets, analyzes student demographics, and generates statistical summaries across academic majors and colleges.

Originally developed as a CS111 Lab 10 assignment at California State University San Marcos, this project was subsequently refined to improve functionality, reliability, readability, and user experience.

## Features

- CSV file parsing and data processing
- Enrollment statistics by academic major and college
- Estimated first-generation student counts
- Identification of majors with the highest No College percentage
- Identification of majors with the lowest Some College percentage
- CSTEM enrollment and demographic analysis
- Formatted tabular output
- Input validation and error handling
- Support for processing multiple datasets without restarting

## Technologies

- C++17
- Standard Template Library (STL)
- CSV datasets
- GCC compiler
- Git and GitHub

## Programming Concepts

- Structures
- Function overloading
- Modular programming
- File input and output
- String manipulation
- Exception handling
- Statistical calculations
- Conditional statements and loops
- Input validation

## Project Structure

```text
College Enrollment/
├── main.cpp
├── library.cpp
├── library.h
├── majorpop.csv
├── sample1.csv
└── README.md
```

## Compilation

```bash
g++ -std=c++17 -Wall -Wextra main.cpp library.cpp -o college_enrollment.exe
```

## Usage

```powershell
.\college_enrollment.exe
```

Enter one of the provided datasets when prompted:

- `majorpop.csv`
- `sample1.csv`

Enter `0` to exit the application.

## Example Results

| Metric | majorpop.csv | sample1.csv |
|---|---:|---:|
| Majors processed | 7 | 5 |
| CSTEM students | 1,177 | 965 |
| Estimated CSTEM first-generation students | 522 | 441 |
| Estimated first-generation percentage | 44.4% | 45.7% |

## Methodology and Limitations

First-generation student counts are estimated by combining the No College and Some College percentages, multiplying the combined percentage by the enrollment count, and rounding to the nearest whole student.

This calculation assumes that the two categories are mutually exclusive and represent students whose parents have not completed a four-year college degree. The results are estimates rather than independently verified demographic counts.

The CSV parser supports the simple, comma-separated format used by the provided datasets.

## Future Improvements

- Interactive data visualization
- Support for larger enrollment datasets
- College and major filtering
- Exportable statistical reports
- Historical enrollment trend analysis
- Interactive web-based analytics dashboard

## Author

Denay Stokely

California State University San Marcos — Computer Science

December 2023

## Academic Context

Originally developed for CS111 — Introduction to Computer Science. Refined for inclusion in a professional computer science portfolio.