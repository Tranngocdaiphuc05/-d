const express = require("express");
const User = require("../db/userModel");
const router = express.Router();
router.use(express.json());
// router.post("/", async (request, response) => {
  
// });

router.get("/list",async  (req,res)=>{
 try{
  const user= await User.find({},"_id first_name last_name location description occupation");
  res.status(200).json(user);
 }catch(err){
  console.error(err);
  res.status(500).send("server error ");
 }
});

router.get("/:id", async (req, res) => {
  try{
   const user= await User.findById({_id:req.params.id},"_id first_name last_name location description occupation");
   res.status(200).json(user);
  }catch(err){
   console.error(err);
   res.status(500).send("server error ");
  }
});

module.exports = router;