import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Transaction } from '../models/stock.model';
import { PortfolioService } from '../services/portfolio.service';

@Component({
  selector: 'app-transaction-form',
  templateUrl: './transaction-form.component.html',
  styleUrls: ['./transaction-form.component.scss']
})
export class TransactionFormComponent implements OnInit {
  transactionForm: FormGroup;
  transactionTypes = [
    { value: 'buy', label: 'Buy' },
    { value: 'sell', label: 'Sell' }
  ];

  constructor(
    private fb: FormBuilder,
    private portfolioService: PortfolioService
  ) {
    this.transactionForm = this.fb.group({
      stockSymbol: ['', [Validators.required, Validators.pattern(/^[A-Z]{1,5}$/)]],
      type: ['buy', Validators.required],
      quantity: ['', [Validators.required, Validators.min(1)]],
      price: ['', [Validators.required, Validators.min(0.01)]],
      date: [new Date(), Validators.required],
      fees: ['0']
    });
  }

  ngOnInit(): void {
    // Component initialization
  }

  onSubmit(): void {
    if (this.transactionForm.valid) {
      const formValue = this.transactionForm.value;
      const transaction: Transaction = {
        id: this.generateId(),
        stockSymbol: formValue.stockSymbol.toUpperCase(),
        type: formValue.type,
        quantity: Number(formValue.quantity),
        price: Number(formValue.price),
        date: new Date(formValue.date),
        fees: Number(formValue.fees) || 0
      };

      this.portfolioService.addTransaction(transaction);
      this.transactionForm.reset();
      this.transactionForm.patchValue({
        type: 'buy',
        date: new Date(),
        fees: '0'
      });
    }
  }

  private generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }

  getErrorMessage(field: string): string {
    const control = this.transactionForm.get(field);
    if (control?.hasError('required')) {
      return `${field} is required`;
    }
    if (control?.hasError('pattern')) {
      return 'Enter a valid stock symbol (1-5 letters)';
    }
    if (control?.hasError('min')) {
      return `${field} must be greater than 0`;
    }
    return '';
  }
}
