
let confessions = [];
let currentId = 0;

const VALID_CATEGORIES = ["bug","deadline","imposter","vibe-code"];

function validateConfessionInput(confessionData){
  if(!confessionData) return {error:"bad"};
  if(!confessionData.text) return {error:"need text"};
  if(confessionData.text.length === 0) return {error:"too short"};
  if(confessionData.text.length >= 500) return {error:"text too big"};
  if(!VALID_CATEGORIES.includes(confessionData.category)) return {error:"invalid category"};
  return null;
}

function createConfession(confessionData){
  const newConfession = {
    id: ++currentId,
    text: confessionData.text,
    category: confessionData.category,
    created_at: new Date()
  };
  confessions.push(newConfession);
  return newConfession;
}

function getAllConfessions(){
  const sortedConfessions = [...confessions].sort((a,b)=>b.created_at-a.created_at);
  return {data:sortedConfessions, count:sortedConfessions.length};
}

function getConfessionById(confessionId){
  return confessions.find(item=>item.id===confessionId);
}

function getConfessionsByCategory(category){
  return confessions.filter(item=>item.category===category).reverse();
}

function deleteConfessionById(confessionId){
  const index = confessions.findIndex(item=>item.id===confessionId);
  if(index === -1) return null;
  return confessions.splice(index,1)[0];
}

module.exports = {
  validateConfessionInput,
  createConfession,
  getAllConfessions,
  getConfessionById,
  getConfessionsByCategory,
  deleteConfessionById,
  VALID_CATEGORIES
};
