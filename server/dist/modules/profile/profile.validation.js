"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateProfileValidator = void 0;
const celebrate_1 = require("celebrate");
exports.updateProfileValidator = {
    [celebrate_1.Segments.BODY]: celebrate_1.Joi.object({
        name: celebrate_1.Joi.string().min(3).max(50),
        bio: celebrate_1.Joi.string().max(300),
        avatarUrl: celebrate_1.Joi.string().uri(),
    }).min(1),
};
//# sourceMappingURL=profile.validation.js.map