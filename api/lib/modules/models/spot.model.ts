import {Types} from "mongoose";

export interface ISpot {
    parkingLotId: Types.ObjectId;
    number: number;
    isOccupied: boolean;
    spotType: string;
    createdAt?: Date;
    updatedAt?: Date;
}

export type Query<T> = {
    [key: string]: T;
};