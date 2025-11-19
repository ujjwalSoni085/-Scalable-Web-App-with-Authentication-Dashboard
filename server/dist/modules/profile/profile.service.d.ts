export declare const getProfile: (userId: string) => Promise<(import("mongoose").Document<unknown, {}, import("../auth/user.model").UserDocument, {}, {}> & import("../auth/user.model").UserDocument & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const updateProfile: (userId: string, payload: Partial<{
    name: string;
    bio?: string;
    avatarUrl?: string;
}>) => Promise<(import("mongoose").Document<unknown, {}, import("../auth/user.model").UserDocument, {}, {}> & import("../auth/user.model").UserDocument & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}) | null>;
//# sourceMappingURL=profile.service.d.ts.map