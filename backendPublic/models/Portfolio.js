import mongoose from "mongoose";

const portfolioSchema = new mongoose.Schema({
    img: String,
    nam: String,
    about: String
});

export default mongoose.model("Portfolio", portfolioSchema);
