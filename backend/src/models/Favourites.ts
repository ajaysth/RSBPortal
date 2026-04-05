import mongoose from "mongoose";

export interface IFavourite extends mongoose.Document {
  userId: mongoose.Types.ObjectId;
  propertyName: string;
}

const favouriteSchema = new mongoose.Schema<IFavourite>({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  propertyName: { type: String, required: true },
});

export default mongoose.model<IFavourite>("Favourite", favouriteSchema);
