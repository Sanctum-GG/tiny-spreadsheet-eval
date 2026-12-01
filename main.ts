import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const e=c=>({e:c}),I=v=>v!==null&&typeof v==='object',F=x=>isFinite(x)?x:e('#NUM!'),L=Math.floor;
const V=()=>{throw'#VALUE!'},X=()=>{throw'#N/A'},U=()=>{throw'#NUM!'};
const A=(a,l,h)=>{if(a.length<l||a.length>h)V();};
const D=(y,m,d)=>{y-=m<=2?1:0;const a=L(y/400),o=y-a*400;return a*146097+o*365+L(o/4)-L(o/100)+L((153*(m+(m>2?-3:9))+2)/5)+d-1-719468;};
const P=D(1899,12,30);
const N=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(typeof v==='boolean')return v?1:0;const m=N.exec(v);if(!m)V();const w=Number(m[1]);return m[2]?w/100:w;};
const t=v=>{if(typeof v==='string')return v;if(v===null)return'';if(I(v))throw v.e;if(typeof v==='boolean')return v?'TRUE':'FALSE';return''+Number(v.toPrecision(15));};
const b=v=>{if(typeof v==='boolean')return v;if(I(v))throw v.e;if(v===null)return false;if(typeof v==='number')return v!==0;const u=v.toUpperCase();if(u!=='TRUE'&&u!=='FALSE')V();return u==='TRUE';};
const R=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const Z=(a,b)=>a===null?(typeof b==='number'?0:typeof b==='string'?'':false):a;
const O=(a,b)=>{a=Z(a,b);b=Z(b,a);const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
function k(s){const o=[];for(const m of s.matchAll(T)){let j=0;while(m[++j]===undefined);o.push([j-1,m[j]]);}return o;}
function parse(src){
const ts=k(src);let i=0;
const isOp=v=>ts[i]?.[0]===4&&ts[i][1]===v;
const ex=v=>{if(!isOp(v))throw 0;i++;};
const bin=(nx,ops)=>()=>{let a=nx();while(ts[i]?.[0]===4&&ops.includes(ts[i][1])){const o=ts[i++][1];a=['b',o,a,nx()];}return a;};
const prim=()=>{
const q=ts[i++];
if(q===undefined)throw 0;
if(q[0]<2)return['l',q[0]?q[1].slice(1,-1).replaceAll('""','"'):+q[1]];
if(q[0]===2){
const p=q[1].replaceAll('$','').split(':');
if(p.length===1)return['r',p[0].charCodeAt(0)-64,+p[0].slice(1)];
const a=p[0],c=p[1],x=a.charCodeAt(0)-64,u=+a.slice(1),y=c.charCodeAt(0)-64,z=+c.slice(1);
return['g',Math.min(x,y),Math.min(u,z),Math.max(x,y),Math.max(u,z)];
}
if(q[0]===3){
const w=q[1].toUpperCase();
if(isOp('(')){
i++;const a=[];
if(!isOp(')'))do{a.push(cmp());}while(isOp(',')&&++i);
ex(')');
return['f',w,a];
}
if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];
return['m',w];
}
if(q[1]==='('){const a=cmp();ex(')');return a;}
throw 0;
};
const un=()=>{if(isOp('-')||isOp('+')){const o=ts[i++][1];return['u',o,un()];}return prim();};
const pc=()=>{let a=un();while(isOp('%')){i++;a=['p',a];}return a;};
const pw=bin(pc,'^'),pr=bin(pw,'*/'),sm=bin(pr,'+-'),cc=bin(sm,'&'),cmp=bin(cc,'= <> < > <= >=');
const w=cmp();
if(ts[i]!==undefined)throw 0;
return w;
}
const co=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?Number(s):s;
function sheet(cells){
const at=new Map();
for(const cl of cells){const f=cl[2][0]==='=';at.set(cl[1]*32+cl[0],[cl[0],cl[1],f,f?parse(cl[2].slice(1)):null,f?undefined:co(cl[2])]);}
const fs=[...at.values()].filter(x=>x[2]);
const nm=(n,o)=>{if(Array.isArray(n)){if(n[0]==='r'){const y=at.get(n[2]*32+n[1]);if(y?.[2])o.add(y);}else if(n[0]==='g'){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){const y=at.get(r*32+c);if(y?.[2])o.add(y);}}else for(const x of n)nm(x,o);}};
for(const f of fs){const o=new Set();nm(f[3],o);f[5]=[...o];}
const circ=new Set();
for(const f of fs){const seen=new Set([f]),st=[...f[5]];while(st.length){const w=st.pop();if(w===f){circ.add(f);break;}if(seen.has(w))continue;seen.add(w);st.push(...w[5]);}}
const cv=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x[2])return x[4];if(circ.has(x))return e('#CIRC!');if(x[4]===undefined){try{x[4]=ev(x[3])??0;}catch(y){x[4]=e(y);}}return x[4];};
const rc=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o;};
const ns=a=>{const o=[];for(const x of a){const q=rc(x);if(q!==null){for(const v of cs(q)){if(I(v))throw v.e;if(typeof v==='number')o.push(v);}}else o.push(n(ev(x)));}return o;};
const H=Math.trunc;
const lk=(v,ls,w)=>{let f=-1;for(let j=0;j<ls.length;j++){const x=ls[j];if(x===null||I(x)||R(x)!==R(v))continue;const o=O(x,v);if(!w){if(!o)return j;}else if(w===1?o<=0:o>=0)f=j;else break;}return f;};
const bn=(op,a,b)=>{
if(op==='&')return t(a)+t(b);
if('=<><><=>='.includes(op)){const o=O(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0;}
const x=n(a),y=n(b);
if(op==='+')return F(x+y);
if(op==='-')return F(x-y);
if(op==='*')return F(x*y);
if(op==='/'){if(y===0)throw'#DIV/0!';return F(x/y);}
if(x===0&&y===0)U();
if(x===0&&y<0)throw'#DIV/0!';
const p=x**y;
if(p!==p)U();
return F(p);
};
const ev=n2=>{
switch(n2[0]){
case 'l':return n2[1];
case 'r':{const v=cv(n2[1],n2[2]);if(I(v))throw v.e;return v;}
case 'g':V();
case 'm':throw'#NAME?';
case 'u':{const v=ev(n2[2]);return n2[1]==='+'?v:-n(v)||0;}
case 'p':return n(ev(n2[1]))/100;
case 'f':{const y=G[n2[1]];if(y===undefined)throw'#NAME?';const z=y(n2[2]);if(I(z))throw z.e;return z;}
case 'b':return bn(n2[1],ev(n2[2]),ev(n2[3]));
}
};
const G={
SUM:a=>F(ns(a).reduce((s,v)=>s+v,0)),
AVERAGE:a=>{const x=ns(a);return x.length?F(x.reduce((s,v)=>s+v,0)/x.length):e('#DIV/0!');},
MIN:a=>{const x=ns(a);return x.length?Math.min(...x):0;},
MAX:a=>{const x=ns(a);return x.length?Math.max(...x):0;},
COUNT:a=>{let m=0;for(const x of a){const q=rc(x);if(q!==null){for(const v of cs(q))if(typeof v==='number')m++;continue;}try{const v=ev(x);if(typeof v==='number'||typeof v==='boolean')m++;else typeof v==='string'&&(n(v),m++);}catch(c){}}return m;},
IF:a=>{A(a,2,3);const c=b(ev(a[0]));return c?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{A(a,3,4);const v=ev(a[0]);if(v===null)X();const q=rc(a[1]);if(q===null)V();const c=H(n(ev(a[2]))),ap=a.length===4?b(ev(a[3])):true;if(c<1)V();if(c>q[3]-q[1]+1)throw'#REF!';const k=lk(v,cs(['g',q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)X();return cv(q[1]+c-1,q[2]+k);},
INDEX:a=>{A(a,2,3);const q=rc(a[0]);if(q===null)V();let r=H(n(ev(a[1]))),c=1;if(a.length===3)c=H(n(ev(a[2])));else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)V();if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)throw'#REF!';return cv(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{A(a,2,3);const v=ev(a[0]);if(v===null)X();const q=rc(a[1]);if(q===null)V();let w=1;if(a.length===3)w=Math.sign(H(n(ev(a[2]))));if(q[2]!==q[4]&&q[1]!==q[3])X();const k=lk(v,cs(q),w);if(k<0)X();return k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q!==null?cs(q):[ev(x)])s+=t(v);}return s;},
LEFT:a=>sd(a,true),
RIGHT:a=>sd(a,false),
LEN:a=>{A(a,1,1);return t(ev(a[0])).length;},
DATE:a=>{A(a,3,3);const[y,m,d]=a.map(x=>H(n(ev(x))));if(y<1900||y>9999)U();const mo=y*12+m-1,yy=L(mo/12),s=D(yy,mo-yy*12+1,1)+d-1-P;if(s<61||s>2958465)U();return s;},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
};
function sd(a,l){A(a,1,2);const u=t(ev(a[0])),m=a.length===2?H(n(ev(a[1]))):1;if(m<0)V();return l?u.slice(0,m):m===0?'':u.slice(-m);}
function pt(a,k){A(a,1,1);let m=L(n(ev(a[0])));if(m<61||m>2958465)U();const s=m+P;let y=1900,z=9999,h;while(y<z){h=(y+z+1)>>1;if(D(h,1,1)<=s)y=h;else z=h-1;}let mo=12;while(D(y,mo,1)>s)mo--;return k?k===1?mo:s-D(y,mo,1)+1:y;}
const fm=v=>I(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+v;
return{val:(c,r)=>fm(cv(c,r))};
}
const{MAKEFUN_INPUT_DIR:DI='/input',MAKEFUN_OUTPUT_DIR:DO='/output'}=process.env;
for(const id of readdirSync(DI).sort()){
const od=DO+'/'+id,cells=[];
for(const line of readFileSync(DI+'/'+id+'/workbook.txt','utf8').split('\n')){if(line==='')continue;const p=line.split('\t');cells.push([p[0].charCodeAt(0)-64,+p[0].slice(1),p[1],p[0]]);}
const s=sheet(cells),ls=cells.filter(x=>x[2][0]==='=').map(x=>x[3]+'\t'+s.val(x[0],x[1]));
mkdirSync(od,{recursive:true});
writeFileSync(od+'/values.txt',ls.length?ls.join('\n')+'\n':'');
}
