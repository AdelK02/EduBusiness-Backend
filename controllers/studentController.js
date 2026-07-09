const Student = require("../models/Student");


/* GET STUDENTS */

exports.getStudents = async (req,res)=>{

try{

const students = await Student.find();

res.json(students);

}catch(error){

res.status(500).json(error);

}

};



/* ADD STUDENT */

exports.addStudent = async (req,res)=>{

try{

const student = new Student(req.body);

await student.save();

res.status(201).json(student);

}catch(error){

console.log("ADD STUDENT ERROR:",error);

res.status(500).json({
message:"Add student failed",
error
});

}

};



/* UPDATE STUDENT */

exports.updateStudent = async (req,res)=>{

try{

const student = await Student.findByIdAndUpdate(

req.params.id,
req.body,
{ new:true }

);

res.json(student);

}catch(error){

res.status(500).json(error);

}

};



/* DELETE STUDENT */

exports.deleteStudent = async (req,res)=>{

try{

await Student.findByIdAndDelete(req.params.id);

res.json({
message:"Student Deleted"
});

}catch(error){

res.status(500).json(error);

}

};



/* UPDATE STUDENT PROFILE */

exports.updateStudentProfile = async (req,res)=>{

try{

const { email,password } = req.body;

let updateData = {};

if(email){
updateData.email = email;
}

if(password){
updateData.password = password;
}

const updatedStudent = await Student.findByIdAndUpdate(

req.params.id,
updateData,
{ new:true }

);

if(!updatedStudent){

return res.status(404).json({
message:"Student not found"
});

}

res.json(updatedStudent);

}catch(error){

console.log("PROFILE UPDATE ERROR:",error);

res.status(500).json({
message:"Profile update failed"
});

}

};