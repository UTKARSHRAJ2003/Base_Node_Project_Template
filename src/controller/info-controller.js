//status code
const {statuscode}=require('http-status-codes');


const info=(req,res)=>{
    return res.status(statuscode.OK).json({
        success:true,
        message:'api is working',
        error:{},
        data:{}


    });
};
module.exports={info};