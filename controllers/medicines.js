const pool = require('../config/db'); // pg Pool instance

// Create medicine
const createMedicine = async (req, res) => {
  try {
    const { name, discription, quantity, price } = req.body;

    const result = await pool.query(
      `INSERT INTO medicines (name, discription, quantity, price) 
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [name, discription, quantity, price]
    );

    res.json({ message: 'Medicine created successfully', medicine: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all medicines
const getAllMedicines = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM medicines ORDER BY id ASC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get single medicine by ID
const getMedicineById = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM medicines WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ message: 'Medicine not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update medicine
const updateMedicine = async (req, res) => {
  try {
    const { name, discription, quantity, price } = req.body;
    const { id } = req.params;

    const result = await pool.query(
      `UPDATE medicines 
       SET name = $1, discription = $2, quantity = $3, price = $4
       WHERE id = $5 RETURNING *`,
      [name, discription, quantity, price, id]
    );

    if (result.rows.length === 0) return res.status(404).json({ message: 'Medicine not found' });

    res.json({ message: 'Medicine updated successfully', medicine: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete medicine
const deleteMedicine = async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM medicines WHERE id = $1 RETURNING *', [req.params.id]);

    if (result.rows.length === 0) return res.status(404).json({ message: 'Medicine not found' });

    res.json({ message: 'Medicine deleted successfully', medicine: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Count medicines
const countMedicines = async (req, res) => {
  try {
    const result = await pool.query('SELECT COUNT(*) AS count FROM medicines');
    res.json({ count: parseInt(result.rows[0].count, 10) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Total stock (sum of quantities)
const totalMedicineQuantity = async (req, res) => {
  try {
    const result = await pool.query('SELECT SUM(quantity) AS total_quantity FROM medicines');
    res.json({ total_quantity: parseInt(result.rows[0].total_quantity, 10) || 0 });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
 
module.exports = {
  createMedicine,
  getAllMedicines,
  getMedicineById,
  updateMedicine,
  deleteMedicine,
  countMedicines,
  totalMedicineQuantity
};
