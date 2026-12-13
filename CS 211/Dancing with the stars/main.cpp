#include "library.h"
#include <fstream>
#include <iostream>
#include <iomanip>
#include <string>

using namespace std;

int main()
{
    ifstream fin("input.dat");

    // Verify that the dataset is available.
    if (!fin.is_open())
    {
        cerr << "Error: Cannot open input.dat.\n";

        cout << "\nPress Enter to exit...";
        cin.get();

        return 1;
    }

    cout << "Data file opened successfully.\n";

    Couples couples[MAX_COUPLES];
    Song_and_Dance songs;

    int n = 0;
    int eliminated_count = 0;
    int remaining_count = 0;

    // Collect contestant records.
    while (n < MAX_COUPLES && collect(fin, couples[n]))
    {
        if (couples[n].eliminated)
        {
            eliminated_count++;
        }
        else
        {
            remaining_count++;
        }

        n++;
    }

    // Collect song information after the contestant section.
    collect_song(fin, songs);

    fin.close();

    // Verify that contestant records were collected.
    if (n == 0)
    {
        cout << "No valid contestant records found.\n";

        cout << "\nPress Enter to exit...";
        cin.get();

        return 1;
    }

    cout << "Successfully loaded " << n
         << " contestant couples.\n";

    // Display the competition scoreboard.
    display_header();

    for (int i = 0; i < n; i++)
    {
        display(couples[i]);
    }

    cout << string(112, '=') << '\n';

    // Display competition summary.
    cout << "\nCOMPETITION SUMMARY\n";
    cout << string(112, '-') << '\n';

    cout << "Total contestant couples: "
         << n << '\n';

    cout << "Remaining couples: "
         << remaining_count << '\n';

    cout << "Eliminated couples: "
         << eliminated_count << '\n';

    cout << "Elimination percentage: "
         << fixed << setprecision(2)
         << (static_cast<double>(eliminated_count) / n) * 100
         << "%\n";

    // Display weekly song information.
    display_songs(songs);

    cout << "\nDancing with the Stars analysis "
         << "completed successfully.\n";

    cout << "\nPress Enter to exit...";
    cin.get();

    return 0;
}