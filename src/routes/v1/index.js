 const express=require("express");

 const { infocontroller } = require('../../controller');

 const router= express.Router();

 router.get('/info', infocontroller.info);

 module.exports=router;