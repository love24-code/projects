
#ifndef LAB10_LIBRARY_H
#define LAB10_LIBRARY_H

#include <iostream>
#include <fstream>
#include <string>

// Stores an individual enrollment record.
struct Enrollment
{
    std::string major;
    std::string college;

    int num_Students = 0;

    double percentNoCollege = 0.0;
    double percentSomeCollege = 0.0;

    int numFirstGenStudents = 0;
};

// Stores calculated enrollment statistics.
struct Statistics
{
    int num_Majors = 0;

    std::string highestNoCollegeMajor;
    double highestNoCollegePercent = 0.0;

    std::string lowestSomeCollegeMajor;
    double lowestSomeCollegePercent = 100.0;

    int totalCSTEMStudents = 0;
    int totalCSTEMFirstGenStudents = 0;

    double percentCSTEMFirstGen = 0.0;
};

// Processes the enrollment dataset.
void processFile(std::ifstream& input);

// Reads and validates an individual record.
bool collect(std::istream& input, Enrollment& enrollment);

// Displays an individual enrollment record.
void display(const Enrollment& enrollment);

// Displays the statistical summary.
void display(const Statistics& statistics);

#endif
