exports.login = (req, res) => {
  console.log('Login request body:', req.body); // <-- DEBUG

  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'email and password are required' });
  }

  db.query(
    'SELECT id, email, password_hash, role FROM users WHERE email=? LIMIT 1',
    [email],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!rows.length) return res.status(401).json({ error: 'invalid credentials' });

      const user = rows[0];
      const ok = bcrypt.compareSync(password, user.password_hash);
      if (!ok) return res.status(401).json({ error: 'invalid credentials' });

      const { token } = signToken(user);
      res.json({
        message: 'login successful',
        token,
        profile: { id: user.id, email: user.email, role: user.role }
      });
    }
  );
};
