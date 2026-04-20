 import express from 'express';

import {
    addListing,
    allListings,
    getListingById,
    updateListing,
    updateListingImage,
    deleteListing
} from './../controller/listing.controller.js';

import upload from "../middleware/fileUpload.middleware.js"


const router =express.Router();

router.post("/",upload.single("imageName"),addListing);
router.get("/",allListings)
router.get("/:id",getListingById)
router.put("/image/:id",upload.single('imageName'),updateListingImage)
router.put("/:id",updateListing)
router.delete("/:id",deleteListing)

export default router