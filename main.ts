const fs=require("fs");
const[V,Q,Y,Z,W,X,J]=['#VALUE!','#N/A','#NUM!','#DIV/0!','#REF!','#NAME?','#CIRC!'].map(e=>({e}));
let T,F,RG,mk=0;
const bad=v=>v&&typeof v=='object';
const N=v=>typeof v=='number',S=v=>typeof v=='string',B=v=>typeof v=='boolean';
const fin=n=>isFinite(n)?n:Y;
const K=(a,l,h)=>a.length<l||a.length>h;
const RX=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function num(v){if(N(v))return v;if(v==null)return 0;if(bad(v))return v;if(B(v))return v?1:0;const m=RX.exec(v);return m?+m[1]/(m[2]?100:1):V}
function txt(v){if(S(v))return v;if(v==null)return '';if(bad(v))return v;if(B(v))return v?'TRUE':'FALSE';return ''+ +v.toPrecision(15)}
function boo(v){if(B(v))return v;if(bad(v))return v;if(v==null)return false;if(N(v))return v!==0;const u=v.toUpperCase();return u=='TRUE'||u=='FALSE'?u=='TRUE':V}
const rk=v=>N(v)?0:S(v)?1:2;
function cp(a,b){a=a??(N(b)?0:S(b)?'':false);b=b??(N(a)?0:S(a)?'':false);const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
function lx(s){const o=[];for(const m of s.matchAll(TR))o.push(m[1]?[1,+m[1]]:m[2]?[2,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[3,m[3].replaceAll('$','')]:m[4]?[4,m[4].toUpperCase()]:[0,m[5]]);return o}
const cr=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(s){const t=lx(s);let p=0;
const at=v=>t[p]&&t[p][0]<2&&t[p][1]==v;
const eat=v=>{if(!at(v))throw 0;p++};
const bin=(nx,os)=>()=>{let a=nx();while(os.includes(t[p]?.[1])){const o=t[p++][1];a=[5,o,a,nx()]}return a};
function prim(){const x=t[p++];if(!x)throw 0;
if(x[0]>0&&x[0]<3)return[0,x[1]];
if(x[0]==3){const q=x[1].split(':'),a=cr(q[0]),b=cr(q[1]||q[0]),n=q[1]?[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:[1,a[0],a[1]];RG.push(n);return n}
if(x[0]==4){if(at('(')){p++;const a=[];while(!at(')')){a.push(cmp());if(!at(','))break;p++}eat(')');return[4,x[1],a]}if(x[1]=='TRUE'||x[1]=='FALSE')return[0,x[1]=='TRUE'];return[3,x[1]]}
if(x[1]=='('){const e=cmp();eat(')');return e}
throw 0}
function un(){if(at('-')||at('+')){const o=t[p++][1];return[6,o,un()]}let a=prim();while(at('%')){p++;a=[6,'%',a]}return a}
const pw=bin(un,'^'),pd=bin(pw,'*/'),sm=bin(pd,'+-'),cc=bin(sm,'&'),cmp=bin(cc,'<>=<=');
const r=cmp();if(p<t.length)throw 0;return r}
function bd(txt){T=new Map();F=[];
for(const ln of txt.split('\n')){if(!ln)continue;const[rf,ct]=ln.split('\t'),c=rf.charCodeAt(0)-64,r=+rf.slice(1),f=ct[0]=='=';const cl={c,r,rf,f};if(f){RG=[];cl.ast=ps(ct.slice(1));cl.rg=RG;F.push(cl)}else cl.v=ct[0]=="'"?ct.slice(1):({TRUE:true,FALSE:false}[ct]??(/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct));T.set(r*32+c,cl)}
for(const cl of F){const d=new Set();for(const x of cl.rg){const q=rg(x);for(const y of F)if(y.c>=q[0]&&y.c<=q[2]&&y.r>=q[1]&&y.r<=q[3])d.add(y)}cl.d=[...d]}
for(const cl of F){mk++;const st=[...cl.d];while(st.length){const x=st.pop();if(x===cl){cl.ci=1;break}if(x.m==mk)continue;x.m=mk;st.push(...x.d)}}
return F}
function vl(c,r){const x=T.get(r*32+c);return!x?null:x.ci?J:x.f?x.v??(x.v=ev(x.ast)):x.v}
const H=[n=>n[1],n=>vl(n[1],n[2]),()=>V,()=>X,n=>n[1]!='__PROTO__'?FN[n[1]]?.(n[2])??X:X,n=>bn(n[1],ev(n[2]),ev(n[3])),n=>n[1]=='+'?ev(n[2]):(x=>bad(x)?x:n[1]=='%'?x/100:-x)(num(ev(n[2])))];
function ev(n){return H[n[0]](n)}
function bn(o,a,b){if(o=='&'){const s=txt(a),t=txt(b);return bad(s)?s:bad(t)?t:s+t}if('<>=<='.includes(o)){if(bad(a))return a;if(bad(b))return b;const d=cp(a,b);return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}const x=num(a),y=num(b);if(bad(x))return x;if(bad(y))return y;if(o=='/')return y==0?Z:fin(x/y);if(o=='^')return x==0&&y==0?Y:x==0&&y<0?Z:fin(Math.pow(x,y));return fin(o=='+'?x+y:o=='-'?x-y:x*y)}
const rg=n=>n[0]==2?[n[1],n[2],n[3],n[4]]:n[0]==1?[n[1],n[2],n[1],n[2]]:null;
function cs(q){const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(vl(c,r));return o}
function ns(a){const o=[];for(const x of a){const q=rg(x);for(const v of q?cs(q):[ev(x)]){const w=q?v:num(v);if(bad(w))return w;N(w)&&o.push(w)}}return o}
function lk(v,l,t){let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||bad(x)||rk(x)!=rk(v))continue;const d=cp(x,v);if(!t){if(!d)return k}else if(t*d<=0)f=k;else break}return f}
function wh(a){const v=num(ev(a));return bad(v)?v:Math.trunc(v)}
function sd(a,l){if(K(a,1,2))return V;const t=txt(ev(a[0]));if(bad(t))return t;const n=a[1]?wh(a[1]):1;if(bad(n))return n;if(n<0)return V;return l||!n?t.slice(0,n):t.slice(-n)}
function pt(a,k){if(K(a,1,1))return V;let n=num(ev(a[0]));if(bad(n))return n;if((n=Math.floor(n))<61||n>2958465)return Y;const d=new Date((n-25569)*864e5);return d['getUTC'+['FullYear','Month','Date'][k]]()+(k==1)}
const ag=(a,f)=>{const x=ns(a);return Array.isArray(x)?f(x):x};
const FN={SUM:a=>ag(a,x=>fin(x.reduce((p,v)=>p+v,0))),AVERAGE:a=>ag(a,x=>x.length?fin(x.reduce((p,v)=>p+v,0)/x.length):Z),MIN:a=>ag(a,x=>x.length?Math.min(...x):0),MAX:a=>ag(a,x=>x.length?Math.max(...x):0),COUNT:a=>{let n=0;for(const x of a){const q=rg(x);for(const v of q?cs(q):[ev(x)])n+=q?+N(v):N(v)||B(v)||S(v)&&!bad(num(v))?1:0}return n},IF:a=>{if(K(a,2,3))return V;const c=boo(ev(a[0]));return bad(c)?c:c?ev(a[1]):a[2]?ev(a[2]):false},VLOOKUP:a=>{if(K(a,3,4))return V;const v=ev(a[0]);if(bad(v))return v;if(v==null)return Q;const q=rg(a[1]);if(!q)return V;const c=wh(a[2]);if(bad(c))return c;const p=a[3]?boo(ev(a[3])):true;if(bad(p))return p;if(c<1||c>q[2]-q[0]+1)return c<1?V:W;const k=lk(v,cs([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return Q;return vl(q[0]+c-1,q[1]+k)},INDEX:a=>{if(K(a,2,3))return V;const q=rg(a[0]);if(!q)return V;let r=wh(a[1]),c=a[2]?wh(a[2]):1;if(bad(r))return r;if(bad(c))return c;if(!a[2]&&q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return W;return vl(q[0]+c-1,q[1]+r-1)},MATCH:a=>{if(K(a,2,3))return V;const v=ev(a[0]);if(bad(v))return v;if(v==null)return Q;const q=rg(a[1]);if(!q)return V;let t=a[2]?wh(a[2]):1;if(bad(t))return t;t=Math.sign(t);if(q[1]!=q[3]&&q[0]!=q[2])return Q;const k=lk(v,cs(q),t);return k<0?Q:k+1},CONCAT:a=>{let s='';for(const x of a)for(const v of rg(x)?cs(rg(x)):[ev(x)]){const t=txt(v);if(bad(t))return t;s+=t}return s},LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>{if(K(a,1,1))return V;const t=txt(ev(a[0]));return bad(t)?t:t.length},DATE:a=>{if(K(a,3,3))return V;const p=a.map(x=>wh(x));if(p.some(bad))return p.find(bad);const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return p[0]<1900||p[0]>9999||s<61||s>2958465?Y:s},YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function fm(v){if(bad(v))return v.e;if(B(v))return v?'TRUE':'FALSE';if(S(v))return JSON.stringify(v);return v==null?'0':''+v}
const{MAKEFUN_INPUT_DIR:A='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
for(const id of fs.readdirSync(A)){const d=O+'/'+id;fs.mkdirSync(d,{recursive:!0});bd(fs.readFileSync(A+'/'+id+'/workbook.txt','utf8'));fs.writeFileSync(d+'/values.txt',F.map(cl=>cl.rf+'\t'+fm(vl(cl.c,cl.r))+'\n').join(''))}
