import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';

@ObjectType()
@Schema({ timestamps: true })
export class Workspace {
  @Field(() => ID)
  _id: Types.ObjectId;

  @Field()
  @Prop({ required: true })
  name: string;

  @Field(() => [String])
  @Prop({ type: [Types.ObjectId], default: [] })
  members: Types.ObjectId[];
}

export const WorkspaceSchema = SchemaFactory.createForClass(Workspace);