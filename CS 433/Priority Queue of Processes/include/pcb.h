/**
 * @file pcb.h
 * @author Denay Stokely
 * @brief Process Control Block for priority-based process scheduling.
 * @course CS 433 - Operating Systems
 */

#pragma once

#include <iostream>

// Possible states of a process.
enum class ProcState {
    NEW,
    READY,
    RUNNING,
    WAITING,
    TERMINATED
};

class PCB {
public:
    static constexpr unsigned int MIN_PRIORITY = 1;
    static constexpr unsigned int MAX_PRIORITY = 50;

private:
    unsigned int id;
    unsigned int priority;
    ProcState state;

    // Ensure priority remains within the supported range.
    static unsigned int validatePriority(unsigned int value) {
        if (value < MIN_PRIORITY) {
            return MIN_PRIORITY;
        }

        if (value > MAX_PRIORITY) {
            return MAX_PRIORITY;
        }

        return value;
    }

public:
    // Constructor
    PCB(unsigned int id = 0,
        unsigned int priority = MIN_PRIORITY,
        ProcState state = ProcState::NEW)
        : id(id),
          priority(validatePriority(priority)),
          state(state) {
    }

    // Destructor
    ~PCB() = default;

    // Return the process ID.
    unsigned int getID() const {
        return id;
    }

    // Return the process priority.
    unsigned int getPriority() const {
        return priority;
    }

    // Return the current process state.
    ProcState getState() const {
        return state;
    }

    // Update the process state.
    void setState(ProcState state) {
        this->state = state;
    }

    // Update the process priority.
    void setPriority(unsigned int priority) {
        this->priority = validatePriority(priority);
    }

    // Convert a process state into readable text.
    static const char* stateToString(ProcState state) {
        switch (state) {
            case ProcState::NEW:
                return "NEW";

            case ProcState::READY:
                return "READY";

            case ProcState::RUNNING:
                return "RUNNING";

            case ProcState::WAITING:
                return "WAITING";

            case ProcState::TERMINATED:
                return "TERMINATED";

            default:
                return "UNKNOWN";
        }
    }

    // Display process information.
    void display() const {
        std::cout << "ID: " << id
                  << ", Priority: " << priority
                  << ", State: " << stateToString(state)
                  << '\n';
    }
};