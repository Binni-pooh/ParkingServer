import {model, Schema, Types} from "mongoose";
import {ISpot} from "../models/spot.model";
import {SpotSchema} from "./spot.schema";
import {IReservation} from "../models/reservation.model";


export const ReservationSchema: Schema = new Schema(
    {
        parkingSpotId: { type: Schema.Types.ObjectId, ref: 'ParkingSpot', required: true },
        userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        status: { type: String, enum: ['reserved', 'finished', 'canceled'], required: true},
        startDate: { type: Date, required: true},
        endDate: { type: Date, required: true},
        message: { type: String, required: true},
    },
    {
        timestamps: true
    }
);

export default model<IReservation>('Reservation', ReservationSchema);