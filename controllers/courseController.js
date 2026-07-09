const Course = require("../models/Course");

/* GET COURSES */

exports.getCourses = async (req,res)=>{

try{

const courses = await Course.find();
res.json(courses);

}catch(err){

res.status(500).json({message:"Error fetching courses"});

}

};


/* ADD COURSE */

exports.addCourse = async (req,res)=>{

try{

const { name,duration,fee } = req.body;

const course = new Course({
name,
duration,
fee
});

await course.save();

res.json(course);

}catch(err){

res.status(500).json({message:"Error adding course"});

}

};


/* UPDATE COURSE */

exports.updateCourse = async (req,res)=>{

try{

const { name,duration,fee } = req.body;

const updated = await Course.findByIdAndUpdate(
req.params.id,
{name,duration,fee},
{new:true}
);

res.json(updated);

}catch(err){

res.status(500).json({message:"Error updating course"});

}

};


/* DELETE COURSE */

exports.deleteCourse = async (req,res)=>{

try{

await Course.findByIdAndDelete(req.params.id);

res.json({message:"Course deleted"});

}catch(err){

res.status(500).json({message:"Error deleting course"});

}

};