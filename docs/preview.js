var cs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ls={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Zf=0,yu=1,Jf=2;var vu=1,ic=2,Si=3,ln=0,en=1,Ot=2,qi=0,Cs=1,Mu=2,Su=3,wu=4,$f=5,ss=100,Qf=101,ed=102,td=103,nd=104,id=200,sd=201,rd=202,od=203,Ba=204,ka=205,ad=206,cd=207,ld=208,ud=209,hd=210,fd=211,dd=212,pd=213,md=214,sc=0,rc=1,oc=2,Rs=3,ac=4,cc=5,lc=6,uc=7,Tu=0,gd=1,bd=2,ji=0,xd=1,_d=2,yd=3,vd=4,Md=5,hc=6,Sd=7,hu="attached",wd="detached",Au=300,Vs=301,Gs=302,fc=303,dc=304,ko=306,ai=1e3,mi=1001,br=1002,un=1003,pc=1004;var Ws=1005;var Tt=1006,Ir=1007;var Tn=1008;var ui=1009,Eu=1010,Cu=1011,Dr=1012,mc=1013,us=1014,jn=1015,Yn=1016,gc=1017,bc=1018,Lr=1020,Ru=35902,Pu=35899,Iu=1021,Du=1022,Hn=1023,xr=1026,Nr=1027,hi=1028,xc=1029,Fr=1030,_c=1031;var yc=1033,zo=33776,Ho=33777,Vo=33778,Go=33779,vc=35840,Mc=35841,Sc=35842,wc=35843,Tc=36196,Ac=37492,Ec=37496,Cc=37808,Rc=37809,Pc=37810,Ic=37811,Dc=37812,Lc=37813,Nc=37814,Fc=37815,Uc=37816,Oc=37817,Bc=37818,kc=37819,zc=37820,Hc=37821,Vc=36492,Gc=36494,Wc=36495,Xc=36283,qc=36284,jc=36285,Yc=36286,Td=2200,Ad=2201,Ed=2202,Ps=2300,Is=2301,Oa=2302,As=2400,Es=2401,bo=2402,Kc=2500,Cd=2501,Lu=0,Wo=1,Ur=2,Rd=3200,Pd=3201;var Nu=0,Id=1,fi="",zt="srgb",hn="srgb-linear",xo="linear",St="srgb";var Ts=7680;var fu=519,Dd=512,Ld=513,Nd=514,Fu=515,Fd=516,Ud=517,Od=518,Bd=519,za=35044;var Uu="300 es",ri=2e3,_o=2001;var ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hf=1234567,mo=Math.PI/180,Ds=180/Math.PI;function oi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[s&255]+gn[s>>8&255]+gn[s>>16&255]+gn[s>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function ot(s,e,t){return Math.max(e,Math.min(t,s))}function Ou(s,e){return(s%e+e)%e}function jm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Ym(s,e,t){return s!==e?(t-s)/(e-s):0}function go(s,e,t){return(1-t)*s+t*e}function Km(s,e,t,n){return go(s,e,1-Math.exp(-t*n))}function Zm(s,e=1){return e-Math.abs(Ou(s,e*2)-e)}function Jm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function $m(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Qm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function eg(s,e){return s+Math.random()*(e-s)}function tg(s){return s*(.5-Math.random())}function ng(s){s!==void 0&&(hf=s);let e=hf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ig(s){return s*mo}function sg(s){return s*Ds}function rg(s){return(s&s-1)===0&&s!==0}function og(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ag(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function cg(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*h,c*f,a*l);break;case"YZY":s.set(c*f,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*f,a*u,a*l);break;case"XZX":s.set(a*u,c*g,c*d,a*l);break;case"YXY":s.set(c*d,a*u,c*g,a*l);break;case"ZYZ":s.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function si(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Mt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Pt={DEG2RAD:mo,RAD2DEG:Ds,generateUUID:oi,clamp:ot,euclideanModulo:Ou,mapLinear:jm,inverseLerp:Ym,lerp:go,damp:Km,pingpong:Zm,smoothstep:Jm,smootherstep:$m,randInt:Qm,randFloat:eg,randFloatSpread:tg,seededRandom:ng,degToRad:ig,radToDeg:sg,isPowerOfTwo:rg,ceilPowerOfTwo:og,floorPowerOfTwo:ag,setQuaternionFromProperEuler:cg,normalize:Mt,denormalize:si},qe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],b=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=b;return}if(h!==b||c!==f||l!==d||u!==g){let m=1-a,p=c*f+l*d+u*g+h*b,v=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let M=Math.sqrt(x),S=Math.atan2(M,p*v);m=Math.sin(m*S)/M,a=Math.sin(a*S)/M}let _=a*v;if(c=c*m+f*_,l=l*m+d*_,u=u*m+g*_,h=h*m+b*_,m===1-a){let M=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=M,l*=M,u*=M,h*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-a*d,e[t+2]=l*g+u*d+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),f=c(n/2),d=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ff.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ff.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=i+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ol.copy(this).projectOnVector(e),this.sub(Ol)}reflect(e){return this.sub(Ol.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ol=new D,ff=new Wt,at=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],b=i[0],m=i[3],p=i[6],v=i[1],x=i[4],_=i[7],M=i[2],S=i[5],y=i[8];return r[0]=o*b+a*v+c*M,r[3]=o*m+a*x+c*S,r[6]=o*p+a*_+c*y,r[1]=l*b+u*v+h*M,r[4]=l*m+u*x+h*S,r[7]=l*p+u*_+h*y,r[2]=f*b+d*v+g*M,r[5]=f*m+d*x+g*S,r[8]=f*p+d*_+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=t*h+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=h*b,e[1]=(i*l-u*n)*b,e[2]=(a*n-i*o)*b,e[3]=f*b,e[4]=(u*t-i*c)*b,e[5]=(i*r-a*t)*b,e[6]=d*b,e[7]=(n*c-l*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Bl.makeScale(e,t)),this}rotate(e){return this.premultiply(Bl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bl=new at;function Bu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function _r(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function kd(){let s=_r("canvas");return s.style.display="block",s}var df={};function yr(s){s in df||(df[s]=!0,console.warn(s))}function zd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var pf=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mf=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lg(){let s={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(i.r=Ui(i.r),i.g=Ui(i.g),i.b=Ui(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(i.r=gr(i.r),i.g=gr(i.g),i.b=gr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===fi?xo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return yr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return yr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[hn]:{primaries:e,whitePoint:n,transfer:xo,toXYZ:pf,fromXYZ:mf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:pf,fromXYZ:mf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),s}var mt=lg();function Ui(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function gr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var er,Ha=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{er===void 0&&(er=_r("canvas")),er.width=e.width,er.height=e.height;let i=er.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_r("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ug=0,vr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(kl(i[o].image)):r.push(kl(i[o]))}else r=kl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function kl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ha.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hg=0,zl=new D,Qt=class s extends ci{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=mi,i=mi,r=Tt,o=Tn,a=Hn,c=ui,l=s.DEFAULT_ANISOTROPY,u=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=oi(),this.name="",this.source=new vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zl).x}get height(){return this.source.getSize(zl).y}get depth(){return this.source.getSize(zl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Au)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ai:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case br:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ai:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case br:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Au;Qt.DEFAULT_ANISOTROPY=1;var gt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],b=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,_=(d+1)/2,M=(p+1)/2,S=(u+f)/4,y=(h+b)/4,I=(g+m)/4;return x>_&&x>M?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=S/n,r=y/n):_>M?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=S/i,r=I/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=y/r,i=I/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-b)*(h-b)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-b)/v,this.z=(f-u)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Va=class extends ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Qt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new vr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Va{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yo=class extends Qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=un,this.minFilter=un,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oi=class extends Qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=un,this.minFilter=un,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xt=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oo),da.subVectors(this.max,oo),tr.subVectors(e.a,oo),nr.subVectors(e.b,oo),ir.subVectors(e.c,oo),$i.subVectors(nr,tr),Qi.subVectors(ir,nr),vs.subVectors(tr,ir);let t=[0,-$i.z,$i.y,0,-Qi.z,Qi.y,0,-vs.z,vs.y,$i.z,0,-$i.x,Qi.z,0,-Qi.x,vs.z,0,-vs.x,-$i.y,$i.x,0,-Qi.y,Qi.x,0,-vs.y,vs.x,0];return!Hl(t,tr,nr,ir,da)||(t=[1,0,0,0,1,0,0,0,1],!Hl(t,tr,nr,ir,da))?!1:(pa.crossVectors($i,Qi),t=[pa.x,pa.y,pa.z],Hl(t,tr,nr,ir,da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pi=[new D,new D,new D,new D,new D,new D,new D,new D],ti=new D,fa=new xt,tr=new D,nr=new D,ir=new D,$i=new D,Qi=new D,vs=new D,oo=new D,da=new D,pa=new D,Ms=new D;function Hl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ms.fromArray(s,r);let a=i.x*Math.abs(Ms.x)+i.y*Math.abs(Ms.y)+i.z*Math.abs(Ms.z),c=e.dot(Ms),l=t.dot(Ms),u=n.dot(Ms);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var fg=new xt,ao=new D,Vl=new D,yn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):fg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ao,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(Vl)),this.expandByPoint(ao.copy(e.center).sub(Vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ii=new D,Gl=new D,ma=new D,es=new D,Wl=new D,ga=new D,Xl=new D,qn=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Gl.copy(e).add(t).multiplyScalar(.5),ma.copy(t).sub(e).normalize(),es.copy(this.origin).sub(Gl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ma),a=es.dot(this.direction),c=-es.dot(ma),l=es.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let b=1/u;h*=b,f*=b,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Gl).addScaledVector(ma,f),d}intersectSphere(e,t){Ii.subVectors(e.center,this.origin);let n=Ii.dot(this.direction),i=Ii.dot(Ii)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,i,r){Wl.subVectors(t,e),ga.subVectors(n,e),Xl.crossVectors(Wl,ga);let o=this.direction.dot(Xl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;es.subVectors(this.origin,e);let c=a*this.direction.dot(ga.crossVectors(es,ga));if(c<0)return null;let l=a*this.direction.dot(Wl.cross(es));if(l<0||c+l>o)return null;let u=-a*es.dot(Xl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class s{constructor(e,t,n,i,r,o,a,c,l,u,h,f,d,g,b,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,h,f,d,g,b,m)}set(e,t,n,i,r,o,a,c,l,u,h,f,d,g,b,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/sr.setFromMatrixColumn(e,0).length(),r=1/sr.setFromMatrixColumn(e,1).length(),o=1/sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,b=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-b*l,t[9]=-a*c,t[2]=b-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,g=l*u,b=l*h;t[0]=f+b*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=b+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,g=l*u,b=l*h;t[0]=f-b*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=b-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,b=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+b,t[1]=c*h,t[5]=b*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,b=a*l;t[0]=c*u,t[4]=b-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-b*h}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,b=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+b,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=b*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dg,e,pg)}lookAt(e,t,n){let i=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),ts.crossVectors(n,Bn),ts.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),ts.crossVectors(n,Bn)),ts.normalize(),ba.crossVectors(Bn,ts),i[0]=ts.x,i[4]=ba.x,i[8]=Bn.x,i[1]=ts.y,i[5]=ba.y,i[9]=Bn.y,i[2]=ts.z,i[6]=ba.z,i[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],b=n[6],m=n[10],p=n[14],v=n[3],x=n[7],_=n[11],M=n[15],S=i[0],y=i[4],I=i[8],T=i[12],w=i[1],P=i[5],N=i[9],L=i[13],U=i[2],k=i[6],V=i[10],F=i[14],O=i[3],G=i[7],ee=i[11],oe=i[15];return r[0]=o*S+a*w+c*U+l*O,r[4]=o*y+a*P+c*k+l*G,r[8]=o*I+a*N+c*V+l*ee,r[12]=o*T+a*L+c*F+l*oe,r[1]=u*S+h*w+f*U+d*O,r[5]=u*y+h*P+f*k+d*G,r[9]=u*I+h*N+f*V+d*ee,r[13]=u*T+h*L+f*F+d*oe,r[2]=g*S+b*w+m*U+p*O,r[6]=g*y+b*P+m*k+p*G,r[10]=g*I+b*N+m*V+p*ee,r[14]=g*T+b*L+m*F+p*oe,r[3]=v*S+x*w+_*U+M*O,r[7]=v*y+x*P+_*k+M*G,r[11]=v*I+x*N+_*V+M*ee,r[15]=v*T+x*L+_*F+M*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],b=e[7],m=e[11],p=e[15];return g*(+r*c*h-i*l*h-r*a*f+n*l*f+i*a*d-n*c*d)+b*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*u-r*c*u)+m*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-i*a*u-t*c*h+t*a*f+i*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],b=e[13],m=e[14],p=e[15],v=h*m*l-b*f*l+b*c*d-a*m*d-h*c*p+a*f*p,x=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,_=u*b*l-g*h*l+g*a*d-o*b*d-u*a*p+o*h*p,M=g*h*c-u*b*c-g*a*f+o*b*f+u*a*m-o*h*m,S=t*v+n*x+i*_+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/S;return e[0]=v*y,e[1]=(b*f*r-h*m*r-b*i*d+n*m*d+h*i*p-n*f*p)*y,e[2]=(a*m*r-b*c*r+b*i*l-n*m*l-a*i*p+n*c*p)*y,e[3]=(h*c*r-a*f*r-h*i*l+n*f*l+a*i*d-n*c*d)*y,e[4]=x*y,e[5]=(u*m*r-g*f*r+g*i*d-t*m*d-u*i*p+t*f*p)*y,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*p-t*c*p)*y,e[7]=(o*f*r-u*c*r+u*i*l-t*f*l-o*i*d+t*c*d)*y,e[8]=_*y,e[9]=(g*h*r-u*b*r-g*n*d+t*b*d+u*n*p-t*h*p)*y,e[10]=(o*b*r-g*a*r+g*n*l-t*b*l-o*n*p+t*a*p)*y,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*y,e[12]=M*y,e[13]=(u*b*i-g*h*i+g*n*f-t*b*f-u*n*m+t*h*m)*y,e[14]=(g*a*i-o*b*i-g*n*c+t*b*c+o*n*m-t*a*m)*y,e[15]=(o*h*i-u*a*i+u*n*c-t*h*c-o*n*f+t*a*f)*y,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,b=o*u,m=o*h,p=a*h,v=c*l,x=c*u,_=c*h,M=n.x,S=n.y,y=n.z;return i[0]=(1-(b+p))*M,i[1]=(d+_)*M,i[2]=(g-x)*M,i[3]=0,i[4]=(d-_)*S,i[5]=(1-(f+p))*S,i[6]=(m+v)*S,i[7]=0,i[8]=(g+x)*y,i[9]=(m-v)*y,i[10]=(1-(f+b))*y,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=sr.set(i[0],i[1],i[2]).length(),o=sr.set(i[4],i[5],i[6]).length(),a=sr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],ni.copy(this);let l=1/r,u=1/o,h=1/a;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=u,ni.elements[5]*=u,ni.elements[6]*=u,ni.elements[8]*=h,ni.elements[9]*=h,ni.elements[10]*=h,t.setFromRotationMatrix(ni),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=ri,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),g,b;if(c)g=r/(o-r),b=o*r/(o-r);else if(a===ri)g=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===_o)g=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ri,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),g,b;if(c)g=1/(o-r),b=o/(o-r);else if(a===ri)g=-2/(o-r),b=-(o+r)/(o-r);else if(a===_o)g=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sr=new D,ni=new Je,dg=new D(0,0,0),pg=new D(1,1,1),ts=new D,ba=new D,Bn=new D,gf=new Je,bf=new Wt,li=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bf.setFromEuler(this),this.setFromQuaternion(bf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mg=0,xf=new D,rr=new Wt,Di=new Je,xa=new D,co=new D,gg=new D,bg=new Wt,_f=new D(1,0,0),yf=new D(0,1,0),vf=new D(0,0,1),Mf={type:"added"},xg={type:"removed"},or={type:"childadded",child:null},ql={type:"childremoved",child:null},yt=class s extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new D,t=new li,n=new Wt,i=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Je},normalMatrix:{value:new at}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(_f,e)}rotateY(e){return this.rotateOnAxis(yf,e)}rotateZ(e){return this.rotateOnAxis(vf,e)}translateOnAxis(e,t){return xf.copy(e).applyQuaternion(this.quaternion),this.position.add(xf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_f,e)}translateY(e){return this.translateOnAxis(yf,e)}translateZ(e){return this.translateOnAxis(vf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xa.copy(e):xa.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(co,xa,this.up):Di.lookAt(xa,co,this.up),this.quaternion.setFromRotationMatrix(Di),i&&(Di.extractRotation(i.matrixWorld),rr.setFromRotationMatrix(Di),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mf),or.child=e,this.dispatchEvent(or),or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xg),ql.child=e,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mf),or.child=e,this.dispatchEvent(or),or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,e,gg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,bg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};yt.DEFAULT_UP=new D(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new D,Li=new D,jl=new D,Ni=new D,ar=new D,cr=new D,Sf=new D,Yl=new D,Kl=new D,Zl=new D,Jl=new gt,$l=new gt,Ql=new gt,xn=class s{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ii.subVectors(e,t),i.cross(ii);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ii.subVectors(i,t),Li.subVectors(n,t),jl.subVectors(e,t);let o=ii.dot(ii),a=ii.dot(Li),c=ii.dot(jl),l=Li.dot(Li),u=Li.dot(jl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(o,Ni.y),c.addScaledVector(a,Ni.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Jl.setScalar(0),$l.setScalar(0),Ql.setScalar(0),Jl.fromBufferAttribute(e,t),$l.fromBufferAttribute(e,n),Ql.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Jl,r.x),o.addScaledVector($l,r.y),o.addScaledVector(Ql,r.z),o}static isFrontFacing(e,t,n,i){return ii.subVectors(n,t),Li.subVectors(e,t),ii.cross(Li).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ii.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;ar.subVectors(i,n),cr.subVectors(r,n),Yl.subVectors(e,n);let c=ar.dot(Yl),l=cr.dot(Yl);if(c<=0&&l<=0)return t.copy(n);Kl.subVectors(e,i);let u=ar.dot(Kl),h=cr.dot(Kl);if(u>=0&&h<=u)return t.copy(i);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(ar,o);Zl.subVectors(e,r);let d=ar.dot(Zl),g=cr.dot(Zl);if(g>=0&&d<=g)return t.copy(r);let b=d*l-c*g;if(b<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(cr,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Sf.subVectors(r,i),a=(h-u)/(h-u+(d-g)),t.copy(i).addScaledVector(Sf,a);let p=1/(m+b+f);return o=b*p,a=f*p,t.copy(n).addScaledVector(ar,o).addScaledVector(cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},_a={h:0,s:0,l:0};function eu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=mt.workingColorSpace){if(e=Ou(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=eu(o,r,e+1/3),this.g=eu(o,r,e),this.b=eu(o,r,e-1/3)}return mt.colorSpaceToWorking(this,i),this}setStyle(e,t=zt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let n=Hd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return mt.workingToColorSpace(bn.copy(this),e),Math.round(ot(bn.r*255,0,255))*65536+Math.round(ot(bn.g*255,0,255))*256+Math.round(ot(bn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(bn.copy(this),t);let n=bn.r,i=bn.g,r=bn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=zt){mt.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,i=bn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ns),this.setHSL(ns.h+e,ns.s+t,ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ns),e.getHSL(_a);let n=go(ns.h,_a.h,t),i=go(ns.s,_a.s,t),r=go(ns.l,_a.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Ze;Ze.NAMES=Hd;var _g=0,Cn=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=Cs,this.side=ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ba,this.blendDst=ka,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(n.blending=this.blending),this.side!==ln&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ba&&(n.blendSrc=this.blendSrc),this.blendDst!==ka&&(n.blendDst=this.blendDst),this.blendEquation!==ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},fn=class extends Cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Zt=new D,ya=new qe,yg=0,wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=za,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXY(t,ya.x,ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=si(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=si(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=si(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==za&&(e.usage=this.usage),e}};var vo=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Mo=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wn=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},vg=0,Xn=new Je,tu=new yt,lr=new D,kn=new xt,lo=new xt,rn=new D,Xt=class s extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bu(e)?Mo:vo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return tu.lookAt(e),tu.updateMatrix(),this.applyMatrix4(tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new wn(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];lo.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(kn.min,lo.min),kn.expandByPoint(rn),rn.addVectors(kn.max,lo.max),kn.expandByPoint(rn)):(kn.expandByPoint(lo.min),kn.expandByPoint(lo.max))}kn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)rn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(rn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)rn.fromBufferAttribute(a,l),c&&(lr.fromBufferAttribute(e,l),rn.add(lr)),i=Math.max(i,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new D,c[I]=new D;let l=new D,u=new D,h=new D,f=new qe,d=new qe,g=new qe,b=new D,m=new D;function p(I,T,w){l.fromBufferAttribute(n,I),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,w),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,w),u.sub(l),h.sub(l),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(b.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(P),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(P),a[I].add(b),a[T].add(b),a[w].add(b),c[I].add(m),c[T].add(m),c[w].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let I=0,T=v.length;I<T;++I){let w=v[I],P=w.start,N=w.count;for(let L=P,U=P+N;L<U;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let x=new D,_=new D,M=new D,S=new D;function y(I){M.fromBufferAttribute(i,I),S.copy(M);let T=a[I];x.copy(T),x.sub(M.multiplyScalar(M.dot(T))).normalize(),_.crossVectors(S,T);let P=_.dot(c[I])<0?-1:1;o.setXYZW(I,x.x,x.y,x.z,P)}for(let I=0,T=v.length;I<T;++I){let w=v[I],P=w.start,N=w.count;for(let L=P,U=P+N;L<U;L+=3)y(e.getX(L+0)),y(e.getX(L+1)),y(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new D,r=new D,o=new D,a=new D,c=new D,l=new D,u=new D,h=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),b=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let b=0,m=c.length;b<m;b++){a.isInterleavedBufferAttribute?d=c[b]*a.data.stride+a.offset:d=c[b]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new wt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wf=new Je,Ss=new qn,va=new yn,Tf=new D,Ma=new D,Sa=new D,wa=new D,nu=new D,Ta=new D,Af=new D,Aa=new D,Nt=class extends yt{constructor(e=new Xt,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Ta.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(nu.fromBufferAttribute(h,e),o?Ta.addScaledVector(nu,u):Ta.addScaledVector(nu.sub(t),u))}t.add(Ta)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(r),Ss.copy(e.ray).recast(e.near),!(va.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(va,Tf)===null||Ss.origin.distanceToSquared(Tf)>(e.far-e.near)**2))&&(wf.copy(r).invert(),Ss.copy(e.ray).applyMatrix4(wf),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,b=f.length;g<b;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,M=x;_<M;_+=3){let S=a.getX(_),y=a.getX(_+1),I=a.getX(_+2);i=Ea(this,p,e,n,l,u,h,S,y,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),b=Math.min(a.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let v=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);i=Ea(this,o,e,n,l,u,h,v,x,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,b=f.length;g<b;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,M=x;_<M;_+=3){let S=_,y=_+1,I=_+2;i=Ea(this,p,e,n,l,u,h,S,y,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),b=Math.min(c.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let v=m,x=m+1,_=m+2;i=Ea(this,o,e,n,l,u,h,v,x,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Mg(s,e,t,n,i,r,o,a){let c;if(e.side===en?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===ln,a),c===null)return null;Aa.copy(a),Aa.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Aa);return l<t.near||l>t.far?null:{distance:l,point:Aa.clone(),object:s}}function Ea(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Ma),s.getVertexPosition(c,Sa),s.getVertexPosition(l,wa);let u=Mg(s,e,t,n,Ma,Sa,wa,Af);if(u){let h=new D;xn.getBarycoord(Af,Ma,Sa,wa,h),i&&(u.uv=xn.getInterpolatedAttribute(i,a,c,l,h,new qe)),r&&(u.uv1=xn.getInterpolatedAttribute(r,a,c,l,h,new qe)),o&&(u.normal=xn.getInterpolatedAttribute(o,a,c,l,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};xn.getNormal(Ma,Sa,wa,f.normal),u.face=f,u.barycoord=h}return u}var bi=class s extends Xt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new wn(l,3)),this.setAttribute("normal",new wn(u,3)),this.setAttribute("uv",new wn(h,2));function g(b,m,p,v,x,_,M,S,y,I,T){let w=_/y,P=M/I,N=_/2,L=M/2,U=S/2,k=y+1,V=I+1,F=0,O=0,G=new D;for(let ee=0;ee<V;ee++){let oe=ee*P-L;for(let re=0;re<k;re++){let Ae=re*w-N;G[b]=Ae*v,G[m]=oe*x,G[p]=U,l.push(G.x,G.y,G.z),G[b]=0,G[m]=0,G[p]=S>0?1:-1,u.push(G.x,G.y,G.z),h.push(re/y),h.push(1-ee/I),F+=1}}for(let ee=0;ee<I;ee++)for(let oe=0;oe<y;oe++){let re=f+oe+k*ee,Ae=f+oe+k*(ee+1),ke=f+(oe+1)+k*(ee+1),be=f+(oe+1)+k*ee;c.push(re,Ae,be),c.push(Ae,ke,be),O+=6}a.addGroup(d,O,T),d+=O,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Xs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function vn(s){let e={};for(let t=0;t<s.length;t++){let n=Xs(s[t]);for(let i in n)e[i]=n[i]}return e}function Sg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function ku(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Zc={clone:Xs,merge:vn},wg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends Cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wg,this.fragmentShader=Tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=Sg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},So=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},is=new D,Ef=new qe,Cf=new qe,Rt=class extends So{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,Ef,Cf),t.subVectors(Cf,Ef)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ur=-90,hr=1,Ga=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Rt(ur,hr,e,t);i.layers=this.layers,this.add(i);let r=new Rt(ur,hr,e,t);r.layers=this.layers,this.add(r);let o=new Rt(ur,hr,e,t);o.layers=this.layers,this.add(o);let a=new Rt(ur,hr,e,t);a.layers=this.layers,this.add(a);let c=new Rt(ur,hr,e,t);c.layers=this.layers,this.add(c);let l=new Rt(ur,hr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===_o)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},wo=class extends Qt{constructor(e=[],t=Vs,n,i,r,o,a,c,l,u){super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wa=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new wo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new bi(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:qi});r.uniforms.tEquirect.value=t;let o=new Nt(i,r),a=t.minFilter;return t.minFilter===Tn&&(t.minFilter=Tt),new Ga(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Ut=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ag={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),p=this._getHandJoint(l,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ag)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ls=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ze(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var rs=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},wr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=za,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Sn=new D,Tr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=si(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Rf=new D,Pf=new gt,If=new gt,Eg=new D,Df=new Je,Ca=new D,iu=new yn,Lf=new Je,su=new qn,To=class extends Nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=hu,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ca),this.boundingBox.expandByPoint(Ca)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ca),this.boundingSphere.expandByPoint(Ca)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),iu.copy(this.boundingSphere),iu.applyMatrix4(i),e.ray.intersectsSphere(iu)!==!1&&(Lf.copy(i).invert(),su.copy(e.ray).applyMatrix4(Lf),!(this.boundingBox!==null&&su.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,su)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===hu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===wd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Pf.fromBufferAttribute(i.attributes.skinIndex,e),If.fromBufferAttribute(i.attributes.skinWeight,e),Rf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=If.getComponent(r);if(o!==0){let a=Pf.getComponent(r);Df.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Eg.copy(Rf).applyMatrix4(Df),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ar=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},xi=class extends Qt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=un,u=un,h,f){super(null,o,a,c,l,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nf=new Je,Cg=new Je,Ao=class s{constructor(e=[],t=[]){this.uuid=oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Cg;Nf.multiplyMatrices(a,t[r]),Nf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new xi(t,e,e,Hn,jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ar),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},os=class extends wt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fr=new Je,Ff=new Je,Ra=[],Uf=new xt,Rg=new Je,uo=new Nt,ho=new yn,Rn=class extends Nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Rg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fr),Uf.copy(e.boundingBox).applyMatrix4(fr),this.boundingBox.union(Uf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fr),ho.copy(e.boundingSphere).applyMatrix4(fr),this.boundingSphere.union(ho)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(n),e.ray.intersectsSphere(ho)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,fr),Ff.multiplyMatrices(n,fr),uo.matrixWorld=Ff,uo.raycast(e,Ra);for(let o=0,a=Ra.length;o<a;o++){let c=Ra[o];c.instanceId=r,c.object=this,t.push(c)}Ra.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new xi(new Float32Array(i*this.count),i,this.count,hi,jn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ru=new D,Pg=new D,Ig=new at,Ft=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ru.subVectors(n,t).cross(Pg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ru),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ig.getNormalMatrix(e),i=this.coplanarPoint(ru).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ws=new yn,Dg=new qe(.5,.5),Pa=new D,Er=class{constructor(e=new Ft,t=new Ft,n=new Ft,i=new Ft,r=new Ft,o=new Ft){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],b=r[9],m=r[10],p=r[11],v=r[12],x=r[13],_=r[14],M=r[15];if(i[0].setComponents(l-o,d-u,p-g,M-v).normalize(),i[1].setComponents(l+o,d+u,p+g,M+v).normalize(),i[2].setComponents(l+a,d+h,p+b,M+x).normalize(),i[3].setComponents(l-a,d-h,p-b,M-x).normalize(),n)i[4].setComponents(c,f,m,_).normalize(),i[5].setComponents(l-c,d-f,p-m,M-_).normalize();else if(i[4].setComponents(l-c,d-f,p-m,M-_).normalize(),t===ri)i[5].setComponents(l+c,d+f,p+m,M+_).normalize();else if(t===_o)i[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){ws.center.set(0,0,0);let t=Dg.distanceTo(e.center);return ws.radius=.7071067811865476+t,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Pa.x=i.normal.x>0?e.max.x:e.min.x,Pa.y=i.normal.y>0?e.max.y:e.min.y,Pa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cr=class extends Cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xa=new D,qa=new D,Of=new Je,fo=new qn,Ia=new yn,ou=new D,Bf=new D,Ns=class extends yt{constructor(e=new Xt,t=new Cr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Xa.fromBufferAttribute(t,i-1),qa.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Xa.distanceTo(qa);e.setAttribute("lineDistance",new wn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(i),Ia.radius+=r,e.ray.intersectsSphere(Ia)===!1)return;Of.copy(i).invert(),fo.copy(e.ray).applyMatrix4(Of);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let b=d,m=g-1;b<m;b+=l){let p=u.getX(b),v=u.getX(b+1),x=Da(this,e,fo,c,p,v,b);x&&t.push(x)}if(this.isLineLoop){let b=u.getX(g-1),m=u.getX(d),p=Da(this,e,fo,c,b,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let b=d,m=g-1;b<m;b+=l){let p=Da(this,e,fo,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){let b=Da(this,e,fo,c,g-1,d,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Da(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Xa.fromBufferAttribute(a,i),qa.fromBufferAttribute(a,r),t.distanceSqToSegment(Xa,qa,ou,Bf)>n)return;ou.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(ou);if(!(l<e.near||l>e.far))return{distance:l,point:Bf.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var kf=new D,zf=new D,Eo=class extends Ns{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)kf.fromBufferAttribute(t,i),zf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+kf.distanceTo(zf);e.setAttribute("lineDistance",new wn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Co=class extends Ns{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},as=class extends Cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hf=new Je,du=new qn,La=new yn,Na=new D,Fs=class extends yt{constructor(e=new Xt,t=new as){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(i),La.radius+=r,e.ray.intersectsSphere(La)===!1)return;Hf.copy(i).invert(),du.copy(e.ray).applyMatrix4(Hf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,b=d;g<b;g++){let m=l.getX(g);Na.fromBufferAttribute(h,m),Vf(Na,m,c,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,b=d;g<b;g++)Na.fromBufferAttribute(h,g),Vf(Na,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Vf(s,e,t,n,i,r,o){let a=du.distanceSqToPoint(s);if(a<t){let c=new D;du.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Us=class extends Qt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ro=class extends Qt{constructor(e,t,n=us,i,r,o,a=un,c=un,l,u=xr,h=1){if(u!==xr&&u!==Nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Po=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Bi=class s extends Xt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=e/a,f=t/c,d=[],g=[],b=[],m=[];for(let p=0;p<u;p++){let v=p*f-o;for(let x=0;x<l;x++){let _=x*h-r;g.push(_,-v,0),b.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let x=v+l*p,_=v+l*(p+1),M=v+1+l*(p+1),S=v+1+l*p;d.push(x,_,S),d.push(_,M,S)}this.setIndex(d),this.setAttribute("position",new wn(g,3)),this.setAttribute("normal",new wn(b,3)),this.setAttribute("uv",new wn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var ki=class extends Cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nu,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pn=class extends ki{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ja=class extends Cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ya=class extends Cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fa(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Lg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ng(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Gf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Vd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var zi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ka=class extends zi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:As,endingEnd:As}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Es:r=e,a=2*t-n;break;case bo:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Es:o=e,c=2*n-t;break;case bo:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),b=g*g,m=b*g,p=-f*m+2*f*b-f*g,v=(1+f)*m+(-1.5-2*f)*b+(-.5+f)*g+1,x=(-1-d)*m+(1.5+d)*b+.5*g,_=d*m-d*b;for(let M=0;M!==a;++M)r[M]=p*o[u+M]+v*o[l+M]+x*o[c+M]+_*o[h+M];return r}},Io=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Za=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},In=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fa(t,this.TimeBufferType),this.values=Fa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fa(e.times,Array),values:Fa(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ka(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ps:t=this.InterpolantFactoryMethodDiscrete;break;case Is:t=this.InterpolantFactoryMethodLinear;break;case Oa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return Is;case this.InterpolantFactoryMethodSmooth:return Oa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Lg(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Oa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let b=t[h+g];if(b!==t[f+g]||b!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Is;var Hi=class extends In{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Ps;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends In{constructor(e,t,n,i){super(e,t,n,i)}};Do.prototype.ValueTypeName="color";var _i=class extends In{constructor(e,t,n,i){super(e,t,n,i)}};_i.prototype.ValueTypeName="number";var Ja=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let u=l+a;l!==u;l+=4)Wt.slerpFlat(r,0,o,l-a,o,l,c);return r}},yi=class extends In{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ja(this.times,this.values,this.getValueSize(),e)}};yi.prototype.ValueTypeName="quaternion";yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends In{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Ps;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends In{constructor(e,t,n,i){super(e,t,n,i)}};vi.prototype.ValueTypeName="vector";var Os=class{constructor(e="",t=-1,n=[],i=Kc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=oi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Ug(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(In.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=Ng(c);c=Gf(c,1,u),l=Gf(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new _i(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,g,b){if(d.length!==0){let m=[],p=[];Vd(d,m,p,g),m.length!==0&&b.push(new h(f,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let b=0;b<f[g].morphTargets.length;b++)d[f[g].morphTargets[b]]=-1;for(let b in d){let m=[],p=[];for(let v=0;v!==f[g].morphTargets.length;++v){let x=f[g];m.push(x.time),p.push(x.morphTarget===b?1:0)}i.push(new _i(".morphTargetInfluence["+b+"]",m,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";n(vi,d+".position",f,"pos",i),n(yi,d+".quaternion",f,"rot",i),n(vi,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Fg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _i;case"vector":case"vector2":case"vector3":case"vector4":return vi;case"color":return Do;case"quaternion":return yi;case"bool":case"boolean":return Hi;case"string":return Vi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Ug(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Fg(s.type);if(s.times===void 0){let t=[],n=[];Vd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var gi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},$a=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Xo=new $a,Mi=class{constructor(e){this.manager=e!==void 0?e:Xo,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fi={},pu=class extends Error{constructor(e,t){super(e),this.response=t}},Rr=class extends Mi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=gi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Fi[e]!==void 0){Fi[e].push({onLoad:t,onProgress:n,onError:i});return}Fi[e]=[],Fi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Fi[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,b=0,m=new ReadableStream({start(p){v();function v(){h.read().then(({done:x,value:_})=>{if(x)p.close();else{b+=_.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:d});for(let S=0,y=u.length;S<y;S++){let I=u[S];I.onProgress&&I.onProgress(M)}p.enqueue(_),v()}},x=>{p.error(x)})}}});return new Response(m)}else throw new pu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{gi.add(`file:${e}`,l);let u=Fi[e];delete Fi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=Fi[e];if(u===void 0)throw this.manager.itemError(e),l;delete Fi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var dr=new WeakMap,Qa=class extends Mi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=gi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=dr.get(o);h===void 0&&(h=[],dr.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=_r("img");function c(){u(),t&&t(this);let h=dr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}dr.delete(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),gi.remove(`image:${e}`);let f=dr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}dr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),gi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Bs=class extends Mi{constructor(e){super(e)}load(e,t,n,i){let r=new Qt,o=new Qa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ks=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Lo=class extends ks{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},au=new Je,Wf=new D,Xf=new D,No=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Wf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wf),Xf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xf),t.updateMatrixWorld(),au.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(au,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(au)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mu=class extends No{constructor(){super(new Rt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ds*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Fo=class extends ks{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new mu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},qf=new Je,po=new D,cu=new D,gu=class extends No{constructor(){super(new Rt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qe(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),po.setFromMatrixPosition(e.matrixWorld),n.position.copy(po),cu.copy(n.position),cu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(cu),n.updateMatrixWorld(),i.makeTranslation(-po.x,-po.y,-po.z),qf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qf,n.coordinateSystem,n.reversedDepth)}},Gi=class extends ks{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new gu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},zs=class extends So{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bu=class extends No{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new bu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Wi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var lu=new WeakMap,Uo=class extends Mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=gi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(lu.has(o)===!0)i&&i(lu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return gi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),lu.set(c,l),gi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});gi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ec=class extends Rt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var tc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Wt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;Wt.multiplyQuaternionsFlat(e,o,e,t,e,n),Wt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},zu="\\[\\]\\.:\\/",Og=new RegExp("["+zu+"]","g"),Hu="[^"+zu+"]",Bg="[^"+zu.replace("\\.","")+"]",kg=/((?:WC+[\/:])*)/.source.replace("WC",Hu),zg=/(WCOD+)?/.source.replace("WCOD",Bg),Hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hu),Vg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hu),Gg=new RegExp("^"+kg+zg+Hg+Vg+"$"),Wg=["material","materials","bones","map"],xu=class{constructor(e,t,n){let i=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Og,"")}static parseTrackName(e){let t=Gg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Wg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=xu;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nc=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:As,endingEnd:As};for(let l=0;l!==o;++l){let u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Ad,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Cd:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case Kc:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===Ed;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Td){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Es,i.endingEnd=Es):(e?i.endingStart=this.zeroSlopeAtStart?Es:As:i.endingStart=bo,t?i.endingEnd=this.zeroSlopeAtEnd?Es:As:i.endingEnd=bo)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},Xg=new Float32Array(1),Oo=class extends ci{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){let f=i[h],d=f.name,g=u[d];if(g!==void 0)++g.referenceCount,o[h]=g;else{if(g=o[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,d));continue}let b=t&&t._propertyBindings[h].binding.parsedPath;g=new tc(Ct.create(n,d,b),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,d),o[h]=g}a[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Io(new Float32Array(2),new Float32Array(2),1,Xg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?Os.findByName(i,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Kc),c!==void 0){let h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let u=new nc(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Os.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var jf=new Je,Xi=class{constructor(e,t,n=0,i=1/0){this.ray=new qn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jf),this}intersectObject(e,t=!0,n=[]){return _u(e,this,n,t),n.sort(Yf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)_u(e[i],this,n,t);return n.sort(Yf),n}};function Yf(s,e){return s.distance-e.distance}function _u(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)_u(r[o],e,t,!0)}}var Pr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ot(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ot(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Kf=new D,Ua=new D,pr=new D,mr=new D,uu=new D,qg=new D,jg=new D,dn=class{constructor(e=new D,t=new D){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Kf.subVectors(e,this.start),Ua.subVectors(this.end,this.start);let n=Ua.dot(Ua),r=Ua.dot(Kf)/n;return t&&(r=ot(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=qg,n=jg){let i=10000000000000001e-32,r,o,a=this.start,c=e.start,l=this.end,u=e.end;pr.subVectors(l,a),mr.subVectors(u,c),uu.subVectors(a,c);let h=pr.dot(pr),f=mr.dot(mr),d=mr.dot(uu);if(h<=i&&f<=i)return t.copy(a),n.copy(c),t.sub(n),t.dot(t);if(h<=i)r=0,o=d/f,o=ot(o,0,1);else{let g=pr.dot(uu);if(f<=i)o=0,r=ot(-g/h,0,1);else{let b=pr.dot(mr),m=h*f-b*b;m!==0?r=ot((b*d-g*f)/m,0,1):r=0,o=(b*r+d)/f,o<0?(o=0,r=ot(-g/h,0,1)):o>1&&(o=1,r=ot((b-g)/h,0,1))}}return t.copy(a).add(pr.multiplyScalar(r)),n.copy(c).add(mr.multiplyScalar(o)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Bo=class extends ci{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Vu(s,e,t,n){let i=Yg(n);switch(t){case Iu:return s*e;case hi:return s*e/i.components*i.byteLength;case xc:return s*e/i.components*i.byteLength;case Fr:return s*e*2/i.components*i.byteLength;case _c:return s*e*2/i.components*i.byteLength;case Du:return s*e*3/i.components*i.byteLength;case Hn:return s*e*4/i.components*i.byteLength;case yc:return s*e*4/i.components*i.byteLength;case zo:case Ho:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Vo:case Go:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Mc:case wc:return Math.max(s,16)*Math.max(e,8)/4;case vc:case Sc:return Math.max(s,8)*Math.max(e,8)/2;case Tc:case Ac:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ec:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case kc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case zc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Hc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Vc:case Gc:case Wc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Xc:case qc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case jc:case Yc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yg(s){switch(s){case ui:case Eu:return{byteLength:1,components:1};case Dr:case Cu:case Yn:return{byteLength:2,components:1};case gc:case bc:return{byteLength:2,components:4};case us:case mc:case jn:return{byteLength:4,components:1};case Ru:case Pu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function fp(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Kg(s){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],b=h[d];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++f,h[f]=b)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let b=h[d];s.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Zg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,$g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,i0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,r0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,l0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,u0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,_0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,y0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,v0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A0="gl_FragColor = linearToOutputTexel( gl_FragColor );",E0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,P0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,I0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,L0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,B0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,V0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,G0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Y0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,K0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Z0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,J0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ib=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,rb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ob=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ab=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ub=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,fb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,db=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,pb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,mb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,_b=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Tb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ab=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Eb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ib=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Db=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Lb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Nb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Fb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ub=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ob=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,kb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Xb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Yb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$b=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,nx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ix=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,sx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ox=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ux=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,px=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,gx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_x=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,yx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,wx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ax=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ex=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,lt={alphahash_fragment:Zg,alphahash_pars_fragment:Jg,alphamap_fragment:$g,alphamap_pars_fragment:Qg,alphatest_fragment:e0,alphatest_pars_fragment:t0,aomap_fragment:n0,aomap_pars_fragment:i0,batching_pars_vertex:s0,batching_vertex:r0,begin_vertex:o0,beginnormal_vertex:a0,bsdfs:c0,iridescence_fragment:l0,bumpmap_pars_fragment:u0,clipping_planes_fragment:h0,clipping_planes_pars_fragment:f0,clipping_planes_pars_vertex:d0,clipping_planes_vertex:p0,color_fragment:m0,color_pars_fragment:g0,color_pars_vertex:b0,color_vertex:x0,common:_0,cube_uv_reflection_fragment:y0,defaultnormal_vertex:v0,displacementmap_pars_vertex:M0,displacementmap_vertex:S0,emissivemap_fragment:w0,emissivemap_pars_fragment:T0,colorspace_fragment:A0,colorspace_pars_fragment:E0,envmap_fragment:C0,envmap_common_pars_fragment:R0,envmap_pars_fragment:P0,envmap_pars_vertex:I0,envmap_physical_pars_fragment:V0,envmap_vertex:D0,fog_vertex:L0,fog_pars_vertex:N0,fog_fragment:F0,fog_pars_fragment:U0,gradientmap_pars_fragment:O0,lightmap_pars_fragment:B0,lights_lambert_fragment:k0,lights_lambert_pars_fragment:z0,lights_pars_begin:H0,lights_toon_fragment:G0,lights_toon_pars_fragment:W0,lights_phong_fragment:X0,lights_phong_pars_fragment:q0,lights_physical_fragment:j0,lights_physical_pars_fragment:Y0,lights_fragment_begin:K0,lights_fragment_maps:Z0,lights_fragment_end:J0,logdepthbuf_fragment:$0,logdepthbuf_pars_fragment:Q0,logdepthbuf_pars_vertex:eb,logdepthbuf_vertex:tb,map_fragment:nb,map_pars_fragment:ib,map_particle_fragment:sb,map_particle_pars_fragment:rb,metalnessmap_fragment:ob,metalnessmap_pars_fragment:ab,morphinstance_vertex:cb,morphcolor_vertex:lb,morphnormal_vertex:ub,morphtarget_pars_vertex:hb,morphtarget_vertex:fb,normal_fragment_begin:db,normal_fragment_maps:pb,normal_pars_fragment:mb,normal_pars_vertex:gb,normal_vertex:bb,normalmap_pars_fragment:xb,clearcoat_normal_fragment_begin:_b,clearcoat_normal_fragment_maps:yb,clearcoat_pars_fragment:vb,iridescence_pars_fragment:Mb,opaque_fragment:Sb,packing:wb,premultiplied_alpha_fragment:Tb,project_vertex:Ab,dithering_fragment:Eb,dithering_pars_fragment:Cb,roughnessmap_fragment:Rb,roughnessmap_pars_fragment:Pb,shadowmap_pars_fragment:Ib,shadowmap_pars_vertex:Db,shadowmap_vertex:Lb,shadowmask_pars_fragment:Nb,skinbase_vertex:Fb,skinning_pars_vertex:Ub,skinning_vertex:Ob,skinnormal_vertex:Bb,specularmap_fragment:kb,specularmap_pars_fragment:zb,tonemapping_fragment:Hb,tonemapping_pars_fragment:Vb,transmission_fragment:Gb,transmission_pars_fragment:Wb,uv_pars_fragment:Xb,uv_pars_vertex:qb,uv_vertex:jb,worldpos_vertex:Yb,background_vert:Kb,background_frag:Zb,backgroundCube_vert:Jb,backgroundCube_frag:$b,cube_vert:Qb,cube_frag:ex,depth_vert:tx,depth_frag:nx,distanceRGBA_vert:ix,distanceRGBA_frag:sx,equirect_vert:rx,equirect_frag:ox,linedashed_vert:ax,linedashed_frag:cx,meshbasic_vert:lx,meshbasic_frag:ux,meshlambert_vert:hx,meshlambert_frag:fx,meshmatcap_vert:dx,meshmatcap_frag:px,meshnormal_vert:mx,meshnormal_frag:gx,meshphong_vert:bx,meshphong_frag:xx,meshphysical_vert:_x,meshphysical_frag:yx,meshtoon_vert:vx,meshtoon_frag:Mx,points_vert:Sx,points_frag:wx,shadow_vert:Tx,shadow_frag:Ax,sprite_vert:Ex,sprite_frag:Cx},Ue={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},wi={basic:{uniforms:vn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:vn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Ze(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:vn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:vn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:vn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Ze(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:vn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:vn([Ue.points,Ue.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:vn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:vn([Ue.common,Ue.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:vn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:vn([Ue.sprite,Ue.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:vn([Ue.common,Ue.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:vn([Ue.lights,Ue.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};wi.physical={uniforms:vn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Jc={r:0,b:0,g:0},qs=new li,Rx=new Je;function Px(s,e,t,n,i,r,o){let a=new Ze(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function b(x){let _=!1,M=g(x);M===null?p(a,c):M&&M.isColor&&(p(M,1),_=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,_){let M=g(_);M&&(M.isCubeTexture||M.mapping===ko)?(u===void 0&&(u=new Nt(new bi(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Xs(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,y,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),qs.copy(_.backgroundRotation),qs.x*=-1,qs.y*=-1,qs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(qs)),u.material.toneMapped=mt.getTransfer(M.colorSpace)!==St,(h!==M||f!==M.version||d!==s.toneMapping)&&(u.material.needsUpdate=!0,h=M,f=M.version,d=s.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Nt(new Bi(2,2),new zn({name:"BackgroundMaterial",uniforms:Xs(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=mt.getTransfer(M.colorSpace)!==St,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,d=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,_){x.getRGB(Jc,ku(s)),n.buffers.color.setClear(Jc.r,Jc.g,Jc.b,_,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:b,addToRenderList:m,dispose:v}}function Ix(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(w,P,N,L,U){let k=!1,V=h(L,N,P);r!==V&&(r=V,l(r.object)),k=d(w,L,N,U),k&&g(w,L,N,U),U!==null&&e.update(U,s.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,_(w,P,N,L),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return s.createVertexArray()}function l(w){return s.bindVertexArray(w)}function u(w){return s.deleteVertexArray(w)}function h(w,P,N){let L=N.wireframe===!0,U=n[w.id];U===void 0&&(U={},n[w.id]=U);let k=U[P.id];k===void 0&&(k={},U[P.id]=k);let V=k[L];return V===void 0&&(V=f(c()),k[L]=V),V}function f(w){let P=[],N=[],L=[];for(let U=0;U<t;U++)P[U]=0,N[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:L,object:w,attributes:{},index:null}}function d(w,P,N,L){let U=r.attributes,k=P.attributes,V=0,F=N.getAttributes();for(let O in F)if(F[O].location>=0){let ee=U[O],oe=k[O];if(oe===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(oe=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(oe=w.instanceColor)),ee===void 0||ee.attribute!==oe||oe&&ee.data!==oe.data)return!0;V++}return r.attributesNum!==V||r.index!==L}function g(w,P,N,L){let U={},k=P.attributes,V=0,F=N.getAttributes();for(let O in F)if(F[O].location>=0){let ee=k[O];ee===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(ee=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(ee=w.instanceColor));let oe={};oe.attribute=ee,ee&&ee.data&&(oe.data=ee.data),U[O]=oe,V++}r.attributes=U,r.attributesNum=V,r.index=L}function b(){let w=r.newAttributes;for(let P=0,N=w.length;P<N;P++)w[P]=0}function m(w){p(w,0)}function p(w,P){let N=r.newAttributes,L=r.enabledAttributes,U=r.attributeDivisors;N[w]=1,L[w]===0&&(s.enableVertexAttribArray(w),L[w]=1),U[w]!==P&&(s.vertexAttribDivisor(w,P),U[w]=P)}function v(){let w=r.newAttributes,P=r.enabledAttributes;for(let N=0,L=P.length;N<L;N++)P[N]!==w[N]&&(s.disableVertexAttribArray(N),P[N]=0)}function x(w,P,N,L,U,k,V){V===!0?s.vertexAttribIPointer(w,P,N,U,k):s.vertexAttribPointer(w,P,N,L,U,k)}function _(w,P,N,L){b();let U=L.attributes,k=N.getAttributes(),V=P.defaultAttributeValues;for(let F in k){let O=k[F];if(O.location>=0){let G=U[F];if(G===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(G=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(G=w.instanceColor)),G!==void 0){let ee=G.normalized,oe=G.itemSize,re=e.get(G);if(re===void 0)continue;let Ae=re.buffer,ke=re.type,be=re.bytesPerElement,Z=ke===s.INT||ke===s.UNSIGNED_INT||G.gpuType===mc;if(G.isInterleavedBufferAttribute){let se=G.data,pe=se.stride,Ee=G.offset;if(se.isInstancedInterleavedBuffer){for(let Ce=0;Ce<O.locationSize;Ce++)p(O.location+Ce,se.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ce=0;Ce<O.locationSize;Ce++)m(O.location+Ce);s.bindBuffer(s.ARRAY_BUFFER,Ae);for(let Ce=0;Ce<O.locationSize;Ce++)x(O.location+Ce,oe/O.locationSize,ke,ee,pe*be,(Ee+oe/O.locationSize*Ce)*be,Z)}else{if(G.isInstancedBufferAttribute){for(let se=0;se<O.locationSize;se++)p(O.location+se,G.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let se=0;se<O.locationSize;se++)m(O.location+se);s.bindBuffer(s.ARRAY_BUFFER,Ae);for(let se=0;se<O.locationSize;se++)x(O.location+se,oe/O.locationSize,ke,ee,oe*be,oe/O.locationSize*se*be,Z)}}else if(V!==void 0){let ee=V[F];if(ee!==void 0)switch(ee.length){case 2:s.vertexAttrib2fv(O.location,ee);break;case 3:s.vertexAttrib3fv(O.location,ee);break;case 4:s.vertexAttrib4fv(O.location,ee);break;default:s.vertexAttrib1fv(O.location,ee)}}}}v()}function M(){I();for(let w in n){let P=n[w];for(let N in P){let L=P[N];for(let U in L)u(L[U].object),delete L[U];delete P[N]}delete n[w]}}function S(w){if(n[w.id]===void 0)return;let P=n[w.id];for(let N in P){let L=P[N];for(let U in L)u(L[U].object),delete L[U];delete P[N]}delete n[w.id]}function y(w){for(let P in n){let N=n[P];if(N[w.id]===void 0)continue;let L=N[w.id];for(let U in L)u(L[U].object),delete L[U];delete N[w.id]}}function I(){T(),o=!0,r!==i&&(r=i,l(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:y,initAttributes:b,enableAttribute:m,disableUnusedAttributes:v}}function Dx(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let b=0;b<h;b++)g+=u[b]*f[b];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Lx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(y){return!(y!==Hn&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let I=y===Yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==ui&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==jn&&!I)}function c(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:M,maxSamples:S}}function Nx(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Ft,a=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,b=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?u(null):l();else{let v=r?0:n,x=v*4,_=p.clippingState||null;c.value=_,_=u(g,f,x,d);for(let M=0;M!==x;++M)_[M]=t[M];p.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let b=h!==null?h.length:0,m=null;if(b!==0){if(m=c.value,g!==!0||m===null){let p=d+b*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=d;x!==b;++x,_+=4)o.copy(h[x]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function Fx(s){let e=new WeakMap;function t(o,a){return a===fc?o.mapping=Vs:a===dc&&(o.mapping=Gs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===fc||a===dc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Wa(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Br=4,Gd=[.125,.215,.35,.446,.526,.582],Ks=20,Gu=new zs,Wd=new Ze,Wu=null,Xu=0,qu=0,ju=!1,Ys=(1+Math.sqrt(5))/2,Or=1/Ys,Xd=[new D(-Ys,Or,0),new D(Ys,Or,0),new D(-Or,0,Ys),new D(Or,0,Ys),new D(0,Ys,-Or),new D(0,Ys,Or),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Ux=new D,zr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Ux}=r;Wu=this._renderer.getRenderTarget(),Xu=this._renderer.getActiveCubeFace(),qu=this._renderer.getActiveMipmapLevel(),ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wu,Xu,qu),this._renderer.xr.enabled=ju,e.scissorTest=!1,$c(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vs||e.mapping===Gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wu=this._renderer.getRenderTarget(),Xu=this._renderer.getActiveCubeFace(),qu=this._renderer.getActiveMipmapLevel(),ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tt,minFilter:Tt,generateMipmaps:!1,type:Yn,format:Hn,colorSpace:hn,depthBuffer:!1},i=qd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ox(r)),this._blurMaterial=Bx(r,e,t)}return i}_compileMaterial(e){let t=new Nt(this._lodPlanes[0],e);this._renderer.compile(t,Gu)}_sceneToCubeUV(e,t,n,i,r){let c=new Rt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Wd),h.toneMapping=ji,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let b=new fn({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),m=new Nt(new bi,b),p=!1,v=e.background;v?v.isColor&&(b.color.copy(v),e.background=null,p=!0):(b.color.copy(Wd),p=!0);for(let x=0;x<6;x++){let _=x%3;_===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[x],r.y,r.z)):_===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[x]));let M=this._cubeSize;$c(i,_*M,x>2?M:0,M,M),h.setRenderTarget(i),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Vs||e.mapping===Gs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jd());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Nt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;$c(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Gu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xd[(i-r-1)%Xd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Nt(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ks-1),b=r/g,m=isFinite(r)?1+Math.floor(u*b):Ks;m>Ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ks}`);let p=[],v=0;for(let y=0;y<Ks;++y){let I=y/b,T=Math.exp(-I*I/2);p.push(T),y===0?v+=T:y<m&&(v+=2*T)}for(let y=0;y<p.length;y++)p[y]=p[y]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;let _=this._sizeLods[i],M=3*_*(i>x-Br?i-x+Br:0),S=4*(this._cubeSize-_);$c(t,M,S,3*_,2*_),c.setRenderTarget(t),c.render(h,Gu)}};function Ox(s){let e=[],t=[],n=[],i=s,r=s-Br+1+Gd.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Br?c=Gd[o-s+Br-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,b=3,m=2,p=1,v=new Float32Array(b*g*d),x=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let S=0;S<d;S++){let y=S%3*2/3-1,I=S>2?0:-1,T=[y,I,0,y+2/3,I,0,y+2/3,I+1,0,y,I,0,y+2/3,I+1,0,y,I+1,0];v.set(T,b*g*S),x.set(f,m*g*S);let w=[S,S,S,S,S,S];_.set(w,p*g*S)}let M=new Xt;M.setAttribute("position",new wt(v,b)),M.setAttribute("uv",new wt(x,m)),M.setAttribute("faceIndex",new wt(_,p)),e.push(M),i>Br&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function qd(s,e,t){let n=new _n(s,e,t);return n.texture.mapping=ko,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $c(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Bx(s,e,t){let n=new Float32Array(Ks),i=new D(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:Ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function jd(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Yd(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function ih(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function kx(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===fc||c===dc,u=c===Vs||c===Gs;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new zr(s)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new zr(s)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function zx(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&yr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Hx(s,e,t,n){let i={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,g=h.attributes.position,b=0;if(d!==null){let v=d.array;b=d.version;for(let x=0,_=v.length;x<_;x+=3){let M=v[x+0],S=v[x+1],y=v[x+2];f.push(M,S,S,y,y,M)}}else if(g!==void 0){let v=g.array;b=g.version;for(let x=0,_=v.length/3-1;x<_;x+=3){let M=x+0,S=x+1,y=x+2;f.push(M,S,S,y,y,M)}}else return;let m=new(Bu(f)?Mo:vo)(f,1);m.version=b;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Vx(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,b){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],b[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,b,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*b[v];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Gx(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Wx(s,e,t){let n=new WeakMap,i=new gt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let T=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],x=0;d===!0&&(x=1),g===!0&&(x=2),b===!0&&(x=3);let _=a.attributes.position.count*x,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*M*4*h),y=new yo(S,_,M,h);y.type=jn,y.needsUpdate=!0;let I=x*4;for(let w=0;w<h;w++){let P=m[w],N=p[w],L=v[w],U=_*M*4*w;for(let k=0;k<P.count;k++){let V=k*I;d===!0&&(i.fromBufferAttribute(P,k),S[U+V+0]=i.x,S[U+V+1]=i.y,S[U+V+2]=i.z,S[U+V+3]=0),g===!0&&(i.fromBufferAttribute(N,k),S[U+V+4]=i.x,S[U+V+5]=i.y,S[U+V+6]=i.z,S[U+V+7]=0),b===!0&&(i.fromBufferAttribute(L,k),S[U+V+8]=i.x,S[U+V+9]=i.y,S[U+V+10]=i.z,S[U+V+11]=L.itemSize===4?i.w:1)}}f={count:h,texture:y,size:new qe(_,M)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let b=0;b<l.length;b++)d+=l[b];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Xx(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return h}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var dp=new Qt,Kd=new Ro(1,1),pp=new yo,mp=new Oi,gp=new wo,Zd=[],Jd=[],$d=new Float32Array(16),Qd=new Float32Array(9),ep=new Float32Array(4);function Hr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Zd[i];if(r===void 0&&(r=new Float32Array(i),Zd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function tn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function nn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function nl(s,e){let t=Jd[e];t===void 0&&(t=new Int32Array(e),Jd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function qx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function jx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2fv(this.addr,e),nn(t,e)}}function Yx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;s.uniform3fv(this.addr,e),nn(t,e)}}function Kx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4fv(this.addr,e),nn(t,e)}}function Zx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;ep.set(n),s.uniformMatrix2fv(this.addr,!1,ep),nn(t,n)}}function Jx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Qd.set(n),s.uniformMatrix3fv(this.addr,!1,Qd),nn(t,n)}}function $x(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;$d.set(n),s.uniformMatrix4fv(this.addr,!1,$d),nn(t,n)}}function Qx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function e_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2iv(this.addr,e),nn(t,e)}}function t_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;s.uniform3iv(this.addr,e),nn(t,e)}}function n_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4iv(this.addr,e),nn(t,e)}}function i_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function s_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2uiv(this.addr,e),nn(t,e)}}function r_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;s.uniform3uiv(this.addr,e),nn(t,e)}}function o_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4uiv(this.addr,e),nn(t,e)}}function a_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Kd.compareFunction=Fu,r=Kd):r=dp,t.setTexture2D(e||r,i)}function c_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||mp,i)}function l_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||gp,i)}function u_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||pp,i)}function h_(s){switch(s){case 5126:return qx;case 35664:return jx;case 35665:return Yx;case 35666:return Kx;case 35674:return Zx;case 35675:return Jx;case 35676:return $x;case 5124:case 35670:return Qx;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return u_}}function f_(s,e){s.uniform1fv(this.addr,e)}function d_(s,e){let t=Hr(e,this.size,2);s.uniform2fv(this.addr,t)}function p_(s,e){let t=Hr(e,this.size,3);s.uniform3fv(this.addr,t)}function m_(s,e){let t=Hr(e,this.size,4);s.uniform4fv(this.addr,t)}function g_(s,e){let t=Hr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function b_(s,e){let t=Hr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function x_(s,e){let t=Hr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function __(s,e){s.uniform1iv(this.addr,e)}function y_(s,e){s.uniform2iv(this.addr,e)}function v_(s,e){s.uniform3iv(this.addr,e)}function M_(s,e){s.uniform4iv(this.addr,e)}function S_(s,e){s.uniform1uiv(this.addr,e)}function w_(s,e){s.uniform2uiv(this.addr,e)}function T_(s,e){s.uniform3uiv(this.addr,e)}function A_(s,e){s.uniform4uiv(this.addr,e)}function E_(s,e,t){let n=this.cache,i=e.length,r=nl(t,i);tn(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||dp,r[o])}function C_(s,e,t){let n=this.cache,i=e.length,r=nl(t,i);tn(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||mp,r[o])}function R_(s,e,t){let n=this.cache,i=e.length,r=nl(t,i);tn(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||gp,r[o])}function P_(s,e,t){let n=this.cache,i=e.length,r=nl(t,i);tn(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||pp,r[o])}function I_(s){switch(s){case 5126:return f_;case 35664:return d_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return b_;case 35676:return x_;case 5124:case 35670:return __;case 35667:case 35671:return y_;case 35668:case 35672:return v_;case 35669:case 35673:return M_;case 5125:return S_;case 36294:return w_;case 36295:return T_;case 36296:return A_;case 35678:case 36198:case 36298:case 36306:case 35682:return E_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return P_}}var Ku=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=h_(t.type)}},Zu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I_(t.type)}},Ju=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Yu=/(\w+)(\])?(\[|\.)?/g;function tp(s,e){s.seq.push(e),s.map[e.id]=e}function D_(s,e,t){let n=s.name,i=n.length;for(Yu.lastIndex=0;;){let r=Yu.exec(n),o=Yu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){tp(t,l===void 0?new Ku(a,s,e):new Zu(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new Ju(a),tp(t,h)),t=h}}}var kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);D_(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function np(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var L_=37297,N_=0;function F_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ip=new at;function U_(s){mt._getMatrix(ip,mt.workingColorSpace,s);let e=`mat3( ${ip.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(s)){case xo:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function sp(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+F_(s.getShaderSource(e),a)}else return r}function O_(s,e){let t=U_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function B_(s,e){let t;switch(e){case xd:t="Linear";break;case _d:t="Reinhard";break;case yd:t="Cineon";break;case vd:t="ACESFilmic";break;case hc:t="AgX";break;case Sd:t="Neutral";break;case Md:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qc=new D;function k_(){mt.getLuminanceCoefficients(Qc);let s=Qc.x.toFixed(4),e=Qc.y.toFixed(4),t=Qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function H_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function V_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function qo(s){return s!==""}function rp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function op(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var G_=/^[ \t]*#include +<([\w\d./]+)>/gm;function $u(s){return s.replace(G_,X_)}var W_=new Map;function X_(s,e){let t=lt[e];if(t===void 0){let n=W_.get(e);if(n!==void 0)t=lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return $u(t)}var q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ap(s){return s.replace(q_,j_)}function j_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function cp(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Y_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===vu?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ic?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function K_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Vs:case Gs:e="ENVMAP_TYPE_CUBE";break;case ko:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Z_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Gs:e="ENVMAP_MODE_REFRACTION";break}return e}function J_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Tu:e="ENVMAP_BLENDING_MULTIPLY";break;case gd:e="ENVMAP_BLENDING_MIX";break;case bd:e="ENVMAP_BLENDING_ADD";break}return e}function $_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Q_(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Y_(t),l=K_(t),u=Z_(t),h=J_(t),f=$_(t),d=z_(t),g=H_(r),b=i.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qo).join(`
`),p.length>0&&(p+=`
`)):(m=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),p=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?lt.tonemapping_pars_fragment:"",t.toneMapping!==ji?B_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,O_("linearToOutputTexel",t.outputColorSpace),k_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qo).join(`
`)),o=$u(o),o=rp(o,t),o=op(o,t),a=$u(a),a=rp(a,t),a=op(a,t),o=ap(o),a=ap(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=v+m+o,_=v+p+a,M=np(i,i.VERTEX_SHADER,x),S=np(i,i.FRAGMENT_SHADER,_);i.attachShader(b,M),i.attachShader(b,S),t.index0AttributeName!==void 0?i.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(b,0,"position"),i.linkProgram(b);function y(P){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(b)||"",L=i.getShaderInfoLog(M)||"",U=i.getShaderInfoLog(S)||"",k=N.trim(),V=L.trim(),F=U.trim(),O=!0,G=!0;if(i.getProgramParameter(b,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,b,M,S);else{let ee=sp(i,M,"vertex"),oe=sp(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(b,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+ee+`
`+oe)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(V===""||F==="")&&(G=!1);G&&(P.diagnostics={runnable:O,programLog:k,vertexShader:{log:V,prefix:m},fragmentShader:{log:F,prefix:p}})}i.deleteShader(M),i.deleteShader(S),I=new kr(i,b),T=V_(i,b)}let I;this.getUniforms=function(){return I===void 0&&y(this),I};let T;this.getAttributes=function(){return T===void 0&&y(this),T};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(b,L_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N_++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=M,this.fragmentShader=S,this}var ey=0,Qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new eh(e),t.set(e,n)),n}},eh=class{constructor(e){this.id=ey++,this.code=e,this.usedTimes=0}};function ty(s,e,t,n,i,r,o){let a=new Mr,c=new Qu,l=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,w,P,N,L){let U=N.fog,k=L.geometry,V=T.isMeshStandardMaterial?N.environment:null,F=(T.isMeshStandardMaterial?t:e).get(T.envMap||V),O=F&&F.mapping===ko?F.image.height:null,G=g[T.type];T.precision!==null&&(d=i.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));let ee=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,oe=ee!==void 0?ee.length:0,re=0;k.morphAttributes.position!==void 0&&(re=1),k.morphAttributes.normal!==void 0&&(re=2),k.morphAttributes.color!==void 0&&(re=3);let Ae,ke,be,Z;if(G){let ft=wi[G];Ae=ft.vertexShader,ke=ft.fragmentShader}else Ae=T.vertexShader,ke=T.fragmentShader,c.update(T),be=c.getVertexShaderID(T),Z=c.getFragmentShaderID(T);let se=s.getRenderTarget(),pe=s.state.buffers.depth.getReversed(),Ee=L.isInstancedMesh===!0,Ce=L.isBatchedMesh===!0,Fe=!!T.map,st=!!T.matcap,z=!!F,tt=!!T.aoMap,We=!!T.lightMap,_e=!!T.bumpMap,Re=!!T.normalMap,je=!!T.displacementMap,Te=!!T.emissiveMap,Oe=!!T.metalnessMap,ut=!!T.roughnessMap,fe=T.anisotropy>0,C=T.clearcoat>0,A=T.dispersion>0,H=T.iridescence>0,K=T.sheen>0,ue=T.transmission>0,ne=fe&&!!T.anisotropyMap,xe=C&&!!T.clearcoatMap,me=C&&!!T.clearcoatNormalMap,ae=C&&!!T.clearcoatRoughnessMap,De=H&&!!T.iridescenceMap,ce=H&&!!T.iridescenceThicknessMap,ye=K&&!!T.sheenColorMap,ze=K&&!!T.sheenRoughnessMap,X=!!T.specularMap,te=!!T.specularColorMap,ve=!!T.specularIntensityMap,B=ue&&!!T.transmissionMap,de=ue&&!!T.thicknessMap,he=!!T.gradientMap,Pe=!!T.alphaMap,Me=T.alphaTest>0,le=!!T.alphaHash,Be=!!T.extensions,et=ji;T.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(et=s.toneMapping);let bt={shaderID:G,shaderType:T.type,shaderName:T.name,vertexShader:Ae,fragmentShader:ke,defines:T.defines,customVertexShaderID:be,customFragmentShaderID:Z,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:Ce,batchingColor:Ce&&L._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&L.instanceColor!==null,instancingMorph:Ee&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:se===null?s.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:hn,alphaToCoverage:!!T.alphaToCoverage,map:Fe,matcap:st,envMap:z,envMapMode:z&&F.mapping,envMapCubeUVHeight:O,aoMap:tt,lightMap:We,bumpMap:_e,normalMap:Re,displacementMap:f&&je,emissiveMap:Te,normalMapObjectSpace:Re&&T.normalMapType===Id,normalMapTangentSpace:Re&&T.normalMapType===Nu,metalnessMap:Oe,roughnessMap:ut,anisotropy:fe,anisotropyMap:ne,clearcoat:C,clearcoatMap:xe,clearcoatNormalMap:me,clearcoatRoughnessMap:ae,dispersion:A,iridescence:H,iridescenceMap:De,iridescenceThicknessMap:ce,sheen:K,sheenColorMap:ye,sheenRoughnessMap:ze,specularMap:X,specularColorMap:te,specularIntensityMap:ve,transmission:ue,transmissionMap:B,thicknessMap:de,gradientMap:he,opaque:T.transparent===!1&&T.blending===Cs&&T.alphaToCoverage===!1,alphaMap:Pe,alphaTest:Me,alphaHash:le,combine:T.combine,mapUv:Fe&&b(T.map.channel),aoMapUv:tt&&b(T.aoMap.channel),lightMapUv:We&&b(T.lightMap.channel),bumpMapUv:_e&&b(T.bumpMap.channel),normalMapUv:Re&&b(T.normalMap.channel),displacementMapUv:je&&b(T.displacementMap.channel),emissiveMapUv:Te&&b(T.emissiveMap.channel),metalnessMapUv:Oe&&b(T.metalnessMap.channel),roughnessMapUv:ut&&b(T.roughnessMap.channel),anisotropyMapUv:ne&&b(T.anisotropyMap.channel),clearcoatMapUv:xe&&b(T.clearcoatMap.channel),clearcoatNormalMapUv:me&&b(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&b(T.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&b(T.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&b(T.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&b(T.sheenColorMap.channel),sheenRoughnessMapUv:ze&&b(T.sheenRoughnessMap.channel),specularMapUv:X&&b(T.specularMap.channel),specularColorMapUv:te&&b(T.specularColorMap.channel),specularIntensityMapUv:ve&&b(T.specularIntensityMap.channel),transmissionMapUv:B&&b(T.transmissionMap.channel),thicknessMapUv:de&&b(T.thicknessMap.channel),alphaMapUv:Pe&&b(T.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Re||fe),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(Fe||Pe),fog:!!U,useFog:T.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pe,skinning:L.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:re,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:et,decodeVideoTexture:Fe&&T.map.isVideoTexture===!0&&mt.getTransfer(T.map.colorSpace)===St,decodeVideoTextureEmissive:Te&&T.emissiveMap.isVideoTexture===!0&&mt.getTransfer(T.emissiveMap.colorSpace)===St,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Ot,flipSided:T.side===en,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Be&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&T.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function p(T){let w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(let P in T.defines)w.push(P),w.push(T.defines[P]);return T.isRawShaderMaterial===!1&&(v(w,T),x(w,T),w.push(s.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function v(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function x(T,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),T.push(a.mask)}function _(T){let w=g[T.type],P;if(w){let N=wi[w];P=Zc.clone(N.uniforms)}else P=T.uniforms;return P}function M(T,w){let P;for(let N=0,L=u.length;N<L;N++){let U=u[N];if(U.cacheKey===w){P=U,++P.usedTimes;break}}return P===void 0&&(P=new Q_(s,w,T,r),u.push(P)),P}function S(T){if(--T.usedTimes===0){let w=u.indexOf(T);u[w]=u[u.length-1],u.pop(),T.destroy()}}function y(T){c.remove(T)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:M,releaseProgram:S,releaseShaderCache:y,programs:u,dispose:I}}function ny(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function iy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function lp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function up(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,d,g,b,m){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:b,group:m},s[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=b,p.group=m),e++,p}function a(h,f,d,g,b,m){let p=o(h,f,d,g,b,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(h,f,d,g,b,m){let p=o(h,f,d,g,b,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||iy),n.length>1&&n.sort(f||lp),i.length>1&&i.sort(f||lp)}function u(){for(let h=e,f=s.length;h<f;h++){let d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function sy(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new up,s.set(n,[o])):i>=r.length?(o=new up,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function ry(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ze};break;case"SpotLight":t={position:new D,direction:new D,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new D,halfWidth:new D,halfHeight:new D};break}return s[e.id]=t,t}}}function oy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var ay=0;function cy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function ly(s){let e=new ry,t=oy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let i=new D,r=new Je,o=new Je;function a(l){let u=0,h=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,g=0,b=0,m=0,p=0,v=0,x=0,_=0,M=0,S=0,y=0;l.sort(cy);for(let T=0,w=l.length;T<w;T++){let P=l[T],N=P.color,L=P.intensity,U=P.distance,k=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=N.r*L,h+=N.g*L,f+=N.b*L;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],L);y++}else if(P.isDirectionalLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let F=P.shadow,O=t.get(P);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=P.shadow.matrix,v++}n.directional[d]=V,d++}else if(P.isSpotLight){let V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(N).multiplyScalar(L),V.distance=U,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[b]=V;let F=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,F.updateMatrices(P),P.castShadow&&S++),n.spotLightMatrix[b]=F.matrix,P.castShadow){let O=t.get(P);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,n.spotShadow[b]=O,n.spotShadowMap[b]=k,_++}b++}else if(P.isRectAreaLight){let V=e.get(P);V.color.copy(N).multiplyScalar(L),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=V,m++}else if(P.isPointLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let F=P.shadow,O=t.get(P);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,O.shadowCameraNear=F.camera.near,O.shadowCameraFar=F.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=P.shadow.matrix,x++}n.point[g]=V,g++}else if(P.isHemisphereLight){let V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(L),V.groundColor.copy(P.groundColor).multiplyScalar(L),n.hemi[p]=V,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==b||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==v||I.numPointShadows!==x||I.numSpotShadows!==_||I.numSpotMaps!==M||I.numLightProbes!==y)&&(n.directional.length=d,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+M-S,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=y,I.directionalLength=d,I.pointLength=g,I.spotLength=b,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=v,I.numPointShadows=x,I.numSpotShadows=_,I.numSpotMaps=M,I.numLightProbes=y,n.version=ay++)}function c(l,u){let h=0,f=0,d=0,g=0,b=0,m=u.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let x=l[p];if(x.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),h++}else if(x.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(x.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let _=n.hemi[b];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),b++}}}return{setup:a,setupView:c,state:n}}function hp(s){let e=new ly(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function uy(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new hp(s),e.set(i,[a])):r>=o.length?(a=new hp(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function dy(s,e,t){let n=new Er,i=new qe,r=new qe,o=new gt,a=new ja({depthPacking:Pd}),c=new Ya,l={},u=t.maxTextureSize,h={[ln]:en,[en]:ln,[Ot]:Ot},f=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:hy,fragmentShader:fy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Xt;g.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Nt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vu;let p=this.type;this.render=function(S,y,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let T=s.getRenderTarget(),w=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),N=s.state;N.setBlending(qi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=p!==Si&&this.type===Si,U=p===Si&&this.type!==Si;for(let k=0,V=S.length;k<V;k++){let F=S[k],O=F.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let G=O.getFrameExtents();if(i.multiply(G),r.copy(O.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/G.x),i.x=r.x*G.x,O.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/G.y),i.y=r.y*G.y,O.mapSize.y=r.y)),O.map===null||L===!0||U===!0){let oe=this.type!==Si?{minFilter:un,magFilter:un}:{};O.map!==null&&O.map.dispose(),O.map=new _n(i.x,i.y,oe),O.map.texture.name=F.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();let ee=O.getViewportCount();for(let oe=0;oe<ee;oe++){let re=O.getViewport(oe);o.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),N.viewport(o),O.updateMatrices(F,oe),n=O.getFrustum(),_(y,I,O.camera,F,this.type)}O.isPointLightShadow!==!0&&this.type===Si&&v(O,I),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(T,w,P)};function v(S,y){let I=e.update(b);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new _n(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(y,null,I,f,b,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(y,null,I,d,b,null)}function x(S,y,I,T){let w=null,P=I.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)w=P;else if(w=I.isPointLight===!0?c:a,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let N=w.uuid,L=y.uuid,U=l[N];U===void 0&&(U={},l[N]=U);let k=U[L];k===void 0&&(k=w.clone(),U[L]=k,y.addEventListener("dispose",M)),w=k}if(w.visible=y.visible,w.wireframe=y.wireframe,T===Si?w.side=y.shadowSide!==null?y.shadowSide:y.side:w.side=y.shadowSide!==null?y.shadowSide:h[y.side],w.alphaMap=y.alphaMap,w.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,w.map=y.map,w.clipShadows=y.clipShadows,w.clippingPlanes=y.clippingPlanes,w.clipIntersection=y.clipIntersection,w.displacementMap=y.displacementMap,w.displacementScale=y.displacementScale,w.displacementBias=y.displacementBias,w.wireframeLinewidth=y.wireframeLinewidth,w.linewidth=y.linewidth,I.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let N=s.properties.get(w);N.light=I}return w}function _(S,y,I,T,w){if(S.visible===!1)return;if(S.layers.test(y.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===Si)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,S.matrixWorld);let L=e.update(S),U=S.material;if(Array.isArray(U)){let k=L.groups;for(let V=0,F=k.length;V<F;V++){let O=k[V],G=U[O.materialIndex];if(G&&G.visible){let ee=x(S,G,T,w);S.onBeforeShadow(s,S,y,I,L,ee,O),s.renderBufferDirect(I,null,L,ee,S,O),S.onAfterShadow(s,S,y,I,L,ee,O)}}}else if(U.visible){let k=x(S,U,T,w);S.onBeforeShadow(s,S,y,I,L,k,null),s.renderBufferDirect(I,null,L,k,S,null),S.onAfterShadow(s,S,y,I,L,k,null)}}let N=S.children;for(let L=0,U=N.length;L<U;L++)_(N[L],y,I,T,w)}function M(S){S.target.removeEventListener("dispose",M);for(let I in l){let T=l[I],w=S.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}var py={[sc]:rc,[oc]:lc,[ac]:uc,[Rs]:cc,[rc]:sc,[lc]:oc,[uc]:ac,[cc]:Rs};function my(s,e){function t(){let B=!1,de=new gt,he=null,Pe=new gt(0,0,0,0);return{setMask:function(Me){he!==Me&&!B&&(s.colorMask(Me,Me,Me,Me),he=Me)},setLocked:function(Me){B=Me},setClear:function(Me,le,Be,et,bt){bt===!0&&(Me*=et,le*=et,Be*=et),de.set(Me,le,Be,et),Pe.equals(de)===!1&&(s.clearColor(Me,le,Be,et),Pe.copy(de))},reset:function(){B=!1,he=null,Pe.set(-1,0,0,0)}}}function n(){let B=!1,de=!1,he=null,Pe=null,Me=null;return{setReversed:function(le){if(de!==le){let Be=e.get("EXT_clip_control");le?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),de=le;let et=Me;Me=null,this.setClear(et)}},getReversed:function(){return de},setTest:function(le){le?se(s.DEPTH_TEST):pe(s.DEPTH_TEST)},setMask:function(le){he!==le&&!B&&(s.depthMask(le),he=le)},setFunc:function(le){if(de&&(le=py[le]),Pe!==le){switch(le){case sc:s.depthFunc(s.NEVER);break;case rc:s.depthFunc(s.ALWAYS);break;case oc:s.depthFunc(s.LESS);break;case Rs:s.depthFunc(s.LEQUAL);break;case ac:s.depthFunc(s.EQUAL);break;case cc:s.depthFunc(s.GEQUAL);break;case lc:s.depthFunc(s.GREATER);break;case uc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Pe=le}},setLocked:function(le){B=le},setClear:function(le){Me!==le&&(de&&(le=1-le),s.clearDepth(le),Me=le)},reset:function(){B=!1,he=null,Pe=null,Me=null,de=!1}}}function i(){let B=!1,de=null,he=null,Pe=null,Me=null,le=null,Be=null,et=null,bt=null;return{setTest:function(ft){B||(ft?se(s.STENCIL_TEST):pe(s.STENCIL_TEST))},setMask:function(ft){de!==ft&&!B&&(s.stencilMask(ft),de=ft)},setFunc:function(ft,Kt,vt){(he!==ft||Pe!==Kt||Me!==vt)&&(s.stencilFunc(ft,Kt,vt),he=ft,Pe=Kt,Me=vt)},setOp:function(ft,Kt,vt){(le!==ft||Be!==Kt||et!==vt)&&(s.stencilOp(ft,Kt,vt),le=ft,Be=Kt,et=vt)},setLocked:function(ft){B=ft},setClear:function(ft){bt!==ft&&(s.clearStencil(ft),bt=ft)},reset:function(){B=!1,de=null,he=null,Pe=null,Me=null,le=null,Be=null,et=null,bt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,b=!1,m=null,p=null,v=null,x=null,_=null,M=null,S=null,y=new Ze(0,0,0),I=0,T=!1,w=null,P=null,N=null,L=null,U=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,F=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(O)[1]),V=F>=1):O.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),V=F>=2);let G=null,ee={},oe=s.getParameter(s.SCISSOR_BOX),re=s.getParameter(s.VIEWPORT),Ae=new gt().fromArray(oe),ke=new gt().fromArray(re);function be(B,de,he,Pe){let Me=new Uint8Array(4),le=s.createTexture();s.bindTexture(B,le),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Be=0;Be<he;Be++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(de,0,s.RGBA,1,1,Pe,0,s.RGBA,s.UNSIGNED_BYTE,Me):s.texImage2D(de+Be,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Me);return le}let Z={};Z[s.TEXTURE_2D]=be(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=be(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=be(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=be(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(s.DEPTH_TEST),o.setFunc(Rs),_e(!1),Re(yu),se(s.CULL_FACE),tt(qi);function se(B){u[B]!==!0&&(s.enable(B),u[B]=!0)}function pe(B){u[B]!==!1&&(s.disable(B),u[B]=!1)}function Ee(B,de){return h[B]!==de?(s.bindFramebuffer(B,de),h[B]=de,B===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=de),B===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=de),!0):!1}function Ce(B,de){let he=d,Pe=!1;if(B){he=f.get(de),he===void 0&&(he=[],f.set(de,he));let Me=B.textures;if(he.length!==Me.length||he[0]!==s.COLOR_ATTACHMENT0){for(let le=0,Be=Me.length;le<Be;le++)he[le]=s.COLOR_ATTACHMENT0+le;he.length=Me.length,Pe=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,Pe=!0);Pe&&s.drawBuffers(he)}function Fe(B){return g!==B?(s.useProgram(B),g=B,!0):!1}let st={[ss]:s.FUNC_ADD,[Qf]:s.FUNC_SUBTRACT,[ed]:s.FUNC_REVERSE_SUBTRACT};st[td]=s.MIN,st[nd]=s.MAX;let z={[id]:s.ZERO,[sd]:s.ONE,[rd]:s.SRC_COLOR,[Ba]:s.SRC_ALPHA,[hd]:s.SRC_ALPHA_SATURATE,[ld]:s.DST_COLOR,[ad]:s.DST_ALPHA,[od]:s.ONE_MINUS_SRC_COLOR,[ka]:s.ONE_MINUS_SRC_ALPHA,[ud]:s.ONE_MINUS_DST_COLOR,[cd]:s.ONE_MINUS_DST_ALPHA,[fd]:s.CONSTANT_COLOR,[dd]:s.ONE_MINUS_CONSTANT_COLOR,[pd]:s.CONSTANT_ALPHA,[md]:s.ONE_MINUS_CONSTANT_ALPHA};function tt(B,de,he,Pe,Me,le,Be,et,bt,ft){if(B===qi){b===!0&&(pe(s.BLEND),b=!1);return}if(b===!1&&(se(s.BLEND),b=!0),B!==$f){if(B!==m||ft!==T){if((p!==ss||_!==ss)&&(s.blendEquation(s.FUNC_ADD),p=ss,_=ss),ft)switch(B){case Cs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Mu:s.blendFunc(s.ONE,s.ONE);break;case Su:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Cs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Mu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Su:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}v=null,x=null,M=null,S=null,y.set(0,0,0),I=0,m=B,T=ft}return}Me=Me||de,le=le||he,Be=Be||Pe,(de!==p||Me!==_)&&(s.blendEquationSeparate(st[de],st[Me]),p=de,_=Me),(he!==v||Pe!==x||le!==M||Be!==S)&&(s.blendFuncSeparate(z[he],z[Pe],z[le],z[Be]),v=he,x=Pe,M=le,S=Be),(et.equals(y)===!1||bt!==I)&&(s.blendColor(et.r,et.g,et.b,bt),y.copy(et),I=bt),m=B,T=!1}function We(B,de){B.side===Ot?pe(s.CULL_FACE):se(s.CULL_FACE);let he=B.side===en;de&&(he=!he),_e(he),B.blending===Cs&&B.transparent===!1?tt(qi):tt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Pe=B.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Te(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?se(s.SAMPLE_ALPHA_TO_COVERAGE):pe(s.SAMPLE_ALPHA_TO_COVERAGE)}function _e(B){w!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),w=B)}function Re(B){B!==Zf?(se(s.CULL_FACE),B!==P&&(B===yu?s.cullFace(s.BACK):B===Jf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):pe(s.CULL_FACE),P=B}function je(B){B!==N&&(V&&s.lineWidth(B),N=B)}function Te(B,de,he){B?(se(s.POLYGON_OFFSET_FILL),(L!==de||U!==he)&&(s.polygonOffset(de,he),L=de,U=he)):pe(s.POLYGON_OFFSET_FILL)}function Oe(B){B?se(s.SCISSOR_TEST):pe(s.SCISSOR_TEST)}function ut(B){B===void 0&&(B=s.TEXTURE0+k-1),G!==B&&(s.activeTexture(B),G=B)}function fe(B,de,he){he===void 0&&(G===null?he=s.TEXTURE0+k-1:he=G);let Pe=ee[he];Pe===void 0&&(Pe={type:void 0,texture:void 0},ee[he]=Pe),(Pe.type!==B||Pe.texture!==de)&&(G!==he&&(s.activeTexture(he),G=he),s.bindTexture(B,de||Z[B]),Pe.type=B,Pe.texture=de)}function C(){let B=ee[G];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function A(){try{s.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function H(){try{s.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{s.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ue(){try{s.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{s.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xe(){try{s.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function me(){try{s.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ae(){try{s.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function De(){try{s.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ce(){try{s.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ye(B){Ae.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),Ae.copy(B))}function ze(B){ke.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),ke.copy(B))}function X(B,de){let he=l.get(de);he===void 0&&(he=new WeakMap,l.set(de,he));let Pe=he.get(B);Pe===void 0&&(Pe=s.getUniformBlockIndex(de,B.name),he.set(B,Pe))}function te(B,de){let Pe=l.get(de).get(B);c.get(de)!==Pe&&(s.uniformBlockBinding(de,Pe,B.__bindingPointIndex),c.set(de,Pe))}function ve(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},G=null,ee={},h={},f=new WeakMap,d=[],g=null,b=!1,m=null,p=null,v=null,x=null,_=null,M=null,S=null,y=new Ze(0,0,0),I=0,T=!1,w=null,P=null,N=null,L=null,U=null,Ae.set(0,0,s.canvas.width,s.canvas.height),ke.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:pe,bindFramebuffer:Ee,drawBuffers:Ce,useProgram:Fe,setBlending:tt,setMaterial:We,setFlipSided:_e,setCullFace:Re,setLineWidth:je,setPolygonOffset:Te,setScissorTest:Oe,activeTexture:ut,bindTexture:fe,unbindTexture:C,compressedTexImage2D:A,compressedTexImage3D:H,texImage2D:De,texImage3D:ce,updateUBOMapping:X,uniformBlockBinding:te,texStorage2D:me,texStorage3D:ae,texSubImage2D:K,texSubImage3D:ue,compressedTexSubImage2D:ne,compressedTexSubImage3D:xe,scissor:ye,viewport:ze,reset:ve}}function gy(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qe,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,A){return d?new OffscreenCanvas(C,A):_r("canvas")}function b(C,A,H){let K=1,ue=fe(C);if((ue.width>H||ue.height>H)&&(K=H/Math.max(ue.width,ue.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ne=Math.floor(K*ue.width),xe=Math.floor(K*ue.height);h===void 0&&(h=g(ne,xe));let me=A?g(ne,xe):h;return me.width=ne,me.height=xe,me.getContext("2d").drawImage(C,0,0,ne,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ne+"x"+xe+")."),me}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){s.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(C,A,H,K,ue=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ne=A;if(A===s.RED&&(H===s.FLOAT&&(ne=s.R32F),H===s.HALF_FLOAT&&(ne=s.R16F),H===s.UNSIGNED_BYTE&&(ne=s.R8)),A===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(ne=s.R8UI),H===s.UNSIGNED_SHORT&&(ne=s.R16UI),H===s.UNSIGNED_INT&&(ne=s.R32UI),H===s.BYTE&&(ne=s.R8I),H===s.SHORT&&(ne=s.R16I),H===s.INT&&(ne=s.R32I)),A===s.RG&&(H===s.FLOAT&&(ne=s.RG32F),H===s.HALF_FLOAT&&(ne=s.RG16F),H===s.UNSIGNED_BYTE&&(ne=s.RG8)),A===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(ne=s.RG8UI),H===s.UNSIGNED_SHORT&&(ne=s.RG16UI),H===s.UNSIGNED_INT&&(ne=s.RG32UI),H===s.BYTE&&(ne=s.RG8I),H===s.SHORT&&(ne=s.RG16I),H===s.INT&&(ne=s.RG32I)),A===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(ne=s.RGB8UI),H===s.UNSIGNED_SHORT&&(ne=s.RGB16UI),H===s.UNSIGNED_INT&&(ne=s.RGB32UI),H===s.BYTE&&(ne=s.RGB8I),H===s.SHORT&&(ne=s.RGB16I),H===s.INT&&(ne=s.RGB32I)),A===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(ne=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(ne=s.RGBA16UI),H===s.UNSIGNED_INT&&(ne=s.RGBA32UI),H===s.BYTE&&(ne=s.RGBA8I),H===s.SHORT&&(ne=s.RGBA16I),H===s.INT&&(ne=s.RGBA32I)),A===s.RGB&&(H===s.UNSIGNED_INT_5_9_9_9_REV&&(ne=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(ne=s.R11F_G11F_B10F)),A===s.RGBA){let xe=ue?xo:mt.getTransfer(K);H===s.FLOAT&&(ne=s.RGBA32F),H===s.HALF_FLOAT&&(ne=s.RGBA16F),H===s.UNSIGNED_BYTE&&(ne=xe===St?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(ne=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(ne=s.RGB5_A1)}return(ne===s.R16F||ne===s.R32F||ne===s.RG16F||ne===s.RG32F||ne===s.RGBA16F||ne===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(C,A){let H;return C?A===null||A===us||A===Lr?H=s.DEPTH24_STENCIL8:A===jn?H=s.DEPTH32F_STENCIL8:A===Dr&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===us||A===Lr?H=s.DEPTH_COMPONENT24:A===jn?H=s.DEPTH_COMPONENT32F:A===Dr&&(H=s.DEPTH_COMPONENT16),H}function M(C,A){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==un&&C.minFilter!==Tt?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function S(C){let A=C.target;A.removeEventListener("dispose",S),I(A),A.isVideoTexture&&u.delete(A)}function y(C){let A=C.target;A.removeEventListener("dispose",y),w(A)}function I(C){let A=n.get(C);if(A.__webglInit===void 0)return;let H=C.source,K=f.get(H);if(K){let ue=K[A.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&T(C),Object.keys(K).length===0&&f.delete(H)}n.remove(C)}function T(C){let A=n.get(C);s.deleteTexture(A.__webglTexture);let H=C.source,K=f.get(H);delete K[A.__cacheKey],o.memory.textures--}function w(C){let A=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(A.__webglFramebuffer[K]))for(let ue=0;ue<A.__webglFramebuffer[K].length;ue++)s.deleteFramebuffer(A.__webglFramebuffer[K][ue]);else s.deleteFramebuffer(A.__webglFramebuffer[K]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[K])}else{if(Array.isArray(A.__webglFramebuffer))for(let K=0;K<A.__webglFramebuffer.length;K++)s.deleteFramebuffer(A.__webglFramebuffer[K]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let K=0;K<A.__webglColorRenderbuffer.length;K++)A.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[K]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let H=C.textures;for(let K=0,ue=H.length;K<ue;K++){let ne=n.get(H[K]);ne.__webglTexture&&(s.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(H[K])}n.remove(C)}let P=0;function N(){P=0}function L(){let C=P;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),P+=1,C}function U(C){let A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function k(C,A){let H=n.get(C);if(C.isVideoTexture&&Oe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,C,A);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+A)}function V(C,A){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Z(H,C,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+A)}function F(C,A){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Z(H,C,A);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+A)}function O(C,A){let H=n.get(C);if(C.version>0&&H.__version!==C.version){se(H,C,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+A)}let G={[ai]:s.REPEAT,[mi]:s.CLAMP_TO_EDGE,[br]:s.MIRRORED_REPEAT},ee={[un]:s.NEAREST,[pc]:s.NEAREST_MIPMAP_NEAREST,[Ws]:s.NEAREST_MIPMAP_LINEAR,[Tt]:s.LINEAR,[Ir]:s.LINEAR_MIPMAP_NEAREST,[Tn]:s.LINEAR_MIPMAP_LINEAR},oe={[Dd]:s.NEVER,[Bd]:s.ALWAYS,[Ld]:s.LESS,[Fu]:s.LEQUAL,[Nd]:s.EQUAL,[Od]:s.GEQUAL,[Fd]:s.GREATER,[Ud]:s.NOTEQUAL};function re(C,A){if(A.type===jn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Tt||A.magFilter===Ir||A.magFilter===Ws||A.magFilter===Tn||A.minFilter===Tt||A.minFilter===Ir||A.minFilter===Ws||A.minFilter===Tn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,G[A.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,G[A.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,G[A.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,ee[A.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,ee[A.minFilter]),A.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,oe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===un||A.minFilter!==Ws&&A.minFilter!==Tn||A.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ae(C,A){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",S));let K=A.source,ue=f.get(K);ue===void 0&&(ue={},f.set(K,ue));let ne=U(A);if(ne!==C.__cacheKey){ue[ne]===void 0&&(ue[ne]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ue[ne].usedTimes++;let xe=ue[C.__cacheKey];xe!==void 0&&(ue[C.__cacheKey].usedTimes--,xe.usedTimes===0&&T(A)),C.__cacheKey=ne,C.__webglTexture=ue[ne].texture}return H}function ke(C,A,H){return Math.floor(Math.floor(C/H)/A)}function be(C,A,H,K){let ne=C.updateRanges;if(ne.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,H,K,A.data);else{ne.sort((ce,ye)=>ce.start-ye.start);let xe=0;for(let ce=1;ce<ne.length;ce++){let ye=ne[xe],ze=ne[ce],X=ye.start+ye.count,te=ke(ze.start,A.width,4),ve=ke(ye.start,A.width,4);ze.start<=X+1&&te===ve&&ke(ze.start+ze.count-1,A.width,4)===te?ye.count=Math.max(ye.count,ze.start+ze.count-ye.start):(++xe,ne[xe]=ze)}ne.length=xe+1;let me=s.getParameter(s.UNPACK_ROW_LENGTH),ae=s.getParameter(s.UNPACK_SKIP_PIXELS),De=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let ce=0,ye=ne.length;ce<ye;ce++){let ze=ne[ce],X=Math.floor(ze.start/4),te=Math.ceil(ze.count/4),ve=X%A.width,B=Math.floor(X/A.width),de=te,he=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ve),s.pixelStorei(s.UNPACK_SKIP_ROWS,B),t.texSubImage2D(s.TEXTURE_2D,0,ve,B,de,he,H,K,A.data)}C.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,me),s.pixelStorei(s.UNPACK_SKIP_PIXELS,ae),s.pixelStorei(s.UNPACK_SKIP_ROWS,De)}}function Z(C,A,H){let K=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(K=s.TEXTURE_3D);let ue=Ae(C,A),ne=A.source;t.bindTexture(K,C.__webglTexture,s.TEXTURE0+H);let xe=n.get(ne);if(ne.version!==xe.__version||ue===!0){t.activeTexture(s.TEXTURE0+H);let me=mt.getPrimaries(mt.workingColorSpace),ae=A.colorSpace===fi?null:mt.getPrimaries(A.colorSpace),De=A.colorSpace===fi||me===ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let ce=b(A.image,!1,i.maxTextureSize);ce=ut(A,ce);let ye=r.convert(A.format,A.colorSpace),ze=r.convert(A.type),X=x(A.internalFormat,ye,ze,A.colorSpace,A.isVideoTexture);re(K,A);let te,ve=A.mipmaps,B=A.isVideoTexture!==!0,de=xe.__version===void 0||ue===!0,he=ne.dataReady,Pe=M(A,ce);if(A.isDepthTexture)X=_(A.format===Nr,A.type),de&&(B?t.texStorage2D(s.TEXTURE_2D,1,X,ce.width,ce.height):t.texImage2D(s.TEXTURE_2D,0,X,ce.width,ce.height,0,ye,ze,null));else if(A.isDataTexture)if(ve.length>0){B&&de&&t.texStorage2D(s.TEXTURE_2D,Pe,X,ve[0].width,ve[0].height);for(let Me=0,le=ve.length;Me<le;Me++)te=ve[Me],B?he&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,te.width,te.height,ye,ze,te.data):t.texImage2D(s.TEXTURE_2D,Me,X,te.width,te.height,0,ye,ze,te.data);A.generateMipmaps=!1}else B?(de&&t.texStorage2D(s.TEXTURE_2D,Pe,X,ce.width,ce.height),he&&be(A,ce,ye,ze)):t.texImage2D(s.TEXTURE_2D,0,X,ce.width,ce.height,0,ye,ze,ce.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){B&&de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,X,ve[0].width,ve[0].height,ce.depth);for(let Me=0,le=ve.length;Me<le;Me++)if(te=ve[Me],A.format!==Hn)if(ye!==null)if(B){if(he)if(A.layerUpdates.size>0){let Be=Vu(te.width,te.height,A.format,A.type);for(let et of A.layerUpdates){let bt=te.data.subarray(et*Be/te.data.BYTES_PER_ELEMENT,(et+1)*Be/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,et,te.width,te.height,1,ye,bt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,0,te.width,te.height,ce.depth,ye,te.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Me,X,te.width,te.height,ce.depth,0,te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?he&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,0,te.width,te.height,ce.depth,ye,ze,te.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Me,X,te.width,te.height,ce.depth,0,ye,ze,te.data)}else{B&&de&&t.texStorage2D(s.TEXTURE_2D,Pe,X,ve[0].width,ve[0].height);for(let Me=0,le=ve.length;Me<le;Me++)te=ve[Me],A.format!==Hn?ye!==null?B?he&&t.compressedTexSubImage2D(s.TEXTURE_2D,Me,0,0,te.width,te.height,ye,te.data):t.compressedTexImage2D(s.TEXTURE_2D,Me,X,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?he&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,te.width,te.height,ye,ze,te.data):t.texImage2D(s.TEXTURE_2D,Me,X,te.width,te.height,0,ye,ze,te.data)}else if(A.isDataArrayTexture)if(B){if(de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,X,ce.width,ce.height,ce.depth),he)if(A.layerUpdates.size>0){let Me=Vu(ce.width,ce.height,A.format,A.type);for(let le of A.layerUpdates){let Be=ce.data.subarray(le*Me/ce.data.BYTES_PER_ELEMENT,(le+1)*Me/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,le,ce.width,ce.height,1,ye,ze,Be)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,ye,ze,ce.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,X,ce.width,ce.height,ce.depth,0,ye,ze,ce.data);else if(A.isData3DTexture)B?(de&&t.texStorage3D(s.TEXTURE_3D,Pe,X,ce.width,ce.height,ce.depth),he&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,ye,ze,ce.data)):t.texImage3D(s.TEXTURE_3D,0,X,ce.width,ce.height,ce.depth,0,ye,ze,ce.data);else if(A.isFramebufferTexture){if(de)if(B)t.texStorage2D(s.TEXTURE_2D,Pe,X,ce.width,ce.height);else{let Me=ce.width,le=ce.height;for(let Be=0;Be<Pe;Be++)t.texImage2D(s.TEXTURE_2D,Be,X,Me,le,0,ye,ze,null),Me>>=1,le>>=1}}else if(ve.length>0){if(B&&de){let Me=fe(ve[0]);t.texStorage2D(s.TEXTURE_2D,Pe,X,Me.width,Me.height)}for(let Me=0,le=ve.length;Me<le;Me++)te=ve[Me],B?he&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,ye,ze,te):t.texImage2D(s.TEXTURE_2D,Me,X,ye,ze,te);A.generateMipmaps=!1}else if(B){if(de){let Me=fe(ce);t.texStorage2D(s.TEXTURE_2D,Pe,X,Me.width,Me.height)}he&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ye,ze,ce)}else t.texImage2D(s.TEXTURE_2D,0,X,ye,ze,ce);m(A)&&p(K),xe.__version=ne.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function se(C,A,H){if(A.image.length!==6)return;let K=Ae(C,A),ue=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+H);let ne=n.get(ue);if(ue.version!==ne.__version||K===!0){t.activeTexture(s.TEXTURE0+H);let xe=mt.getPrimaries(mt.workingColorSpace),me=A.colorSpace===fi?null:mt.getPrimaries(A.colorSpace),ae=A.colorSpace===fi||xe===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let De=A.isCompressedTexture||A.image[0].isCompressedTexture,ce=A.image[0]&&A.image[0].isDataTexture,ye=[];for(let le=0;le<6;le++)!De&&!ce?ye[le]=b(A.image[le],!0,i.maxCubemapSize):ye[le]=ce?A.image[le].image:A.image[le],ye[le]=ut(A,ye[le]);let ze=ye[0],X=r.convert(A.format,A.colorSpace),te=r.convert(A.type),ve=x(A.internalFormat,X,te,A.colorSpace),B=A.isVideoTexture!==!0,de=ne.__version===void 0||K===!0,he=ue.dataReady,Pe=M(A,ze);re(s.TEXTURE_CUBE_MAP,A);let Me;if(De){B&&de&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,ve,ze.width,ze.height);for(let le=0;le<6;le++){Me=ye[le].mipmaps;for(let Be=0;Be<Me.length;Be++){let et=Me[Be];A.format!==Hn?X!==null?B?he&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,Be,0,0,et.width,et.height,X,et.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,Be,ve,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,Be,0,0,et.width,et.height,X,te,et.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,Be,ve,et.width,et.height,0,X,te,et.data)}}}else{if(Me=A.mipmaps,B&&de){Me.length>0&&Pe++;let le=fe(ye[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,ve,le.width,le.height)}for(let le=0;le<6;le++)if(ce){B?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,ye[le].width,ye[le].height,X,te,ye[le].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ve,ye[le].width,ye[le].height,0,X,te,ye[le].data);for(let Be=0;Be<Me.length;Be++){let bt=Me[Be].image[le].image;B?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,Be+1,0,0,bt.width,bt.height,X,te,bt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,Be+1,ve,bt.width,bt.height,0,X,te,bt.data)}}else{B?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,X,te,ye[le]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ve,X,te,ye[le]);for(let Be=0;Be<Me.length;Be++){let et=Me[Be];B?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,Be+1,0,0,X,te,et.image[le]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,Be+1,ve,X,te,et.image[le])}}}m(A)&&p(s.TEXTURE_CUBE_MAP),ne.__version=ue.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function pe(C,A,H,K,ue,ne){let xe=r.convert(H.format,H.colorSpace),me=r.convert(H.type),ae=x(H.internalFormat,xe,me,H.colorSpace),De=n.get(A),ce=n.get(H);if(ce.__renderTarget=A,!De.__hasExternalTextures){let ye=Math.max(1,A.width>>ne),ze=Math.max(1,A.height>>ne);ue===s.TEXTURE_3D||ue===s.TEXTURE_2D_ARRAY?t.texImage3D(ue,ne,ae,ye,ze,A.depth,0,xe,me,null):t.texImage2D(ue,ne,ae,ye,ze,0,xe,me,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),Te(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,ue,ce.__webglTexture,0,je(A)):(ue===s.TEXTURE_2D||ue>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,ue,ce.__webglTexture,ne),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ee(C,A,H){if(s.bindRenderbuffer(s.RENDERBUFFER,C),A.depthBuffer){let K=A.depthTexture,ue=K&&K.isDepthTexture?K.type:null,ne=_(A.stencilBuffer,ue),xe=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=je(A);Te(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me,ne,A.width,A.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,me,ne,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,ne,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,C)}else{let K=A.textures;for(let ue=0;ue<K.length;ue++){let ne=K[ue],xe=r.convert(ne.format,ne.colorSpace),me=r.convert(ne.type),ae=x(ne.internalFormat,xe,me,ne.colorSpace),De=je(A);H&&Te(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,De,ae,A.width,A.height):Te(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,De,ae,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,ae,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ce(C,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(A.depthTexture);K.__renderTarget=A,(!K.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),k(A.depthTexture,0);let ue=K.__webglTexture,ne=je(A);if(A.depthTexture.format===xr)Te(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ue,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ue,0);else if(A.depthTexture.format===Nr)Te(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ue,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function Fe(C){let A=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==C.depthTexture){let K=C.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),K){let ue=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,K.removeEventListener("dispose",ue)};K.addEventListener("dispose",ue),A.__depthDisposeCallback=ue}A.__boundDepthTexture=K}if(C.depthTexture&&!A.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let K=C.texture.mipmaps;K&&K.length>0?Ce(A.__webglFramebuffer[0],C):Ce(A.__webglFramebuffer,C)}else if(H){A.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[K]),A.__webglDepthbuffer[K]===void 0)A.__webglDepthbuffer[K]=s.createRenderbuffer(),Ee(A.__webglDepthbuffer[K],C,!1);else{let ue=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=A.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,ne),s.framebufferRenderbuffer(s.FRAMEBUFFER,ue,s.RENDERBUFFER,ne)}}else{let K=C.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),Ee(A.__webglDepthbuffer,C,!1);else{let ue=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ne),s.framebufferRenderbuffer(s.FRAMEBUFFER,ue,s.RENDERBUFFER,ne)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function st(C,A,H){let K=n.get(C);A!==void 0&&pe(K.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Fe(C)}function z(C){let A=C.texture,H=n.get(C),K=n.get(A);C.addEventListener("dispose",y);let ue=C.textures,ne=C.isWebGLCubeRenderTarget===!0,xe=ue.length>1;if(xe||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=A.version,o.memory.textures++),ne){H.__webglFramebuffer=[];for(let me=0;me<6;me++)if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer[me]=[];for(let ae=0;ae<A.mipmaps.length;ae++)H.__webglFramebuffer[me][ae]=s.createFramebuffer()}else H.__webglFramebuffer[me]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer=[];for(let me=0;me<A.mipmaps.length;me++)H.__webglFramebuffer[me]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(xe)for(let me=0,ae=ue.length;me<ae;me++){let De=n.get(ue[me]);De.__webglTexture===void 0&&(De.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&Te(C)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let me=0;me<ue.length;me++){let ae=ue[me];H.__webglColorRenderbuffer[me]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[me]);let De=r.convert(ae.format,ae.colorSpace),ce=r.convert(ae.type),ye=x(ae.internalFormat,De,ce,ae.colorSpace,C.isXRRenderTarget===!0),ze=je(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,ze,ye,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,H.__webglColorRenderbuffer[me])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Ee(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ne){t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),re(s.TEXTURE_CUBE_MAP,A);for(let me=0;me<6;me++)if(A.mipmaps&&A.mipmaps.length>0)for(let ae=0;ae<A.mipmaps.length;ae++)pe(H.__webglFramebuffer[me][ae],C,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,ae);else pe(H.__webglFramebuffer[me],C,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(A)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let me=0,ae=ue.length;me<ae;me++){let De=ue[me],ce=n.get(De),ye=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ye=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ye,ce.__webglTexture),re(ye,De),pe(H.__webglFramebuffer,C,De,s.COLOR_ATTACHMENT0+me,ye,0),m(De)&&p(ye)}t.unbindTexture()}else{let me=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(me=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,K.__webglTexture),re(me,A),A.mipmaps&&A.mipmaps.length>0)for(let ae=0;ae<A.mipmaps.length;ae++)pe(H.__webglFramebuffer[ae],C,A,s.COLOR_ATTACHMENT0,me,ae);else pe(H.__webglFramebuffer,C,A,s.COLOR_ATTACHMENT0,me,0);m(A)&&p(me),t.unbindTexture()}C.depthBuffer&&Fe(C)}function tt(C){let A=C.textures;for(let H=0,K=A.length;H<K;H++){let ue=A[H];if(m(ue)){let ne=v(C),xe=n.get(ue).__webglTexture;t.bindTexture(ne,xe),p(ne),t.unbindTexture()}}}let We=[],_e=[];function Re(C){if(C.samples>0){if(Te(C)===!1){let A=C.textures,H=C.width,K=C.height,ue=s.COLOR_BUFFER_BIT,ne=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=n.get(C),me=A.length>1;if(me)for(let De=0;De<A.length;De++)t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);let ae=C.texture.mipmaps;ae&&ae.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let De=0;De<A.length;De++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ue|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ue|=s.STENCIL_BUFFER_BIT)),me){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xe.__webglColorRenderbuffer[De]);let ce=n.get(A[De]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ce,0)}s.blitFramebuffer(0,0,H,K,0,0,H,K,ue,s.NEAREST),c===!0&&(We.length=0,_e.length=0,We.push(s.COLOR_ATTACHMENT0+De),C.depthBuffer&&C.resolveDepthBuffer===!1&&(We.push(ne),_e.push(ne),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,_e)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,We))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),me)for(let De=0;De<A.length;De++){t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,xe.__webglColorRenderbuffer[De]);let ce=n.get(A[De]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.TEXTURE_2D,ce,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let A=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function je(C){return Math.min(i.maxSamples,C.samples)}function Te(C){let A=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Oe(C){let A=o.render.frame;u.get(C)!==A&&(u.set(C,A),C.update())}function ut(C,A){let H=C.colorSpace,K=C.format,ue=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==hn&&H!==fi&&(mt.getTransfer(H)===St?(K!==Hn||ue!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),A}function fe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=N,this.setTexture2D=k,this.setTexture2DArray=V,this.setTexture3D=F,this.setTextureCube=O,this.rebindTextures=st,this.setupRenderTarget=z,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Te}function by(s,e){function t(n,i=fi){let r,o=mt.getTransfer(i);if(n===ui)return s.UNSIGNED_BYTE;if(n===gc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===bc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ru)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Pu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Eu)return s.BYTE;if(n===Cu)return s.SHORT;if(n===Dr)return s.UNSIGNED_SHORT;if(n===mc)return s.INT;if(n===us)return s.UNSIGNED_INT;if(n===jn)return s.FLOAT;if(n===Yn)return s.HALF_FLOAT;if(n===Iu)return s.ALPHA;if(n===Du)return s.RGB;if(n===Hn)return s.RGBA;if(n===xr)return s.DEPTH_COMPONENT;if(n===Nr)return s.DEPTH_STENCIL;if(n===hi)return s.RED;if(n===xc)return s.RED_INTEGER;if(n===Fr)return s.RG;if(n===_c)return s.RG_INTEGER;if(n===yc)return s.RGBA_INTEGER;if(n===zo||n===Ho||n===Vo||n===Go)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vc||n===Mc||n===Sc||n===wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tc||n===Ac||n===Ec)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tc||n===Ac)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ec)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Cc||n===Rc||n===Pc||n===Ic||n===Dc||n===Lc||n===Nc||n===Fc||n===Uc||n===Oc||n===Bc||n===kc||n===zc||n===Hc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ic)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vc||n===Gc||n===Wc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Vc)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xc||n===qc||n===jc||n===Yc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var xy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_y=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Po(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new zn({vertexShader:xy,fragmentShader:_y,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new Bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nh=class extends ci{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,b=typeof XRWebGLBinding<"u",m=new th,p={},v=t.getContextAttributes(),x=null,_=null,M=[],S=[],y=new qe,I=null,T=new Rt;T.viewport=new gt;let w=new Rt;w.viewport=new gt;let P=[T,w],N=new ec,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let se=M[Z];return se===void 0&&(se=new Sr,M[Z]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Z){let se=M[Z];return se===void 0&&(se=new Sr,M[Z]=se),se.getGripSpace()},this.getHand=function(Z){let se=M[Z];return se===void 0&&(se=new Sr,M[Z]=se),se.getHandSpace()};function k(Z){let se=S.indexOf(Z.inputSource);if(se===-1)return;let pe=M[se];pe!==void 0&&(pe.update(Z.inputSource,Z.frame,l||o),pe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",F);for(let Z=0;Z<M.length;Z++){let se=S[Z];se!==null&&(S[Z]=null,M[Z].disconnect(se))}L=null,U=null,m.reset();for(let Z in p)delete p[Z];e.setRenderTarget(x),d=null,f=null,h=null,i=null,_=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",V),i.addEventListener("inputsourceschange",F),v.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(y),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Ee=null,Ce=null;v.depth&&(Ce=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=v.stencil?Nr:xr,Ee=v.stencil?Lr:us);let Fe={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Fe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new _n(f.textureWidth,f.textureHeight,{format:Hn,type:ui,depthTexture:new Ro(f.textureWidth,f.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let pe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,pe),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new _n(d.framebufferWidth,d.framebufferHeight,{format:Hn,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),be.setContext(i),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(Z){for(let se=0;se<Z.removed.length;se++){let pe=Z.removed[se],Ee=S.indexOf(pe);Ee>=0&&(S[Ee]=null,M[Ee].disconnect(pe))}for(let se=0;se<Z.added.length;se++){let pe=Z.added[se],Ee=S.indexOf(pe);if(Ee===-1){for(let Fe=0;Fe<M.length;Fe++)if(Fe>=S.length){S.push(pe),Ee=Fe;break}else if(S[Fe]===null){S[Fe]=pe,Ee=Fe;break}if(Ee===-1)break}let Ce=M[Ee];Ce&&Ce.connect(pe)}}let O=new D,G=new D;function ee(Z,se,pe){O.setFromMatrixPosition(se.matrixWorld),G.setFromMatrixPosition(pe.matrixWorld);let Ee=O.distanceTo(G),Ce=se.projectionMatrix.elements,Fe=pe.projectionMatrix.elements,st=Ce[14]/(Ce[10]-1),z=Ce[14]/(Ce[10]+1),tt=(Ce[9]+1)/Ce[5],We=(Ce[9]-1)/Ce[5],_e=(Ce[8]-1)/Ce[0],Re=(Fe[8]+1)/Fe[0],je=st*_e,Te=st*Re,Oe=Ee/(-_e+Re),ut=Oe*-_e;if(se.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ut),Z.translateZ(Oe),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ce[10]===-1)Z.projectionMatrix.copy(se.projectionMatrix),Z.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let fe=st+Oe,C=z+Oe,A=je-ut,H=Te+(Ee-ut),K=tt*z/C*fe,ue=We*z/C*fe;Z.projectionMatrix.makePerspective(A,H,K,ue,fe,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function oe(Z,se){se===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(se.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let se=Z.near,pe=Z.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),N.near=w.near=T.near=se,N.far=w.far=T.far=pe,(L!==N.near||U!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),L=N.near,U=N.far),N.layers.mask=Z.layers.mask|6,T.layers.mask=N.layers.mask&3,w.layers.mask=N.layers.mask&5;let Ee=Z.parent,Ce=N.cameras;oe(N,Ee);for(let Fe=0;Fe<Ce.length;Fe++)oe(Ce[Fe],Ee);Ce.length===2?ee(N,T,w):N.projectionMatrix.copy(T.projectionMatrix),re(Z,N,Ee)};function re(Z,se,pe){pe===null?Z.matrix.copy(se.matrixWorld):(Z.matrix.copy(pe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(se.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(se.projectionMatrix),Z.projectionMatrixInverse.copy(se.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ds*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Z){return p[Z]};let Ae=null;function ke(Z,se){if(u=se.getViewerPose(l||o),g=se,u!==null){let pe=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Ee=!1;pe.length!==N.cameras.length&&(N.cameras.length=0,Ee=!0);for(let z=0;z<pe.length;z++){let tt=pe[z],We=null;if(d!==null)We=d.getViewport(tt);else{let Re=h.getViewSubImage(f,tt);We=Re.viewport,z===0&&(e.setRenderTargetTextures(_,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(_))}let _e=P[z];_e===void 0&&(_e=new Rt,_e.layers.enable(z),_e.viewport=new gt,P[z]=_e),_e.matrix.fromArray(tt.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(tt.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(We.x,We.y,We.width,We.height),z===0&&(N.matrix.copy(_e.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ee===!0&&N.cameras.push(_e)}let Ce=i.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let z=h.getDepthInformation(pe[0]);z&&z.isValid&&z.texture&&m.init(z,i.renderState)}if(Ce&&Ce.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let z=0;z<pe.length;z++){let tt=pe[z].camera;if(tt){let We=p[tt];We||(We=new Po,p[tt]=We);let _e=h.getCameraImage(tt);We.sourceTexture=_e}}}}for(let pe=0;pe<M.length;pe++){let Ee=S[pe],Ce=M[pe];Ee!==null&&Ce!==void 0&&Ce.update(Ee,se,l||o)}Ae&&Ae(Z,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}let be=new fp;be.setAnimationLoop(ke),this.setAnimationLoop=function(Z){Ae=Z},this.dispose=function(){}}},js=new li,yy=new Je;function vy(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ku(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),x=v.envMap,_=v.envMapRotation;x&&(m.envMap.value=x,js.copy(_),js.x*=-1,js.y*=-1,js.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),m.envMapRotation.value.setFromMatrix4(yy.makeRotationFromEuler(js)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function My(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,x){let _=x.program;n.uniformBlockBinding(v,_)}function l(v,x){let _=i[v.id];_===void 0&&(g(v),_=u(v),i[v.id]=_,v.addEventListener("dispose",m));let M=x.program;n.updateUBOMapping(v,M);let S=e.render.frame;r[v.id]!==S&&(f(v),r[v.id]=S)}function u(v){let x=h();v.__bindingPointIndex=x;let _=s.createBuffer(),M=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,M,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,_),_}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let x=i[v.id],_=v.uniforms,M=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let S=0,y=_.length;S<y;S++){let I=Array.isArray(_[S])?_[S]:[_[S]];for(let T=0,w=I.length;T<w;T++){let P=I[T];if(d(P,S,T,M)===!0){let N=P.__offset,L=Array.isArray(P.value)?P.value:[P.value],U=0;for(let k=0;k<L.length;k++){let V=L[k],F=b(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,N+U,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,U),U+=F.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(v,x,_,M){let S=v.value,y=x+"_"+_;if(M[y]===void 0)return typeof S=="number"||typeof S=="boolean"?M[y]=S:M[y]=S.clone(),!0;{let I=M[y];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return M[y]=S,!0}else if(I.equals(S)===!1)return I.copy(S),!0}return!1}function g(v){let x=v.uniforms,_=0,M=16;for(let y=0,I=x.length;y<I;y++){let T=Array.isArray(x[y])?x[y]:[x[y]];for(let w=0,P=T.length;w<P;w++){let N=T[w],L=Array.isArray(N.value)?N.value:[N.value];for(let U=0,k=L.length;U<k;U++){let V=L[U],F=b(V),O=_%M,G=O%F.boundary,ee=O+G;_+=G,ee!==0&&M-ee<F.storage&&(_+=M-ee),N.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=F.storage}}}let S=_%M;return S>0&&(_+=M-S),v.__size=_,v.__cache={},this}function b(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){let x=v.target;x.removeEventListener("dispose",m);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var el=class{constructor(e={}){let{canvas:t=kd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),b=new Int32Array(4),m=null,p=null,v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=zt;let S=0,y=0,I=null,T=-1,w=null,P=new gt,N=new gt,L=null,U=new Ze(0),k=0,V=t.width,F=t.height,O=1,G=null,ee=null,oe=new gt(0,0,V,F),re=new gt(0,0,V,F),Ae=!1,ke=new Er,be=!1,Z=!1,se=new Je,pe=new D,Ee=new gt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function st(){return I===null?O:1}let z=n;function tt(R,q){return t.getContext(R,q)}try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",Me,!1),z===null){let q="webgl2";if(z=tt(q,R),z===null)throw tt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let We,_e,Re,je,Te,Oe,ut,fe,C,A,H,K,ue,ne,xe,me,ae,De,ce,ye,ze,X,te,ve;function B(){We=new zx(z),We.init(),X=new by(z,We),_e=new Lx(z,We,e,X),Re=new my(z,We),_e.reversedDepthBuffer&&f&&Re.buffers.depth.setReversed(!0),je=new Gx(z),Te=new ny,Oe=new gy(z,We,Re,Te,_e,X,je),ut=new Fx(_),fe=new kx(_),C=new Kg(z),te=new Ix(z,C),A=new Hx(z,C,je,te),H=new Xx(z,A,C,je),ce=new Wx(z,_e,Oe),me=new Nx(Te),K=new ty(_,ut,fe,We,_e,te,me),ue=new vy(_,Te),ne=new sy,xe=new uy(We),De=new Px(_,ut,fe,Re,H,d,c),ae=new dy(_,H,_e),ve=new My(z,je,_e,Re),ye=new Dx(z,We,je),ze=new Vx(z,We,je),je.programs=K.programs,_.capabilities=_e,_.extensions=We,_.properties=Te,_.renderLists=ne,_.shadowMap=ae,_.state=Re,_.info=je}B();let de=new nh(_,z);this.xr=de,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let R=We.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=We.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(R){R!==void 0&&(O=R,this.setSize(V,F,!1))},this.getSize=function(R){return R.set(V,F)},this.setSize=function(R,q,Y=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=R,F=q,t.width=Math.floor(R*O),t.height=Math.floor(q*O),Y===!0&&(t.style.width=R+"px",t.style.height=q+"px"),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(V*O,F*O).floor()},this.setDrawingBufferSize=function(R,q,Y){V=R,F=q,O=Y,t.width=Math.floor(R*Y),t.height=Math.floor(q*Y),this.setViewport(0,0,R,q)},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(oe)},this.setViewport=function(R,q,Y,$){R.isVector4?oe.set(R.x,R.y,R.z,R.w):oe.set(R,q,Y,$),Re.viewport(P.copy(oe).multiplyScalar(O).round())},this.getScissor=function(R){return R.copy(re)},this.setScissor=function(R,q,Y,$){R.isVector4?re.set(R.x,R.y,R.z,R.w):re.set(R,q,Y,$),Re.scissor(N.copy(re).multiplyScalar(O).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(R){Re.setScissorTest(Ae=R)},this.setOpaqueSort=function(R){G=R},this.setTransparentSort=function(R){ee=R},this.getClearColor=function(R){return R.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,Y=!0){let $=0;if(R){let W=!1;if(I!==null){let we=I.texture.format;W=we===yc||we===_c||we===xc}if(W){let we=I.texture.type,Le=we===ui||we===us||we===Dr||we===Lr||we===gc||we===bc,He=De.getClearColor(),E=De.getClearAlpha(),j=He.r,J=He.g,ge=He.b;Le?(g[0]=j,g[1]=J,g[2]=ge,g[3]=E,z.clearBufferuiv(z.COLOR,0,g)):(b[0]=j,b[1]=J,b[2]=ge,b[3]=E,z.clearBufferiv(z.COLOR,0,b))}else $|=z.COLOR_BUFFER_BIT}q&&($|=z.DEPTH_BUFFER_BIT),Y&&($|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),De.dispose(),ne.dispose(),xe.dispose(),Te.dispose(),ut.dispose(),fe.dispose(),H.dispose(),te.dispose(),ve.dispose(),K.dispose(),de.dispose(),de.removeEventListener("sessionstart",vt),de.removeEventListener("sessionend",Vn),$n.stop()};function he(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=je.autoReset,q=ae.enabled,Y=ae.autoUpdate,$=ae.needsUpdate,W=ae.type;B(),je.autoReset=R,ae.enabled=q,ae.autoUpdate=Y,ae.needsUpdate=$,ae.type=W}function Me(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function le(R){let q=R.target;q.removeEventListener("dispose",le),Be(q)}function Be(R){et(R),Te.remove(R)}function et(R){let q=Te.get(R).programs;q!==void 0&&(q.forEach(function(Y){K.releaseProgram(Y)}),R.isShaderMaterial&&K.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,Y,$,W,we){q===null&&(q=Ce);let Le=W.isMesh&&W.matrixWorld.determinant()<0,He=Ne(R,q,Y,$,W);Re.setMaterial($,Le);let E=Y.index,j=1;if($.wireframe===!0){if(E=A.getWireframeAttribute(Y),E===void 0)return;j=2}let J=Y.drawRange,ge=Y.attributes.position,Se=J.start*j,Ve=(J.start+J.count)*j;we!==null&&(Se=Math.max(Se,we.start*j),Ve=Math.min(Ve,(we.start+we.count)*j)),E!==null?(Se=Math.max(Se,0),Ve=Math.min(Ve,E.count)):ge!=null&&(Se=Math.max(Se,0),Ve=Math.min(Ve,ge.count));let Xe=Ve-Se;if(Xe<0||Xe===1/0)return;te.setup(W,$,He,Y,E);let Qe,rt=ye;if(E!==null&&(Qe=C.get(E),rt=ze,rt.setIndex(Qe)),W.isMesh)$.wireframe===!0?(Re.setLineWidth($.wireframeLinewidth*st()),rt.setMode(z.LINES)):rt.setMode(z.TRIANGLES);else if(W.isLine){let Ie=$.linewidth;Ie===void 0&&(Ie=1),Re.setLineWidth(Ie*st()),W.isLineSegments?rt.setMode(z.LINES):W.isLineLoop?rt.setMode(z.LINE_LOOP):rt.setMode(z.LINE_STRIP)}else W.isPoints?rt.setMode(z.POINTS):W.isSprite&&rt.setMode(z.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),rt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))rt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ie=W._multiDrawStarts,dt=W._multiDrawCounts,Ke=W._multiDrawCount,Et=E?C.get(E).bytesPerElement:1,On=Te.get($).currentProgram.getUniforms();for(let cn=0;cn<Ke;cn++)On.setValue(z,"_gl_DrawID",cn),rt.render(Ie[cn]/Et,dt[cn])}else if(W.isInstancedMesh)rt.renderInstances(Se,Xe,W.count);else if(Y.isInstancedBufferGeometry){let Ie=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,dt=Math.min(Y.instanceCount,Ie);rt.renderInstances(Se,Xe,dt)}else rt.render(Se,Xe)};function bt(R,q,Y){R.transparent===!0&&R.side===Ot&&R.forceSinglePass===!1?(R.side=en,R.needsUpdate=!0,Un(R,q,Y),R.side=ln,R.needsUpdate=!0,Un(R,q,Y),R.side=Ot):Un(R,q,Y)}this.compile=function(R,q,Y=null){Y===null&&(Y=R),p=xe.get(Y),p.init(q),x.push(p),Y.traverseVisible(function(W){W.isLight&&W.layers.test(q.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),R!==Y&&R.traverseVisible(function(W){W.isLight&&W.layers.test(q.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let $=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let we=W.material;if(we)if(Array.isArray(we))for(let Le=0;Le<we.length;Le++){let He=we[Le];bt(He,Y,W),$.add(He)}else bt(we,Y,W),$.add(we)}),p=x.pop(),$},this.compileAsync=function(R,q,Y=null){let $=this.compile(R,q,Y);return new Promise(W=>{function we(){if($.forEach(function(Le){Te.get(Le).currentProgram.isReady()&&$.delete(Le)}),$.size===0){W(R);return}setTimeout(we,10)}We.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let ft=null;function Kt(R){ft&&ft(R)}function vt(){$n.stop()}function Vn(){$n.start()}let $n=new fp;$n.setAnimationLoop(Kt),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(R){ft=R,de.setAnimationLoop(R),R===null?$n.stop():$n.start()},de.addEventListener("sessionstart",vt),de.addEventListener("sessionend",Vn),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(q),q=de.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,q,I),p=xe.get(R,x.length),p.init(q),x.push(p),se.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ke.setFromProjectionMatrix(se,ri,q.reversedDepth),Z=this.localClippingEnabled,be=me.init(this.clippingPlanes,Z),m=ne.get(R,v.length),m.init(),v.push(m),de.enabled===!0&&de.isPresenting===!0){let we=_.xr.getDepthSensingMesh();we!==null&&Ji(we,q,-1/0,_.sortObjects)}Ji(R,q,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(G,ee),Fe=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Fe&&De.addToRenderList(m,R),this.info.render.frame++,be===!0&&me.beginShadows();let Y=p.state.shadowsArray;ae.render(Y,R,q),be===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,W=m.transmissive;if(p.setupLights(),q.isArrayCamera){let we=q.cameras;if(W.length>0)for(let Le=0,He=we.length;Le<He;Le++){let E=we[Le];Qn($,W,R,E)}Fe&&De.render(R);for(let Le=0,He=we.length;Le<He;Le++){let E=we[Le];Ci(m,R,E,E.viewport)}}else W.length>0&&Qn($,W,R,q),Fe&&De.render(R),Ci(m,R,q);I!==null&&y===0&&(Oe.updateMultisampleRenderTarget(I),Oe.updateRenderTargetMipmap(I)),R.isScene===!0&&R.onAfterRender(_,R,q),te.resetDefaultState(),T=-1,w=null,x.pop(),x.length>0?(p=x[x.length-1],be===!0&&me.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Ji(R,q,Y,$){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ke.intersectsSprite(R)){$&&Ee.setFromMatrixPosition(R.matrixWorld).applyMatrix4(se);let Le=H.update(R),He=R.material;He.visible&&m.push(R,Le,He,Y,Ee.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ke.intersectsObject(R))){let Le=H.update(R),He=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ee.copy(R.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Ee.copy(Le.boundingSphere.center)),Ee.applyMatrix4(R.matrixWorld).applyMatrix4(se)),Array.isArray(He)){let E=Le.groups;for(let j=0,J=E.length;j<J;j++){let ge=E[j],Se=He[ge.materialIndex];Se&&Se.visible&&m.push(R,Le,Se,Y,Ee.z,ge)}}else He.visible&&m.push(R,Le,He,Y,Ee.z,null)}}let we=R.children;for(let Le=0,He=we.length;Le<He;Le++)Ji(we[Le],q,Y,$)}function Ci(R,q,Y,$){let W=R.opaque,we=R.transmissive,Le=R.transparent;p.setupLightsView(Y),be===!0&&me.setGlobalState(_.clippingPlanes,Y),$&&Re.viewport(P.copy($)),W.length>0&&ei(W,q,Y),we.length>0&&ei(we,q,Y),Le.length>0&&ei(Le,q,Y),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function Qn(R,q,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new _n(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?Yn:ui,minFilter:Tn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let we=p.state.transmissionRenderTarget[$.id],Le=$.viewport||P;we.setSize(Le.z*_.transmissionResolutionScale,Le.w*_.transmissionResolutionScale);let He=_.getRenderTarget(),E=_.getActiveCubeFace(),j=_.getActiveMipmapLevel();_.setRenderTarget(we),_.getClearColor(U),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear(),Fe&&De.render(Y);let J=_.toneMapping;_.toneMapping=ji;let ge=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),be===!0&&me.setGlobalState(_.clippingPlanes,$),ei(R,Y,$),Oe.updateMultisampleRenderTarget(we),Oe.updateRenderTargetMipmap(we),We.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Ve=0,Xe=q.length;Ve<Xe;Ve++){let Qe=q[Ve],rt=Qe.object,Ie=Qe.geometry,dt=Qe.material,Ke=Qe.group;if(dt.side===Ot&&rt.layers.test($.layers)){let Et=dt.side;dt.side=en,dt.needsUpdate=!0,Ri(rt,Y,$,Ie,dt,Ke),dt.side=Et,dt.needsUpdate=!0,Se=!0}}Se===!0&&(Oe.updateMultisampleRenderTarget(we),Oe.updateRenderTargetMipmap(we))}_.setRenderTarget(He,E,j),_.setClearColor(U,k),ge!==void 0&&($.viewport=ge),_.toneMapping=J}function ei(R,q,Y){let $=q.isScene===!0?q.overrideMaterial:null;for(let W=0,we=R.length;W<we;W++){let Le=R[W],He=Le.object,E=Le.geometry,j=Le.group,J=Le.material;J.allowOverride===!0&&$!==null&&(J=$),He.layers.test(Y.layers)&&Ri(He,q,Y,E,J,j)}}function Ri(R,q,Y,$,W,we){R.onBeforeRender(_,q,Y,$,W,we),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(_,q,Y,$,R,we),W.transparent===!0&&W.side===Ot&&W.forceSinglePass===!1?(W.side=en,W.needsUpdate=!0,_.renderBufferDirect(Y,q,$,W,R,we),W.side=ln,W.needsUpdate=!0,_.renderBufferDirect(Y,q,$,W,R,we),W.side=Ot):_.renderBufferDirect(Y,q,$,W,R,we),R.onAfterRender(_,q,Y,$,W,we)}function Un(R,q,Y){q.isScene!==!0&&(q=Ce);let $=Te.get(R),W=p.state.lights,we=p.state.shadowsArray,Le=W.state.version,He=K.getParameters(R,W.state,we,q,Y),E=K.getProgramCacheKey(He),j=$.programs;$.environment=R.isMeshStandardMaterial?q.environment:null,$.fog=q.fog,$.envMap=(R.isMeshStandardMaterial?fe:ut).get(R.envMap||$.environment),$.envMapRotation=$.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,j===void 0&&(R.addEventListener("dispose",le),j=new Map,$.programs=j);let J=j.get(E);if(J!==void 0){if($.currentProgram===J&&$.lightsStateVersion===Le)return Ye(R,He),J}else He.uniforms=K.getUniforms(R),R.onBeforeCompile(He,_),J=K.acquireProgram(He,E),j.set(E,J),$.uniforms=He.uniforms;let ge=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ge.clippingPlanes=me.uniform),Ye(R,He),$.needsLights=ct(R),$.lightsStateVersion=Le,$.needsLights&&(ge.ambientLightColor.value=W.state.ambient,ge.lightProbe.value=W.state.probe,ge.directionalLights.value=W.state.directional,ge.directionalLightShadows.value=W.state.directionalShadow,ge.spotLights.value=W.state.spot,ge.spotLightShadows.value=W.state.spotShadow,ge.rectAreaLights.value=W.state.rectArea,ge.ltc_1.value=W.state.rectAreaLTC1,ge.ltc_2.value=W.state.rectAreaLTC2,ge.pointLights.value=W.state.point,ge.pointLightShadows.value=W.state.pointShadow,ge.hemisphereLights.value=W.state.hemi,ge.directionalShadowMap.value=W.state.directionalShadowMap,ge.directionalShadowMatrix.value=W.state.directionalShadowMatrix,ge.spotShadowMap.value=W.state.spotShadowMap,ge.spotLightMatrix.value=W.state.spotLightMatrix,ge.spotLightMap.value=W.state.spotLightMap,ge.pointShadowMap.value=W.state.pointShadowMap,ge.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=J,$.uniformsList=null,J}function Q(R){if(R.uniformsList===null){let q=R.currentProgram.getUniforms();R.uniformsList=kr.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function Ye(R,q){let Y=Te.get(R);Y.outputColorSpace=q.outputColorSpace,Y.batching=q.batching,Y.batchingColor=q.batchingColor,Y.instancing=q.instancing,Y.instancingColor=q.instancingColor,Y.instancingMorph=q.instancingMorph,Y.skinning=q.skinning,Y.morphTargets=q.morphTargets,Y.morphNormals=q.morphNormals,Y.morphColors=q.morphColors,Y.morphTargetsCount=q.morphTargetsCount,Y.numClippingPlanes=q.numClippingPlanes,Y.numIntersection=q.numClipIntersection,Y.vertexAlphas=q.vertexAlphas,Y.vertexTangents=q.vertexTangents,Y.toneMapping=q.toneMapping}function Ne(R,q,Y,$,W){q.isScene!==!0&&(q=Ce),Oe.resetTextureUnits();let we=q.fog,Le=$.isMeshStandardMaterial?q.environment:null,He=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:hn,E=($.isMeshStandardMaterial?fe:ut).get($.envMap||Le),j=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,J=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),ge=!!Y.morphAttributes.position,Se=!!Y.morphAttributes.normal,Ve=!!Y.morphAttributes.color,Xe=ji;$.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Xe=_.toneMapping);let Qe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,rt=Qe!==void 0?Qe.length:0,Ie=Te.get($),dt=p.state.lights;if(be===!0&&(Z===!0||R!==w)){let Mn=R===w&&$.id===T;me.setState($,R,Mn)}let Ke=!1;$.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==dt.state.version||Ie.outputColorSpace!==He||W.isBatchedMesh&&Ie.batching===!1||!W.isBatchedMesh&&Ie.batching===!0||W.isBatchedMesh&&Ie.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ie.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ie.instancing===!1||!W.isInstancedMesh&&Ie.instancing===!0||W.isSkinnedMesh&&Ie.skinning===!1||!W.isSkinnedMesh&&Ie.skinning===!0||W.isInstancedMesh&&Ie.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ie.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ie.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ie.instancingMorph===!1&&W.morphTexture!==null||Ie.envMap!==E||$.fog===!0&&Ie.fog!==we||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==me.numPlanes||Ie.numIntersection!==me.numIntersection)||Ie.vertexAlphas!==j||Ie.vertexTangents!==J||Ie.morphTargets!==ge||Ie.morphNormals!==Se||Ie.morphColors!==Ve||Ie.toneMapping!==Xe||Ie.morphTargetsCount!==rt)&&(Ke=!0):(Ke=!0,Ie.__version=$.version);let Et=Ie.currentProgram;Ke===!0&&(Et=Un($,q,W));let On=!1,cn=!1,_s=!1,kt=Et.getUniforms(),Gn=Ie.uniforms;if(Re.useProgram(Et.program)&&(On=!0,cn=!0,_s=!0),$.id!==T&&(T=$.id,cn=!0),On||w!==R){Re.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),kt.setValue(z,"projectionMatrix",R.projectionMatrix),kt.setValue(z,"viewMatrix",R.matrixWorldInverse);let En=kt.map.cameraPosition;En!==void 0&&En.setValue(z,pe.setFromMatrixPosition(R.matrixWorld)),_e.logarithmicDepthBuffer&&kt.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&kt.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,cn=!0,_s=!0)}if(W.isSkinnedMesh){kt.setOptional(z,W,"bindMatrix"),kt.setOptional(z,W,"bindMatrixInverse");let Mn=W.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),kt.setValue(z,"boneTexture",Mn.boneTexture,Oe))}W.isBatchedMesh&&(kt.setOptional(z,W,"batchingTexture"),kt.setValue(z,"batchingTexture",W._matricesTexture,Oe),kt.setOptional(z,W,"batchingIdTexture"),kt.setValue(z,"batchingIdTexture",W._indirectTexture,Oe),kt.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&kt.setValue(z,"batchingColorTexture",W._colorsTexture,Oe));let Wn=Y.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&ce.update(W,Y,Et),(cn||Ie.receiveShadow!==W.receiveShadow)&&(Ie.receiveShadow=W.receiveShadow,kt.setValue(z,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Gn.envMap.value=E,Gn.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&q.environment!==null&&(Gn.envMapIntensity.value=q.environmentIntensity),cn&&(kt.setValue(z,"toneMappingExposure",_.toneMappingExposure),Ie.needsLights&&it(Gn,_s),we&&$.fog===!0&&ue.refreshFogUniforms(Gn,we),ue.refreshMaterialUniforms(Gn,$,O,F,p.state.transmissionRenderTarget[R.id]),kr.upload(z,Q(Ie),Gn,Oe)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(kr.upload(z,Q(Ie),Gn,Oe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&kt.setValue(z,"center",W.center),kt.setValue(z,"modelViewMatrix",W.modelViewMatrix),kt.setValue(z,"normalMatrix",W.normalMatrix),kt.setValue(z,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Mn=$.uniformsGroups;for(let En=0,Ul=Mn.length;En<Ul;En++){let ys=Mn[En];ve.update(ys,Et),ve.bind(ys,Et)}}return Et}function it(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function ct(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(R,q,Y){let $=Te.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Te.get(R.texture).__webglTexture=q,Te.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Y,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){let Y=Te.get(R);Y.__webglFramebuffer=q,Y.__useDefaultFramebuffer=q===void 0};let nt=z.createFramebuffer();this.setRenderTarget=function(R,q=0,Y=0){I=R,S=q,y=Y;let $=!0,W=null,we=!1,Le=!1;if(R){let E=Te.get(R);if(E.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(z.FRAMEBUFFER,null),$=!1;else if(E.__webglFramebuffer===void 0)Oe.setupRenderTarget(R);else if(E.__hasExternalTextures)Oe.rebindTextures(R,Te.get(R.texture).__webglTexture,Te.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ge=R.depthTexture;if(E.__boundDepthTexture!==ge){if(ge!==null&&Te.has(ge)&&(R.width!==ge.image.width||R.height!==ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(R)}}let j=R.texture;(j.isData3DTexture||j.isDataArrayTexture||j.isCompressedArrayTexture)&&(Le=!0);let J=Te.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(J[q])?W=J[q][Y]:W=J[q],we=!0):R.samples>0&&Oe.useMultisampledRTT(R)===!1?W=Te.get(R).__webglMultisampledFramebuffer:Array.isArray(J)?W=J[Y]:W=J,P.copy(R.viewport),N.copy(R.scissor),L=R.scissorTest}else P.copy(oe).multiplyScalar(O).floor(),N.copy(re).multiplyScalar(O).floor(),L=Ae;if(Y!==0&&(W=nt),Re.bindFramebuffer(z.FRAMEBUFFER,W)&&$&&Re.drawBuffers(R,W),Re.viewport(P),Re.scissor(N),Re.setScissorTest(L),we){let E=Te.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+q,E.__webglTexture,Y)}else if(Le){let E=q;for(let j=0;j<R.textures.length;j++){let J=Te.get(R.textures[j]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+j,J.__webglTexture,Y,E)}}else if(R!==null&&Y!==0){let E=Te.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,E.__webglTexture,Y)}T=-1},this.readRenderTargetPixels=function(R,q,Y,$,W,we,Le,He=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let E=Te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Le!==void 0&&(E=E[Le]),E){Re.bindFramebuffer(z.FRAMEBUFFER,E);try{let j=R.textures[He],J=j.format,ge=j.type;if(!_e.textureFormatReadable(J)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_e.textureTypeReadable(ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-$&&Y>=0&&Y<=R.height-W&&(R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+He),z.readPixels(q,Y,$,W,X.convert(J),X.convert(ge),we))}finally{let j=I!==null?Te.get(I).__webglFramebuffer:null;Re.bindFramebuffer(z.FRAMEBUFFER,j)}}},this.readRenderTargetPixelsAsync=async function(R,q,Y,$,W,we,Le,He=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let E=Te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Le!==void 0&&(E=E[Le]),E)if(q>=0&&q<=R.width-$&&Y>=0&&Y<=R.height-W){Re.bindFramebuffer(z.FRAMEBUFFER,E);let j=R.textures[He],J=j.format,ge=j.type;if(!_e.textureFormatReadable(J))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_e.textureTypeReadable(ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Se),z.bufferData(z.PIXEL_PACK_BUFFER,we.byteLength,z.STREAM_READ),R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+He),z.readPixels(q,Y,$,W,X.convert(J),X.convert(ge),0);let Ve=I!==null?Te.get(I).__webglFramebuffer:null;Re.bindFramebuffer(z.FRAMEBUFFER,Ve);let Xe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await zd(z,Xe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Se),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,we),z.deleteBuffer(Se),z.deleteSync(Xe),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,Y=0){let $=Math.pow(2,-Y),W=Math.floor(R.image.width*$),we=Math.floor(R.image.height*$),Le=q!==null?q.x:0,He=q!==null?q.y:0;Oe.setTexture2D(R,0),z.copyTexSubImage2D(z.TEXTURE_2D,Y,0,0,Le,He,W,we),Re.unbindTexture()};let $e=z.createFramebuffer(),ht=z.createFramebuffer();this.copyTextureToTexture=function(R,q,Y=null,$=null,W=0,we=null){we===null&&(W!==0?(yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),we=W,W=0):we=0);let Le,He,E,j,J,ge,Se,Ve,Xe,Qe=R.isCompressedTexture?R.mipmaps[we]:R.image;if(Y!==null)Le=Y.max.x-Y.min.x,He=Y.max.y-Y.min.y,E=Y.isBox3?Y.max.z-Y.min.z:1,j=Y.min.x,J=Y.min.y,ge=Y.isBox3?Y.min.z:0;else{let Wn=Math.pow(2,-W);Le=Math.floor(Qe.width*Wn),He=Math.floor(Qe.height*Wn),R.isDataArrayTexture?E=Qe.depth:R.isData3DTexture?E=Math.floor(Qe.depth*Wn):E=1,j=0,J=0,ge=0}$!==null?(Se=$.x,Ve=$.y,Xe=$.z):(Se=0,Ve=0,Xe=0);let rt=X.convert(q.format),Ie=X.convert(q.type),dt;q.isData3DTexture?(Oe.setTexture3D(q,0),dt=z.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Oe.setTexture2DArray(q,0),dt=z.TEXTURE_2D_ARRAY):(Oe.setTexture2D(q,0),dt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,q.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,q.unpackAlignment);let Ke=z.getParameter(z.UNPACK_ROW_LENGTH),Et=z.getParameter(z.UNPACK_IMAGE_HEIGHT),On=z.getParameter(z.UNPACK_SKIP_PIXELS),cn=z.getParameter(z.UNPACK_SKIP_ROWS),_s=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Qe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Qe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,j),z.pixelStorei(z.UNPACK_SKIP_ROWS,J),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ge);let kt=R.isDataArrayTexture||R.isData3DTexture,Gn=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){let Wn=Te.get(R),Mn=Te.get(q),En=Te.get(Wn.__renderTarget),Ul=Te.get(Mn.__renderTarget);Re.bindFramebuffer(z.READ_FRAMEBUFFER,En.__webglFramebuffer),Re.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ul.__webglFramebuffer);for(let ys=0;ys<E;ys++)kt&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Te.get(R).__webglTexture,W,ge+ys),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Te.get(q).__webglTexture,we,Xe+ys)),z.blitFramebuffer(j,J,Le,He,Se,Ve,Le,He,z.DEPTH_BUFFER_BIT,z.NEAREST);Re.bindFramebuffer(z.READ_FRAMEBUFFER,null),Re.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||Te.has(R)){let Wn=Te.get(R),Mn=Te.get(q);Re.bindFramebuffer(z.READ_FRAMEBUFFER,$e),Re.bindFramebuffer(z.DRAW_FRAMEBUFFER,ht);for(let En=0;En<E;En++)kt?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wn.__webglTexture,W,ge+En):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Wn.__webglTexture,W),Gn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Mn.__webglTexture,we,Xe+En):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Mn.__webglTexture,we),W!==0?z.blitFramebuffer(j,J,Le,He,Se,Ve,Le,He,z.COLOR_BUFFER_BIT,z.NEAREST):Gn?z.copyTexSubImage3D(dt,we,Se,Ve,Xe+En,j,J,Le,He):z.copyTexSubImage2D(dt,we,Se,Ve,j,J,Le,He);Re.bindFramebuffer(z.READ_FRAMEBUFFER,null),Re.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Gn?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(dt,we,Se,Ve,Xe,Le,He,E,rt,Ie,Qe.data):q.isCompressedArrayTexture?z.compressedTexSubImage3D(dt,we,Se,Ve,Xe,Le,He,E,rt,Qe.data):z.texSubImage3D(dt,we,Se,Ve,Xe,Le,He,E,rt,Ie,Qe):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,we,Se,Ve,Le,He,rt,Ie,Qe.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,we,Se,Ve,Qe.width,Qe.height,rt,Qe.data):z.texSubImage2D(z.TEXTURE_2D,we,Se,Ve,Le,He,rt,Ie,Qe);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ke),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Et),z.pixelStorei(z.UNPACK_SKIP_PIXELS,On),z.pixelStorei(z.UNPACK_SKIP_ROWS,cn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,_s),we===0&&q.generateMipmaps&&z.generateMipmap(dt),Re.unbindTexture()},this.initRenderTarget=function(R){Te.get(R).__webglFramebuffer===void 0&&Oe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Oe.setTextureCube(R,0):R.isData3DTexture?Oe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Oe.setTexture2DArray(R,0):Oe.setTexture2D(R,0),Re.unbindTexture()},this.resetState=function(){S=0,y=0,I=null,Re.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var bp={type:"change"},rh={type:"start"},_p={type:"end"},il=new qn,xp=new Ft,Sy=Math.cos(70*Pt.DEG2RAD),sn=new D,Dn=2*Math.PI,It={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},sh=1e-6,Vr=class extends Bo{constructor(e,t=null){super(e,t),this.state=It.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:cs.ROTATE,MIDDLE:cs.DOLLY,RIGHT:cs.PAN},this.touches={ONE:ls.ROTATE,TWO:ls.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Wt,this._lastTargetPosition=new D,this._quat=new Wt().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Pr,this._sphericalDelta=new Pr,this._scale=1,this._panOffset=new D,this._rotateStart=new qe,this._rotateEnd=new qe,this._rotateDelta=new qe,this._panStart=new qe,this._panEnd=new qe,this._panDelta=new qe,this._dollyStart=new qe,this._dollyEnd=new qe,this._dollyDelta=new qe,this._dollyDirection=new D,this._mouse=new qe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ty.bind(this),this._onPointerDown=wy.bind(this),this._onPointerUp=Ay.bind(this),this._onContextMenu=Ly.bind(this),this._onMouseWheel=Ry.bind(this),this._onKeyDown=Py.bind(this),this._onTouchStart=Iy.bind(this),this._onTouchMove=Dy.bind(this),this._onMouseDown=Ey.bind(this),this._onMouseMove=Cy.bind(this),this._interceptControlDown=Ny.bind(this),this._interceptControlUp=Fy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(bp),this.update(),this.state=It.NONE}update(e=null){let t=this.object.position;sn.copy(t).sub(this.target),sn.applyQuaternion(this._quat),this._spherical.setFromVector3(sn),this.autoRotate&&this.state===It.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Dn:n>Math.PI&&(n-=Dn),i<-Math.PI?i+=Dn:i>Math.PI&&(i-=Dn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(sn.setFromSpherical(this._spherical),sn.applyQuaternion(this._quatInverse),t.copy(this.target).add(sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=sn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new D(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(il.origin.copy(this.object.position),il.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(il.direction))<Sy?this.object.lookAt(this.target):(xp.setFromNormalAndCoplanarPoint(this.object.up,this.target),il.intersectPlane(xp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>sh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>sh||this._lastTargetPosition.distanceToSquared(this.target)>sh?(this.dispatchEvent(bp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Dn/60*this.autoRotateSpeed*e:Dn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){sn.setFromMatrixColumn(t,0),sn.multiplyScalar(-e),this._panOffset.add(sn)}_panUp(e,t){this.screenSpacePanning===!0?sn.setFromMatrixColumn(t,1):(sn.setFromMatrixColumn(t,0),sn.crossVectors(this.object.up,sn)),sn.multiplyScalar(e),this._panOffset.add(sn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;sn.copy(i).sub(this.target);let r=sn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new qe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function wy(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Ty(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Ay(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_p),this.state=It.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Ey(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case cs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=It.DOLLY;break;case cs.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=It.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=It.ROTATE}break;case cs.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=It.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=It.PAN}break;default:this.state=It.NONE}this.state!==It.NONE&&this.dispatchEvent(rh)}function Cy(s){switch(this.state){case It.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case It.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case It.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Ry(s){this.enabled===!1||this.enableZoom===!1||this.state!==It.NONE||(s.preventDefault(),this.dispatchEvent(rh),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(_p))}function Py(s){this.enabled!==!1&&this._handleKeyDown(s)}function Iy(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case ls.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=It.TOUCH_ROTATE;break;case ls.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=It.TOUCH_PAN;break;default:this.state=It.NONE}break;case 2:switch(this.touches.TWO){case ls.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=It.TOUCH_DOLLY_PAN;break;case ls.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=It.TOUCH_DOLLY_ROTATE;break;default:this.state=It.NONE}break;default:this.state=It.NONE}this.state!==It.NONE&&this.dispatchEvent(rh)}function Dy(s){switch(this._trackPointer(s),this.state){case It.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case It.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case It.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case It.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=It.NONE}}function Ly(s){this.enabled!==!1&&s.preventDefault()}function Ny(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Fy(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var sl=[[205,184,254],[-14,4,14]];function yp(s,e){let t=document.getElementById("openingView"),n=s.domElement;t.append(n);let i=new rs,r=new Rt(43,1,1,1600);i.background=new Ze("#d5e2e4"),i.fog=new Ls("#d5e2e4",85e-5),r.position.fromArray(sl[0]);let o=new Vr(r,n);o.target.fromArray(sl[1]),o.update(),o.minDistance=70,o.maxDistance=720,o.maxPolarAngle=Math.PI*.47,o.enablePan=!1;let a=!1,c=!1;function l(){!c&&!document.hidden&&s.render(i,r)}function u(){r.aspect=t.clientWidth/Math.max(1,t.clientHeight),r.updateProjectionMatrix(),s.setSize(t.clientWidth,t.clientHeight,!1),l()}return e.then(({scene:h})=>{c||(i.add(h),u(),document.getElementById("loading").classList.add("overviewReady"),document.getElementById("overviewHint").hidden=!1,performance.mark("campus-overview-ready"))},()=>{}),o.addEventListener("start",()=>{a=!0}),o.addEventListener("change",l),addEventListener("resize",u),()=>{c=!0;let h=a?[r.position.toArray(),o.target.toArray()]:null;return removeEventListener("resize",u),o.dispose(),document.querySelector("main").prepend(n),h}}var Uy=[{center:new D(-69,8,65),normal:new D(.7339,0,-.67926),offset:-95.8,reach:64},{center:new D(22,8,-75),normal:new D(-.9958,0,-.0911),offset:-15.1,reach:89}];function vp(s){let{renderer:e,scene:t,camera:n,climate:i}=s,r=i.uniforms,o=!1,a=new _n(640,360,{type:Yn,minFilter:Tn,generateMipmaps:!0}),c=new Rt,l=new D,u=new D,h=new Ft,f=0,d=null;return g=>{o&&s.level==="low"&&(a.dispose(),o=!1),n.getWorldDirection(l);let b=s.level==="low"?null:Uy.find(y=>n.position.distanceTo(y.center)<y.reach&&y.normal.dot(n.position)>y.offset+.6&&l.dot(y.normal)<-.14);if(!b){r.facadeMix.value=0,d=null;return}if(f-=g,d===b&&f>0)return;f=s.level==="high"?.085:.15,d=b;let m=s.level==="high"?768:512,p=Math.max(1,Math.min(896,Math.round(m/n.aspect)));(a.width!==m||a.height!==p)&&a.setSize(m,p);let{normal:v,offset:x}=b;c.position.copy(n.position).addScaledVector(v,-2*(v.dot(n.position)-x)),c.up.copy(u.set(0,1,0).applyQuaternion(n.quaternion).reflect(v)),c.lookAt(l.reflect(v).add(c.position)),c.near=n.near,c.far=n.far,c.fov=n.fov,c.aspect=n.aspect,c._reversedDepth=n.reversedDepth,c.updateProjectionMatrix(),c.updateMatrixWorld();let _=e.getRenderTarget(),M=e.clippingPlanes[0],S=e.shadowMap.needsUpdate;h.copy(M),M.set(v,-x-.05),r.facadeMix.value=0,r.facadeMap.value=null,e.shadowMap.needsUpdate=!1;try{o=!0,e.setRenderTarget(a),e.render(t,c),r.facadeMatrix.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),r.facadePlane.value.set(v.x,0,v.z,-x)}finally{e.setRenderTarget(_),M.copy(h),e.shadowMap.needsUpdate=S,r.facadeMap.value=a.texture}r.facadeMix.value=1}}function Mp(s){let{renderer:e,camera:t,scene:n,climate:i}=s,r=i.uniforms,o=!1,a=new _n(448,252,{type:Yn,minFilter:Tt,magFilter:Tt}),c=new Rt,l=new D,u=new D,h=new D(0,1,0),f=new Ft(h.clone(),3e3);e.clippingPlanes=[f],r.floorImage.value=a.texture;let d=0,g=-1e3;return b=>{o&&s.level==="low"&&(a.dispose(),o=!1);let{x:m,y:p,z:v}=t.position,x=null;m>-122&&m<-37&&v>54&&v<130&&p<3.45&&(x=.205);let _=m+43.89,M=106.9-v,S=-.69044*_+.72339*M,y=-.72339*_-.69044*M;if(S>-3&&S<28&&y>-2.7&&y<17&&p>.21&&p<7&&(x=.085),m>-108&&m<-46&&v>-31&&v<2&&p<3.45&&(x=.18),m>22&&m<106&&v>64&&v<111&&p>.4&&p<13&&(x=p>9.05?8.66:p>4.78?4.38:.16),m>-45&&m<45&&v>132&&v<196&&p<3.5&&(x=.18),x===null||p<x+.12||s.level==="low"){r.floorAmount.value=0,d=0;return}if(d-=b,d>0&&g===x)return;d=s.level==="high"?.082:.13,g=x;let I=s.level==="high"?640:448,T=Math.max(1,Math.min(896,Math.round(I/t.aspect)));(a.width!==I||a.height!==T)&&a.setSize(I,T),t.updateMatrixWorld(),c.position.copy(t.position),c.position.y=2*x-p,c.up.copy(u.set(0,1,0).applyQuaternion(t.quaternion).reflect(h)),c.lookAt(l.set(0,0,-1).applyQuaternion(t.quaternion).reflect(h).add(c.position)),c.near=t.near,c.far=t.far,c.fov=t.fov,c.aspect=t.aspect,c._reversedDepth=t.reversedDepth,c.updateProjectionMatrix(),c.updateMatrixWorld();let w=e.getRenderTarget();f.constant=-x-.027,r.floorAmount.value=0,r.floorImage.value=null;let P=e.shadowMap.needsUpdate;e.shadowMap.needsUpdate=!1;try{o=!0,e.setRenderTarget(a),e.render(n,c),r.floorProjection.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),r.floorHeight.value=x}finally{e.shadowMap.needsUpdate=P,f.constant=3e3,e.setRenderTarget(w),r.floorImage.value=a.texture}r.floorAmount.value=1}}var jo=0,Sp,rl=()=>document.getElementById("sceneTransition");function Gr(){++jo,clearTimeout(Sp),rl().hidden=!0,rl().querySelector("nav").hidden=!0}function Wr(s,e,t){Gr();let n=jo,i=rl();i.dataset.kind=s,i.querySelector("strong").textContent=e,i.querySelector("span").textContent=t,Sp=setTimeout(()=>{n===jo&&(i.hidden=!1)},180);let r=()=>{n===jo&&Gr()};return r.progress=(o,a)=>{n===jo&&(i.querySelector("span").textContent=t+"\u3000"+o+" / "+a)},r}function wp(s,e){Gr();let t=rl(),n=t.querySelector("nav");t.dataset.kind="chapter",t.querySelector("strong").textContent=s,t.querySelector("span").textContent="\u8D44\u6E90\u8F7D\u5165\u4E2D\u65AD\uFF0C\u53EF\u91CD\u65B0\u8FDE\u63A5\u3002";let[i,r]=n.querySelectorAll("button");i.onclick=e,r.onclick=Gr,n.hidden=!1,t.hidden=!1}async function Tp(s,e,t){let[n,i]=await Promise.all([e.loadAsync("turf.glb"),fetch("\u8349\u576A\u70B9\u4F4D.bin").then(g=>{if(!g.ok)throw Error("\u8349\u576A\u70B9\u4F4D");return g.arrayBuffer()})]),r=new Float32Array(i),o=new Map,a=12,c={value:21},l=new yt,u=[];n.scene.traverse(g=>{g.isMesh&&(u[Number(g.name.match(/(\d+)$/)[1])]=g)});for(let g of u){let b=g.material;b.side=Ot,b.roughness=.89,b.onBeforeCompile=m=>{Object.assign(m.uniforms,{swardRange:c,swardField:t.swardField,eGrass:t.eGrass,eClock:t.eClock,eWind:t.eWind}),m.vertexShader=`uniform float swardRange,eClock,eWind;varying float bladeHeight;varying vec2 rootUV;
`+m.vertexShader,m.vertexShader=m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    vec3 root=instanceMatrix[3].xyz;
    rootUV=vec2(root.x,-root.z)/42.;
    float fade=1.-smoothstep(swardRange*.65,swardRange,distance(cameraPosition,root));
    bladeHeight=smoothstep(.0,.07,position.y);
    transformed.y*=fade;
    transformed.x+=.005*eWind*sin(eClock*1.28+root.x*.6+root.z*.4)*bladeHeight*fade;
    transformed.xz*=.45+.55*fade;`),m.fragmentShader=`uniform sampler2D swardField;uniform vec3 eGrass;varying float bladeHeight;varying vec2 rootUV;
`+m.fragmentShader,m.fragmentShader=m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float vigor=smoothstep(.24,.75,texture2D(swardField,rootUV).r);
    diffuseColor.rgb*=eGrass*mix(.57,1.12,bladeHeight)*mix(vec3(.52,.68,.46),vec3(1.49,1.16,.87),vigor);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
    reflectedLight.indirectDiffuse+=.055*bladeHeight*diffuseColor.rgb;`)}}for(let g=0;g<r.length;g+=6){let b=r[g],m=r[g+2],p=r[g+5],v=Math.floor(b/a),x=Math.floor(m/a),_=v+","+x+","+p;o.has(_)||o.set(_,{x:(v+.5)*a,z:(x+.5)*a,kind:p,indices:[]}),o.get(_).indices.push(g)}let h=new Ut;h.name="\u8FD1\u666F\u4FEE\u526A\u8349\u53F6",s.add(h);for(let g of o.values()){let b=u[g.kind],m=new Rn(b.geometry,b.material,g.indices.length);g.indices.forEach((p,v)=>{l.position.set(r[p],r[p+1]-.001,r[p+2]),l.rotation.y=-r[p+3],l.scale.setScalar(r[p+4]),l.updateMatrix(),m.setMatrixAt(v,l.matrix)}),m.computeBoundingSphere(),m.receiveShadow=!0,m.visible=!1,h.add(m),g.mesh=m,delete g.indices}let f=-1,d=0;return(g,b,m,p)=>{d+=g;let v={low:13,mid:21,high:31}[m];if(d<.13&&f===v)return;d=0,f=c.value=v;let x=(v+a*.73)**2;for(let _ of o.values())_.mesh.visible=!p&&(_.x-b.position.x)**2+(_.z-b.position.z)**2+b.position.y**2<x}}function Xr(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Xt,l=0;for(let u=0;u<s.length;++u){let h=s[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=s[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Ap(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let b=0;b<o[u].length;++b)d.push(o[u][b][f]);let g=Ap(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Ap(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new wt(o,t,n),c=0;for(let l=0;l<s.length;++l){let u=s[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let b=u.getComponent(f,g);a.setComponent(f+h,g,b)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function oh(s,e){if(e===Lu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ur||e===Wo){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ur)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var ol=class extends Mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new dh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new Eh(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Wi.extractUrlBase(e);o=Wi.resolveURL(l,this.path)}else o=Wi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Rr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Ip){try{o[pt.KHR_BINARY_GLTF]=new Ch(e)}catch(h){i&&i(h);return}r=JSON.parse(o[pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Fh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case pt.KHR_MATERIALS_UNLIT:o[h]=new hh;break;case pt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Rh(r,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:o[h]=new Ph;break;case pt.KHR_MESH_QUANTIZATION:o[h]=new Ih;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Oy(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},uh=class{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Ze(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],hn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Hs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Gi(u),l.distance=h;break;case"spot":l=new Fo(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ti(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},hh=class{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return fn}extendParams(e,t,n){let i=[];e.color=new Ze(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],hn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,zt))}return Promise.all(i)}},fh=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},dh=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new qe(a,a)}return Promise.all(r)}},ph=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},mh=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},gh=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ze(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],hn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,zt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},bh=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},xh=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ze().setRGB(a[0],a[1],a[2],hn),Promise.all(r)}},_h=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},yh=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ze().setRGB(a[0],a[1],a[2],hn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,zt)),Promise.all(r)}},vh=class{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Mh=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Sh=class{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},wh=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Th=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Ah=class{constructor(e){this.name=pt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},Eh=class{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Kn.TRIANGLES&&l.mode!==Kn.TRIANGLE_STRIP&&l.mode!==Kn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let g of h){let b=new Je,m=new D,p=new Wt,v=new D(1,1,1),x=new Rn(g.geometry,g.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&v.fromBufferAttribute(c.SCALE,_),x.setMatrixAt(_,b.compose(m,p,v));for(let _ in c)if(_==="_COLOR_0"){let M=c[_];x.instanceColor=new os(M.array,M.itemSize,M.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);yt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),d.push(x)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Ip="glTF",Yo=12,Ep={JSON:1313821514,BIN:5130562},Ch=class{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Yo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ip)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Yo,r=new DataView(e,Yo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Ep.JSON){let l=new Uint8Array(e,Yo+o,a);this.content=n.decode(l)}else if(c===Ep.BIN){let l=Yo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Rh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Lh[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Lh[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=qr[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let g in d.attributes){let b=d.attributes[g],m=c[g];m!==void 0&&(b.normalized=m)}h(d)},a,l,hn,f)})})}},Ph=class{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Ih=class{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}},al=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,g=e*l,b=g-l,m=-2*d+3*f,p=d-f,v=1-m,x=p-f+h;for(let _=0;_!==a;_++){let M=o[b+_+a],S=o[b+_+c]*u,y=o[g+_+a],I=o[g+_]*u;r[_]=v*M+x*S+m*y+p*I}return r}},By=new Wt,Dh=class extends al{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return By.fromArray(r).normalize().toArray(r),r}},Kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},qr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Cp={9728:un,9729:Tt,9984:pc,9985:Ir,9986:Ws,9987:Tn},Rp={33071:mi,33648:br,10497:ai},ah={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Lh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},hs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ky={CUBICSPLINE:void 0,LINEAR:Is,STEP:Ps},ch={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function zy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new ki({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ln})),s.DefaultMaterial}function Zs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ti(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Hy(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Vy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Gy(s){let e,t=s.extensions&&s.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+lh(t.attributes):e=s.indices+":"+lh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+lh(s.targets[n]);return e}function lh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Nh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Wy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Xy=new Je,Fh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Oy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Bs(this.options.manager):this.textureLoader=new Uo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Rr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Zs(r,a,i),Ti(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Wi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=ah[i.type],a=qr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new wt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=ah[i.type],l=qr[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,b,m;if(d&&d!==h){let p=Math.floor(f/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,x=t.cache.get(v);x||(b=new l(a,p*d,i.count*d/u),x=new wr(b,d/u),t.cache.add(v,x)),m=new Tr(x,c,f%d/u,g)}else a===null?b=new l(i.count*c):b=new l(a,f,i.count*c),m=new wt(b,c,g);if(i.sparse!==void 0){let p=ah.SCALAR,v=qr[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,M=new v(o[1],x,i.sparse.count*p),S=new l(o[2],_,i.sparse.count*c);a!==null&&(m=new wt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,I=M.length;y<I;y++){let T=M[y];if(m.setX(T,S[y*c]),c>=2&&m.setY(T,S[y*c+1]),c>=3&&m.setZ(T,S[y*c+2]),c>=4&&m.setW(T,S[y*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Cp[f.magFilter]||Tt,u.minFilter=Cp[f.minFilter]||Tn,u.wrapS=Rp[f.wrapS]||ai,u.wrapT=Rp[f.wrapT]||ai,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==un&&u.minFilter!==Tt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(b){let m=new Qt(b);m.needsUpdate=!0,f(m)}),t.load(Wi.resolveURL(h,r.path),g,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Ti(h,o),h.userData.mimeType=o.mimeType||Wy(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[pt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new as,Cn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Cr,Cn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return ki}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[pt.KHR_MATERIALS_UNLIT]){let h=i[pt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ze(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],hn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,zt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ot);let u=r.alphaMode||ch.OPAQUE;if(u===ch.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===ch.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==fn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new qe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==fn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==fn){let h=r.emissiveFactor;a.emissive=new Ze().setRGB(h[0],h[1],h[2],hn)}return r.emissiveTexture!==void 0&&o!==fn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,zt)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Ti(h,r),t.associations.set(h,{materials:e}),r.extensions&&Zs(i,h,r),h})}createUniqueName(e){let t=Ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Pp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=Gy(l),h=i[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Pp(new Xt,l,t),i[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?zy(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let b=u[d],m=o[d],p,v=l[d];if(m.mode===Kn.TRIANGLES||m.mode===Kn.TRIANGLE_STRIP||m.mode===Kn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new To(b,v):new Nt(b,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Kn.TRIANGLE_STRIP?p.geometry=oh(p.geometry,Wo):m.mode===Kn.TRIANGLE_FAN&&(p.geometry=oh(p.geometry,Ur));else if(m.mode===Kn.LINES)p=new Eo(b,v);else if(m.mode===Kn.LINE_STRIP)p=new Ns(b,v);else if(m.mode===Kn.LINE_LOOP)p=new Co(b,v);else if(m.mode===Kn.POINTS)p=new Fs(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Vy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ti(p,r),m.extensions&&Zs(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Zs(i,h[0],r),h[0];let f=new Ut;r.extensions&&Zs(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Rt(Pt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new zs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ti(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new Je;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ao(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],g=i.samplers[d.sampler],b=d.target,m=b.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;b.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(g),u.push(b))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],b=h[3],m=h[4],p=[];for(let x=0,_=f.length;x<_;x++){let M=f[x],S=d[x],y=g[x],I=b[x],T=m[x];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let w=n._createAnimationTracks(M,S,y,I,T);if(w)for(let P=0;P<w.length;P++)p.push(w[P])}let v=new Os(r,void 0,p);return Ti(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Xy)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Ar:l.length>1?u=new Ut:l.length===1?u=l[0]:u=new yt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Ti(u,r),r.extensions&&Zs(n,u,r),r.matrix!==void 0){let h=new Je;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Ut;n.name&&(r.name=i.createUniqueName(n.name)),Ti(r,n),n.extensions&&Zs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof Cn||f instanceof Qt)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];hs[r.path]===hs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(hs[r.path]){case hs.weights:l=_i;break;case hs.rotation:l=yi;break;case hs.translation:case hs.scale:l=vi;break;default:switch(n.itemSize){case 1:l=_i;break;case 2:case 3:default:l=vi;break}break}let u=i.interpolation!==void 0?ky[i.interpolation]:Is,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+hs[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Nh(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof yi?Dh:al;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function qy(s,e,t){let n=e.attributes,i=new xt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),a.normalized){let u=Nh(qr[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,c=new D;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let b=Nh(qr[f.componentType]);c.multiplyScalar(b)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new yn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Pp(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=Lh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return mt.workingColorSpace!==hn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),Ti(s,e),qy(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Hy(s,e.targets,t):s})}var Dp=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?a(e):a(s),r,o=WebAssembly.instantiate(i,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function a(p){for(var v=new Uint8Array(p.length),x=0;x<p.length;++x){var _=p.charCodeAt(x);v[x]=_>96?_-97:_>64?_-39:_+4}for(var M=0,x=0;x<p.length;++x)v[M++]=v[x]<60?n[v[x]]:(v[x]-60)*64+v[++x];return v.buffer.slice(0,M)}function c(p,v,x,_,M,S,y){var I=p.exports.sbrk,T=_+3&-4,w=I(T*M),P=I(S.length),N=new Uint8Array(p.exports.memory.buffer);N.set(S,P);var L=v(w,_,M,P,S.length);if(L==0&&y&&y(w,T,M),x.set(N.subarray(w,w+_*M)),I(w-I(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(p){var v={object:new Worker(p),pending:0,requests:{}};return v.object.onmessage=function(x){var _=x.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function g(p){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),x=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(x),M=h.length;M<p;++M)h[M]=d(_);for(var M=p;M<h.length;++M)h[M].object.postMessage({});h.length=p,URL.revokeObjectURL(_)}function b(p,v,x,_,M){for(var S=h[0],y=1;y<h.length;++y)h[y].pending<S.pending&&(S=h[y]);return new Promise(function(I,T){var w=new Uint8Array(x),P=++f;S.pending+=p,S.requests[P]={resolve:I,reject:T},S.object.postMessage({id:P,count:p,size:v,source:w,mode:_,filter:M},[w.buffer])})}function m(p){var v=p.data;if(!v.id)return self.close();self.ready.then(function(x){try{var _=new Uint8Array(v.count*v.size);c(x,x.exports[v.mode],_,v.count,v.size,v.source,x.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:_},[_.buffer])}catch(M){self.postMessage({id:v.id,count:v.count,action:"reject",value:M})}})}return{ready:o,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,v,x,_,M){c(r,r.exports.meshopt_decodeVertexBuffer,p,v,x,_,r.exports[l[M]])},decodeIndexBuffer:function(p,v,x,_){c(r,r.exports.meshopt_decodeIndexBuffer,p,v,x,_)},decodeIndexSequence:function(p,v,x,_){c(r,r.exports.meshopt_decodeIndexSequence,p,v,x,_)},decodeGltfBuffer:function(p,v,x,_,M,S){c(r,r.exports[u[M]],p,v,x,_,r.exports[l[S]])},decodeGltfBufferAsync:function(p,v,x,_,M){return h.length>0?b(p,v,x,u[_],l[M]):o.then(function(){var S=new Uint8Array(p*v);return c(r,r.exports[u[_]],S,p,v,x,r.exports[l[M]]),S})}}})();var fs=matchMedia("(pointer:coarse)").matches||navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4,cl=[],Uh=0,Lp=!1;function ll(){for(;!document.hidden&&!Lp&&Uh<(fs||navigator.connection?.saveData?1:2)&&cl.length;){let{run:s}=cl.shift();Uh++,s().finally(()=>{Uh--,ll()})}}function Oh(s){Lp=s,ll()}document.addEventListener("visibilitychange",ll);var Ai=class extends ol{constructor(e){super(e),this.setMeshoptDecoder(Dp)}loadAsync(e,t,n=1){return new Promise((i,r)=>{let o=async()=>{try{i(await super.loadAsync(e,t))}catch(a){r(a)}};cl.push({run:o,priority:n}),cl.sort((a,c)=>c.priority-a.priority),ll()})}};function Yi(s){let e=new Set;s.traverse(t=>{if(t.isMesh){t.isInstancedMesh&&e.add(t),e.add(t.geometry);for(let n of[].concat(t.material)){e.add(n);for(let i of Object.values(n))i?.isTexture&&!i.isRenderTargetTexture&&e.add(i)}}});for(let t of e)Ko.set(t,(Ko.get(t)||0)+1);return()=>{for(let t of e){let n=Ko.get(t)-1;n?Ko.set(t,n):(Ko.delete(t),t.dispose())}e.clear()}}var Ko=new WeakMap;function Np(){let t=new Uint8Array(40960),n=[-18.6,-15.85,-12.85,-9.75,8.6,11.45],i=[4.25,13.2,-22,-27.9,-32];for(let o=0;o<128;o++)for(let a=0;a<320;a++){let c=-40+60*(a+.5)/320,l=-5+24*(o+.5)/128,u=0;for(let d of n){let g=(c-d)**2+(l-1.85)**2;u=Math.max(u,.81*Math.exp(-g/.079)+.16*Math.exp(-g/.31))}for(let d of i){let g=(c-d)**2+(l-2.8)**2;u=Math.max(u,.45*Math.exp(-g/.21))}let h=Math.max(0,Math.abs(c+17.35)-2.34),f=Math.max(0,Math.abs(l+.8)-1.3);u=Math.max(u,.42*Math.exp(-(h**2+f**2)/.19)),t[o*320+a]=Math.min(255,Math.round(u*255))}let r=new xi(t,320,128,hi);return r.minFilter=r.magFilter=Tt,r.needsUpdate=!0,r}var Fp=`
float cHash(vec2 p){return fract(sin(dot(mod(p,217.),vec2(37.17,79.63)))*4375.13);}
float cNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(cHash(i),cHash(i+vec2(1,0)),f.x),mix(cHash(i+vec2(0,1)),cHash(i+1.),f.x),f.y);}
`;function jy(s){if(s.getAttribute("leafCenter"))return;let e=s.attributes.position,t=s.index,n=new Int32Array(e.count),i=new Map,r=c=>{for(;n[c]!==c;)n[c]=n[n[c]],c=n[c];return c};for(let c=0;c<e.count;c++){let l=[e.getX(c),e.getY(c),e.getZ(c)].map(u=>Math.round(u*1e4)).join("/");n[c]=i.get(l)??c,i.set(l,c)}for(let c=0;c<(t?.count||e.count);c+=3){let l=r(t?t.getX(c):c);n[r(t?t.getX(c+1):c+1)]=l,n[r(t?t.getX(c+2):c+2)]=l}let o=new Map,a=new Float32Array(e.count*3);for(let c=0;c<e.count;c++){let l=r(c),u=o.get(l)||[0,0,0,0];u[0]+=e.getX(c),u[1]+=e.getY(c),u[2]+=e.getZ(c),u[3]++,o.set(l,u)}for(let c=0;c<e.count;c++){let l=o.get(r(c));for(let u=0;u<3;u++)a[c*3+u]=l[u]/l[3]}s.setAttribute("leafCenter",new wt(a,3))}function Up(s){let e=new WeakSet,t=new Map,n=[];function i(r,o){if(!r.isMesh||!r.material?.isMeshStandardMaterial)return;let a=r.material,c=a.name,l=r.name+" "+(r.parent?.name||""),u=o==="juewen"||r.userData.building==="ZHC-004",h=!!r.geometry.getAttribute("_accessibility"),f=o==="avenue"&&/阔叶/.test(c),d=c==="11 \u6CB3\u5CB8\u8349\u53F6",g=d||f||o==="planting"&&/植被叶色|叶色|草叶|草花|芒草/.test(c),b=f||g&&/落叶乔木/.test(l),m=o==="planting"&&/树皮/.test(c);if(g){let re=a.uuid+(b?"decid":"ground");if(!t.has(re)){let Ae=a.clone();Ae.addEventListener("dispose",()=>t.delete(re)),t.set(re,Ae)}r.material=t.get(re),b&&jy(r.geometry)}let p=r.material;if(e.has(p))return;e.add(p);let v=/玻璃/.test(c),x=/朱雀河/.test(c),_=/草坪|秋草与裸土|场边种植土|远景草木地/.test(c),M=c==="P2 \u8349\u576A",S=/板铺步道|广场灰砖|门前细缝灰石板/.test(c),y=/沥青|板铺步道|扇弧小料石|广场灰砖|门前细缝灰石板|扇形石铺/.test(c),I=/混凝土|矿物墙面|水平石材|屋面|教学楼砂色|暖砂色露骨料|墙体/.test(c),T=c==="17 \u6C60\u6C34",w=/公共空间地坪|抛光|前厅浅石面|餐厅楼板|公共地面细粒石|枫木拼板/.test(c),P=/抛光水磨石|公共地面细粒石|公共空间地坪|餐厅楼板|暖砂色露骨料|粗磨花岗石|教学楼砂色|校门 · 浅灰清水|15 细骨料/.test(c),N=/炭灰座椅软包|反声顶浅色面|厅壁哑光灰|舞台与阶梯木面|舞台深色/.test(c),L=/枫木拼板/.test(c),U=/校门 · 浅灰清水/.test(c),k=/道路沥青/.test(c),V=/枫木拼板|白蜡木|阶梯木面|体育木地板/.test(c),F=/软包|织物/.test(c),O=/窗框|阳极铝|喷粉金属/.test(c),G=/灯具乳白|乳白漫射|07 线灯/.test(c);if(v||x||G){let re={m:p,glass:v,water:x,lamp:G,original:p.envMapIntensity};n.push(re),p.addEventListener("dispose",()=>{let Ae=n.indexOf(re);Ae>=0&&n.splice(Ae,1)})}let ee=p.onBeforeCompile.bind(p),oe=p.customProgramCacheKey();p.onBeforeCompile=(re,Ae)=>{ee(re,Ae),Object.assign(re.uniforms,s),re.vertexShader=`${h?"attribute float _accessibility;varying float fAccess;":""}varying vec3 wPosition; uniform float eClock,eWind,eWinter; ${b?"attribute vec3 leafCenter;":""}
`+re.vertexShader,re.vertexShader=re.vertexShader.replace("#include <project_vertex>",`
    ${h?"fAccess=_accessibility;":""}
    vec4 wStart=vec4(transformed,1.);
    #ifdef USE_INSTANCING
    wStart=instanceMatrix*wStart;
    #endif
    wPosition=(modelMatrix*wStart).xyz;
    ${g||m?`float phase=wPosition.x*.37+wPosition.z*.21;
     float nearWind=1.-smoothstep(50.,190.,distance(cameraPosition,wPosition));
     transformed.x+=nearWind*eWind*${m?".009":b?".022":".068"}*pow(clamp(position.y+${d?"1.0":"0.0"},0.,1.),2.)*(sin(phase+eClock*1.43)+.28*sin(phase*2.13+eClock*2.31));
     ${b?"transformed=leafCenter+(transformed-leafCenter)*mix("+(f?"1.0":"1.77")+",.09,smoothstep(.0,.96,eWinter));":""}`:""}
    #include <project_vertex>`),re.fragmentShader=`${h?"varying float fAccess;":""}${u?"uniform highp sampler3D localSky;":""}varying vec3 wPosition; uniform float eClock,eWind,eWet,eRain,eSnow,eNight,eWinter,eWater;uniform vec3 eLeaf,eGrass,eWake; ${x?"uniform sampler2D riverImage; uniform float riverMix; uniform mat4 riverProjection;":""}${w||T?"uniform sampler2D floorImage;uniform mat4 floorProjection;uniform float floorHeight,floorAmount;":""}${v?"uniform sampler2D facadeMap;uniform mat4 facadeMatrix;uniform vec4 facadePlane;uniform float facadeMix;":""}uniform sampler2D swardField,mineralTile;uniform sampler2D roofMap,groundContext,swardMap,gateContact; uniform highp sampler3D skyAccess; uniform float eAutumn;
`+Fp+re.fragmentShader,re.fragmentShader=re.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float outsideRoof=texture2D(roofMap,(wPosition.xz+vec2(320.,280.))/640.).r*42.5;
    float exposed=smoothstep(-.8,.0,wPosition.y-outsideRoof);
    float wetPattern=cNoise(wPosition.xz*.19)*.60+.4*cNoise(wPosition.xz*.61);
    float dampness=eWet*${g?"1.":v||I?"mix(.40,1.,exposed)":"exposed"};
    vec2 contextRG=texture2D(groundContext,(wPosition.xz+vec2(320.,280.))/640.).rg;
    float puddle=smoothstep(.64,.79,wetPattern)*dampness;
    ${g?`diffuseColor.rgb*=mix(vec3(1.),${b?"eLeaf":"eGrass"},.32+.67*cNoise(wPosition.xz*.045));`:""}
    ${V||F||O||I?`vec2 grainUV=vec2(wPosition.x+wPosition.y*.49,wPosition.z+wPosition.y*.81)*${V?"vec2(7.,78.)":F?"vec2(180.,205.)":O?"vec2(32.,80.)":"vec2(5.,8.)"};
     float resolved=1.-smoothstep(.12,.7,max(fwidth(grainUV.x),fwidth(grainUV.y)));
     float grain=(cNoise(grainUV)-.5)*resolved;
     diffuseColor.rgb*=1.+grain*${V?".19":F?".14":".067"};`:""}
    ${P?`vec3 faceN=abs(normalize(cross(dFdx(wPosition),dFdy(wPosition))));
     vec2 mineralUV=faceN.y>.72?wPosition.xz:vec2(faceN.x>faceN.z?wPosition.z:wPosition.x,wPosition.y);
     vec3 chip=texture2D(mineralTile,mineralUV/.68).rgb;
     diffuseColor.rgb*=1.+(chip.r-.498)*${w?1.65:.78};
     ${w?`vec2 grid=mineralUV/1.0;vec2 footprint=max(fwidth(grid),.00005);
     vec2 edge=abs(fract(grid+.5)-.5);vec2 seam=(1.-smoothstep(vec2(.0008),vec2(.0008)+footprint,edge))/(1.+footprint*90.);
     diffuseColor.rgb*=1.-max(seam.x,seam.y)*.42;`:""}`:""}
    ${U?`vec2 formUV=vec2(dot(wPosition.xz,vec2(.573576,-.819152)),wPosition.y);
     float mottling=cNoise(formUV*2.2)*.36+cNoise(formUV*10.6)*.39+cNoise(formUV*25.)*.25;
     float sand=cNoise(formUV*230.)*(1.-smoothstep(.2,1.,max(fwidth(formUV.x),fwidth(formUV.y))*230.));
     diffuseColor.rgb*=.79+.37*mottling+.075*sand;`:""}
    ${k?"vec2 gritUV=wPosition.xz*83.;float grit=(cNoise(gritUV)-.5)*(1.-smoothstep(.2,1.3,max(fwidth(gritUV.x),fwidth(gritUV.y))));diffuseColor.rgb*=(.91+.17*cNoise(wPosition.xz*.45)+grit*.28)*.84;":""}
    ${_?"diffuseColor.rgb*=eGrass;":""}
    ${M?`vec2 soilUV=wPosition.xz/1.8;vec3 cutGrass=texture2D(swardMap,soilUV).rgb;
     vec3 rotatedGrass=texture2D(swardMap,mat2(.8,-.6,.6,.8)*soilUV*.79).rgb;
     float soilPatch=cNoise(wPosition.xz*.073)*.63+cNoise(wPosition.xz*.32)*.37;
     diffuseColor.rgb=mix(cutGrass,rotatedGrass,smoothstep(.27,.77,soilPatch))*(.72+.35*soilPatch)*eGrass*mix(vec3(.95,1.,.91),vec3(.86,.73,.57),eAutumn);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.18,.14,.076)*eGrass,.13*smoothstep(.61,.85,soilPatch));`:""}
    ${M?`float vigor=smoothstep(.24,.75,texture2D(swardField,vec2(wPosition.x,-wPosition.z)/42.).r);
     diffuseColor.rgb*=mix(vec3(.52,.68,.46),vec3(1.49,1.16,.87),vigor);`:""}
    ${S?`vec2 pUV=wPosition.xz/vec2(.82,.43);pUV.x+=mod(floor(pUV.y),2.)*.5;
     vec2 edge=abs(fract(pUV+.5)-.5),footprint=max(fwidth(pUV),vec2(.0005));
     float joint=max((1.-smoothstep(.003,.003+footprint.x,edge.x))/(1.+footprint.x*35.),(1.-smoothstep(.005,.005+footprint.y,edge.y))/(1.+footprint.y*30.));
     diffuseColor.rgb*=1.-.31*joint;
     diffuseColor.rgb*=.964+.07*cHash(floor(pUV));`:""}
    ${y||I||_||g?"diffuseColor.rgb*=1.-dampness*"+(y?".32":".15")+";":""}
    ${y||_?`vec2 litterUV=wPosition.xz*5.;vec2 cell=floor(litterUV),leafUV=fract(litterUV)-.5;
     float seed=cHash(cell);float leaf=(1.-smoothstep(.14,.24,length(vec2(leafUV.x+leafUV.y*(seed-.5),leafUV.y*1.9))))*step(.82,seed)*contextRG.r*eAutumn;
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.29,.15,.052),leaf*(1.-smoothstep(5.,24.,length(vViewPosition))));`:""}
    ${!x&&!v&&!m?`vec3 surfaceN=normalize(cross(dFdx(wPosition),dFdy(wPosition)));
     float deposit=eSnow*exposed*smoothstep(.48,.92,surfaceN.y)*(.42+.55*wetPattern);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.79,.83),deposit*${g?".48":".87"});`:""}`),re.fragmentShader=re.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
    ${P?"roughnessFactor=clamp(roughnessFactor+(chip.r-.50)*.26,.21,.94);":""}
    ${L?"roughnessFactor=clamp(roughnessFactor+.14,.39,.53);":""}
    ${V||F||O||I?"roughnessFactor=clamp(roughnessFactor+grain*.14,.055,.98);":""}
    ${y?"roughnessFactor=mix(roughnessFactor,max(.14,roughnessFactor*.49),dampness);roughnessFactor=mix(roughnessFactor,.075,puddle*.79);":I||g?"roughnessFactor*=1.-.28*dampness;":""}`),re.fragmentShader=re.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
    ${P?`vec2 slopes=chip.gb-vec2(.502);vec3 axisU=faceN.y>.72||faceN.z>=faceN.x?vec3(1,0,0):vec3(0,0,1);vec3 axisV=faceN.y>.72?vec3(0,0,1):vec3(0,1,0);normal=normalize(normal+mat3(viewMatrix)*(axisU*slopes.x+axisV*slopes.y)*${w?.15:.42});`:""}
    ${x?`vec2 waterUV=wPosition.xz;float atDistance=1.-smoothstep(22.,160.,length(vViewPosition));
     float gust=cNoise(waterUV*.21+eClock*.035),drift=cNoise(waterUV*.56-eClock*.028);
     vec2 slope=vec2(sin(dot(waterUV,vec2(2.3,1.1))+gust*8.+eClock*.92),cos(dot(waterUV,vec2(-1.2,2.6))+drift*5.-eClock*.74))*(.006+.014*eWind);
     slope+=vec2(cos(dot(waterUV,vec2(5.7,3.1))+drift*6.-eClock*1.34),sin(dot(waterUV,vec2(4.4,-3.6))+gust*5.+eClock*1.08))*.006;
     vec2 wakeDelta=wPosition.xz-eWake.xy;float behind=dot(wakeDelta,vec2(.996,.088)) - 6.;
     float wakeSide=dot(wakeDelta,vec2(-.088,.996));float edge=abs(wakeSide)-.29-max(0.,behind)*.18;
     float trail=eWake.z*smoothstep(0.,2.,behind)*(1.-smoothstep(3.,28.,behind))*exp(-abs(edge)*1.9);
     slope+=vec2(-.16,sign(wakeSide))*sin(edge*11.-eClock*1.5)*trail*.13;
     vec2 cell=floor(waterUV*2.),local=fract(waterUV*2.)-.5;float offset=cHash(cell);
     float radius=fract(eClock*.81+offset)*.73;float wave=length(local)-radius;
     slope+=normalize(local+.0001)*cos(wave*58.)*exp(-abs(wave)*16.)*(1.-radius)*eRain*.059;
     normal=normalize(normal+mat3(viewMatrix)*vec3(slope.x,0.,slope.y)*atDistance*eWater);`:""}
    ${v?`vec2 pane=vec2(wPosition.x+wPosition.z,wPosition.y);vec2 drop=fract(pane*vec2(57.,39.)+vec2(.2,eClock*.03))-.5;
     float bead=1.-smoothstep(.03,.17,length(drop*vec2(1.3,.8)));normal.xy+=drop*bead*eWet*.13*(1.-smoothstep(1.,7.,length(vViewPosition)));`:""}`),v&&(re.fragmentShader=re.fragmentShader.replace("#include <opaque_fragment>",`if(facadeMix>.5){
     float separation=abs(dot(vec4(wPosition,1.),facadePlane));
     float facing=abs(dot(inverseTransformDirection(normal,viewMatrix),facadePlane.xyz));
     vec4 clip=facadeMatrix*vec4(wPosition,1.);
     vec2 uv=clip.xy/max(.001,clip.w)*.5+.5;
     float border=smoothstep(.0,.035,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
     float mask=(1.-smoothstep(.12,.55,separation))*smoothstep(.94,.998,facing)*border;
     vec3 reflected=textureLod(facadeMap,clamp(uv,.001,.999),1.15).rgb;
     outgoingLight=mix(outgoingLight,reflected*.93,mask*.85);
     diffuseColor.a=mix(diffuseColor.a,.24+.65*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.),mask);
    }
    #include <opaque_fragment>`)),g&&(re.fragmentShader=re.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*.045;`)),!x&&!v&&(re.fragmentShader=re.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
     vec3 sampleP=wPosition+inverseTransformDirection(normal,viewMatrix)*.42;
     float occlusion=texture(skyAccess,(sampleP.xzy+vec3(246.,144.,0.))/vec3(480.,380.,28.)).r;
     ${u?`vec3 localUV=(sampleP.xzy-vec3(12.,54.,0.))/vec3(112.,64.,20.);
     vec2 indoor=texture(localSky,clamp(localUV,.001,.999)).rg;
     if(all(greaterThan(localUV,vec3(0.)))&&all(lessThan(localUV,vec3(1.))))occlusion=max(occlusion,indoor.r*.93+indoor.g*.07);
     `:""}
     ${N?`vec2 theaterOffset=wPosition.xz-vec2(-46.45997,143.0404);
      float along=dot(theaterOffset,vec2(.743145,.669131));
      float across=dot(theaterOffset,vec2(.669131,-.743145));
      float enclosed=smoothstep(7.,12.,along)*(1.-smoothstep(61.,64.,along))*smoothstep(2.,3.5,across)*(1.-smoothstep(26.5,29.,across));
      reflectedLight.indirectDiffuse*=mix(1.,.30,enclosed);
      reflectedLight.indirectSpecular*=mix(1.,.19,enclosed);
      reflectedLight.directDiffuse*=mix(1.,.35,enclosed);
      reflectedLight.directSpecular*=mix(1.,.26,enclosed);
      vec3 worldN=inverseTransformDirection(normal,viewMatrix);
      vec3 d0=vec3(-8.71,7.16,164.78)-wPosition,d1=vec3(-.55,7.16,155.72)-wPosition;
      float fill=(max(0.,dot(worldN,normalize(d0)))+0.12)/(1.+dot(d0,d0)*.095)
                +(max(0.,dot(worldN,normalize(d1)))+0.12)/(1.+dot(d1,d1)*.095);
      vec3 ceilingBounce=enclosed*diffuseColor.rgb*vec3(.89,.77,.61)*fill;`:""}
     ${h?"reflectedLight.indirectDiffuse*=mix(.49,1.,fAccess);reflectedLight.indirectSpecular*=mix(.43,1.,fAccess);reflectedLight.directDiffuse*=mix(.70,1.,fAccess);":""}
     reflectedLight.indirectDiffuse*=1.-.60*occlusion;
     reflectedLight.indirectSpecular*=1.-.43*occlusion;
     reflectedLight.directDiffuse*=1.-.13*occlusion;
     ${N?"reflectedLight.indirectDiffuse+=ceilingBounce;":""}
     ${L?`vec2 glazingOffset=wPosition.xz-vec2(66.,84.);
       float windowFill=.20+.15*exp(-dot(glazingOffset,glazingOffset)*.0018);
       reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.98,.82,.62)*windowFill*(1.-eNight);`:""}
     ${y||_?`vec2 gateDelta=wPosition.xz-vec2(73.209655,149.79822);
     vec2 gateUV=(vec2(dot(gateDelta,vec2(.573576,-.819152)),dot(gateDelta,vec2(.819152,.573576)))+vec2(40.,5.))/vec2(60.,24.);
     if(all(greaterThanEqual(gateUV,vec2(0.)))&&all(lessThanEqual(gateUV,vec2(1.)))&&wPosition.y<.30){
      float contact=texture2D(gateContact,gateUV).r;reflectedLight.indirectDiffuse*=1.-.67*contact;reflectedLight.directDiffuse*=1.-.38*contact;
     }`:""}`)),(y||_)&&(re.fragmentShader=re.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight+=contextRG.g*eNight*diffuseColor.rgb*vec3(1.5,.97,.48);
    #if defined(USE_ENVMAP) && defined(ENVMAP_TYPE_CUBE_UV)
    vec3 reflectDir=reflect(normalize(wPosition-cameraPosition),inverseTransformDirection(normal,viewMatrix));
    outgoingLight=mix(outgoingLight,textureCubeUV(envMap,reflectDir,.17).rgb*(.09+.55*(1.-eNight)),puddle*.40*(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.)));
    #endif
    #include <opaque_fragment>`)),T&&(re.fragmentShader=re.fragmentShader.replace("#include <opaque_fragment>",`float angle=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
    if(floorAmount>.5&&abs(floorHeight-.085)<.01){
     vec4 reflected=floorProjection*vec4(wPosition,1.);
     vec2 uv=reflected.xy/max(.01,reflected.w)*.5+.5;
     uv+=.0016*vec2(sin(wPosition.x*3.+eClock*.73),cos(wPosition.z*2.3-eClock*.56));
     float bounds=smoothstep(.0,.035,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
     outgoingLight=mix(outgoingLight,texture2D(floorImage,clamp(uv,.003,.997)).rgb,bounds*(.22+.72*angle));
    }
    diffuseColor.a=.20+.48*angle;
    #include <opaque_fragment>`)),w&&(re.fragmentShader=re.fragmentShader.replace("#include <opaque_fragment>",`vec3 floorN=inverseTransformDirection(normal,viewMatrix);
    if(floorAmount>.5&&floorN.y>.76&&abs(wPosition.y-floorHeight)<.16){
     vec4 pClip=floorProjection*vec4(wPosition,1.);vec2 pUV=pClip.xy/max(.01,pClip.w)*.5+.5;
     float bounds=smoothstep(.0,.035,min(min(pUV.x,pUV.y),min(1.-pUV.x,1.-pUV.y)));
     float glancing=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
     vec2 radius=vec2(.0035,.007)*(1.+roughnessFactor*1.6);
     vec3 reflected=texture2D(floorImage,clamp(pUV,.002,.998)).rgb*.36;
     reflected+=.16*(texture2D(floorImage,clamp(pUV+radius,.002,.998)).rgb+texture2D(floorImage,clamp(pUV-radius,.002,.998)).rgb+texture2D(floorImage,clamp(pUV+vec2(-radius.x,radius.y),.002,.998)).rgb+texture2D(floorImage,clamp(pUV+vec2(radius.x,-radius.y),.002,.998)).rgb);
     outgoingLight=mix(outgoingLight,reflected*vec3(.89,.90,.88),bounds*(${L?".045+.43":".038+.21"}*glancing));
    }
    #include <opaque_fragment>`)),x&&(re.fragmentShader=re.fragmentShader.replace("#include <opaque_fragment>",`float nearBank=smoothstep(14.,23.,abs(wPosition.z-(-145.4+.089*wPosition.x)));
    if(riverMix>.5){
     vec4 reflClip=riverProjection*vec4(wPosition,1.);vec2 proj=reflClip.xy/max(.01,reflClip.w)*.5+.5;
     vec2 bend=slope*.21*atDistance;vec2 uv=proj+bend;
     float edges=smoothstep(.0,.045,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
     vec2 spread=(.0007+length(slope)*.035)*vec2(.7,1.);
     vec3 reflectedColor=texture2D(riverImage,clamp(uv,.003,.997)).rgb*.50+
      .25*(texture2D(riverImage,clamp(uv-spread,.003,.997)).rgb+texture2D(riverImage,clamp(uv+spread,.003,.997)).rgb);
     outgoingLight=mix(outgoingLight,vec3(.061,.130,.091)*(.12+.88*(1.-eNight)),.46);
     float fresnel=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
     outgoingLight=mix(outgoingLight*vec3(.79,.88,.81),reflectedColor*vec3(.80,.89,.83),edges*(.16+.44*fresnel));
    }
    outgoingLight=mix(outgoingLight,vec3(.09,.15,.105)*(.22+.78*(1.-eNight)),nearBank*.22);
    #include <opaque_fragment>`))},p.customProgramCacheKey=()=>oe+["weather12",d,N,P,L,h,u,w,T,U,k,f,M,S,g,b,m,v,x,_,y,I,V,F,O].join(":"),p.needsUpdate=!0}return{bind:i,materials:n,noise:Fp}}function Op(){let s=null,e=1,t,n,i,r,o,a,c,l,u,h,f=0,d=0,g=0;function b(M,S=0){let y=t.createGain();return y.gain.value=S,y.connect(M),y}function m(M,S,y,I){let T=t.createBuffer(1,t.sampleRate*5,t.sampleRate),w=T.getChannelData(0),P=0;for(let V=0;V<w.length;V++)P=.82*P+.18*(Math.random()*2-1),w[V]=P;let N=t.createBufferSource(),L=t.createBiquadFilter(),U=t.createStereoPanner();N.buffer=T,N.loop=!0,L.type=y,L.frequency.value=S,U.pan.value=I,N.connect(L).connect(U);let k=b(M);return U.connect(k),N.start(),{g:k,filter:L,stereo:U}}function p(){if(!t){let M=window.AudioContext||window.webkitAudioContext;if(!M)return;t=new M;let S=b(t.destination,.84);n=m(S,520,"lowpass",-.24).g,o=m(S,2400,"bandpass",.42).g;let y=m(S,2700,"lowpass",.08);i=y.g,l=y.filter;let I=m(S,900,"bandpass",-.57);r=I.g,u=I.stereo,h=b(S),a=b(S),c=b(S)}t.state==="suspended"&&t.resume().catch(()=>{})}function v(M,S,y,I,T,w,P=0,N="sine"){let L=t.createOscillator(),U=t.createGain(),k=t.createStereoPanner();L.type=N,L.frequency.setValueAtTime(y,S),L.frequency.exponentialRampToValueAtTime(I,S+T*.7),k.pan.value=P,U.gain.setValueAtTime(1e-4,S),U.gain.exponentialRampToValueAtTime(w,S+Math.min(.2,T*.18)),U.gain.exponentialRampToValueAtTime(1e-4,S+T),L.connect(U).connect(k).connect(M),L.start(S),L.stop(S+T+.05),L.onended=()=>{L.disconnect(),U.disconnect(),k.disconnect()}}function x(M,S,y,I,T,w,P){if(!t||t.state!=="running")return;let N=t.currentTime,L=M.audio?M.ambience*(e<1?.65:1):0,U=1-y*.79,k=(O,G)=>O.gain.setTargetAtTime(G,N,.36),V=-145.4+S.x*.089,F=Math.exp(-Math.hypot(Math.max(0,Math.abs(S.z-V)-19),S.y*.8)/32);if(k(n,L*(.055+.24*w)*U*(1+.15*Math.sin(N*.53))),k(o,L*w*U*(.075+.045*Math.sin(N*.89))),k(i,L*T*.62*U),l.frequency.setTargetAtTime(3100-y*2210,N,.4),k(r,L*F*U*.22),u.pan.setTargetAtTime(P,N,.8),k(c,L*T*(.2+y*.28)),k(h,L*I*U*(1-T*.85)),k(a,M.bgm*e*.42*(s?.level??1)),N>f){if(I>.18&&L>0){let O=Math.sin(N*5)*.8;for(let G=0;G<2;G++)v(h,N+G*.17,2100+G*260,3400-G*200,.13,.022,O)}T>.18&&L>0&&v(c,N+.38,1450,690,.1,.041,-.42),f=N+3.2+Math.random()*4.4}if(N>d){if(M.bgm>0){let O=s?.notes||[50,57,62,64,69,66,57,62],G=440*2**((O[g++%O.length]-69)/12);v(a,N,G,G,3.9,.11,.22*Math.sin(g)),v(a,N+.29,G*1.5,G*1.5,2.8,.03,-.2),s&&v(a,N+.04,G*.5,G*.5,4.2,.033,-.16,"triangle")}d=N+(s?.interval??2.55)}}let _=!1;return{sleep(){t?.state==="running"&&(_=!0,t.suspend().catch(()=>{}))},wake(){_&&(_=!1,t?.resume().catch(()=>{}))},unlock:p,update:x,duck(M){e=M?.32:1},setTheme(M){s=M,g=0,d=Math.min(d,(t?.currentTime||0)+.6)},get state(){return t?.state||"idle"}}}var kh=["\u6625\u5B63","\u590F\u5B63","\u79CB\u5B63","\u51AC\u5B63"],zh=["\u6674\u5929","\u9634\u5929","\u5C0F\u96E8","\u4E2D\u96E8","\u8584\u96FE","\u98D8\u96EA"],Bp=Object.freeze({season:"\u590F\u5B63",hour:10.5,timeOfDay:"\u4E0A\u5348",weather:"\u6674\u5929",light:"\u65E5\u5149",wind:.24,water:.65,audio:!1,ambience:.64,bgm:0}),ul={\u6E05\u6668:6.25,\u4E0A\u5348:10.5,\u65E5\u95F4:10.5,\u6B63\u5348:12,\u4E0B\u5348:15,\u9EC4\u91D1\u65F6\u523B:17,\u65E5\u843D:17.85,\u84DD\u8C03:18.55,\u591C\u665A:21.5},kp=Pt.clamp,hl=Pt.smoothstep,Yy={\u6674\u5929:[.08,0,0,48e-5,0],\u9634\u5929:[.83,0,0,94e-5,.13],\u5C0F\u96E8:[.84,.42,0,.00118,.2],\u4E2D\u96E8:[.98,1,0,.00155,.38],\u8584\u96FE:[.45,0,0,.00182,.06],\u98D8\u96EA:[.78,0,1,.00132,.14]},Bh={\u6625\u5B63:[[1.13,1.22,.81],[1.09,1.14,.9],.04],\u590F\u5B63:[[.89,1.05,.9],[.97,1.03,.94],0],\u79CB\u5B63:[[2.27,1.02,.49],[1.31,1.07,.8],.2],\u51AC\u5B63:[[1.36,.94,.69],[1.46,1.03,.8],.96]};function zp(s,e,t){let n=t?1650:3200,i=new Xt,r=new Float32Array(n*3),o=15651,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296);for(let u=0;u<r.length;u++)r[u]=a();i.setAttribute("position",new wt(r,3));let c=new as({size:1,transparent:!0,depthWrite:!1,color:t?15002606:12440283,fog:!0});c.onBeforeCompile=u=>{Object.assign(u.uniforms,e),u.vertexShader=`uniform float eClock,eWind,eRain,eFlakes,ePixel; uniform sampler2D roofMap; varying float pFade;
`+u.vertexShader,u.vertexShader=u.vertexShader.replace("#include <begin_vertex>",`
   float band=clamp(1.+(cameraPosition.y-12.)*.012,1.,3.);
   vec3 extent=vec3(45.,26.,45.)*band;
   vec3 raw=position*extent+vec3(eClock*(.35+eWind*1.2),-eClock*${t?"1.3":"12."},eClock*eWind*.37);
   ${t?"raw.x+=.65*sin(position.z*44.+eClock*.85);raw.z+=.30*cos(position.x*37.+eClock*.63);":""}
   vec3 transformed=cameraPosition+mod(raw-cameraPosition+.5*extent,extent)-.5*extent;
   float roof=texture2D(roofMap,(transformed.xz+vec2(320.,280.))/640.).r*42.5;
   pFade=smoothstep(.0,.5,transformed.y-roof)*(1.-smoothstep(.36,.50,length((transformed-cameraPosition).xz/extent.x)));
  `).replace("#include <logdepthbuf_vertex>",`gl_PointSize=ePixel*clamp(${t?"17.":"40."}*band/max(2.,-mvPosition.z),${t?"1.2,3.4":"2.5,10."});
#include <logdepthbuf_vertex>`),u.fragmentShader=`varying float pFade;uniform float eRain,eFlakes;
`+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  vec2 coord=gl_PointCoord-.5;
  diffuseColor.a*=pFade*${t?"eFlakes*(1.-smoothstep(.16,.5,length(coord)))*.70":"eRain*(1.-smoothstep(.025,.17,abs(coord.x+coord.y*.16)))*(1.-smoothstep(.29,.5,abs(coord.y)))*.63"};`)};let l=new Fs(i,c);return l.frustumCulled=!1,l.renderOrder=4,s.add(l),l.visible=!1,l}async function Hp({scene:s,camera:e,renderer:t,sky:n,sun:i,hemi:r,rooms7:o}){async function a(_e,Re){let je=await fetch(_e);if(!je.ok)throw Error(_e+" "+je.status);let Te=new Uint8Array(await je.arrayBuffer());if(Te.length!==Re)throw Error(_e+" \u5C3A\u5BF8");return Te}let c=new Bs,[l,u,h,f,d,...g]=await Promise.all([a("\u906E\u96E8\u9AD8\u5EA6.bin",640*640),a("\u6811\u51A0\u4E0E\u706F\u4F4D.bin",320*320*2),a("\u5EFA\u7B51\u906E\u853D.bin",29184*14),a("\u53A5\u6587\u5206\u5C42\u906E\u853D.bin",7168*20*2),...["\u4FEE\u526A\u8349\u576A.jpg","sward-512.png","aggregate-512.png"].map(_e=>c.loadAsync(_e))]),b=new xi(l,640,640,hi);b.needsUpdate=!0;let m=new xi(u,320,320,Fr);m.minFilter=m.magFilter=Tt,m.needsUpdate=!0;let p=_e=>({value:_e}),v=new Oi(h,192,152,14);v.format=hi,v.minFilter=v.magFilter=Tt,v.unpackAlignment=1,v.needsUpdate=!0;let x={facadeMix:p(0),facadePlane:p(new gt),facadeMatrix:p(new Je),facadeMap:p(null),gateContact:p(Np()),floorImage:p(null),floorProjection:p(new Je),floorHeight:p(0),floorAmount:p(0),riverImage:p(null),riverMix:p(0),riverProjection:p(new Je),eWake:p(new D),skyAccess:p(v),roofMap:p(b),groundContext:p(m),eAutumn:p(0),eClock:p(0),eWind:p(.24),eWinter:p(0),eSnow:p(0),eRain:p(0),eFlakes:p(0),eNight:o.night,eWet:p(0),eWater:p(.65),ePixel:p(1),eLeaf:p(new D(...Bh.\u590F\u5B63[0])),eGrass:p(new D(...Bh.\u590F\u5B63[1]))};d.wrapS=d.wrapT=ai,d.colorSpace=zt,d.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),x.swardMap=p(d);for(let _e of g)_e.colorSpace=fi,_e.wrapS=_e.wrapT=ai,_e.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy());x.swardField=p(g[0]),x.mineralTile=p(g[1]);let _=new Oi(f,112,64,20);_.format=Fr,_.unpackAlignment=1,_.minFilter=_.magFilter=Tt,_.needsUpdate=!0,x.localSky=p(_);let M=Up(x),S=Op(),y=zp(s,x,!1),I=zp(s,x,!0),T={...Bp},w=new EventTarget,P=n.material.uniforms;Object.assign(P,{cover:p(.08),eNight:x.eNight,eClock:x.eClock}),n.material.fragmentShader=`uniform float cover,eNight,eClock;
`+M.noise+n.material.fragmentShader.replace("gl_FragColor = vec4( retColor, 1.0 );",`
  vec2 cloudUV=direction.xz/(.25+max(.0,direction.y))*2.4+vec2(eClock*.0012,0.);
  vec2 flow=cloudUV+vec2(cNoise(cloudUV*1.4),cNoise(cloudUV*1.6+23.))*.37;
  float bank=cNoise(flow*1.8)*.48+.27*cNoise(flow*3.6)+.15*cNoise(flow*7.2)+.07*cNoise(flow*14.4)+.03*cNoise(flow*28.8);
  float cloud=smoothstep(.51-cover*.32,.72-cover*.33,bank);
  vec3 daylightSky=mix(vec3(.76,.96,1.26),vec3(.18,.48,1.04),smoothstep(-.035,.62,direction.y));
  retColor=mix(retColor,daylightSky,(1.-cover)*.43*smoothstep(.08,.5,vSunDirection.y));
  vec3 shade=mix(vec3(.34,.42,.51),vec3(1.35,1.37,1.37),smoothstep(.30,.66,bank));
  retColor=mix(retColor,shade,min(.92,cover*.30+cloud*(.48+.18*cover)));
  vec3 dusk=mix(vec3(.053,.080,.135),vec3(.007,.016,.041),smoothstep(-.05,.78,direction.y));
  vec3 horizon=mix(vec3(.59,.70,.80),vec3(.075,.11,.15),eNight);
  vec3 skyColor=mix(retColor,dusk,eNight);
  gl_FragColor=vec4(mix(horizon,skyColor,smoothstep(-.085,.09,direction.y)),1.);`),n.material.needsUpdate=!0;let N=10.5,L=.08,U=.0016,k=0,V=-1,F=new D(20,20,20),O=-1,G=0,ee=0,oe=0,re=new D,Ae=new D,ke=new D,be=new Ze,Z=new Ze(16759164),se=new Ze(16775406),pe=new Ze(3491419),Ee=new Ze(14148071),Ce=new Ze(11977159),Fe=[0,1].map(()=>{let _e=new Gi(16768947,0,17,2);return s.add(_e),_e.visible=!0,{p:_e,current:null}}),st=(_e,Re,je)=>Number.isFinite(_e)?kp(_e,Re,je):void 0;function z(_e={}){kh.includes(_e.season)&&(T.season=_e.season),zh.includes(_e.weather)&&(T.weather=_e.weather),(_e.light==="\u65E5\u5149"||_e.light==="\u9634\u5929")&&(T.weather=_e.light==="\u9634\u5929"?"\u9634\u5929":"\u6674\u5929"),ul[_e.timeOfDay]!=null&&(T.hour=ul[_e.timeOfDay]);for(let je of["hour","wind","water","ambience","bgm"]){let Te=st(_e[je],0,je==="hour"?24:1);Te!==void 0&&(T[je]=Te)}typeof _e.audio=="boolean"&&(T.audio=_e.audio),T.light=T.weather==="\u6674\u5929"?"\u65E5\u5149":T.weather,T.timeOfDay=Object.keys(ul).find(je=>ul[je]===T.hour)||"\u81EA\u5B9A\u4E49";let Re=Object.freeze({...T});w.dispatchEvent(new CustomEvent("change",{detail:Re})),dispatchEvent(new CustomEvent("campus:environment",{detail:Re}))}let tt={getState:()=>({...T}),update:z,reset:()=>z(Bp),subscribe(_e){let Re=je=>_e(je.detail);return w.addEventListener("change",Re),()=>w.removeEventListener("change",Re)}};function We(_e,Re){k+=_e,x.eClock.value=k,x.eWater.value=T.water;let je=1-Math.exp(-3.2*_e),Te=1-Math.exp(-.35*_e),Oe=Yy[T.weather],ut=Bh[T.season],fe=(T.hour-N+36)%24-12;N=(N+je*fe+24)%24,oe+=(.0174533*{\u6625\u5B63:6,\u590F\u5B63:18,\u79CB\u5B63:-3,\u51AC\u5B63:-18}[T.season]-oe)*je;let C=(N-12)*Math.PI/12,A=.55,H=Math.sin(A),K=Math.cos(A),ue=Math.sin(oe),ne=Math.cos(oe);re.set(-ne*Math.sin(C),H*ue+K*ne*Math.cos(C),H*ne*Math.cos(C)-K*ue).normalize();let xe=re.y,me=hl(xe,-.2,.19),ae=1-hl(xe,-.22,.14),De=1-hl(xe,0,.65);L+=(Oe[0]-L)*je,U+=(Oe[3]*(T.weather==="\u8584\u96FE"?2.15:1.04)+1e-4-U)*je,x.eRain.value+=(Oe[1]-x.eRain.value)*je,x.eFlakes.value+=(Oe[2]-x.eFlakes.value)*je,G+=(Oe[1]-G)*(1-Math.exp(-(Oe[1]>G?.55:.13)*_e)),x.eWet.value=G,x.eSnow.value+=(Oe[2]-x.eSnow.value)*(1-Math.exp(-.18*_e)),x.eWind.value+=(Math.min(1,T.wind+Oe[4])-x.eWind.value)*je,x.eAutumn.value+=((T.season==="\u79CB\u5B63"?1:0)-x.eAutumn.value)*Te,x.eWinter.value+=(ut[2]-x.eWinter.value)*Te,x.eLeaf.value.lerp(Ae.fromArray(ut[0]),Te),x.eGrass.value.lerp(Ae.fromArray(ut[1]),Te),x.eNight.value=ae,x.ePixel.value=t.getPixelRatio(),y.visible=x.eRain.value>.005,I.visible=x.eFlakes.value>.005,y.geometry.setDrawRange(0,Re==="low"?1100:Re==="mid"?2150:3200),I.geometry.setDrawRange(0,Re==="low"?620:Re==="mid"?1100:1650),P.cover.value=L,P.sunPosition.value.copy(re),P.turbidity.value=2.65+L*4,P.rayleigh.value=1.15+De*.55;let ce=e.position.y>40?245:86,ye=ce*2/i.shadow.mapSize.x,ze=Math.round(e.position.x/ye)*ye,X=Math.round(e.position.z/ye)*ye;(Math.abs(i.target.position.x-ze)>3||Math.abs(i.target.position.z-X)>3||i.shadow.camera.right!==ce)&&(i.target.position.set(ze,0,X),Object.assign(i.shadow.camera,{left:-ce,right:ce,top:ce,bottom:-ce}),i.shadow.camera.updateProjectionMatrix(),t.shadowMap.needsUpdate=!0),i.position.copy(re).multiplyScalar(390).add(i.target.position),i.intensity=(.1+2.83*hl(xe,-.045,.35))*(1-L*.78)*(1-ae),i.color.copy(se).lerp(Z,De*.98),r.intensity=.21+(.84+L*.32)*me,r.color.setRGB(.47+me*.4,.57+me*.34,.79+me*.2),s.environmentIntensity=.085+me*.43,t.toneMappingExposure=1.18+ae*.13,be.copy(Ee).lerp(Ce,L).lerp(Z,De*.15*me).lerp(pe,ae),s.fog.color.copy(be),s.background.copy(be),s.fog.density=U,F.distanceToSquared(re)>2e-6&&i.intensity>.055&&(t.shadowMap.needsUpdate=!0,F.copy(re));for(let{m:he,glass:Pe,water:Me,lamp:le,original:Be}of M.materials){if((Pe||Me)&&(he.envMapIntensity=Be*(.095+.905*me)*(1-.22*L)),le&&he.name==="T3 \u4E73\u767D\u6F2B\u5C04\u9762"){he.emissive.setRGB(1,.89,.73),he.emissiveIntensity=1.65;continue}le&&(he.emissive.setRGB(1,.74,.47),he.emissiveIntensity=.11+ae*(he.name.endsWith("1")?1.02:2.5))}let te=e.position,ve=Math.floor(te.x+320),B=Math.floor(te.z+280),de=ve>=0&&ve<640&&B>=0&&B<640?l[B*640+ve]/6:0;if(ee+=((te.y<de-.18?1:0)-ee)*je,k-O>.32){O=k;let he,Pe,Me=260,le=260;for(let Be of o.data.lights){let et=(Be.pos[0]-te.x)**2+(Be.pos[1]-te.y)**2+(Be.pos[2]-te.z)**2;et<Me?(Pe=he,le=Me,he=Be,Me=et):et<le&&(Pe=Be,le=et)}Fe[0].next=he,Fe[1].next=Pe}for(let he of Fe){let Pe=he.current!==he.next,Me=Pe?0:(he.current?.power||0)*(.15+.31*ee+.65*ae)*(1-L*.09);he.p.intensity+=(Me-he.p.intensity)*Math.min(1,_e*(Pe?15:5)),Pe&&he.p.intensity<1&&(he.current=he.next,he.current&&he.p.position.fromArray(he.current.pos))}k-V>.13&&(V=k,e.getWorldDirection(ke),S.update(T,te,ee,me,x.eRain.value,x.eWind.value,kp(-ke.x*.81,-.9,.9)))}return{api:tt,st:T,draw:We,bind:M.bind,uniforms:x,sound:S,get indoor(){return ee},get hour(){return N}}}var Vp=async s=>{let e=await fetch(s);if(!e.ok)throw Error(s+" "+e.status);return e.json()},Ky={"ZHC-001":[16,-107,81,-3],"ZHC-005":[-49,0,51,99],"ZHC-003":[-118,52,-37,134],"ZHC-002":[-123,-45,-42,8],"ZHC-008":[-47,106,53,200]};async function Gp(s,e){let t=await Vp("\u5BA4\u5185\u5206\u533A.json"),n=new Map,i=new Map,r=[0,3,5,8,11,14,17],o=256,a=new Uint8Array(o*o*r.length);for(let{pos:[O,G,ee],power:oe,group:re}of t.lights){let Ae=(O+256)/2,ke=(ee+246)/2;r.forEach((be,Z)=>{let se=G-be;if(!(se<-.65||se>5.8))for(let pe=Math.max(0,Math.floor(ke)-5);pe<Math.min(o,ke+5);pe++)for(let Ee=Math.max(0,Math.floor(Ae)-5);Ee<Math.min(o,Ae+5);Ee++){let Ce=4*((Ee+.5-Ae)**2+(pe+.5-ke)**2),Fe=Math.exp(-Ce/(oe>500?23:9.5))*(re===1?.38:re===2?.72:1)*Math.exp(-Math.abs(se-2)*.12),st=(Z*o+pe)*o+Ee;a[st]=Math.min(245,a[st]+Math.round(195*Fe))}})}let c=new Oi(a,o,o,r.length);c.format=hi,c.minFilter=c.magFilter=Tt,c.unpackAlignment=1,c.needsUpdate=!0;let l={value:0},u=null,h=new WeakSet;function f(O,G=!1){if(h.has(O)||!O.isMeshStandardMaterial)return;h.add(O);let ee=O.onBeforeCompile.bind(O),oe=O.customProgramCacheKey();O.onBeforeCompile=(re,Ae)=>{ee(re,Ae),re.uniforms.roomNight=l,re.uniforms.roomField={value:c},re.vertexShader=`varying vec3 campusP;
`+re.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    vec4 roomLocal=vec4(transformed,1.);
    #ifdef USE_INSTANCING
    roomLocal=instanceMatrix*roomLocal;
    #endif
    campusP=(modelMatrix*roomLocal).xyz;`),re.fragmentShader=`varying vec3 campusP; uniform float roomNight; uniform highp sampler3D roomField;
`+re.fragmentShader,G?re.fragmentShader=re.fragmentShader.replace("#include <opaque_fragment>",`float angle=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),4.2);
    #if defined(USE_ENVMAP) && defined(ENVMAP_TYPE_CUBE_UV)
    vec3 dir=reflect(normalize(campusP-cameraPosition),inverseTransformDirection(normal,viewMatrix));
    vec3 reflection=textureCubeUV(envMap,dir,roughnessFactor).rgb*(.07+.91*(1.-roomNight));
    outgoingLight=mix(outgoingLight*.68,reflection,.44+.50*angle);
    #endif
    diffuseColor.a=clamp(${/门卫窗/.test(O.name)?".54":/淡青/.test(O.name)?".32":".23"}+.60*angle+.025*(1.-roomNight),.13,.87);
    #include <opaque_fragment>`):re.fragmentShader=re.fragmentShader.replace("#include <opaque_fragment>",`float slice=campusP.y<3.?campusP.y/3.:campusP.y<5.?1.+(campusP.y-3.)*.5:2.+(campusP.y-5.)/3.;
    float indirect=texture(roomField,vec3((campusP.xz+vec2(256.,246.))/512.,(clamp(slice,0.,6.)+.5)/7.)).r;
    outgoingLight*=.96+.04*indirect;
    outgoingLight+=diffuseColor.rgb*vec3(1.,.80,.60)*indirect*(.26+1.62*roomNight);
    #include <opaque_fragment>`)},O.customProgramCacheKey=()=>oe+(G?"glassAngle11"+O.name:"roomField7")}let d=document.createElement("canvas");d.width=d.height=64;let g=d.getContext("2d"),b=g.createRadialGradient(32,32,0,32,32,32);b.addColorStop(0,"rgba(25,20,14,.32)"),b.addColorStop(.6,"rgba(25,20,14,.13)"),b.addColorStop(1,"rgba(25,20,14,0)"),g.fillStyle=b,g.fillRect(0,0,64,64);let m=new fn({map:new Us(d),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),p=new Bi(1,1).rotateX(-Math.PI/2),v=new Map,x=new yt,_={\u9910\u684C:[1.55,.76],\u6559\u5B66\u53CC\u684C:[1.28,.52],\u5B9E\u8BAD\u5DE5\u4F5C\u53F0:[1.8,.76],\u9605\u89C8\u684C:[1.65,.77],\u9910\u6905:[.425,.415],\u6559\u5B66\u6905:[.425,.415],\u516C\u5171\u5EA7\u6905:[1.45,.64],\u524D\u5385\u6C99\u53D1:[1.78,.64]},M=new Map;function S(O){return v.has(O)||v.set(O,e.loadAsync(O).catch(G=>{throw v.delete(O),G})),v.get(O)}function y(O,G){let ee=new Ut,oe=O.userData.rows,re=G.scene.getObjectByName(oe[0][0]);return re.updateWorldMatrix(!0,!0),re.traverse(Ae=>{if(!Ae.isMesh)return;f(Ae.material);let ke=new Rn(Ae.geometry,Ae.material,oe.length);ke.userData.building=O.userData.id,ke.receiveShadow=!0,ke.castShadow=G===U,u?.(ke,"interiors"),oe.forEach(([,be,Z,se,pe],Ee)=>{x.position.set(be,Z,se),x.scale.setScalar(1),x.rotation.y=pe,x.updateMatrix(),ke.setMatrixAt(Ee,x.matrix.clone().multiply(Ae.matrixWorld))}),ke.computeBoundingSphere(),ee.add(ke)}),ee}async function I(O){let[G,ee]=await Promise.all([S("\u5BB6\u5177\u8F6E\u5ED3.glb"),Vp(O+"-furniture.json")]),oe=new Map,re=new Ut;for(let Ae of ee){let[ke,be,Z,se,pe]=Ae,Ee=[ke,Math.floor(be/14),Math.floor(se/14)].join("/");oe.has(Ee)||oe.set(Ee,[]),oe.get(Ee).push(Ae);let Ce=[Math.floor(be/4),Math.floor(se/4)].join("/");M.has(Ce)||M.set(Ce,[]),M.get(Ce).push({id:O,x:be,y:Z,z:se,c:Math.cos(pe),s:Math.sin(pe),w:_[ke][0]/2,d:_[ke][1]/2})}for(let Ae of oe.values()){let ke=new Ut;ke.userData={id:O,rows:Ae,center:new D,near:null,far:null};let be=new Rn(p,m,Ae.length);Ae.forEach(([Z,se,pe,Ee,Ce],Fe)=>{ke.userData.center.add(new D(se,pe,Ee)),x.position.set(se,pe+.008,Ee),x.rotation.y=Ce,x.scale.set(_[Z][0]*1.6,1,_[Z][1]*1.65),x.updateMatrix(),be.setMatrixAt(Fe,x.matrix)}),ke.userData.center.divideScalar(Ae.length),be.renderOrder=1,be.computeBoundingSphere(),ke.userData.far=y(ke,G),ke.add(ke.userData.far,be),re.add(ke)}return s.add(re),n.set(O,re),re}function T(O){return i.has(O)||i.set(O,I(O).catch(G=>{throw i.delete(O),G})),i.get(O)}let w=new Map;for(let[O,G]of Object.entries(t.volumes))for(let[ee,oe,,re,Ae,ke]of G){if(O==="ZHC-003"&&Ae<1)continue;let be=[oe[0]-ee[0],ee[1]-oe[1]],Z=[re[0]-ee[0],ee[1]-re[1]],se=ee[0],pe=-ee[1],Ee={x:se,y:pe,u:be,v:Z,uu:be[0]**2+be[1]**2,vv:Z[0]**2+Z[1]**2,z:Ae,h:ke},Ce=[se,se+be[0],se+Z[0],se+be[0]+Z[0]],Fe=[pe,pe+be[1],pe+Z[1],pe+be[1]+Z[1]];for(let st=Math.floor(Math.min(...Ce)/8);st<=Math.floor(Math.max(...Ce)/8);st++)for(let z=Math.floor(Math.min(...Fe)/8);z<=Math.floor(Math.max(...Fe)/8);z++){let tt=st+"/"+z;w.has(tt)||w.set(tt,[]),w.get(tt).push(Ee)}}function P(O,G,ee){for(let oe of w.get(Math.floor(O/8)+"/"+Math.floor(G/8))||[]){if(ee<oe.z-.15||ee>oe.h-.1)continue;let re=O-oe.x,Ae=G-oe.y,ke=re*oe.u[0]+Ae*oe.u[1],be=re*oe.v[0]+Ae*oe.v[1];if(ke>0&&ke<oe.uu&&be>0&&be<oe.vv)return!0}for(let oe=Math.floor((O-1.45)/4);oe<=Math.floor((O+1.45)/4);oe++)for(let re=Math.floor((G-1.45)/4);re<=Math.floor((G+1.45)/4);re++)for(let Ae of M.get(oe+"/"+re)||[]){if(Math.abs(ee-Ae.y)>.5)continue;let ke=O-Ae.x,be=G-Ae.z;if(Math.abs(Ae.c*ke-Ae.s*be)<Ae.w+.22&&Math.abs(Ae.s*ke+Ae.c*be)<Ae.d+.22)return!0}return!1}let N=new Map,L=new Map,U,k=!1;function V(O,G){G.traverse(ee=>{ee.isInstancedMesh&&ee.dispose()}),s.remove(G),n.delete(O),i.delete(O),N.delete(O);for(let[ee,oe]of M){let re=oe.filter(Ae=>Ae.id!==O);re.length?M.set(ee,re):M.delete(ee)}}function F(O,G){for(let[ee,[oe,re,Ae,ke]]of Object.entries(Ky)){let be=O.position,Z=Math.hypot(Math.max(0,oe-be.x,be.x-Ae),Math.max(0,re-be.z,be.z-ke),Math.max(0,be.y-18)),se=performance.now();Z<42&&(!G||ee==="ZHC-008")&&(N.set(ee,se),!i.has(ee)&&se>=(L.get(ee)||0)&&T(ee).catch(()=>L.set(ee,se+2e4)));let pe=n.get(ee);if(pe){if(N.has(ee)||N.set(ee,se),Z>105&&se-N.get(ee)>45e3){V(ee,pe);continue}if(pe.visible=(!G||ee==="ZHC-008")&&Z<(pe.visible?166:150),!!pe.visible)for(let Ee of pe.children){let Ce=Ee.userData,Fe=be.distanceTo(Ce.center);if(Ee.visible=Fe<(Ee.visible?157:142),!Ee.visible)continue;let st=Fe<(Ce.near?.visible?29:24);st&&!U&&!k&&(k=!0,S("\u516C\u5171\u5BB6\u5177.glb").then(z=>{U=z}).catch(console.error).finally(()=>{k=!1})),st&&U&&!Ce.near&&(Ce.near=y(Ee,U),Ee.add(Ce.near)),Ce.near&&(Ce.near.visible=st),Ce.far.visible=!(Ce.near&&st)}}}}return{setEnvironmentShader(O){u=O},data:t,shade:f,stream:F,ensure:T,blocked:P,night:l,zones:n}}var Zo=class s extends Nt{constructor(){let e=s.SkyShader,t=new zn({name:e.name,uniforms:Zc.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:en,depthWrite:!1});super(new bi(1,1,1),t),this.isSky=!0}};Zo.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new D},up:{value:new D(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Jo=async s=>{let e=await fetch(s);if(!e.ok)throw Error(s+" "+e.status);return e.json()};function Hh(s,e){let t=e[s.name];t&&(s.color.multiply(new Ze(...t.slice(0,3))),s.roughness=t[3])}function Wp(){let s=document.createElement("canvas"),e={antialias:!fs,alpha:!1,depth:!0,powerPreference:"default"},t=s.getContext("webgl2",e);if(!t)throw Error("WebGL2");let n=!!t.getExtension("EXT_clip_control");return new el({...e,canvas:s,context:t,reversedDepthBuffer:n,logarithmicDepthBuffer:!n})}async function Xp(s,e,t,n){let i=s.capabilities.reversedDepthBuffer;s.localClippingEnabled=!0,s.outputColorSpace=zt,s.toneMapping=hc,s.toneMappingExposure=1.12,s.shadowMap.enabled=!0,s.shadowMap.type=ic,s.shadowMap.autoUpdate=!1;let r=new rs,o=new Rt(43,1,.22,1500),a=new Zo;a.scale.setScalar(1400),a.material.depthWrite=!1,a.material.depthTest=!1,a.renderOrder=-1e4;let c=a.material.uniforms;c.turbidity.value=3.6,c.rayleigh.value=1.3,c.mieCoefficient.value=.004,c.mieDirectionalG.value=.8,c.sunPosition.value.set(-.65,.78,.55);let l=new zr(s),u=new rs;u.add(a);let h=l.fromScene(u,.01,.1,2200,{size:fs?64:128});r.environment=h.texture,r.add(a);function f(){u.add(a),h.dispose(),h=l.fromScene(u,.01,.1,2200,{size:64}),r.environment=h.texture,r.add(a)}r.environmentIntensity=.24,r.fog=new Ls(14147814,46e-5),r.background=new Ze(14279137);let d=new Lo(15922943,10721921,.77),g=new Hs(16772045,2.2);g.position.set(-180,330,120),g.castShadow=!0,r.add(d,g,g.target),g.shadow.camera._reversedDepth=i,Object.assign(g.shadow.camera,{left:-246,right:246,top:218,bottom:-218,near:25,far:700}),g.shadow.camera.updateProjectionMatrix(),g.shadow.normalBias=.022,g.shadow.bias=i?12e-5:-12e-5;let b=new Ai,m=new Map,p=[],v=[],x=new WeakSet,_=new Ft(new D(0,1,0),2e3),M=_.clone(),S=_.clone(),[y,I,T]=await Promise.all([Jo("\u673A\u4F4D\u4E0E\u5BA4\u5185\u7167\u660E.json"),Gp(r,b),Jo("surface-finish.json")]),w=[],P=new Ft(new D(0,1,0),2e3);for(let fe of y.lights.filter(C=>["\u95E8\u5385\u6F2B\u5C04 \xB7 \u6A21\u62DF.001","\u9876\u68DA\u6F2B\u5C04 \xB7 \u6A21\u62DF","\u5EA7\u533A\u53CD\u5C04\u8865\u5149 \xB7 \u865A\u62DF","\u53F0\u53E3\u5C55\u793A\u5149 \xB7 \u865A\u62DF.001"].includes(C.name))){let C=fe.name.startsWith("\u53F0\u53E3"),A=new Gi(C?16764819:16772823,C?46:Math.max(120,fe.power)*.81,C?19:30,2);A.position.fromArray(fe.pos),r.add(A),C&&w.push(A)}let N=fs?"low":"mid",L;function U(){s.setSize(innerWidth,innerHeight),o.aspect=innerWidth/innerHeight,o.updateProjectionMatrix()}function k(fe){N=fe;let C=Math.min(2,devicePixelRatio),A=Math.min(fe==="high"?1.6:fe==="mid"?1.25:.92,C);s.setPixelRatio(Math.min(A,Math.sqrt({high:35e5,mid:19e5,low:85e4}[fe]/Math.max(1,innerWidth*innerHeight))));let H=fe==="high"?2048:fe==="mid"?1024:512;H!==g.shadow.mapSize.x&&(g.shadow.mapSize.set(H,H),g.shadow.map?.dispose(),g.shadow.map=null),s.shadowMap.needsUpdate=!0,U()}addEventListener("resize",()=>k(N)),k(N);let V=await Hp({scene:r,camera:o,renderer:s,sky:a,sun:g,hemi:d,rooms7:I});I.setEnvironmentShader(V.bind);let F=V.st,O=V.api,G=fe=>O.update({light:fe});function ee(fe,C){for(let H=fe;H;H=H.parent)if(H.userData.buildingId&&n.has(H.userData.buildingId))return H.userData.buildingId;if(C==="theatre")return"ZHC-008";if(C==="field")return"ZHC-009";let A;for(let H=fe;H&&!A;H=H.parent)A=H.name.match(/^ZHC-[0-9A-Z]+/)?.[0];if(A)return A;if(C==="plaza"&&!/草缘|广场扇形|低位灯/.test(fe.name))return"ZHC-008";if(/女生公寓/.test(fe.name))return"ZHC-007";if(/男生公寓/.test(fe.name))return"ZHC-006";if(/元培楼/.test(fe.name))return"ZHC-001"}function oe(fe,C){let A=[];fe.traverse(xe=>{xe.isMesh&&/窗后遮挡|窗后浅层墙段/.test(xe.name)&&A.push(xe)});for(let xe of A)xe.removeFromParent();fe.updateMatrixWorld(!0);let H=new Map,K=new Map;fe.traverse(xe=>{if(!xe.isMesh)return;let me=ee(xe,C);xe.userData.building=me;let ae=xe.material;if(me==="ZHC-004"){let ce=/上屋面|薄檐挑板|屋面可见横梁/.test(xe.name),ye=ae.uuid+"J"+ce;if(!K.has(ye)){let ze=ae.clone();ze.clippingPlanes=[ce?M:_,S],ze.clipShadows=!0,K.set(ye,ze)}ae=xe.material=K.get(ye)}if(me==="ZHC-008"){let ce=/屋面|屋盖|盖板|反声顶|顶棚|顶灯|圆形漫射灯面/.test(xe.name)?"roof":"body",ye=ae.uuid+ce;if(!K.has(ye)){let ze=ae.clone();ze.clippingPlanes=[P],ze.clipShadows=!0,K.set(ye,ze),p.push({material:ze,part:ce})}ae=xe.material=K.get(ye)}if(xe.receiveShadow=!0,xe.castShadow=!ae.transparent,(C==="site"&&!/桥面|桥头坡接|支承|栏|柱|遮阳|棚|灯|牌|墙|凳|弯管|出水口|消火栓/.test(xe.name)||C==="field"&&/草皮|跑道基面|标线|中圈/.test(xe.name))&&(xe.castShadow=!1),!x.has(ae)){x.add(ae),Hh(ae,T);for(let ce of[ae.map,ae.normalMap,ae.roughnessMap,ae.metalnessMap])ce&&(ce.anisotropy=Math.min(ce===ae.map?8:4,s.capabilities.getMaxAnisotropy()),ce.generateMipmaps=!0,ce.minFilter=Tn);if(ae.normalMap&&ae.normalScale.multiplyScalar(.67),/玻璃/.test(ae.name)){ae.transmission&&(ae.transmission=0);let ce=/淡青/.test(ae.name);ae.roughness=ce?.16:.1,ae.metalness=.035,ae.color.setRGB(ce?.25:.46,ce?.38:.54,ce?.36:.51),ae.envMapIntensity=ce?1:.87,ae.transparent=!0,ae.opacity=ce?.31:.235,ae.depthWrite=!1,ae.side=ln,I.shade(ae,!0)}C==="theatre"&&/座椅软包/.test(ae.name)&&(ae.roughness=.94,ae.metalness=0,ae.envMapIntensity=.35),(C.startsWith("interior-")||/公共空间地坪|室内暖白|木面|哑光灰|软包|吸声|思危厅|餐厅抛光/.test(ae.name))&&I.shade(ae),/朱雀河|池水/.test(ae.name)&&(ae.transmission=0),/朱雀河/.test(ae.name)&&(ae.roughness=.22,ae.metalness=.28,ae.envMapIntensity=.84),/池水/.test(ae.name)&&(ae.transparent=!0,ae.opacity=.27,ae.depthWrite=!1,ae.side=ln)}if(V.bind(xe,C),ae.transparent&&(xe.renderOrder=/玻璃/.test(ae.name)?3:2),!me||xe.isInstancedMesh||ae.transparent||!xe.castShadow)return;let De=me+"|"+ae.uuid+"|"+Object.keys(xe.geometry.attributes).sort().join(",");H.has(De)||H.set(De,[]),H.get(De).push(xe)});let ue=t(fe,C);for(let xe of H.values()){if(xe.length<2)continue;let me=xe[0],ae=xe.map(ce=>ce.geometry.clone().applyMatrix4(ce.matrixWorld)),De=Xr(ae);if(De){let ce=new Nt(De,me.material);ce.name=me.name,ce.userData.building=me.userData.building,ce.castShadow=!0,ce.receiveShadow=!0,xe.forEach(ye=>ye.removeFromParent()),fe.add(ce)}ae.forEach(ce=>ce.dispose())}m.set(C,fe),r.add(fe),s.shadowMap.needsUpdate=!0;let ne=new Set([...K.values()]);return()=>{ue?.();for(let xe=p.length-1;xe>=0;xe--)ne.has(p[xe].material)&&p.splice(xe,1)}}let re=null,Ae=0;async function ke(){return Ae=performance.now(),L||(L=Promise.all([b.loadAsync("theatre.glb"),b.loadAsync("\u5267\u573A\u706F\u9762.glb"),b.loadAsync("stage-finish.glb")]).then(([fe,C,A])=>{fe.scene.add(C.scene,A.scene);let H=oe(fe.scene,"theatre"),K=Yi(fe.scene);return re=()=>{H(),fe.scene.removeFromParent(),m.delete("theatre"),K(),L=null,re=null},fe.scene}).catch(fe=>{throw L=null,fe})),L}let be=new Map,Z=new Map,se=new ki({vertexColors:!0,roughness:.87,side:Ot}),pe=["west","teaching","yanpei-shell","plaza","planting"];(await e).scene.traverse(fe=>{let C=fe.userData.district;if(!fe.isMesh||!pe.includes(C))return;be.has(C)||be.set(C,new Ut);let A=new Nt(fe.geometry,se);A.userData={...fe.userData},A.geometry.computeVertexNormals(),A.receiveShadow=!0,A.castShadow=C!=="planting",be.get(C).add(A)});for(let[fe,C]of be)m.set(fe,C),r.add(C);let Ce={fixings:"\u8FD1\u666F\u5B89\u88C5\u4EF6",details12:"\u7EC6\u90E812"},Fe={west:[-303,-131,-39,138],teaching:[15,-108,82,-2],"yanpei-shell":[-49,0,51,100],plaza:[-55,88,65,211],planting:[-298,-124,231,196],avenue:[46,113,145,210],"interior-ZHC-001":[18,-106,78,-4],"interior-ZHC-002":[-116,-40,-49,4],"interior-ZHC-003":[-118,55,-38,133],"interior-ZHC-005":[-47,2,50,98],"interior-ZHC-006":[-213,-62,-132,19],"interior-ZHC-007":[-148,-15,-89,69],"interior-ZHC-P15":[-240,-125,-178,-26],details12:[-118,-105,103,185],joints:[-121,50,-37,136],fixings:[-121,-103,95,194]};function st(fe,C){let[A,H,K,ue]=Fe[fe];return Math.hypot(Math.max(0,A-C.x,C.x-K),Math.max(0,H-C.z,C.z-ue),Math.max(0,C.y-18))}let z=fe=>fe==="planting"?95:fe.startsWith("interior-")?23:pe.includes(fe)?105:53;function tt(fe,C=1){let A=Z.get(fe);if(A?.task)return A.task;let H={last:performance.now()};Z.set(fe,H);let K=[b.loadAsync((Ce[fe]||fe)+".glb",void 0,C)];return fe==="teaching"&&K.push(b.loadAsync("lawn-sign.glb",void 0,C)),(fe==="interior-ZHC-001"||fe==="interior-ZHC-005")&&K.push(b.loadAsync(fe+"-study.glb",void 0,C)),H.task=Promise.all(K).then(([{scene:ue},...ne])=>{for(let me of ne)ue.add(me.scene);let xe=be.get(fe);return H.clear=oe(ue,fe),H.release=Yi(ue),H.root=ue,xe&&r.remove(xe),ue}).catch(ue=>{throw H.task=null,H.retry=performance.now()+2e4,ue}),H.task}function We(fe,C){let A=C.root;if(!A)return;C.clear?.(),r.remove(A),m.delete(fe),C.release();let H=be.get(fe);H&&(H.visible=!0,r.add(H),m.set(fe,H)),Z.delete(fe),s.shadowMap.needsUpdate=!0}function _e(fe,C){let A=performance.now();Math.hypot(fe.x-4,fe.z-154,fe.y-7)<115?Ae=A:re&&A-Ae>9e4&&re();for(let H of Object.keys(Fe)){let K=st(H,fe),ue=Z.get(H);!C&&(K<z(H)||N==="high"&&pe.includes(H))?(ue&&(ue.last=A),!ue?.task&&!(A<ue?.retry)&&tt(H,0).catch(()=>{})):ue?.root&&K>z(H)+45&&A-ue.last>(fs?22e3:45e3)&&We(H,ue)}}async function Re(fe){let A=[{"ZHC-001":"teaching","ZHC-005":"yanpei-shell","ZHC-002":"west","ZHC-003":"plaza","ZHC-008":"plaza"}[fe],"interior-"+fe,"details12"].filter(H=>Fe[H]);await Promise.all(A.map(H=>tt(H)))}async function je(fe){await Promise.all(Object.keys(Fe).filter(C=>st(C,fe)<z(C)).map(C=>tt(C)))}let Te=[];for(let fe of["site","entrance","field","forecourt","perimeter"]){let{scene:C}=await b.loadAsync(fe+".glb");oe(C,fe),fe==="perimeter"&&C.traverse(A=>{A.isInstancedMesh&&(/近景竖栏/.test(A.name+" "+A.geometry.name+" "+A.parent?.name)||A.material.name.startsWith("15 \u7EFF\u7F18\u53F6\u7247"))&&(A.computeBoundingSphere(),Te.push(A))})}function Oe(fe){for(let C of Te)C.visible=C.boundingSphere.distanceToPoint(fe)<(C.visible?140:125)}let ut=await Tp(r,b,V.uniforms);return{finishes:T,turfFrame:ut,restoreSky:f,stream:_e,ensureWalk:je,ensureRoom:Re,perimeterFrame:Oe,juewenPlane:_,juewenRoof:M,juewenBottom:S,stageLights:w,restPlane:P,climate:V,rooms7:I,sun:g,hemi:d,sky:a,scene:r,camera:o,renderer:s,rig:y,loads:v,districts:m,sections:p,quality:k,environment:G,environmentControl:O,skyState:F,loadTheatre:ke,depthMode:i?"\u53CD\u5411\u6DF1\u5EA6":"\u5BF9\u6570\u6DF1\u5EA6",clipNear:.22,get level(){return N}}}function qp(s,e){let{renderer:t,scene:n,camera:i,climate:r}=s,o=r.uniforms,a=!1,c=new _n(640,360,{type:Yn,minFilter:Tt,magFilter:Tt}),l=new Rt,u=new D,h=new D,f=new D(0,1,0),d=-.96,g=new D(1e4,0,0),b=new Wt,m=0;return o.riverImage.value=c.texture,p=>{a&&s.level==="low"&&(c.dispose(),a=!1);let v=i.position;if(!(v.y<24&&v.y>d&&Math.abs(v.z-(-145.4+.089*v.x))<46)||s.level==="low"){o.riverMix.value=0,m=0;return}if(m-=p,m>0)return;let _={low:448,mid:640,high:896}[s.level],M=Math.max(1,Math.min(896,Math.round(_/i.aspect)));(c.width!==_||c.height!==M)&&c.setSize(_,M),m=g.distanceToSquared(v)<.035**2&&b.angleTo(i.quaternion)<.008?.28:s.level==="low"?.15:s.level==="high"?.065:.1,g.copy(v),b.copy(i.quaternion),i.updateMatrixWorld(),l.position.copy(v),l.position.y=2*d-v.y,l.up.copy(h.set(0,1,0).applyQuaternion(i.quaternion).reflect(f)),l.lookAt(u.set(0,0,-1).applyQuaternion(i.quaternion).reflect(f).add(l.position)),l.near=i.near,l.far=i.far,l.fov=Pt.radToDeg(2*Math.atan(1.21*Math.tan(Pt.degToRad(i.fov/2)))),l.aspect=i.aspect,l._reversedDepth=i.reversedDepth,l.updateProjectionMatrix(),l.updateMatrixWorld();let y=t.getRenderTarget(),I=e.map(w=>w.visible);e.forEach(w=>w.visible=!1);let T=t.shadowMap.needsUpdate;t.shadowMap.needsUpdate=!1;try{a=!0,t.setRenderTarget(c),t.render(n,l),o.riverProjection.value.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),o.riverMix.value=1}finally{t.shadowMap.needsUpdate=T,e.forEach((w,P)=>w.visible=I[P]),t.setRenderTarget(y)}}}var jr=s=>document.getElementById(s),ds=["\u4E00\u5C42\u4F11\u95F2\u5385","\u4E8C\u5C42\u56FE\u4E66\u9986","\u4E09\u5C42\u7BEE\u7403\u573A"];async function jp(s){let{campus:e,space:t,state:n,orbit:i,panel:r,el:o,btn:a,setMode:c,setPose:l,dissolve:u,status:h,goRoad:f,hidePanel:d,enterWalk:g}=s,{scene:b,camera:m,renderer:p,climate:v,environmentControl:x}=e,_=await(await fetch("\u7279\u5199\u673A\u4F4D.json")).json(),{views:M,seats:S,angle:y,origin:I}=_,T=new Ai,w=e.juewenPlane,P=new Xi,N=[],L=new D,U=new D(..._.boatCenter),k=new Map;function V(Q){return k.has(Q)||k.set(Q,T.loadAsync(Q).then(Ye=>Ye.scene).catch(Ye=>{throw k.delete(Q),Ye})),k.get(Q)}let[F,O]=await Promise.all([V("juewen-shell.glb"),V("river-ends.glb")]),G=new Ut,ee=new Ut,oe=new Ut;G.add(F),b.add(ee,oe,G);let re=[];e.districts.get("site").traverse(Q=>{Q.isMesh&&/朱雀河/.test(Q.material.name)&&re.push(Q)});let Ae=re.find(Q=>Q.name.includes("WATER")).material;O.traverse(Q=>{Q.isMesh&&(Q.material=Ae,re.push(Q))}),b.add(O);let ke=qp(e,re),be=new Map;function Z(Q,Ye){Q.traverse(Ne=>{if(Ne.isMesh){if(Ye){Ne.userData.building="ZHC-004";let it=/Roof|L3_线灯/.test(Ne.name),ct=Ne.material.uuid+it;if(!be.has(ct)){let nt=Ne.material.clone();Hh(nt,e.finishes),nt.clippingPlanes=[it?e.juewenRoof:w,e.juewenBottom],nt.clipShadows=!0,/玻璃/.test(nt.name)&&nt.transmission>0&&(nt.transmission=0,nt.transparent=!0,nt.opacity=.24,nt.roughness=.12,nt.metalness=.035,nt.color.setRGB(.42,.5,.52)),nt.side=nt.transparent?Ot:nt.side,e.rooms7.shade(nt),be.set(ct,nt)}Ne.material=be.get(ct)}v.bind(Ne,Ye?"juewen":"river-detail"),Ne.receiveShadow=!0,Ne.castShadow=!Ne.material.transparent,Ne.material.map&&(Ne.material.map.anisotropy=Math.min(8,p.capabilities.getMaxAnisotropy())),Ne.material.transparent&&(Ne.material.depthWrite=!1,Ne.renderOrder=3)}}),Q.updateMatrixWorld(!0)}Z(G,!0),t.add(G,"juewen");let se=[];F.traverse(Q=>{Q.isMesh&&Q.name.startsWith("ZHC-004")&&se.push(Q)});let pe,Ee,Ce=0;function Fe(){return Ce=performance.now(),pe||(pe=Promise.all([V("dock.glb"),V("eight.glb")]).then(([Q,Ye])=>{Z(Q,!1),Z(Ye,!1),oe.add(Q),ee.add(Ye);let Ne=t.add(Q,"pier"),it=Yi(Q),ct=Yi(Ye);Ee=()=>{Ne?.(),Q.removeFromParent(),Ye.removeFromParent(),it(),ct(),k.delete("dock.glb"),k.delete("eight.glb"),pe=null,Ee=null,p.shadowMap.needsUpdate=!0},p.shadowMap.needsUpdate=!0}).catch(Q=>{throw pe=null,Q})),pe}let st=document.createElement("canvas");st.width=st.height=64;let z=st.getContext("2d"),tt=z.createRadialGradient(32,32,0,32,32,32);tt.addColorStop(0,"rgba(37,30,22,.43)"),tt.addColorStop(.51,"rgba(42,35,25,.25)"),tt.addColorStop(1,"rgba(48,43,34,0)"),z.fillStyle=tt,z.fillRect(0,0,64,64);let We=new fn({map:new Us(st),transparent:!0,depthWrite:!1,clippingPlanes:[w,e.juewenBottom]}),_e=new Rn(new Bi(1,1).rotateX(-Math.PI/2),We,_.obstacles.length),Re=new yt;_.obstacles.forEach(([Q,Ye,Ne,it,ct],nt)=>{Re.position.set(I[0]+Math.cos(y)*Q-Math.sin(y)*Ye,Ne+.006,-I[1]-Math.sin(y)*Q-Math.cos(y)*Ye),Re.rotation.y=y,Re.scale.set(it*1.7,1,ct*1.85),Re.updateMatrix(),_e.setMatrixAt(nt,Re.matrix)}),_e.computeBoundingSphere(),_e.renderOrder=1;let je=_.obstacles,Te=Math.cos(y),Oe=Math.sin(y),ut=t.furniture;t.furniture=(Q,Ye,Ne)=>{if(ut(Q,Ye,Ne))return!0;let it=Q-I[0],ct=-Ye-I[1],nt=Te*it+Oe*ct,$e=-Oe*it+Te*ct;return nt>=0&&nt<=74&&$e>=2&&$e<=40&&je.some(([ht,R,q,Y,$,W])=>Ne+.2<q+W&&Ne+1.72>q&&Math.abs(nt-ht)<Y/2+.24&&Math.abs($e-R)<$/2+.24)};let fe=new Ut,C=new Map,A=[];b.add(fe);let H,K,ue=0;function ne(Q){let Ye=new Set;return Q.traverse(Ne=>{Ne.isMesh&&Ye.add(Ne.material)}),()=>{for(let[Ne,it]of be)Ye.has(it)&&be.delete(Ne)}}function xe(){return H||(H=V("juewen.glb").then(async Q=>{Z(Q,!0),await p.compileAsync(Q,m,b),G.add(Q),b.add(_e);let Ye=t.add(Q,"juewen"),Ne=Yi(Q),it=ne(Q);K=()=>{Ye?.(),Q.removeFromParent(),_e.removeFromParent(),Ne(),it(),k.delete("juewen.glb"),H=null,K=null},p.shadowMap.needsUpdate=!0}).catch(Q=>{throw H=null,Q})),H}function me(Q){if(C.has(Q))return C.get(Q).task;let Ye=Q===1?"reading-library.glb":"reading-lounge.glb",Ne={};return C.set(Q,Ne),Ne.task=V(Ye).then(async it=>{it.updateMatrixWorld(!0);let ct=new Map,nt=[],$e=[];it.traverse(Y=>{if(!Y.isMesh)return;let $=Y.getWorldPosition(new D),W=Y.geometry.uuid+"-"+Y.material.uuid+"-"+Math.floor($.y/4);ct.has(W)||ct.set(W,[]),ct.get(W).push(Y)});let ht=new Ut;for(let Y of ct.values()){let $=Y[0],W=new Rn($.geometry,$.material,Y.length);if(W.name=$.name,Y.forEach((we,Le)=>W.setMatrixAt(Le,we.matrixWorld)),W.computeBoundingSphere(),ht.add(W),$.name.includes("\u66F2\u6728\u9605\u8BFB\u6905")&&nt.push(W),$.name.includes("\u901A\u666F\u4E66\u67B6")){let we=$.geometry,Le=we.attributes.color,He=we.index,E=[],j=[new Ze(14736333),new Ze(14076851)],J=new Ze;for(let Ve=0;Ve<He.count;Ve+=3)J.fromBufferAttribute(Le,He.getX(Ve)),!j.some(Xe=>Math.abs(Xe.r-J.r)+Math.abs(Xe.g-J.g)+Math.abs(Xe.b-J.b)<.024)&&E.push(He.getX(Ve),He.getX(Ve+1),He.getX(Ve+2));let ge=new Xt;for(let[Ve,Xe]of Object.entries(we.attributes))ge.setAttribute(Ve,Xe);ge.setIndex(E);let Se=new Rn(ge,$.material,W.count);Se.instanceMatrix=W.instanceMatrix,Se.name=W.name+"_\u8FDC\u666F",Se.computeBoundingSphere(),Se.visible=!1,ht.add(Se),$e.push({mesh:W,far:Se,center:W.boundingSphere.center.clone()})}}Z(ht,!0),await p.compileAsync(ht,m,b),A.push(...$e),N.push(...nt),fe.add(ht);let R=Yi(ht),q=ne(ht);Ne.release=()=>{for(let Y of $e)A.splice(A.indexOf(Y),1);for(let Y of nt)N.splice(N.indexOf(Y),1);ht.removeFromParent(),R(),q(),k.delete(Ye),C.delete(Q)},p.shadowMap.needsUpdate=!0}).catch(it=>{throw C.delete(Q),it}),Ne.task}function ae(Q=[0,1]){return ue=performance.now(),Promise.all([xe(),...Q.map(me)])}let De,ce,ye=0;function ze(){return ye=performance.now(),De||(De=V("library-finish.glb").then(async Q=>{Z(Q,!0),await p.compileAsync(Q,m,b),G.add(Q);let Ye=Yi(Q),Ne=new Set;Q.traverse(it=>{it.isMesh&&Ne.add(it.material)}),ce=()=>{Q.removeFromParent(),Ye(),k.delete("library-finish.glb");for(let[it,ct]of be)Ne.has(ct)&&be.delete(it);De=null,ce=null,p.shadowMap.needsUpdate=!0},p.shadowMap.needsUpdate=!0}).catch(Q=>{throw De=null,Q})),De}function X(Q,Ye=55){l(new D(...Q[0]),new D(...Q[1]),Ye)}function te(){for(let Q of[w,e.juewenRoof,e.juewenBottom])Q.normal.set(0,1,0),Q.constant=2e3}let ve=null,B=0,de=!1,he=!1,Pe=0;function Me(){ve&&(te(),ee.position.set(0,0,0),v.uniforms.eWake.value.z=0,p.shadowMap.needsUpdate=!0),ve=null,B=0,de=!1,he=!1,Pe=0}function le(Q,Ye){return a(jr("actions"),Q,Ye)}function Be(Q){let Ye=Q==="\u96E8\u540E\u6CB3\u5CB8"||Q==="\u96E8\u5929",Ne={\u6E05\u6668:6.7,\u5348\u540E:14,\u65E5\u843D:17.6,\u96E8\u5929:14.2,\u96E8\u540E\u6CB3\u5CB8:16.1}[Q];Ye&&ve==="\u6C34\u4E0A\u5DE1\u6E38"&&vt("\u96E8\u540E\u6CB3\u5CB8"),x.update({hour:Ne,weather:Ye?"\u5C0F\u96E8":"\u6674\u5929",season:"\u79CB\u5B63"})}function et(Q){for(let Ye of["\u6E05\u6668","\u5348\u540E","\u65E5\u843D",Q?"\u96E8\u540E\u6CB3\u5CB8":"\u96E8\u5929"])le(Ye,()=>{Q&&Ye==="\u96E8\u540E\u6CB3\u5CB8"&&vt(Ye),Be(Ye)});le("\u73AF\u5883\u97F3",()=>{v.sound.unlock(),x.update({audio:!x.getState().audio,bgm:0,ambience:.52}),h(x.getState().audio?"\u73AF\u5883\u97F3\u5DF2\u5F00\u542F":"\u73AF\u5883\u97F3\u5DF2\u5173\u95ED")})}function bt(){for(let Q of ds)le(Q,()=>vt(Q)).classList.toggle("active",Q===ve);le("\u5EFA\u7B51\u5256\u9762",()=>vt("\u7EB5\u5256\u9762")),le("\u8FD4\u56DE\u6821\u56ED\u9053\u8DEF",f)}function ft(Q){return[...ds,"\u7A97\u8FB9\u684C\u6905","\u901A\u666F\u4E66\u67B6","\u7BEE\u67B6\u7EC6\u90E8","\u9605\u8BFB\u5E2D","\u7A97\u8FB9\u4F11\u606F"].includes(Q)}function Kt(Q){return["\u8D5B\u8247\u7801\u5934","\u8D5B\u8247\u5668\u6750","\u6C34\u4E0A\u5DE1\u6E38","\u96E8\u540E\u6CB3\u5CB8","\u6731\u96C0\u6CB3"].includes(Q)}async function vt(Q,Ye=null){let Ne=++n.revision,it=Kt(Q);(it?!pe:!H)&&h(it?"\u6B63\u5728\u8F7D\u5165\u7801\u5934\u4E0E\u8D5B\u8247\u2026":"\u6B63\u5728\u8F7D\u5165\u697C\u5C42\u4E0E\u5BB6\u5177\u2026");let ct=["\u4E8C\u5C42\u56FE\u4E66\u9986","\u901A\u666F\u4E66\u67B6","\u9605\u8BFB\u5E2D","\u4E8C\u5C42\u5E73\u5207","\u7EB5\u5256\u9762","\u53BB\u9876","\u5B8C\u6574\u5EFA\u7B51"].includes(Q),nt=Wr(it?"river":ct?"library":"floors",Q,it?"\u6362\u4E00\u4E2A\u89D2\u5EA6\uFF0C\u8BA4\u8BC6\u6821\u56ED\u3002":ct?"\u6B63\u5728\u5F00\u542F\u4E00\u6BB5\u9605\u8BFB\u65F6\u5149\u3002":"\u6B63\u5728\u5C55\u5F00\u53A5\u6587\u697C\u7684\u4E09\u5C42\u7A7A\u95F4\u3002");try{if(it)await Fe();else{let $e=ds[0]===Q||["\u7A97\u8FB9\u4F11\u606F","\u7A97\u8FB9\u684C\u6905","\u9996\u5C42\u5E73\u5207"].includes(Q)?[0]:["\u4E8C\u5C42\u56FE\u4E66\u9986","\u9605\u8BFB\u5E2D","\u901A\u666F\u4E66\u67B6","\u4E8C\u5C42\u5E73\u5207"].includes(Q)?[1]:[ds[2],"\u7BEE\u67B6\u7EC6\u90E8","\u4E09\u5C42\u5E73\u5207"].includes(Q)?[]:[0,1];await ae($e),ct&&await ze()}}catch{Ne===n.revision&&(r("\u8D44\u6E90\u8F7D\u5165\u4E2D\u65AD",Q),o("p","\u8BF7\u68C0\u67E5\u7F51\u7EDC\u8FDE\u63A5\u540E\u91CD\u8BD5\u3002",jr("copy")),le("\u91CD\u65B0\u8F7D\u5165",()=>vt(Q,Ye)),le("\u8FD4\u56DE\u4E0A\u4E00\u753B\u9762",d),le("\u8F7B\u91CF\u5BFC\u89C8",()=>location.assign("lite.html")),h("\u8F7D\u5165\u4E2D\u65AD"));return}finally{nt()}if(Ne===n.revision){if(u(),c("feature"),ve=Q,n.room=Q,ft(Q)){let $e=Q==="\u7A97\u8FB9\u4F11\u606F"||Q==="\u7A97\u8FB9\u684C\u6905"?0:Q==="\u9605\u8BFB\u5E2D"||Q==="\u901A\u666F\u4E66\u67B6"?1:Q==="\u7BEE\u67B6\u7EC6\u90E8"?2:ds.indexOf(Q);n.selected=s.get("ZHC-004");let ht=Q==="\u9605\u8BFB\u5E2D"||Q==="\u7A97\u8FB9\u4F11\u606F",R=ht?Ye||S[$e][1]:M[Q];X(R,ht?62:61),r("\u53A5\u6587\u697C\u3000/\u3000"+["\u4E00\u5C42","\u4E8C\u5C42","\u4E09\u5C42"][$e],Q),o("p",ht?"\u62D6\u52A8\u753B\u9762\u73AF\u987E\u3002":["\u7A97\u8FB9\u662F\u5706\u684C\uFF0C\u5385\u5185\u7684\u957F\u65B9\u684C\u914D\u6728\u80CC\u94A2\u7BA1\u6905\u3002\u70B9\u51FB\u6905\u5B50\u53EF\u4EE5\u5C31\u5EA7\u73AF\u987E\u3002","\u4E66\u67B6\u5916\u4FA7\u8BBE\u6709\u7070\u8272\u9759\u97F3\u8231\uFF0C\u9605\u8BFB\u957F\u684C\u4E0A\u65B9\u662F\u94F6\u7070\u8272\u4F9B\u7535\u67B6\u3002\u70B9\u51FB\u5EA7\u6905\u53EF\u5C31\u5EA7\u3002","\u62AC\u5934\u53EF\u89C1\u6728\u8272\u683C\u6805\u548C\u60AC\u540A\u7BEE\u67B6\uFF0C\u6CBF\u8FB9\u7EBF\u53EF\u4EE5\u6B65\u884C\u5230\u7BEE\u4E0B\u3002"][$e],jr("copy")),ht||le("\u5728\u6B64\u6B65\u884C",()=>g(M[ds[$e]],ds[$e])),$e<2?(le($e===1?"\u7A97\u8FB9\u9605\u8BFB\u5E2D":"\u7A97\u8FB9\u4F11\u606F",()=>vt($e===1?"\u9605\u8BFB\u5E2D":"\u7A97\u8FB9\u4F11\u606F")),le($e===1?"\u4E66\u67B6\u8FD1\u666F":"\u7A97\u8FB9\u684C\u6905",()=>vt($e===1?"\u901A\u666F\u4E66\u67B6":"\u7A97\u8FB9\u684C\u6905")),$e===1&&et(!1)):le("\u7BEE\u67B6\u7EC6\u90E8",()=>vt("\u7BEE\u67B6\u7EC6\u90E8")),bt(),o("p","\u73B0\u884C\u697C\u5C42\u7528\u9014\u7ECF\u59D4\u6258\u65B9\u786E\u8BA4\u3002\u5BB6\u5177\u6B3E\u5F0F\u53C2\u8003\u5B9E\u666F\uFF0C\u6570\u91CF\u53CA\u4F4D\u7F6E\u4E3A\u4F30\u7B97\u3002",jr("copy"),"source")}else if(Kt(Q)){if(n.selected=null,Q==="\u6C34\u4E0A\u5DE1\u6E38"&&/雨|雪/.test(x.getState().weather))return vt("\u96E8\u540E\u6CB3\u5CB8");if(Q==="\u96E8\u540E\u6CB3\u5CB8"&&!/雨/.test(x.getState().weather)&&x.update({hour:16.1,weather:"\u5C0F\u96E8"}),r("Rowing on the Zhuque River",Q==="\u8D5B\u8247\u7801\u5934"?"\u6CDB\u821F\u6731\u96C0":Q),o("p",Q==="\u6C34\u4E0A\u5DE1\u6E38"?"\u6CBF\u6731\u96C0\u6CB3\u7F13\u884C\uFF0C\u524D\u65B9\u662F\u6865\uFF0C\u53F3\u4FA7\u662F\u6821\u56ED\u3002":Q==="\u8D5B\u8247\u5668\u6750"?"\u767D\u8272\u957F\u8247\u8BBE\u516B\u4E2A\u6ED1\u5EA7\uFF0C\u5355\u6868\u6868\u67B6\u6CBF\u4E24\u8237\u4EA4\u9519\u5E03\u7F6E\u3002\u8239\u6868\u5E73\u653E\u5728\u5CB8\u4FA7\u652F\u67B6\u4E0A\u3002":"\u4ECE\u6D6E\u52A8\u5E73\u53F0\u770B\u5411\u516B\u5EA7\u8D5B\u8247\u548C\u6CBF\u5CB8\u6821\u56ED\u3002\u7801\u5934\u4F4D\u7F6E\u4E0E\u8BBE\u5907\u5C3A\u5BF8\u4E3A\u5C55\u793A\u63A8\u5B9A\u3002",jr("copy")),Q==="\u6C34\u4E0A\u5DE1\u6E38"){B=0,Vn(0);let $e=le("\u6682\u505C\u5DE1\u6E38",()=>{de=!de,$e.textContent=de?"\u7EE7\u7EED\u5DE1\u6E38":"\u6682\u505C\u5DE1\u6E38"}),ht=le("\u56DE\u671B\u8247\u5C3E",()=>{he=!he,ht.textContent=he?"\u8F6C\u5411\u8247\u9996":"\u56DE\u671B\u8247\u5C3E"})}else X(M[Q],Q==="\u8D5B\u8247\u5668\u6750"?48:55);for(let[$e,ht]of[["\u8D5B\u8247\u7801\u5934","\u9760\u5CB8\u89C2\u5BDF"],["\u8D5B\u8247\u5668\u6750","\u67E5\u770B\u8D5B\u8247"],["\u6C34\u4E0A\u5DE1\u6E38","\u5F00\u59CB\u6C34\u4E0A\u5DE1\u6E38"]])$e!==Q&&le(ht,()=>{$e==="\u6C34\u4E0A\u5DE1\u6E38"&&/雨|雪/.test(x.getState().weather)&&Be("\u5348\u540E"),vt($e)});et(!0),le("\u8FD4\u56DE\u6821\u56ED\u9053\u8DEF",f),o("p","\u865A\u62DF\u6C34\u9762\u53C2\u89C2\u3002\u5B9E\u9645\u53C2\u89C2\u548C\u8FD0\u52A8\u6309\u5B66\u6821\u5B89\u6392\u3002",jr("copy"),"source")}else{if(n.selected=s.get("ZHC-004"),X(M[Q]||M.\u53BB\u9876,47),i.enabled=!0,Q==="\u7EB5\u5256\u9762"){let $e=new D(I[0]-Oe*20,0,-I[1]-Te*20);w.setFromNormalAndCoplanarPoint(new D(-Oe,0,-Te),$e),e.juewenRoof.copy(w)}else if(["\u9996\u5C42\u5E73\u5207","\u4E8C\u5C42\u5E73\u5207","\u4E09\u5C42\u5E73\u5207"].includes(Q)){let $e=["\u9996\u5C42\u5E73\u5207","\u4E8C\u5C42\u5E73\u5207","\u4E09\u5C42\u5E73\u5207"].indexOf(Q),ht=[.075,3.95,8.4][$e],R=[3.85,8.2,15.8][$e];w.normal.set(0,-1,0),w.constant=R,e.juewenRoof.copy(w),e.juewenBottom.normal.set(0,1,0),e.juewenBottom.constant=-ht}else Q==="\u53BB\u9876"&&(e.juewenRoof.normal.set(0,-1,0),e.juewenRoof.constant=16.6);r("\u53A5\u6587\u697C\u3000/\u3000\u5EFA\u7B51\u5256\u8BFB",Q);for(let $e of["\u5B8C\u6574\u5EFA\u7B51","\u53BB\u9876","\u7EB5\u5256\u9762","\u9996\u5C42\u5E73\u5207","\u4E8C\u5C42\u5E73\u5207","\u4E09\u5C42\u5E73\u5207"])le($e,()=>vt($e)).classList.toggle("active",$e===Q);bt()}p.shadowMap.needsUpdate=!0,h(Q)}}function Vn(Q){B=Math.min(68,B+Q);let Ye=B/68,Ne=96*(Ye-Math.sin(Ye*2*Math.PI)/(2*Math.PI)),it=5.5*(1-Math.exp(-Ne/18)),ct=_.phi,nt=-Math.cos(ct)*Ne-Math.sin(ct)*it,$e=Math.sin(ct)*Ne-Math.cos(ct)*it;ee.position.set(nt,.009*Math.sin(B*1.4)*Math.sin(Math.PI*Ye),$e);let ht=U.clone().add(ee.position);Pe=Pt.damp(Pe,he?1:0,1.1,Q);let R=ht.clone().add(new D(-5+10*Pe,1.22,.08)),q=(2.64-.29*Math.sin(Math.PI*Ye))*(1-Pe)+.12*Pe,Y=R.clone().add(new D(20*Math.cos(q),1.65-3.4*Pe,20*Math.sin(q)));l(R,Y,55),v.uniforms.eWake.value.set(ht.x,ht.z,Math.sin($n*Ye)**2),Ye===1&&vt("\u8D5B\u8247\u7801\u5934")}let $n=Math.PI,Ji=0,Ci=0;function Qn(Q,Ye){for(let nt of se)nt.visible=!e.districts.has("plaza");let Ne=m.position,it=performance.now();if(Kt(ve)||Ne.distanceToSquared(U)<70**2?Ce=it:Ee&&it-Ce>45e3&&Ee(),De&&Math.hypot(Ne.x-67,Ne.z-90,Ne.y-6)<88?ye=it:ce&&it-ye>45e3&&ce(),H){if(ve&&!Kt(ve)||Math.hypot(Ne.x-67,Ne.z-90,Ne.y-7)<100)ue=it;else if(K&&it-ue>45e3&&[...C.values()].every(nt=>nt.release)){for(let nt of C.values())nt.release();K(),p.shadowMap.needsUpdate=!0}}let ct=Ne.y<4?0:Ne.y<8.65?1:2;if(Ne.y<24&&(!H||ct<2&&!C.has(ct)||ct===1&&!De)&&it>=Ji){let nt=Ne.x-I[0],$e=-Ne.z-I[1],ht=Te*nt+Oe*$e,R=-Oe*nt+Te*$e;Math.hypot(Math.max(0,-ht,ht-74),Math.max(0,2-R,R-40))<9&&Promise.all([ae(ct===2?[]:[ct]),ct===1?ze():null]).catch(()=>{Ji=performance.now()+15e3})}!pe&&it>=Ci&&Ne.distanceToSquared(U)<38**2&&Fe().catch(()=>{Ci=performance.now()+15e3});for(let{mesh:nt,far:$e,center:ht}of A){let R=m.position.distanceToSquared(ht)<(nt.visible?62:51)**2;nt.visible=R,$e.visible=!R}{let nt=m.position.distanceToSquared(L.set(67,7,90));fe.visible=!Ye&&nt<(fe.visible?215:200)**2}if(ve==="\u6C34\u4E0A\u5DE1\u6E38"){if(/雨|雪/.test(x.getState().weather)){vt("\u96E8\u540E\u6CB3\u5CB8");return}de||Vn(Q)}}function ei(Q,Ye){if(!fe?.visible||!(ft(ve)||n.mode==="walk"))return!1;P.setFromCamera(new qe(Q*2/innerWidth-1,1-Ye*2/innerHeight),m);let Ne=P.intersectObjects(N)[0];if(!Ne||Ne.distance>8||P.intersectObjects([G,...e.districts.values(),fe],!0).filter($e=>$e.object.visible).some($e=>$e.distance<Ne.distance-.05&&!$e.object.material.transparent))return!1;let ct=Ne.point.y>4?1:0,nt=S[ct].reduce(($e,ht)=>Math.hypot(ht[0][0]-Ne.point.x,ht[0][2]-Ne.point.z)<Math.hypot($e[0][0]-Ne.point.x,$e[0][2]-Ne.point.z)?ht:$e);return vt(ct?"\u9605\u8BFB\u5E2D":"\u7A97\u8FB9\u4F11\u606F",nt),!0}function Ri(Q,Ye){ft(ve)&&(m.rotation.reorder("YXZ"),m.rotation.y-=Q*.003,m.rotation.x=Pt.clamp(m.rotation.x-Ye*.003,-1.15,1.15))}function Un(Q,Ye){P.setFromCamera(new qe(Q*2/innerWidth-1,1-Ye*2/innerHeight),m);let Ne=P.intersectObjects([oe,ee],!0)[0];return!Ne||P.intersectObjects([...e.districts.values()],!0).some(it=>it.distance<Ne.distance-.03&&!it.object.material.transparent)?!1:(vt("\u8D5B\u8247\u7801\u5934"),!0)}return{reflect:ke,open:vt,ensure:ae,ensureLibrary:ze,ensureRiver:Fe,leave:Me,frame:Qn,pan:Ri,pickSeat:ei,pickPier:Un,levels:ds,views:M,base:G,pier:oe,boat:ee,seats:S,get current(){return ve}}}var Bt=s=>document.getElementById(s);function Yp(s,e,t,n){let i="zhc.phase12.archive.1",r=new Set,o=null,a=null,c,l;try{let L=JSON.parse(localStorage.getItem(i)||"{}");for(let U of L.marks||[])r.add(U);o=L.last}catch{}function u(){try{localStorage.setItem(i,JSON.stringify({marks:[...r],last:o}))}catch{}}function h(L){L&&!r.has(L)&&(r.add(L),u())}let f=t.filter(L=>L.id!=="ZHC-P15");function d(){let L=Bt("recordList");L.replaceChildren();for(let[k,V]of Object.entries(s.records)){let F=document.createElement("li");F.textContent=V;let O=document.createElement("small");O.textContent=r.has(k)?"\u5DF2\u8BB0\u5F55":"\u5F85\u63A2\u7D22",F.classList.toggle("known",r.has(k)),F.append(O),L.append(F)}let U=f.filter(k=>r.has(k.id)).map(k=>k.name);Bt("visitedNames").textContent=U.length?"\u5DF2\u8FA8\u8BA4\u3000"+U.join("\u3001"):""}function g(L,U=[]){Bt("answer").textContent=L.replaceAll("{name}",s.name),Bt("answerSources").replaceChildren();for(let k of U){let[V,F]=e.sources[k],O=document.createElement(F?"a":"span");O.textContent=V,F&&(O.href=F,O.target="_blank",O.rel="noopener noreferrer"),Bt("answerSources").append(O)}}function b(L){g(L.a,L.sources),h(L.record),d()}function m(L){if(L=L.trim().toLowerCase(),!L)return;if(L.includes(s.name.toLowerCase())&&(L=L.replaceAll(s.name.toLowerCase(),"\u5C0F\u77E5")),/预约|实地参观|校园参访/.test(L)){g("\u8BF7\u6253\u5F00\u6821\u56ED\u53C2\u8BBF\u9080\u8BF7\u51FD\uFF0C\u67E5\u770B\u5F53\u524D\u5F00\u653E\u60C5\u51B5\u3002\u610F\u5411\u53C2\u8BBF\u65F6\u95F4\u7531\u62DB\u751F\u529E\u8001\u5E08\u8054\u7CFB\u786E\u8BA4\u3002");let O=document.createElement("a");O.href="visit.html?from=campus",O.textContent="\u6253\u5F00\u6821\u56ED\u53C2\u8BBF",Bt("answerSources").append(O);return}if(/几点|电话|收费|分数|学费|就业|工资|开放时间|地址|人数|排名/.test(L)){g("\u73B0\u6709\u8D44\u6599\u4E2D\u6CA1\u6709\u6838\u5B9E\u8FD9\u9879\u4FE1\u606F\u3002");return}if(/眼前|这是什么/.test(L)&&a&&!f.some(O=>[O.name,...O.aliases].some(G=>L.includes(G)))){g(a.name+"\u3002"+a.description);return}let U=f.filter(O=>[O.name,O.id.toLowerCase(),...O.aliases].some(G=>L.includes(G)));if(U.length>1){g(U.map(O=>O.name+"\u662F"+O.use+"\u3002"+O.access).join(" "));return}let k=U[0]||(/这栋|这座|这里|这楼/.test(L)?a:null),V=k?e.entries.filter(O=>O.buildingId===k.id):e.entries,F=V.find(O=>O.q.toLowerCase()===L)||V.find(O=>O.keys.some(G=>L.includes(G)));F?b(F):g(k?k.name+" \xB7 "+k.use+"\u3002"+k.description+" "+k.access:"\u73B0\u6709\u8D44\u6599\u4E2D\u6CA1\u6709\u6838\u5B9E\u8FD9\u9879\u4FE1\u606F\u3002\u4F60\u53EF\u4EE5\u6362\u4E00\u4E2A\u697C\u540D\uFF0C\u6216\u9009\u62E9\u4E0A\u65B9\u7684\u95EE\u9898\u3002")}for(let L of e.entries){let U=document.createElement("button");U.textContent=L.q,U.setAttribute("aria-label",L.q),U.onclick=()=>b(L),Bt("questions").append(U)}Bt("askForm").onsubmit=L=>{L.preventDefault(),m(Bt("askText").value)};function p(L){Bt("qaPage").hidden=L!=="qa",Bt("archivePage").hidden=L!=="archive",Bt("qaTab").setAttribute("aria-pressed",String(L==="qa")),Bt("archiveTab").setAttribute("aria-pressed",String(L==="archive")),d()}Bt("qaTab").onclick=()=>p("qa"),Bt("archiveTab").onclick=()=>p("archive");function v(L="qa"){l=document.activeElement,p(L),Bt("knowledge").showModal()}Bt("closeKnowledge").onclick=()=>Bt("knowledge").close(),Bt("knowledge").addEventListener("close",()=>l?.focus?.());let x=new Xi,_=new qe,M={id:"arrival",name:"\u5B66\u6821\u5927\u95E8",use:"\u6821\u56ED\u5165\u53E3",description:"\u6821\u540D\u524D\u573A\u8FDE\u63A5\u6821\u56ED\u9053\u8DEF\u3002\u5165\u53E3\u540D\u79F0\u4E3A\u4E0A\u6D77\u4E2D\u534E\u804C\u4E1A\u6280\u672F\u5B66\u9662\u3002"};function S(){clearTimeout(c),a=null,Bt("listenPlace").hidden=!0,Bt("identified").hidden=!0}function y(L=!1){S(),x.setFromCamera(_,n.camera),x.far=170;let U=[];for(let[V,F]of n.districts)!F.visible||["planting","avenue"].includes(V)||F.traverseVisible(O=>{O.isMesh&&!O.isInstancedMesh&&U.push(O)});for(let V of n.scene.children)!V.visible||[...n.districts.values()].includes(V)||V.traverseVisible(F=>{F.isMesh&&F.userData.building&&U.push(F)});let k=x.intersectObjects(U,!1);for(let V of k){let F=V.object,O=t.find(G=>G.id===F.userData.building);if(O||/校门|校名/.test(F.name)||/朱雀河/.test(F.material.name)){a=O||(/朱雀河/.test(F.material.name)?f.find(G=>G.id==="RIVER"):M);break}if(!F.material.transparent)break}L&&!a||(a&&(h(a.id),Bt("listenPlace").hidden=!a.narration&&a!==M),Bt("identified").textContent=a?a.name+"\u3000\xB7\u3000"+a.use:"\u6B64\u65B9\u5411\u6682\u65E0\u5EFA\u7B51\u6807\u7B7E",Bt("identified").hidden=!1,c=setTimeout(()=>Bt("identified").hidden=!0,4400))}let I=new D,T=new Wt,w=0,P=!1;function N(L,U){if(!U){P=!1,w=0;return}let k=n.camera;I.distanceToSquared(k.position)>.15**2||T.angleTo(k.quaternion)>.075?(I.copy(k.position),T.copy(k.quaternion),w=0,P=!1,S()):!P&&(w+=L)>.85&&(y(!0),P=!0)}return{mark:h,observe:N,get target(){return a},save(L){o=L,u()},get last(){return o},open:v,scan:y,clear:S,draw:d,marks:r}}async function Kp(s,e){let{scene:t,animations:n}=await new Ai().loadAsync("ZHI-01.glb"),i=t.getObjectByName("OpticalHead"),r=[];for(let f of[t,i]){if(!f)continue;t.updateMatrixWorld(!0);let d=new Map,g=f.matrixWorld.clone().invert();for(let b of[...f.children])if(!(!b.isMesh||b===i)){if(b.name.startsWith("Indicator")){r.push(b);continue}d.has(b.material)||d.set(b.material,[]),d.get(b.material).push(b)}for(let[b,m]of d){if(m.length<2)continue;let p=m.map(x=>x.geometry.clone().applyMatrix4(g.clone().multiply(x.matrixWorld)));for(let x of p)x.deleteAttribute("uv");let v=Xr(p);if(v){for(let x of m)f.remove(x);f.add(new Nt(v,b))}for(let x of p)x.dispose()}}t.position.set(74.8,.083,154.7),t.rotation.y=.4,t.traverse(f=>{f.isMesh&&(f.castShadow=!0,f.receiveShadow=!0)}),s.scene.add(t),t.updateMatrixWorld(!0);let o=e.furniture;e.furniture=(f,d,g)=>o?.(f,d,g)||g<.84&&g+1.72>.083&&Math.hypot(f-74.8,d-154.7)<.55;let a=new Oo(t);n.length&&a.clipAction(n[0]).play();let c={wake:[.35,.28],idle:[.54,.35],observe:[.85,.4],thinking:[.42,.43],speaking:[.77,.61],recognized:[.62,.67],farewell:[.34,.34]},l=0,u=.35,h=.54;return(f,d)=>{if(t.visible=s.camera.position.distanceToSquared(t.position)<90**2,!t.visible)return;let[g,b]=c[d]||c.idle;h=Pt.damp(h,g,3,f),u=Pt.damp(u,b,3,f),l+=f,a.update(f*h);let m=1-.76*Math.exp(-((l%6.5-5.8)**2)/.005);for(let p of r)p.scale.y=m,p.material.emissiveIntensity=u+.09*Math.sin(l*(d==="speaking"?3:1.3))}}var jt=s=>document.getElementById(s);function Zp(s,e,t){let n=new Audio;n.preload="auto";let i=null,r=!1,o=[],a=null,c=0,l=0,u=!0,h=!1,f=!0,d=!0,g=!1,b=null,m=()=>u&&!h,p=new Audio;p.preload="auto";let v=!1;function x(){v||!d||(n.src="data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==",n.play().then(()=>{v=!0}).catch(()=>{}))}function _(U){if(o.length&&!g&&a&&m()){let k=a.cues.find(V=>U>=V.start&&U<V.end);e(k?.text||"")}}function M(){t(!1),n.pause(),b&&(b=null,window.speechSynthesis?.cancel())}function S(){i=null,l++,f=!0,d=!0,M(),o=[],a=null,e("")}function y(){if(!m()||f||r||d||b)return;let U=window.speechSynthesis;if(!U){e(o.join(" ")),d=!0;return}let k=l,V=new SpeechSynthesisUtterance(o[c]);V.lang="zh-CN",V.voice=U.getVoices().find(F=>F.lang.replace("_","-")==="zh-CN")||null,V.volume=n.volume,V.rate=.97,b=V,V.onstart=()=>{k===l&&(t(!0),e(o[c]))},V.onend=()=>{k!==l||V!==b||(b=null,t(!1),++c<o.length?y():d=!0)},V.onerror=()=>{k===l&&b===V&&(t(!1),d=!0,e(o.join(" ")))},U.speak(V)}function I(){if(f=!1,!m()||d||r)return;if(g){y();return}let U=l;n.play().catch(k=>{U!==l||f||k.name==="AbortError"||T()})}function T(){g||d||(g=!0,n.pause(),t(!1),jt("voiceSource").textContent="\u8BBE\u5907\u4E2D\u6587\u8BED\u97F3\u5907\u9009",y())}function w(){f=!0,M()}function P(U){S(),i=U.id,r=!1,jt("sensorPause").textContent=jt("holdVoice").textContent="\u6682\u505C\u8BB2\u89E3",o=U.lines,c=0,a=s[U.id],d=!1,g=!a||a.cues.map(k=>k.text).join(`
`)!==o.join(`
`),jt("voiceSource").textContent=g?"\u8BBE\u5907\u4E2D\u6587\u8BED\u97F3\u5907\u9009":"\u672C\u5730\u4E2D\u6587\u914D\u97F3 \xB7 MeloTTS",g||(n.src=a.file,n.load()),m()||e(o.join(" ")),I()}n.ontimeupdate=()=>{!g&&!d&&m()&&_(n.currentTime)},n.onplaying=()=>{!f&&m()&&!g&&(t(!0),_(n.currentTime))},n.onended=()=>{g||(d=!0,t(!1),e(""))},n.onerror=()=>{!f&&o.length&&T()};function N(){d=!0,M(),e("")}function L(){jt("voiceEnable").checked=u,m()?f||I():(M(),e(o.join(" ")))}return jt("voiceGain").oninput=U=>{n.volume=Number(U.target.value),jt("sensorVolume").value=n.volume,b&&(b.volume=n.volume)},jt("voiceEnable").onchange=U=>{u=U.target.checked,jt("sensorVoiceOn").checked=u,L()},jt("sensorVoiceOn").onchange=U=>{jt("voiceEnable").checked=U.target.checked,jt("voiceEnable").dispatchEvent(new Event("change"))},jt("sensorVolume").oninput=U=>{jt("voiceGain").value=U.target.value,jt("voiceGain").dispatchEvent(new Event("input"))},jt("sensorPause").onclick=()=>jt("holdVoice").click(),jt("skipVoice").onclick=N,jt("holdVoice").onclick=()=>{d||(r=!r,jt("sensorPause").textContent=jt("holdVoice").textContent=r?"\u7EE7\u7EED\u8BB2\u89E3":"\u6682\u505C\u8BB2\u89E3",r?M():I())},{start:P,stop:S,pause:w,resume:I,skip:N,unlock:x,prime(U){s[U?.id]&&(p.src=s[U.id].file)},mute(U){U!==h&&(h=U,L())},get currentId(){return d?null:i},get speaking(){return!f&&!d&&m()&&(!n.paused||!!b)},get player(){return n}}}var di=s=>document.getElementById(s);function Jp(s,e){let t={letterEn:"eyebrow",letterTitle:"title",letterSchool:"school",letterSig:"signature",reviewNote:"review"};for(let[i,r]of Object.entries(t))di(i).textContent=s[r];di("visitStatus").textContent=e.status,di("letterFree").addEventListener("click",()=>{for(let i of["sessionStorage","localStorage"])try{window[i].setItem("campusVisitLater","1")}catch{}});for(let i of[s.lead.join(`
`),s.body,s.closing]){let r=document.createElement("p");r.style.whiteSpace="pre-line",r.textContent=i,di("letterText").append(r)}async function n(){di("saveLetter").disabled=!0;try{let h=function(M,S,y,I,T=u,w="#263f35"){l.fillStyle=w,l.font=I+"px "+T,l.fillText(M,S,y)},f=function(M){l.beginPath(),l.moveTo(86,M),l.lineTo(a-86,M),l.stroke()};await document.fonts.ready;let i=di("letter").querySelector("img:not(.guide-seal)"),r=di("letter").querySelector(".guide-seal");await Promise.all([i.decode(),r.decode()]);let o=document.createElement("canvas"),a=1080,c=1450;o.width=a*2,o.height=c*2;let l=o.getContext("2d");l.scale(2,2),l.fillStyle="#f6f0df",l.fillRect(0,0,a,c),l.strokeStyle="#b7a47f",l.lineWidth=1.4,l.strokeRect(30,30,a-60,c-60);let u='"Songti SC","STSong",SimSun,serif';l.drawImage(r,907,65,65,65*r.naturalHeight/r.naturalWidth),h(s.eyebrow.split("").join(" "),86,129,23,"Georgia"),h(s.title,80,255,80);let d=Math.min(910/i.naturalWidth,314/i.naturalHeight),g=i.naturalWidth*d,b=i.naturalHeight*d;l.drawImage(i,(a-g)/2,330+(314-b)/2,g,b),f(695);let m=786,p=(M,S,y)=>{let I="";l.font=S+"px "+u;let T=typeof Intl.Segmenter=="function"?Array.from(new Intl.Segmenter("zh",{granularity:"word"}).segment(M),P=>P.segment):Array.from(M),w=[];for(let P of T)w.length&&/^[，。、；！？）》」]/u.test(P)?w[w.length-1]+=P:w.push(P);for(let P of w)I&&l.measureText(I+P).width>905&&(h(I,86,m,S),m+=y,I=""),I+=P;I&&(h(I,86,m,S),m+=y)};s.lead.forEach(M=>p(M,37,54)),m+=36,p(s.body,32,54),m+=30,p(s.closing,36,54),h(s.school,86,1260,37),h(s.signature,86,1304,22),f(1336),h(e.status,86,1382,21),l.textAlign="right",h(s.review,a-86,1382,21);let v=await new Promise((M,S)=>o.toBlob(y=>y?M(y):S(Error("PNG \u7F16\u7801\u5931\u8D25")),"image/png")),x=URL.createObjectURL(v),_=document.createElement("a");_.href=x,_.download=s.title+".png",document.body.append(_),_.click(),_.remove(),setTimeout(()=>URL.revokeObjectURL(x),6e4),di("saved").textContent="\u9080\u8BF7\u51FD\u56FE\u7247\u5DF2\u751F\u6210 \xB7 2160 \xD7 2900"}catch(i){di("saved").textContent="\u56FE\u7247\u751F\u6210\u5931\u8D25\uFF0C\u8BF7\u518D\u6B21\u4FDD\u5B58\u3002",console.error(i)}finally{di("saveLetter").disabled=!1}}di("saveLetter").onclick=n}var Ge=s=>document.getElementById(s),$p=s=>s*s*(3-2*s);function ps(s,e,t){let n=document.createElement("button");return n.textContent=e,n.onclick=t,s.append(n),n}function Qp(s,e,t,n){return n.set(Pt.lerp(s[0],e[0],t),Pt.lerp(s[1],e[1],t),Pt.lerp(s[2],e[2],t))}function em({config:s,profile:e,tracks:t,records:n,letter:i,registration:r,buildings:o,features:a,campus:c,orbit:l,state:u,setMode:h,setPose:f,dissolve:d,hidePanel:g,sectionView:b,openRoom:m,enterWalk:p,selectBuilding:v,clean:x}){let _=s.chapters,M=c.environmentControl,S=c.climate.sound,y={screen:"home",index:0,shot:0,elapsed:0,playing:!1,observing:!1,revision:0},I=new D,T=new D,w=new D,P=matchMedia("(prefers-reduced-motion:reduce)").matches,N=M.getState(),L=0,U=!1,k=.44,V=.52,F=!0,O=[],G=[],ee=-1,oe=()=>_[y.index],re=new Map(o.map(X=>[X.id,X]));function Ae(X,te){return te.voiceId?{id:te.voiceId,lines:[X.lines[te.cue]]}:X}function ke(X){let te=re.get(X.placeId);return te&&X.detail?te.name+" \xB7 "+X.detail:X.label}let be=Zp(t,X=>{Ge("narration").textContent=X,Ge("visionCaption").textContent=y.screen==="free"?X:"",y.screen==="home"&&X&&(Ge("bootWords").textContent=X)},X=>S.duck(X)),Z=-1,se=0,pe=!1,Ee=X=>X.replaceAll("{name}",e.name).replaceAll("{code}",e.code);for(let[X,te]of Object.entries({homeTitle:e.storyTitle,homeTheme:e.theme,homeEnglish:e.english,plateCode:e.code,plateName:e.name+" \xB7 \u6821\u56ED\u5411\u5BFC",bootCode:e.code,fileCode:e.code,fileName:e.name+"\u7684\u6821\u56ED\u6863\u6848",startStory:"\u4E0E"+e.name+"\u4E00\u8D77\u63A2\u7D22\u3000\u2192",askStory:"\u95EE\u95EE"+e.name}))Ge(X).textContent=te;let Ce=s.chapters[0].shots;Ge("hearBoot").onclick=()=>{U=!1,_e(),S.unlock(),se=performance.now()-7e3,Z=-1,be.start({id:"boot",lines:e.openingVoice.map(Ee)})};function Fe(){be.stop(),pe=!0,Ge("landing").classList.remove("booting"),We(Ce[1],.18)}Ge("skipBoot").onclick=Fe;function st(){if(pe)return;se||(se=performance.now());let X=(performance.now()-se)/1e3;if(X>=19||P){Fe();return}let te=X<2.5?0:X<7?1:X<11?2:X<15?3:4;te!==Z&&(te>1&&d(),be.speaking||(Ge("bootWords").textContent=Ee(e.boot[te])),Z=te),Ge("landing").style.setProperty("--boot-dark",Math.max(0,.86-X*.3)),te<2?We(s.opening,Math.min(1,X/7)):te<4?f(I.set(75.71,1.03,155.89),T.set(74.8,.47,154.7),40):We(Ce[1],(X-15)/4)}function z(X){y.screen=X,document.body.dataset.journey=X,document.body.classList.remove("observing")}function tt(){for(let X of["soundPanel","chapterList","placePanel"])Ge(X).hidden=!0;Ge("contents").setAttribute("aria-expanded","false"),Ge("places").setAttribute("aria-expanded","false")}function We(X,te){let ve=P?.5:$p(Math.max(0,Math.min(te,1)));f(Qp(X.start[0],X.end[0],ve,I),Qp(X.start[1],X.end[1],ve,T),X.fov)}function _e(){be.mute(U),M.update({audio:!U,ambience:V,bgm:U?0:k}),Ge("muteStory").textContent=U?"\u5F00\u542F\u58F0\u97F3":"\u9759\u97F3",Ge("homeSound").textContent=U?"\u5BFC\u89C8\u58F0\u97F3 \xB7 \u5173":"\u5BFC\u89C8\u58F0\u97F3 \xB7 \u5F00",Ge("letterSound").textContent=U?"\u5F00\u542F\u58F0\u97F3":"\u9759\u97F3",Ge("storySound").textContent=U?"\u58F0\u97F3 \xB7 \u5173":"\u58F0\u97F3"}function Re(X){S.setTheme(X)}function je(){be.stop(),pe=!1,Z=-1,se=0,Ge("landing").classList.add("booting"),Ge("continueChapter").hidden=!n.last,y.screen!=="home"&&d(),y.screen==="free"&&(N=M.getState()),++y.revision,h("story"),g(),tt(),y.playing=!1,y.observing=!1,z("home"),L=0,M.update({...N,hour:10.25,weather:"\u6674\u5929",audio:!1,bgm:0}),Re(null),We(s.opening,0),Ge("skipBoot").focus({preventScroll:!0})}function Te({immediate:X=!1}={}){be.stop(),n.clear(),X||d(),++y.revision;let te=y.screen==="home";tt(),g(),h("orbit"),z("free"),y.playing=!1,y.observing=!1,Re(null),M.update(N),te&&We(s.opening,.4),Ge("journeyHome").focus({preventScroll:!0})}function Oe(){let X=oe();Ge("togglePlay").textContent=y.observing?"\u7EE7\u7EED\u65C5\u7A0B":y.playing?"\u6682\u505C":"\u7EE7\u7EED",Ge("inspect").textContent=y.observing?"\u56DE\u5230\u955C\u5934":"\u81EA\u7531\u89C2\u5BDF",Ge("prevStory").disabled=y.index===0,Ge("nextStory").textContent=y.index===_.length-1?"\u9605\u8BFB\u9080\u8BF7\u51FD\u3000\u2192":"\u4E0B\u4E00\u7AE0\u3000\u2192",Ge("chapterCopy").hidden=!F||y.observing,Ge("hideText").textContent=F?"\u9690\u85CF\u6587\u5B57":"\u663E\u793A\u6587\u5B57",Ge("chapterNo").textContent=X.number+"\u3000/\u3000"+X.name,Ge("chapterTitle").textContent=X.title,Ge("locator").textContent=y.observing?"\u81EA\u4E3B\u89C2\u5BDF":ke(X.shots[y.shot]),Ge("places").hidden=!X.hotspots.length}function ut(){let X=Ge("hotspots");X.replaceChildren(),O=[];for(let te of oe().hotspots){let ve=o.find(he=>he.id===te),B=ps(X,"",()=>ue(ve));B.hidden=!0,B.dataset.placeId=ve.id,B.className="hotspot",B.title=ve.feature,B.setAttribute("aria-label","\u67E5\u770B"+ve.name);let de=document.createElement("span");de.textContent=ve.name,B.append(de),O.push({pin:B,b:ve})}}function fe(){y.observing||(be.pause(),d(),y.playing=!1,y.observing=!0,document.body.classList.add("observing"),h("orbit"),g(),Oe())}function C(){y.observing&&(d(),h("story"),g(),y.observing=!1,document.body.classList.remove("observing"),M.update(oe().environment),ee=-1,_e(),We(oe().shots[y.shot],y.elapsed/G[y.shot])),tt(),y.playing=!0,be.resume(),Oe()}function A(){y.playing?(y.playing=!1,be.pause(),Oe()):C()}function H(X){let te=Ge(X).hidden;tt(),Ge(X).hidden=!te,X==="chapterList"&&Ge("contents").setAttribute("aria-expanded",String(te)),X==="placePanel"&&Ge("places").setAttribute("aria-expanded",String(te))}function K(X){fe(),tt(),X()}function ue(X){n.mark(X.id),fe(),tt();let te=Ge("placePanel");te.hidden=!1,te.replaceChildren();let ve=document.createElement("h2");ve.textContent=X.name,te.append(ve);for(let B of[X.description,X.access]){let de=document.createElement("p");de.textContent=B,te.append(de)}X.id!=="RIVER"&&ps(te,"\u89C2\u5BDF\u7ACB\u9762",()=>K(()=>v(X.id)));for(let B of oe().rooms.filter(de=>X.rooms.includes(de)))ps(te,"\u8FDB\u5165"+B,()=>K(()=>m(B)));oe().section&&X.id==="ZHC-008"&&ps(te,"\u5EFA\u7B51\u5256\u9762",()=>K(()=>b("\u7EB5\u5411\u5256\u9762"))),ps(te,"\u7EE7\u7EED\u65C5\u7A0B",C)}function ne(){let X=Ge("placePanel");if(H("placePanel"),!X.hidden){X.replaceChildren();for(let te of oe().hotspots){let ve=o.find(B=>B.id===te);ps(X,ve.name,()=>ue(ve))}}}async function xe(X){if(!X)return;let te=[];for(let B of X.buildings)B==="ZHC-004"||!X.rooms.some(de=>re.get(B)?.rooms.includes(de))||B.startsWith("ZHC-")&&te.push(c.ensureRoom(B),c.rooms7.ensure(B));let ve=a.levels.flatMap((B,de)=>X.rooms.includes(B)?[de]:[]);ve.length&&te.push(a.ensure(ve.filter(B=>B<2))),ve.includes(1)&&te.push(a.ensureLibrary()),X.rooms.some(B=>["\u8D5B\u8247\u7801\u5934","\u6C34\u4E0A\u5DE1\u6E38"].includes(B))&&te.push(a.ensureRiver()),X.enter.preloadTheatre&&te.push(c.loadTheatre()),await Promise.all(te)}async function me(X){be.stop(),be.unlock();let te=++y.revision,ve=_[X];if(!ve)return;y.playing=!1,S.unlock();let B=Wr(ve.id==="reading"?"library":ve.id==="theatre"?"theatre":"chapter",ve.title,"\u5C0F\u77E5\u6B63\u5728\u6574\u7406\u8FD9\u4E00\u7AE0\u7684\u63A2\u7D22\u8BB0\u5F55\u3002");try{await xe(ve)}catch{te===y.revision&&wp(ve.title,()=>me(X));return}finally{B()}te===y.revision&&(h("story"),g(),tt(),d(),z("story"),y.index=X,y.shot=0,y.elapsed=0,y.observing=!1,y.playing=!0,ee=-1,M.update(ve.environment),_e(),Re(ve.audio),n.save(ve.id),be.start(Ae(ve,ve.shots[0])),be.prime(_[X+1]&&Ae(_[X+1],_[X+1].shots[0])),G=ve.shots.map(de=>de.voiceId?Math.max(de.seconds,(t[de.voiceId]?.cues.at(-1)?.end||0)+.7):de.seconds),ut(),Oe(),We(ve.shots[0],0),P||Ge("chapterCopy").animate([{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:900}))}function ae(){if(["sessionStorage","localStorage"].some(te=>{try{return window[te].getItem("campusVisitLater")==="1"}catch{return!1}})){Te();return}be.stop(),n.mark(oe().id);let X=_.at(-1);++y.revision,y.playing=!1,y.observing=!1,oe().exit.clearSection&&h("story"),g(),tt(),We(X.shots.at(-1),1),M.update({hour:X.endHour}),z("letter"),Ge("saved").textContent="",Re({...X.audio,interval:5,level:.55}),Ge("saveLetter").focus({preventScroll:!0})}function De(X=!1){X&&(n.mark(oe().id),oe().id==="learning"&&n.mark("ai")),y.index+1<_.length?me(y.index+1):ae()}function ce(X){for(let B of c.stageLights){let de=y.screen==="story"&&oe().section&&!y.observing&&y.shot===oe().shots.length-1;B.intensity=Pt.damp(B.intensity,de?195:71,.68,X)}if(y.screen==="home"){st();return}if(y.screen!=="story")return;let te=oe(),ve=te.shots[y.shot];if(y.playing){let B=G[y.shot];y.elapsed=Math.min(B,y.elapsed+X),We(ve,y.elapsed/B);let de=(G.slice(0,y.shot).reduce((he,Pe)=>he+Pe,0)+y.elapsed)/G.reduce((he,Pe)=>he+Pe,0);if(te.endHour!=null){let he=te.environment.hour+(te.endHour-te.environment.hour)*$p(de);Math.abs(he-ee)>.018&&(M.update({hour:he}),ee=he)}if(ze.forEach((he,Pe)=>he.style.setProperty("--filled",Pe<y.index?1:Pe===y.index?de:0)),y.elapsed>=B)if(y.shot+1<te.shots.length){d(),y.shot++,y.elapsed=0;let he=te.shots[y.shot];We(he,0),he.voiceId&&be.start(Ae(te,he)),Oe()}else De(!0)}if(O.length){c.camera.updateMatrixWorld();for(let{pin:B,b:de}of O)w.set(de.x,9,-de.y).project(c.camera),B.hidden=de.id!==oe().shots[y.shot].placeId||y.observing||w.z<0||w.z>1||Math.abs(w.x)>.84||w.y<-.26||w.y>.7,B.hidden||(B.style.transform="translate("+(w.x+1)*innerWidth/2+"px,"+(1-w.y)*innerHeight/2+"px)")}}function ye(){let X=_.findIndex(te=>te.id===n.last);return me(Math.max(0,X))}Ge("continueChapter").onclick=ye,Ge("askStory").onclick=()=>{y.playing&&A(),n.open()},Ge("replayVoice").onclick=()=>{be.start(Ae(oe(),oe().shots[y.shot]))},Jp(i,r);let ze=_.map((X,te)=>{ps(Ge("chapterList"),X.number+"\u3000"+X.name,()=>me(te)).title=X.title;let ve=ps(Ge("chapterProgress"),"",()=>me(te));return ve.title=X.name,ve.setAttribute("aria-label",X.number+" "+X.name),ve});return Ge("startStory").onclick=()=>me(0),Ge("filmStory").onclick=Ge("journeyHome").onclick=je,Ge("freeExplore").onclick=Ge("quitStory").onclick=Ge("letterFree").onclick=Te,Ge("prevStory").onclick=()=>me(y.index-1),Ge("nextStory").onclick=()=>{y.index===_.length-1&&d(),De()},Ge("togglePlay").onclick=A,Ge("inspect").onclick=()=>y.observing?C():fe(),Ge("contents").onclick=()=>H("chapterList"),Ge("places").onclick=ne,Ge("hideText").onclick=()=>{F=!F,Oe()},Ge("pure").onclick=x,Ge("homeSound").onclick=Ge("letterSound").onclick=()=>{U=!U,be.unlock(),S.unlock(),_e()},Ge("storySound").onclick=()=>H("soundPanel"),Ge("muteStory").onclick=()=>{U=!U,_e()},Ge("scoreGain").value=k,Ge("airGain").value=V,Ge("scoreGain").oninput=X=>{k=Number(X.target.value),_e()},Ge("airGain").oninput=X=>{V=Number(X.target.value),_e()},Ge("chapterList").addEventListener("keydown",X=>{X.key==="Escape"&&tt()}),je(),{frame:ce,model:y,observe:fe,go:me,free:Te,home:je,resume:C,continueSaved:ye,voice:be}}var tm=Math.pow(2,-24),fl=Symbol("SKIP_GENERATION");function Zy(s){return s.index?s.index.count:s.attributes.position.count}function Ln(s){return Zy(s)/3}function Jy(s,e=ArrayBuffer){return s>65535?new Uint32Array(new e(4*s)):new Uint16Array(new e(2*s))}function nm(s,e){if(!s.index){let t=s.attributes.position.count,n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=Jy(t,n);s.setIndex(new wt(i,1));for(let r=0;r<t;r++)i[r]=r}}function Vh(s,e){let t=Ln(s),n=e||s.drawRange,i=n.start/3,r=(n.start+n.count)/3,o=Math.max(0,i),a=Math.min(t,r)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function Gh(s,e){if(!s.groups||!s.groups.length)return Vh(s,e);let t=[],n=new Set,i=e||s.drawRange,r=i.start/3,o=(i.start+i.count)/3;for(let c of s.groups){let l=c.start/3,u=(c.start+c.count)/3;n.add(Math.max(r,l)),n.add(Math.min(o,u))}let a=Array.from(n.values()).sort((c,l)=>c-l);for(let c=0;c<a.length-1;c++){let l=a[c],u=a[c+1];t.push({offset:Math.floor(l),count:Math.floor(u-l)})}return t}function im(s,e){let t=Ln(s),n=Gh(s,e).sort((o,a)=>o.offset-a.offset),i=n[n.length-1];i.count=Math.min(t-i.offset,i.count);let r=0;return n.forEach(({count:o})=>r+=o),t!==r}function dl(s,e,t,n,i){let r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0,h=1/0,f=1/0,d=1/0,g=-1/0,b=-1/0,m=-1/0;for(let p=e*6,v=(e+t)*6;p<v;p+=6){let x=s[p+0],_=s[p+1],M=x-_,S=x+_;M<r&&(r=M),S>c&&(c=S),x<h&&(h=x),x>g&&(g=x);let y=s[p+2],I=s[p+3],T=y-I,w=y+I;T<o&&(o=T),w>l&&(l=w),y<f&&(f=y),y>b&&(b=y);let P=s[p+4],N=s[p+5],L=P-N,U=P+N;L<a&&(a=L),U>u&&(u=U),P<d&&(d=P),P>m&&(m=P)}n[0]=r,n[1]=o,n[2]=a,n[3]=c,n[4]=l,n[5]=u,i[0]=h,i[1]=f,i[2]=d,i[3]=g,i[4]=b,i[5]=m}function sm(s,e=null,t=null,n=null){let i=s.attributes.position,r=s.index?s.index.array:null,o=Ln(s),a=i.normalized,c;e===null?c=new Float32Array(o*6):c=e,t=t||0,n=n||o;let l=i.array,u=i.offset||0,h=3;i.isInterleavedBufferAttribute&&(h=i.data.stride);let f=["getX","getY","getZ"];for(let d=t;d<t+n;d++){let g=d*3,b=d*6,m=g+0,p=g+1,v=g+2;r&&(m=r[m],p=r[p],v=r[v]),a||(m=m*h+u,p=p*h+u,v=v*h+u);for(let x=0;x<3;x++){let _,M,S;a?(_=i[f[x]](m),M=i[f[x]](p),S=i[f[x]](v)):(_=l[m+x],M=l[p+x],S=l[v+x]);let y=_;M<y&&(y=M),S<y&&(y=S);let I=_;M>I&&(I=M),S>I&&(I=S);let T=(I-y)/2,w=x*2;c[b+w+0]=y+T,c[b+w+1]=T+(Math.abs(y)+T)*tm}}return c}function Dt(s,e,t){return t.min.x=e[s],t.min.y=e[s+1],t.min.z=e[s+2],t.max.x=e[s+3],t.max.y=e[s+4],t.max.z=e[s+5],t}function Wh(s){let e=-1,t=-1/0;for(let n=0;n<3;n++){let i=s[n+3]-s[n];i>t&&(t=i,e=n)}return e}function Xh(s,e){e.set(s)}function qh(s,e,t){let n,i;for(let r=0;r<3;r++){let o=r+3;n=s[r],i=e[r],t[r]=n<i?n:i,n=s[o],i=e[o],t[o]=n>i?n:i}}function $o(s,e,t){for(let n=0;n<3;n++){let i=e[s+2*n],r=e[s+2*n+1],o=i-r,a=i+r;o<t[n]&&(t[n]=o),a>t[n+3]&&(t[n+3]=a)}}function Yr(s){let e=s[3]-s[0],t=s[4]-s[1],n=s[5]-s[2];return 2*(e*t+t*n+n*e)}var Ki=32,Qy=(s,e)=>s.candidate-e.candidate,ms=new Array(Ki).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),pl=new Float32Array(6);function am(s,e,t,n,i,r){let o=-1,a=0;if(r===0)o=Wh(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(r===1)o=Wh(s),o!==-1&&(a=ev(t,n,i,o));else if(r===2){let c=Yr(s),l=1.25*i,u=n*6,h=(n+i)*6;for(let f=0;f<3;f++){let d=e[f],m=(e[f+3]-d)/Ki;if(i<Ki/4){let p=[...ms];p.length=i;let v=0;for(let _=u;_<h;_+=6,v++){let M=p[v];M.candidate=t[_+2*f],M.count=0;let{bounds:S,leftCacheBounds:y,rightCacheBounds:I}=M;for(let T=0;T<3;T++)I[T]=1/0,I[T+3]=-1/0,y[T]=1/0,y[T+3]=-1/0,S[T]=1/0,S[T+3]=-1/0;$o(_,t,S)}p.sort(Qy);let x=i;for(let _=0;_<x;_++){let M=p[_];for(;_+1<x&&p[_+1].candidate===M.candidate;)p.splice(_+1,1),x--}for(let _=u;_<h;_+=6){let M=t[_+2*f];for(let S=0;S<x;S++){let y=p[S];M>=y.candidate?$o(_,t,y.rightCacheBounds):($o(_,t,y.leftCacheBounds),y.count++)}}for(let _=0;_<x;_++){let M=p[_],S=M.count,y=i-M.count,I=M.leftCacheBounds,T=M.rightCacheBounds,w=0;S!==0&&(w=Yr(I)/c);let P=0;y!==0&&(P=Yr(T)/c);let N=1+1.25*(w*S+P*y);N<l&&(o=f,l=N,a=M.candidate)}}else{for(let x=0;x<Ki;x++){let _=ms[x];_.count=0,_.candidate=d+m+x*m;let M=_.bounds;for(let S=0;S<3;S++)M[S]=1/0,M[S+3]=-1/0}for(let x=u;x<h;x+=6){let S=~~((t[x+2*f]-d)/m);S>=Ki&&(S=Ki-1);let y=ms[S];y.count++,$o(x,t,y.bounds)}let p=ms[Ki-1];Xh(p.bounds,p.rightCacheBounds);for(let x=Ki-2;x>=0;x--){let _=ms[x],M=ms[x+1];qh(_.bounds,M.rightCacheBounds,_.rightCacheBounds)}let v=0;for(let x=0;x<Ki-1;x++){let _=ms[x],M=_.count,S=_.bounds,I=ms[x+1].rightCacheBounds;M!==0&&(v===0?Xh(S,pl):qh(S,pl,pl)),v+=M;let T=0,w=0;v!==0&&(T=Yr(pl)/c);let P=i-v;P!==0&&(w=Yr(I)/c);let N=1+1.25*(T*v+w*P);N<l&&(o=f,l=N,a=_.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function ev(s,e,t,n){let i=0;for(let r=e,o=e+t;r<o;r++)i+=s[r*6+n*2];return i/t}var Kr=class{constructor(){this.boundingData=new Float32Array(6)}};function cm(s,e,t,n,i,r){let o=n,a=n+i-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&t[o*6+l]<c;)o++;for(;o<=a&&t[a*6+l]>=c;)a--;if(o<a){for(let u=0;u<3;u++){let h=e[o*3+u];e[o*3+u]=e[a*3+u],e[a*3+u]=h}for(let u=0;u<6;u++){let h=t[o*6+u];t[o*6+u]=t[a*6+u],t[a*6+u]=h}o++,a--}else return o}}function lm(s,e,t,n,i,r){let o=n,a=n+i-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&t[o*6+l]<c;)o++;for(;o<=a&&t[a*6+l]>=c;)a--;if(o<a){let u=s[o];s[o]=s[a],s[a]=u;for(let h=0;h<6;h++){let f=t[o*6+h];t[o*6+h]=t[a*6+h],t[a*6+h]=f}o++,a--}else return o}}function Ht(s,e){return e[s+15]===65535}function Yt(s,e){return e[s+6]}function Jt(s,e){return e[s+14]}function on(s){return s+8}function an(s,e){return e[s+6]}function ml(s,e){return e[s+7]}var um,Qo,gl,hm,tv=Math.pow(2,32);function bl(s){return"count"in s?1:1+bl(s.left)+bl(s.right)}function fm(s,e,t){return um=new Float32Array(t),Qo=new Uint32Array(t),gl=new Uint16Array(t),hm=new Uint8Array(t),jh(s,e)}function jh(s,e){let t=s/4,n=s/2,i="count"in e,r=e.boundingData;for(let o=0;o<6;o++)um[t+o]=r[o];if(i)if(e.buffer){let o=e.buffer;hm.set(new Uint8Array(o),s);for(let a=s,c=s+o.byteLength;a<c;a+=32){let l=a/2;Ht(l,gl)||(Qo[a/4+6]+=t)}return s+o.byteLength}else{let o=e.offset,a=e.count;return Qo[t+6]=o,gl[n+14]=a,gl[n+15]=65535,s+32}else{let o=e.left,a=e.right,c=e.splitAxis,l;if(l=jh(s+32,o),l/4>tv)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return Qo[t+6]=l/4,l=jh(l,a),Qo[t+7]=c,l}}function nv(s,e){let t=(s.index?s.index.count:s.attributes.position.count)/3,n=t>2**16,i=n?4:2,r=e?new SharedArrayBuffer(t*i):new ArrayBuffer(t*i),o=n?new Uint32Array(r):new Uint16Array(r);for(let a=0,c=o.length;a<c;a++)o[a]=a;return o}function iv(s,e,t,n,i){let{maxDepth:r,verbose:o,maxLeafTris:a,strategy:c,onProgress:l,indirect:u}=i,h=s._indirectBuffer,f=s.geometry,d=f.index?f.index.array:null,g=u?lm:cm,b=Ln(f),m=new Float32Array(6),p=!1,v=new Kr;return dl(e,t,n,v.boundingData,m),_(v,t,n,m),v;function x(M){l&&l(M/b)}function _(M,S,y,I=null,T=0){if(!p&&T>=r&&(p=!0,o&&(console.warn(`MeshBVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`),console.warn(f))),y<=a||T>=r)return x(S+y),M.offset=S,M.count=y,M;let w=am(M.boundingData,I,e,S,y,c);if(w.axis===-1)return x(S+y),M.offset=S,M.count=y,M;let P=g(h,d,e,S,y,w);if(P===S||P===S+y)x(S+y),M.offset=S,M.count=y;else{M.splitAxis=w.axis;let N=new Kr,L=S,U=P-S;M.left=N,dl(e,L,U,N.boundingData,m),_(N,L,U,m,T+1);let k=new Kr,V=P,F=y-U;M.right=k,dl(e,V,F,k.boundingData,m),_(k,V,F,m,T+1)}return M}}function dm(s,e){let t=s.geometry;e.indirect&&(s._indirectBuffer=nv(t,e.useSharedArrayBuffer),im(t,e.range)&&!e.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),s._indirectBuffer||nm(t,e);let n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=Vh(t,e.range),r=sm(t,null,i[0].offset,i[0].count),o=e.indirect?i:Gh(t,e.range);s._roots=o.map(a=>{let c=iv(s,r,a.offset,a.count,e),l=bl(c),u=new n(32*l);return fm(0,c,u),u})}var Nn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,i=-1/0;for(let r=0,o=e.length;r<o;r++){let c=e[r][t];n=c<n?c:n,i=c>i?c:i}this.min=n,this.max=i}setFromPoints(e,t){let n=1/0,i=-1/0;for(let r=0,o=t.length;r<o;r++){let a=t[r],c=e.dot(a);n=c<n?c:n,i=c>i?c:i}this.min=n,this.max=i}isSeparated(e){return this.min>e.max||e.min>this.max}};Nn.prototype.setFromBox=(function(){let s=new D;return function(t,n){let i=n.min,r=n.max,o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let u=0;u<=1;u++){s.x=i.x*c+r.x*(1-c),s.y=i.y*l+r.y*(1-l),s.z=i.z*u+r.z*(1-u);let h=t.dot(s);o=Math.min(h,o),a=Math.max(h,a)}this.min=o,this.max=a}})();var OT=(function(){let s=new Nn;return function(t,n){let i=t.points,r=t.satAxes,o=t.satBounds,a=n.points,c=n.satAxes,l=n.satBounds;for(let u=0;u<3;u++){let h=o[u],f=r[u];if(s.setFromPoints(f,a),h.isSeparated(s))return!1}for(let u=0;u<3;u++){let h=l[u],f=c[u];if(s.setFromPoints(f,i),h.isSeparated(s))return!1}}})();var sv=(function(){let s=new D,e=new D,t=new D;return function(i,r,o){let a=i.start,c=s,l=r.start,u=e;t.subVectors(a,l),s.subVectors(i.end,i.start),e.subVectors(r.end,r.start);let h=t.dot(u),f=u.dot(c),d=u.dot(u),g=t.dot(c),m=c.dot(c)*d-f*f,p,v;m!==0?p=(h*f-g*d)/m:p=0,v=(h+p*f)/d,o.x=p,o.y=v}})(),ta=(function(){let s=new qe,e=new D,t=new D;return function(i,r,o,a){sv(i,r,s);let c=s.x,l=s.y;if(c>=0&&c<=1&&l>=0&&l<=1){i.at(c,o),r.at(l,a);return}else if(c>=0&&c<=1){l<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;c<0?u=i.start:u=i.end;let h;l<0?h=r.start:h=r.end;let f=e,d=t;if(i.closestPointToPoint(h,!0,e),r.closestPointToPoint(u,!0,t),f.distanceToSquared(h)<=d.distanceToSquared(u)){o.copy(f),a.copy(h);return}else{o.copy(u),a.copy(d);return}}}})(),pm=(function(){let s=new D,e=new D,t=new Ft,n=new dn;return function(r,o){let{radius:a,center:c}=r,{a:l,b:u,c:h}=o;if(n.start=l,n.end=u,n.closestPointToPoint(c,!0,s).distanceTo(c)<=a||(n.start=l,n.end=h,n.closestPointToPoint(c,!0,s).distanceTo(c)<=a)||(n.start=u,n.end=h,n.closestPointToPoint(c,!0,s).distanceTo(c)<=a))return!0;let b=o.getPlane(t);if(Math.abs(b.distanceToPoint(c))<=a){let p=b.projectPoint(c,e);if(o.containsPoint(p))return!0}return!1}})();var rv=["x","y","z"],Zi=1e-15,mm=Zi*Zi;function Zn(s){return Math.abs(s)<Zi}var mn=class extends xn{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new D),this.satBounds=new Array(4).fill().map(()=>new Nn),this.points=[this.a,this.b,this.c],this.plane=new Ft,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new dn,this.needsUpdate=!0}intersectsSphere(e){return pm(e,this)}update(){let e=this.a,t=this.b,n=this.c,i=this.points,r=this.satAxes,o=this.satBounds,a=r[0],c=o[0];this.getNormal(a),c.setFromPoints(a,i);let l=r[1],u=o[1];l.subVectors(e,t),u.setFromPoints(l,i);let h=r[2],f=o[2];h.subVectors(t,n),f.setFromPoints(h,i);let d=r[3],g=o[3];d.subVectors(n,e),g.setFromPoints(d,i);let b=l.length(),m=h.length(),p=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,b<Zi?m<Zi||p<Zi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):m<Zi?p<Zi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):p<Zi&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}};mn.prototype.closestPointToSegment=(function(){let s=new D,e=new D,t=new dn;return function(i,r=null,o=null){let{start:a,end:c}=i,l=this.points,u,h=1/0;for(let f=0;f<3;f++){let d=(f+1)%3;t.start.copy(l[f]),t.end.copy(l[d]),ta(t,i,s,e),u=s.distanceToSquared(e),u<h&&(h=u,r&&r.copy(s),o&&o.copy(e))}return this.closestPointToPoint(a,s),u=a.distanceToSquared(s),u<h&&(h=u,r&&r.copy(s),o&&o.copy(a)),this.closestPointToPoint(c,s),u=c.distanceToSquared(s),u<h&&(h=u,r&&r.copy(s),o&&o.copy(c)),Math.sqrt(h)}})();mn.prototype.intersectsTriangle=(function(){let s=new mn,e=new Nn,t=new Nn,n=new D,i=new D,r=new D,o=new D,a=new dn,c=new dn,l=new D,u=new qe,h=new qe;function f(x,_,M,S){let y=n;!x.isDegenerateIntoPoint&&!x.isDegenerateIntoSegment?y.copy(x.plane.normal):y.copy(_.plane.normal);let I=x.satBounds,T=x.satAxes;for(let N=1;N<4;N++){let L=I[N],U=T[N];if(e.setFromPoints(U,_.points),L.isSeparated(e)||(o.copy(y).cross(U),e.setFromPoints(o,x.points),t.setFromPoints(o,_.points),e.isSeparated(t)))return!1}let w=_.satBounds,P=_.satAxes;for(let N=1;N<4;N++){let L=w[N],U=P[N];if(e.setFromPoints(U,x.points),L.isSeparated(e)||(o.crossVectors(y,U),e.setFromPoints(o,x.points),t.setFromPoints(o,_.points),e.isSeparated(t)))return!1}return M&&(S||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),M.start.set(0,0,0),M.end.set(0,0,0)),!0}function d(x,_,M,S,y,I,T,w,P,N,L){let U=T/(T-w);N.x=S+(y-S)*U,L.start.subVectors(_,x).multiplyScalar(U).add(x),U=T/(T-P),N.y=S+(I-S)*U,L.end.subVectors(M,x).multiplyScalar(U).add(x)}function g(x,_,M,S,y,I,T,w,P,N,L){if(y>0)d(x.c,x.a,x.b,S,_,M,P,T,w,N,L);else if(I>0)d(x.b,x.a,x.c,M,_,S,w,T,P,N,L);else if(w*P>0||T!=0)d(x.a,x.b,x.c,_,M,S,T,w,P,N,L);else if(w!=0)d(x.b,x.a,x.c,M,_,S,w,T,P,N,L);else if(P!=0)d(x.c,x.a,x.b,S,_,M,P,T,w,N,L);else return!0;return!1}function b(x,_,M,S){let y=_.degenerateSegment,I=x.plane.distanceToPoint(y.start),T=x.plane.distanceToPoint(y.end);return Zn(I)?Zn(T)?f(x,_,M,S):(M&&(M.start.copy(y.start),M.end.copy(y.start)),x.containsPoint(y.start)):Zn(T)?(M&&(M.start.copy(y.end),M.end.copy(y.end)),x.containsPoint(y.end)):x.plane.intersectLine(y,n)!=null?(M&&(M.start.copy(n),M.end.copy(n)),x.containsPoint(n)):!1}function m(x,_,M){let S=_.a;return Zn(x.plane.distanceToPoint(S))&&x.containsPoint(S)?(M&&(M.start.copy(S),M.end.copy(S)),!0):!1}function p(x,_,M){let S=x.degenerateSegment,y=_.a;return S.closestPointToPoint(y,!0,n),y.distanceToSquared(n)<mm?(M&&(M.start.copy(y),M.end.copy(y)),!0):!1}function v(x,_,M,S){if(x.isDegenerateIntoSegment)if(_.isDegenerateIntoSegment){let y=x.degenerateSegment,I=_.degenerateSegment,T=i,w=r;y.delta(T),I.delta(w);let P=n.subVectors(I.start,y.start),N=T.x*w.y-T.y*w.x;if(Zn(N))return!1;let L=(P.x*w.y-P.y*w.x)/N,U=-(T.x*P.y-T.y*P.x)/N;if(L<0||L>1||U<0||U>1)return!1;let k=y.start.z+T.z*L,V=I.start.z+w.z*U;return Zn(k-V)?(M&&(M.start.copy(y.start).addScaledVector(T,L),M.end.copy(y.start).addScaledVector(T,L)),!0):!1}else return _.isDegenerateIntoPoint?p(x,_,M):b(_,x,M,S);else{if(x.isDegenerateIntoPoint)return _.isDegenerateIntoPoint?_.a.distanceToSquared(x.a)<mm?(M&&(M.start.copy(x.a),M.end.copy(x.a)),!0):!1:_.isDegenerateIntoSegment?p(_,x,M):m(_,x,M);if(_.isDegenerateIntoPoint)return m(x,_,M);if(_.isDegenerateIntoSegment)return b(x,_,M,S)}}return function(_,M=null,S=!1){this.needsUpdate&&this.update(),_.isExtendedTriangle?_.needsUpdate&&_.update():(s.copy(_),s.update(),_=s);let y=v(this,_,M,S);if(y!==void 0)return y;let I=this.plane,T=_.plane,w=T.distanceToPoint(this.a),P=T.distanceToPoint(this.b),N=T.distanceToPoint(this.c);Zn(w)&&(w=0),Zn(P)&&(P=0),Zn(N)&&(N=0);let L=w*P,U=w*N;if(L>0&&U>0)return!1;let k=I.distanceToPoint(_.a),V=I.distanceToPoint(_.b),F=I.distanceToPoint(_.c);Zn(k)&&(k=0),Zn(V)&&(V=0),Zn(F)&&(F=0);let O=k*V,G=k*F;if(O>0&&G>0)return!1;i.copy(I.normal),r.copy(T.normal);let ee=i.cross(r),oe=0,re=Math.abs(ee.x),Ae=Math.abs(ee.y);Ae>re&&(re=Ae,oe=1),Math.abs(ee.z)>re&&(oe=2);let be=rv[oe],Z=this.a[be],se=this.b[be],pe=this.c[be],Ee=_.a[be],Ce=_.b[be],Fe=_.c[be];if(g(this,Z,se,pe,L,U,w,P,N,u,a))return f(this,_,M,S);if(g(_,Ee,Ce,Fe,O,G,k,V,F,h,c))return f(this,_,M,S);if(u.y<u.x){let st=u.y;u.y=u.x,u.x=st,l.copy(a.start),a.start.copy(a.end),a.end.copy(l)}if(h.y<h.x){let st=h.y;h.y=h.x,h.x=st,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<h.x||h.y<u.x?!1:(M&&(h.x>u.x?M.start.copy(c.start):M.start.copy(a.start),h.y<u.y?M.end.copy(c.end):M.end.copy(a.end)),!0)}})();mn.prototype.distanceToPoint=(function(){let s=new D;return function(t){return this.closestPointToPoint(t,s),t.distanceTo(s)}})();mn.prototype.distanceToTriangle=(function(){let s=new D,e=new D,t=["a","b","c"],n=new dn,i=new dn;return function(o,a=null,c=null){let l=a||c?n:null;if(this.intersectsTriangle(o,l))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let u=1/0;for(let h=0;h<3;h++){let f,d=t[h],g=o[d];this.closestPointToPoint(g,s),f=g.distanceToSquared(s),f<u&&(u=f,a&&a.copy(s),c&&c.copy(g));let b=this[d];o.closestPointToPoint(b,s),f=b.distanceToSquared(s),f<u&&(u=f,a&&a.copy(b),c&&c.copy(s))}for(let h=0;h<3;h++){let f=t[h],d=t[(h+1)%3];n.set(this[f],this[d]);for(let g=0;g<3;g++){let b=t[g],m=t[(g+1)%3];i.set(o[b],o[m]),ta(n,i,s,e);let p=s.distanceToSquared(e);p<u&&(u=p,a&&a.copy(s),c&&c.copy(e))}}return Math.sqrt(u)}})();var qt=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new D,this.max=new D,this.matrix=new Je,this.invMatrix=new Je,this.points=new Array(8).fill().map(()=>new D),this.satAxes=new Array(3).fill().map(()=>new D),this.satBounds=new Array(3).fill().map(()=>new Nn),this.alignedSatBounds=new Array(3).fill().map(()=>new Nn),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};qt.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,i=this.points;for(let l=0;l<=1;l++)for(let u=0;u<=1;u++)for(let h=0;h<=1;h++){let f=1*l|2*u|4*h,d=i[f];d.x=l?n.x:t.x,d.y=u?n.y:t.y,d.z=h?n.z:t.z,d.applyMatrix4(e)}let r=this.satBounds,o=this.satAxes,a=i[0];for(let l=0;l<3;l++){let u=o[l],h=r[l],f=1<<l,d=i[f];u.subVectors(a,d),h.setFromPoints(u,i)}let c=this.alignedSatBounds;c[0].setFromPointsField(i,"x"),c[1].setFromPointsField(i,"y"),c[2].setFromPointsField(i,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();qt.prototype.intersectsBox=(function(){let s=new Nn;return function(t){this.needsUpdate&&this.update();let n=t.min,i=t.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(s.min=n.x,s.max=i.x,a[0].isSeparated(s)||(s.min=n.y,s.max=i.y,a[1].isSeparated(s))||(s.min=n.z,s.max=i.z,a[2].isSeparated(s)))return!1;for(let c=0;c<3;c++){let l=o[c],u=r[c];if(s.setFromBox(l,t),u.isSeparated(s))return!1}return!0}})();qt.prototype.intersectsTriangle=(function(){let s=new mn,e=new Array(3),t=new Nn,n=new Nn,i=new D;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(s.copy(o),s.update(),o=s);let a=this.satBounds,c=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let f=0;f<3;f++){let d=a[f],g=c[f];if(t.setFromPoints(g,e),d.isSeparated(t))return!1}let l=o.satBounds,u=o.satAxes,h=this.points;for(let f=0;f<3;f++){let d=l[f],g=u[f];if(t.setFromPoints(g,h),d.isSeparated(t))return!1}for(let f=0;f<3;f++){let d=c[f];for(let g=0;g<4;g++){let b=u[g];if(i.crossVectors(d,b),t.setFromPoints(i,e),n.setFromPoints(i,h),t.isSeparated(n))return!1}}return!0}})();qt.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();qt.prototype.distanceToPoint=(function(){let s=new D;return function(t){return this.closestPointToPoint(t,s),t.distanceTo(s)}})();qt.prototype.distanceToBox=(function(){let s=["x","y","z"],e=new Array(12).fill().map(()=>new dn),t=new Array(12).fill().map(()=>new dn),n=new D,i=new D;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(i),this.closestPointToPoint(i,n),o.closestPointToPoint(n,i),c&&c.copy(n),l&&l.copy(i)),0;let u=a*a,h=o.min,f=o.max,d=this.points,g=1/0;for(let m=0;m<8;m++){let p=d[m];i.copy(p).clamp(h,f);let v=p.distanceToSquared(i);if(v<g&&(g=v,c&&c.copy(p),l&&l.copy(i),v<u))return Math.sqrt(v)}let b=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){let x=(m+1)%3,_=(m+2)%3,M=p<<x|v<<_,S=1<<m|p<<x|v<<_,y=d[M],I=d[S];e[b].set(y,I);let w=s[m],P=s[x],N=s[_],L=t[b],U=L.start,k=L.end;U[w]=h[w],U[P]=p?h[P]:f[P],U[N]=v?h[N]:f[P],k[w]=f[w],k[P]=p?h[P]:f[P],k[N]=v?h[N]:f[P],b++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){i.x=m?f.x:h.x,i.y=p?f.y:h.y,i.z=v?f.z:h.z,this.closestPointToPoint(i,n);let x=i.distanceToSquared(n);if(x<g&&(g=x,c&&c.copy(n),l&&l.copy(i),x<u))return Math.sqrt(x)}for(let m=0;m<12;m++){let p=e[m];for(let v=0;v<12;v++){let x=t[v];ta(p,x,n,i);let _=n.distanceToSquared(i);if(_<g&&(g=_,c&&c.copy(n),l&&l.copy(i),_<u))return Math.sqrt(_)}}return Math.sqrt(g)}})();var gs=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};var Yh=class extends gs{constructor(){super(()=>new mn)}},An=new Yh;var Kh=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},_t=new Kh;var bs,Jr,Zr=[],_l=new gs(()=>new xt);function gm(s,e,t,n,i,r){bs=_l.getPrimitive(),Jr=_l.getPrimitive(),Zr.push(bs,Jr),_t.setBuffer(s._roots[e]);let o=Zh(0,s.geometry,t,n,i,r);_t.clearBuffer(),_l.releasePrimitive(bs),_l.releasePrimitive(Jr),Zr.pop(),Zr.pop();let a=Zr.length;return a>0&&(Jr=Zr[a-1],bs=Zr[a-2]),o}function Zh(s,e,t,n,i=null,r=0,o=0){let{float32Array:a,uint16Array:c,uint32Array:l}=_t,u=s*2;if(Ht(u,c)){let f=Yt(s,l),d=Jt(u,c);return Dt(s,a,bs),n(f,d,!1,o,r+s,bs)}else{let w=function(N){let{uint16Array:L,uint32Array:U}=_t,k=N*2;for(;!Ht(k,L);)N=on(N),k=N*2;return Yt(N,U)},P=function(N){let{uint16Array:L,uint32Array:U}=_t,k=N*2;for(;!Ht(k,L);)N=an(N,U),k=N*2;return Yt(N,U)+Jt(k,L)},f=on(s),d=an(s,l),g=f,b=d,m,p,v,x;if(i&&(v=bs,x=Jr,Dt(g,a,v),Dt(b,a,x),m=i(v),p=i(x),p<m)){g=d,b=f;let N=m;m=p,p=N,v=x}v||(v=bs,Dt(g,a,v));let _=Ht(g*2,c),M=t(v,_,m,o+1,r+g),S;if(M===2){let N=w(g),U=P(g)-N;S=n(N,U,!0,o+1,r+g,v)}else S=M&&Zh(g,e,t,n,i,r,o+1);if(S)return!0;x=Jr,Dt(b,a,x);let y=Ht(b*2,c),I=t(x,y,p,o+1,r+b),T;if(I===2){let N=w(b),U=P(b)-N;T=n(N,U,!0,o+1,r+b,x)}else T=I&&Zh(b,e,t,n,i,r,o+1);return!!T}}var na=new D,$h=new D;function bm(s,e,t={},n=0,i=1/0){let r=n*n,o=i*i,a=1/0,c=null;if(s.shapecast({boundsTraverseOrder:u=>(na.copy(e).clamp(u.min,u.max),na.distanceToSquared(e)),intersectsBounds:(u,h,f)=>f<a&&f<o,intersectsTriangle:(u,h)=>{u.closestPointToPoint(e,na);let f=e.distanceToSquared(na);return f<a&&($h.copy(na),a=f,c=h),f<r}}),a===1/0)return null;let l=Math.sqrt(a);return t.point?t.point.copy($h):t.point=$h.clone(),t.distance=l,t.faceIndex=c,t}var yl=parseInt("180")>=169,av=parseInt("180")<=161,Js=new D,$s=new D,Qs=new D,vl=new qe,Ml=new qe,Sl=new qe,xm=new D,_m=new D,ym=new D,ia=new D;function cv(s,e,t,n,i,r,o,a){let c;if(r===en?c=s.intersectTriangle(n,t,e,!0,i):c=s.intersectTriangle(e,t,n,r!==Ot,i),c===null)return null;let l=s.origin.distanceTo(i);return l<o||l>a?null:{distance:l,point:i.clone()}}function lv(s,e,t,n,i,r,o,a,c,l,u){Js.fromBufferAttribute(e,r),$s.fromBufferAttribute(e,o),Qs.fromBufferAttribute(e,a);let h=cv(s,Js,$s,Qs,ia,c,l,u);if(h){if(n){vl.fromBufferAttribute(n,r),Ml.fromBufferAttribute(n,o),Sl.fromBufferAttribute(n,a),h.uv=new qe;let d=xn.getInterpolation(ia,Js,$s,Qs,vl,Ml,Sl,h.uv);yl||(h.uv=d)}if(i){vl.fromBufferAttribute(i,r),Ml.fromBufferAttribute(i,o),Sl.fromBufferAttribute(i,a),h.uv1=new qe;let d=xn.getInterpolation(ia,Js,$s,Qs,vl,Ml,Sl,h.uv1);yl||(h.uv1=d),av&&(h.uv2=h.uv1)}if(t){xm.fromBufferAttribute(t,r),_m.fromBufferAttribute(t,o),ym.fromBufferAttribute(t,a),h.normal=new D;let d=xn.getInterpolation(ia,Js,$s,Qs,xm,_m,ym,h.normal);h.normal.dot(s.direction)>0&&h.normal.multiplyScalar(-1),yl||(h.normal=d)}let f={a:r,b:o,c:a,normal:new D,materialIndex:0};if(xn.getNormal(Js,$s,Qs,f.normal),h.face=f,h.faceIndex=r,yl){let d=new D;xn.getBarycoord(ia,Js,$s,Qs,d),h.barycoord=d}}return h}function $r(s,e,t,n,i,r,o){let a=n*3,c=a+0,l=a+1,u=a+2,h=s.index;s.index&&(c=h.getX(c),l=h.getX(l),u=h.getX(u));let{position:f,normal:d,uv:g,uv1:b}=s.attributes,m=lv(t,f,d,g,b,c,l,u,e,r,o);return m?(m.faceIndex=n,i&&i.push(m),m):null}function Lt(s,e,t,n){let i=s.a,r=s.b,o=s.c,a=e,c=e+1,l=e+2;t&&(a=t.getX(a),c=t.getX(c),l=t.getX(l)),i.x=n.getX(a),i.y=n.getY(a),i.z=n.getZ(a),r.x=n.getX(c),r.y=n.getY(c),r.z=n.getZ(c),o.x=n.getX(l),o.y=n.getY(l),o.z=n.getZ(l)}function vm(s,e,t,n,i,r,o,a){let{geometry:c,_indirectBuffer:l}=s;for(let u=n,h=n+i;u<h;u++)$r(c,e,t,u,r,o,a)}function Mm(s,e,t,n,i,r,o){let{geometry:a,_indirectBuffer:c}=s,l=1/0,u=null;for(let h=n,f=n+i;h<f;h++){let d;d=$r(a,e,t,h,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function Sm(s,e,t,n,i,r,o){let{geometry:a}=t,{index:c}=a,l=a.attributes.position;for(let u=s,h=e+s;u<h;u++){let f;if(f=u,Lt(o,f*3,c,l),o.needsUpdate=!0,n(o,f,i,r))return!0}return!1}function wm(s,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=s.geometry,n=t.index?t.index.array:null,i=t.attributes.position,r,o,a,c,l=0,u=s._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),h(0,l),l+=r.byteLength;function h(f,d,g=!1){let b=f*2;if(a[b+15]===65535){let p=o[f+6],v=a[b+14],x=1/0,_=1/0,M=1/0,S=-1/0,y=-1/0,I=-1/0;for(let T=3*p,w=3*(p+v);T<w;T++){let P=n[T],N=i.getX(P),L=i.getY(P),U=i.getZ(P);N<x&&(x=N),N>S&&(S=N),L<_&&(_=L),L>y&&(y=L),U<M&&(M=U),U>I&&(I=U)}return c[f+0]!==x||c[f+1]!==_||c[f+2]!==M||c[f+3]!==S||c[f+4]!==y||c[f+5]!==I?(c[f+0]=x,c[f+1]=_,c[f+2]=M,c[f+3]=S,c[f+4]=y,c[f+5]=I,!0):!1}else{let p=f+8,v=o[f+6],x=p+d,_=v+d,M=g,S=!1,y=!1;e?M||(S=e.has(x),y=e.has(_),M=!S&&!y):(S=!0,y=!0);let I=M||S,T=M||y,w=!1;I&&(w=h(p,d,M));let P=!1;T&&(P=h(v,d,M));let N=w||P;if(N)for(let L=0;L<3;L++){let U=p+L,k=v+L,V=c[U],F=c[U+3],O=c[k],G=c[k+3];c[f+L]=V<O?V:O,c[f+L+3]=F>G?F:G}return N}}}function Jn(s,e,t,n,i){let r,o,a,c,l,u,h=1/t.direction.x,f=1/t.direction.y,d=1/t.direction.z,g=t.origin.x,b=t.origin.y,m=t.origin.z,p=e[s],v=e[s+3],x=e[s+1],_=e[s+3+1],M=e[s+2],S=e[s+3+2];return h>=0?(r=(p-g)*h,o=(v-g)*h):(r=(v-g)*h,o=(p-g)*h),f>=0?(a=(x-b)*f,c=(_-b)*f):(a=(_-b)*f,c=(x-b)*f),r>c||a>o||((a>r||isNaN(r))&&(r=a),(c<o||isNaN(o))&&(o=c),d>=0?(l=(M-m)*d,u=(S-m)*d):(l=(S-m)*d,u=(M-m)*d),r>u||l>o)?!1:((l>r||r!==r)&&(r=l),(u<o||o!==o)&&(o=u),r<=i&&o>=n)}function Tm(s,e,t,n,i,r,o,a){let{geometry:c,_indirectBuffer:l}=s;for(let u=n,h=n+i;u<h;u++){let f=l?l[u]:u;$r(c,e,t,f,r,o,a)}}function Am(s,e,t,n,i,r,o){let{geometry:a,_indirectBuffer:c}=s,l=1/0,u=null;for(let h=n,f=n+i;h<f;h++){let d;d=$r(a,e,t,c?c[h]:h,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function Em(s,e,t,n,i,r,o){let{geometry:a}=t,{index:c}=a,l=a.attributes.position;for(let u=s,h=e+s;u<h;u++){let f;if(f=t.resolveTriangleIndex(u),Lt(o,f*3,c,l),o.needsUpdate=!0,n(o,f,i,r))return!0}return!1}function Cm(s,e,t,n,i,r,o){_t.setBuffer(s._roots[e]),Qh(0,s,t,n,i,r,o),_t.clearBuffer()}function Qh(s,e,t,n,i,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=_t,u=s*2;if(Ht(u,c)){let f=Yt(s,l),d=Jt(u,c);vm(e,t,n,f,d,i,r,o)}else{let f=on(s);Jn(f,a,n,r,o)&&Qh(f,e,t,n,i,r,o);let d=an(s,l);Jn(d,a,n,r,o)&&Qh(d,e,t,n,i,r,o)}}var uv=["x","y","z"];function Rm(s,e,t,n,i,r){_t.setBuffer(s._roots[e]);let o=ef(0,s,t,n,i,r);return _t.clearBuffer(),o}function ef(s,e,t,n,i,r){let{float32Array:o,uint16Array:a,uint32Array:c}=_t,l=s*2;if(Ht(l,a)){let h=Yt(s,c),f=Jt(l,a);return Mm(e,t,n,h,f,i,r)}else{let h=ml(s,c),f=uv[h],g=n.direction[f]>=0,b,m;g?(b=on(s),m=an(s,c)):(b=an(s,c),m=on(s));let v=Jn(b,o,n,i,r)?ef(b,e,t,n,i,r):null;if(v){let M=v.point[f];if(g?M<=o[m+h]:M>=o[m+h+3])return v}let _=Jn(m,o,n,i,r)?ef(m,e,t,n,i,r):null;return v&&_?v.distance<=_.distance?v:_:v||_||null}}var wl=new xt,Qr=new mn,eo=new mn,sa=new Je,Pm=new qt,Tl=new qt;function Im(s,e,t,n){_t.setBuffer(s._roots[e]);let i=tf(0,s,t,n);return _t.clearBuffer(),i}function tf(s,e,t,n,i=null){let{float32Array:r,uint16Array:o,uint32Array:a}=_t,c=s*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),Pm.set(t.boundingBox.min,t.boundingBox.max,n),i=Pm),Ht(c,o)){let u=e.geometry,h=u.index,f=u.attributes.position,d=t.index,g=t.attributes.position,b=Yt(s,a),m=Jt(c,o);if(sa.copy(n).invert(),t.boundsTree)return Dt(s,r,Tl),Tl.matrix.copy(sa),Tl.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:v=>Tl.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let x=b*3,_=(m+b)*3;x<_;x+=3)if(Lt(eo,x,h,f),eo.needsUpdate=!0,v.intersectsTriangle(eo))return!0;return!1}});{let p=Ln(t);for(let v=b*3,x=(m+b)*3;v<x;v+=3){Lt(Qr,v,h,f),Qr.a.applyMatrix4(sa),Qr.b.applyMatrix4(sa),Qr.c.applyMatrix4(sa),Qr.needsUpdate=!0;for(let _=0,M=p*3;_<M;_+=3)if(Lt(eo,_,d,g),eo.needsUpdate=!0,Qr.intersectsTriangle(eo))return!0}}}else{let u=s+8,h=a[s+6];return Dt(u,r,wl),!!(i.intersectsBox(wl)&&tf(u,e,t,n,i)||(Dt(h,r,wl),i.intersectsBox(wl)&&tf(h,e,t,n,i)))}}var Al=new Je,nf=new qt,ra=new qt,hv=new D,fv=new D,dv=new D,pv=new D;function Dm(s,e,t,n={},i={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),nf.set(e.boundingBox.min,e.boundingBox.max,t),nf.needsUpdate=!0;let a=s.geometry,c=a.attributes.position,l=a.index,u=e.attributes.position,h=e.index,f=An.getPrimitive(),d=An.getPrimitive(),g=hv,b=fv,m=null,p=null;i&&(m=dv,p=pv);let v=1/0,x=null,_=null;return Al.copy(t).invert(),ra.matrix.copy(Al),s.shapecast({boundsTraverseOrder:M=>nf.distanceToBox(M),intersectsBounds:(M,S,y)=>y<v&&y<o?(S&&(ra.min.copy(M.min),ra.max.copy(M.max),ra.needsUpdate=!0),!0):!1,intersectsRange:(M,S)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:I=>ra.distanceToBox(I),intersectsBounds:(I,T,w)=>w<v&&w<o,intersectsRange:(I,T)=>{for(let w=I,P=I+T;w<P;w++){Lt(d,3*w,h,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let N=M,L=M+S;N<L;N++){Lt(f,3*N,l,c),f.needsUpdate=!0;let U=f.distanceToTriangle(d,g,m);if(U<v&&(b.copy(g),p&&p.copy(m),v=U,x=N,_=w),U<r)return!0}}}});{let y=Ln(e);for(let I=0,T=y;I<T;I++){Lt(d,3*I,h,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let w=M,P=M+S;w<P;w++){Lt(f,3*w,l,c),f.needsUpdate=!0;let N=f.distanceToTriangle(d,g,m);if(N<v&&(b.copy(g),p&&p.copy(m),v=N,x=w,_=I),N<r)return!0}}}}}),An.releasePrimitive(f),An.releasePrimitive(d),v===1/0?null:(n.point?n.point.copy(b):n.point=b.clone(),n.distance=v,n.faceIndex=x,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(Al),b.applyMatrix4(Al),i.distance=b.sub(i.point).length(),i.faceIndex=_),n)}function Lm(s,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=s.geometry,n=t.index?t.index.array:null,i=t.attributes.position,r,o,a,c,l=0,u=s._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),h(0,l),l+=r.byteLength;function h(f,d,g=!1){let b=f*2;if(a[b+15]===65535){let p=o[f+6],v=a[b+14],x=1/0,_=1/0,M=1/0,S=-1/0,y=-1/0,I=-1/0;for(let T=p,w=p+v;T<w;T++){let P=3*s.resolveTriangleIndex(T);for(let N=0;N<3;N++){let L=P+N;L=n?n[L]:L;let U=i.getX(L),k=i.getY(L),V=i.getZ(L);U<x&&(x=U),U>S&&(S=U),k<_&&(_=k),k>y&&(y=k),V<M&&(M=V),V>I&&(I=V)}}return c[f+0]!==x||c[f+1]!==_||c[f+2]!==M||c[f+3]!==S||c[f+4]!==y||c[f+5]!==I?(c[f+0]=x,c[f+1]=_,c[f+2]=M,c[f+3]=S,c[f+4]=y,c[f+5]=I,!0):!1}else{let p=f+8,v=o[f+6],x=p+d,_=v+d,M=g,S=!1,y=!1;e?M||(S=e.has(x),y=e.has(_),M=!S&&!y):(S=!0,y=!0);let I=M||S,T=M||y,w=!1;I&&(w=h(p,d,M));let P=!1;T&&(P=h(v,d,M));let N=w||P;if(N)for(let L=0;L<3;L++){let U=p+L,k=v+L,V=c[U],F=c[U+3],O=c[k],G=c[k+3];c[f+L]=V<O?V:O,c[f+L+3]=F>G?F:G}return N}}}function Nm(s,e,t,n,i,r,o){_t.setBuffer(s._roots[e]),sf(0,s,t,n,i,r,o),_t.clearBuffer()}function sf(s,e,t,n,i,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=_t,u=s*2;if(Ht(u,c)){let f=Yt(s,l),d=Jt(u,c);Tm(e,t,n,f,d,i,r,o)}else{let f=on(s);Jn(f,a,n,r,o)&&sf(f,e,t,n,i,r,o);let d=an(s,l);Jn(d,a,n,r,o)&&sf(d,e,t,n,i,r,o)}}var mv=["x","y","z"];function Fm(s,e,t,n,i,r){_t.setBuffer(s._roots[e]);let o=rf(0,s,t,n,i,r);return _t.clearBuffer(),o}function rf(s,e,t,n,i,r){let{float32Array:o,uint16Array:a,uint32Array:c}=_t,l=s*2;if(Ht(l,a)){let h=Yt(s,c),f=Jt(l,a);return Am(e,t,n,h,f,i,r)}else{let h=ml(s,c),f=mv[h],g=n.direction[f]>=0,b,m;g?(b=on(s),m=an(s,c)):(b=an(s,c),m=on(s));let v=Jn(b,o,n,i,r)?rf(b,e,t,n,i,r):null;if(v){let M=v.point[f];if(g?M<=o[m+h]:M>=o[m+h+3])return v}let _=Jn(m,o,n,i,r)?rf(m,e,t,n,i,r):null;return v&&_?v.distance<=_.distance?v:_:v||_||null}}var El=new xt,to=new mn,no=new mn,oa=new Je,Um=new qt,Cl=new qt;function Om(s,e,t,n){_t.setBuffer(s._roots[e]);let i=of(0,s,t,n);return _t.clearBuffer(),i}function of(s,e,t,n,i=null){let{float32Array:r,uint16Array:o,uint32Array:a}=_t,c=s*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),Um.set(t.boundingBox.min,t.boundingBox.max,n),i=Um),Ht(c,o)){let u=e.geometry,h=u.index,f=u.attributes.position,d=t.index,g=t.attributes.position,b=Yt(s,a),m=Jt(c,o);if(oa.copy(n).invert(),t.boundsTree)return Dt(s,r,Cl),Cl.matrix.copy(oa),Cl.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:v=>Cl.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let x=b,_=m+b;x<_;x++)if(Lt(no,3*e.resolveTriangleIndex(x),h,f),no.needsUpdate=!0,v.intersectsTriangle(no))return!0;return!1}});{let p=Ln(t);for(let v=b,x=m+b;v<x;v++){let _=e.resolveTriangleIndex(v);Lt(to,3*_,h,f),to.a.applyMatrix4(oa),to.b.applyMatrix4(oa),to.c.applyMatrix4(oa),to.needsUpdate=!0;for(let M=0,S=p*3;M<S;M+=3)if(Lt(no,M,d,g),no.needsUpdate=!0,to.intersectsTriangle(no))return!0}}}else{let u=s+8,h=a[s+6];return Dt(u,r,El),!!(i.intersectsBox(El)&&of(u,e,t,n,i)||(Dt(h,r,El),i.intersectsBox(El)&&of(h,e,t,n,i)))}}var Rl=new Je,af=new qt,aa=new qt,gv=new D,bv=new D,xv=new D,_v=new D;function Bm(s,e,t,n={},i={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),af.set(e.boundingBox.min,e.boundingBox.max,t),af.needsUpdate=!0;let a=s.geometry,c=a.attributes.position,l=a.index,u=e.attributes.position,h=e.index,f=An.getPrimitive(),d=An.getPrimitive(),g=gv,b=bv,m=null,p=null;i&&(m=xv,p=_v);let v=1/0,x=null,_=null;return Rl.copy(t).invert(),aa.matrix.copy(Rl),s.shapecast({boundsTraverseOrder:M=>af.distanceToBox(M),intersectsBounds:(M,S,y)=>y<v&&y<o?(S&&(aa.min.copy(M.min),aa.max.copy(M.max),aa.needsUpdate=!0),!0):!1,intersectsRange:(M,S)=>{if(e.boundsTree){let y=e.boundsTree;return y.shapecast({boundsTraverseOrder:I=>aa.distanceToBox(I),intersectsBounds:(I,T,w)=>w<v&&w<o,intersectsRange:(I,T)=>{for(let w=I,P=I+T;w<P;w++){let N=y.resolveTriangleIndex(w);Lt(d,3*N,h,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let L=M,U=M+S;L<U;L++){let k=s.resolveTriangleIndex(L);Lt(f,3*k,l,c),f.needsUpdate=!0;let V=f.distanceToTriangle(d,g,m);if(V<v&&(b.copy(g),p&&p.copy(m),v=V,x=L,_=w),V<r)return!0}}}})}else{let y=Ln(e);for(let I=0,T=y;I<T;I++){Lt(d,3*I,h,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let w=M,P=M+S;w<P;w++){let N=s.resolveTriangleIndex(w);Lt(f,3*N,l,c),f.needsUpdate=!0;let L=f.distanceToTriangle(d,g,m);if(L<v&&(b.copy(g),p&&p.copy(m),v=L,x=w,_=I),L<r)return!0}}}}}),An.releasePrimitive(f),An.releasePrimitive(d),v===1/0?null:(n.point?n.point.copy(b):n.point=b.clone(),n.distance=v,n.faceIndex=x,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(Rl),b.applyMatrix4(Rl),i.distance=b.sub(i.point).length(),i.faceIndex=_),n)}function km(){return typeof SharedArrayBuffer<"u"}var ca=new _t.constructor,Pl=new _t.constructor,xs=new gs(()=>new xt),io=new xt,so=new xt,cf=new xt,lf=new xt,uf=!1;function zm(s,e,t,n){if(uf)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");uf=!0;let i=s._roots,r=e._roots,o,a=0,c=0,l=new Je().copy(t).invert();for(let u=0,h=i.length;u<h;u++){ca.setBuffer(i[u]),c=0;let f=xs.getPrimitive();Dt(0,ca.float32Array,f),f.applyMatrix4(l);for(let d=0,g=r.length;d<g&&(Pl.setBuffer(r[d]),o=pi(0,0,t,l,n,a,c,0,0,f),Pl.clearBuffer(),c+=r[d].length,!o);d++);if(xs.releasePrimitive(f),ca.clearBuffer(),a+=i[u].length,o)break}return uf=!1,o}function pi(s,e,t,n,i,r=0,o=0,a=0,c=0,l=null,u=!1){let h,f;u?(h=Pl,f=ca):(h=ca,f=Pl);let d=h.float32Array,g=h.uint32Array,b=h.uint16Array,m=f.float32Array,p=f.uint32Array,v=f.uint16Array,x=s*2,_=e*2,M=Ht(x,b),S=Ht(_,v),y=!1;if(S&&M)u?y=i(Yt(e,p),Jt(e*2,v),Yt(s,g),Jt(s*2,b),c,o+e,a,r+s):y=i(Yt(s,g),Jt(s*2,b),Yt(e,p),Jt(e*2,v),a,r+s,c,o+e);else if(S){let I=xs.getPrimitive();Dt(e,m,I),I.applyMatrix4(t);let T=on(s),w=an(s,g);Dt(T,d,io),Dt(w,d,so);let P=I.intersectsBox(io),N=I.intersectsBox(so);y=P&&pi(e,T,n,t,i,o,r,c,a+1,I,!u)||N&&pi(e,w,n,t,i,o,r,c,a+1,I,!u),xs.releasePrimitive(I)}else{let I=on(e),T=an(e,p);Dt(I,m,cf),Dt(T,m,lf);let w=l.intersectsBox(cf),P=l.intersectsBox(lf);if(w&&P)y=pi(s,I,t,n,i,r,o,a,c+1,l,u)||pi(s,T,t,n,i,r,o,a,c+1,l,u);else if(w)if(M)y=pi(s,I,t,n,i,r,o,a,c+1,l,u);else{let N=xs.getPrimitive();N.copy(cf).applyMatrix4(t);let L=on(s),U=an(s,g);Dt(L,d,io),Dt(U,d,so);let k=N.intersectsBox(io),V=N.intersectsBox(so);y=k&&pi(I,L,n,t,i,o,r,c,a+1,N,!u)||V&&pi(I,U,n,t,i,o,r,c,a+1,N,!u),xs.releasePrimitive(N)}else if(P)if(M)y=pi(s,T,t,n,i,r,o,a,c+1,l,u);else{let N=xs.getPrimitive();N.copy(lf).applyMatrix4(t);let L=on(s),U=an(s,g);Dt(L,d,io),Dt(U,d,so);let k=N.intersectsBox(io),V=N.intersectsBox(so);y=k&&pi(T,L,n,t,i,o,r,c,a+1,N,!u)||V&&pi(T,U,n,t,i,o,r,c,a+1,N,!u),xs.releasePrimitive(N)}}return y}var Il=new qt,Hm=new xt,yv={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},la=class s{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,i=e._roots,r=e._indirectBuffer,o=n.getIndex(),a;return t.cloneBuffers?a={roots:i.map(c=>c.slice()),index:o?o.array.slice():null,indirectBuffer:r?r.slice():null}:a={roots:i,index:o?o.array:null,indirectBuffer:r},a}static deserialize(e,t,n={}){n={setIndex:!0,indirect:!!e.indirectBuffer,...n};let{index:i,roots:r,indirectBuffer:o}=e,a=new s(t,{...n,[fl]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let c=t.getIndex();if(c===null){let l=new wt(e.index,1,!1);t.setIndex(l)}else c.array!==i&&(c.array.set(i),c.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(t=Object.assign({...yv,[fl]:!1},t),t.useSharedArrayBuffer&&!km())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=e,this._roots=null,this._indirectBuffer=null,t[fl]||(dm(this,t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new xt))),this.resolveTriangleIndex=t.indirect?n=>this._indirectBuffer[n]:n=>n}refit(e=null){return(this.indirect?Lm:wm)(this,e)}traverse(e,t=0){let n=this._roots[t],i=new Uint32Array(n),r=new Uint16Array(n);o(0);function o(a,c=0){let l=a*2,u=r[l+15]===65535;if(u){let h=i[a+6],f=r[l+14];e(c,u,new Float32Array(n,a*4,6),h,f)}else{let h=a+32/4,f=i[a+6],d=i[a+7];e(c,u,new Float32Array(n,a*4,6),d)||(o(h,c+1),o(f,c+1))}}}raycast(e,t=ln,n=0,i=1/0){let r=this._roots,o=this.geometry,a=[],c=t.isMaterial,l=Array.isArray(t),u=o.groups,h=c?t.side:t,f=this.indirect?Nm:Cm;for(let d=0,g=r.length;d<g;d++){let b=l?t[u[d].materialIndex].side:h,m=a.length;if(f(this,d,b,e,a,n,i),l){let p=u[d].materialIndex;for(let v=m,x=a.length;v<x;v++)a[v].face.materialIndex=p}}return a}raycastFirst(e,t=ln,n=0,i=1/0){let r=this._roots,o=this.geometry,a=t.isMaterial,c=Array.isArray(t),l=null,u=o.groups,h=a?t.side:t,f=this.indirect?Fm:Rm;for(let d=0,g=r.length;d<g;d++){let b=c?t[u[d].materialIndex].side:h,m=f(this,d,b,e,n,i);m!=null&&(l==null||m.distance<l.distance)&&(l=m,c&&(m.face.materialIndex=u[d].materialIndex))}return l}intersectsGeometry(e,t){let n=!1,i=this._roots,r=this.indirect?Om:Im;for(let o=0,a=i.length;o<a&&(n=r(this,o,e,t),!n);o++);return n}shapecast(e){let t=An.getPrimitive(),n=this.indirect?Em:Sm,{boundsTraverseOrder:i,intersectsBounds:r,intersectsRange:o,intersectsTriangle:a}=e;if(o&&a){let h=o;o=(f,d,g,b,m)=>h(f,d,g,b,m)?!0:n(f,d,this,a,g,b,t)}else o||(a?o=(h,f,d,g)=>n(h,f,this,a,d,g,t):o=(h,f,d)=>d);let c=!1,l=0,u=this._roots;for(let h=0,f=u.length;h<f;h++){let d=u[h];if(c=gm(this,h,r,o,i,l),c)break;l+=d.byteLength}return An.releasePrimitive(t),c}bvhcast(e,t,n){let{intersectsRanges:i,intersectsTriangles:r}=n,o=An.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?g=>{let b=this.resolveTriangleIndex(g);Lt(o,b*3,a,c)}:g=>{Lt(o,g*3,a,c)},u=An.getPrimitive(),h=e.geometry.index,f=e.geometry.attributes.position,d=e.indirect?g=>{let b=e.resolveTriangleIndex(g);Lt(u,b*3,h,f)}:g=>{Lt(u,g*3,h,f)};if(r){let g=(b,m,p,v,x,_,M,S)=>{for(let y=p,I=p+v;y<I;y++){d(y),u.a.applyMatrix4(t),u.b.applyMatrix4(t),u.c.applyMatrix4(t),u.needsUpdate=!0;for(let T=b,w=b+m;T<w;T++)if(l(T),o.needsUpdate=!0,r(o,u,T,y,x,_,M,S))return!0}return!1};if(i){let b=i;i=function(m,p,v,x,_,M,S,y){return b(m,p,v,x,_,M,S,y)?!0:g(m,p,v,x,_,M,S,y)}}else i=g}return zm(this,e,t,i)}intersectsBox(e,t){return Il.set(e.min,e.max,t),Il.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Il.intersectsBox(n),intersectsTriangle:n=>Il.intersectsTriangle(n)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},i={},r=0,o=1/0){return(this.indirect?Bm:Dm)(this,e,t,n,i,r,o)}closestPointToPoint(e,t={},n=0,i=1/0){return bm(this,e,t,n,i)}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(n=>{Dt(0,new Float32Array(n),Hm),e.union(Hm)}),e}};var Vm=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`;var Gm=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int ptr = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( ptr > - 1 && ptr < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ ptr ];
		ptr --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			ptr ++;
			stack[ ptr ] = c2;

			ptr ++;
			stack[ ptr ] = c1;

		}

	}

	return found;

}
`;var $A=`
	${Vm}
	${Gm}
`;var Mv=/LAND|BANKS|STREET|GREEN|地块|地形|草坪|铺|地面|地坪|地板|石板|草带|步行|步道|基板|级|阶|踏步|排台|平台|楼板|前厅夹层|楼梯上端走廊|横通道|过渡级|接驳|舞台结构|跑道基面|场心草皮|广场|桥面|桥头坡|桥头接路|桥头收口|蓝色拼装浮筒|接岸坡道|檐下|泳池走道|池岸|观察廊板|池沿|楼面|观景廊|廊桥|池边|公共前室/,Sv=/水面|池水|水体/,wv=new D(0,-1,0),Dl=new qn,ua=new dn,Wm=new xt,lE=new D,ha=.24,Tv=1.64;function Av(s,e){let t=new Xt;return t.setAttribute("position",s.geometry.attributes.position.clone()),s.geometry.index?t.setIndex(s.geometry.index.clone()):t.setIndex([...Array(t.attributes.position.count).keys()]),t.applyMatrix4(e)}function Ev(s){if(!s.length)return null;let e=Xr(s);return s.forEach(t=>t.dispose()),new la(e)}function Ll(s,e,t){let n=!1;for(let i=0,r=t.length-1;i<t.length;r=i++){let[o,a]=t[i],[c,l]=t[r];a>e!=l>e&&s<(c-o)*(e-a)/(l-a)+o&&(n=!n)}return n}var Nl=class{constructor(e,t=[]){this.perimeter=t,this.floor=[],this.wall=[],this.water=[],this.map=e,this.blocks=0}add(e,t){if(t==="perimeter")return;let n=[],i=[],r=[],o=[],a=new Je,c=new Je,l=new xt;e.traverse(u=>{if(!u.isMesh||u.userData.walkCollision===!1||u.material?.name==="11 \u6CB3\u5CB8\u8349\u53F6"||t==="avenue"&&!/灰褐树皮|护干布|阳极氧化铝/.test(u.name))return;let h=u.name+" "+(u.parent?.name||""),f=t==="planting";if(f&&!/落叶乔木|常绿乔木|幼树|树撑/.test(h))return;if(u.isInstancedMesh||f){if(!f&&!/席位/.test(h))return;u.geometry.computeBoundingBox();let g=u.isInstancedMesh?u.count:1;for(let b=0;b<g;b++){u.isInstancedMesh?(u.getMatrixAt(b,c),a.multiplyMatrices(u.matrixWorld,c)):a.copy(u.matrixWorld),l.copy(u.geometry.boundingBox).applyMatrix4(a);let m=l.getCenter(new D),p=l.getSize(new D);f&&(p.set(.26,Math.min(p.y,2.3),.26),m.y=l.min.y+p.y/2);let v=new bi(p.x,p.y,p.z).translate(...m.toArray());v.deleteAttribute("normal"),v.deleteAttribute("uv"),i.push(v)}return}let d=Av(u,u.matrixWorld);if(Sv.test(h)||/水面|池水/.test(u.material.name)){o.push(d);return}Mv.test(h)&&!/围栏|扶手|立杆|绿窗框|灯|下墙|夹层实栏板|石板边柱/.test(h)&&r.push(d.clone()),i.push(d)});for(let[u,h]of[[i,this.wall],[r,this.floor],[o,this.water]]){let f=Ev(u);f&&(h.push(f),n.push([h,f]))}return()=>{for(let[u,h]of n)u.splice(u.indexOf(h),1),h.geometry.dispose()}}surface(e,t,n,i=.32){Dl.origin.set(e,n+i+.015,t),Dl.direction.copy(wv);let r=-1/0;for(let o of this.floor){let a=o.raycastFirst(Dl,Ot,0,i+1.2);a&&Math.abs(a.face.normal.y)>.6&&(r=Math.max(r,a.point.y))}if(!Number.isFinite(r)||n-r>.59)return null;for(let o of this.water){let a=o.raycastFirst(Dl,Ot,0,i+9);if(a&&a.point.y>=r-1.1)return null}return r}permitted(e,t){if(!Ll(e,t,this.map.boundary)&&!this.map.extra.some(n=>Ll(e,t,n)))return!1;for(let n of this.map.private)if(n.some(i=>Ll(e,t,i))&&!(this.map.publicInterior||[]).some(i=>Ll(e,t,i)))return!1;return!0}clear(e,t,n){for(let{a:i,b:r,edge:o}of this.perimeter){if(n>=(o===0?1.32:1.77))continue;let a=r[0]-i[0],c=r[1]-i[1],l=Math.min(1,Math.max(0,((e-i[0])*a+(-t-i[1])*c)/(a*a+c*c)));if(Math.hypot(e-i[0]-l*a,-t-i[1]-l*c)<ha+.14)return!1}if(this.furniture?.(e,t,n))return!1;ua.start.set(e,n+.32+ha,t),ua.end.set(e,n+1.72-ha,t),Wm.makeEmpty().expandByPoint(ua.start).expandByPoint(ua.end).expandByScalar(ha);for(let i of this.wall)if(i.shapecast({intersectsBounds:o=>o.intersectsBox(Wm),intersectsTriangle:o=>o.a.y<n+.315&&o.b.y<n+.315&&o.c.y<n+.315?!1:o.closestPointToSegment(ua)<ha-.001}))return!1;return!0}place(e){for(let n=0;n<=4;n+=.25)for(let i=0;i<(n?16:1);i++){let r=e.x+Math.cos(i*Math.PI/8)*n,o=e.z+Math.sin(i*Math.PI/8)*n,a=this.surface(r,o,e.y-Tv,.48);if(a!==null&&this.permitted(r,o)&&this.clear(r,o,a))return new D(r,a,o)}return null}advance(e,t,n){let i=Math.ceil(Math.hypot(t,n)/.11);for(let r=0;r<i;r++){let o=t/i,a=n/i,c=!1;for(let[l,u]of[[o,a],[o,0],[0,a]]){if(Math.abs(l)+Math.abs(u)<1e-7)continue;let h=e.x+l,f=e.z+u;if(!this.permitted(h,f))continue;let d=this.surface(h,f,e.y);if(!(d===null||!this.clear(h,f,d))){e.set(h,d,f),c=!0;break}}if(!c){this.blocks++;break}}}};var Vt=s=>document.getElementById(s);function Xm(s,e){let{api:t,sound:n}=s.climate;function i(c,l){for(let u of l)Vt(c).add(new Option(u,u))}i("season",kh),i("light",zh.filter(c=>!["\u6674\u5929","\u9634\u5929"].includes(c)));let r=c=>{let l=Math.round(c*60)%1440;return String(Math.floor(l/60)).padStart(2,"0")+"\u2009:\u2009"+String(l%60).padStart(2,"0")},o={\u6821\u540D\u5899\u4FA7\u5149:["\u590F\u5B63",15.7,"\u6674\u5929",.16,"\u6821\u540D\u5899"],\u5143\u57F9\u697C\u524D\u8349\u576A:["\u79CB\u5B63",13.4,"\u9634\u5929",.17,"\u5143\u57F9\u8349\u576A"],\u6E05\u6668\u6821\u56ED:["\u6625\u5B63",6.3,"\u6674\u5929",.18,"\u6821\u95E8"],\u96E8\u4E2D\u7684\u4E2D\u534E\u6821\u56ED:["\u590F\u5B63",14.2,"\u4E2D\u96E8",.29,"\u9910\u5385\u96E8\u7A97"],\u65E5\u843D\u6F2B\u6E38:["\u79CB\u5B63",17.45,"\u6674\u5929",.23,"\u6CB3\u5CB8"],\u84DD\u8C03\u65F6\u523B:["\u79CB\u5B63",18.4,"\u6674\u5929",.14,"\u6841\u67B6"],\u51AC\u65E5\u6821\u56ED:["\u51AC\u5B63",9.45,"\u98D8\u96EA",.27,"\u6559\u5B66\u8857"]};i("experience",Object.keys(o));function a(c){Vt("season").value=c.season,Vt("hour").value=c.hour,Vt("timeRead").textContent=r(c.hour),Vt("wind").value=c.wind,Vt("light").value=c.weather==="\u6674\u5929"?"\u65E5\u5149":c.weather,Vt("ambientOn").checked=c.audio,Vt("ambience").value=c.ambience,Vt("bgm").value=c.bgm}t.subscribe(a),a(t.getState()),Vt("season").onchange=c=>t.update({season:c.target.value}),Vt("light").onchange=c=>t.update({weather:c.target.value==="\u65E5\u5149"?"\u6674\u5929":c.target.value});for(let c of["hour","wind","ambience","bgm"])Vt(c).oninput=l=>{(c==="ambience"||c==="bgm")&&n.unlock(),t.update({[c]:+l.target.value,...c==="ambience"?{audio:!0}:{}})};Vt("ambientOn").onchange=c=>{n.unlock(),t.update({audio:c.target.checked})};for(let c of document.querySelectorAll("[data-hour]"))c.onclick=()=>t.update({hour:+c.dataset.hour});Vt("resetClimate").onclick=()=>{t.reset(),s.quality("mid"),Vt("quality").value="auto",Vt("quality").dispatchEvent(new Event("change")),Vt("experience").selectedIndex=0},Vt("experience").onchange=()=>{let c=o[Vt("experience").value];if(!c)return;let[l,u,h,f,d]=c;n.unlock(),t.update({season:l,hour:u,weather:h,wind:f}),e(d),Vt("experience").selectedIndex=0},Vt("filmEnvironment").onclick=()=>{Vt("prefs").hidden=!Vt("prefs").hidden}}var Fl=class{constructor(e){this.data=e,this.graph=new Map;let t=n=>n.map(i=>i.toFixed(2)).join(",");this.key=t;for(let n of e.walks)for(let i=1;i<n.points.length;i++){let r=n.points[i-1],o=n.points[i],a=Math.hypot(...r.map((c,l)=>c-o[l]));for(let[c,l]of[[r,o],[o,r]]){let u=t(c);this.graph.has(u)||this.graph.set(u,{p:c,edges:new Map}),this.graph.get(u).edges.set(t(l),a)}}}path(e,t){let n=this.data.stops[e],i=this.data.stops[t];if(!n||!i||e===t)return null;let r=this.key(n),o=this.key(i),a=new Set([r]),c=new Map([[r,0]]),l=new Map;for(;a.size;){let u=[...a].reduce((h,f)=>c.get(h)<c.get(f)?h:f);if(a.delete(u),u===o){let h=[];for(let f=u;f;f=l.get(f))h.unshift(this.graph.get(f).p);return this.track(h)}for(let[h,f]of this.graph.get(u).edges){let d=c.get(u)+f;d<(c.get(h)??1/0)&&(c.set(h,d),l.set(h,u),a.add(h))}}return null}track(e){let t=e.map(o=>new D(...o)),n=[0];for(let o=1;o<t.length;o++)n.push(n[o-1]+t[o].distanceTo(t[o-1]));let i=n.at(-1);function r(o){let a=Pt.clamp(o,0,i),c=1;for(;c<n.length-1&&n[c]<a;)c++;return t[c-1].clone().lerp(t[c],(a-n[c-1])/(n[c]-n[c-1]||1))}return{pts:t,size:i,sample:r}}};var Cv="http://www.w3.org/2000/svg",Ei=(s,e,t)=>{let n=document.createElementNS(Cv,s);for(let[i,r]of Object.entries(e))n.setAttribute(i,r);return t.append(n),n};function qm(s,e,t,n){let i=(u,h,f)=>Ei(u,{points:h.map(d=>d.join(",")).join(" "),...f},s);i("polygon",e.water,{fill:"#b2c6bd"}),i("polygon",e.boundary,{fill:"#d9e2cb",stroke:"#aeb9a6","stroke-width":1});for(let u of e.roads)i("polyline",u,{fill:"none",stroke:"#faf7ed","stroke-width":4});for(let u of e.buildings){let h=t.find(g=>g.id===u.id),f=Ei("g",{"data-id":u.id,tabindex:0,role:"button","aria-label":h.name},s);for(let g of u.outlines)Ei("polygon",{points:g.join(" "),fill:"#98a393",stroke:"#72826d","stroke-width":1},f);let d=Ei("text",{x:h.x,y:-h.y+4,"text-anchor":"middle"},f);d.textContent=h.id==="ZHC-P15"?"\u516C\u5BD3":h.name,f.onclick=()=>n(u.id),f.onkeydown=g=>{g.key==="Enter"&&n(u.id)}}let r=t.find(u=>u.id==="RIVER"),o=Ei("g",{tabindex:0,role:"button","aria-label":r.name+"\u8D5B\u8247\u7801\u5934",cursor:"pointer"},s);Ei("circle",{cx:r.x,cy:-r.y,r:6,fill:"#316d72",stroke:"#fff"},o),Ei("text",{x:r.x-8,y:-r.y,"text-anchor":"end"},o).textContent=r.name,o.onclick=()=>n("RIVER"),o.onkeydown=u=>{["Enter"," "].includes(u.key)&&(u.preventDefault(),o.onclick())};let a=i("polyline",[],{fill:"none",stroke:"#ad5734","stroke-width":4,"stroke-linecap":"round","stroke-linejoin":"round","pointer-events":"none"}),c=Ei("g",{"pointer-events":"none"},s);Ei("path",{d:"M0 -14 L8 7 L0 4 L-8 7 Z",fill:"#193c2f",stroke:"#fffaf1","stroke-width":2},c);let l=Ei("text",{x:205,y:-111,"text-anchor":"middle"},s);return l.textContent="\u2191 N",{mark:u=>{for(let h of s.querySelectorAll("[data-id]"))for(let f of h.querySelectorAll("polygon"))f.setAttribute("fill",h.dataset.id===u?"#52765d":"#98a393"),f.setAttribute("stroke-width",h.dataset.id===u?"3":"1")},route:u=>a.setAttribute("points",u?u.pts.map(h=>h.x+","+h.z).join(" "):""),update:(u,h)=>{let f=Math.min(-250,u.x-14),d=Math.min(-146,u.z-14),g=Math.max(230,u.x+14)-f,b=Math.max(219,u.z+14)-d;s.setAttribute("viewBox",[f,d,g,b].join(" ")),c.setAttribute("transform","translate("+u.x+" "+u.z+") rotate("+Math.atan2(h.x,-h.z)*180/Math.PI+")")}}}var ie=s=>document.getElementById(s),Fn=s=>new D(...s),ro=Pt.clamp,Gt=s=>{ie("feedback").textContent=s},At=(s,e,t)=>{let n=document.createElement("button");return n.textContent=e,n.onclick=t,s.append(n),n},$t=(s,e,t,n)=>{let i=document.createElement(s);return i.textContent=e,n&&(i.className=n),t.append(i),i};async function Rv(){let s=Wp(),e=new Ai().loadAsync(document.querySelector("link[as=fetch]").href),t=yp(s,e),n=new Set(["site","entrance","field","forecourt","perimeter","turf","river-ends","juewen-shell","ZHI-01"].map(E=>E+".glb")),i=new Set;ie("loadBar").max=n.size,Xo.onProgress=E=>{let j=decodeURIComponent(E.split("/").pop());n.has(j)&&(i.add(j),ie("loadBar").value=i.size,ie("loadLabel").textContent="\u57FA\u7840\u6A21\u578B\u3000"+i.size+" / "+n.size)};let[r,o,a,c,l,u,h,f,d,g,b,m,p,v]=await Promise.all(["\u6821\u56ED\u8DEF\u7F51.json","buildings.json","\u8FD0\u955C.json","\u516C\u5171\u7A7A\u95F4\u673A\u4F4D.json","interior.json","\u5267\u573A\u516C\u5171\u52A8\u7EBF.json","\u7A97\u540E\u673A\u4F4D.json","story.json","invitation.json","visit-registration.json","guide-profile.json","voice.json","knowledge.json","building-voice.json"].map(Jo));ie("loadLabel").textContent="\u6B63\u5728\u6784\u5EFA\u5EFA\u7B51\u7A7A\u95F4";let x=E=>E.replaceAll("{name}",b.name).replaceAll("{code}",b.code);for(let E of f.chapters)E.lines=E.lines.map(x);d.signature=x(d.signature);for(let E of o)E.routeStop&&(r.stops[E.name]=E.routeStop);let _=new Nl(r,await Jo("perimeter.json")),M=new Fl(r),S=await Xp(s,e,(E,j)=>_.add(E,j),new Set(o.map(E=>E.id)));_.furniture=S.rooms7.blocked;let{camera:y,scene:I,rig:T,districts:w}=S,P=s.domElement,N=Mp(S),L=vp(S),U=E=>{N(E),L(E)},k=new Vr(y,P);k.enableDamping=!0,k.dampingFactor=.12,k.minDistance=.65,k.maxDistance=720,k.maxPolarAngle=Math.PI*.79,k.panSpeed=.8,k.zoomSpeed=.8;let V=qm(ie("map"),r,o,E=>ae(E)),F={mode:"orbit",selected:null,feet:null,flight:null,track:null,d:0,paused:!1,revision:0,section:"\u5B8C\u6574\u5916\u89C2",heading:0,pitch:0,room:null,chapter:0,filmTime:0},O=null,G=null,ee=new Set,oe={...c,...l},re=sl,Ae=T.facades["ZHC-003"],ke=new D,be=new Xi,Z=!1,se=0,pe=null,Ee=null,Ce=null,Fe=null,st=0,z=0,tt=["arrival","ZHC-001","ZHC-002","ZHC-003","ZHC-009","ZHC-008","residences"],We=tt.map(E=>je(E)?.name||{arrival:"\u6821\u95E8",residences:"\u5BBF\u820D\u533A"}[E]),_e=["\u6821\u56ED\u4F4E\u7A7A","\u6559\u5B66\u8857","\u5143\u57F9\u697C\u957F\u7FFC","\u8D77\u5B5F\u697C\u7EFF\u8272\u6841\u67B6","\u6731\u96C0\u6CB3\u4E0E\u6865","\u5267\u573A\u524D\u573A","\u89C2\u4F17\u5385","\u6CB3\u5CB8\u56DE\u671B"],Re=[["ZHC-003","\u7EFF\u8272\u6841\u67B6\u7AEF\u811A","\u4E09\u89D2\u5F62\u8179\u6746\u628A\u4E0A\u3001\u4E0B\u5F26\u8FDE\u63A5\u6210\u8DE8\u8D8A\u6311\u7A7A\u7684\u7EFF\u8272\u6784\u67B6\u3002\u5728\u7AEF\u811A\u673A\u4F4D\uFF0C\u53EF\u4EE5\u5BF9\u8BFB\u94A2\u6746\u4E0E\u73BB\u7483\u5206\u683C\u7684\u5C3A\u5EA6\u3002","\u7EFF\u8272\u6841\u67B6\u7AEF\u811A"],["ZHC-001","\u7FFC\u95F4\u5165\u53E3","\u4ECE\u8349\u576A\u65B9\u5411\u770B\uFF0C\u5B9E\u5899\u3001\u67F1\u5217\u548C\u540E\u9000\u7684\u5165\u53E3\u5F62\u6210\u4E86\u4E09\u5C42\u6DF1\u5EA6\u3002\u6CBF\u95E8\u524D\u94FA\u5730\u6A2A\u79FB\uFF0C\u80FD\u8BFB\u51FA\u4E24\u7FFC\u7684\u5173\u7CFB\u3002","\u5143\u57F9\u697C\u7FFC\u95F4\u5165\u53E3"],["ZHC-002","\u8FDE\u6865\u4E0B\u7684\u6D3B\u52A8\u5385","\u5916\u68AF\u4E0E\u8FDE\u6865\u628A\u89C6\u7EBF\u5F15\u5411\u4E0A\u5C42\u3002\u8FDB\u5165\u9996\u5C42\uFF0C\u4ECE\u65B9\u51F3\u65C1\u53EF\u4EE5\u770B\u89C1\u5BF9\u4FA7\u5EAD\u9662\u3002","\u601D\u5371\u697C\u6D3B\u52A8\u5385"],["ZHC-004","\u8DD1\u9053\u65C1\u7684\u957F\u6A90","\u503E\u659C\u7684\u652F\u67F1\u4E0E\u6C34\u5E73\u6A90\u7EBF\u5728\u5F2F\u9053\u65C1\u76F8\u9047\u3002\u4FDD\u6301\u8FD9\u5904\u659C\u5411\u89C6\u89D2\uFF0C\u53EF\u4EE5\u770B\u6E05\u91CD\u590D\u652F\u70B9\u548C\u8DE8\u8DDD\u3002",null],["ZHC-008","\u4ECE\u5EA7\u533A\u770B\u53F0\u53E3","\u5256\u9762\u56FE\u4E2D\u7684\u9636\u68AF\u6392\u53F0\u5EFA\u7ACB\u4E86\u4E0D\u540C\u9AD8\u5EA6\u7684\u89C2\u770B\u4F4D\u7F6E\u3002\u4ECE\u540E\u6392\u5411\u53F0\u53E3\u770B\uFF0C\u5F27\u5F62\u9876\u9762\u6536\u675F\u4E86\u89C6\u7EBF\u3002","\u89C2\u4F17\u5385"]];function je(E){return o.find(j=>j.id===E)}function Te(E,j,J=43){y.position.copy(E),k.target.copy(j),y.lookAt(j),Math.abs(y.fov-J)>.001&&(y.fov=J,y.updateProjectionMatrix())}function Oe(){let E=Ce;s.render(I,y);let j=document.createElement("canvas");j.width=P.width,j.height=P.height;let J=j.getContext("2d");J.drawImage(P,0,0),E&&(J.globalAlpha=Number(getComputedStyle(E).opacity),J.drawImage(E,0,0,j.width,j.height),E.remove()),Object.assign(j.style,{position:"fixed",inset:"0",width:"100%",height:"100%",pointerEvents:"none",transition:"opacity .38s ease"}),document.querySelector("main").append(j),Ce=j,j.getBoundingClientRect(),j.style.opacity=0,setTimeout(()=>{j.remove(),Ce===j&&(Ce=null)},450)}function ut(E,{interior:j=!1,done:J=null,instant:ge=!1}={}){let[Se,Ve]=E.map(Fn);if(ge||j||document.body.dataset.journey==="story"){ge||Oe(),Te(Se,Ve),F.flight=null,J?.();return}let Xe=y.position.clone(),Qe=Xe.distanceTo(Se),rt=y.getWorldDirection(new D),Ie=Xe.clone().addScaledVector(rt,ro(k.target.distanceTo(Xe),3,180)),dt=Qe>38?Math.min(84,Qe*.45):0,Ke=new yn(Xe.clone(),.28),Et=Math.max(2,Math.ceil((Qe+2*dt)/.28));for(let On=0;On<=Et;On++){let cn=On/Et;if(Ke.center.lerpVectors(Xe,Se,cn),Ke.center.y+=4*cn*(1-cn)*dt,_.wall.some(_s=>_s.intersectsSphere(Ke))||_.furniture?.(Ke.center.x,Ke.center.z,Ke.center.y-1.64)){Oe(),Te(Se,Ve),F.flight=null,J?.();return}}F.flight={old:Xe,fromAt:Ie,p:Se,q:Ve,elapsed:0,duration:ro(.55+Qe*.004,.65,2.1),lift:dt,done:J}}function fe(E,j){delete ie("card").dataset.catalogue,ie("card").hidden=!1,document.body.classList.add("panel"),ie("kicker").textContent=E,ie("name").textContent=j,ie("copy").replaceChildren(),ie("actions").replaceChildren(),ie("intro").hidden=!0}function C(){ie("card").hidden=!0,document.body.classList.remove("panel")}function A(E){ie("directory").hidden=!E,ie("catalog").setAttribute("aria-expanded",String(E)),document.body.classList.toggle("directory-open",E)}function H(){for(let E of document.querySelectorAll("[data-mode]"))E.setAttribute("aria-pressed",String(E.dataset.mode===F.mode));document.body.classList.toggle("cinema",F.mode==="film"),ie("pad").hidden=F.mode!=="walk"||!matchMedia("(pointer:coarse)").matches}function K(E){Gr(),(F.sensor||G?.voice.currentId?.startsWith("place-"))&&G?.voice.stop(),F.sensor=!1,F.eye=1.64,delete document.body.dataset.sensor,ie("aiWalk").setAttribute("aria-pressed","false"),ie("identified").hidden=!0,O?.leave(),++F.revision,ee.clear(),pe=null,F.flight=null,F.feet=null,F.paused=!1,F.track=null,F.d=0,F.room=null,F.freshTarget=null,k.enableDamping=!1,k.enabled&&k.update(),k.enableDamping=!0,k.enabled=E==="orbit"||E==="art"||E==="section"||E==="route",E!=="section"&&ue(),F.mode=E,H(),ie("transport").hidden=!0,V.route(null),de(null),A(!1),ie("prefs").hidden=!0,ie("instructions").hidden=!0,ie("intro").hidden=!0}function ue(){for(let{material:E}of S.sections)E.clippingPlanes[0]=S.restPlane;Fe&&(s.shadowMap.needsUpdate=!0),Fe=null,F.section="\u5B8C\u6574\u5916\u89C2"}function ne(){ie("atlas").classList.remove("expanded"),V.mark(null),K("orbit"),C(),F.selected=null,ut(re),Gt("\u6821\u56ED\u5168\u666F \xB7 \u62D6\u52A8\u73AF\u7ED5 / \u6EDA\u8F6E\u7F29\u653E")}function xe(E){return T.facades[E.id]||[[E.x+47,27,-E.y+40],[E.x,5,-E.y]]}function me(E){fe(E.use,E.name),$t("h3",E.feature,ie("copy")),$t("p",E.description,ie("copy")),$t("p","\u53C2\u89C2\u8303\u56F4\u3000"+E.access,ie("copy")),E.credit&&$t("p",E.credit,ie("copy"));let j=$t("p","\u4F9D\u636E\u3000"+E.evidence,ie("copy"),"source");if(E.source){let J=$t("a"," \xB7 \u8BBE\u8BA1\u65B9\u9879\u76EE\u9875",j);J.href=E.source,J.target="_blank",J.rel="noopener"}E.narration&&At(ie("actions"),"\u542C\u5C0F\u77E5\u4ECB\u7ECD",()=>{G.voice.start(E.narration),Gt(E.narration.lines.join(" "))}),At(ie("actions"),"\u5730\u9762\u53C2\u89C2",()=>ye()),At(ie("actions"),"\u5B9A\u4F4D\u5EFA\u7B51",()=>ae(E.id));for(let J of E.rooms)At(ie("actions"),J,()=>ze(J));["ZHC-001","ZHC-002","ZHC-003","ZHC-005","ZHC-004"].includes(E.id)&&At(ie("actions"),"\u7A97\u540E\u7A7A\u95F4\u89C2\u5BDF",async()=>{K("art");let J=F.revision;E.id!=="ZHC-004"&&await Promise.all([S.ensureRoom(E.id),S.rooms7.ensure(E.id)]),J===F.revision&&(fe(E.name,"\u7A97\u540E\u7A7A\u95F4"),$t("p",E.id==="ZHC-003"?"\u6D45\u8272\u684C\u9762\u3001\u7EFF\u8272\u684C\u811A\u548C\u9EC4\u6905\u4F9D\u636E\u6821\u65B9\u9910\u5385\u7167\u7247\u3002\u684C\u5217\u4F4D\u7F6E\u4E0E\u53D6\u666F\u70B9\u4E3A\u5C55\u793A\u63A8\u65AD\u3002":"\u6B64\u673A\u4F4D\u7528\u4E8E\u89C2\u5BDF\u5185\u90E8\u8FDB\u6DF1\u3002\u623F\u95F4\u5206\u9694\u4E0E\u5BB6\u5177\u4F4D\u7F6E\u6309\u529F\u80FD\u63A8\u65AD\u3002",ie("copy")),At(ie("actions"),"\u8FD4\u56DE\u7ACB\u9762",()=>ae(E.id)),ut(h[E.id],{interior:!0}),Gt(E.name+" \xB7 \u7A97\u540E\u7A7A\u95F4\u89C2\u5BDF"))}),E.id==="ZHC-004"&&At(ie("actions"),"\u4E09\u5C42\u5EFA\u7B51\u5256\u9762",()=>O.open("\u7EB5\u5256\u9762")),E.id==="ZHC-008"&&(At(ie("actions"),"\u4EA4\u4E92\u5256\u9762",()=>ve("\u7EB5\u5411\u5256\u9762")),At(ie("actions"),"\u4ECE\u5E7F\u573A\u6B65\u5165\u89C2\u4F17\u5385",le))}function ae(E){if(je(E)&&E!=="ZHC-P15"&&Y.mark(E),ie("atlas").classList.remove("expanded"),V.mark(E),E==="RIVER")return O.open("\u8D5B\u8247\u7801\u5934");let j=je(E);j&&(K("orbit"),F.selected=j,me(j),ut(xe(j)),Gt(j.name))}function De(E=""){let j=ie("list");j.replaceChildren();for(let J of o.filter(ge=>[ge.name,ge.id,...ge.aliases].some(Se=>Se.toLowerCase().includes(E.trim().toLowerCase())))){let ge=At(j,J.name,()=>ae(J.id));$t("small",J.id==="ZHC-P15"?"\u5F85\u6838":J.use,ge)}j.children.length||$t("p","\u6CA1\u6709\u5339\u914D\u7684\u697C\u5B87",j)}De(),ie("search").oninput=E=>De(E.target.value),ie("search").onkeydown=E=>{E.key==="Enter"&&ie("list").querySelector("button")?.click()},ie("catalog").onclick=()=>{let E=ie("directory").hidden;A(E),E&&ie("search").focus()};function ce(){let E=F.selected;if(E&&r.stops[E.name])return[r.stops[E.name],[E.x,2.1,-E.y]];if(E){let j=xe(E);return[[j[0][0],1.79,j[0][2]],j[1]]}return[r.stops.\u6821\u95E8,r.stops.\u5C71\u5CF0\u5267\u573A]}async function ye(E=null,j="\u6821\u56ED\u6B65\u884C",J=!1){let ge=E||(F.room?oe[F.room]:ce());K("walk"),C();let Se=F.revision;if(Math.hypot(ge[0][0]-4,ge[0][2]-150)<79&&await S.loadTheatre(),Se!==F.revision)return;try{await S.ensureWalk(Fn(ge[0]))}catch{Gt("\u6B65\u884C\u533A\u57DF\u5C1A\u672A\u8F7D\u5165\uFF0C\u8BF7\u518D\u6B21\u8FDB\u5165");return}if(Se!==F.revision)return;let Ve=_.place(Fn(ge[0]));if(!Ve){K("orbit"),Gt("\u6B64\u673A\u4F4D\u6CA1\u6709\u53EF\u7AD9\u7ACB\u7684\u652F\u627F\u9762"),F.selected&&me(F.selected);return}F.feet=Ve,F.sensor=J,F.eye=J?b.height:1.64,document.body.dataset.sensor=String(J),ie("aiWalk").setAttribute("aria-pressed",String(J)),ie("height").textContent="\u4EBA\u773C\u9AD8\u5EA6";let Xe=Ve.clone();Xe.y+=F.eye;let Qe=Fn(ge[1]).sub(Fn(ge[0])).normalize();F.heading=Math.atan2(Qe.x,-Qe.z),F.pitch=Math.asin(ro(Qe.y,-.9,.9)),Oe(),Te(Xe,Xe.clone().add(Qe),54),Gt(j+" \xB7 WASD \u79FB\u52A8 / \u62D6\u52A8\u8F6C\u5934 / Esc \u9000\u51FA")}async function ze(E){if(O.levels.includes(E)||["\u8D5B\u8247\u7801\u5934","\u6C34\u4E0A\u5DE1\u6E38"].includes(E))return O.open(E);let j=++F.revision,J=o.find(Qe=>Qe.rooms.includes(E));if(!J||!oe[E])return;let ge={"ZHC-001":["yuanpei","\u6BCF\u4E00\u4E2A\u65B0\u7684\u60F3\u6CD5\uFF0C\u90FD\u4ECE\u8FD9\u91CC\u5F00\u59CB\u3002"],"ZHC-005":["yanpei","\u8BA9\u77E5\u8BC6\u5728\u5B9E\u8DF5\u4E2D\u751F\u957F\u3002"]},[Se,Ve]=ge[J.id]||(l[E]?["theatre","\u5C5E\u4E8E\u60F3\u8C61\u529B\u7684\u821E\u53F0\uFF0C\u5373\u5C06\u5F00\u542F\u3002"]:["floors","\u6B63\u5728\u51C6\u5907\u5BA4\u5185\u7A7A\u95F4\u3002"]),Xe=Wr(Se,E,Ve);try{l[E]&&await S.loadTheatre();let Qe=[S.ensureRoom(J.id),S.rooms7.ensure(J.id)],rt=0;ge[J.id]&&Xe.progress(0,Qe.length),await Promise.all(Qe.map(async Ie=>{await Ie,ge[J.id]&&Xe.progress(++rt,Qe.length)}))}catch{j===F.revision&&(fe("\u8D44\u6E90\u8F7D\u5165\u4E2D\u65AD",E),At(ie("actions"),"\u91CD\u65B0\u8F7D\u5165",()=>ze(E)),At(ie("actions"),"\u8FD4\u56DE\u4E0A\u4E00\u753B\u9762",C),At(ie("actions"),"\u8F7B\u91CF\u5BFC\u89C8",()=>location.assign("lite.html")));return}finally{Xe()}j===F.revision&&(K("orbit"),F.room=E,F.selected=J,fe(J.name,E),$t("p",J.access,ie("copy")),$t("p",J.evidence,ie("copy"),"source"),["\u8BA1\u7B97\u673A\u623F","\u5DE5\u4E1A\u4E92\u8054\u7F51\u5B9E\u8BAD\u5BA4"].includes(E)||At(ie("actions"),"\u5728\u6B64\u6B65\u884C",()=>ye(oe[E],E)),At(ie("actions"),"\u8FD4\u56DE\u5916\u89C2",()=>ae(J.id)),J.id==="ZHC-008"&&At(ie("actions"),"\u67E5\u770B\u5256\u9762",()=>ve("\u7EB5\u5411\u5256\u9762")),ut(oe[E],{interior:!0}),Gt(J.name+" \xB7 "+E))}async function X(E){K("art");let j=Re[(E+Re.length)%Re.length],J=je(j[0]);F.artIndex=Re.indexOf(j),F.selected=J;let ge=F.revision;l[j[3]]&&await S.loadTheatre(),ge===F.revision&&(fe("\u5EFA\u7B51\u827A\u672F\u3000/\u3000"+J.name,j[1]),$t("p",j[2],ie("copy")),$t("p","\u7A7A\u95F4\u89C2\u5BDF\u4E0E\u89E3\u8BFB \xB7 "+J.evidence,ie("copy"),"source"),At(ie("actions"),"\u4E0B\u4E00\u7AE0\u8282",()=>X(F.artIndex+1)),At(ie("actions"),"\u4E0A\u4E00\u7AE0\u8282",()=>X(F.artIndex-1)),At(ie("actions"),"\u697C\u5B87\u6863\u6848",()=>ae(J.id)),ut(oe[j[3]]||xe(J),{interior:["\u89C2\u4F17\u5385","\u601D\u5371\u697C\u6D3B\u52A8\u5385"].includes(j[3])}),Gt("\u5EFA\u7B51\u827A\u672F \xB7 "+(F.artIndex+1)+" / "+Re.length))}let te={\u5B8C\u6574\u5916\u89C2:[[66,17,214],[4,6,153]],\u79FB\u9664\u5C4B\u9876:[[45,77,209],[2,4,155]],\u9996\u5C42\u5E73\u5207:[[44,68,208],[2,3,156]],\u5939\u5C42\u5E73\u5207:[[44,68,208],[2,3,156]],\u7EB5\u5411\u5256\u9762:[[66,34,109],[0,4,155]]};async function ve(E){let j=F.mode==="section",J=j?F.section:null;j||K("section");let ge=++F.revision;if(await S.loadTheatre(),ge!==F.revision)return;F.selected=je("ZHC-008"),F.section=E;let Se=E==="\u7EB5\u5411\u5256\u9762",Ve=Se?new D(-.669,0,.743):new D(0,-1,0),Xe=Se?-Ve.dot(new D(2,0,155)):E==="\u9996\u5C42\u5E73\u5207"?3.4:E==="\u5939\u5C42\u5E73\u5207"?6.2:E==="\u79FB\u9664\u5C4B\u9876"?-2:70,Qe=Fe&&!Se&&Fe.normal.dot(Ve)>.99?Fe.plane.constant:Se?Xe+75:70;J&&J!==E&&Oe(),ue(),F.section=E;let rt=new Ft(Ve,Qe);if(E!=="\u5B8C\u6574\u5916\u89C2"){for(let Ie of S.sections)(E!=="\u79FB\u9664\u5C4B\u9876"||Ie.part==="roof")&&(Ie.material.clippingPlanes[0]=rt);Fe={plane:rt,normal:Ve,start:Qe,end:Xe,elapsed:0}}s.shadowMap.needsUpdate=!0,fe("\u5C71\u5CF0\u5267\u573A\u3000/\u3000\u7A7A\u95F4\u5256\u8BFB",E),$t("p","\u4ECE\u5C4B\u76D6\u3001\u5939\u5C42\u5230\u5EA7\u533A\uFF0C\u6CBF\u771F\u5B9E\u6A21\u578B\u9010\u5C42\u89C2\u5BDF\u3002\u56FE\u7EB8\u590D\u539F\u8303\u56F4\u5305\u62EC\u524D\u5385\u3001\u89C2\u4F17\u5385\u4E0E\u821E\u53F0\u3002",ie("copy"));for(let Ie of Object.keys(te))At(ie("actions"),Ie,()=>ve(Ie)).classList.toggle("active",Ie===E);for(let Ie of Object.keys(l))At(ie("actions"),Ie,()=>ze(Ie));ut(te[E]),Gt("\u5C71\u5CF0\u5267\u573A \xB7 "+E)}let B;function de(E){if(B&&(I.remove(B),B.geometry.dispose(),B.material.dispose(),B=null),!E)return;let j=[],J=[];for(let Se=0;Se<E.pts.length;Se++){let Ve=E.pts[Se],Xe=E.pts[Math.max(0,Se-1)],Qe=E.pts[Math.min(E.pts.length-1,Se+1)],rt=new D(Qe.z-Xe.z,0,Xe.x-Qe.x).normalize().multiplyScalar(.31);if(j.push(Ve.x+rt.x,Ve.y-1.5,Ve.z+rt.z,Ve.x-rt.x,Ve.y-1.5,Ve.z-rt.z),Se){let Ie=Se*2;J.push(Ie-2,Ie-1,Ie,Ie,Ie-1,Ie+1)}}let ge=new Xt;ge.setAttribute("position",new wn(j,3)),ge.setIndex(J),B=new Nt(ge,new fn({color:11426109,side:Ot})),I.add(B)}function he(E,j=!0){ie("transport").hidden=!1,ie("chapter").textContent=E,ie("pause").textContent=F.paused?"\u7EE7\u7EED":"\u6682\u505C",ie("pause").hidden=!1,ie("next").hidden=!j}function Pe(){K("route"),fe("\u6821\u56ED\u6B65\u884C","\u8DEF\u7EBF\u5BFC\u822A");function E(Xe,Qe,rt){let Ie=$t("label",Xe,ie("copy")),dt=document.createElement("select");dt.id=Qe,Ie.append(dt);for(let Ke of Object.keys(r.stops))dt.append(new Option(Ke,Ke));return dt.value=rt,dt.onchange=Se,dt}let j=E("\u51FA\u53D1\u5730\u70B9","from","\u6821\u95E8"),J=E("\u76EE\u7684\u5730","to","\u5143\u57F9\u697C"),ge=$t("p","",ie("copy"));function Se(){let Xe=M.path(j.value,J.value);if(F.preview=Xe,V.route(Xe),de(Xe),ge.textContent=Xe?"\u53C2\u8003\u8DDD\u79BB "+Math.round(Xe.size)+" \u7C73 \xB7 \u4F9D\u636E\u6A21\u578B\u9053\u8DEF\u4E0E\u516C\u5171\u94FA\u5730\u3002":"\u8BF7\u9009\u62E9\u4E24\u4E2A\u53EF\u8FDE\u901A\u7684\u4E0D\u540C\u5730\u70B9\u3002",Ve.disabled=!Xe,Xe){let Qe=new xt().setFromPoints(Xe.pts),rt=Qe.getCenter(new D),Ie=Math.max(34,Qe.getSize(new D).length()*.89);ut([rt.clone().add(new D(Ie*.55,Ie,Ie*.8)).toArray(),rt.toArray()])}}let Ve=At(ie("actions"),"\u8DDF\u968F\u8DEF\u7EBF",()=>Me(F.preview,j.value+" \u2192 "+J.value));At(ie("actions"),"\u5E73\u9762\u8DEF\u7EBF\u56FE",()=>{ie("atlas").hidden=!1,ie("map").style.display="block",ie("atlas").classList.toggle("expanded")}),At(ie("actions"),"\u7ED3\u675F",ne),Se(),Gt("\u9009\u62E9\u51FA\u53D1\u5730\u70B9\u548C\u76EE\u7684\u5730")}function Me(E,j){E&&(ie("atlas").classList.remove("expanded"),F.flight=null,F.track=E,F.d=0,F.paused=!1,k.enabled=!1,V.route(E),de(null),C(),Oe(),Be(),he(j,!1),Gt("\u6CBF\u6821\u56ED\u516C\u5171\u9053\u8DEF\u524D\u8FDB"))}async function le(){K("route");let E=F.revision;await S.loadTheatre(),E===F.revision&&Me(M.track(u),"\u524D\u573A \u2192 \u524D\u5385\u697C\u68AF \u2192 \u89C2\u4F17\u5385")}function Be(){let E=F.track,j=E.sample(F.d),J=E.sample(F.d-1.35),ge=E.sample(F.d+2.7),Se=ge.sub(J).normalize();Te(j,j.clone().addScaledVector(Se,5),52)}function et(E){K("fresh"),F.chapter=E;let j=We[E],J=je(tt[E])||(tt[E]==="residences"?je("ZHC-007"):null);if(F.selected=J,fe("\u65B0\u751F\u5BFC\u89C8\u3000"+(E+1)+" / "+We.length,j),$t("p",J?J.description:"\u4ECE\u4E3B\u8981\u5165\u53E3\u51FA\u53D1\uFF0C\u6CBF\u516C\u5171\u9053\u8DEF\u8BA4\u8BC6\u6559\u5B66\u3001\u751F\u6D3B\u4E0E\u4F53\u80B2\u7A7A\u95F4\u3002",ie("copy")),E===0){let ge=$t("p","\u5B66\u6821\u5C06\u5F00\u653E\u8857\u9053\u4E0E\u9662\u843D\u4F5C\u4E3A\u4E24\u4E2A\u5C42\u6B21\u7684\u6821\u56ED\u516C\u5171\u7A7A\u95F4\u3002",ie("copy"),"source"),Se=$t("a"," \u6821\u56ED\u751F\u6D3B",ge);Se.href="https://www.shzhc.edu.cn/life",Se.target="_blank",Se.rel="noopener"}At(ie("actions"),E===We.length-1?"\u7ED3\u675F\u5BFC\u89C8":"\u524D\u5F80"+We[E+1],()=>{if(E===We.length-1){ne();return}let ge=M.path(j,We[E+1]);if(!ge){Gt("\u4E24\u7AD9\u4E4B\u95F4\u6682\u672A\u8FDE\u901A");return}F.freshTarget=E+1,Me(ge,j+" \u2192 "+We[E+1]),ie("next").hidden=!1,ie("next").textContent="\u5230\u7AD9\u67E5\u770B"}),At(ie("actions"),"\u5728\u6B64\u6B65\u884C",()=>ye([r.stops[j],J?[J.x,2.1,-J.y]:r.stops.\u5C71\u5CF0\u5267\u573A],j)),At(ie("actions"),"\u7ED3\u675F\u5BFC\u89C8",ne),ut(J?xe(J):oe.\u6821\u95E8),Gt("\u5DF2\u5230\u53C2\u89C2\u70B9 \xB7 "+j)}async function bt(E=0){F.mode!=="film"&&K("film"),F.filmTime=-1;let j=++F.revision;await S.loadTheatre(),j===F.revision&&(C(),F.chapter=E,F.filmTime=0,F.paused=!1,Oe(),ft(),ie("next").textContent="\u4E0B\u4E00\u7AE0",he(_e[E]))}function ft(){let E=F.chapter*108,j=ro(F.filmTime*24,0,107),J=Math.floor(j),ge=Math.min(J+1,107),Se=a[E+J],Ve=a[E+ge];Te(Fn(Se[0]).lerp(Fn(Ve[0]),j-J),Fn(Se[1]).lerp(Fn(Ve[1]),j-J),Se[2])}function Kt(){let E=y.position.clone(),j=E.clone().addScaledVector(y.getWorldDirection(ke),10);K("orbit"),C(),Te(E,j),Gt("\u81EA\u7531\u63A2\u7D22"),F.selected&&me(F.selected)}ie("pause").onclick=()=>{F.paused=!F.paused,ie("pause").textContent=F.paused?"\u7EE7\u7EED":"\u6682\u505C"},ie("next").onclick=()=>{F.mode==="film"?F.chapter===7?ne():bt(F.chapter+1):F.freshTarget!=null&&et(F.freshTarget)},ie("exitMode").onclick=Kt;let vt={orbit:ne,walk:()=>ye(),art:()=>X(0),route:Pe,fresh:()=>et(0),film:()=>bt(0)};for(let E of document.querySelectorAll("[data-mode]"))E.onclick=vt[E.dataset.mode];ie("closeCard").onclick=()=>{if(F.mode==="feature"){ne();return}["fresh","section","art","route"].includes(F.mode)&&Kt(),C()},ie("featured").onclick=()=>X(0),ie("mapHome").onclick=ne,ie("mapExpand").onclick=()=>{ie("map").style.display="block",ie("atlas").classList.toggle("expanded")},ie("mapFold").onclick=()=>{let E=ie("map").style.display==="none";ie("map").style.display=E?"block":"none",ie("mapFold").textContent=E?"\u2212":"+"},ie("mapToggle").onclick=()=>{ie("atlas").hidden=!ie("atlas").hidden},ie("quality").onchange=E=>{Ci=E.target.value==="auto",Ci||S.quality(E.target.value),Ye()},ie("light").onchange=E=>S.environment(E.target.value),ie("settings").onclick=()=>{ie("prefs").hidden=!ie("prefs").hidden,ie("instructions").hidden=!0},ie("help").onclick=()=>{ie("instructions").hidden=!ie("instructions").hidden,ie("prefs").hidden=!0};function Vn(){let E=document.body.classList.toggle("clean");ie("restore").hidden=!E}ie("clean").onclick=ie("restore").onclick=Vn,ie("full").onclick=async()=>{if(document.fullscreenElement){await document.exitFullscreen();return}if(document.body.classList.contains("clean")){Vn();return}try{await document.documentElement.requestFullscreen()}catch{Vn(),Gt("\u5F53\u524D\u7A97\u53E3\u51C0\u89C8")}},document.addEventListener("fullscreenchange",()=>{ie("full").textContent=document.fullscreenElement?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F"}),P.addEventListener("pointerdown",()=>{document.body.dataset.journey==="story"&&!G.model.observing&&G.observe()},{capture:!0}),P.addEventListener("pointerdown",E=>{Ee=[E.clientX,E.clientY],F.flight&&(F.flight=null),(F.mode==="walk"||F.mode==="feature")&&(pe=Ee,P.setPointerCapture(E.pointerId))}),P.addEventListener("pointermove",E=>{F.mode==="feature"&&pe&&(O.pan(E.clientX-pe[0],E.clientY-pe[1]),pe=[E.clientX,E.clientY]),F.mode==="walk"&&pe&&(F.heading+=(E.clientX-pe[0])*.003,F.pitch=ro(F.pitch-(E.clientY-pe[1])*.003,-1.3,1.3),pe=[E.clientX,E.clientY])}),P.addEventListener("pointerup",E=>{if(pe=null,Ee&&E.button===0&&Math.hypot(E.clientX-Ee[0],E.clientY-Ee[1])<4&&(["free","story"].includes(document.body.dataset.journey)&&O.pickSeat(E.clientX,E.clientY)||F.mode==="orbit"&&O.pickPier(E.clientX,E.clientY))){Ee=null;return}if(!Ee||Math.hypot(E.clientX-Ee[0],E.clientY-Ee[1])>4||F.mode!=="orbit"||E.button!==0){Ee=null;return}Ee=null,be.setFromCamera(new qe(2*E.clientX/innerWidth-1,1-2*E.clientY/innerHeight),y);let j=be.intersectObjects([...w.entries()].filter(([J])=>J!=="planting").map(([,J])=>J),!0);for(let J of j){let ge=J.object.userData.building;if(ge){ae(ge);break}if(!J.object.material.transparent)break}}),P.addEventListener("pointercancel",()=>{pe=null,Ee=null});for(let E of document.querySelectorAll("[data-key]"))E.onpointerdown=j=>{E.setPointerCapture(j.pointerId),ee.add(E.dataset.key)},E.onpointerup=E.onpointercancel=()=>ee.delete(E.dataset.key);addEventListener("blur",()=>{ee.clear(),pe=null}),addEventListener("keydown",E=>{if(!E.target.matches("input,select")){if(E.code==="KeyH"&&!E.repeat){Vn();return}if(E.code==="Escape"&&document.body.dataset.journey==="story"&&!document.body.classList.contains("clean")){G.model.observing?G.resume():G.free();return}if(!(E.code==="Escape"&&["home","letter"].includes(document.body.dataset.journey))){if(E.code==="Escape"){document.body.classList.contains("clean")?Vn():!ie("prefs").hidden||!ie("instructions").hidden?ie("prefs").hidden=ie("instructions").hidden=!0:F.mode==="walk"?ne():Kt();return}F.mode==="walk"&&/^(Key[WASD]|Arrow|Shift)/.test(E.code)&&(ee.add(E.code),E.preventDefault())}}}),addEventListener("keyup",E=>ee.delete(E.code));function $n(E){if(!F.feet)return;let j=Number(ee.has("KeyW")||ee.has("ArrowUp"))-Number(ee.has("KeyS")||ee.has("ArrowDown")),J=Number(ee.has("KeyD")||ee.has("ArrowRight"))-Number(ee.has("KeyA")||ee.has("ArrowLeft")),ge=F.heading,Se=E*(ee.has("ShiftLeft")||ee.has("ShiftRight")?2.9:1.55)/Math.max(1,Math.hypot(J,j));(j||J)&&_.advance(F.feet,(Math.sin(ge)*j+Math.cos(ge)*J)*Se,(-Math.cos(ge)*j+Math.sin(ge)*J)*Se),y.position.x=F.feet.x,y.position.z=F.feet.z,y.position.y=Pt.damp(y.position.y,F.feet.y+F.eye,14,E),y.rotation.order="YXZ",y.rotation.set(F.pitch,-ge,0)}function Ji(){return ie("knowledge").open?"thinking":G.model.screen==="home"?ie("landing").classList.contains("booting")?"wake":"idle":G.model.screen==="letter"||G.model.screen==="story"&&G.model.index===f.chapters.length-1?"farewell":G.voice.speaking?"speaking":F.sensor?ie("identified").hidden?"observe":"recognized":"idle"}let Ci=!0,Qn=0,ei=0,Ri=0,Un=0,Q=0;function Ye(){ei=0,Ri=0,Un=0,Q=0,Qn=0}let Ne=0;function it(E){if(!Ci||document.hidden){Ye();return}if(Q||(Q=E),Qn&&E-Qn>42&&ei++,Qn&&E-Qn<19&&Ri++,Qn=E,Un++,E-Q<12e3||E-Ne<24e3)return;let j=["low","mid","high"],J=j.indexOf(S.level);ei/Un>.24&&J>0?S.quality(j[J-1]):Ri/Un>.98&&J===0&&!fs?S.quality("mid"):Ri/Un>.995&&J===1&&!matchMedia("(pointer:coarse)").matches?S.quality("high"):S.level==="low"&&ei/Un>.7&&(Gt("\u5F53\u524D\u8BBE\u5907\u5E27\u7387\u8F83\u4F4E\uFF0C\u53EF\u5207\u6362\u8F7B\u91CF\u5BFC\u89C8"),ie("lightTourLink").hidden=!1),j[J]!==S.level&&(Ne=E),Ye()}let ct=0,nt=0,$e=0;function ht(E){if(document.hidden||s.getContext().isContextLost())return;if(document.body.dataset.journey==="letter"){if(E-nt<350)return;nt=E,Ye()}else it(E);let j=Math.min(.085,Math.max(0,(E-(se||E))/1e3));if(se=E,z+=j,F.flight){let Ke=F.flight;Ke.elapsed+=j;let Et=Math.min(1,Ke.elapsed/Ke.duration);Et=Et*Et*(3-2*Et);let On=Ke.old.clone().lerp(Ke.p,Et);On.y+=4*Et*(1-Et)*Ke.lift,Te(On,Ke.fromAt.clone().lerp(Ke.q,Et)),Et>=1&&(F.flight=null,Ke.done?.())}else F.mode==="walk"?$n(j):F.mode==="film"&&F.filmTime>=0?(F.paused||(F.filmTime+=j),ft(),F.filmTime>=4.5&&(F.chapter<7?(F.filmTime=-1,bt(F.chapter+1)):ne())):F.track?(F.paused||(F.d=Math.min(F.track.size,F.d+j*1.62)),Be(),F.d>=F.track.size&&(F.freshTarget!=null?et(F.freshTarget):(Kt(),Gt("\u5DF2\u5230\u8FBE\u76EE\u7684\u5730")))):k.enabled&&(k.update(),y.position.y<.55&&(k.target.y+=.55-y.position.y,y.position.y=.55));if(O.frame(j,Z),G.frame(j),q(j,Ji()),F.sensor&&(ie("listenPlace").textContent=G.voice.speaking?"\u505C\u6B62\u4ECB\u7ECD":"\u542C\u4ECB\u7ECD"),Y.observe(j,F.sensor&&!document.body.classList.contains("clean")),F.sensor&&G.voice.currentId?.startsWith("place-")&&G.voice.currentId!==v[Y.target?.id]?.id&&G.voice.stop(),Fe&&Fe.elapsed<.9){Fe.elapsed+=j;let Ke=ro(Fe.elapsed/.9,0,1);Fe.plane.constant=Pt.lerp(Fe.start,Fe.end,Ke*Ke*(3-2*Ke)),s.shadowMap.needsUpdate=!0}E-st>110&&(V.update(y.position,y.getWorldDirection(ke)),st=E);let J=y.position.x+46.45997,ge=y.position.z-143.0404,Se=.743145*J+.669131*ge,Ve=.669131*J-.743145*ge,Xe=y.getWorldDirection(ke),Qe=Z?.18:.8,rt=w.has("theatre")&&F.mode!=="section"&&Se>12.4+Qe&&Se<62-Qe&&Ve>3+Qe&&Ve<27-Qe&&y.position.y<10&&y.position.y>-.4&&(.743145*Xe.x+.669131*Xe.z<.52||Se<41);if(rt!==Z){Z=rt;for(let[Ke,Et]of w)Ke!=="plaza"&&Ke!=="theatre"&&(Et.visible=!Z);w.get("plaza")?.traverse(Ke=>{Ke.isMesh&&Ke.userData.building!=="ZHC-008"&&(Ke.visible=!Z)}),s.shadowMap.needsUpdate=!0}let Ie=w.get("theatre"),dt=Math.hypot(y.position.x-4,y.position.z-154);if(Ie){let Ke=F.mode==="section"||dt<(Ie.visible?105:92);Ie.visible!==Ke&&(Ie.visible=Ke,s.shadowMap.needsUpdate=!0)}else F.mode==="walk"&&dt<83&&E>=$e&&($e=E+2e4,S.loadTheatre().catch(()=>Gt("\u5267\u573A\u5BA4\u5185\u52A0\u8F7D\u5931\u8D25")));E>=ct&&(S.stream(y.position,Z),S.perimeterFrame(y.position),ct=E+300),S.rooms7.stream(y,Z),S.climate.draw(j,S.level),S.turfFrame(j,y,S.level,Z),O.reflect(j),U(j),s.render(I,y)}Te(Fn(Ae[0]),Fn(Ae[1]),57),H(),Gt("\u62D6\u52A8\u73AF\u7ED5 \xB7 \u6EDA\u8F6E\u7F29\u653E"),Xm(S,E=>{if(E==="\u6821\u540D\u5899"||E==="\u5143\u57F9\u8349\u576A"){K("orbit"),C(),ie("prefs").hidden=!0,ut(E==="\u6821\u540D\u5899"?[[80.72,2,156.3],[72.17,1.57,151.22]]:[[-49,1.7,-51],[10,4,-56]],{done:()=>{y.fov=E==="\u6821\u540D\u5899"?31:51,y.updateProjectionMatrix()}});return}if(E==="\u6821\u95E8"){ye(oe.\u6821\u95E8,"\u6E05\u6668\u6821\u56ED");return}if(E==="\u9910\u5385\u96E8\u7A97"){ye(oe.\u9910\u5385\u7A97\u8FB9\u5E2D\u4F4D,"\u9910\u5385\u7A97\u8FB9\u5E2D\u4F4D \xB7 \u96E8\u666F");return}K("orbit"),C(),ut({\u6CB3\u5CB8:[[156,4,-138],[76,6,-113]],\u6841\u67B6:Ae,\u6559\u5B66\u8857:[[6,3,-13],[30,6,-40]]}[E]),Gt("\u81EA\u7531\u63A2\u7D22")}),O=await jp({campus:S,space:_,state:F,orbit:k,panel:fe,el:$t,btn:At,setMode:K,setPose:Te,dissolve:Oe,status:Gt,hidePanel:C,enterWalk:ye,get:je,goRoad:()=>{F.selected=je("ZHC-004"),ye(ce(),"\u53A5\u6587\u697C\u5916\u6B65\u9053")}});function R(){K("orbit"),C(),A(!1),fe("\u6821\u56ED\u5BFC\u89C8","\u7279\u8272\u4F53\u9A8C");let E=[["\u5EFA\u7B51\u827A\u672F\u6F2B\u6E38",()=>X(0)],["\u53A5\u6587\u697C\u4E09\u5C42\u63A2\u7D22",()=>O.open("\u5B8C\u6574\u5EFA\u7B51")],["\u56FE\u4E66\u9986\u9605\u8BFB\u65F6\u5149",()=>O.open("\u4E8C\u5C42\u56FE\u4E66\u9986")],["\u7BEE\u7403\u573A\u4F53\u9A8C",()=>O.open("\u4E09\u5C42\u7BEE\u7403\u573A")],["\u6CDB\u821F\u6731\u96C0",()=>O.open("\u8D5B\u8247\u7801\u5934")],["\u5C71\u5CF0\u5267\u573A",()=>ve("\u7EB5\u5411\u5256\u9762")],["\u56DB\u5B63\u6821\u56ED",()=>{C(),ie("prefs").hidden=!1}],["\u65E5\u843D\u4E0E\u84DD\u8C03\u65F6\u523B",()=>{ne(),S.environmentControl.update({hour:18.1,weather:"\u6674\u5929"})}]];ie("card").dataset.catalogue="features";let j=["architecture","juewen","library","court","river","theatre","seasons","evening"];E.forEach(([J,ge],Se)=>{let Ve=At(ie("actions"),J,ge),Xe=document.createElement("img");Xe.src="covers/"+j[Se]+".jpg",Xe.alt="",Ve.prepend(Xe)})}ie("featureMenu").onclick=()=>{if(!ie("card").hidden&&ie("name").textContent==="\u7279\u8272\u4F53\u9A8C"){C();return}R()};let q=await Kp(S,_),Y=Yp(b,p,o,S);G=em({profile:b,records:Y,tracks:m,config:f,letter:d,registration:g,buildings:o,features:O,campus:S,orbit:k,state:F,setMode:K,setPose:Te,dissolve:Oe,hidePanel:C,sectionView:ve,openRoom:ze,enterWalk:ye,selectBuilding:ae,clean:Vn}),ie("askFree").onclick=()=>Y.open(),ie("askFree").textContent="\u95EE\u95EE"+b.name;function $(E){let j=f.chapters[G.model.index].shots[G.model.shot],J=je(j.placeId),ge=[[80.72,1.72,156.3],[72.22,2.35,151.1]],Se=F.selected?ce():ge;E&&(Se=j.start,(Se[0][1]>12||j.placeId==="RIVER"||!j.placeId||j.placeId==="arrival")&&(Se=j.placeId==="RIVER"?O.views.\u8D5B\u8247\u7801\u5934||ge:J?xe(J):ge)),E&&!_.place(Fn(Se[0]))&&J&&(Se=[J.routeStop||[Se[0][0],1.79,Se[0][2]],[J.x,2.1,-J.y]]),E&&G.free(),Y.clear(),ye(Se,b.name+" \xB7 \u89C6\u89C9\u4F20\u611F\u5668",!0)}ie("aiWalk").onclick=()=>{if(F.sensor){Kt();return}$(!1)},ie("storyWalk").onclick=()=>$(!0),ie("height").onclick=()=>{F.eye=F.eye===b.height?1.64:b.height,ie("height").textContent=F.eye===1.64?"\u4F20\u611F\u5668\u9AD8\u5EA6":"\u4EBA\u773C\u9AD8\u5EA6"},ie("listenPlace").onclick=()=>{let E=Y.target?.narration||v[Y.target?.id];E&&(ie("sensorVoiceOn").checked||ie("sensorVoiceOn").click(),G.voice.speaking?G.voice.skip():G.voice.start(E))},ie("scan").onclick=()=>Y.scan(),ie("backStory").onclick=G.continueSaved,document.body.dataset.journey="loading",ie("loadLabel").textContent="\u6B63\u5728\u51C6\u5907\u65E5\u5149\u4E0E\u5EFA\u7B51\u6750\u8D28",S.climate.draw(.035,S.level),await s.compileAsync(I,y),s.render(I,y),await new Promise(E=>requestAnimationFrame(E));let W=t(),we=(await e).scene;we.traverse(E=>{E.isMesh&&(["west","teaching","yanpei-shell","plaza","planting"].includes(E.userData.district)||E.geometry.dispose(),E.material.dispose())}),we.clear(),document.body.dataset.journey="home",Xo.onProgress=void 0,performance.mark("campus-ready"),window.campusEnvironment=S.environmentControl,window.campusTest={...S,polish:U,features:O,story:G,records:Y,state:F,space:_,net:M,buildings:o,overview:ne,selectBuilding:ae,enterWalk:ye,openRoom:ze,sectionView:ve,orbit:k,facade:xe,artView:X};let Le=!1;function He(){let E=document.hidden||s.getContext().isContextLost()||document.body.dataset.gpu==="lost";se=0,Ye(),s.setAnimationLoop(E?null:ht),E?(G.voice.speaking&&(Le=!0,G.voice.pause()),S.climate.sound.sleep()):(S.climate.sound.wake(),Le&&(Le=!1,G.voice.resume()))}if(document.addEventListener("visibilitychange",He),P.addEventListener("webglcontextlost",()=>{Oh(!0),He()}),P.addEventListener("webglcontextrestored",()=>{try{S.quality("low"),S.restoreSky(),s.shadowMap.needsUpdate=!0,document.body.removeAttribute("data-gpu"),ie("gpuRecovery").hidden=!0,Oh(!1),He()}catch{location.replace("lite.html?reason=gpu")}}),He(),location.hash==="#free"||W){G.free({immediate:!0});let[E,j]=W||re;Te(Fn(E),Fn(j)),s.render(I,y),Gt("\u6821\u56ED\u5168\u666F \xB7 \u62D6\u52A8\u73AF\u7ED5 / \u6EDA\u8F6E\u7F29\u653E")}}Rv().catch(()=>location.replace("lite.html?reason=load"));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
