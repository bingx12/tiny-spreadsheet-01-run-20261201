import fs from'node:fs';
const V=process.env,I=V.MAKEFUN_INPUT_DIR??'/input',O=V.MAKEFUN_OUTPUT_DIR??'/output';
const vE={e:'#VALUE!'},dE={e:'#DIV/0!'},rE={e:'#REF!'},nE={e:'#NAME?'},aE={e:'#N/A'},uE={e:'#NUM!'},cE={e:'#CIRC!'};
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const cc=s=>[s.charCodeAt()-64,+s.slice(1)];
function ps(src){const ts=[...src.matchAll(TR)];let i=0;
const isO=v=>ts[i]?.[5]===v;
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const pe=p=>{let a=un();while(isO('%')){i++;a=['p',a];}while(PR[ts[i]?.[5]]>=p){const o=ts[i++][5];a=['b',o,a,pe(PR[o]+1)];}return a;};
const pr=()=>{const t=ts[i++];
if(t[1]!=null)return['l',+t[1]];
if(t[2]!=null)return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]!=null){const[a,b]=t[3].replaceAll('$','').split(':').map(cc);return b?['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:['r',a[0],a[1]];}
if(t[4]!=null){const w=t[4].toUpperCase();if(isO('(')){i++;const a=[];while(!isO(')')){a.push(pe(1));if(!isO(','))break;i++;}i++;return['f',w,a];}if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];return['n',w];}
const a=pe(1);return i++,a;};
const un=()=>isO('-')||isO('+')?['u',ts[i++][5],un()]:pr();
return pe(1);}
let AT;
const tn=v=>typeof v=='number'?v:v==null?0:v.e?v:typeof v=='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:vE)(NR.exec(v));
const tt=v=>typeof v=='string'?v:v==null?'':v.e?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const tb=v=>typeof v=='boolean'?v:v==null?false:v.e?v:typeof v=='number'?v!==0:(u=>u==='TRUE'||u==='FALSE'?u==='TRUE':vE)(v.toUpperCase());
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const sb=(x,y)=>x==null?(typeof y=='number'||y==null?0:typeof y=='string'?'':false):x;
const od=(a,b)=>{a=sb(a,b);b=sb(b,a);const x=rk(a),y=rk(b);return x-y||(x===1?(a=a.toLowerCase(),b=b.toLowerCase(),(a>b)-(a<b)):(a>b)-(a<b));};
const fin=x=>isFinite(x)?x:uE;
const vl=(c,r)=>{const x=AT.get(r*32+c);if(!x)return null;if(!x.f||x.v!=null)return x.v;if(x.cir)return cE;const v=e(x.a);return x.v=v??0;};
const rc=n=>n[0]==='g'?n.slice(1):n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const cf=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(vl(c,r));return o;};
const nm=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of cf(q)){if(v?.e)return v;typeof v=='number'&&o.push(v);}}else{const v=tn(e(n));if(v.e)return v;o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||x.e||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const wn=a=>{const v=tn(e(a));return v.e?v:v|0;};
const sh=a=>{const x=nm(a);return x.e?x:[x.reduce((s,y)=>s+y,0),x.length];};
const ex=(a,h)=>{const x=nm(a);return x.e?x:x.reduce((m,y)=>h?m>y?m:y:m<y?m:y,x[0]||0);};
const sd=(a,l)=>{const t=tt(e(a[0]));if(t.e)return t;const n=a[1]?wn(a[1]):1;if(n.e)return n;return n<0?vE:l?t.slice(0,n):n?t.slice(-n):'';};
const pt=(a,k)=>{let n=tn(e(a[0]));if(n.e)return n;n|=0;if(n<61||n>2958465)return uE;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const lv=a=>{const v=e(a[0]);if(v?.e||v==null)return v??aE;const q=rc(a[1]||[])||vE;if(q.e)return q;return[v,q];};
const FN={
SUM:a=>{const x=sh(a);return x.e?x:fin(x[0]);},
AVERAGE:a=>{const x=sh(a);return x.e?x:x[1]?fin(x[0]/x[1]):dE;},
MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const t of a){const q=rc(t);if(q){for(const v of cf(q))if(typeof v=='number')n++;}else{const v=e(t);n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!tn(v).e?1:0;}}return n;},
IF:a=>{const c=tb(e(a[0]));if(c.e)return c;return c?e(a[1]):a[2]?e(a[2]):false;},
VLOOKUP:a=>{const l=lv(a);if(l.e)return l;const[v,q]=l;const col=wn(a[2]);if(col.e)return col;const ap=a[3]?tb(e(a[3])):true;if(ap.e)return ap;if(col<1)return vE;if(col>q[2]-q[0]+1)return rE;const k=lk(v,cf([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)return aE;return vl(q[0]+col-1,q[1]+k);},
INDEX:a=>{const q=rc(a[0]||[])||vE;if(q.e)return q;let r=wn(a[1]);if(r.e)return r;let c=1;if(a[2]){c=wn(a[2]);if(c.e)return c;}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return vE;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return rE;return vl(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{const l=lv(a);if(l.e)return l;const[v,q]=l;let t=1;if(a[2]){t=wn(a[2]);if(t.e)return t;t=Math.sign(t);}if(q[1]!==q[3]&&q[0]!==q[2])return aE;const k=lk(v,cf(q),t);return k<0?aE:k+1;},
CONCAT:a=>{let s='';for(const t of a){const q=rc(t);for(const v of q?cf(q):[e(t)]){const x=tt(v);if(x.e)return x;s+=x;}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const t=tt(e(a[0]));return t.e?t:t.length;},
DATE:a=>{const p=a.map(wn);for(const x of p)if(x.e)return x;const[y,m,d]=p;if(y<1900||y>9999)return uE;const s=Date.UTC(y,m-1,d)/864e5+25569;return s<61||s>2958465?uE:s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function e(n){if(!n)return vE;const k=n[0];
if('lrgn'.includes(k))return k==='l'?n[1]:k==='r'?vl(n[1],n[2]):k==='g'?vE:nE;
if(k==='u'||k==='p'){if(k==='u'&&n[1]==='+')return e(n[2]);const x=tn(e(n[k==='u'?2:1]));return x.e?x:k==='p'?x/100:-x;}
if(k==='f'){const f=FN[n[1]];return f?f(n[2]):nE;}
const a=e(n[2]),o=n[1];
if(o==='&'){const s=tt(a);if(s.e)return s;const t=tt(e(n[3]));return t.e?t:s+t;}
if(o[0]>'/'&&o[0]<'A'){if(a?.e)return a;const b=e(n[3]);if(b?.e)return b;const c=od(a,b);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0;}
const x=tn(a);if(x.e)return x;const y=tn(e(n[3]));if(y.e)return y;
return o==='^'?x===0?y===0?uE:y<0?dE:0:fin(Math.pow(x,y)):o==='/'?y===0?dE:fin(x/y):fin(o==='+'?x+y:o==='-'?x-y:x*y);}
function dp(n,o){const k=n[0];
if(k==='r'){const x=AT.get(n[2]*32+n[1]);if(x?.f)o.push(x);}
else if(k==='g'){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){const x=AT.get(r*32+c);if(x?.f)o.push(x);}}
else for(const a of k==='f'?n[2]:k==='b'?[n[2],n[3]]:k==='u'?[n[2]]:k==='p'?[n[1]]:[])dp(a,o);}
const fm=v=>v.e||(typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+v);
function wb(text){AT=new Map();const ord=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),[c,r]=cc(ref),x={c,r,n:ref};
if(s[0]==='='){x.f=1;x.a=ps(s.slice(1));ord.push(x);}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
AT.set(r*32+c,x);}
for(const f of ord){const s=new Set(),t=[f];while(t.length){const x=t.pop();if(s.has(x)){f.cir|=x===f;continue;}s.add(x);dp(x.a,t);}}
return ord.map(x=>x.n+'\t'+fm(vl(x.c,x.r))+'\n').join('');}
for(const id of fs.readdirSync(I)){const o=O+'/'+id;fs.mkdirSync(o,{recursive:!0});fs.writeFileSync(o+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
