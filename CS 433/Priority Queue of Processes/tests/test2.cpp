/**
 * @file test2.cpp
 * @author Denay Stokely
 * @brief Performance benchmark for priority-based process scheduling.
 * @course CS 433 - Operating Systems
 */

#include <iostream>
#include <chrono>
#include <cstdlib>
#include <iomanip>
#include <cassert>
#include "readyqueue.h"
#include "pcbtable.h"

using namespace std;

int main() {
    constexpr int PROCESS_COUNT = 500;
    constexpr int OPERATIONS = 1000000;
    constexpr int RANDOM_SEED = 1;

    cout << "========================================\n";
    cout << "Priority Queue of Processes\n";
    cout << "CS 433 - Operating Systems\n";
    cout << "Test 2: Performance Benchmark\n";
    cout << "========================================\n\n";

    // Preserve the original randomized workload.
    srand(RANDOM_SEED);

    // The PCBTable must outlive the ReadyQueue.
    PCBTable table(PROCESS_COUNT);
    ReadyQueue q2;

    // Create processes with randomized priorities.
    for (int i = 0; i < PROCESS_COUNT; ++i) {
        int priority = rand() % PCB::MAX_PRIORITY + 1;

        PCB* pcbPtr = new PCB(i + 1, priority);

        table.addPCB(pcbPtr, i);

        // Randomly insert approximately half the processes.
        if (rand() % 2 == 0) {
            q2.addPCB(pcbPtr);
        }
    }

    const int initialSize = q2.size();

    cout << "Benchmark configuration\n";
    cout << "Processes: " << PROCESS_COUNT << '\n';
    cout << "Operation attempts: " << OPERATIONS << '\n';
    cout << "Random seed: " << RANDOM_SEED << '\n';
    cout << "Initial ReadyQueue size: "
         << initialSize << "\n\n";

    int removeCount = 0;
    int insertCount = 0;

    // Begin performance measurement.
    const auto start = chrono::steady_clock::now();

    for (int i = 0; i < OPERATIONS; ++i) {
        int x = rand();

        if (x % 2 == 0) {
            // Remove the highest-priority process.
            if (!q2.isEmpty()) {
                q2.removePCB();
                ++removeCount;
            }
        } else {
            // Select a random process.
            int idx = rand() % PROCESS_COUNT;

            PCB* pcb = table.getPCB(idx);

            // Only insert processes not already queued.
            if (pcb->getState() != ProcState::READY) {
                int priority =
                    rand() % PCB::MAX_PRIORITY + 1;

                pcb->setPriority(priority);

                q2.addPCB(pcb);

                ++insertCount;
            }
        }
    }

    // End performance measurement.
    const auto end = chrono::steady_clock::now();

    const chrono::duration<double> runtime = end - start;

    const int finalSize = q2.size();

    const int successfulOperations =
        insertCount + removeCount;

    const int skippedOperations =
        OPERATIONS - successfulOperations;

    const double successRate =
        static_cast<double>(successfulOperations)
        / OPERATIONS * 100.0;

    const double throughput =
        runtime.count() > 0.0
        ? successfulOperations / runtime.count()
        : 0.0;

    // Verify queue accounting.
    const int expectedSize =
        initialSize + insertCount - removeCount;

    assert(finalSize == expectedSize);
    assert(finalSize >= 0);
    assert(finalSize <= PROCESS_COUNT);

    // Verify that READY states match the queue size.
    int readyCount = 0;

    for (int i = 0; i < PROCESS_COUNT; ++i) {
        if (table.getPCB(i)->getState()
            == ProcState::READY) {
            ++readyCount;
        }
    }

    assert(readyCount == finalSize);

    // Display benchmark results.
    cout << "========================================\n";
    cout << "Benchmark Results\n";
    cout << "========================================\n";

    cout << fixed << setprecision(6);

    cout << "Execution time: "
         << runtime.count() << " seconds\n";

    cout << "Successful removals: "
         << removeCount << '\n';

    cout << "Successful insertions: "
         << insertCount << '\n';

    cout << "Successful operations: "
         << successfulOperations << '\n';

    cout << "Skipped operations: "
         << skippedOperations << '\n';

    cout << "Final ReadyQueue size: "
         << finalSize << '\n';

    cout << setprecision(2);

    cout << "Operation success rate: "
         << successRate << "%\n";

    cout << "Throughput: "
         << throughput << " operations/second\n";

    cout << "Queue accounting: PASS\n";
    cout << "Process state consistency: PASS\n";

    cout << "\nFinal queue contents:\n";

    q2.displayAll();

    cout << "========================================\n";
    cout << "Performance benchmark completed!\n";
    cout << "========================================\n";

    return 0;
}