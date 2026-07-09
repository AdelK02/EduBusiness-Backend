const Batch = require("../models/Batch");

/* GET BATCHES */

exports.getBatches = async (req,res)=>{

try{

const batches = await Batch.find();
res.json(batches);

}catch(err){

res.status(500).json({message:"Error fetching batches"});

}

};


/* ADD BATCH */

exports.addBatch = async (req,res)=>{

try{

const { name,course } = req.body;

const batch = new Batch({
name,
course
});

await batch.save();

res.json(batch);

}catch(err){

res.status(500).json({message:"Error adding batch"});

}

};


/* UPDATE BATCH */

exports.updateBatch = async (req,res)=>{

try{

const { name,course } = req.body;

const updated = await Batch.findByIdAndUpdate(
req.params.id,
{name,course},
{new:true}
);

res.json(updated);

}catch(err){

res.status(500).json({message:"Error updating batch"});

}

};


/* DELETE BATCH */

exports.deleteBatch = async (req,res)=>{

try{

await Batch.findByIdAndDelete(req.params.id);

res.json({message:"Batch deleted"});

}catch(err){

res.status(500).json({message:"Error deleting batch"});

}

};