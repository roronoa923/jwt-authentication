const jwt = require('jsonwebtoken')
exports.check = async function(req,res,next) {
    const {name,email,password} = req.body
    if (!name || name === "") {
    return res.status(400).json({ error: "name is missing" });
  }
  if (!email || email === "") {
    return res.status(400).json({ error: "email is missing" });
  }
  if (!password || password === "") {
    return res.status(400).json({ error: "password is missing" });
  }
  next()
}
exports.current = async function(req,res,next){
    try {
      const tokenHeader = req.headers['authorization']
    if(!tokenHeader){
        return next()
    }
    if(!tokenHeader.startsWith('Bearer')){
      return res.status(400).json({error:'Authorization header must start with bearer'})
    }
    const token = tokenHeader.split(' ')[1]
    const decode = jwt.verify(token, process.env.JWT_SECRET)
   req.user = decode
   next()
    } catch (error) {
      next()
    }
}