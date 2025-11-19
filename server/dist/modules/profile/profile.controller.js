"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.patchProfile = exports.fetchProfile = void 0;
const profile_service_1 = require("./profile.service");
const fetchProfile = async (req, res) => {
    const profile = await (0, profile_service_1.getProfile)(req.user.userId);
    return res.status(200).json({
        success: true,
        data: profile,
    });
};
exports.fetchProfile = fetchProfile;
const patchProfile = async (req, res) => {
    const profile = await (0, profile_service_1.updateProfile)(req.user.userId, req.body);
    return res.status(200).json({
        success: true,
        message: 'Profile updated',
        data: profile,
    });
};
exports.patchProfile = patchProfile;
//# sourceMappingURL=profile.controller.js.map