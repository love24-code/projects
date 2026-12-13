/**
 * @file pcbtable.h
 * @author Denay Stokely
 * @brief Manages Process Control Blocks in the system.
 * @course CS 433 - Operating Systems
 */

#pragma once

#include <vector>
#include <cstddef>
#include "pcb.h"

class PCBTable {
private:
    // Stores pointers to PCB objects owned by the table.
    std::vector<PCB*> table;

public:
    // Construct a PCB table with the specified capacity.
    PCBTable(int size = 100);

    // Release all PCB objects owned by the table.
    ~PCBTable();

    // Prevent accidental copying and double deletion.
    PCBTable(const PCBTable&) = delete;
    PCBTable& operator=(const PCBTable&) = delete;

    // Prevent ownership transfers through moving.
    PCBTable(PCBTable&&) = delete;
    PCBTable& operator=(PCBTable&&) = delete;

    // Check whether an index is within the table.
    bool isValidIndex(unsigned int idx) const {
        return idx < table.size();
    }

    // Return the capacity of the table.
    std::size_t capacity() const {
        return table.size();
    }

    // Retrieve a PCB at the specified index.
    // Returns nullptr if the index is invalid.
    PCB* getPCB(unsigned int idx);

    // Allow access using array-style indexing.
    PCB* operator[](unsigned int idx) {
        return getPCB(idx);
    }

    // Store a PCB at the specified index.
    // Ownership transfers to the table on successful insertion.
    // Invalid indices leave ownership with the caller.
    // Existing PCBs must not be replaced while referenced elsewhere.
    void addPCB(PCB* pcb, unsigned int idx);

    // Create and store a new PCB.
    void addNewPCB(unsigned int pid,
               unsigned int priority,
               unsigned int idx) {

    if (!isValidIndex(idx)) {
        return;
    }

    // Prevent replacement of a queued process.
    if (table[idx] != nullptr &&
        table[idx]->getState() == ProcState::READY) {
        return;
    }

    PCB* pcb = new PCB(pid, priority);
    addPCB(pcb, idx);
}
};