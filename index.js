import dotenv from "dotenv";
import path from "path";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { rateLimit } from "express-rate-limit";
import "colors";
import helmet from "helmet";
import mongoSanitize from "express-mongo-sanitize";
import xss from "xss-clean";
import hpp from "hpp";
import globalError from "./src/middleware/errorHandlerFunctions.js";
import connectDataBase from "./src/connectDatabase/connectDataBase.js";
import authRoutes from "./src/routes/authenticationRoutes.js";
import aadminRoutes from "./src/routes/adminRoutes.js";
import bookingRoutes from "./src/routes/bookingRoutes.js";
import therapistRoutes from "./src/routes/therapyRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";
import profilePictureRoutes from "./src/routes/profilePictureRoutes.js";
import { fileURLToPath } from "url";
import qs from "qs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();
const app = express();
const PORT = 1100;
// app.use(cors());
app.use(
  cors({
    origin: ["http://localhost:5173", "https://www.openhorizoninnovations.com"],
    credentials: true, // Allows sending cookies
  })
);
// parses repeated keys into arrays automatically
app.set("query parser", (str) => qs.parse(str));
// cookie parser middleware
app.use(cookieParser());
// sets http security header
app.use(helmet.crossOriginResourcePolicy({ policy: "cross-origin" }));
// sets rate limiting
app.use(express.json({ limit: "10kb" }));
//prevents mongodb/nosql injection
app.use(mongoSanitize());
// prevents xss attack
app.use(xss());
// prevent HTTP Parameter Pollution
// add parameters you want hpp to ignore in the whitelist array e.g duration, name, email fields etc
app.use(hpp({ whitelist: [] }));

// handle uncaught exception error
process.on("uncaughtException", (err) => {
  console.log(
    `Uncaught Exception Error \nerror name: ${err.name} \n error message: ${err.message}`
  );
  process.exit(1);
});

// connect database
connectDataBase();

/**
 *  limiter limit the number of request per  windowMs. If the limit is exceeded before that time
an error message is sent to the user and the user can only respond after that period of timne
 * 
 */
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
  standardHeaders: "draft-7", // draft-6: `RateLimit-*` headers; draft-7: combined `RateLimit` header
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
  // store: ... , // Redis, Memcached, etc. See below.
  message: "You have exceeded your login limit, try again after 15 mins",
});

app.use("/public", express.static(path.join(__dirname, "public")));
app.use((req, res, next) => {
  console.log("Raw query string:", req.url);
  next();
});
// Apply the rate limiting middleware to all requests.
// app.use("/login", limiter);

const apiversion = "/api/v1/";

app.use(apiversion, authRoutes);
app.use(`${apiversion}admin`, aadminRoutes);
app.use(`${apiversion}booking`, bookingRoutes);
app.use(`${apiversion}therapist`, therapistRoutes);
app.use(`${apiversion}user`, userRoutes);
app.use(`${apiversion}profile-picture`, profilePictureRoutes);

// test endpoint
app.get("/test", (req, res) => {
  console.log("testing test endpoint test");
  res.status(200).json({ message: "test endpoint healthy" });
});

// handle global error
app.use(globalError);

const server = app.listen(PORT, () => {
  console.log(`Safe talk Server is running on port ${PORT}`.blue);
});

// hanlde unhandles rejection error
process.on("unhandledRejection", (err) => {
  console.log(
    `Unhandled Rejection Error \nerror name: ${err.name} \n error message: ${err.message}`
  );
  server.close(() => {
    process.exit(1);
  });
});
