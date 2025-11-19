"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logout = exports.login = exports.signup = void 0;
const auth_service_1 = require("./auth.service");
const signup = async (req, res) => {
    const { name, email, password } = req.body;
    const { token, user } = await (0, auth_service_1.registerUser)({ name, email, password });
    return res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: {
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        },
    });
};
exports.signup = signup;
const login = async (req, res) => {
    const { email, password } = req.body;
    const { token, user } = await (0, auth_service_1.loginUser)(email, password);
    return res.status(200).json({
        success: true,
        message: 'Login successful',
        data: {
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        },
    });
};
exports.login = login;
const logout = (_req, res) => res.status(200).json({
    success: true,
    message: 'Logged out successfully',
});
exports.logout = logout;
//# sourceMappingURL=auth.controller.js.map