#include "library.h"
#include <iostream>
#include <string>
#include <sstream>

using namespace std;

// Displays the interactive menu and processes user selections.
void displayMenu()
{
    int choice;

    while (true)
    {
        cout << "\n================================\n";
        cout << "          DISPLAY MENU\n";
        cout << "================================\n";
        cout << "1. Option 1\n";
        cout << "2. Option 2\n";
        cout << "3. Option 3\n";
        cout << "4. Exit\n";
        cout << "================================\n";
        cout << "Enter your choice (1-4): ";

        string input;
        char extra;

        // Handle end-of-file input.
        if (!getline(cin, input))
        {
            cout << "\nInput ended. Exiting program.\n";
            return;
        }

        istringstream inputStream(input);

        // Validate the entire user input.
        if (!(inputStream >> choice) ||
            (inputStream >> extra) ||
            choice < 1 || choice > 4)
        {
            cout << "Invalid choice. Please enter 1 through 4.\n";
            continue;
        }

        // Execute the selected option.
        switch (choice)
        {
        case 1:
            option1();
            break;

        case 2:
            option2();
            break;

        case 3:
            option3();
            break;

        case 4:
            cout << "\nThank you for using Display Menu.\n";
            cout << "\nPress Enter to exit...";
            cin.get();
            return;

        default:
            cout << "Invalid choice.\n";
        }
    }
}

// Executes the first menu option.
void option1()
{
    cout << "Option 1 selected.\n";
}

// Executes the second menu option.
void option2()
{
    cout << "Option 2 selected.\n";
}

// Executes the third menu option.
void option3()
{
    cout << "Option 3 selected.\n";
}