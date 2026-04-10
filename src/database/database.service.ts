import { Injectable } from '@nestjs/common';
import { Project } from './schema/project.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { BoardColumn } from './schema/boardColumn.schema';
import { Sprint } from './schema/sprint.schema';
import { Workspace } from './schema/workspace.schema';
import { Task } from './schema/taks.schema';
import { Admin } from './schema/admin.schema';

@Injectable()
export class DatabaseService {
    constructor(
        @InjectModel(Project.name)
        public readonly ProjectModel: Model<Project>,
        @InjectModel(BoardColumn.name)
        public readonly BoardColumnModel: Model<BoardColumn>,
        @InjectModel(Sprint.name)
        public readonly SprintModel: Model<Sprint>,
        @InjectModel(Workspace.name)
        public readonly WorkspaceModel: Model<Workspace>,
        @InjectModel(Task.name)
        public readonly TaskModel: Model<Task>,
        @InjectModel(Admin.name)
        public readonly AdminModel: Model<Admin>,
    ) { }
}
