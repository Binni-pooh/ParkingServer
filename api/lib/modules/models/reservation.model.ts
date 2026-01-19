import {Types} from "mongoose";

export interface IReservation {
    parkingSpotId: Types.ObjectId;
    userId: Types.ObjectId;
    status: string;
    startDate: Date;
    endDate: Date;
    message: string;
    createdAt?: Date;
    updatedAt?: Date;
}