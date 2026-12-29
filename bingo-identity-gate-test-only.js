'use strict';
const crypto=require('node:crypto');
function createGate({verifyIdentity,clock=Date.now,ttl=8*3600000,maxSessions=4096}={}){
 if(typeof verifyIdentity!=='function')throw Error('Verified LINE adapter required');
 const sessions=new Map();
 function expire(){for(const [k,v] of sessions)if(v.exp<=clock())sessions.delete(k)}
 async function login(idToken){
  if(typeof idToken!=='string'||!idToken||idToken.length>=16000)throw Error('LINE token required');
  const x=await verifyIdentity(idToken);
  if(!x||typeof x.employeeId!=='string'||!x.employeeId||!['STAFF','DRIVER','HOST'].includes(x.role))throw Error('LINE authorization rejected');
  expire();if(sessions.size>=maxSessions)throw Error('Session capacity reached');
  const session=crypto.randomBytes(32).toString('hex'),exp=clock()+ttl;
  sessions.set(session,Object.freeze({employeeId:x.employeeId,role:x.role,exp}));return {session,role:x.role,expiresAt:exp};
 }
 function get(header){expire();const m=typeof header==='string'&&/^Bearer ([a-f0-9]{64})$/.exec(header);return m?sessions.get(m[1])||null:null}
 return Object.freeze({login,get})
}
module.exports={createGate};
