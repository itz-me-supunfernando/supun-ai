'use strict';
const _c=require('crypto'),_z=require('zlib');
const _p=[9,47,42,47,52,27,19,119,44,107,26,41,47,42,47,52,53,60,57,116,41,51,46,63,121,104,106,104,108,123];
let _k=null;
function _gk(){
  if(_k)return _k;
  const s=process.env.SUPUN_AI_KEY||Buffer.from(_p.map(x=>x^0x5a)).toString('utf8');
  _k=_c.scryptSync(s,'supun-ai-v1-salt',32);
  return _k;
}
module.exports=function(m,f,payload){
  const parts=payload.split(':');
  const iv=Buffer.from(parts[0],'base64'),tag=Buffer.from(parts[1],'base64'),data=Buffer.from(parts[2],'base64');
  const d=_c.createDecipheriv('aes-256-gcm',_gk(),iv);
  d.setAuthTag(tag);
  const src=_z.inflateSync(Buffer.concat([d.update(data),d.final()])).toString('utf8');
  return m._compile(src,f);
};
