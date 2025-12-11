import mongoose, { Schema, model, models } from "mongoose";

const CategorySchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    type: {
        type: String, // "income" or "expense"
        required: true,
    },
});

const Category = models.Category || model("Category", CategorySchema);

export default Category;
