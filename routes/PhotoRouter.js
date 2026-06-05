const express = require("express");
const Photo = require("../db/photoModel");
const router = express.Router();
const User = require("../db/userModel");
// router.post("/", async (request, response) => {
  
// });

router.get("/photosOfUser/:id", async (req, res) => {
    try{
		const userId= req.params.id;

		// kiem tra user ton tai
		const user=await  User.findById( userId);
		if(!user){
			return res.status(404).send("user not found");
		}

		// lay photos của user
    	const photos =await Photo.find({user_id: userId}).lean();


		// xử lý comments 
		 
		const result = await Promise.all(
			photos.map( async (photo)=>{
				const comments = await Promise.all(
					photo.comments.map(async (comment)=>{
						const commentUser = await User.findById(comment.user_id).lean();
						return{
							_id: comment._id, 
							comment : comment.comment, 
							date_time  : comment.date_time,
							user : { 
								_id: commentUser._id ,  
								first_name : commentUser.first_name , 
								last_name  : commentUser.last_name,
							},
						};
					})
				);
				return {
					_id : photo._id, 
					user_id  : photo.user_id, 
					file_name  : photo.file_name , 
					date_time : photo.date_time , 
					comments: comments
				};
			})
		);
		res.status(200).json(result );

    }catch(error){
		res.status(500).send("server error ");
	}
});

module.exports = router;
