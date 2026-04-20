 import mongoose from 'mongoose';

const listingSchema = new mongoose.Schema(
    {
        itemName:{
            type:String,
            required:true
        },
        category:{
            type:String,
            enum:["Books","Engineering Equipment", " Stationery", "Electronics", "Sports Equipment", "Clothing", "Other"],
            required:true
        },
        description:{
            type:String,
            required:true
        },
        condition:{
            type:String,
            enum:["New","Good","Poor"],
            required:true
        },
        price:{
            type:Number,
            required:true
        },
        imageName:{
            type:String,
            required:true   
        },
        status:{
            type:String,
            enum:["Available","Sold"],  
            required:true
        },
        owner:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true
        }
    },
    {
        timestamps:true
    }
);

let listing = mongoose.model("Listing",listingSchema);
export default listing