import { registerEnumType } from '@nestjs/graphql';

export enum TaskPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
}

export enum TaskType {
  STORY = 'STORY',
  TASK = 'TASK',
  BUG = 'BUG',
  SUBTASK = 'SUBTASK',
}

export enum SprintStatus {
  PLANNED = 'PLANNED',
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED',
}

registerEnumType(TaskPriority, { name: 'TaskPriority' });
registerEnumType(TaskType, { name: 'TaskType' });
registerEnumType(SprintStatus, { name: 'SprintStatus' });