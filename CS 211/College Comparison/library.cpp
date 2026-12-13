#include "library.h"
#include <iostream>
#include <iomanip>
#include <algorithm>
#include <sstream>
#include <fstream>


using namespace std;



// Displays college information and calculates statistics.
void display(const College a[], unsigned n)
{
    if (n == 0)
    {
        cout << "No college records available." << endl;
        return;
    }

    unsigned largest = 0;
    unsigned smallest = 0;
    double total_cost = 0.0;

    cout << '\n' << string(75, '=') << '\n';

    cout << left
         << setw(45) << "College Name"
         << right
         << setw(12) << "Cost ($)"
         << setw(18) << "Acceptance Rate"
         << '\n';

    cout << string(75, '-') << '\n';

    for (unsigned i = 0; i < n; i++)
    {
        cout << left
             << setw(45) << a[i].name
             << right
             << setw(12) << a[i].cost
             << setw(17) << a[i].rate
             << "%\n";

        // Identify the most expensive college.
        if (a[i].cost > a[largest].cost)
        {
            largest = i;
        }

        // Identify the least expensive college.
        if (a[i].cost < a[smallest].cost)
        {
            smallest = i;
        }

        total_cost += a[i].cost;
    }

    double average_cost = total_cost / n;

    cout << string(75, '=') << '\n';

    cout << "\nCOLLEGE COMPARISON SUMMARY\n";
    cout << string(75, '-') << '\n';

    cout << "Total colleges: " << n << '\n';

    cout << "Most expensive college: "
         << a[largest].name
         << " ($" << a[largest].cost << ")\n";

    cout << "Least expensive college: "
         << a[smallest].name
         << " ($" << a[smallest].cost << ")\n";

    cout << "Average college cost: $"
         << fixed << setprecision(2)
         << average_cost << '\n';

    cout << string(75, '=') << '\n';
}




// Searches for a college and returns the requested information.
int search(const College a[], unsigned n,
           string name, string category)
{
    // Validate the requested category.
    if (category != "cost" && category != "rate")
    {
        return -2;
    }

    // Search through all college records.
    for (unsigned i = 0; i < n; i++)
    {
        if (a[i].name == name)
        {
            if (category == "cost")
            {
                return a[i].cost;
            }
            else
            {
                return a[i].rate;
            }
        }
    }

    // College was not found.
    return -1;
}

  // Sorts colleges alphabetically by name using bubble sort.
void sort_by_name(College a[], unsigned n)
{
    if (n < 2)
    {
        return;
    }

    for (unsigned j = n - 1; j > 0; j--)
    {
        bool swapped = false;

        for (unsigned i = 0; i < j; i++)
        {
            if (a[i].name > a[i + 1].name)
            {
                swap(a[i], a[i + 1]);
                swapped = true;
            }
        }

        // Stop early if the array is already sorted.
        if (!swapped)
        {
            break;
        }
    }
}

// Sorts colleges by cost in descending order using selection sort.
void sort_by_cost(College a[], unsigned n)
{
    if (n < 2)
    {
        return;
    }

    for (unsigned j = 0; j < n - 1; j++)
    {
        unsigned max_index = j;

        for (unsigned i = j + 1; i < n; i++)
        {
            if (a[i].cost > a[max_index].cost)
            {
                max_index = i;
            }
        }

        // Swap only when necessary.
        if (max_index != j)
        {
            swap(a[j], a[max_index]);
        }
    }
}

// Sorts colleges by acceptance rate using insertion sort.
void sort_by_rate(College a[], unsigned n)
{
    if (n < 2)
    {
        return;
    }

    for (unsigned i = 1; i < n; i++)
    {
        College current = a[i];
        unsigned j = i;

        while (j > 0 && a[j - 1].rate > current.rate)
        {
            a[j] = a[j - 1];
            j--;
        }

        a[j] = current;
    }
}
