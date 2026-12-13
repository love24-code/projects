#include <iostream>
#include <fstream>
#include <string>
#include "TransactionStack.h"
#include "Account.h"
#include <cmath>

using namespace std;

int main()
{
    Account account("Christian Troy Jackson");

    TransactionStack undo_stack;
    TransactionStack redo_stack;

    ifstream fin("transactions.dat");

    if (!fin.is_open())
    {
        cout << "File not found." << endl;
    }
    else
    {
        cout << account << endl;

        string transaction_type;
        double amount = 0.0;

        while (fin >> transaction_type)
        {
            if (transaction_type == "deposit" ||
                transaction_type == "withdraw")
            {
                if (!(fin >> amount))
                {
                    cout << "Invalid transaction amount." << endl;
                    break;
                }

                if (!isfinite(amount) || amount <= 0.0)
                {
                    cout << "Error: Transaction amount must be "
                         << "a positive, finite number." << endl;

                    continue;
                }
            }

            if (transaction_type == "deposit")
            {
                cout << "After processing deposit "
                     << amount << ": ";

                if (account.make_deposit(amount,
                                         undo_stack,
                                         redo_stack))
                {
                    cout << account << endl;
                }
            }
            else if (transaction_type == "withdraw")
            {
                cout << "After processing withdrawal "
                     << amount << ": ";

                if (account.make_withdraw(amount,
                                          undo_stack,
                                          redo_stack))
                {
                    cout << account << endl;
                }
            }
            else if (transaction_type == "undo")
            {
                cout << "Processing undo: ";

                account.undo(undo_stack, redo_stack);

                cout << account << endl;
            }
            else if (transaction_type == "redo")
            {
                cout << "Processing redo: ";

                account.redo(undo_stack, redo_stack);

                cout << account << endl;
            }
            else
            {
                cout << "Unknown transaction: "
                     << transaction_type << endl;
            }
        }

        cout << "\nFinal Account Status\n";
        cout << account << endl;
    }

    fin.close();

    cout << "\nPress Enter to exit...";
    cin.get();

    return 0;
}
