#include "library.h"
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <iomanip>
#include <cctype>
#include <exception>

using namespace std;

// Removes leading and trailing whitespace.
string trim(const string &value)
{
    size_t start = value.find_first_not_of(" \t\r\n");

    if (start == string::npos)
    {
        return "";
    }

    size_t end = value.find_last_not_of(" \t\r\n");

    return value.substr(start, end - start + 1);
}

// Formats stream counts with thousands separators.
string formatStreams(long long streams)
{
    string result = to_string(streams);

    for (int i = static_cast<int>(result.length()) - 3;
         i > 0; i -= 3)
    {
        result.insert(i, ",");
    }

    return result;
}

// Displays the menu and validates user input.
int menu()
{
    int choice;
    string input;
    char extra;

    while (true)
    {
        cout << "\n====================================\n";
        cout << "     SPOTIFY STREAMS ANALYTICS\n";
        cout << "====================================\n";
        cout << "1. Display songs by artist\n";
        cout << "2. Display songs by genre\n";
        cout << "3. Display songs by streams\n";
        cout << "4. Overall\n";
        cout << "5. Exit\n";
        cout << "====================================\n";
        cout << "Enter your choice (1-5): ";

        if (!getline(cin, input))
        {
            return 5;
        }

        istringstream inputStream(input);

        if (!(inputStream >> choice) ||
            (inputStream >> extra) ||
            choice < 1 || choice > 5)
        {
            cout << "Invalid choice. Please enter 1-5.\n";
            continue;
        }

        return choice;
    }
}

// Reads and validates an individual song record.
void collect_one(istream &input, Song &song)
{
    string line;

    song.title.clear();
    song.artist.clear();
    song.genre.clear();
    song.streams = -1;

    while (getline(input, line))
    {
        line = trim(line);

        // Skip blank lines and source attribution.
        if (line.empty() || line.rfind("Credit:", 0) == 0)
        {
            continue;
        }

        stringstream record(line);
        string streamCount;

        // Extract the four song attributes.
        if (!getline(record, song.title, ',') ||
            !getline(record, song.artist, ',') ||
            !getline(record, song.genre, ',') ||
            !getline(record, streamCount))
        {
            cerr << "Warning: Invalid song record.\n";
            continue;
        }

        song.title = trim(song.title);
        song.artist = trim(song.artist);
        song.genre = trim(song.genre);
        streamCount = trim(streamCount);

        // Remove thousands separators.
        streamCount.erase(
            remove(streamCount.begin(),
                   streamCount.end(), ','),
            streamCount.end());

        // Validate the song attributes.
        if (song.title.empty() ||
            song.artist.empty() ||
            song.genre.empty() ||
            streamCount.empty() ||
            streamCount.find_first_not_of("0123456789") != string::npos)
        {
            cerr << "Warning: Invalid song data.\n";
            continue;
        }

        // Convert the stream count into a number.
        try
        {
            song.streams = stoll(streamCount);
        }
        catch (const exception &)
        {
            cerr << "Warning: Invalid stream count.\n";
            continue;
        }

        return;
    }
}

// Loads valid songs without exceeding array capacity.
void collect_all(istream &input, Song songs[], int &n)
{
    n = 0;

    while (n < MAX_SONGS && input)
    {
        collect_one(input, songs[n]);

        if (songs[n].streams < 0)
        {
            if (input.eof())
            {
                break;
            }

            continue;
        }

        n++;
    }
}

// Displays an individual song in table format.
void display(const Song &song)
{
    cout << left
         << setw(42) << song.title
         << setw(48) << song.artist
         << setw(15) << song.genre
         << right
         << setw(18) << formatStreams(song.streams)
         << '\n';
}

// Displays all songs in a formatted table.
void display_all(const Song songs[], int n)
{
    if (n == 0)
    {
        cout << "No songs available.\n";
        return;
    }

    cout << '\n'
         << string(123, '=') << '\n';

    cout << left
         << setw(42) << "Song Title"
         << setw(48) << "Artist"
         << setw(15) << "Genre"
         << right
         << setw(18) << "Streams"
         << '\n';

    cout << string(123, '-') << '\n';

    for (int i = 0; i < n; ++i)
    {
        display(songs[i]);
    }

    cout << string(123, '=') << '\n';
    cout << "Total songs: " << n << '\n';
}

// Counts songs associated with a specific artist.
unsigned songs_by_artist(
    const Song songs[],
    int n,
    const string &artist)
{
    unsigned count = 0;

    for (int i = 0; i < n; ++i)
    {
        if (songs[i].artist == artist)
        {
            count++;
        }
    }

    return count;
}

// Displays songs matching the selected artist.
void display_by_artist(const Song songs[], int n)
{
    string artist;

    cout << "Enter artist name: ";
    getline(cin, artist);

    artist = trim(artist);

    Song matches[MAX_SONGS];
    int count = 0;

    for (int i = 0; i < n; i++)
    {
        if (songs[i].artist == artist)
        {
            matches[count] = songs[i];
            count++;
        }
    }

    display_all(matches, count);
}

// Displays songs matching the selected genre.
void display_by_genre(const Song songs[], int n)
{
    string genre;

    cout << "Enter genre: ";
    getline(cin, genre);

    genre = trim(genre);

    Song matches[MAX_SONGS];
    int count = 0;

    for (int i = 0; i < n; i++)
    {
        if (songs[i].genre == genre)
        {
            matches[count] = songs[i];
            count++;
        }
    }

    display_all(matches, count);
}

// Sorts songs by streams in descending order.
void display_by_streams(const Song songs[], int n)
{
    Song sorted[MAX_SONGS];

    // Preserve the original dataset order.
    for (int i = 0; i < n; i++)
    {
        sorted[i] = songs[i];
    }

    // Bubble sort.
    for (int i = 0; i < n - 1; i++)
    {
        for (int j = 0; j < n - i - 1; j++)
        {
            if (sorted[j].streams < sorted[j + 1].streams)
            {
                swap(sorted[j], sorted[j + 1]);
            }
        }
    }

    display_all(sorted, n);
}