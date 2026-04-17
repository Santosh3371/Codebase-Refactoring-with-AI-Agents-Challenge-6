
const service = require('../services/confessionService');

function createConfession(req,res){
  const validationError = service.validateConfessionInput(req.body);
  if(validationError){
    return res.status(400).json(validationError);
  }

  const createdConfession = service.createConfession(req.body);
  res.status(201).json(createdConfession);
}

function getAllConfessions(req,res){
  const result = service.getAllConfessions();
  res.json(result);
}

function getConfession(req,res){
  const confessionId = parseInt(req.params.id);
  const confession = service.getConfessionById(confessionId);

  if(!confession) return res.status(404).json({msg:"not found"});
  res.json(confession);
}

function getByCategory(req,res){
  const category = req.params.cat;
  if(!service.VALID_CATEGORIES.includes(category)){
    return res.status(400).json({msg:"invalid category"});
  }
  res.json(service.getConfessionsByCategory(category));
}

function deleteConfession(req,res){
  if(req.headers['x-delete-token'] !== process.env.DELETE_TOKEN){
    return res.status(403).json({msg:"no permission"});
  }

  const confessionId = parseInt(req.params.id);
  const deleted = service.deleteConfessionById(confessionId);

  if(!deleted) return res.status(404).json({msg:"not found"});
  res.json({msg:"ok", item:deleted});
}

module.exports = {
  createConfession,
  getAllConfessions,
  getConfession,
  getByCategory,
  deleteConfession
};
