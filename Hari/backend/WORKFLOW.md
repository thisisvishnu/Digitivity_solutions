# Backend Workflow: Express.js + MySQL CRUD API

## Overview
This backend provides a RESTful API for managing products using Express.js and MySQL. It supports CRUD operations and soft deletion.

## Setup Steps
1. **Navigate to backend folder:**
   ```
   cd backend
   ```
2. **Install dependencies:**
   ```
   npm install express mysql2 body-parser
   ```
3. **Configure MySQL database:**
   - Use the `schema.sql` file to create the database and table:
     - Open your MySQL client (e.g., MySQL Workbench, CLI).
     - Run the contents of `schema.sql`.
   - Update `server.js` with your MySQL credentials if needed.

4. **Start the server:**
   ```
   node server.js
   ```
   - The server runs on port 4000 by default.

## API Endpoints
- `GET /products` — Fetch all products (excluding soft-deleted)
- `POST /products` — Add a new product
- `PUT /products/:id` — Update a product
- `DELETE /products/:id` — Soft delete (sets `deleted_at`)

## Soft Delete
Instead of removing products, the API sets the `deleted_at` field. Deleted products are excluded from fetches.

## Example Product Table Structure
| id | name           | price   | description | deleted_at |
|----|----------------|---------|-------------|------------|
| 1  | Sample Product | 19.99   | Example     | NULL       |

## Notes
- All endpoints return JSON.
- Errors are handled with appropriate status codes.
- Update credentials in `server.js` as needed.

---

# Frontend Workflow: React Table Component

## Overview
The frontend is a React app featuring a reusable table component for displaying and interacting with data.

## Setup Steps
1. **Navigate to myapp folder:**
   ```
   cd myapp
   ```
2. **Install dependencies:**
   ```
   npm install
   ```
3. **Start the app:**
   ```
   npm start
   ```
   - The app runs on http://localhost:3000

## Table Component Features
- **Reusable:** Accepts columns and data as props.
- **Filtering:** Input field to filter rows.
- **Sorting:** Click column headers to sort.
- **Creative Styling:** Custom CSS for a modern look.

## Example Usage
```
import Table from './Table';

const columns = [
  { header: 'ID', accessor: 'id' },
  { header: 'Name', accessor: 'name' },
  { header: 'Age', accessor: 'age' },
  { header: 'Country', accessor: 'country' },
  { header: 'Role', accessor: 'role' },
  { header: 'Status', accessor: 'status' }
];

const data = [
  { id: 1, name: 'Alice Johnson', age: 25, country: 'USA', role: 'Developer', status: 'Active' },
  // ...more rows
];

<Table columns={columns} data={data} />
```

## Customization
- Add or modify columns and data as needed.
- Integrate with backend API for dynamic data.

---

# Full Workflow
1. **Backend:**
   - Set up MySQL and run Express server.
   - Use API endpoints for product management.
2. **Frontend:**
   - Run React app.
   - Display and interact with product data using the table component.
3. **Integration (Optional):**
   - Fetch product data from backend API and pass to table component.

## Troubleshooting
- Ensure MySQL is running and accessible.
- Check credentials in `server.js`.
- Use browser console and terminal logs for debugging.

## Further Enhancements
- Add authentication.
- Connect frontend to backend via API calls.
- Add pagination, export, or more advanced table features.

---

For any issues, check logs and verify configuration files. Both backend and frontend are modular and can be extended as needed.
