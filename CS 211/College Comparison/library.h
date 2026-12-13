#ifndef COLLEGE_LIBRARY_H
#define COLLEGE_LIBRARY_H

#include <iostream>
#include <string>

// Represents an individual college.
struct College
{
    std::string name;
    int cost = 0;
    int rate = 0;
};

// Displays college information and statistical results.
void display(const College a[], unsigned n);

// Searches for a college's cost or acceptance rate.
int search(const College a[], unsigned n,
           std::string name, std::string category);

// Sorting functions.
void sort_by_name(College a[], unsigned n);
void sort_by_cost(College a[], unsigned n);
void sort_by_rate(College a[], unsigned n);

#endif