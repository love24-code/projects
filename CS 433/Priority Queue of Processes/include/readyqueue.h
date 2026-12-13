/**
 * @file readyqueue.h
 * @author Denay Stokely
 * @brief Priority-based ready queue for process scheduling.
 * @course CS 433 - Operating Systems
 */

#pragma once

#include "pcb.h"

class ReadyQueue {
private:
    // Node representing a process in a priority-linked list.
    struct Node {
        PCB* pcb;
        Node* next;
    };

    // Supported process priority range.
    static constexpr int MIN_PRIORITY = PCB::MIN_PRIORITY;
    static constexpr int MAX_PRIORITY = PCB::MAX_PRIORITY;
    static constexpr int QUEUE_COUNT = MAX_PRIORITY + 1;

    // Array of linked lists indexed by priority.
    // Index 0 is unused.
    Node* queues[QUEUE_COUNT];

    // Total number of processes in the ready queue.
    int count;

public:
    // Initialize an empty ready queue.
    ReadyQueue();

    // Release all allocated queue nodes.
    // PCB objects remain owned by PCBTable.
    ~ReadyQueue();

    // Prevent accidental copying and double deletion.
    ReadyQueue(const ReadyQueue&) = delete;
    ReadyQueue& operator=(const ReadyQueue&) = delete;

    // Prevent accidental ownership transfers.
    ReadyQueue(ReadyQueue&&) = delete;
    ReadyQueue& operator=(ReadyQueue&&) = delete;

    // Insert a process into its corresponding priority list.
    void addPCB(PCB* pcbPtr);

    // Remove and return the highest-priority process.
    // Returns nullptr if the queue is empty.
    PCB* removePCB();

    // Return the total number of queued processes.
    int size();

    // Display processes in descending priority order.
    void displayAll();

    // Check whether the ready queue is empty.
    bool isEmpty() const {
        return count == 0;
    }
};