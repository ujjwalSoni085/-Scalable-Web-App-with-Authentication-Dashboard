"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = exports.registerUser = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const user_model_1 = __importDefault(require("./user.model"));
const env_1 = __importDefault(require("../../config/env"));
const apiError_1 = __importDefault(require("../../utils/apiError"));
const SALT_ROUNDS = 10;
const buildToken = (user) => {
    const userId = user._id.toHexString();
    const payload = {
        userId,
        email: user.email,
        name: user.name,
    };
    const secret = env_1.default.jwtSecret;
    const options = { expiresIn: env_1.default.jwtExpiresIn };
    return jsonwebtoken_1.default.sign(payload, secret, options);
};
const registerUser = async (payload) => {
    const existing = await user_model_1.default.findOne({ email: payload.email });
    if (existing) {
        throw new apiError_1.default(409, 'Email already registered');
    }
    const hashedPassword = await bcrypt_1.default.hash(payload.password, SALT_ROUNDS);
    const user = await user_model_1.default.create({
        name: payload.name,
        email: payload.email.toLowerCase(),
        password: hashedPassword,
    });
    const token = buildToken(user);
    return { token, user };
};
exports.registerUser = registerUser;
const loginUser = async (email, password) => {
    const user = await user_model_1.default.findOne({ email: email.toLowerCase() });
    if (!user) {
        throw new apiError_1.default(401, 'Invalid credentials');
    }
    const isMatch = await bcrypt_1.default.compare(password, user.password);
    if (!isMatch) {
        throw new apiError_1.default(401, 'Invalid credentials');
    }
    const token = buildToken(user);
    return { token, user };
};
exports.loginUser = loginUser;
//# sourceMappingURL=auth.service.js.map