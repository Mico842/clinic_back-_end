import express from "express";
import * as usersController from "../controllers/users.js";


const router = express.Router();

router.post("/createUsers", usersController.createUser);
router.get("/getUsers", usersController.getUser);
router.get("/getUsersById/:id", usersController.getUserById);
router.put("/updateUsers/:id", usersController.updateUser);
router.delete("/deleteUsers/:id", usersController.deleteUser);

export default router;
