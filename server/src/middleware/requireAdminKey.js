module.exports = function requireAdminKey(req, res, next) {
  const key = process.env.ADMIN_KEY;
  if (!key) return res.status(503).json({ message: 'Admin access is not configured.' });
  if (req.get('x-admin-key') !== key) return res.status(401).json({ message: 'Invalid admin key.' });
  next();
};
