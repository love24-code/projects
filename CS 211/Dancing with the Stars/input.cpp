#include "library.h"
#include <fstream>
#include <iostream>
#include <string>
#include <iomanip>
#include <sstream>
#include <exception> 


using namespace std;

// Removes leading and trailing whitespace.
string trim(const string& text)
{
    size_t start = text.find_first_not_of(" \t\r\n");

    if (start == string::npos)
    {
        return "";
    }

    size_t end = text.find_last_not_of(" \t\r\n");

    return text.substr(start, end - start + 1);
}

// Reads and validates a contestant record.
bool collect(ifstream& fin, Couples& c)
{
    string line;

    if (!getline(fin, line))
    {
        return false;
    }

    line = trim(line);

    // A blank line separates contestants from song information.
    if (line.empty())
    {
        return false;
    }

    stringstream ss(line);
    string temp;

    // Reset contestant information.
    c = Couples{};

    // Read contestant and professional partner names.
    if (!getline(ss, c.partner1, ',') ||
        !getline(ss, c.partner2, ','))
    {
        return false;
    }

    c.partner1 = trim(c.partner1);
    c.partner2 = trim(c.partner2);

    if (c.partner1.empty() || c.partner2.empty())
    {
        return false;
    }

    // Read weekly scores and elimination status.
    while (getline(ss, temp, ','))
    {
        temp = trim(temp);

        if (temp.empty())
        {
            continue;
        }

        if (temp == "Eliminated")
        {
            c.eliminated = true;
            break;
        }

        if (c.num_weeks >= MAX_WEEKS)
        {
            return false;
        }

        try
        {
            size_t position;
            int score = stoi(temp, &position);

            // Reject invalid or negative scores.
            if (position != temp.size() || score < 0)
            {
                return false;
            }

            c.week_scores[c.num_weeks] = score;
            c.num_weeks++;
        }
        catch (const exception&)
        {
            return false;
        }
    }

    return c.num_weeks > 0;
}

// Displays the scoreboard column headings.
void display_header()
{
    cout << '\n' << string(112, '=') << '\n';

    cout << "DANCING WITH THE STARS SCOREBOARD\n";

    cout << string(112, '=') << '\n';

    cout << left
         << setw(24) << "Celebrity"
         << setw(24) << "Professional Partner";

    cout << right;

    for (int i = 1; i <= MAX_WEEKS; i++)
    {
        cout << setw(5) << ("W" + to_string(i));
    }

    cout << "   "
         << left
         << setw(16) << "Status"
         << '\n';

    cout << string(112, '-') << '\n';
}

// Displays contestant information and weekly scores.
void display(const Couples& c)
{
    cout << left
         << setw(24) << c.partner1
         << setw(24) << c.partner2;

    cout << right;

    for (int i = 0; i < MAX_WEEKS; i++)
    {
        if (i < c.num_weeks)
        {
            cout << setw(5) << c.week_scores[i];
        }
        else
        {
            cout << setw(5) << "-";
        }
    }

    cout << "   "
         << left
         << setw(16)
         << (c.eliminated ? "Eliminated" : "Remaining")
         << '\n';
}

void display(Couples c) {
    cout << left;
    cout << setw(20) << c.partner1 << "\t";
    cout << setw(20) << c.partner2 << "\t";

    for (int i = 0; i < 9; ++i) {
        cout << setw(3) << c.week_scores[i] << "\t";
    }
    cout << endl;
}

// Reads song information from the dataset.
void collect_song(ifstream& fin, Song_and_Dance& c)
{
    c = Song_and_Dance{};

    string line;

    while (c.num_weeks < MAX_WEEKS && getline(fin, line))
    {
        line = trim(line);

        // Skip empty lines.
        if (line.empty())
        {
            continue;
        }

        c.weekly_songs[c.num_weeks] = line;
        c.num_weeks++;
    }
}

// Displays recorded song information.
void display_songs(const Song_and_Dance& c)
{
    cout << '\n' << string(112, '=') << '\n';

    cout << "DANCING WITH THE STARS - WEEKLY SONGS\n";

    cout << string(112, '=') << '\n';

    if (c.num_weeks == 0)
    {
        cout << "No song information available.\n";
        return;
    }

    for (int i = 0; i < c.num_weeks; i++)
    {
        cout << "Week " << i + 1 << ": "
             << c.weekly_songs[i] << '\n';
    }

    cout << string(112, '=') << '\n';

    cout << "Total recorded song entries: "
         << c.num_weeks << '\n';
}