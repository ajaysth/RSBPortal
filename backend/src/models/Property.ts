import mongoose from "mongoose";

export interface IProperty extends mongoose.Document {
    name: string;
    location: string;
    price: string;
    image: string;
}

const propertySchema = new mongoose.Schema<IProperty>({
    name: { type: String, required: true },
    location: { type: String, required: true },
    price: { type: String, required: true },
    image: { type: String, required: true },
});

export default mongoose.model<IProperty>("Property", propertySchema);
