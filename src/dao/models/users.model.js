import mongoose from "mongoose";

export const usersModel=mongoose.model(
    "users",
    new mongoose.Schema(
        {
            first_name: String,
            last_name: String,
            email: {
                type: String, unique: true, required: true
            },
            age: Number,
            password: String,
            cart: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "carts",
                default: null,
            },
            role: {
                type: String, default: "user",
            }
        },
        {
            timestamps: true,
            strict: false,
        }
    )
)