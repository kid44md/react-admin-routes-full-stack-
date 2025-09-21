const express = require('express');
const router = express.Router();
const app = express();
const User = require('../models/UserModels');
const multer = require('multer');
const upload = multer();
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
/* Custom Error Class below  */
const CustomError = require('../classes/CustomErrorClass');




/* NOTE:
Error-Handling Middleware is at the very bottom below all of the routes
*/


/* CUSTOM Authentication MIDDLEWARE */
const authentication = (req, res, next) => {
    const authHeader = req.headers['authorization'];

    const token = authHeader && authHeader.split(' ');
    
    if (!token) {
        throw new CustomError(403, 'Access Denied: No Token Provided');
    }
    jwt.verify(token[1], process.env.Secret_Key, (err, user) => {
        if (err) {
            throw new CustomError(401, 'Invalid Token');
        }
        req.user = user; // Attach user info to request
        next();
    });
}

router.get('/get-admin/:admin',authentication ,upload.none(),  async function(req, res, next){
try {
/* protect against people from changing the key of the 
related token to skip pass the authentication middleware */
    // if(req.user['user'].Username !== req.params.admin){
    //     next(new CustomError(400, "Incorrect User"));
    // }
let user = await User.findOne({Username:req.params.admin});
console.log(user);
    if (!user) {
        throw new Error("This account doesn't exist")
    }
    if (!user.Admin) {
        throw new Error("Forbidden Access");
    }
    return res.status(200).json(user);
} catch (error) {
    next(new CustomError(403, error.message));
}
});

/* 
EDIT ADMIN NAME
*/

router.put('/edit-admin-name/:admin', authentication ,upload.none(), async function(req, res, next){
    let user;
    let if_user_exist; 
    try {
        if_user_exist_by_name = await User.findOne({Username:req.body.username});
        if(if_user_exist_by_name){
            throw new Error("Username already Exist!");
        }
         user = await User.findOne({ Username: req.params.admin });
        if (!user || !user.Admin) {
            throw new Error("Forbidden Access");
        }
        /* return the update document */
         user = await User.findOneAndUpdate({ Username: req.params.admin }, { Username: req.body.username }, {new:true}).select('_id Username Admin');
        /* since the user change their name, i must issue a new token */
        let token = jwt.sign({user}, process.env.Secret_Key, {expiresIn:'1hr'});
        return res.status(200).json({ data: "Success",token:`Bearer ${token}`});
    } catch (error) {
        next(new CustomError(403, error.message));
    }
});

/* 
EDIT ADMIN PASSWORD
*/
router.put('/edit-admin-password/:admin' , authentication ,upload.none(), async function(req, res, next){
    try {
        let user = await User.findOne({ Username: req.params.admin });
        if (!user || !user.Admin) {
            throw new Error("Forbidden Access");
        }
        if(user.Password === req.body.password){
            throw new Error("Duplicate password");
        }
        await User.findOneAndUpdate({ Username: req.params.admin }, { Password: req.body.password });
        return res.status(200).json({ data: "Success" });
    } catch (error) {
        next(new CustomError(403, error.message));
    }
});
/* 
EDIT ADMIN PRIVILEDGE
 */
router.put('/edit-admin-priviledge/:admin' , authentication ,upload.none(), async function(req, res, next) {
 let user;
    try {
         user = await User.findOne({ Username: req.params.admin });
        if (!user || !user.Admin) {
            throw new Error("Forbidden Access");
        }
        await User.findOneAndUpdate({ Username: req.params.admin }, { Admin: req.body.priviledge });
       
        return res.status(200).json({ data: "Success"});
    } catch (error) {
        next(new CustomError(403, error.message));
    }
})

