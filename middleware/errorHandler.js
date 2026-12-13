// Handle unknown routes
const notFoundHandler = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`,
  });
};

// Global error-handling middleware
const globalErrorHandler = (err, req, res, next) => {
  // Handle malformed JSON payloads from express.json()
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON payload format.',
    });
  }

  // Log error internally for server debugging
  console.error('[Server Error]:', err);

  // Return clean 500 response without leaking raw stack trace
  return res.status(500).json({
    success: false,
    message: 'Internal Server Error. Please try again later.',
  });
};

module.exports = { notFoundHandler, globalErrorHandler };