#include "library.h"
#include <fstream>
#include <iostream>
#include <string>
#include <sstream>
#include <iomanip>

using namespace std;

int main()
{
    const unsigned SIZE = 10;
    College a[SIZE];
    unsigned n = 0;

    ifstream fin("california.csv");

    // Verify that the dataset is available.
    if (!fin.is_open())
    {
        cout << "Error: College data file not found.\n";
        cout << "\nPress Enter to exit...";
        cin.get();
        return 1;
    }

    cout << "College data file opened successfully.\n";

    string line;

    // Read and validate each CSV record.
    while (getline(fin, line))
    {
        if (line.empty())
        {
            continue;
        }

        if (n >= SIZE)
        {
            cout << "Warning: Maximum college capacity reached.\n";
            break;
        }

        stringstream ss(line);
        College e;
        char delimiter;

        if (getline(ss, e.name, ',') &&
            ss >> e.cost >> delimiter >> e.rate &&
            delimiter == ',' &&
            !e.name.empty() &&
            e.cost >= 0 &&
            e.rate >= 0 &&
            e.rate <= 100 &&
            (ss >> ws).eof())
        {
            a[n] = e;
            n++;
        }
        else
        {
            cout << "Warning: Invalid record skipped: "
                 << line << '\n';
        }
    }

    fin.close();

    if (n == 0)
    {
        cout << "No valid college records found.\n";
        cout << "\nPress Enter to exit...";
        cin.get();
        return 1;
    }

    cout << "Successfully loaded " << n
         << " college records.\n";

    // Display original dataset.
    cout << "\nORIGINAL COLLEGE DATA\n";
    display(a, n);

    // Search for UCLA acceptance rate.
    cout << "\nCOLLEGE SEARCH RESULTS\n";
    cout << string(75, '-') << '\n';

    int result = search(
        a, n,
        "University of California Los Angeles",
        "rate"
    );

    if (result >= 0)
    {
        cout << "University of California Los Angeles "
             << "acceptance rate: "
             << result << "%\n";
    }
    else
    {
        cout << "Unable to retrieve UCLA information.\n";
    }

    // Search for a college not included in the dataset.
    result = search(
        a, n,
        "University of California San Diego",
        "rate"
    );

    if (result == -1)
    {
        cout << "University of California San Diego "
             << "was not found in the dataset.\n";
    }
    else if (result == -2)
    {
        cout << "Invalid search category.\n";
    }
    else
    {
        cout << "University of California San Diego "
             << "acceptance rate: "
             << result << "%\n";
    }

    // Sort alphabetically.
    cout << "\nCOLLEGES SORTED BY NAME (A-Z)\n";
    sort_by_name(a, n);
    display(a, n);

    // Sort by cost.
    cout << "\nCOLLEGES SORTED BY COST (HIGH TO LOW)\n";
    sort_by_cost(a, n);
    display(a, n);

    // Sort by acceptance rate.
    cout << "\nCOLLEGES SORTED BY ACCEPTANCE RATE (LOW TO HIGH)\n";
    sort_by_rate(a, n);
    display(a, n);

    cout << "\nCollege comparison completed successfully.\n";

    cout << "\nPress Enter to exit...";
    cin.get();

    return 0;
}