#include "TransactionStack.h"

TransactionStack:: TransactionStack(){
  top_=nullptr;
}

void TransactionStack::push(const string&transaction_type, double amount){
  Transaction *newTransaction = new Transaction;
  newTransaction->transaction_type = transaction_type;
  newTransaction->amount = amount;
  newTransaction->under = top_;
  top_ = newTransaction;
}

// Releases all dynamically allocated transaction nodes.
TransactionStack::~TransactionStack()
{
    clear();
}

Transaction* TransactionStack::top() const{
  return top_;
}

void TransactionStack::pop(){
  if(!top_){
    return;
  }
  Transaction* temp = top_;

  top_ = top_ ->under;
    delete temp;
}

// Removes all transactions while preserving the stack object.
void TransactionStack::clear()
{
    while (top_ != nullptr)
    {
        pop();
    }
}

ostream& operator<<(ostream& out, const TransactionStack& obj){
    Transaction* ptr = obj.top_;
    while(ptr){
        out << ptr->transaction_type << " " << ptr->amount << endl;
        ptr = ptr->under;
    }
    return out;
}

