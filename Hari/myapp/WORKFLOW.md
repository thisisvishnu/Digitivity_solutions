# Full Project Workflow & Explanation

## Backend (Express.js + MySQL)

### 1. Setup
- Go to the backend folder:
  ```
  cd backend
  ```
- Install dependencies:
  ```
  npm install express mysql2 body-parser
  ```
- Set up MySQL:
  - Use `schema.sql` to create the database and table.
  - Update credentials in `server.js` if needed.

### 2. Running the Server
- Start the server:
  ```
  node server.js
  ```
- Server runs on port 4000.

### 3. API Endpoints
- `GET /products`: Fetch all products (not deleted)
- `POST /products`: Add a product
- `PUT /products/:id`: Update a product
- `DELETE /products/:id`: Soft delete (sets `deleted_at`)

### 4. Soft Delete
- Products are not removed, but marked deleted with `deleted_at`.

---

## Frontend (React Table Component)

### 1. Setup
- Go to the myapp folder:
  ```
  cd myapp
  ```
- Install dependencies:
  ```
  npm install
  ```
- Start the app:
  ```
  npm start
  ```
- App runs on http://localhost:3000

### 2. Table Component Features
- Accepts columns and data as props.
- Supports filtering and sorting.
- Custom creative styling.

### 3. Example Usage
```
<Table columns={columns} data={data} />
```

---

## Integration
- Fetch product data from backend and display in frontend table.
- Use `fetch` or `axios` in React to call backend endpoints.

---

## Troubleshooting
- Check MySQL connection and credentials.
- Use logs for debugging.
- Ensure ports are not blocked.

---

## Extending
- Add authentication, pagination, or more features as needed.
- Both backend and frontend are modular and easy to extend.
