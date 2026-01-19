const mongoose = require('mongoose');
class DataBase{
    constructor(){
        this.connect();
    }
    connect(){
        mongoose.connect("mongodb+srv://vijayvelagana:1234@cluster0.ve42or9.mongodb.net/?retryWrites=true&w=majority") // revoked
        .then(()=>{
            console.log("Database is connected");
        })
        .catch((err)=>{
            console.log(err);
        })
    }
}
module.exports = new DataBase();
