#include "library.h"
#include <iostream>
#include <string>
#include <sstream>
#include <iomanip>
#include <cmath>
#include <exception>
#include <stdexcept>
#include <iomanip>

using namespace std;

// Removes leading and trailing whitespace.
string trim(const string& value)
{
    size_t start = value.find_first_not_of(" \t\r\n");

    if (start == string::npos)
    {
        return "";
    }

    size_t end = value.find_last_not_of(" \t\r\n");

    return value.substr(start, end - start + 1);
}

// Converts a percentage string into a numerical value.
double parsePercentage(string value)
{
    value = trim(value);

    if (!value.empty() && value.back() == '%')
    {
        value.pop_back();
    }

    size_t position;
    double percentage = stod(value, &position);

    if (position != value.length() ||
        !isfinite(percentage) ||
        percentage < 0.0 ||
        percentage > 100.0)
    {
        throw invalid_argument("Invalid percentage");
    }

    return percentage;
}


// Reads and validates an individual enrollment record.
bool collect(istream& input, Enrollment& enrollment)
{
    string line;

    while (getline(input, line))
    {
        line = trim(line);

        // Skip empty lines.
        if (line.empty())
        {
            continue;
        }

        stringstream record(line);

        string students;
        string noCollege;
        string someCollege;

        Enrollment current{};

        // Extract the five CSV columns.
        if (!getline(record, current.major, ',') ||
            !getline(record, current.college, ',') ||
            !getline(record, students, ',') ||
            !getline(record, noCollege, ',') ||
            !getline(record, someCollege))
        {
            cerr << "Warning: Invalid enrollment record.\n";
            continue;
        }

        current.major = trim(current.major);
        current.college = trim(current.college);
        students = trim(students);

        try
        {
            size_t position;

            current.num_Students = stoi(students, &position);

            if (position != students.length())
            {
                throw invalid_argument("Invalid student count");
            }

            current.percentNoCollege =
                parsePercentage(noCollege);

            current.percentSomeCollege =
                parsePercentage(someCollege);

            // Validate enrollment data.
            if (current.major.empty() ||
                current.college.empty() ||
                current.num_Students < 0 ||
                current.percentNoCollege +
                current.percentSomeCollege > 100.0)
            {
                throw invalid_argument("Invalid enrollment data");
            }

            // Estimate the number of first-generation students.
            current.numFirstGenStudents =
                static_cast<int>(round(
                    current.num_Students *
                    (current.percentNoCollege +
                     current.percentSomeCollege) / 100.0
                ));
        }
        catch (const exception&)
        {
            cerr << "Warning: Invalid data for "
                 << current.major << ".\n";

            continue;
        }

        enrollment = current;

        return true;
    }

    return false;
}

// Displays the enrollment table headings.
void displayHeader()
{
    cout << '\n' << string(101, '=') << '\n';

    cout << left
         << setw(32) << "Major"
         << setw(12) << "College"
         << right
         << setw(12) << "Students"
         << setw(15) << "No College"
         << setw(15) << "Some College"
         << setw(15) << "Est. First Gen"
         << '\n';

    cout << string(101, '-') << '\n';
}


// Processes valid enrollment records and calculates statistics.
void processFile(ifstream& input)
{
    Enrollment enrollment{};
    Statistics stats{};

    displayHeader();

    // Process only successfully collected records.
    while (collect(input, enrollment))
    {
        display(enrollment);

        stats.num_Majors++;

        // Identify the highest No College percentage.
        if (stats.num_Majors == 1 ||
            enrollment.percentNoCollege >
            stats.highestNoCollegePercent)
        {
            stats.highestNoCollegePercent =
                enrollment.percentNoCollege;

            stats.highestNoCollegeMajor =
                enrollment.major;
        }

        // Identify the lowest Some College percentage.
        if (stats.num_Majors == 1 ||
            enrollment.percentSomeCollege <
            stats.lowestSomeCollegePercent)
        {
            stats.lowestSomeCollegePercent =
                enrollment.percentSomeCollege;

            stats.lowestSomeCollegeMajor =
                enrollment.major;
        }

        // Accumulate CSTEM enrollment statistics.
        if (enrollment.college == "CSTEM")
        {
            stats.totalCSTEMStudents +=
                enrollment.num_Students;

            stats.totalCSTEMFirstGenStudents +=
                enrollment.numFirstGenStudents;
        }
    }

    cout << string(101, '=') << '\n';

    // Calculate the estimated CSTEM first-generation percentage.
    if (stats.totalCSTEMStudents > 0)
    {
        stats.percentCSTEMFirstGen =
            static_cast<double>(
                stats.totalCSTEMFirstGenStudents)
            / stats.totalCSTEMStudents * 100.0;
    }

    // Display the final statistical summary.
    display(stats);
}


// Displays an individual enrollment record.
void display(const Enrollment& enrollment)
{
    cout << left
         << setw(32) << enrollment.major
         << setw(12) << enrollment.college
         << right
         << setw(12) << enrollment.num_Students
         << fixed << setprecision(1)
         << setw(14) << enrollment.percentNoCollege << "%"
         << setw(14) << enrollment.percentSomeCollege << "%"
         << setw(15) << enrollment.numFirstGenStudents
         << '\n';
}

// Displays the calculated enrollment statistics.
void display(const Statistics& statistics)
{
    cout << '\n' << string(101, '=') << '\n';
    cout << "ENROLLMENT STATISTICAL SUMMARY\n";
    cout << string(101, '=') << '\n';

    cout << "Total majors processed: "
         << statistics.num_Majors << '\n';

    if (statistics.num_Majors == 0)
    {
        cout << "No valid enrollment records found.\n";
        return;
    }

    cout << fixed << setprecision(1);

    cout << "\nHighest No College Percentage\n";
    cout << "Major: "
         << statistics.highestNoCollegeMajor << '\n';
    cout << "Percentage: "
         << statistics.highestNoCollegePercent << "%\n";

    cout << "\nLowest Some College Percentage\n";
    cout << "Major: "
         << statistics.lowestSomeCollegeMajor << '\n';
    cout << "Percentage: "
         << statistics.lowestSomeCollegePercent << "%\n";

    cout << "\nCSTEM Enrollment Statistics\n";

    cout << "Total CSTEM students: "
         << statistics.totalCSTEMStudents << '\n';

    cout << "Estimated first-generation students: "
         << statistics.totalCSTEMFirstGenStudents << '\n';

    if (statistics.totalCSTEMStudents > 0)
    {
        cout << "Estimated first-generation percentage: "
             << statistics.percentCSTEMFirstGen << "%\n";
    }
    else
    {
        cout << "No CSTEM students available.\n";
    }

    cout << string(101, '=') << '\n';
}