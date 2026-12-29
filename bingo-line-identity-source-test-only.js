'use strict';
const crypto=require('node:crypto');
module.exports={verifyIdentity:async token=>{
 if(process.env.BINGO_FIXTURE_MODE!=='1')throw Error('TEST_ONLY: formal LINE adapter not wired');
 const key=process.env.BINGO_FIXTURE_KEY||'';
 if(key.length<16)throw Error('TEST_ONLY: fixture access key must be 16+ characters');
 const m=/^FIXTURE:([A-Z0-9-]+):(.+)$/.exec(String(token));
 if(!m||Buffer.byteLength(m[2])!==Buffer.byteLength(key)||!crypto.timingSafeEqual(Buffer.from(m[2]),Buffer.from(key)))throw Error('測試身分驗證失敗');
 const id=m[1];
 if(id==='FIXTURE-HOST')return{employeeId:id,role:'HOST'};
 if(!/^TEST(?:00[1-9]|0[1-9][0-9]|100)$/.test(id))throw Error('只允許虛構測試人員');
 return{employeeId:id,role:id==='TEST001'?'STAFF':'DRIVER'};
}};
