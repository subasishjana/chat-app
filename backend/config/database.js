import mongoose from "mongoose";

const connectDB = async () => {
  await mongoose
    .connect(process.env.MONGO_URL)
    .then(() => {
      console.log("database connect");
    })
    .catch((error) => {
      console.log(error);
    });
};

export default connectDB