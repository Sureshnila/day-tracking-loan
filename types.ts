export interface Entity {
  id: string;
  name: string; // Used for both Customer Name and Supplier Name
  address: string;
  idNumber: string;
  durationDays: number;
  dueDate: string; // ISO Date String
  loanAmount: number;
  createdAt: string; // ISO Date String
}

export interface User {
  username: string;
  isAuthenticated: boolean;
}

export type ViewState = 'LOGIN' | 'DASHBOARD' | 'CUSTOMERS' | 'SUPPLIERS';

export type EntityType = 'customer' | 'supplier';
