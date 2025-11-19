import { TaskDocument } from './task.model';
interface ListParams {
    owner: string;
    search?: string;
    status?: string;
    priority?: string;
    page?: number;
    limit?: number;
}
export declare const createTask: (owner: string, payload: Partial<TaskDocument>) => Promise<import("mongoose").Document<unknown, {}, TaskDocument, {}, {}> & TaskDocument & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}>;
export declare const updateTask: (owner: string, id: string, payload: Partial<TaskDocument>) => import("mongoose").Query<(import("mongoose").Document<unknown, {}, TaskDocument, {}, {}> & TaskDocument & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}) | null, import("mongoose").Document<unknown, {}, TaskDocument, {}, {}> & TaskDocument & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, {}, TaskDocument, "findOneAndUpdate", {}>;
export declare const deleteTask: (owner: string, id: string) => import("mongoose").Query<(import("mongoose").Document<unknown, {}, TaskDocument, {}, {}> & TaskDocument & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}) | null, import("mongoose").Document<unknown, {}, TaskDocument, {}, {}> & TaskDocument & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, {}, TaskDocument, "findOneAndDelete", {}>;
export declare const findTask: (owner: string, id: string) => import("mongoose").Query<(import("mongoose").Document<unknown, {}, TaskDocument, {}, {}> & TaskDocument & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}) | null, import("mongoose").Document<unknown, {}, TaskDocument, {}, {}> & TaskDocument & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, {}, TaskDocument, "findOne", {}>;
export declare const listTasks: ({ owner, search, status, priority, page, limit, }: ListParams) => Promise<{
    items: (import("mongoose").Document<unknown, {}, TaskDocument, {}, {}> & TaskDocument & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}>;
export {};
//# sourceMappingURL=task.service.d.ts.map