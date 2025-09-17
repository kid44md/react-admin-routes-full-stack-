const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config({path: 'secrets.env'});
const port = process.env._PORT || 4000;
const cors = require('cors');

const formRoutes = require('./routes/formroutes');
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');
var corsOptions ={
     origin: 'http://localhost:3000',
     methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
}

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({extended:true}))


/* User routes that handle the login and signups  */
app.use('/api', formRoutes);
app.use('/api', userRoutes);
app.use('/api-admin', adminRoutes);


app.get('/practice-route', (req, res)=>{
    return res.status(200).json('Hello World');
})




app.listen(port, ()=>{
    console.log(`listening to http://localhost:${port}`);
});


/*IMPORTANT NOTE*/
/* (POST ROUTES) WILL HAVE MULTER ATTACHED TO THEM 
*REASON - POST MAN SEND FORM THAT IS NOT SUPPORT BY EXPRESS JSON/URLENCODED
WITHOUT MULTER THE (POST ROUTES) DOES WORK, IF I AM TESTING THE ROUTES WITH POST MAN, 
MULTER MUST BE INCLUDED
*/
/* CORS 
CORS ARE NEEDED BECAUSE VUE JS RUNS ON A DIFFERENT PORT THAN THE EXPRESS PORT
CORS MUST ALLOWS REQUEST FROM VUE PORT THAT IS USED
*/
/* DOTENV
---HIDES INFORMATION, SUCH AS DATABASE INFORMATION, PORT INFORMATION
THIS INFORMATION WILL BE KEPT HIDDEN INSIDE ONCE PUSH TO GITHUB
*/