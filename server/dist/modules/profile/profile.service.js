"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateProfile = exports.getProfile = void 0;
const user_model_1 = __importDefault(require("../auth/user.model"));
const getProfile = async (userId) => {
    const user = await user_model_1.default.findById(userId).select('-password');
    return user;
};
exports.getProfile = getProfile;
const updateProfile = async (userId, payload) => {
    const user = await user_model_1.default.findByIdAndUpdate(userId, payload, {
        new: true,
        runValidators: true,
    }).select('-password');
    return user;
};
exports.updateProfile = updateProfile;
//# sourceMappingURL=profile.service.js.map