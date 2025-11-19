import { Document } from 'mongoose';
export type UserRole = 'user' | 'admin';
export interface UserDocument extends Document {
    name: string;
    email: string;
    password: string;
    role: UserRole;
    bio?: string;
    avatarUrl?: string;
    createdAt: Date;
    updatedAt: Date;
}
declare const User: import("mongoose").Model<UserDocument, {}, {}, {}, Document<unknown, {}, UserDocument, {}, {}> & UserDocument & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, any>;
export default User;
//# sourceMappingURL=user.model.d.ts.map