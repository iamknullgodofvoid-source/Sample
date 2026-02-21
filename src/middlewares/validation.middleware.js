import { z } from 'zod';

/**
 * Validation middleware factory
 * @param {z.ZodSchema} schema - Zod schema to validate against
 * @param {string} source - Source of data to validate ('body', 'params', 'query')
 * @returns {Function} Express middleware function
 */
export const validate = (schema, source = 'body') => {
  return async (req, res, next) => {
    try {
      // Get the data based on source
      const data = req[source];

      // Validate and parse the data
      const validatedData = await schema.parseAsync(data);

      // Replace the request data with validated and sanitized data
      req[source] = validatedData;

      next();
    } catch (error) {
      // Handle Zod validation errors
      if (error instanceof z.ZodError) {
        const errors = error.errors.map((err) => ({
          field: err.path.join('.'),
          message: err.message,
        }));

        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors,
        });
      }

      // Handle other errors
      return res.status(500).json({
        success: false,
        message: 'Internal server error during validation',
      });
    }
  };
};
