import { Router } from "express";

const adminPublicRoutes = Router();

adminPublicRoutes.get('images', (req, res) => {
    // get all images
});

export default adminPublicRoutes;