import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';

@ObjectType()
@Schema()
export class BoardColumn {
  @Field(() => ID)
  _id: Types.ObjectId;

  @Field()
  @Prop({ type: Types.ObjectId, required: true, index: true })
  sprintId: Types.ObjectId;

  @Field()
  @Prop({ required: true })
  name: string;

  @Field()
  @Prop({ default: 0 })
  order: number;
}

export const BoardColumnSchema = SchemaFactory.createForClass(BoardColumn);