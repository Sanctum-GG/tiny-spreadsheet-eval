import*as fs from'node:fs'
const E=c=>({e:c}),O=v=>v&&typeof v=='object',F=x=>isFinite(x)?x:E('#NUM!')
const V=()=>{throw'#VALUE!'},X=()=>{throw'#N/A'},U=()=>{throw'#NUM!'}
const A=(a,l,h)=>{if(a.length<l|a.length>h)V()}
const N=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const n=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(typeof v=='boolean')return+v;const m=N.exec(v)||V();return+m[1]/(m[2]?100:1)}
const t=v=>{if(typeof v=='string')return v;if(v==null)return'';if(O(v))throw v.e;if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+ +v.toPrecision(15)}
const b=v=>{if(typeof v=='boolean')return v;if(O(v))throw v.e;if(v==null)return!1;if(typeof v=='number')return!!v;const u=v.toUpperCase();return u=='TRUE'||u=='FALSE'?u=='TRUE':V()}
const R=v=>v===+v?0:typeof v=='string'?1:2
const Z=(a,b)=>a==null?(b===+b?0:R(b)==1?'':!1):a
const C=(a,b)=>{a=Z(a,b);b=Z(b,a);const x=R(a),y=R(b);if(x!=y)return(y>x)-(x>y);if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)}
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|.))/g
const k=s=>[...s.matchAll(T)].map(m=>{let j=0;while(m[++j]==null);return[j-1,m[j]]})
const co=s=>s[0]=="'"?s.slice(1):/^-?\d+(\.\d+)?$/.test(s)?+s:s=='TRUE'?!0:s=='FALSE'?!1:s
function sheet(cells){
const at=new Map()
for(const[c,r,s]of cells){const f=s[0]=='=';const w=f?parse(s.slice(1)):[];at.set(r*32+c,[c,r,f,w[0]||null,f?void 0:co(s),w[1]||null])}
const fs=[...at.values()].filter(x=>x[2])
for(const f of fs){const o=[],g=(c,r)=>{const z=at.get(r*32+c);z&&z[2]&&o.push(z)};for(const y of f[5])if(y[0]=='r')g(y[1],y[2]);else for(let a=y[2];a<=y[4];a++)for(let b=y[1];b<=y[3];b++)g(b,a);f[5]=o}
const circ=new Set()
for(const f of fs){const sn=new Set([f]),st=[...f[5]];while(st.length){const w=st.pop();if(w==f){circ.add(f);break}if(!sn.has(w)){sn.add(w);st.push(...w[5])}}}
const cv=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x[2])return x[4];if(circ.has(x))return E('#CIRC!');if(x[4]==null)try{x[4]=ev(x[3])??0}catch(y){x[4]=E(y)}return x[4]}
const rc=y=>y[0]=='g'?y:y[0]=='r'?['g',y[1],y[2],y[1],y[2]]:null
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o}
const ns=a=>{const o=[];for(const x of a){const q=rc(x);if(q)for(const v of cs(q)){if(O(v))throw v.e;typeof v=='number'&&o.push(v)}else o.push(n(ev(x)))}return o}
const lk=(v,ls,w)=>{let f=-1;for(let j=0;j<ls.length;j++){const x=ls[j];if(x==null|O(x)|R(x)!=R(v))continue;const o=C(x,v);if(!w&&!o)return j;if(w){if(w*o>0)break;f=j}}return f}
const bn=(op,a,b)=>{if(op=='&')return t(a)+t(b);if(op[0]>'/'&&op!='^'){const o=C(a,b);return eval('o'+(op=='='?'==':op=='<>'?'!=':op)+'0')}const x=n(a),y=n(b);if(op=='+')return F(x+y);if(op=='-')return F(x-y);if(op=='*')return F(x*y);if(op=='/'){if(y==0)throw'#DIV/0!';return F(x/y)}if(!x&&!y)U();if(!x&&y<0)throw'#DIV/0!';return F(x**y)}
const ev=y=>{if(y[0]==null)return y();if(y[0]=='r'){const v=cv(y[1],y[2]);if(O(v))throw v.e;return v}V()}
const j=x=>Math.trunc(n(ev(x)))
const G={
SUM:a=>F(ns(a).reduce((s,v)=>s+v,0)),
AVERAGE:a=>{const x=ns(a);return x.length?F(G.SUM(a)/x.length):E('#DIV/0!')},
MIN:a=>{const x=ns(a);return x.length?Math.min(...x):0},
MAX:a=>{const x=ns(a);return x.length?Math.max(...x):0},
COUNT:a=>{let m=0;for(const x of a){const q=rc(x);if(q)for(const v of cs(q))typeof v=='number'&&m++;else try{const v=ev(x);if(v!=null&&typeof v!='string')m++;else if(typeof v=='string'){n(v);m++}}catch{}}return m},
IF:a=>{A(a,2,3);return b(ev(a[0]))?ev(a[1]):a.length==3?ev(a[2]):!1},
VLOOKUP:a=>{A(a,3,4);const v=ev(a[0]);if(v==null)X();const q=rc(a[1]);if(!q)V();const c=j(a[2]),p=a.length==4?b(ev(a[3])):true;if(c<1)V();if(c>q[3]-q[1]+1)throw'#REF!';const k=lk(v,cs(['g',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)X();return cv(q[1]+c-1,q[2]+k)},
INDEX:a=>{A(a,2,3);const q=rc(a[0]);if(!q)V();let r=j(a[1]),c=1;if(a.length==3)c=j(a[2]);else if(q[2]==q[4]&q[3]>q[1]){c=r;r=1}if(r<1|c<1)V();if(r>q[4]-q[2]+1|c>q[3]-q[1]+1)throw'#REF!';return cv(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{A(a,2,3);const v=ev(a[0]);if(v==null)X();const q=rc(a[1]);if(!q)V();let w=1;if(a.length==3)w=Math.sign(j(a[2]));if(q[2]!=q[4]&q[1]!=q[3])X();const k=lk(v,cs(q),w);if(k<0)X();return k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)])s+=t(v)}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{A(a,1,1);return t(ev(a[0])).length},
DATE:a=>{A(a,3,3);const y=j(a[0]),m=j(a[1]),d=j(a[2]);if(y<1900|y>9999)U();const s=Date.UTC(y,m-1,d)/864e5+25569;if(!(s>=61&&s<=2958465))U();return s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
}
function sd(a,l){A(a,1,2);const u=t(ev(a[0])),m=a.length==2?j(a[1]):1;if(m<0)V();return l?u.slice(0,m):m==0?'':u.slice(-m)}
function pt(a,k){A(a,1,1);const m=Math.floor(n(ev(a[0])));if(m<61|m>2958465)U();const d=new Date((m-25569)*864e5);return k?k==1?d.getUTCMonth()+1:d.getUTCDate():d.getUTCFullYear()}
const fm=v=>O(v)?v.e:v===!0?'TRUE':v===!1?'FALSE':typeof v=='string'?JSON.stringify(v):''+v;
return{val:(c,r)=>fm(cv(c,r))}
function parse(x){
const q=k(x)
let i=0
const rf=[]
const p=v=>q[i]?.[0]==4&&q[i][1]==v
const e=v=>{if(!p(v))throw 0;i++}
const d=(f,o)=>()=>{let a=f();while(q[i]?.[0]==4&&o.includes(q[i][1])){const t=q[i++][1],L=a,R=f();a=()=>bn(t,ev(L),ev(R))}return a}
const r=()=>{
const t=q[i++]
if(!t)throw 0
if(t[0]<2)return()=>t[0]?t[1].slice(1,-1).replaceAll('""','"'):+t[1]
if(t[0]==2){
const g=t[1].replaceAll('$','').split(':')
if(g.length==1){rf.push(['r',g[0].charCodeAt(0)-64,+g[0].slice(1)]);return rf[rf.length-1]}
const v=['g',Math.min(g[0].charCodeAt(0),g[1].charCodeAt(0))-64,Math.min(+g[0].slice(1),+g[1].slice(1)),Math.max(g[0].charCodeAt(0),g[1].charCodeAt(0))-64,Math.max(+g[0].slice(1),+g[1].slice(1))]
rf.push(v)
return v;
}
if(t[0]==3){
const w=t[1].toUpperCase()
if(p('(')){
i++
const a=[]
if(!p(')'))do{a.push(cm())}while(p(',')&&++i);
e(')');
return()=>{const g=G[w];if(!g)throw'#NAME?';const z=g(a);if(O(z))throw z.e;return z};
}
if(w=='TRUE'||w=='FALSE')return()=>w=='TRUE';
return()=>{throw'#NAME?'};
}
if(t[1]=='('){const a=cm();e(')');return a}
throw 0;
}
const u=()=>{if(p('-')||p('+')){const o=q[i++][1],f=u();return()=>o=='+'?ev(f):-n(ev(f))||0}return r()}
const c=()=>{let a=u();while(p('%')){i++;const f=a;a=()=>n(ev(f))/100}return a}
const pw=d(c,'^'),mu=d(pw,'*/'),ad=d(mu,'+-'),cc=d(ad,'&'),cm=d(cc,'<=<>=')
const z=cm()
if(q[i]!=null)throw 0;
return[z,rf];
}
}
const{MAKEFUN_INPUT_DIR:DI='/input',MAKEFUN_OUTPUT_DIR:DO='/output'}=process.env
for(const id of fs.readdirSync(DI)){
const od=DO+'/'+id,cells=[]
for(const line of fs.readFileSync(DI+'/'+id+'/workbook.txt','utf8').split('\n')){if(!line)continue;const p=line.split('\t');cells.push([p[0].charCodeAt(0)-64,+p[0].slice(1),p[1],p[0]])}
const s=sheet(cells),ls=cells.filter(x=>x[2][0]=='=').map(x=>x[3]+'\t'+s.val(x[0],x[1]))
fs.mkdirSync(od,{recursive:!0})
fs.writeFileSync(od+'/values.txt',ls.map(x=>x+'\n').join(''));
}
