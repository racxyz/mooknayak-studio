// नया वर्ज़न: node release.mjs 4.6.0 "पहला बदलाव" "दूसरा बदलाव"
// Raises the version everywhere and saves what changed. Installed copies then offer the update.
import fs from 'node:fs'
const [next,...notes]=process.argv.slice(2),info=JSON.parse(fs.readFileSync('version.json','utf8')),old=info.version
if(!/^\d+\.\d+\.\d+$/.test(next||'')||!notes.length)throw Error('Usage: node release.mjs 4.6.0 "क्या बदला"')
if(next.localeCompare(old,undefined,{numeric:true})<=0)throw Error(next+' is not newer than '+old)
const edit=(f,a,b)=>{let s=fs.readFileSync(f,'utf8');if(!s.includes(a))throw Error(a+' not found in '+f);fs.writeFileSync(f,s.replaceAll(a,b))}
edit('sw.js',"version='"+old+"'","version='"+next+"'")
edit('updates.js',"VERSION='"+old+"'","VERSION='"+next+"'")
edit('manifest.json','"version": "'+old+'"','"version": "'+next+'"')
edit('index.html','?v='+old,'?v='+next)
fs.writeFileSync('version.json',JSON.stringify({version:next,notes},null,2)+'\n')
console.log('Ready: '+next)
