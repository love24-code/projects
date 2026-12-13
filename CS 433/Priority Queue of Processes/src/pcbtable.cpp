/**
 * @file pcbtable.cpp
 * @author Denay Stokely
 * @brief Implementation of the Process Control Block table.
 * @course CS 433 - Operating Systems
 */

#include "pcbtable.h"
#include <stdexcept>

using namespace std;

// Initialize the table with empty PCB pointers.
PCBTable::PCBTable(int size) {
    if (size < 0) {
        throw invalid_argument("PCBTable size cannot be negative.");
    }

    table.resize(size, nullptr);
}

// Release all PCB objects owned by the table.
PCBTable::~PCBTable() {
    for (PCB* pcb : table) {
        delete pcb;
    }
}

// Retrieve a PCB at the specified index.
PCB* PCBTable::getPCB(unsigned int idx) {
    if (!isValidIndex(idx)) {
        return nullptr;
    }

    return table[idx];
}

// Store a PCB at the specified index.
void PCBTable::addPCB(PCB* pcb, unsigned int idx) {
    // Reject invalid indices.
    if (!isValidIndex(idx)) {
        return;
    }

    // Avoid replacing a PCB with itself.
    if (table[idx] == pcb) {
        return;
    }

    // Prevent the same PCB from being owned by multiple slots.
    if (pcb != nullptr) {
        for (PCB* existingPCB : table) {
            if (existingPCB == pcb) {
                return;
            }
        }
    }

    // Do not delete a process currently in the ready queue.
    if (table[idx] != nullptr &&
        table[idx]->getState() == ProcState::READY) {

        // The caller retains ownership of the rejected pointer.
        return;
    }

    // Release the previous PCB before replacing it.
    delete table[idx];

    // Store the new PCB.
    table[idx] = pcb;
}