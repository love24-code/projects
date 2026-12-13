# Priority Queue of Processes

## Project Overview

A C++ implementation of a priority-based process scheduling system developed for CS 433 – Operating Systems at California State University San Marcos.

The project simulates how an operating system manages processes waiting for CPU execution. Processes are organized according to their assigned priority, allowing the scheduler to select the highest-priority process for execution.

## Features

- Priority-based process scheduling.
- Process Control Block (PCB) management.
- Custom array-based linked-list priority queue.
- Support for 50 priority levels.
- Process state management.
- Dynamic memory allocation and deallocation.
- Input and index validation.
- Null-pointer and duplicate insertion protection.
- Functional correctness testing.
- Performance benchmarking with one million scheduling operation attempts.

## Technologies

- C++17
- Object-Oriented Programming
- Linked Lists
- Priority Queues
- Dynamic Memory Management
- Standard Template Library (STL)
- GCC / MinGW
- Git

## System Architecture

| Component | Description |
|---|---|
| PCB | Stores process identification, priority, and execution state. |
| PCBTable | Manages PCB objects, indexed access, and memory ownership. |
| ReadyQueue | Organizes processes by priority and selects the highest-priority process for execution. |
| Test 1 | Evaluates scheduling correctness and process state transitions. |
| Test 2 | Evaluates scheduling performance using a randomized workload. |

## Scheduling Algorithm

The ready queue consists of an array of linked lists representing priority levels 1 through 50. Higher numerical values represent higher priorities.

Processes are inserted at the head of their corresponding priority list. During removal, the scheduler searches from priority 50 down to priority 1 and selects the first available process.

Processes with equal priorities follow Last In, First Out (LIFO) ordering.

When a process enters the ready queue, its state changes to READY. When selected for execution, its state changes to RUNNING.

## Project Structure

```
Priority Queue of Processes/
├── docs/
│   └── Assignment Report
├── include/
│   ├── pcb.h
│   ├── pcbtable.h
│   └── readyqueue.h
├── src/
│   ├── pcbtable.cpp
│   └── readyqueue.cpp
├── tests/
│   ├── test1.cpp
│   ├── test2.cpp
│   └── reference/
│       ├── test1_out
│       └── test2_out
└── README.md
```

## Build and Run

### Requirements

- C++17-compatible compiler
- GCC or MinGW
- Terminal or PowerShell

### Create Build Directory

```powershell
New-Item -ItemType Directory -Force build
```

### Compile Functional Test

```powershell
g++ -std=c++17 -Wall -Wextra -Werror -Iinclude src/pcbtable.cpp src/readyqueue.cpp tests/test1.cpp -o build/test1.exe
```

### Compile Performance Benchmark

```powershell
g++ -std=c++17 -Wall -Wextra -Werror -Iinclude src/pcbtable.cpp src/readyqueue.cpp tests/test2.cpp -o build/test2.exe
```

### Execute

```powershell
.\build\test1.exe
.\build\test2.exe
```

## Testing

### Functional Correctness

The functional test evaluates:

- Process insertion and removal.
- Highest-priority process selection.
- Process state transitions.
- Process reinsertion.
- Queue size consistency.
- Empty queue handling.
- Null-pointer protection.
- Duplicate insertion protection.

### Performance Benchmark

The performance test simulates a randomized scheduling workload using the following configuration:

| Parameter | Value |
|---|---:|
| Number of processes | 500 |
| Scheduling operation attempts | 1,000,000 |
| Minimum priority | 1 |
| Maximum priority | 50 |
| Random seed | 1 |

The benchmark reports execution time, successful insertions and removals, skipped operations, throughput, and queue consistency.

## Algorithm Complexity

| Operation | Time Complexity |
|---|---|
| Process insertion | O(1) |
| Highest-priority removal | O(P) |
| Queue size retrieval | O(1) |
| Queue display | O(P + n) |
| PCB lookup | O(1) |
| PCB table insertion | O(m) |

Where:

- P represents the number of supported priority levels.
- n represents the number of queued processes.
- m represents the PCB table capacity.

Because the number of priority levels is fixed at 50, ready queue insertion and removal have constant time complexity with respect to the number of processes.

## Learning Outcomes

This project demonstrates practical understanding of:

- Operating system process management.
- Priority-based CPU scheduling.
- Process Control Blocks.
- Custom data structure implementation.
- Object-oriented software development.
- Memory ownership and resource management.
- Algorithm complexity analysis.
- Software testing and performance evaluation.

## Academic Context

Originally developed as Programming Assignment 1 for CS 433 – Operating Systems.

The project was subsequently refactored to improve readability, memory management, defensive programming, testing, and documentation while preserving the original scheduling algorithm and academic requirements.

## Author

**Denay Stokely**

Computer Science — California State University San Marcos

- [GitHub](https://github.com/love24-code