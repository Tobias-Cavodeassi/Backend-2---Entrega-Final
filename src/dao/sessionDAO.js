import { usersModel } from "./models/users.model.js";

class sessionDAO {

    async getUsers(populateCart = false) {
        if (populateCart) {
            return await usersModel.find().populate("cart").lean();
        }
        return await usersModel.find().lean();
    }

    async getUserByEmail(email, populateCart = false) {
        if (populateCart) {
            return await usersModel.findOne({ email }).populate("cart").lean();
        }
        return await usersModel.findOne({ email }).lean();
    }

    async createUser(user) {
        return await usersModel.create(user);
    }
}

export { sessionDAO }