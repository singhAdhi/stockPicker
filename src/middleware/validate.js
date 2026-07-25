// src/middleware/validate.js

const validate = (schema) => {
  return (req, res, next) => {
    // Try to parse/validate the request body
    const result = schema.safeParse(req.body)

    if (!result.success) {
      // Get all validation errors
      const errors = result.error.errors.map(err => ({
        field: err.path.join('.'),
        message: err.message
      }))

      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors
      })
    }

    // Data is valid. Replace body with validated data.
    req.body = result.data
    next()
  }
}

export default validate