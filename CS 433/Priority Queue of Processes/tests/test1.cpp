/**
 * @file test1.cpp
 * @author Denay Stokely
 * @brief Functional testing of priority-based process scheduling.
 * @course CS 433 - Operating Systems
 */

#include <iostream>
#include <cassert>
#include "readyqueue.h"
#include "pcbtable.h"

using namespace std;

int main() {
    cout << "========================================\n";
    cout << "Priority Queue of Processes\n";
    cout << "CS 433 - Operating Systems\n";
    cout << "Test 1: Functional Correctness\n";
    cout << "========================================\n\n";

    // The PCBTable must outlive the ReadyQueue.
    PCBTable table;
    ReadyQueue q1;

    // Initialize 50 processes with matching IDs and priorities.
    for (int i = 1; i <= 50; ++i) {
        table.addNewPCB(i, i, i);
    }

    // Verify initial queue state.
    assert(q1.isEmpty());
    assert(q1.size() == 0);

    // Test 1: Insert five processes.
    cout << "Test 1: Insert processes 15, 6, 23, 39, 8\n";

    for (int id : {15, 6, 23, 39, 8}) {
        q1.addPCB(table.getPCB(id));

        assert(table.getPCB(id)->getState()
               == ProcState::READY);
    }

    assert(q1.size() == 5);

    q1.displayAll();

    // Test 2: Remove the highest-priority process.
    cout << "Test 2: Remove highest-priority process\n";

    PCB* p = q1.removePCB();

    assert(p != nullptr);
    assert(p->getID() == 39);
    assert(p->getState() == ProcState::RUNNING);
    assert(q1.size() == 4);

    q1.displayAll();

    // Test 3: Insert additional processes.
    cout << "Test 3: Insert processes 47, 1, 37, 5\n";

    for (int id : {47, 1, 37, 5}) {
        q1.addPCB(table.getPCB(id));
    }

    assert(q1.size() == 8);

    q1.displayAll();

    // Test 4: Remove the new highest-priority process.
    cout << "Test 4: Remove highest-priority process\n";

    p = q1.removePCB();

    assert(p != nullptr);
    assert(p->getID() == 47);
    assert(p->getState() == ProcState::RUNNING);
    assert(q1.size() == 7);

    q1.displayAll();

    // Test 5: Reinsert and add processes.
    cout << "Test 5: Insert processes 47, 17, 39, 12, 19\n";

    for (int id : {47, 17, 39, 12, 19}) {
        q1.addPCB(table.getPCB(id));
    }

    assert(q1.size() == 12);

    q1.displayAll();

    // Test 6: Verify the complete removal sequence.
    cout << "Test 6: Remove all processes by priority\n";

    const int expectedOrder[] = {
        47, 39, 37, 23, 19, 17,
        15, 12, 8, 6, 5, 1
    };

    for (int expectedID : expectedOrder) {
        p = q1.removePCB();

        assert(p != nullptr);
        assert(p->getID()
               == static_cast<unsigned int>(expectedID));

        assert(p->getState() == ProcState::RUNNING);

        p->display();
    }

    assert(q1.isEmpty());
    assert(q1.size() == 0);

    // Test 7: Remove from an empty queue.
    cout << "\nTest 7: Empty queue protection\n";

    assert(q1.removePCB() == nullptr);

    cout << "PASS\n";

    // Test 8: Attempt to insert a null pointer.
    cout << "\nTest 8: Null-pointer protection\n";

    q1.addPCB(nullptr);

    assert(q1.isEmpty());

    cout << "PASS\n";

    // Test 9: Attempt duplicate insertion.
    cout << "\nTest 9: Duplicate insertion protection\n";

    q1.addPCB(table.getPCB(10));
    q1.addPCB(table.getPCB(10));

    assert(q1.size() == 1);

    p = q1.removePCB();

    assert(p != nullptr);
    assert(p->getID() == 10);
    assert(q1.isEmpty());

    cout << "PASS\n";

    cout << "\n========================================\n";
    cout << "All functional tests passed!\n";
    cout << "========================================\n";

    return 0;
}