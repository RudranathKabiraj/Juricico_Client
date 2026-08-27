const fs = require('fs');
const path = require('path');

// Check total JS size loaded by team page
const teamManifest = path.join('.next', 'server', 'app', 'team', 'page_client-reference-manifest.js');
if (fs.existsSync(teamManifest)) {
  const content = fs.readFileSync(teamManifest, 'utf8');
  console.log('Team manifest:', Math.round(content.length/1024) + 'KB');
}

// Check react-server manifest
const rsManifest = path.join('.next', 'server', 'client-reference-manifest.js');
if (fs.existsSync(rsManifest)) {
  const content = fs.readFileSync(rsManifest, 'utf8');
  const size = Math.round(content.length/1024);
  console.log('Global client manifest:', size + 'KB');
}

// Check all chunks that load on the team page via the chunk listing
const chunksDir = path.join('.next', 'static', 'chunks');
const files = fs.readdirSync(chunksDir, { recursive: true })
  .filter(f => typeof f === 'string' && f.endsWith('.js'));

let totalSize = 0;
files.forEach(f => {
  const full = path.join(chunksDir, f);
  const size = fs.statSync(full).size;
  totalSize += size;
});

console.log('\nTotal JS in static/chunks:', Math.round(totalSize/1024) + 'KB');
console.log('File count:', files.length);

// Check ogl usage
const oglCheck = files.find(f => {
  const content = fs.readFileSync(path.join(chunksDir, f), 'utf8');
  return content.includes('Triangle') && content.includes('Renderer');
});
if (oglCheck) console.log('\nogl found in chunk:', oglCheck);

// Check motion usage  
const motionCheck = files.filter(f => {
  const content = fs.readFileSync(path.join(chunksDir, f), 'utf8');
  return content.includes('AnimatePresence') || content.includes('motion.div');
});
console.log('motion chunks:', motionCheck.length);
