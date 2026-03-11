const db = require("../db/index.js")
const usersTable = require("../model/user.model.js")
const { eq } = require("drizzle-orm");
const { randomBytes, createHmac } = require("node:crypto");
const jwt  = require("jsonwebtoken")


exports.me = async function(req,res){
  const decode = req.user
  if(!decode){
    return res.status(401).json({error:"you are not logged in"})
  }
   
   return res.status(200).json({decode})
}

exports.signUp = async function(req,res) {
    const {name,email,password} = req.body
     const [existingUser] = await db
    .select({
      email: usersTable.email,
    })
    .from(usersTable)
    .where(eq(usersTable.email, email));
  if (existingUser) {
    return res
      .status(400)
      .json({ error: `User with this email ${email} already exist` });
  }
  const salt = randomBytes(256).toString("hex");
  const hashedPassword = createHmac("sha256", salt)
    .update(password)
    .digest("hex");
  const [result] = await db
    .insert(usersTable)
    .values({
      name,
      email,
      password: hashedPassword,
      salt,
    })
    .returning({ id: usersTable.id });
  return res
    .status(201)
    .json({ message: "sign-up successfully welcome", id: result.id });
}

exports.login = async function(req,res){
  const {email,password} = req.body
  if (!email || email === "") {
    return res.status(400).json({ error: "email is missing" });
  }
  if (!password || password === "") {
    return res.status(400).json({ error: "password is missing" });
  }
  const [existingUser] = await db
    .select({
      id: usersTable.id,
      email: usersTable.email,
      salt: usersTable.salt,
      password: usersTable.password,
      name: usersTable.name
    })
    .from(usersTable)
    .where(eq(usersTable.email, email));
 
  if(!existingUser){
    return res.status(400).json({error:`Please sign up you are not registered`})
  }
  const salt =existingUser.salt
  const existingHash = existingUser.password
  const newHash = createHmac('sha256',salt).update(password).digest('hex')
  if(existingHash !== newHash){
    return res.status(400).json({error:`Your password is wrong`})
  }
  const payLoad = {
    id: existingUser.id,
    email: existingUser.email,
    name: existingUser.name
  }

  const token = jwt.sign(payLoad,process.env.JWT_SECRET,{expiresIn:"15m"})

  return res.status(200).json({message:'Logged in welcome back',token})

}