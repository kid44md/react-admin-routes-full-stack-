const express = require('express');
const dotenv =  require('dotenv');
dotenv.config({path:'../secrets.env'});
const router = express.Router();
const User = require('../models/UserModels');
const multer  = require('multer');
const upload = multer();



//adding json webtoken
const jwt = require('jsonwebtoken');

/* create a standard user or admin account in the database */

router.post('/user-signup', upload.none(),  async function(req, res){
   
let isAdmin = JSON.parse(req.body.isAdmin);
    try {
       let user  =   await User.create({
                    Username: req.body.username,
                    Password: req.body.password,
                    Admin: isAdmin
                });

if(isAdmin === true){
    /* tell the user to login with the admin login form */
    return res.status(200).json({data:"Success", isAdmin});
}else{
    /* not an admin allow them to have a token, they are allow transition to their 
    profile page since they are not an admin
    */ 
let token =  jwt.sign({user}, process.env.Secret_Key, {expiresIn:'1hr'});
 return res.status(200).json({data:"Success", token:`Bearer ${token}`});
}               
    }
     catch (error) {
        //handles the password error
        if(error.errors != null){
            return res.status(400).json({
                password:error.errors.Password.properties.message}
            );
        }
        //handle the username error
        return res.status(400).json({username:error.message});
    }
});

/* grabbing the user from the database but making sure the password is correct 
---if the User is admin we want them to use the admin-login api instead but telling them 
on the front end
*/
/* this route is modify to take into account jsonwebtoken */


router.post('/user-login', upload.none(), async function (req, res) {
    try {
        let user = await User.findOne({
            Username: req.body.Username
        });
        if (!user) {
            throw new Error("Username do not exist!");
        } 
        if(user.Password !== req.body.Password){
            throw new Error("Incorrect password");
        }
        if (user.Admin) {
                return res.status(403).json({
                    data: "failed",
                    admin: user.Admin
                });
        }
        /* giving the non admin a jsonwebtoken   
            place the user inside the token*/
            let token = jwt.sign({user}, process.env.Secret_Key, {expiresIn:'1hr'});       
            return res.status(200).json({
                data: "success",
                token: `Bearer ${token}`
            });
    } catch (error) {
        if(error.message === "Incorrect password"){
            return res.status(404).json({password:error.message});
        }else if(error.message === "Username do not exist!"){
            return res.status(404).json({username:error.message});
        }
       
    }
});




router.post("/admin-login", upload.none() , async function(req, res){
try {
        let user = await User.findOne({
            Username: req.body.Username
        });
        if (!user) {
            throw new Error("Username do not exist!");
        } else {
            if (!(user.Password === req.body.Password)) {
                throw new Error("Incorrect password");
            }
            if (!user.Admin) {
                return res.status(403).json({
                    data: "failed",
                    admin: user.Admin
                });
            }
    let token = jwt.sign({user}, process.env.Secret_Key, {expiresIn:'1hr'});
            return res.status(200).json({
                data: "success",
                token:`Bearer ${token}`
            });
        }
    } catch (error) {
        if(error.message === "Username do not exist!"){
        return res.status(404).json({username:"Username do not exist!"});
        }else if(error.message === "Incorrect password"){
        return res.status(404).json({password:"Incorrect password"});
        }
        
    }
});

module.exports = router;