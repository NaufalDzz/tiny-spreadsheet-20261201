import F from'fs'
let{MAKEFUN_INPUT_DIR:X='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,
{min,max}=Math,
Q=(c,e=1)=>{if(c)throw e},U=v=>v?.e?Q(1,v.e):v,T=v=>'nsbu'.indexOf((typeof v)[0]),
P=s=>(s=/^\$?([A-Z])\$?([1-9]\d{0,2})$/.exec(s))&&[+s[2],s[1].charCodeAt()-65],
M=([a,b],[c,d])=>[min(a,c),min(b,d),max(a,c),max(b,d)],
R=([y,x,q,w],t=[],c)=>{for(;y<=q;y++)for(c=x;c<=w;c++)t.push(y*26+c);return t},
E=/^\s*([+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?)(\s*%)?\s*$/i,r=/^(true|false)$/i,
K=[/^[=<>]/,/^&$/,/^[+-]$/,/^[*/]$/,/^\^$/],
H=(a,b,u=T(a),w=T(b),d=[0,'',!1])=>a===b?0:(a??=d[u=w],b??=d[w=u],u-w||(u-1||(a=a.toLowerCase(),b=b.toLowerCase()),(a>b)-(a<b))),
Z=(v,t,m,b=0,i=0,d,c)=>{for(c of t)if(++i,T(c)==T(v)){d=H(c,v);if(m*d>0)break;if(!m&&!d)return i;m&&(b=i)}return b},
C=t=>(Q(!(t>=61&&t<=2958465),2),t),N=x=>(Q(x-x!=0,2),x||0)
for(let d of F.readdirSync(X)){
let a=[],W=[],J=[],S=[],l,f,b,y,x,k,c
for(l of(F.readFileSync(X+'/'+d+'/workbook.txt')+'').split('\n'))if(l)
[f,b]=l.split('\t'),[y,x]=P(f),k=y*26+x,c=b.slice(1),b[0]=='='?(S.push([k,f]),a[k]=c.match(/"(""|[^"])*"|\d*\.?\d+(e[+-]?\d+)?|[<>]=|<>|\$?[a-z][\w$]*|[^\s\w"$]/gi)):W[k]=b[0]=="'"?c:b=='TRUE'?!0:b=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(b)?+b||0:b
for([k]of S)J[k]=a[k].flatMap((t,i,q)=>q[i+1]!='('&&q[i-1]!=':'&&(t=P(t))?R(M(t,q[i+1]==':'?P(q[i+2]):t)).filter(x=>x in a):[])
let D=(u,s,v={})=>J[u].some(x=>x==s||!v[x]&&(v[x]=1,D(x,s,v))),
G=k=>{if(k in W||!(k in a))return W[k];try{return W[k]=V(ev(a[k]))??0}catch(q){return W[k]={e:q}}},
V=x=>x?.map?x[4]?Q(1):U(G(x[0]*26+x[1])):x,
n=(v,q,w)=>(v=V(v),T(v)-1?+v||0:([,q,,,w]=v.match(E)||Q(1),N(w?q/100:+q))),
s=v=>(v=V(v),[''+ +v?.toPrecision?.(15),v,v?'TRUE':'FALSE',''][T(v)]),
B=v=>(v=V(v),T(v)-1?!!v:r.test(v)?!v[4]:Q(1)),Y=c=>R(c).map(G),
ev=q=>{let i=0,e=p=>(i=p,b(0)),j=p=>Math.trunc(n(e(p)))||0,L=(p,z)=>{try{z=e(p)}catch{}return Q(!z?.map),z},
b=(d,x,o,y)=>{if(d>4){for(x=u();q[i]=='%';)i++,x=n(x)/100||0;return x}
for(x=b(d+1);K[d].test(q[i]);)o=q[i++],x=!d?o.includes('<<=>>'[H(V(x),V(b(1)))+2]):d==1?s(x)+s(b(2)):(x=n(x),y=n(b(d+1)),o=='/'&&!y&&Q(1,4),o=='^'&&!x&&y<=0&&Q(1,y?4:2),N({'+':x+y,'-':x-y,'*':x*y,'/':x/y,'^':x**y}[o]))
return x},
u=o=>K[2].test(q[i])?(o=q[i++],o=='+'?V(u()):-n(u())||0):g(),
g=(t=q[i++],z,f,w,c,l,m,p,A,D,I,h,y,k)=>{if(t=='(')return z=b(0),i++,z
if(q[i]!='(')return(z=P(t))?(f=q[i]==':',z=M(z,f?(i++,P(q[i++])):z),f?[...z,1]:z):t[0]=='"'?t.slice(1,-1).replace(/""/g,'"'):t>=0?+t||0:r.test(t)?!t[4]:Q(1,6)
for(l=q[++i]==')'?[]:[i],f=1;f;i++)(c=q[i])=='('?f++:c==')'?f--:f==1&&c==','&&l.push(i+1)
p=i;[A,D,I,h]=l;m='SUM AVERAGE MIN MAX COUNT CONCAT LEN LEFT RIGHT YEAR MONTH DAY IF DATE INDEX MATCH VLOOKUP'.split(' ').indexOf(t.toUpperCase())
Q(m<0,6);m>5&&Q((f=l.length)<'11111123223'[m-6]||f>'12211133334'[m-6])
if(m<4){y=k=0,w=1/0,f=-w;for(z of l)for(c of(c=e(z))?.map?Y(c):[n(c)])if(!T(U(c)))y+=c,k++,w=min(w,c),f=max(f,c);z=m<2?N(m?(Q(!k,4),y/k):y):k?(m<3?w:f)||0:0}
else if(m==4){z=0;for(f of l)try{for(c of(c=e(f))?.map?Y(c):c==null?[]:[T(c)-1||E.test(c)?0:''])z+=!T(c)}catch{}}
else if(m==5){z='';for(f of l)for(c of(c=e(f))?.map?Y(c):[c])z+=s(U(c))}
else z=m<9?(t=s(e(A)),m<7?t.length:(c=D?j(D):1,Q(c<0),m<8?t.slice(0,c):c?t.slice(-c):'')):m<12?+new Date((C(Math.floor(n(e(A))))-25569)*864e5).toJSON().split(/\D/)[m-9]:m==12?V(B(e(A))?e(D):I?e(I):!1):m==13?(y=j(A),c=j(D),t=j(I),Q(y<1900||y>9999,2),C(Date.UTC(y,c-1,t)/864e5+25569)):(m==14?([y,k,z,c]=L(A),w=j(D),[w,f]=I?[w,j(I)]:z==y&&c>k?[1,w]:[w,1],Q(w<1||f<1),Q(w>z-y+1||f>c-k+1,5)):(t=V(e(A)),Q(t==null,3),[y,k,z,c]=L(D),f=I?j(I):1,m>15?(w=h?B(e(h)):!0,Q(f<1),Q(f>c-k+1,5)):Q(z>y&&c>k,3),w=Z(t,Y([y,k,z,m>15?k:c]),m>15?+w:(f>0)-(f<0)),Q(!w,3)),m==15?w:U(G((y+w-1)*26+k+f-1)))
return i=p,z}
return b(0)}
for([k]of S)D(k,k)&&(W[k]={e:7})
F.mkdirSync(k=O+'/'+d,{recursive:!0});F.writeFileSync(k+'/values.txt',S.map(([k,f],v)=>(v=G(k),`${f}\t${v?.e?'#'+'VALUE! NUM! N/A DIV/0! REF! NAME? CIRC!'.split(' ')[v.e-1]:T(v)>1?s(v):JSON.stringify(v)}\n`)).join(''))
}
