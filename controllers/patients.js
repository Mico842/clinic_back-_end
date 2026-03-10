// controllers/patientController.js
const pool = require('../config/db');

// ✅ Create a new patient
exports.createpatients = async (req, res) => {
  try {
    const { 
      full_name, 
      email, 
      phone_number, 
      date_of_birth, 
      medical_concern,
      appointments,   
      app_date,       
      status,         
      date_out,
      decision        
    } = req.body;

    const result = await pool.query(
      `INSERT INTO patients 
        (full_name, email, phone_number, date_of_birth, medical_concern, appointments, app_date, status, date_out, decision) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, COALESCE($10, 'Pending')) 
       RETURNING *`,
      [full_name, email, phone_number, date_of_birth, medical_concern, appointments, app_date, status, date_out, decision]
    );

    res.json({ message: 'Patient created successfully', patient: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Count all patients
exports.countpatients = async (req, res) => {
  try {
    const result = await pool.query('SELECT COUNT(*) AS count FROM patients');
    res.json({ count: parseInt(result.rows[0].count, 10) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get all patients
exports.getAllpatients = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM patients ORDER BY id ASC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get one patient by ID
exports.getpatientsById = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM patients WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) 
      return res.status(404).json({ message: 'Patient not found' });

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Update patient details
exports.updatepatients = async (req, res) => {
  try {
    const { 
      full_name, 
      email, 
      phone_number, 
      date_of_birth, 
      medical_concern,
      appointments,
      app_date,
      status,
      date_out,
      decision    
    } = req.body;

    const { id } = req.params;

    const result = await pool.query(
      `UPDATE patients 
       SET full_name = $1, 
           email = $2, 
           phone_number = $3, 
           date_of_birth = $4, 
           medical_concern = $5,
           appointments = $6,
           app_date = $7,
           status = $8,
           date_out = $9,
           decision = COALESCE($10, decision)
       WHERE id = $11
       RETURNING *`,
      [full_name, email, phone_number, date_of_birth, medical_concern, appointments, app_date, status, date_out, decision, id]
    );

    if (result.rows.length === 0) 
      return res.status(404).json({ message: 'Patient not found' });

    res.json({ message: 'Patient updated successfully', patient: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Delete patient
exports.deletepatients = async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM patients WHERE id = $1 RETURNING *', [req.params.id]);

    if (result.rows.length === 0) 
      return res.status(404).json({ message: 'Patient not found' });

    res.json({ message: 'Patient deleted successfully', patient: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Approve patient
exports.approvePatient = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `UPDATE patients 
       SET decision = 'Approved', status = 'approved_request'
       WHERE id = $1 
       RETURNING *`,
      [id]
    );
    if (result.rows.length === 0)
      return res.status(404).json({ message: 'Patient not found' });

    res.json({ message: 'Patient approved successfully', patient: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Reject patient
exports.rejectPatient = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `UPDATE patients 
       SET decision = 'Rejected', status = 'rejected_request'
       WHERE id = $1 
       RETURNING *`,
      [id]
    );
    if (result.rows.length === 0)
      return res.status(404).json({ message: 'Patient not found' });

    res.json({ message: 'Patient rejected successfully', patient: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
