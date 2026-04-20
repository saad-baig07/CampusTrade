import mongoose from 'mongoose'

const db_url = process.env.db_url;

async function connectionDB()
{
    try{
        await mongoose.connect(db_url)
        console.log("mongodb connection")
    }
    catch(e)
    {
        console.log(`connection failed error:${e}`)
    }
}

export default connectionDB;