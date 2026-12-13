#ifndef DWTS_LIBRARY_H
#define DWTS_LIBRARY_H

#include <iostream>
#include <fstream>
#include <string>

constexpr int MAX_WEEKS = 9;
constexpr int MAX_COUPLES = 20;

// Represents a celebrity and professional dance partner.
struct Couples
{
    std::string partner1;
    std::string partner2;

    int week_scores[MAX_WEEKS] = {};
    int num_weeks = 0;

    bool eliminated = false;
};

// Stores song information for each recorded week.
struct Song_and_Dance
{
    std::string weekly_songs[MAX_WEEKS];
    int num_weeks = 0;
};

// Reads and validates a contestant record.
bool collect(std::ifstream& fin, Couples& c);

// Displays contestant information.
void display(const Couples& c);

void display_header();

// Collects weekly song information.
void collect_song(std::ifstream& fin, Song_and_Dance& c);

void display_songs(const Song_and_Dance& c);

#endif