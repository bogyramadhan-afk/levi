import { Schema } from 'mongoose';

const PostSchema = new Schema(
  {
    author: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true, trim: true },
  },
  {
    timestamps: true,
  }
);

export default PostSchema;