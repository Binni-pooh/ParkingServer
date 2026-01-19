import cron from 'node-cron';
import ReservationModel from "../modules/schemas/reservation.schema";

export const startReservationCron = () => {
    cron.schedule('*/1 * * * *', async () => {
        // console.log('⏳ Checking expired reservations...');

        try {
            const result = await ReservationModel.updateMany(
                {
                    status: 'reserved',
                    endDate: { $lt: new Date() }
                },
                {
                    $set: { status: 'finished' }
                }
            );

            if (result.modifiedCount > 0) {
                console.log(`✅ Updated ${result.modifiedCount} reservations`);
            }
        } catch (error) {
            console.error('❌ Cron error:', error);
        }
    });
};
