import mongoose from "mongoose";
import colors from "colors";
import dotenv from "dotenv";

dotenv.config();
const connectDataBase = async () => {
  console.log(
    "process.env.MONGODB_SAFETALK_CONNECTION_STRING ==> ",
    process.env.MONGODB_SAFETALK_CONNECTION_STRING
  );
  try {
    const connect = await mongoose.connect(
      process.env.MONGODB_SAFETALK_CONNECTION_STRING
    );

    console.log(`MongoDb connected: ${connect.connection.host}`.magenta);
  } catch (error) {
    console.log(`Error connecting to mongoDB: ${error.message}`.red);
    process.exit(1);
  }
};

export default connectDataBase;

// import mongoose from "mongoose";
// import colors from "colors";
// import dotenv from "dotenv";

// dotenv.config();
// const connectDataBase = async () => {
//   try {
//     const [authDBConnection, jambDBConnection] = await Promise.all([
//       mongoose
//         .createConnection(process.env.MONGODB_AUTH_CONNECTION_STRING)
//         .asPromise(),
//       mongoose
//         .createConnection(process.env.MONGODB_JAMB_CONNECTION_STRING)
//         .asPromise(),
//     ]);
//     console.log(`Auth database connected: ${authDBConnection.host}`.green);
//     console.log(`Jamb database connected: ${jambDBConnection.host}`.cyan);
//     return { authDBConnection, jambDBConnection };
//   } catch (error) {
//     console.log(`Error connecting to MongoDB: ${error.message}`.red);
//     process.exit(1);
//   }
// };
// export default connectDataBase;
