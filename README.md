# ExpenseSync

A full-stack expense sharing application built with React and Node.js.

## Setup

1.  **Backend Setup**:
    ```bash
    cd backend
    npm install
    npm start
    ```
    The server will run on `http://localhost:5000`.

2.  **Frontend Setup**:
    ```bash
    cd frontend
    npm install
    npm run dev
    ```
    The frontend will run on `http://localhost:5173` (or similar).

## Features

-   **Add Members**: Add people to the group.
-   **Add Expenses**: Record expenses paid by a member (split equally).
-   **Dashboard**: View net debts (who owes whom) with automatic cancellation.
-   **Transactions**: View history of expenses.
-   **Member Filter**: Filter debts by member.

## API Endpoints

-   `GET /members` - Get all members
-   `POST /members` - Add a member
-   `GET /expenses` - Get all expenses
-   `POST /expenses` - Add an expense
-   `GET /transactions` - Get sorted transactions
-   `GET /debts` - Get calculated pair-wise debts
