const express = require('express');
const router = express.Router();
const User = require('../models/UserModels');
const multer = require('multer');
const upload = multer();
const jwt = require('jsonwebtoken');

/* CUSTOM MIDDLEWARE */
const authentication = (req, res, next)=>{
const authHeader = req.headers['authorization'];
const token = authHeader && authHeader.split(' ');
if (!token) return res.status(401).json({ message: 'Access Denied: No Token Provided' });
  jwt.verify(token[1], process.env.Secret_Key , (err, user) => {
if (err) return res.status(403).json({ message: 'Invalid Token' });
    req.user = user; // Attach user info to request
    next();
  });
}



router.get('/get-admin/:admin', authentication ,upload.none(),  async function(req, res){

console.log(req.params);

try {
let user = await User.findOne({Username:req.params.admin});
console.log(user);
if(!user){
    throw new Error("Admin account doesn't exist")
}
if(!user.Admin){
        throw new Error("This is Unauthorized Access, access denied!!!");
    }
    return res.status(200).json(user);
} catch (error) {
    return res.status(404).json(error.message);
}

});

router.get('/get-all-users/:admin', upload.none(), async function(req, res){
try {
    /* seeing if the admin has the permission to get all of the users from the data base */
    let adminPermission = await User.findOne({
        Username: req.params.admin
    });
    if (adminPermission.length != 0) {
        if (adminPermission.Admin) {
            let allUsers = await User.find({});
            return res.status(200).json(allUsers);
        }
    } else {
        throw new Error("User not found");
    }
} catch (error) {
    res.status(404).json(error.message);
}
});


/* This route will be broken down into three or four separate routes for debugging and simplicity */
/* 
---EDIT ADMIN NAME, PASSWORD, ADMIN STATUS
---EDIT USER NAME, PASSWORD, ADMIN STATUS

*/

router.post('/edit-admin-user/:admin', authentication, upload.none(), async function(req, res){

});


router.post('/edit-certain-user/:admin', upload.none(),  async function(req, res){
try {
    
    let getAdmin = await User.findOne({
        Username: req.params.admin
    });
    let usernameExist = await User.findOne({
       _id:req.body._id
    });
    if (getAdmin == null) {
        throw new Error("User is not found");
    } else {
        if (!getAdmin.Admin) {
            throw new Error("Access denied, You don't have the proper permission!");
        } else {
             if (usernameExist == null) {
                //USERNAME (NAME) IS AVAILABLE, WHICH ALLOWS THE USER TO CLAIM THE NEW USERNAME 
                await User.findOneAndUpdate({
                    _id: req.body._id
                }, {
                    Username: req.body.username,
                    Password: req.body.password,
                    Admin: req.body.isAdmin
                });
                return res.status(200).json({
                    data: "success"
                });
            }else if ((usernameExist.Username !== getAdmin.Username && usernameExist.Password !== req.body.password) || 
                (usernameExist.Username !== getAdmin.Username && usernameExist.Admin !== req.body.isAdmin)) {
                //USERNAME IS NOT AVAILABLE BUT YOU ARE ONLY CHANGING THE CURRENT PASSWORD 
                //YOU ARE CHANGING THE PASSWORD FOR AN EXISTING USER
                
                await User.findOneAndUpdate({
                    _id: req.body._id
                }, {
                    Password: req.body.password,
                    Admin: req.body.isAdmin
                });
                return res.status(200).json({
                    data: "success"
                });
            }else if (usernameExist.Username == getAdmin.Username && getAdmin.Username != req.body.username) {
                //MODIFY THE NAME, INCLUDING PASSWORD, ADMIN PERMS
                await User.findOneAndUpdate({
                    _id: req.body._id
                }, {
                    Username: req.body.username,
                    Password: req.body.password,
                    Admin: req.body.isAdmin
                });
                return res.status(200).json({
                    Username: req.body.username,
                    Admin: req.body.isAdmin
                })
            } else if ((usernameExist.Username == getAdmin.Username && usernameExist.Password !== req.body.password)||
                    (usernameExist.Username == getAdmin.Username && usernameExist.Admin !== req.body.isAdmin)) {
                //ONLY MODIFY THE PASSWORD NOT THE USERNAME (ADMIN)
               
                await User.findOneAndUpdate({
                    _id: req.body._id
                }, {
                    Password: req.body.password,
                    Admin: req.body.isAdmin
                });
                return res.status(200).json({
                    Username: req.body.username,
                    Admin: req.body.isAdmin
                })
            }   else {
                //IF THE USER SUBMIT THE FORM WITH NO MODIFICATIONS/CHANGES
                return res.status(404).json({
                    errMessage: "No changes are detected, please make changes to the form, then resubmit"
                });
            }
        }
    }
    
} catch (error) {
    res.status(404).json(error.message);
}
});

router.post('/add-new-user/:admin', upload.none(), async function(req, res){
 try {
    
    let getAdmin = await User.findOne({
        Username: req.params.admin
    });
    let usernameExist = await User.findOne({
        Username: req.body.username
    });
            if(getAdmin == null){
                 throw new Error("User is not found");
            }else{
                if(!getAdmin.Admin){
                    throw new Error("Access denied, You don't have the proper permission!");
                }else{
                    if(usernameExist != null){
                           throw new Error("Username already is taken");
                    }else{
                        await User.create({Username:req.body.username, Password:req.body.password, Admin:req.body.admin});
                        return res.status(200).json({message:"Success"});
                    }
                }
            }
 } catch (error) {
    res.status(404).json({errorMessages:error.message});
 }
});

router.delete('/delete-user/:admin/:id', upload.none(), async function(req, res){
try {
    let getAdmin = await User.findOne({
        Username: req.params.admin
    });
    if (getAdmin == null) {
        throw new Error("User is not found");
    } else {
        if (!getAdmin.Admin) {
            throw new Error("Access denied, You don't have the proper permission!");
        } else {
             await User.findOneAndDelete({
                _id: req.params.id
            });
            return res.status(200).json({message:"Success"});
        }
    }
} catch (error) {
    return res.status(404).json(error.message);
}
});
module.exports = router;

       