
#ifndef LIBRARY_H
#define LIBRARY_H

#include <string>
#include <vector>

// Displays the available menu options.
void menu();

// Adds a player to the roster.
void addPlayer(std::vector<std::string>& roster);

// Removes a player from the roster.
void removePlayer(std::vector<std::string>& roster);

// Displays all players currently on the roster.
void displayRoster(const std::vector<std::string>& roster);

// Displays an error message for invalid menu choices.
void invalidChoice();

#endif // LIBRARY_H
