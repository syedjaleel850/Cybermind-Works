import mongoose from 'mongoose';

const ItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    image: { type: String }, // filename expected to exist in frontend src/assets
  },
  { timestamps: true }
);

const Item = mongoose.model('Item', ItemSchema);
export default Item;


