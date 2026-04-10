import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import { SprintStatus } from 'src/enums/enums';

@ObjectType()
@Schema({ timestamps: true })
export class Sprint {
  @Field(() => ID)
  _id: Types.ObjectId;

  @Field()
  @Prop({ type: Types.ObjectId, required: true, index: true })
  projectId: Types.ObjectId;

  @Field()
  @Prop({ required: true })
  name: string;

  @Field(() => SprintStatus)
  @Prop({ enum: SprintStatus, default: SprintStatus.PLANNED })
  status: SprintStatus;

  @Field({ nullable: true })
  @Prop()
  startDate?: Date;

  @Field({ nullable: true })
  @Prop()
  endDate?: Date;
}

export const SprintSchema = SchemaFactory.createForClass(Sprint);