import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import * as bcrypt from 'bcrypt';

export type AdminDocument = Admin & Document;

@ObjectType()
@Schema({ timestamps: true })
export class Admin {

  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true })
  name: string;

  @Field()
  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true, minlength: 6 })
  password: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

export const AdminSchema = SchemaFactory.createForClass(Admin);


/**
 * 🔐 HASH PASSWORD BEFORE SAVE (Promise style - Recommended)
 */
AdminSchema.pre<AdminDocument>('save', async function () {
  if (!this.isModified('password')) {
    return;
  }

  const saltRounds = 10;
  this.password = await bcrypt.hash(this.password, saltRounds);
});


/**
 * 🔎 PASSWORD COMPARE METHOD
 */
AdminSchema.methods.comparePassword = async function (
  candidatePassword: string,
): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};