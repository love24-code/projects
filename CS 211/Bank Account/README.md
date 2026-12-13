# Bank Account Transaction System

## Project Overview

A C++ banking transaction simulation that processes deposits, withdrawals, and undo/redo operations using a custom linked-list stack.

Originally developed as a CS211 coursework assignment at California State University San Marcos and subsequently refined for portfolio presentation.

## Features

- Account balance management
- Deposit and withdrawal processing
- Undo and redo functionality
- Custom linked-list transaction stacks
- Transaction file processing
- Transaction amount validation
- Insufficient funds detection
- Formatted account balance output

## Programming Concepts

- Object-oriented programming
- Classes and encapsulation
- Operator overloading
- Friend functions
- Linked lists
- Stack data structures
- Dynamic memory allocation
- Pointers and references
- File input and output

## Technologies

- C++17
- GCC
- Git and GitHub

## Project Structure

```text
Bank Account/
├── Account.cpp
├── Account.h
├── TransactionStack.cpp
├── TransactionStack.h
├── main.cpp
├── transactions.dat
└── README.md
```

## Compilation

```bash
g++ -std=c++17 -Wall -Wextra main.cpp Account.cpp TransactionStack.cpp -o bank_transaction.exe
```

## Execution

```powershell
.\bank_transaction.exe
```

## Example Transactions

| Transaction | Account Balance |
|---|---:|
| Initial balance | $0.00 |
| Deposit $100 | $100.00 |
| Withdraw $50 | $50.00 |
| Deposit $25 | $75.00 |
| Undo | $50.00 |
| Redo | $75.00 |

## Limitations

This application is an educational banking simulation rather than a production financial system. It uses floating-point monetary values, a single predefined account, file-based transaction input, and in-memory transaction history.

## Future Development

A separate advanced banking simulator is planned to incorporate account registration, authentication, multiple account types, database integration, financial analytics, transaction history, security controls, and an interactive user interface.

## Author

Denay Stokely

California State University San Marcos — Computer Science

Febuary 2024

## Academic Context

Originally developed for CS211 and refined for professional portfolio presentation while preserving the original data structure implementation.