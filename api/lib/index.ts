import App from './app';
import IndexController from "./controllers/index.controller";
import ParkingController from "./controllers/parking.controller";
import SpotService from "./modules/services/spot.service";
import UserService from "./modules/services/user.service";
import PasswordService from "./modules/services/password.service";
import TokenService from "./modules/services/token.service";
import UserController from "./controllers/user.controller";
import ReservationService from "./modules/services/reservation.service";

const spotService = new SpotService()
const userService = new UserService();
const passwordService = new PasswordService();
const tokenService = new TokenService();
const reservationService = new ReservationService();

const app: App = new App([
    new UserController(userService, passwordService, tokenService),
    new ParkingController(spotService, reservationService),
    new IndexController()
]);

app.listen();