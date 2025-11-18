import jwt from 'jsonwebtoken'

const authUser = async(req,res,next)=>{
    try {
        const {token} = req.headers;
        if(!token){
            res.json({success:false,message:'Not Authorized Login Again!'})
        }
        const decoded_token = jwt.verify(token,process.env.JWT_SECRET)
        req.userId = decoded_token.id
       
        next()
    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
    }
}
export default authUser