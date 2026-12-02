import*as fs from'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR||'/input',U=E.MAKEFUN_OUTPUT_DIR||'/output';
const[vE,dE,rE,nE,uE,cE,mE]=['#VALUE!','#DIV/0!','#REF!','#N/A','#NUM!','#CIRC!','#NAME?'].map(c=>({e:c})),e=v=>v?.e,T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|([A-Z][1-9]\d{0,2}(?::[A-Z][1-9]\d{0,2})?)(?![\w.(])|([A-Za-z]+)|([<>=]{1,2}|[-+*/^&%(),]))/g,at=s=>[s.charCodeAt(0)-64,+s.slice(1)],Y=Date.UTC(1899,11,30),J=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i,Z=x=>isFinite(x)?x:uE,N=v=>typeof v==='number'?v:v===null?0:e(v)?v:typeof v==='boolean'?+v:((m=J.exec(v))?(+m[1]/(m[2]?100:1)):vE),W=v=>typeof v==='string'?v:v===null?'':e(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15),B=v=>typeof v==='boolean'?v:e(v)?v:v===null?false:typeof v==='number'?!!v:(/^true$/i.test(v)?true:/^false$/i.test(v)?false:vE),R=v=>typeof v==='number'?0:typeof v==='string'?1:2,C=(a,b)=>{const z=(x,y)=>x===null?[0,'',false][R(y)]:x;a=z(a,b);b=z(b,a);const x=R(a),y=R(b);return x-y||(x===1?(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0:a<b?-1:a>b?1:0);},H=v=>e(v)?v:Math.trunc(v);
let m;
function P(s){
 s=s.replaceAll('$','');
 const t=[...s.matchAll(T)];
 let i=0;const R=[],o=v=>t[i]?.[5]===v;
 const r=()=>{
  const y=t[i++];
  if(y[1])return['l',+y[1]];
  if(y[2])return['l',y[2].slice(1,-1).replaceAll('""','"')];
  if(y[3]){const[p,q=p]=y[3].split(':').map(at),g={c1:Math.min(p[0],q[0]),r1:Math.min(p[1],q[1]),c2:Math.max(p[0],q[0]),r2:Math.max(p[1],q[1])};R.push(g);return['g',g,p===q];}
  if(y[4]){const w=y[4].toUpperCase();
   if(o('(')){const a=[];for(i++;!o(')');o(',')&&i++)a.push(x(0));i++;return['f',w,a];}
   return['l',{TRUE:true,FALSE:false}[w]??['n',w]];}
  const z=x(0);i++;return z;
 };
 const u=()=>o('-')||o('+')?['u',t[i++][5],u()]:r();
 const p=()=>{let a=u();for(;o('%');i++)a=['p',a];return a};
 const L=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']];
 const x=d=>{if(d>4)return p();let a=x(d+1);while(L[d].includes(t[i]?.[5]))a=['b',t[i++][5],a,x(d+1)];return a};
 const a=x(0);a.r=R;return a;
}
function w(t){
 const M={};
 for(const l of t.split('\n')){if(!l)continue;const[y,s]=l.split('\t'),[c,r]=at(y),x={c,r,y};if(s[0]==='=')x.a=P(s.slice(1));else x.v=s[0]==="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);M[r*32+c]=x;}
 const q=Object.values(M).filter(x=>x.a),dp=new Map();
 for(const y of q){const o=new Set();for(const v of y.a.r)for(const x of q)if(x.c>=v.c1&&x.c<=v.c2&&x.r>=v.r1&&x.r<=v.r2)o.add(x);dp.set(y,o);}
 const Q=new Set();
 for(const y of q){const s=new Set([y]),o=[...dp.get(y)];let c=0;while(o.length){const z=o.pop();if(z===y){c=1;break;}if(s.has(z))continue;s.add(z);o.push(...dp.get(z));}if(c)Q.add(y);}
 const g=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.a)return x.v;if(Q.has(x))return cE;if(x.v!==undefined)return x.v;x.v=ev(x.a)??0;return x.v;},rc=n=>n&&n[0]==='g'?n[1]:null,al=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(g(c,r));return o;},ns=a=>{const o=[];for(const n of a){const q=rc(n);if(q)for(const v of al(q)){if(e(v))return v;typeof v==='number'&&o.push(v);}else{const v=N(ev(n));if(e(v))return v;o.push(v);}}return o;},lk=(v,l,t)=>{let o=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||e(x)||R(x)!==R(v))continue;const y=C(x,v);if(t===0){if(y===0)return k;}else if(t===1?y<=0:y>=0)o=k;else break;}return o;},su=a=>{const x=ns(a);if(e(x))return x;let s=0;for(const v of x)s+=v;return[s,x.length];},ex=(a,j)=>{const x=ns(a);if(e(x))return x;let o=x.length?x[0]:0;for(const v of x)if(j?v>o:v<o)o=v;return o;},gi=a=>H(N(ev(a))),L=(a,l)=>{const t=W(ev(a[0]));if(e(t))return t;const n=a.length===2?gi(a[1]):1;if(e(n))return n;return n<0?vE:t.slice(l?0:-n||t.length,l?n:undefined);},p=(a,k)=>{let n=N(ev(a[0]));if(e(n))return n;n=Math.trunc(n);if(n<61||n>2958465)return uE;const s=new Date(Y+n*864e5).toISOString();return +s.slice([0,5,8][k],[4,7,10][k]);},G={SUM:a=>{const y=su(a);return e(y)?y:Z(y[0]);},AVERAGE:a=>{const y=su(a);return e(y)?y:y[1]?Z(y[0]/y[1]):dE;},MIN:a=>ex(a,0),MAX:a=>ex(a,1),COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of al(q))n+=v===+v;}else{const v=ev(x);n+=v===+v||v===true||v===false||(typeof v==='string'&&!e(N(v)));}}return n;},IF:a=>{const c=B(ev(a[0]));return e(c)?c:c?ev(a[1]):a.length===3?ev(a[2]):false;},VLOOKUP:a=>{const v=ev(a[0]);if(e(v))return v;if(v===null)return nE;const q=rc(a[1]);if(!q)return vE;const o=gi(a[2]);if(e(o))return o;const t=a.length===4?B(ev(a[3])):true;if(e(t))return t;if(o<1||o>q.c2-q.c1+1)return o<1?vE:rE;const k=lk(v,al({...q,c2:q.c1}),t?1:0);return k<0?nE:g(q.c1+o-1,q.r1+k);},INDEX:a=>{const q=rc(a[0]);if(!q)return vE;let o=gi(a[1]);if(e(o))return o;let t=1;if(a.length===3){t=gi(a[2]);if(e(t))return t;}else if(q.r1===q.r2&&q.c2>q.c1){t=o;o=1;}if(o<1||t<1||o>q.r2-q.r1+1||t>q.c2-q.c1+1)return o<1||t<1?vE:rE;return g(q.c1+t-1,q.r1+o-1);},MATCH:a=>{const v=ev(a[0]);if(e(v))return v;if(v===null)return nE;const q=rc(a[1]);if(!q)return vE;let t=1;if(a.length===3){t=gi(a[2]);if(e(t))return t;t=Math.sign(t);}if(q.r1!==q.r2&&q.c1!==q.c2)return nE;const k=lk(v,al(q),t);return k<0?nE:k+1;},CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?al(q):[ev(x)]){const t=W(v);if(e(t))return t;s+=t;}}return s;},LEFT:a=>L(a,1),RIGHT:a=>L(a,0),LEN:a=>{const t=W(ev(a[0]));return e(t)?t:t.length;},DATE:a=>{const y=a.map(gi),z=y.find(e);if(z)return z;const[o,t,s]=y;const k=(Date.UTC(o,t-1,s)-Y)/864e5;if(o<1900||o>9999||!(k>=61&&k<=2958465))return uE;return k;},YEAR:a=>p(a,0),MONTH:a=>p(a,1),DAY:a=>p(a,2)},fm=y=>e(y)?y.e:typeof y==='boolean'?(y?'TRUE':'FALSE'):typeof y==='string'?JSON.stringify(y):''+(y||0);
 function ev(n){
  if(!n)return vE;
  switch(n[0]){
   case 'l':return n[1];
   case 'g':return n[2]?g(n[1].c1,n[1].r1):vE;
   case 'n':return mE;
   case 'u':{const v=ev(n[2]),x=N(v);return n[1]==='+'?v:e(x)?x:-x||0;}
   case 'p':{const x=N(ev(n[1]));return e(x)?x:x/100;}
   case 'f':return(G[n[1]]||(()=>mE))(n[2]);
   case 'b':return bn(n[1],ev(n[2]),ev(n[3]));
  }
 }
 function bn(op,a,b){
  if(op==='&'){const s=W(a),t=W(b);return e(s)?s:e(t)?t:s+t;}
  if('<=>'.includes(op[0])){if(e(a))return a;if(e(b))return b;const o=C(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
  const x=N(a),y=N(b);if(e(x))return x;if(e(y))return y;
  if(op==='^'){if(x===0)return y===0?uE:y<0?dE:0;const o=x**y;return Number.isNaN(o)?uE:Z(o);}
  return op==='/'?y===0?dE:Z(x/y):Z(op==='+'?x+y:op==='-'?x-y:x*y);
 }
 return q.map(x=>x.y+'\t'+fm(g(x.c,x.r))+'\n').join('');
}
for(const id of fs.readdirSync(I)){const o=U+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',w(fs.readFileSync(I+'/'+id+'/workbook.txt')+''));}
