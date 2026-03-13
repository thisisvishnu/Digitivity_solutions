const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());


const db = mysql.createConnection({
  host: 'localhost',
  user: 'root', 
  password: '',
  database: 'products_db'
});

db.connect(err => {
  if (err) {
    console.error('MySQL connection error:', err);
    process.exit(1);
  }
  console.log('Connected to MySQL');
});

// GET /products - fetch all products (excluding soft-deleted)
app.get('/products', (req, res) => {
  db.query('SELECT * FROM products WHERE deleted_at IS NULL', (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(results);
  });
});

// POST /products - add a new product
app.post('/products', (req, res) => {
  const { name, price, description } = req.body;
  if (!name || price == null) {
    return res.status(400).json({ error: 'Name and price required' });
  }
  const sql = 'INSERT INTO products (name, price, description) VALUES (?, ?, ?)';
  db.query(sql, [name, price, description || null], (err, result) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.status(201).json({ id: result.insertId, name, price, description });
  });
});

// PUT /products/:id - update a product
app.put('/products/:id', (req, res) => {
  const { name, price, description } = req.body;
  const { id } = req.params;
  const sql = 'UPDATE products SET name = ?, price = ?, description = ? WHERE id = ? AND deleted_at IS NULL';
  db.query(sql, [name, price, description, id], (err, result) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Product not found or deleted' });
    res.json({ id, name, price, description });
  });
});

// DELETE /products/:id - soft delete a product
app.delete('/products/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'UPDATE products SET deleted_at = NOW() WHERE id = ? AND deleted_at IS NULL';
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Product not found or already deleted' });
    res.json({ message: 'Product soft deleted', id });
  });
});

// Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
