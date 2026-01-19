import {IReservation} from "../models/reservation.model";
import ReservationModel from "../schemas/reservation.schema";


export default class ReservationService {
    public async createReservation(reservationParams: IReservation) {
        try {
            const reservationModel = new ReservationModel(reservationParams);
            return await reservationModel.save();
        } catch (error) {
            throw new Error(`Query failed: ${error}`);
        }
    }

    public async changeStatus(reservationId: string, status: string) {
        try {
            return ReservationModel.findByIdAndUpdate(reservationId, {status: status}, { new: true, runValidators: true }).lean();
        } catch (error) {
            throw new Error(`Query failed: ${error}`);
        }
    }

    public async changeReservation(reservationId: string, updateData: Partial<IReservation>) {
        try {
            return ReservationModel.findByIdAndUpdate(reservationId, updateData, { new: true, runValidators: true }).lean();
        } catch (error) {
            throw new Error(`Query failed: ${error}`);
        }
    }

    public async findReservationsByUser(userId: string) {
        try {
            return ReservationModel.find({ userId: userId }, {__v: 0}).sort({ createdAt: -1 }).lean();
        } catch (error) {
            throw new Error(`Query failed: ${error}`);
        }
    }

    public async findReservationsBySpot(spotId: string) {
        try {
            return ReservationModel.find({ parkingSpotId: spotId }, {__v: 0}).sort({ createdAt: -1 }).lean();
        } catch (error) {
            throw new Error(`Query failed: ${error}`);
        }
    }

    public async findActiveReservations() {
        try {
            return ReservationModel.find({ status: "reserved" }, {__v: 0}).sort({ createdAt: -1 }).lean();
        } catch (error) {
            throw new Error(`Query failed: ${error}`);
        }
    }
}