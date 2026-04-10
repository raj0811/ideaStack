import { Module } from '@nestjs/common';
import { DatabaseService } from './database.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Project, ProjectSchema } from './schema/project.schema';
import { BoardColumn, BoardColumnSchema } from './schema/boardColumn.schema';
import { Sprint, SprintSchema } from './schema/sprint.schema';
import { Workspace, WorkspaceSchema } from './schema/workspace.schema';
import { Task, TaskSchema } from './schema/taks.schema';
import { Admin, AdminSchema } from './schema/admin.schema';

@Module({
  providers: [DatabaseService],
  imports: [
    // DatabaseService,
    MongooseModule.forRoot(process.env.DB!),
    MongooseModule.forFeature([
      { name: Project.name, schema: ProjectSchema },
      { name: BoardColumn.name, schema: BoardColumnSchema },
      { name: Sprint.name, schema: SprintSchema },
      { name: Workspace.name, schema: WorkspaceSchema },
      { name: Task.name, schema: TaskSchema },
      { name: Admin.name, schema: AdminSchema },
    ]),
  ],
  exports:[
    DatabaseService,
    // MongooseModule.forRoot(process.env.DB!),
    MongooseModule.forFeature([
      { name: Project.name, schema: ProjectSchema },
      { name: BoardColumn.name, schema: BoardColumnSchema },
      { name: Sprint.name, schema: SprintSchema },
      { name: Workspace.name, schema: WorkspaceSchema },
      { name: Task.name, schema: TaskSchema },
      { name: Admin.name, schema: AdminSchema },
    ]),
  ]
})
export class DatabaseModule { }