/* get all users  */
router.get('/get-all-users/:admin', authentication ,upload.none(), async function(req, res){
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


/* get single user that needs to be edit */
router.get('/admin/:admin/get-user/:id', authentication ,upload.none(), async function(req, res, next){
    try{   
    let user = await User.findOne({Username:req.params.admin});
    if(!user || !user.Admin){
        throw new Error ("Forbidden Access");//403
    }
    let getUser = await User.findOne({_id:req.params.id});
        return res.status(200).json(getUser);
    }catch(error){
        next( new CustomError(403, error.message));
    }
});

/* edit the other users in the db */
router.put('/admin/:admin/edit-user-username/:id',authentication ,upload.none(), async function(req, res, next){
    try {
        let admin = await User.findOne({ Username: req.params.admin });
        if (!admin || !admin.Admin) {
            throw (new CustomError(403, "Forbidden"));
        }
        let user = await User.findOne({ Username: req.body.username });
        if (user) {
            throw (new CustomError(400, "User Already Exist!"));
        }
        let newUser = await User.findOneAndUpdate({ _id: req.params.id }, { Username: req.body.username }, { new: true });
        return res.status(200).json({ data: "Success"});
    } catch (error) {
        next(error);
    }
});

router.put('/admin/:admin/edit-user-password/:id', authentication , upload.none(), async function(req, res, next){
    try {
        let admin = await User.findOne({ Username: req.params.admin });
        console.log(admin);
        if (!admin || !admin.Admin) {
            throw (new CustomError(403, "Forbidden"));
        }
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            throw (new CustomError(400, "User Doesn't Exist"));
        }
        await User.findOneAndUpdate({ _id: req.params.id }, { Password: req.body.password });
        return res.status(200).json({ data: "Success" });
    } catch (error) {
        next(error);
    }
});
/* edit other user priviledge  */
router.put('/admin/:admin/edit-user-adminPriviledge/:id', authentication ,upload.none(), async function(req, res, next){
 try {
    console.log(req.body.isAdmin);
        let admin = await User.findOne({ Username: req.params.admin });
        if (!admin || !admin.Admin) {
            throw (new CustomError(403, "Forbidden"));
        }
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            throw (new CustomError(400, "User Doesn't Exist"));
        }
        await User.findOneAndUpdate({ _id: req.params.id }, { Admin: req.body.isAdmin });
        return res.status(200).json({ data: "Success"});
    } catch (error) {
        next(error);
    }
});

/* add a new to the db */
router.post('/add-new-user/:admin', upload.none(), async function(req, res, next){
 try {
    
    let getAdmin = await User.findOne({
        Username: req.params.admin
    });
    let usernameExist = await User.findOne({
        Username: req.body.username
    });
            if(getAdmin == null){
                 throw new CustomError(403, "Admin User is not found");
            }else{
                if(!getAdmin.Admin){
                    throw new CustomError(403, "Access denied, You don't have the proper permission!");
                }else{
                    if(usernameExist != null){
                           throw new CustomError(400, "Username already is taken");
                    }else{
                        await User.create({Username:req.body.username, Password:req.body.password, Admin:req.body.admin});
                        return res.status(200).json({message:"Success"});
                    }
                }
            }
 } catch (error) {
  next(error);
 }
});

/* delete a user */
router.delete('/admin/:admin/delete-user/:id', upload.none(), async function(req, res){
try {
    let getAdmin = await User.findOne({
        Username: req.params.admin
    });
    if (getAdmin == null) {
        throw new CustomError(403, "User is not found");
    } else {
        if (!getAdmin.Admin) {
            throw new CustomError(404,"Access denied, You don't have the proper permission!");
        } else {
             await User.findOneAndDelete({
                _id: req.params.id
            });
            return res.status(200).json({message:"Success"});
        }
    }
} catch (error) {
    next (error);
}
});




// Error-handling middleware
/* 
Catch all errors.
This must be last in the stack.
*/
router.use((err, req, res, next) => {
if(err instanceof CustomError){
    console.log(err.message);
;return res.status(err.statusCode).json({error: err.message});
}
});




module.exports = router;

       