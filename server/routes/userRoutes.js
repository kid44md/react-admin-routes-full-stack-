const express = require('express');
const router = express.Router();
const User = require('../models/UserModels');
const multer  = require('multer');
const upload = multer();
const jwt = require('jsonwebtoken');


/* Grab the token from the header authorization.
split the token into an array.
check to see if there is a token. if no send an error
if there is a token we need token[1] which hold the jsonwebtoken.
jsonwebtoken is not valid send error
jsonwebtoken is valid send ok
*/
const authentication = (req, res, next)=>{
    console.log(req)
const authHeader = req.headers['authorization'];
console.log(authHeader);
const token = authHeader && authHeader.split(' ');
if (!token) return res.status(401).json({ message: 'Access Denied: No Token Provided' });
  jwt.verify(token[1], 'pop', (err, user) => {
if (err) return res.status(403).json({ message: 'Invalid Token' });
    req.user = user; // Attach user info to request
    next();
  });

}

/* Validate the User token. this is called when the user is trying 
to access the protected route on the front end*/
/* if the token expires send that person to the login. 
if the token is valid tell the front end that the token is valid */

router.get('/protected', authentication ,async(req, res)=>{
    console.log(req.user);
return res.status(200).json({message:"Valid Token"});
});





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