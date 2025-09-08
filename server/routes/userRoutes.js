const express = require('express');
const router = express.Router();
const User = require('../models/UserModels');
const multer  = require('multer');
const upload = multer();


/* GET THE USER  */
router.get('/get-user/:username', upload.none(),  async function(req, res){
try {
    let user = await User.findOne({Username:req.params.username});
    if(!user){
        throw new Error("Username does not exist");
    }
    if(user.Admin){
        throw new Error("This is Unauthorized Access, access denied!!!");
    }
    return res.status(200).json(user);
} catch (error) {
    return res.status(404).json(error.message);
}
});


/* MODIFY THE USER ACCOUNT 
---EITHER HAVE TWO ROUTES OR ONE ROUTE
--CHANGE USER NAME & CHANGE PASSWORD
*/


router.post('/change-username/', upload.none(), async function (req, res) {
    try {

        const usernameTaken = await User.find({ Username: req.body.username });
        if (usernameTaken.length != 0) {
            throw new Error("Username is already taken");
        }
        const user = await User.findOneAndUpdate({ _id: req.body.id }, { Username: req.body.username });
        console.log(user);
        return res.status(200).json({ data: "Success" });
    } catch (error) {
        res.status(404).json(error.message);
    }

});


router.post('/change-password/', upload.none(), async function (req, res) {
    console.log(req.body);
    try {
        const user = await User.findOneAndUpdate({ _id: req.body.id }, { Password: req.body.password });
        console.log(user);
        return res.status(200).json({ data: "Success" });
    } catch (error) {
    }
});



/* Possibly allow the user to delete there account  */







module.exports = router;