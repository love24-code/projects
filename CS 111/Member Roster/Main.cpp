#include <iostream>
#include <algorithm>
#include <string>
#include <cctype>
#include <sstream>

using namespace std;

const int MAX_MEMBERS = 100; // Maximum number of members in the roster

// Removes leading and trailing whitespace from a name.
string trimName(const string &name)
{
    size_t start = name.find_first_not_of(" \t\r\n");

    if (start == string::npos)
    {
        return "";
    }

    size_t end = name.find_last_not_of(" \t\r\n");

    return name.substr(start, end - start + 1);
}

// Validates that a name is not empty and contains no digits.
bool isValidName(const string &name)
{
    if (name.empty())
    {
        return false;
    }

    for (unsigned char character : name)
    {
        if (isdigit(character))
        {
            return false;
        }
    }

    return true;
}

// Helper to find member index, returns -1 if not found
int findMember(const string roster[], int size, const string &name)
{
    for (int i = 0; i < size; ++i)
    {
        if (roster[i] == name)
        {
            return i;
        }
    }
    return -1;
}

int main()
{
    string roster[MAX_MEMBERS];
    int rosterSize = 0;

    while (true)
    {
        cout << "\n================================\n";
        cout << "     MEMBER ROSTER SYSTEM\n";
        cout << "================================\n";
        cout << "Members: " << rosterSize << "/" << MAX_MEMBERS << "\n";
        cout << "--------------------------------\n";
        cout << "1. Add Member\n";
        cout << "2. Drop Member\n";
        cout << "3. Show Roster\n";
        cout << "4. Exit\n";
        cout << "================================\n";

        int choice;
        string input;
        char extra;

        cout << "Enter your choice (1-4): ";

        if (!getline(cin, input))
        {
            cout << "\nInput ended. Exiting program.\n";
            return 0;
        }

        istringstream inputStream(input);

        if (!(inputStream >> choice) ||
            (inputStream >> extra) ||
            choice < 1 || choice > 4)
        {

            cout << "Invalid choice. Please enter a number between 1 and 4.\n";
            continue;
        }

        switch (choice)
        {
        case 1:
        { // Add member
            if (rosterSize >= MAX_MEMBERS)
            {
                cout << "Roster is full. Cannot add more members.\n";
                break;
            }

            string name;
            cout << "Enter the name of the member to add: ";
            if (!getline(cin, name))
            {
                cout << "\nInput ended. Exiting program.\n";
                return 0;
            }

            name = trimName(name);

            if (!isValidName(name))
            {
                cout << "Invalid name. Names cannot be empty or contain numbers.\n";
                break;
            }

            if (findMember(roster, rosterSize, name) != -1)
            {
                cout << "Member already exists.\n";
            }
            else
            {
                roster[rosterSize++] = name;
                sort(roster, roster + rosterSize);
                cout << "Member added.\n";
            }

            break;
        }

        case 2:
        { // Drop member
            string name;
            cout << "Enter the name of the member to drop: ";
            if (!getline(cin, name))
            {
                cout << "\nInput ended. Exiting program.\n";
                return 0;
            }

            name = trimName(name);

            if (!isValidName(name))
            {
                cout << "Invalid name. Names cannot be empty or contain numbers.\n";
                break;
            }

            int index = findMember(roster, rosterSize, name);

            if (index == -1)
            {
                cout << "Member not found.\n";
            }
            else
            {
                for (int i = index; i < rosterSize - 1; ++i)
                {
                    roster[i] = roster[i + 1];
                }

                --rosterSize;
                cout << "Member dropped.\n";
            }

            break;
        }
        case 3:
        { // Show roster
            cout << "\n================================\n";
            cout << "         CURRENT ROSTER\n";
            cout << "================================\n";

            if (rosterSize == 0)
            {
                cout << "Roster is empty.\n";
            }
            else
            {
                for (int i = 0; i < rosterSize; ++i)
                {
                    cout << i + 1 << ". " << roster[i] << "\n";
                }
            }

            cout << "--------------------------------\n";
            cout << "Total members: " << rosterSize << "\n";
            cout << "Available spaces: "
                 << MAX_MEMBERS - rosterSize << "\n";
            cout << "================================\n";

            break;
        }
case 4: { // Exit
    cout << "\n================================\n";
    cout << "          FINAL ROSTER\n";
    cout << "    Reverse Alphabetical Order\n";
    cout << "================================\n";

    if (rosterSize == 0) {
        cout << "Roster is empty.\n";
    } else {
        for (int i = rosterSize - 1; i >= 0; --i) {
            cout << rosterSize - i << ". " << roster[i] << "\n";
        }
    }

    cout << "--------------------------------\n";
    cout << "Total members: " << rosterSize << "\n";
    cout << "================================\n";
    cout << "Thank you for using Member Roster.\n";
cout << "\nPress Enter to exit...";
cin.get();
    return 0;
}
        default:
            cout << "Invalid choice. Please enter a number between 1 and 4.\n";
        }
    }

    return 0;
}
