function notFound(req, res) {
  res.status(404).json({ error: 'Route not found' });
}

// needs all 4 params so express knows it's an error handler
function errorHandler(err, req, res, next) {
  // bad JSON in the body
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON' });
  }

  console.error(err);
  res.status(500).json({ error: 'Something went wrong' });
}

module.exports = { notFound, errorHandler };
