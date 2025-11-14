# Firestore Data Models

This document outlines the data models for the Firestore database.

## Users

User data is handled by Firebase Authentication. We will use the UID provided by Firebase Auth to associate data with users.

## Transactions

The `transactions` collection stores all income and expense records.

- **Collection:** `transactions`
- **Document ID:** Auto-generated

**Fields:**

| Field         | Type        | Description                                       |
|---------------|-------------|---------------------------------------------------|
| `userId`      | `string`    | The UID of the user who created the transaction.  |
| `type`        | `string`    | The type of transaction ('income' or 'expense').  |
| `amount`      | `number`    | The amount of the transaction.                    |
| `date`        | `timestamp` | The date and time of the transaction.             |
| `description` | `string`    | A description of the transaction.                 |
| `categoryId`  | `string`    | The ID of the category for this transaction.      |

## Categories

The `categories` collection stores the different categories for transactions. This can include default categories and user-created categories.

- **Collection:** `categories`
- **Document ID:** Auto-generated

**Fields:**

| Field       | Type      | Description                                                                 |
|-------------|-----------|-----------------------------------------------------------------------------|
| `userId`    | `string`  | The UID of the user who created the category. Null for default categories.  |
| `name`      | `string`  | The name of the category (e.g., "Makanan & Minuman").                      |
| `isDefault` | `boolean` | `true` if this is a default category, `false` if user-created.                |
| `icon`      | `string`  | The name of the icon to display for the category.                           |


## Budgets

The `budgets` collection stores the monthly budget for each category.

- **Collection:** `budgets`
- **Document ID:** Auto-generated

**Fields:**

| Field        | Type     | Description                                               |
|--------------|----------|-----------------------------------------------------------|
| `userId`     | `string` | The UID of the user who created the budget.               |
| `categoryId` | `string` | The ID of the category for this budget.                   |
| `amount`     | `number` | The budgeted amount for the month.                        |
| `month`      | `string` | The month of the budget in 'YYYY-MM' format.              |
