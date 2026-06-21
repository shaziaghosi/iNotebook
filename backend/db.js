const mongoose = require('mongoose');

const mongoURI='mongodb://localhost:27017/inotebook';

const connectToMongo =async ()=>{
    try{
        await mongoose.connect(mongoURI,{

        });
        console.log("connected to MongoDB successfully!");
    } catch(err){
        console.error("error connecting to MongoDB:",err);
    }
};
module.exports =connectToMongo;