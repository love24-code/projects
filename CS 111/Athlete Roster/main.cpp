
#include <iostream>
#include <vector>
#include <string>
#include <limits>
#include "library.h"

using namespace std;

int main()
{
    vector<string> roster;
    int choice;

    cout << "ATHLETE ROSTER MANAGER\n";

    while (true)
    {
        menu();
        cout << "Enter your choice: ";

        // Validate numeric input
        if (!(cin >> choice))
        {
            if (cin.eof())
            {
                break;
            }

            cin.clear();
            cin.ignore(numeric_limits<streamsize>::max(), '\n');
            invalidChoice();
            continue;
        }

        cin.ignore(numeric_limits<streamsize>::max(), '\n');

        if (choice == 1)
        {
            addPlayer(roster);
        }
        else if (choice == 2)
        {
            removePlayer(roster);
        }
        else if (choice == 3)
        {
            displayRoster(roster);
        }
        else if (choice == 4)
        {
            cout << "Thank you for using the program.\n";
            displayRoster(roster);
            cout << "\nPress Enter to exit...";
            cin.get();
            break;
        }
        else
        {
            invalidChoice();
        }
    }
    return 0;
}
