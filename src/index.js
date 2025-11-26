const express= require("express");

const {serverconfig,logger}= require("./config/index.js");
// const {Aboutcontroller,Homecontroller}=require("./controller/index.js");
const apiroutes=require("./routes");

const app=express();

app.use("/api", apiroutes);

app.listen(serverconfig.PORT,()=>{
    console.log(`server is sucessfuly work on port:${serverconfig.PORT}`);
    logger.info('server is runnig successfully',{});

});