
#include <iostream>
#include <fstream>
#include "library.h"

using namespace std;

int main()
{
    Song songs[MAX_SONGS];
    int num_songs = 0;

    ifstream input("input.dat");

    // Verify that the input file exists.
    if (!input.is_open())
    {
        cerr << "Could not open input.dat.\n";
        return 1;
    }

    // Load the dataset.
    collect_all(input, songs, num_songs);
    input.close();

    // Verify that songs were successfully loaded.
    if (num_songs == 0)
    {
        cerr << "No valid songs were loaded.\n";
        return 1;
    }

    cout << "Successfully loaded "
         << num_songs << " songs.\n";

    // Continue running until the user selects Exit.
    while (true)
    {
        int choice = menu();

        switch (choice)
        {
            case 1:
                cout << "\n--- Songs by Artist ---\n";
                display_by_artist(songs, num_songs);
                break;

            case 2:
                cout << "\n--- Songs by Genre ---\n";
                display_by_genre(songs, num_songs);
                break;

            case 3:
                cout << "\n--- Songs by Streams ---\n";
                display_by_streams(songs, num_songs);
                break;

            case 4:
                cout << "\n--- Overall ---\n";
                display_all(songs, num_songs);
                break;

            case 5:
                cout << "\nThank you for using "
                     << "Spotify Streams Analytics.\n";

                cout << "\nPress Enter to exit...";
                cin.get();

                return 0;

            default:
                cout << "Invalid menu option.\n";
                break;
        }
    }
}
