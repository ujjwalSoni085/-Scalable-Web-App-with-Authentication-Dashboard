import { Types } from 'mongoose';
import { UserDocument } from './user.model';
export interface AuthPayload {
    name: string;
    email: string;
    password: string;
}
export declare const registerUser: (payload: AuthPayload) => Promise<{
    token: string;
    user: import("mongoose").Document<unknown, {}, UserDocument, {}, {}> & UserDocument & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    };
}>;
export declare const loginUser: (email: string, password: string) => Promise<{
    token: string;
    user: import("mongoose").Document<unknown, {}, UserDocument, {}, {}> & UserDocument & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    };
}>;
//# sourceMappingURL=auth.service.d.ts.map