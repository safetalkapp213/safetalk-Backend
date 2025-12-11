import { statusCode } from "../utils/statusCode";

// errorMiddleware.js
import { AppError } from "./errors";

function errorHandler(err, req, res, next) {
  console.error(err.stack);

  if (err instanceof AppError) {
    res.status(err.statusCode).send({
      status: err.status,
      message: err.message,
      error: err,
    });
  } else {
    res.status(500).send({
      status: "error",
      message: "Internal Server Error",
      error: err,
    });
  }
}

const resourceNotFoundErrorMiddleware = (req, res, next) => {
  const error = new Error(`Resource Not Found - ${req.originalUrl}`);
  res.status(statusCode.HTTP_404_BAD_REQUEST);
  next(error);
};

const errorHandlerMiddleware = (err, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message;

  res.status(statusCode).json({
    message,
    stack: process.env.NODE_ENV === "production" ? "🥞" : err.stack,
  });
};

export { resourceNotFoundErrorMiddleware, errorHandlerMiddleware };
