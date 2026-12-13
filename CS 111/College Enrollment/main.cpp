#include "library.h"
#include <fstream>
#include <iostream>
#include <string>

using namespace std;

int main()
{
    string file_name;

    cout << "========================================\n";
    cout << "     COLLEGE ENROLLMENT ANALYTICS\n";
    cout << "========================================\n";

    while (true)
    {
        cout << "\nEnter a CSV file name (or 0 to exit): ";

        if (!getline(cin, file_name))
        {
            break;
        }

        if (file_name == "0")
        {
            break;
        }

        if (file_name.empty())
        {
            cout << "Please enter a valid file name.\n";
            continue;
        }

        ifstream input(file_name);

        if (!input.is_open())
        {
            cout << "Error: File could not be opened.\n";
            cout << "Please check the file name and try again.\n";
            continue;
        }

        processFile(input);

        input.close();

        cout << "\nPress Enter to continue...";
        cin.get();
    }

    cout << "\nThank you for using College Enrollment Analytics!\n";

    return 0;
}