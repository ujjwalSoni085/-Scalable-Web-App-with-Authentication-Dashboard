import { Types, Document } from 'mongoose';
export type TaskStatus = 'todo' | 'in_progress' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';
export interface TaskDocument extends Document {
    _id: Types.ObjectId;
    owner: Types.ObjectId;
    title: string;
    description?: string;
    status: TaskStatus;
    priority: TaskPriority;
    dueDate?: Date;
    tags: string[];
    createdAt: Date;
    updatedAt: Date;
}
declare const Task: import("mongoose").Model<TaskDocument, {}, {}, {}, Document<unknown, {}, TaskDocument, {}, {}> & TaskDocument & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, any>;
export default Task;
//# sourceMappingURL=task.model.d.ts.map