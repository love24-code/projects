#include "library.h"
#include <iostream>
#include <vector>
#include <string>
#include <cctype>

using namespace std;
// Removes leading and trailing whitespace.
string trimName(const string& name) {
    size_t first = name.find_first_not_of(" \t\r\n");

    if (first == string::npos) {
        return "";
    }

    size_t last = name.find_last_not_of(" \t\r\n");

    return name.substr(first, last - first + 1);
}

// Displays the available menu options.
void menu() {
    cout << "\n===== ATHLETE ROSTER MENU =====\n";
    cout << "1 - Add a player\n";
    cout << "2 - Remove a player\n";
    cout << "3 - Show the roster\n";
    cout << "4 - Finish building roster\n";
}

// Adds a player to the roster.
// Adds a player to the roster.
void addPlayer(vector<string>& roster) {
    string name;

    cout << "Enter the name to add: ";
    getline(cin, name);

    name = trimName(name);

    if (name.empty()) {
        cout << "Player name cannot be empty.\n";
        return;
    }

    // Reject names containing numbers.
    for (unsigned char character : name) {
        if (isdigit(character)) {
            cout << "Player name cannot contain numbers.\n";
            return;
        }
    }

    roster.push_back(name);
    cout << name << " added successfully.\n";
}

void removePlayer(vector<string>& roster) {
    if (roster.empty()) {
        cout << "The roster is empty. No players to remove.\n";
        return;
    }

    string name;

    cout << "Enter the name to remove: ";
    getline(cin, name);

    name = trimName(name);

    if (name.empty()) {
        cout << "Player name cannot be empty.\n";
        return;
    }

    for (size_t i = 0; i < roster.size(); i++) {
        if (roster[i] == name) {
            roster.erase(roster.begin() + i);
            cout << name << " removed successfully.\n";
            return;
        }
    }

    cout << name << " not found in the roster.\n";
}

// Displays all players currently on the roster.
void displayRoster(const vector<string>& roster) {
    cout << "\n===== ATHLETE ROSTER =====\n";

    if (roster.empty()) {
        cout << "No players currently on the roster.\n";
        return;
    }

    for (size_t i = 0; i < roster.size(); i++) {
        cout << i + 1 << ". " << roster[i] << "\n";
    }

    cout << "\nTotal players: " << roster.size() << "\n";
}

// Displays an error message for invalid menu choices.
void invalidChoice() {
    cout << "Invalid choice. Please enter a number from 1 to 4.\n";
}
