import jwt from 'jsonwebtoken'
//doctor authentication middleware
const authDoctor = async(req,res,next)=>{
    try {
        const {dtoken} = req.headers;
        if(!dtoken){
            res.json({success:false,message:'Not Authorized Login Again!'})
        }
        const decoded_token = jwt.verify(dtoken,process.env.JWT_SECRET)
        req.docId = decoded_token.id
        // req.body.docId = decoded_token.id
        // console.log(req.body.docId)
        next()
    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
    }
}
export default authDoctor