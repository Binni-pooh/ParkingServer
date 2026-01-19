import SpotModel from "../schemas/spot.schema";
import {ISpot} from "../models/spot.model";


export default class SpotService {

    public async createSpot(spotParams: ISpot) {
        try {
            const spotModel = new SpotModel(spotParams);
            return await spotModel.save()
        } catch (error) {
            throw new Error(`Query failed: ${error}`);
        }
    }

    public async getAllLot(LotId: string) {
        try {
            return SpotModel.find({parkingLotId: LotId}, {__v: 0}).sort({ number: 1 }).lean()
        } catch (error) {
            throw new Error(`Query failed: ${error}`);
        }
    }

    public async updateSpot(spotId: string, updateData: Partial<ISpot>) {
        try {
            return SpotModel.findByIdAndUpdate(spotId, updateData, { new: true, runValidators: true }).lean();
        } catch (error) {
            throw new Error(`Query failed: ${error}`);
        }
    }
}