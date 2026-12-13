/**
 * @file readyqueue.cpp
 * @author Denay Stokely
 * @brief Implementation of a priority-based process ready queue.
 * @course CS 433 - Operating Systems
 */

#include "readyqueue.h"
#include <iostream>

using namespace std;

// Initialize all priority lists and the process count.
ReadyQueue::ReadyQueue()
    : queues{}, count(0) {
}

// Release all allocated linked-list nodes.
ReadyQueue::~ReadyQueue() {
    for (int p = MIN_PRIORITY; p <= MAX_PRIORITY; ++p) {
        Node* current = queues[p];

        while (current != nullptr) {
            Node* next = current->next;

            delete current;

            current = next;
        }

        queues[p] = nullptr;
    }

    count = 0;
}

// Insert a process into its corresponding priority list.
void ReadyQueue::addPCB(PCB* pcbPtr) {
    // Reject invalid pointers.
    if (pcbPtr == nullptr) {
        return;
    }

    // Prevent duplicate insertion under the scheduling model.
    if (pcbPtr->getState() == ProcState::READY) {
        return;
    }

    int priority = static_cast<int>(pcbPtr->getPriority());

    // Defensive priority validation.
    if (priority < MIN_PRIORITY) {
        priority = MIN_PRIORITY;
    }

    if (priority > MAX_PRIORITY) {
        priority = MAX_PRIORITY;
    }

    // Insert the process at the head of its priority list.
    Node* newNode = new Node{
        pcbPtr,
        queues[priority]
    };

    queues[priority] = newNode;

    // Update process state and queue size.
    pcbPtr->setState(ProcState::READY);

    ++count;
}

// Remove and return the highest-priority process.
PCB* ReadyQueue::removePCB() {
    // Return immediately if the queue is empty.
    if (isEmpty()) {
        return nullptr;
    }

    // Search from highest to lowest priority.
    for (int p = MAX_PRIORITY; p >= MIN_PRIORITY; --p) {
        if (queues[p] != nullptr) {
            Node* node = queues[p];

            // Remove the first node from this priority list.
            queues[p] = node->next;

            PCB* pcb = node->pcb;

            // Release the queue node, not the PCB.
            delete node;

            // Update process state and queue size.
            pcb->setState(ProcState::RUNNING);

            --count;

            return pcb;
        }
    }

    return nullptr;
}

// Return the number of processes in the ready queue.
int ReadyQueue::size() {
    return count;
}

// Display all processes in descending priority order.
void ReadyQueue::displayAll() {
    cout << "ReadyQueue: " << '\n';

    for (int p = MAX_PRIORITY; p >= MIN_PRIORITY; --p) {
        const Node* current = queues[p];

        while (current != nullptr) {
            cout << "ID: " << current->pcb->getID()
                 << ", Priority: "
                 << current->pcb->getPriority()
                 << '\n';

            current = current->next;
        }
    }

    cout << '\n';
}