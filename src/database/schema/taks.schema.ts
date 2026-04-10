import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import { TaskPriority,TaskType  } from 'src/enums/enums';

@ObjectType()
@Schema({ timestamps: true })
export class Task {
  @Field(() => ID)
  _id: Types.ObjectId;

  @Field()
  @Prop({ type: Types.ObjectId, required: true, index: true })
  projectId: Types.ObjectId;

  @Field({ nullable: true })
  @Prop({ type: Types.ObjectId, index: true })
  sprintId?: Types.ObjectId;

  @Field({ nullable: true })
  @Prop({ type: Types.ObjectId, default: null, index: true })
  parentTaskId?: Types.ObjectId;

  @Field()
  @Prop({ required: true })
  title: string;

  @Field({ nullable: true })
  @Prop()
  description?: string;

  @Field(() => TaskType)
  @Prop({ enum: TaskType, default: TaskType.TASK })
  type: TaskType;

  @Field(() => TaskPriority)
  @Prop({ enum: TaskPriority, default: TaskPriority.MEDIUM })
  priority: TaskPriority;

  @Field({ nullable: true })
  @Prop({ type: Types.ObjectId })
  assigneeId?: Types.ObjectId;

  @Field({ nullable: true })
  @Prop({ type: Types.ObjectId })
  columnId?: Types.ObjectId;

  @Field({ nullable: true })
  @Prop()
  storyPoints?: number;

  @Field({ nullable: true })
  @Prop()
  dueDate?: Date;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

export const TaskSchema = SchemaFactory.createForClass(Task);


TaskSchema.index({ sprintId: 1 });
TaskSchema.index({ parentTaskId: 1 });
TaskSchema.index({ columnId: 1 });
TaskSchema.index({ projectId: 1 });