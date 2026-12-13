#ifndef LIBRARY_H
#define LIBRARY_H

#include <iostream>
#include <fstream>
#include <string>
#include <iomanip>

using namespace std;

struct Song {
    string credit;
    string title;
    string artist;
    string genre;
    long long streams = 0; 
};

constexpr int MAX_SONGS = 10;
int menu();

void collect(istream& input, Song& s);
void collect_one(istream& input, Song& s);
void collect_all(istream& input, Song s[], int& n);

void display(const Song& song);
void display_one(Song s);
void display_all(const Song a[], int n);

unsigned songs_by_artist(const Song a[], int n, string artist);

// Displays songs matching a selected artist.
void display_by_artist(const Song songs[], int n);

// Displays songs matching a selected genre.
void display_by_genre(const Song songs[], int n);

// Sorts and displays songs by stream count.
void display_by_streams(const Song songs[], int n);


#endif

