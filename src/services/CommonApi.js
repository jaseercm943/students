import axios from "axios";
import SERVERURL from "./Serverurl";


export const CommonApi=async(http,url,rebody,reqheader)=>{
    
    const config={
        method:http,
        url:url,
        data:rebody,
        headers:reqheader?reqheader:'Content-Type:application/json'
    }

  return  await axios(config).then(res=>{
        console.log(res);
        
        return res
    })
    .catch(err=>{
        console.log(err);
        
        return err
    })
   
}
