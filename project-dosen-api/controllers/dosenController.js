const db = require('../config/db');

exports.getAll = (req, res) => {
  db.query('SELECT * FROM dosen', (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
    });
};

exports.getById = (req, res) => {
    db.query(
    'SELECT * FROM dosen WHERE nidn = ?',
    [req.params.id],
    (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result[0]);
    }
    );
};

exports.create = (req, res) => {
    const { nidn, nama_dosen, gender, prodi, email } = req.body;

    db.query(
    'INSERT INTO dosen VALUES (?,?,?,?,?)',
    [nidn, nama_dosen, gender, prodi, email],
    (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: 'Data dosen berhasil ditambahkan' });
    }
    );
};

exports.update = (req, res) => {
    const { nama_dosen, gender, prodi, email } = req.body;

    db.query(
    'UPDATE dosen SET nama_dosen=?, gender=?, prodi=?, email=? WHERE nidn=?',
    [nama_dosen, gender, prodi, email, req.params.id],
    (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: 'Data dosen berhasil diperbarui' });
    }
    );
};

exports.delete = (req, res) => {
    db.query(
    'DELETE FROM dosen WHERE nidn=?',
    [req.params.id],
    (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: 'Data dosen berhasil dihapus' });
    }
    );
};
