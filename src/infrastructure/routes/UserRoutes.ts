import { Router } from "express";
import { UserAdpartes } from "../adapter/UserAdaptar";
import { UserApplicationService } from "../../application/UserApplicationService";
import { UserController } from "../controller/UserController";

const router = Router();
const userAdpartes = new UserAdpartes();
const userApp = new UserApplicationService(userAdpartes);
const userController = new UserController(userApp);


router.get("/users", async(request,response)=>{
    try{
        await userController.getAllUsers(request,response);
    } catch (error){
        response.status(400).json({message:"Error al obtener datos"});
    }
});
router.get("/users/email", async (request, response) => {
    try {
        await userController.getUserByEmailQuery(request, response);
    } catch (error) {
        response.status(400).json({ message: "Error al obtener usuario por email" });
    }
});
router.get("/users/name", async (request, response) => {
    try {
        await userController.getUserByNameQuery(request, response);
    } catch (error) {
        response.status(400).json({ message: "Error al obtener usuario por nombre" });
    }
});
router.get("/users/:id", async(request,response)=>{
    try{
        await userController.getUserById
        (request,response);
    } catch (error){
        response.status(400).json({message:"Error al obtener datos"});
    }
});
router.put("/users/:id", async(request,response)=>{
    try{
        await userController.updateUser
        (request,response);
    } catch (error){
        response.status(400).json({message:"Error al actualizar datos"});
    }
});
router.delete("/users/:id", async (request, response) => {
    try {
        await userController.deleteUser(request, response);
    } catch (error) {
        response.status(400).json({ message: "Error al eliminar usuario" });
    }
});

export default router ;