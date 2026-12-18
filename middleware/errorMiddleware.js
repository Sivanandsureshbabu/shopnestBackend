const errorMiddleware = (err, req, res, next) => {
  console.error(err);

  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  // MongoDB invalid ID
  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid ID";
  }

  // Mongoose validation error
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((error) => error.message)
      .join(", ");
  }

  // Duplicate email or other unique field
  if (err.code === 11000) {
    statusCode = 400;
    message = "Duplicate value already exists";
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};

export default errorMiddleware;
