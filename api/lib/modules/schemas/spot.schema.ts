import {Schema, model, Types} from 'mongoose';
import { ISpot } from "../models/spot.model";

export const SpotSchema: Schema = new Schema(
    {
        parkingLotId: { type: Schema.Types.ObjectId, required: true },
        number: { type: Number, required: true },
        isOccupied: { type: Boolean, required: true },
        spotType: {type: String, enum: ['standard', 'disabled', 'electric'], required: true}
    },
    {
        timestamps: true
    }
);

SpotSchema.index({ parkingLotId: 1, number: 1 }, { unique: true });

export default model<ISpot>('ParkingSpot', SpotSchema);