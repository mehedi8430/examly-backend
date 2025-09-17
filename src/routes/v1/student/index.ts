import { Router } from "express";
import studentAuthRoutes from "./studentAuthRoutes";

const studentRoutes = Router();

studentRoutes.use('/auth', studentAuthRoutes);

export default studentRoutes;