const dotenv = require('dotenv');
dotenv.config({path:"secrets.env"});
const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    Username: { type: String, unique: [true, "Username exists already"] },
    Password: {
        type: String,
        required: [true, "Password is required"]
    },
    Admin: { type: Boolean, default: false },
});

mongoose.connect(process.env.DATABASE_URL);




userSchema.pre('save', async function(next){
   const doc = this;
    const userExist = await this.constructor.findOne({Username:doc.Username}); 
    if(userExist){
     throw new Error('Username already exist!');
    }else{
    return next();
    }
});




/* this is the schema for the users database
--people who are able to modify all the database records are 
    people who are Admin (true) 
--meaning admin can delete, edit, create a new user to the database
*/



const User = mongoose.model("React-User", userSchema);

module.exports = User;