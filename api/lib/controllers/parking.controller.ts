import Controller from "../interfaces/controller.interface";
import express, { Request, Response, NextFunction, Router } from 'express';
import SpotService from "../modules/services/spot.service";
import ReservationService from "../modules/services/reservation.service";
import Joi from "joi";
import {Schema, Types} from "mongoose";


class ParkingController implements Controller {
    public path = "/api/parking";
    public router = Router();

    constructor(private spotService: SpotService, private reservationService: ReservationService) {
        this.initializeRoutes();
    }

    private initializeRoutes() {
        this.router.get(`${this.path}/allLot/:id`, this.getAllLot);
        this.router.post(`${this.path}/addSpot`, this.createSpot);
        this.router.patch(`${this.path}/:id`, this.updateSpot);
        this.router.get(`${this.path}/reservation/user/:id`, this.getReservationsByUser);
        this.router.get(`${this.path}/reservation/spot/:id`, this.getReservationsBySpot);
        this.router.get(`${this.path}/reservation/active`, this.getActiveReservations);
        this.router.post(`${this.path}/addReservation`, this.createReservation);
        this.router.post(`${this.path}/reservation/:id`, this.changeReservation);
        this.router.patch(`${this.path}/reservation/:id`, this.changeStatus);
    }

    private getAllLot = async (request: Request, response: Response, next: NextFunction)=> {
        const { id } = request.params;
        const allLot = await this.spotService.getAllLot(id);

        response.json(allLot).status(200);
    }

    private createSpot = async (request: Request, response: Response, next: NextFunction)=> {
        const { spot } = request.body

        const schema = Joi.object({
            parkingLotId: Joi.string().length(24).hex().required(),
            number: Joi.number().integer().positive().required(),
            isOccupied: Joi.boolean().required(),
            spotType: Joi.string().valid('standard', 'disabled', 'electric').required()
        });

        try {
            const validatedData = await schema.validateAsync(spot);
            const databaseData = {
                parkingLotId: new Types.ObjectId(validatedData.parkingLotId),
                number: validatedData.number,
                isOccupied: validatedData.isOccupied,
                spotType: validatedData.spotType
            };

            const createdSpot = await this.spotService.createSpot(databaseData);
            response.status(201).json(createdSpot);
        } catch (error) {
            console.error(`Validation Error: ${error.message}`);
            response.status(400).json({ error: 'Invalid input data./n' + error.message });
        }
    }

    private updateSpot = async (request: Request, response: Response, next: NextFunction)=> {
        const { id } = request.params
        const { spot } = request.body

        const schema = Joi.object({
            parkingLotId: Joi.string().length(24).hex(),
            number: Joi.number().integer().positive(),
            isOccupied: Joi.boolean(),
            spotType: Joi.string().valid('standard', 'disabled', 'electric')
        }).min(1);

        try {
            const validatedData = await schema.validateAsync(spot);
            // console.log(validatedData)
            // const databaseData: any = {};
            //
            // if (validatedData.parkingLotId) {
            //     databaseData.parkingLotId = new Types.ObjectId(validatedData.parkingLotId);
            // }
            // if (validatedData.number !== undefined) {
            //     databaseData.number = validatedData.number;
            // }
            // if (validatedData.isOccupied !== undefined) {
            //     databaseData.isOccupied = validatedData.isOccupied;
            // }
            // if (validatedData.spotType) {
            //     databaseData.spotType = validatedData.spotType;
            // }

            const updatedSpot = await this.spotService.updateSpot(id, validatedData)
            response.status(200).json(updatedSpot)
        } catch (error) {
            console.error(`Validation Error: ${error.message}`);
            response.status(400).json({ error: 'Invalid input data.' });
        }
    }

    private getReservationsByUser = async (request: Request, response: Response, next: NextFunction)=> {
        const { id } = request.params
        const reservations = await this.reservationService.findReservationsByUser(id)

        response.json(reservations).status(200)
    }

    private getReservationsBySpot = async (request: Request, response: Response, next: NextFunction)=> {
        const { id } = request.params
        const reservations = await this.reservationService.findReservationsBySpot(id)

        response.json(reservations).status(200);
    }

    private getActiveReservations = async (request: Request, response: Response, next: NextFunction)=> {
        const reservations = await this.reservationService.findActiveReservations();

        response.json(reservations).status(200);
    }

    private createReservation = async (request: Request, response: Response, next: NextFunction)=> {
        const { reservation } = request.body;

        const schema = Joi.object({
            parkingSpotId: Joi.string().length(24).hex().required(),
            userId: Joi.string().length(24).hex().required(),
            status: Joi.string().valid('reserved', 'finished', 'canceled').required(),
            startDate: Joi.date().greater("now").required(),
            endDate: Joi.date().greater(Joi.ref('startDate')).required(),
            message: Joi.string().required(),
        })

        try {
            const validatedData = await schema.validateAsync(reservation);
            const databaseData = {
                parkingSpotId: new Types.ObjectId(validatedData.parkingSpotId),
                userId: validatedData.userId,
                status: validatedData.status,
                startDate: validatedData.startDate,
                endDate: validatedData.endDate,
                message: validatedData.message,
            }

            const createdReservation = await this.reservationService.createReservation(databaseData);
            response.status(201).json(createdReservation);
        } catch (error) {
            console.error(`Validation Error: ${error.message}`);
            response.status(400).json({ error: 'Invalid input data./n' + error.message });
        }
    }

    private changeStatus = async (request: Request, response: Response, next: NextFunction)=> {
        const { id } = request.params;
        const { status } = request.body;

        const schema = Joi.string().valid('reserved', 'finished', 'canceled').required();
        try {
            const validatedStatus = await schema.validateAsync(status);

            const updatedReservation = await this.reservationService.changeStatus(id, validatedStatus);
            response.status(200).json(updatedReservation);
        } catch (error) {
            console.error(`Validation Error: ${error.message}`);
            response.status(400).json({ error: 'Invalid input data.' });
        }
    }

    private changeReservation = async (request: Request, response: Response, next: NextFunction)=> {
        const { id } = request.params;
        const { reservation } = request.body;

        const schema = Joi.object({
            parkingSpotId: Joi.string().length(24).hex(),
            userId: Joi.string().length(24).hex(),
            status: Joi.string().valid('reserved', 'finished', 'canceled'),
            startDate: Joi.date(),
            endDate: Joi.date().greater(Joi.ref('startDate')),
            message: Joi.string(),
        })

        try {
            const validatedData = await schema.validateAsync(reservation);

            const changedReservation = await this.reservationService.changeReservation(id, validatedData);
            response.status(200).json(changedReservation);
        } catch (error) {
            console.error(`Validation Error: ${error.message}`);
            response.status(400).json({ error: 'Invalid input data.' });
        }
    }
}

export default ParkingController;