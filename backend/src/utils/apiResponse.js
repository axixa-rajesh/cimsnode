import { message } from "statuses";

export const successResponse =(res,message,data ={})=>{
    return res.status(200).json({
        success:true,
        message,
        data,
    });
};
export const errorResponse =(res,message,errors=[])=>{
    return res.status(400).json({
        success:false,
        message,
        errors,
    });
};
