import mongoose from "mongoose"
import Listing from "../models/listing.model.js"

async function addListing(req,res){
    try{
        let newListing = req.body
        newListing.imageName =req.file.filename
        newListing = await Listing.create(newListing)
        res.status(201).send(newListing)
    
    }catch(error){
        console.log(error)
        res.status(400).send({"message":"Listing not added","error":error.message})
    }
}
async function allListings(req,res){
    try{
        let listings = await Listing.find()
        listings.forEach(e=>e.imageName = "http://localhost:5000/uploads/" + e.imageName)
        res.send(listings)
    }catch(error){
        console.log(error)
        res.status(400).send({"message":"Error","error":error.message})
    }
}

async function getListingById(req,res){
    try{
        let {id} = req.params
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).send({"message":"Invalid Id"})
        }
        let listing = await Listing .findOne({_id:id}).populate("owner")
        if(listing){
            res.send(listing)
        }else{
            res.status(404).send({"message":"Listing not found"})
        }
    }catch(error)
    {
        console.log(error)
        res.status(400).send({"message":"Listing not found","error":error.message})
    }
}



async function updateListing(req, res){
    try {
        let { id } = req.params
        let updatedListing = req.body

        updatedListing = await Listing.findOneAndUpdate({_id: id}, updatedListing, {returnDocument: "after"})
        if(updatedListing !== null){
            res.send(updatedListing)
        } else {
            res.status(404).send({"message": "Listing not found"})
        }
    }catch(error){
        console.log(error)
        res.status(400).send({"message":"Listing not updated","error":error.message})
    }
}

async function updateListingImage(req,res){
    try{
        let {id} = req.params
        let imageName = req.file.filename
        let listing = await Listing.findOneAndUpdate({_id:id},{imageName:imageName},{returnDocument:"after"})
        if(listing !==null){
            res.send({"message":"Image Updated"})
    }else{
        res.status(404).send({"message":"Listing not found"})
    }
    }catch(error){
        console.log(error)
        res.status(400).send({"message":"Listing image not updated","error":error.message})
    }
}

async function deleteListing(req,res){
    try{
        let {id} = req.params
        let listing = await Listing.findOneAndDelete({_id:id})
        if(listing!==null){
            res.send({"message":"Listing deleted"})
        }else{
            res.status(404).send({"message":"Listing not found"})
        }
    }catch(error){
        console.log(error)
        res.status(400).send({"message":"Listing not deleted","error":error.message})
    }
}
export{
    addListing,
    allListings,
    getListingById,
    updateListing,
    updateListingImage,
    deleteListing
}