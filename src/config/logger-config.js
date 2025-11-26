const {createLogger,transports,format}=require('winston');
const {combine, timestamp,printf,lavel}=format;
  
const customFormat=printf(({level,message,timestamp})=>{
    return `${timestamp} : ${lavel}: ${message}`;
});

const logger=createLogger({
    format:combine(
        timestamp({format: `YYYY-MM-DD HH:mm:ss`}),
        customFormat
    ),
    transports:[
        new transports.Console(),
        new transports.File({filename:'combined.log'})
    ],
});
module.exports=logger;