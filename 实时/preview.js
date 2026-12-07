var ss={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},rs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qf=0,pu=1,jf=2;var mu=1,ec=2,Mi=3,_n=0,tn=1,Ot=2,Gi=0,Ts=1,gu=2,bu=3,xu=4,Yf=5,es=100,Kf=101,Zf=102,Jf=103,$f=104,Qf=200,ed=201,td=202,nd=203,Fa=204,Ua=205,id=206,sd=207,rd=208,od=209,ad=210,cd=211,ld=212,ud=213,hd=214,tc=0,nc=1,ic=2,As=3,sc=4,rc=5,oc=6,ac=7,_u=0,fd=1,dd=2,Wi=0,pd=1,md=2,gd=3,bd=4,xd=5,cc=6,_d=7,ru="attached",yd="detached",yu=300,ks=301,zs=302,lc=303,uc=304,Oo=306,ri=1e3,pi=1001,mr=1002,un=1003,hc=1004;var Vs=1005;var wt=1006,Rr=1007;var An=1008;var ci=1009,vu=1010,Mu=1011,Pr=1012,fc=1013,os=1014,Yn=1015,Kn=1016,dc=1017,pc=1018,Ir=1020,Su=35902,wu=35899,Tu=1021,Au=1022,Hn=1023,gr=1026,Dr=1027,li=1028,mc=1029,Lr=1030,gc=1031;var bc=1033,Bo=33776,ko=33777,zo=33778,Vo=33779,xc=35840,_c=35841,yc=35842,vc=35843,Mc=36196,Sc=37492,wc=37496,Tc=37808,Ac=37809,Ec=37810,Cc=37811,Rc=37812,Pc=37813,Ic=37814,Dc=37815,Lc=37816,Nc=37817,Fc=37818,Uc=37819,Oc=37820,Bc=37821,kc=36492,zc=36494,Vc=36495,Hc=36283,Gc=36284,Wc=36285,Xc=36286,vd=2200,Md=2201,Sd=2202,Es=2300,Cs=2301,Na=2302,Ss=2400,ws=2401,mo=2402,qc=2500,wd=2501,Eu=0,Ho=1,Nr=2,Td=3200,Ad=3201;var Cu=0,Ed=1,ui="",Ht="srgb",hn="srgb-linear",go="linear",Mt="srgb";var Ms=7680;var ou=519,Cd=512,Rd=513,Pd=514,Ru=515,Id=516,Dd=517,Ld=518,Nd=519,Oa=35044;var Pu="300 es",ii=2e3,bo=2001;var oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],af=1234567,fo=Math.PI/180,Rs=180/Math.PI;function si(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[s&255]+gn[s>>8&255]+gn[s>>16&255]+gn[s>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function rt(s,e,t){return Math.max(e,Math.min(t,s))}function Iu(s,e){return(s%e+e)%e}function Vm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Hm(s,e,t){return s!==e?(t-s)/(e-s):0}function po(s,e,t){return(1-t)*s+t*e}function Gm(s,e,t,n){return po(s,e,1-Math.exp(-t*n))}function Wm(s,e=1){return e-Math.abs(Iu(s,e*2)-e)}function Xm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function qm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function jm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Ym(s,e){return s+Math.random()*(e-s)}function Km(s){return s*(.5-Math.random())}function Zm(s){s!==void 0&&(af=s);let e=af+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jm(s){return s*fo}function $m(s){return s*Rs}function Qm(s){return(s&s-1)===0&&s!==0}function eg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function tg(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ng(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*h,c*f,a*l);break;case"YZY":s.set(c*f,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*f,a*u,a*l);break;case"XZX":s.set(a*u,c*g,c*d,a*l);break;case"YXY":s.set(c*d,a*u,c*g,a*l);break;case"ZYZ":s.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ni(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function vt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ct={DEG2RAD:fo,RAD2DEG:Rs,generateUUID:si,clamp:rt,euclideanModulo:Iu,mapLinear:Vm,inverseLerp:Hm,lerp:po,damp:Gm,pingpong:Wm,smoothstep:Xm,smootherstep:qm,randInt:jm,randFloat:Ym,randFloatSpread:Km,seededRandom:Zm,degToRad:Jm,radToDeg:$m,isPowerOfTwo:Qm,ceilPowerOfTwo:eg,floorPowerOfTwo:tg,setQuaternionFromProperEuler:ng,normalize:vt,denormalize:ni},Ge=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],b=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=b;return}if(h!==b||c!==f||l!==d||u!==g){let m=1-a,p=c*f+l*d+u*g+h*b,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let M=Math.sqrt(_),S=Math.atan2(M,p*v);m=Math.sin(m*S)/M,a=Math.sin(a*S)/M}let x=a*v;if(c=c*m+f*x,l=l*m+d*x,u=u*m+g*x,h=h*m+b*x,m===1-a){let M=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=M,l*=M,u*=M,h*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-a*d,e[t+2]=l*g+u*d+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),f=c(n/2),d=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=i+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Il.copy(this).projectOnVector(e),this.sub(Il)}reflect(e){return this.sub(Il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Il=new D,cf=new qt,at=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],b=i[0],m=i[3],p=i[6],v=i[1],_=i[4],x=i[7],M=i[2],S=i[5],y=i[8];return r[0]=o*b+a*v+c*M,r[3]=o*m+a*_+c*S,r[6]=o*p+a*x+c*y,r[1]=l*b+u*v+h*M,r[4]=l*m+u*_+h*S,r[7]=l*p+u*x+h*y,r[2]=f*b+d*v+g*M,r[5]=f*m+d*_+g*S,r[8]=f*p+d*x+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=t*h+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=h*b,e[1]=(i*l-u*n)*b,e[2]=(a*n-i*o)*b,e[3]=f*b,e[4]=(u*t-i*c)*b,e[5]=(i*r-a*t)*b,e[6]=d*b,e[7]=(n*c-l*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Dl.makeScale(e,t)),this}rotate(e){return this.premultiply(Dl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dl=new at;function Du(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function br(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Fd(){let s=br("canvas");return s.style.display="block",s}var lf={};function xr(s){s in lf||(lf[s]=!0,console.warn(s))}function Ud(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var uf=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hf=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ig(){let s={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(i.r=Li(i.r),i.g=Li(i.g),i.b=Li(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(i.r=pr(i.r),i.g=pr(i.g),i.b=pr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ui?go:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return xr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return xr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[hn]:{primaries:e,whitePoint:n,transfer:go,toXYZ:uf,fromXYZ:hf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:uf,fromXYZ:hf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),s}var ft=ig();function Li(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function pr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var $s,Ba=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$s===void 0&&($s=br("canvas")),$s.width=e.width,$s.height=e.height;let i=$s.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=$s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=br("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Li(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sg=0,_r=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ll(i[o].image)):r.push(Ll(i[o]))}else r=Ll(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ll(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ba.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rg=0,Nl=new D,en=class s extends oi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=pi,i=pi,r=wt,o=An,a=Hn,c=ci,l=s.DEFAULT_ANISOTROPY,u=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=si(),this.name="",this.source=new _r(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Nl).x}get height(){return this.source.getSize(Nl).y}get depth(){return this.source.getSize(Nl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ri:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case mr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ri:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case mr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=yu;en.DEFAULT_ANISOTROPY=1;var mt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],b=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,x=(d+1)/2,M=(p+1)/2,S=(u+f)/4,y=(h+b)/4,I=(g+m)/4;return _>x&&_>M?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=S/n,r=y/n):x>M?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=S/i,r=I/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=y/r,i=I/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-b)*(h-b)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-b)/v,this.z=(f-u)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ka=class extends oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new en(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new _r(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends ka{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xo=class extends en{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=un,this.minFilter=un,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ni=class extends en{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=un,this.minFilter=un,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gt=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(so),ua.subVectors(this.max,so),Qs.subVectors(e.a,so),er.subVectors(e.b,so),tr.subVectors(e.c,so),Yi.subVectors(er,Qs),Ki.subVectors(tr,er),xs.subVectors(Qs,tr);let t=[0,-Yi.z,Yi.y,0,-Ki.z,Ki.y,0,-xs.z,xs.y,Yi.z,0,-Yi.x,Ki.z,0,-Ki.x,xs.z,0,-xs.x,-Yi.y,Yi.x,0,-Ki.y,Ki.x,0,-xs.y,xs.x,0];return!Fl(t,Qs,er,tr,ua)||(t=[1,0,0,0,1,0,0,0,1],!Fl(t,Qs,er,tr,ua))?!1:(ha.crossVectors(Yi,Ki),t=[ha.x,ha.y,ha.z],Fl(t,Qs,er,tr,ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ei=[new D,new D,new D,new D,new D,new D,new D,new D],Qn=new D,la=new gt,Qs=new D,er=new D,tr=new D,Yi=new D,Ki=new D,xs=new D,so=new D,ua=new D,ha=new D,_s=new D;function Fl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){_s.fromArray(s,r);let a=i.x*Math.abs(_s.x)+i.y*Math.abs(_s.y)+i.z*Math.abs(_s.z),c=e.dot(_s),l=t.dot(_s),u=n.dot(_s);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var og=new gt,ro=new D,Ul=new D,vn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):og.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ro.subVectors(e,this.center);let t=ro.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ro,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ul.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ro.copy(e.center).add(Ul)),this.expandByPoint(ro.copy(e.center).sub(Ul))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ci=new D,Ol=new D,fa=new D,Zi=new D,Bl=new D,da=new D,kl=new D,jn=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ol.copy(e).add(t).multiplyScalar(.5),fa.copy(t).sub(e).normalize(),Zi.copy(this.origin).sub(Ol);let r=e.distanceTo(t)*.5,o=-this.direction.dot(fa),a=Zi.dot(this.direction),c=-Zi.dot(fa),l=Zi.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let b=1/u;h*=b,f*=b,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Ol).addScaledVector(fa,f),d}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),i=Ci.dot(Ci)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,i,r){Bl.subVectors(t,e),da.subVectors(n,e),kl.crossVectors(Bl,da);let o=this.direction.dot(kl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zi.subVectors(this.origin,e);let c=a*this.direction.dot(da.crossVectors(Zi,da));if(c<0)return null;let l=a*this.direction.dot(Bl.cross(Zi));if(l<0||c+l>o)return null;let u=-a*Zi.dot(kl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class s{constructor(e,t,n,i,r,o,a,c,l,u,h,f,d,g,b,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,h,f,d,g,b,m)}set(e,t,n,i,r,o,a,c,l,u,h,f,d,g,b,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/nr.setFromMatrixColumn(e,0).length(),r=1/nr.setFromMatrixColumn(e,1).length(),o=1/nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,b=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-b*l,t[9]=-a*c,t[2]=b-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,g=l*u,b=l*h;t[0]=f+b*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=b+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,g=l*u,b=l*h;t[0]=f-b*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=b-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,b=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+b,t[1]=c*h,t[5]=b*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,b=a*l;t[0]=c*u,t[4]=b-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-b*h}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,b=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+b,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=b*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ag,e,cg)}lookAt(e,t,n){let i=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Ji.crossVectors(n,kn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Ji.crossVectors(n,kn)),Ji.normalize(),pa.crossVectors(kn,Ji),i[0]=Ji.x,i[4]=pa.x,i[8]=kn.x,i[1]=Ji.y,i[5]=pa.y,i[9]=kn.y,i[2]=Ji.z,i[6]=pa.z,i[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],b=n[6],m=n[10],p=n[14],v=n[3],_=n[7],x=n[11],M=n[15],S=i[0],y=i[4],I=i[8],T=i[12],w=i[1],R=i[5],N=i[9],L=i[13],U=i[2],B=i[6],V=i[10],F=i[14],O=i[3],H=i[7],ee=i[11],K=i[15];return r[0]=o*S+a*w+c*U+l*O,r[4]=o*y+a*R+c*B+l*H,r[8]=o*I+a*N+c*V+l*ee,r[12]=o*T+a*L+c*F+l*K,r[1]=u*S+h*w+f*U+d*O,r[5]=u*y+h*R+f*B+d*H,r[9]=u*I+h*N+f*V+d*ee,r[13]=u*T+h*L+f*F+d*K,r[2]=g*S+b*w+m*U+p*O,r[6]=g*y+b*R+m*B+p*H,r[10]=g*I+b*N+m*V+p*ee,r[14]=g*T+b*L+m*F+p*K,r[3]=v*S+_*w+x*U+M*O,r[7]=v*y+_*R+x*B+M*H,r[11]=v*I+_*N+x*V+M*ee,r[15]=v*T+_*L+x*F+M*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],b=e[7],m=e[11],p=e[15];return g*(+r*c*h-i*l*h-r*a*f+n*l*f+i*a*d-n*c*d)+b*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*u-r*c*u)+m*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-i*a*u-t*c*h+t*a*f+i*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],b=e[13],m=e[14],p=e[15],v=h*m*l-b*f*l+b*c*d-a*m*d-h*c*p+a*f*p,_=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,x=u*b*l-g*h*l+g*a*d-o*b*d-u*a*p+o*h*p,M=g*h*c-u*b*c-g*a*f+o*b*f+u*a*m-o*h*m,S=t*v+n*_+i*x+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/S;return e[0]=v*y,e[1]=(b*f*r-h*m*r-b*i*d+n*m*d+h*i*p-n*f*p)*y,e[2]=(a*m*r-b*c*r+b*i*l-n*m*l-a*i*p+n*c*p)*y,e[3]=(h*c*r-a*f*r-h*i*l+n*f*l+a*i*d-n*c*d)*y,e[4]=_*y,e[5]=(u*m*r-g*f*r+g*i*d-t*m*d-u*i*p+t*f*p)*y,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*p-t*c*p)*y,e[7]=(o*f*r-u*c*r+u*i*l-t*f*l-o*i*d+t*c*d)*y,e[8]=x*y,e[9]=(g*h*r-u*b*r-g*n*d+t*b*d+u*n*p-t*h*p)*y,e[10]=(o*b*r-g*a*r+g*n*l-t*b*l-o*n*p+t*a*p)*y,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*y,e[12]=M*y,e[13]=(u*b*i-g*h*i+g*n*f-t*b*f-u*n*m+t*h*m)*y,e[14]=(g*a*i-o*b*i-g*n*c+t*b*c+o*n*m-t*a*m)*y,e[15]=(o*h*i-u*a*i+u*n*c-t*h*c-o*n*f+t*a*f)*y,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,b=o*u,m=o*h,p=a*h,v=c*l,_=c*u,x=c*h,M=n.x,S=n.y,y=n.z;return i[0]=(1-(b+p))*M,i[1]=(d+x)*M,i[2]=(g-_)*M,i[3]=0,i[4]=(d-x)*S,i[5]=(1-(f+p))*S,i[6]=(m+v)*S,i[7]=0,i[8]=(g+_)*y,i[9]=(m-v)*y,i[10]=(1-(f+b))*y,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=nr.set(i[0],i[1],i[2]).length(),o=nr.set(i[4],i[5],i[6]).length(),a=nr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],ei.copy(this);let l=1/r,u=1/o,h=1/a;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=h,ei.elements[9]*=h,ei.elements[10]*=h,t.setFromRotationMatrix(ei),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=ii,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),g,b;if(c)g=r/(o-r),b=o*r/(o-r);else if(a===ii)g=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===bo)g=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ii,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),g,b;if(c)g=1/(o-r),b=o/(o-r);else if(a===ii)g=-2/(o-r),b=-(o+r)/(o-r);else if(a===bo)g=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},nr=new D,ei=new Ye,ag=new D(0,0,0),cg=new D(1,1,1),Ji=new D,pa=new D,kn=new D,ff=new Ye,df=new qt,ai=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ff.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ff,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return df.setFromEuler(this),this.setFromQuaternion(df,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lg=0,pf=new D,ir=new qt,Ri=new Ye,ma=new D,oo=new D,ug=new D,hg=new qt,mf=new D(1,0,0),gf=new D(0,1,0),bf=new D(0,0,1),xf={type:"added"},fg={type:"removed"},sr={type:"childadded",child:null},zl={type:"childremoved",child:null},yt=class s extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new D,t=new ai,n=new qt,i=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ye},normalMatrix:{value:new at}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(mf,e)}rotateY(e){return this.rotateOnAxis(gf,e)}rotateZ(e){return this.rotateOnAxis(bf,e)}translateOnAxis(e,t){return pf.copy(e).applyQuaternion(this.quaternion),this.position.add(pf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mf,e)}translateY(e){return this.translateOnAxis(gf,e)}translateZ(e){return this.translateOnAxis(bf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ma.copy(e):ma.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(oo,ma,this.up):Ri.lookAt(ma,oo,this.up),this.quaternion.setFromRotationMatrix(Ri),i&&(Ri.extractRotation(i.matrixWorld),ir.setFromRotationMatrix(Ri),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xf),sr.child=e,this.dispatchEvent(sr),sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fg),zl.child=e,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xf),sr.child=e,this.dispatchEvent(sr),sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,e,ug),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,hg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};yt.DEFAULT_UP=new D(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new D,Pi=new D,Vl=new D,Ii=new D,rr=new D,or=new D,_f=new D,Hl=new D,Gl=new D,Wl=new D,Xl=new mt,ql=new mt,jl=new mt,xn=class s{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ti.subVectors(e,t),i.cross(ti);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ti.subVectors(i,t),Pi.subVectors(n,t),Vl.subVectors(e,t);let o=ti.dot(ti),a=ti.dot(Pi),c=ti.dot(Vl),l=Pi.dot(Pi),u=Pi.dot(Vl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ii.x),c.addScaledVector(o,Ii.y),c.addScaledVector(a,Ii.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Xl.setScalar(0),ql.setScalar(0),jl.setScalar(0),Xl.fromBufferAttribute(e,t),ql.fromBufferAttribute(e,n),jl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Xl,r.x),o.addScaledVector(ql,r.y),o.addScaledVector(jl,r.z),o}static isFrontFacing(e,t,n,i){return ti.subVectors(n,t),Pi.subVectors(e,t),ti.cross(Pi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ti.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;rr.subVectors(i,n),or.subVectors(r,n),Hl.subVectors(e,n);let c=rr.dot(Hl),l=or.dot(Hl);if(c<=0&&l<=0)return t.copy(n);Gl.subVectors(e,i);let u=rr.dot(Gl),h=or.dot(Gl);if(u>=0&&h<=u)return t.copy(i);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(rr,o);Wl.subVectors(e,r);let d=rr.dot(Wl),g=or.dot(Wl);if(g>=0&&d<=g)return t.copy(r);let b=d*l-c*g;if(b<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(or,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return _f.subVectors(r,i),a=(h-u)/(h-u+(d-g)),t.copy(i).addScaledVector(_f,a);let p=1/(m+b+f);return o=b*p,a=f*p,t.copy(n).addScaledVector(rr,o).addScaledVector(or,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},ga={h:0,s:0,l:0};function Yl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ft.workingColorSpace){if(e=Iu(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Yl(o,r,e+1/3),this.g=Yl(o,r,e),this.b=Yl(o,r,e-1/3)}return ft.colorSpaceToWorking(this,i),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=Od[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return ft.workingToColorSpace(bn.copy(this),e),Math.round(rt(bn.r*255,0,255))*65536+Math.round(rt(bn.g*255,0,255))*256+Math.round(rt(bn.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(bn.copy(this),t);let n=bn.r,i=bn.g,r=bn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Ht){ft.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,i=bn.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(ga);let n=po($i.h,ga.h,t),i=po($i.s,ga.s,t),r=po($i.l,ga.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new je;je.NAMES=Od;var dg=0,Pn=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=si(),this.name="",this.type="Material",this.blending=Ts,this.side=_n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fa,this.blendDst=Ua,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(n.blending=this.blending),this.side!==_n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ua&&(n.blendDst=this.blendDst),this.blendEquation!==es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ou&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},fn=class extends Pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=_u,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Jt=new D,ba=new Ge,pg=0,St=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Oa,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oa&&(e.usage=this.usage),e}};var _o=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var yo=class extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Tn=class extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}},mg=0,qn=new Ye,Kl=new yt,ar=new D,zn=new gt,ao=new gt,on=new D,jt=class s extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Du(e)?yo:_o)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return Kl.lookAt(e),Kl.updateMatrix(),this.applyMatrix4(Kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Tn(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ao.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(zn.min,ao.min),zn.expandByPoint(on),on.addVectors(zn.max,ao.max),zn.expandByPoint(on)):(zn.expandByPoint(ao.min),zn.expandByPoint(ao.max))}zn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)on.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(on));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)on.fromBufferAttribute(a,l),c&&(ar.fromBufferAttribute(e,l),on.add(ar)),i=Math.max(i,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new St(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new D,c[I]=new D;let l=new D,u=new D,h=new D,f=new Ge,d=new Ge,g=new Ge,b=new D,m=new D;function p(I,T,w){l.fromBufferAttribute(n,I),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,w),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,w),u.sub(l),h.sub(l),d.sub(f),g.sub(f);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(b.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(R),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(R),a[I].add(b),a[T].add(b),a[w].add(b),c[I].add(m),c[T].add(m),c[w].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let I=0,T=v.length;I<T;++I){let w=v[I],R=w.start,N=w.count;for(let L=R,U=R+N;L<U;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let _=new D,x=new D,M=new D,S=new D;function y(I){M.fromBufferAttribute(i,I),S.copy(M);let T=a[I];_.copy(T),_.sub(M.multiplyScalar(M.dot(T))).normalize(),x.crossVectors(S,T);let R=x.dot(c[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,R)}for(let I=0,T=v.length;I<T;++I){let w=v[I],R=w.start,N=w.count;for(let L=R,U=R+N;L<U;L+=3)y(e.getX(L+0)),y(e.getX(L+1)),y(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new D,r=new D,o=new D,a=new D,c=new D,l=new D,u=new D,h=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),b=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let b=0,m=c.length;b<m;b++){a.isInterleavedBufferAttribute?d=c[b]*a.data.stride+a.offset:d=c[b]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new St(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yf=new Ye,ys=new jn,xa=new vn,vf=new D,_a=new D,ya=new D,va=new D,Zl=new D,Ma=new D,Mf=new D,Sa=new D,Lt=class extends yt{constructor(e=new jt,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Ma.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Zl.fromBufferAttribute(h,e),o?Ma.addScaledVector(Zl,u):Ma.addScaledVector(Zl.sub(t),u))}t.add(Ma)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),ys.copy(e.ray).recast(e.near),!(xa.containsPoint(ys.origin)===!1&&(ys.intersectSphere(xa,vf)===null||ys.origin.distanceToSquared(vf)>(e.far-e.near)**2))&&(yf.copy(r).invert(),ys.copy(e.ray).applyMatrix4(yf),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,b=f.length;g<b;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,M=_;x<M;x+=3){let S=a.getX(x),y=a.getX(x+1),I=a.getX(x+2);i=wa(this,p,e,n,l,u,h,S,y,I),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),b=Math.min(a.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let v=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);i=wa(this,o,e,n,l,u,h,v,_,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,b=f.length;g<b;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,M=_;x<M;x+=3){let S=x,y=x+1,I=x+2;i=wa(this,p,e,n,l,u,h,S,y,I),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),b=Math.min(c.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let v=m,_=m+1,x=m+2;i=wa(this,o,e,n,l,u,h,v,_,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function gg(s,e,t,n,i,r,o,a){let c;if(e.side===tn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===_n,a),c===null)return null;Sa.copy(a),Sa.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Sa);return l<t.near||l>t.far?null:{distance:l,point:Sa.clone(),object:s}}function wa(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,_a),s.getVertexPosition(c,ya),s.getVertexPosition(l,va);let u=gg(s,e,t,n,_a,ya,va,Mf);if(u){let h=new D;xn.getBarycoord(Mf,_a,ya,va,h),i&&(u.uv=xn.getInterpolatedAttribute(i,a,c,l,h,new Ge)),r&&(u.uv1=xn.getInterpolatedAttribute(r,a,c,l,h,new Ge)),o&&(u.normal=xn.getInterpolatedAttribute(o,a,c,l,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};xn.getNormal(_a,ya,va,f.normal),u.face=f,u.barycoord=h}return u}var gi=class s extends jt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Tn(l,3)),this.setAttribute("normal",new Tn(u,3)),this.setAttribute("uv",new Tn(h,2));function g(b,m,p,v,_,x,M,S,y,I,T){let w=x/y,R=M/I,N=x/2,L=M/2,U=S/2,B=y+1,V=I+1,F=0,O=0,H=new D;for(let ee=0;ee<V;ee++){let K=ee*R-L;for(let ge=0;ge<B;ge++){let Pe=ge*w-N;H[b]=Pe*v,H[m]=K*_,H[p]=U,l.push(H.x,H.y,H.z),H[b]=0,H[m]=0,H[p]=S>0?1:-1,u.push(H.x,H.y,H.z),h.push(ge/y),h.push(1-ee/I),F+=1}}for(let ee=0;ee<I;ee++)for(let K=0;K<y;K++){let ge=f+K+B*ee,Pe=f+K+B*(ee+1),Be=f+(K+1)+B*(ee+1),pe=f+(K+1)+B*ee;c.push(ge,Pe,pe),c.push(Pe,Be,pe),O+=6}a.addGroup(d,O,T),d+=O,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Hs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Mn(s){let e={};for(let t=0;t<s.length;t++){let n=Hs(s[t]);for(let i in n)e[i]=n[i]}return e}function bg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Lu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var jc={clone:Hs,merge:Mn},xg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vn=class extends Pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xg,this.fragmentShader=_g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hs(e.uniforms),this.uniformsGroups=bg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},vo=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qi=new D,Sf=new Ge,wf=new Ge,Et=class extends vo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,Sf,wf),t.subVectors(wf,Sf)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cr=-90,lr=1,za=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Et(cr,lr,e,t);i.layers=this.layers,this.add(i);let r=new Et(cr,lr,e,t);r.layers=this.layers,this.add(r);let o=new Et(cr,lr,e,t);o.layers=this.layers,this.add(o);let a=new Et(cr,lr,e,t);a.layers=this.layers,this.add(a);let c=new Et(cr,lr,e,t);c.layers=this.layers,this.add(c);let l=new Et(cr,lr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===bo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Mo=class extends en{constructor(e=[],t=ks,n,i,r,o,a,c,l,u){super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Va=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Mo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new gi(5,5,5),r=new Vn({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Gi});r.uniforms.tEquirect.value=t;let o=new Lt(i,r),a=t.minFilter;return t.minFilter===An&&(t.minFilter=wt),new za(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},kt=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},yg={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),p=this._getHandJoint(l,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yg)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ps=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new je(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ts=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Oa,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},wn=new D,Sr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ni(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new St(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Tf=new D,Af=new mt,Ef=new mt,vg=new D,Cf=new Ye,Ta=new D,Jl=new vn,Rf=new Ye,$l=new jn,So=class extends Lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ru,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ta),this.boundingBox.expandByPoint(Ta)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ta),this.boundingSphere.expandByPoint(Ta)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jl.copy(this.boundingSphere),Jl.applyMatrix4(i),e.ray.intersectsSphere(Jl)!==!1&&(Rf.copy(i).invert(),$l.copy(e.ray).applyMatrix4(Rf),!(this.boundingBox!==null&&$l.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,$l)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ru?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Af.fromBufferAttribute(i.attributes.skinIndex,e),Ef.fromBufferAttribute(i.attributes.skinWeight,e),Tf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Ef.getComponent(r);if(o!==0){let a=Af.getComponent(r);Cf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(vg.copy(Tf).applyMatrix4(Cf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},wr=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},bi=class extends en{constructor(e=null,t=1,n=1,i,r,o,a,c,l=un,u=un,h,f){super(null,o,a,c,l,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pf=new Ye,Mg=new Ye,wo=class s{constructor(e=[],t=[]){this.uuid=si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Mg;Pf.multiplyMatrices(a,t[r]),Pf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new bi(t,e,e,Hn,Yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new wr),this.bones.push(o),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},ns=class extends St{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ur=new Ye,If=new Ye,Aa=[],Df=new gt,Sg=new Ye,co=new Lt,lo=new vn,In=class extends Lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ns(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Sg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),Df.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union(Df)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),lo.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(lo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(co.geometry=this.geometry,co.material=this.material,co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lo.copy(this.boundingSphere),lo.applyMatrix4(n),e.ray.intersectsSphere(lo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ur),If.multiplyMatrices(n,ur),co.matrixWorld=If,co.raycast(e,Aa);for(let o=0,a=Aa.length;o<a;o++){let c=Aa[o];c.instanceId=r,c.object=this,t.push(c)}Aa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new bi(new Float32Array(i*this.count),i,this.count,li,Yn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ql=new D,wg=new D,Tg=new at,Ut=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ql.subVectors(n,t).cross(wg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ql),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Tg.getNormalMatrix(e),i=this.coplanarPoint(Ql).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new vn,Ag=new Ge(.5,.5),Ea=new D,Tr=class{constructor(e=new Ut,t=new Ut,n=new Ut,i=new Ut,r=new Ut,o=new Ut){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],b=r[9],m=r[10],p=r[11],v=r[12],_=r[13],x=r[14],M=r[15];if(i[0].setComponents(l-o,d-u,p-g,M-v).normalize(),i[1].setComponents(l+o,d+u,p+g,M+v).normalize(),i[2].setComponents(l+a,d+h,p+b,M+_).normalize(),i[3].setComponents(l-a,d-h,p-b,M-_).normalize(),n)i[4].setComponents(c,f,m,x).normalize(),i[5].setComponents(l-c,d-f,p-m,M-x).normalize();else if(i[4].setComponents(l-c,d-f,p-m,M-x).normalize(),t===ii)i[5].setComponents(l+c,d+f,p+m,M+x).normalize();else if(t===bo)i[5].setComponents(c,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);let t=Ag.distanceTo(e.center);return vs.radius=.7071067811865476+t,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ea.x=i.normal.x>0?e.max.x:e.min.x,Ea.y=i.normal.y>0?e.max.y:e.min.y,Ea.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ar=class extends Pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ha=new D,Ga=new D,Lf=new Ye,uo=new jn,Ca=new vn,eu=new D,Nf=new D,Is=class extends yt{constructor(e=new jt,t=new Ar){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ha.fromBufferAttribute(t,i-1),Ga.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ha.distanceTo(Ga);e.setAttribute("lineDistance",new Tn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(i),Ca.radius+=r,e.ray.intersectsSphere(Ca)===!1)return;Lf.copy(i).invert(),uo.copy(e.ray).applyMatrix4(Lf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let b=d,m=g-1;b<m;b+=l){let p=u.getX(b),v=u.getX(b+1),_=Ra(this,e,uo,c,p,v,b);_&&t.push(_)}if(this.isLineLoop){let b=u.getX(g-1),m=u.getX(d),p=Ra(this,e,uo,c,b,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let b=d,m=g-1;b<m;b+=l){let p=Ra(this,e,uo,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){let b=Ra(this,e,uo,c,g-1,d,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ra(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Ha.fromBufferAttribute(a,i),Ga.fromBufferAttribute(a,r),t.distanceSqToSegment(Ha,Ga,eu,Nf)>n)return;eu.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(eu);if(!(l<e.near||l>e.far))return{distance:l,point:Nf.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Ff=new D,Uf=new D,To=class extends Is{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Ff.fromBufferAttribute(t,i),Uf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ff.distanceTo(Uf);e.setAttribute("lineDistance",new Tn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ao=class extends Is{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},is=class extends Pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Of=new Ye,au=new jn,Pa=new vn,Ia=new D,Ds=class extends yt{constructor(e=new jt,t=new is){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(i),Pa.radius+=r,e.ray.intersectsSphere(Pa)===!1)return;Of.copy(i).invert(),au.copy(e.ray).applyMatrix4(Of);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,b=d;g<b;g++){let m=l.getX(g);Ia.fromBufferAttribute(h,m),Bf(Ia,m,c,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,b=d;g<b;g++)Ia.fromBufferAttribute(h,g),Bf(Ia,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bf(s,e,t,n,i,r,o){let a=au.distanceSqToPoint(s);if(a<t){let c=new D;au.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ls=class extends en{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Eo=class extends en{constructor(e,t,n=os,i,r,o,a=un,c=un,l,u=gr,h=1){if(u!==gr&&u!==Dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _r(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Co=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Fi=class s extends jt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=e/a,f=t/c,d=[],g=[],b=[],m=[];for(let p=0;p<u;p++){let v=p*f-o;for(let _=0;_<l;_++){let x=_*h-r;g.push(x,-v,0),b.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let _=v+l*p,x=v+l*(p+1),M=v+1+l*(p+1),S=v+1+l*p;d.push(_,x,S),d.push(x,M,S)}this.setIndex(d),this.setAttribute("position",new Tn(g,3)),this.setAttribute("normal",new Tn(b,3)),this.setAttribute("uv",new Tn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ui=class extends Pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cu,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dn=class extends Ui{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Wa=class extends Pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xa=class extends Pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Da(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Eg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Cg(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function kf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Bd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Oi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qa=class extends Oi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ss,endingEnd:Ss}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ws:r=e,a=2*t-n;break;case mo:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ws:o=e,c=2*n-t;break;case mo:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),b=g*g,m=b*g,p=-f*m+2*f*b-f*g,v=(1+f)*m+(-1.5-2*f)*b+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*b+.5*g,x=d*m-d*b;for(let M=0;M!==a;++M)r[M]=p*o[u+M]+v*o[l+M]+_*o[c+M]+x*o[h+M];return r}},Ro=class extends Oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},ja=class extends Oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ln=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Da(t,this.TimeBufferType),this.values=Da(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Da(e.times,Array),values:Da(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Es:t=this.InterpolantFactoryMethodDiscrete;break;case Cs:t=this.InterpolantFactoryMethodLinear;break;case Na:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Es;case this.InterpolantFactoryMethodLinear:return Cs;case this.InterpolantFactoryMethodSmooth:return Na}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Eg(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Na,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let b=t[h+g];if(b!==t[f+g]||b!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Cs;var Bi=class extends Ln{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Es;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends Ln{constructor(e,t,n,i){super(e,t,n,i)}};Po.prototype.ValueTypeName="color";var xi=class extends Ln{constructor(e,t,n,i){super(e,t,n,i)}};xi.prototype.ValueTypeName="number";var Ya=class extends Oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let u=l+a;l!==u;l+=4)qt.slerpFlat(r,0,o,l-a,o,l,c);return r}},_i=class extends Ln{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}};_i.prototype.ValueTypeName="quaternion";_i.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends Ln{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Es;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends Ln{constructor(e,t,n,i){super(e,t,n,i)}};yi.prototype.ValueTypeName="vector";var Ns=class{constructor(e="",t=-1,n=[],i=qc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=si(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Pg(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Ln.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=Cg(c);c=kf(c,1,u),l=kf(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new xi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,g,b){if(d.length!==0){let m=[],p=[];Bd(d,m,p,g),m.length!==0&&b.push(new h(f,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let b=0;b<f[g].morphTargets.length;b++)d[f[g].morphTargets[b]]=-1;for(let b in d){let m=[],p=[];for(let v=0;v!==f[g].morphTargets.length;++v){let _=f[g];m.push(_.time),p.push(_.morphTarget===b?1:0)}i.push(new xi(".morphTargetInfluence["+b+"]",m,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";n(yi,d+".position",f,"pos",i),n(_i,d+".quaternion",f,"rot",i),n(yi,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Rg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xi;case"vector":case"vector2":case"vector3":case"vector4":return yi;case"color":return Po;case"quaternion":return _i;case"bool":case"boolean":return Bi;case"string":return ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Pg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Rg(s.type);if(s.times===void 0){let t=[],n=[];Bd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var mi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Ka=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Go=new Ka,vi=class{constructor(e){this.manager=e!==void 0?e:Go,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Di={},cu=class extends Error{constructor(e,t){super(e),this.response=t}},Er=class extends vi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=mi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Di[e]!==void 0){Di[e].push({onLoad:t,onProgress:n,onError:i});return}Di[e]=[],Di[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Di[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,b=0,m=new ReadableStream({start(p){v();function v(){h.read().then(({done:_,value:x})=>{if(_)p.close();else{b+=x.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:d});for(let S=0,y=u.length;S<y;S++){let I=u[S];I.onProgress&&I.onProgress(M)}p.enqueue(x),v()}},_=>{p.error(_)})}}});return new Response(m)}else throw new cu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{mi.add(`file:${e}`,l);let u=Di[e];delete Di[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=Di[e];if(u===void 0)throw this.manager.itemError(e),l;delete Di[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var hr=new WeakMap,Za=class extends vi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=mi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=hr.get(o);h===void 0&&(h=[],hr.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=br("img");function c(){u(),t&&t(this);let h=hr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}hr.delete(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),mi.remove(`image:${e}`);let f=hr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}hr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),mi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Fs=class extends vi{constructor(e){super(e)}load(e,t,n,i){let r=new en,o=new Za(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Us=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Io=class extends Us{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},tu=new Ye,zf=new D,Vf=new D,Do=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tr,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;zf.setFromMatrixPosition(e.matrixWorld),t.position.copy(zf),Vf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vf),t.updateMatrixWorld(),tu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},lu=class extends Do{constructor(){super(new Et(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Rs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Lo=class extends Us{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new lu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Hf=new Ye,ho=new D,nu=new D,uu=class extends Do{constructor(){super(new Et(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ge(4,2),this._viewportCount=6,this._viewports=[new mt(2,1,1,1),new mt(0,1,1,1),new mt(3,1,1,1),new mt(1,1,1,1),new mt(3,0,1,1),new mt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ho.setFromMatrixPosition(e.matrixWorld),n.position.copy(ho),nu.copy(n.position),nu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(nu),n.updateMatrixWorld(),i.makeTranslation(-ho.x,-ho.y,-ho.z),Hf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hf,n.coordinateSystem,n.reversedDepth)}},zi=class extends Us{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new uu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Os=class extends vo{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hu=class extends Do{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bs=class extends Us{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new hu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Vi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var iu=new WeakMap,No=class extends vi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=mi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(iu.has(o)===!0)i&&i(iu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return mi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),iu.set(c,l),mi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});mi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ja=class extends Et{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var $a=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){qt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;qt.multiplyQuaternionsFlat(e,o,e,t,e,n),qt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Nu="\\[\\]\\.:\\/",Ig=new RegExp("["+Nu+"]","g"),Fu="[^"+Nu+"]",Dg="[^"+Nu.replace("\\.","")+"]",Lg=/((?:WC+[\/:])*)/.source.replace("WC",Fu),Ng=/(WCOD+)?/.source.replace("WCOD",Dg),Fg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fu),Ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fu),Og=new RegExp("^"+Lg+Ng+Fg+Ug+"$"),Bg=["material","materials","bones","map"],fu=class{constructor(e,t,n){let i=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ig,"")}static parseTrackName(e){let t=Og.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Bg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=fu;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qa=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Ss,endingEnd:Ss};for(let l=0;l!==o;++l){let u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Md,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case wd:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case qc:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===Sd;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===vd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=ws,i.endingEnd=ws):(e?i.endingStart=this.zeroSlopeAtStart?ws:Ss:i.endingStart=mo,t?i.endingEnd=this.zeroSlopeAtEnd?ws:Ss:i.endingEnd=mo)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},kg=new Float32Array(1),Fo=class extends oi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){let f=i[h],d=f.name,g=u[d];if(g!==void 0)++g.referenceCount,o[h]=g;else{if(g=o[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,d));continue}let b=t&&t._propertyBindings[h].binding.parsedPath;g=new $a(At.create(n,d,b),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,d),o[h]=g}a[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ro(new Float32Array(2),new Float32Array(2),1,kg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?Ns.findByName(i,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=qc),c!==void 0){let h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let u=new Qa(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Ns.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Gf=new Ye,Hi=class{constructor(e,t,n=0,i=1/0){this.ray=new jn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Gf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gf),this}intersectObject(e,t=!0,n=[]){return du(e,this,n,t),n.sort(Wf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)du(e[i],this,n,t);return n.sort(Wf),n}};function Wf(s,e){return s.distance-e.distance}function du(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)du(r[o],e,t,!0)}}var Cr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=rt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(rt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Xf=new D,La=new D,fr=new D,dr=new D,su=new D,zg=new D,Vg=new D,dn=class{constructor(e=new D,t=new D){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Xf.subVectors(e,this.start),La.subVectors(this.end,this.start);let n=La.dot(La),r=La.dot(Xf)/n;return t&&(r=rt(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=zg,n=Vg){let i=10000000000000001e-32,r,o,a=this.start,c=e.start,l=this.end,u=e.end;fr.subVectors(l,a),dr.subVectors(u,c),su.subVectors(a,c);let h=fr.dot(fr),f=dr.dot(dr),d=dr.dot(su);if(h<=i&&f<=i)return t.copy(a),n.copy(c),t.sub(n),t.dot(t);if(h<=i)r=0,o=d/f,o=rt(o,0,1);else{let g=fr.dot(su);if(f<=i)o=0,r=rt(-g/h,0,1);else{let b=fr.dot(dr),m=h*f-b*b;m!==0?r=rt((b*d-g*f)/m,0,1):r=0,o=(b*r+d)/f,o<0?(o=0,r=rt(-g/h,0,1)):o>1&&(o=1,r=rt((b-g)/h,0,1))}}return t.copy(a).add(fr.multiplyScalar(r)),n.copy(c).add(dr.multiplyScalar(o)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Uo=class extends oi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Uu(s,e,t,n){let i=Hg(n);switch(t){case Tu:return s*e;case li:return s*e/i.components*i.byteLength;case mc:return s*e/i.components*i.byteLength;case Lr:return s*e*2/i.components*i.byteLength;case gc:return s*e*2/i.components*i.byteLength;case Au:return s*e*3/i.components*i.byteLength;case Hn:return s*e*4/i.components*i.byteLength;case bc:return s*e*4/i.components*i.byteLength;case Bo:case ko:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case zo:case Vo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _c:case vc:return Math.max(s,16)*Math.max(e,8)/4;case xc:case yc:return Math.max(s,8)*Math.max(e,8)/2;case Mc:case Sc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case wc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Oc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case kc:case zc:case Vc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Hc:case Gc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Wc:case Xc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hg(s){switch(s){case ci:case vu:return{byteLength:1,components:1};case Pr:case Mu:case Kn:return{byteLength:2,components:1};case dc:case pc:return{byteLength:2,components:4};case os:case fc:case Yn:return{byteLength:4,components:1};case Su:case wu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function cp(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Gg(s){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],b=h[d];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++f,h[f]=b)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let b=h[d];s.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Wg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xg=`#ifdef USE_ALPHAHASH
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
#endif`,qg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zg=`#ifdef USE_AOMAP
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
#endif`,Jg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$g=`#ifdef USE_BATCHING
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
#endif`,Qg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,t0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,n0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,i0=`#ifdef USE_IRIDESCENCE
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
#endif`,s0=`#ifdef USE_BUMPMAP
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
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,u0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,f0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,d0=`#define PI 3.141592653589793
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
} // validated`,p0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,m0=`vec3 transformedNormal = objectNormal;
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
#endif`,g0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",v0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I0=`#ifdef USE_GRADIENTMAP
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
}`,D0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F0=`uniform bool receiveShadow;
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
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,O0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V0=`PhysicalMaterial material;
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
#endif`,H0=`struct PhysicalMaterial {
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
}`,G0=`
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
#endif`,W0=`#if defined( RE_IndirectDiffuse )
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
#endif`,X0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Z0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,J0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Q0=`#if defined( USE_POINTS_UV )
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
#endif`,eb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ib=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rb=`#ifdef USE_MORPHTARGETS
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
#endif`,ob=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ab=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ub=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fb=`#ifdef USE_NORMALMAP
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
#endif`,db=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_b=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ab=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cb=`float getShadowMask() {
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
}`,Rb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pb=`#ifdef USE_SKINNING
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
#endif`,Ib=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Db=`#ifdef USE_SKINNING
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
#endif`,Lb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ub=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ob=`#ifdef USE_TRANSMISSION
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
#endif`,Bb=`#ifdef USE_TRANSMISSION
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
#endif`,kb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wb=`uniform sampler2D t2D;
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
}`,Xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kb=`#include <common>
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
}`,Zb=`#if DEPTH_PACKING == 3200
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
}`,Jb=`#define DISTANCE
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
}`,$b=`#define DISTANCE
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
}`,Qb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`uniform float scale;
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#include <common>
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#define LAMBERT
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
}`,ox=`#define LAMBERT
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
}`,ax=`#define MATCAP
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
}`,cx=`#define MATCAP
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
}`,lx=`#define NORMAL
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
}`,ux=`#define NORMAL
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
}`,hx=`#define PHONG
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
}`,fx=`#define PHONG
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
}`,dx=`#define STANDARD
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
}`,px=`#define STANDARD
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
}`,mx=`#define TOON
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
}`,gx=`#define TOON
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
}`,bx=`uniform float size;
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
}`,xx=`uniform vec3 diffuse;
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
}`,_x=`#include <common>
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
}`,yx=`uniform vec3 color;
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
}`,vx=`uniform float rotation;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Wg,alphahash_pars_fragment:Xg,alphamap_fragment:qg,alphamap_pars_fragment:jg,alphatest_fragment:Yg,alphatest_pars_fragment:Kg,aomap_fragment:Zg,aomap_pars_fragment:Jg,batching_pars_vertex:$g,batching_vertex:Qg,begin_vertex:e0,beginnormal_vertex:t0,bsdfs:n0,iridescence_fragment:i0,bumpmap_pars_fragment:s0,clipping_planes_fragment:r0,clipping_planes_pars_fragment:o0,clipping_planes_pars_vertex:a0,clipping_planes_vertex:c0,color_fragment:l0,color_pars_fragment:u0,color_pars_vertex:h0,color_vertex:f0,common:d0,cube_uv_reflection_fragment:p0,defaultnormal_vertex:m0,displacementmap_pars_vertex:g0,displacementmap_vertex:b0,emissivemap_fragment:x0,emissivemap_pars_fragment:_0,colorspace_fragment:y0,colorspace_pars_fragment:v0,envmap_fragment:M0,envmap_common_pars_fragment:S0,envmap_pars_fragment:w0,envmap_pars_vertex:T0,envmap_physical_pars_fragment:U0,envmap_vertex:A0,fog_vertex:E0,fog_pars_vertex:C0,fog_fragment:R0,fog_pars_fragment:P0,gradientmap_pars_fragment:I0,lightmap_pars_fragment:D0,lights_lambert_fragment:L0,lights_lambert_pars_fragment:N0,lights_pars_begin:F0,lights_toon_fragment:O0,lights_toon_pars_fragment:B0,lights_phong_fragment:k0,lights_phong_pars_fragment:z0,lights_physical_fragment:V0,lights_physical_pars_fragment:H0,lights_fragment_begin:G0,lights_fragment_maps:W0,lights_fragment_end:X0,logdepthbuf_fragment:q0,logdepthbuf_pars_fragment:j0,logdepthbuf_pars_vertex:Y0,logdepthbuf_vertex:K0,map_fragment:Z0,map_pars_fragment:J0,map_particle_fragment:$0,map_particle_pars_fragment:Q0,metalnessmap_fragment:eb,metalnessmap_pars_fragment:tb,morphinstance_vertex:nb,morphcolor_vertex:ib,morphnormal_vertex:sb,morphtarget_pars_vertex:rb,morphtarget_vertex:ob,normal_fragment_begin:ab,normal_fragment_maps:cb,normal_pars_fragment:lb,normal_pars_vertex:ub,normal_vertex:hb,normalmap_pars_fragment:fb,clearcoat_normal_fragment_begin:db,clearcoat_normal_fragment_maps:pb,clearcoat_pars_fragment:mb,iridescence_pars_fragment:gb,opaque_fragment:bb,packing:xb,premultiplied_alpha_fragment:_b,project_vertex:yb,dithering_fragment:vb,dithering_pars_fragment:Mb,roughnessmap_fragment:Sb,roughnessmap_pars_fragment:wb,shadowmap_pars_fragment:Tb,shadowmap_pars_vertex:Ab,shadowmap_vertex:Eb,shadowmask_pars_fragment:Cb,skinbase_vertex:Rb,skinning_pars_vertex:Pb,skinning_vertex:Ib,skinnormal_vertex:Db,specularmap_fragment:Lb,specularmap_pars_fragment:Nb,tonemapping_fragment:Fb,tonemapping_pars_fragment:Ub,transmission_fragment:Ob,transmission_pars_fragment:Bb,uv_pars_fragment:kb,uv_pars_vertex:zb,uv_vertex:Vb,worldpos_vertex:Hb,background_vert:Gb,background_frag:Wb,backgroundCube_vert:Xb,backgroundCube_frag:qb,cube_vert:jb,cube_frag:Yb,depth_vert:Kb,depth_frag:Zb,distanceRGBA_vert:Jb,distanceRGBA_frag:$b,equirect_vert:Qb,equirect_frag:ex,linedashed_vert:tx,linedashed_frag:nx,meshbasic_vert:ix,meshbasic_frag:sx,meshlambert_vert:rx,meshlambert_frag:ox,meshmatcap_vert:ax,meshmatcap_frag:cx,meshnormal_vert:lx,meshnormal_frag:ux,meshphong_vert:hx,meshphong_frag:fx,meshphysical_vert:dx,meshphysical_frag:px,meshtoon_vert:mx,meshtoon_frag:gx,points_vert:bx,points_frag:xx,shadow_vert:_x,shadow_frag:yx,sprite_vert:vx,sprite_frag:Mx},Oe={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Si={basic:{uniforms:Mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new je(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Mn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Mn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new je(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Mn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Mn([Oe.points,Oe.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Mn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Mn([Oe.common,Oe.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Mn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Mn([Oe.sprite,Oe.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:Mn([Oe.common,Oe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:Mn([Oe.lights,Oe.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Si.physical={uniforms:Mn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Yc={r:0,b:0,g:0},Gs=new ai,Sx=new Ye;function wx(s,e,t,n,i,r,o){let a=new je(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function b(_){let x=!1,M=g(_);M===null?p(a,c):M&&M.isColor&&(p(M,1),x=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,x){let M=g(x);M&&(M.isCubeTexture||M.mapping===Oo)?(u===void 0&&(u=new Lt(new gi(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:Hs(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,y,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Gs.copy(x.backgroundRotation),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(Gs)),u.material.toneMapped=ft.getTransfer(M.colorSpace)!==Mt,(h!==M||f!==M.version||d!==s.toneMapping)&&(u.material.needsUpdate=!0,h=M,f=M.version,d=s.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Lt(new Fi(2,2),new Vn({name:"BackgroundMaterial",uniforms:Hs(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ft.getTransfer(M.colorSpace)!==Mt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,d=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,x){_.getRGB(Yc,Lu(s)),n.buffers.color.setClear(Yc.r,Yc.g,Yc.b,x,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:b,addToRenderList:m,dispose:v}}function Tx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(w,R,N,L,U){let B=!1,V=h(L,N,R);r!==V&&(r=V,l(r.object)),B=d(w,L,N,U),B&&g(w,L,N,U),U!==null&&e.update(U,s.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,x(w,R,N,L),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return s.createVertexArray()}function l(w){return s.bindVertexArray(w)}function u(w){return s.deleteVertexArray(w)}function h(w,R,N){let L=N.wireframe===!0,U=n[w.id];U===void 0&&(U={},n[w.id]=U);let B=U[R.id];B===void 0&&(B={},U[R.id]=B);let V=B[L];return V===void 0&&(V=f(c()),B[L]=V),V}function f(w){let R=[],N=[],L=[];for(let U=0;U<t;U++)R[U]=0,N[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:L,object:w,attributes:{},index:null}}function d(w,R,N,L){let U=r.attributes,B=R.attributes,V=0,F=N.getAttributes();for(let O in F)if(F[O].location>=0){let ee=U[O],K=B[O];if(K===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(K=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(K=w.instanceColor)),ee===void 0||ee.attribute!==K||K&&ee.data!==K.data)return!0;V++}return r.attributesNum!==V||r.index!==L}function g(w,R,N,L){let U={},B=R.attributes,V=0,F=N.getAttributes();for(let O in F)if(F[O].location>=0){let ee=B[O];ee===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(ee=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(ee=w.instanceColor));let K={};K.attribute=ee,ee&&ee.data&&(K.data=ee.data),U[O]=K,V++}r.attributes=U,r.attributesNum=V,r.index=L}function b(){let w=r.newAttributes;for(let R=0,N=w.length;R<N;R++)w[R]=0}function m(w){p(w,0)}function p(w,R){let N=r.newAttributes,L=r.enabledAttributes,U=r.attributeDivisors;N[w]=1,L[w]===0&&(s.enableVertexAttribArray(w),L[w]=1),U[w]!==R&&(s.vertexAttribDivisor(w,R),U[w]=R)}function v(){let w=r.newAttributes,R=r.enabledAttributes;for(let N=0,L=R.length;N<L;N++)R[N]!==w[N]&&(s.disableVertexAttribArray(N),R[N]=0)}function _(w,R,N,L,U,B,V){V===!0?s.vertexAttribIPointer(w,R,N,U,B):s.vertexAttribPointer(w,R,N,L,U,B)}function x(w,R,N,L){b();let U=L.attributes,B=N.getAttributes(),V=R.defaultAttributeValues;for(let F in B){let O=B[F];if(O.location>=0){let H=U[F];if(H===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(H=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(H=w.instanceColor)),H!==void 0){let ee=H.normalized,K=H.itemSize,ge=e.get(H);if(ge===void 0)continue;let Pe=ge.buffer,Be=ge.type,pe=ge.bytesPerElement,Z=Be===s.INT||Be===s.UNSIGNED_INT||H.gpuType===fc;if(H.isInterleavedBufferAttribute){let se=H.data,ue=se.stride,Se=H.offset;if(se.isInstancedInterleavedBuffer){for(let we=0;we<O.locationSize;we++)p(O.location+we,se.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let we=0;we<O.locationSize;we++)m(O.location+we);s.bindBuffer(s.ARRAY_BUFFER,Pe);for(let we=0;we<O.locationSize;we++)_(O.location+we,K/O.locationSize,Be,ee,ue*pe,(Se+K/O.locationSize*we)*pe,Z)}else{if(H.isInstancedBufferAttribute){for(let se=0;se<O.locationSize;se++)p(O.location+se,H.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let se=0;se<O.locationSize;se++)m(O.location+se);s.bindBuffer(s.ARRAY_BUFFER,Pe);for(let se=0;se<O.locationSize;se++)_(O.location+se,K/O.locationSize,Be,ee,K*pe,K/O.locationSize*se*pe,Z)}}else if(V!==void 0){let ee=V[F];if(ee!==void 0)switch(ee.length){case 2:s.vertexAttrib2fv(O.location,ee);break;case 3:s.vertexAttrib3fv(O.location,ee);break;case 4:s.vertexAttrib4fv(O.location,ee);break;default:s.vertexAttrib1fv(O.location,ee)}}}}v()}function M(){I();for(let w in n){let R=n[w];for(let N in R){let L=R[N];for(let U in L)u(L[U].object),delete L[U];delete R[N]}delete n[w]}}function S(w){if(n[w.id]===void 0)return;let R=n[w.id];for(let N in R){let L=R[N];for(let U in L)u(L[U].object),delete L[U];delete R[N]}delete n[w.id]}function y(w){for(let R in n){let N=n[R];if(N[w.id]===void 0)continue;let L=N[w.id];for(let U in L)u(L[U].object),delete L[U];delete N[w.id]}}function I(){T(),o=!0,r!==i&&(r=i,l(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:y,initAttributes:b,enableAttribute:m,disableUnusedAttributes:v}}function Ax(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let b=0;b<h;b++)g+=u[b]*f[b];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ex(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(y){return!(y!==Hn&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let I=y===Kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==ci&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==Yn&&!I)}function c(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:M,maxSamples:S}}function Cx(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Ut,a=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,b=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?u(null):l();else{let v=r?0:n,_=v*4,x=p.clippingState||null;c.value=x,x=u(g,f,_,d);for(let M=0;M!==_;++M)x[M]=t[M];p.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let b=h!==null?h.length:0,m=null;if(b!==0){if(m=c.value,g!==!0||m===null){let p=d+b*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,x=d;_!==b;++_,x+=4)o.copy(h[_]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function Rx(s){let e=new WeakMap;function t(o,a){return a===lc?o.mapping=ks:a===uc&&(o.mapping=zs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===lc||a===uc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Va(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ur=4,kd=[.125,.215,.35,.446,.526,.582],qs=20,Ou=new Os,zd=new je,Bu=null,ku=0,zu=0,Vu=!1,Xs=(1+Math.sqrt(5))/2,Fr=1/Xs,Vd=[new D(-Xs,Fr,0),new D(Xs,Fr,0),new D(-Fr,0,Xs),new D(Fr,0,Xs),new D(0,Xs,-Fr),new D(0,Xs,Fr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Px=new D,Br=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Px}=r;Bu=this._renderer.getRenderTarget(),ku=this._renderer.getActiveCubeFace(),zu=this._renderer.getActiveMipmapLevel(),Vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bu,ku,zu),this._renderer.xr.enabled=Vu,e.scissorTest=!1,Kc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ks||e.mapping===zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bu=this._renderer.getRenderTarget(),ku=this._renderer.getActiveCubeFace(),zu=this._renderer.getActiveMipmapLevel(),Vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:wt,minFilter:wt,generateMipmaps:!1,type:Kn,format:Hn,colorSpace:hn,depthBuffer:!1},i=Hd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ix(r)),this._blurMaterial=Dx(r,e,t)}return i}_compileMaterial(e){let t=new Lt(this._lodPlanes[0],e);this._renderer.compile(t,Ou)}_sceneToCubeUV(e,t,n,i,r){let c=new Et(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(zd),h.toneMapping=Wi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let b=new fn({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new Lt(new gi,b),p=!1,v=e.background;v?v.isColor&&(b.color.copy(v),e.background=null,p=!0):(b.color.copy(zd),p=!0);for(let _=0;_<6;_++){let x=_%3;x===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[_],r.y,r.z)):x===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[_]));let M=this._cubeSize;Kc(i,x*M,_>2?M:0,M,M),h.setRenderTarget(i),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ks||e.mapping===zs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gd());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Kc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ou)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Vd[(i-r-1)%Vd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Lt(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*qs-1),b=r/g,m=isFinite(r)?1+Math.floor(u*b):qs;m>qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qs}`);let p=[],v=0;for(let y=0;y<qs;++y){let I=y/b,T=Math.exp(-I*I/2);p.push(T),y===0?v+=T:y<m&&(v+=2*T)}for(let y=0;y<p.length;y++)p[y]=p[y]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let x=this._sizeLods[i],M=3*x*(i>_-Ur?i-_+Ur:0),S=4*(this._cubeSize-x);Kc(t,M,S,3*x,2*x),c.setRenderTarget(t),c.render(h,Ou)}};function Ix(s){let e=[],t=[],n=[],i=s,r=s-Ur+1+kd.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Ur?c=kd[o-s+Ur-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,b=3,m=2,p=1,v=new Float32Array(b*g*d),_=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let S=0;S<d;S++){let y=S%3*2/3-1,I=S>2?0:-1,T=[y,I,0,y+2/3,I,0,y+2/3,I+1,0,y,I,0,y+2/3,I+1,0,y,I+1,0];v.set(T,b*g*S),_.set(f,m*g*S);let w=[S,S,S,S,S,S];x.set(w,p*g*S)}let M=new jt;M.setAttribute("position",new St(v,b)),M.setAttribute("uv",new St(_,m)),M.setAttribute("faceIndex",new St(x,p)),e.push(M),i>Ur&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Hd(s,e,t){let n=new yn(s,e,t);return n.texture.mapping=Oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Kc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Dx(s,e,t){let n=new Float32Array(qs),i=new D(0,1,0);return new Vn({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ju(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Gd(){return new Vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ju(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Wd(){return new Vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ju(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Ju(){return`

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
	`}function Lx(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===lc||c===uc,u=c===ks||c===zs;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Br(s)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new Br(s)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Nx(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&xr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Fx(s,e,t,n){let i={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,g=h.attributes.position,b=0;if(d!==null){let v=d.array;b=d.version;for(let _=0,x=v.length;_<x;_+=3){let M=v[_+0],S=v[_+1],y=v[_+2];f.push(M,S,S,y,y,M)}}else if(g!==void 0){let v=g.array;b=g.version;for(let _=0,x=v.length/3-1;_<x;_+=3){let M=_+0,S=_+1,y=_+2;f.push(M,S,S,y,y,M)}}else return;let m=new(Du(f)?yo:_o)(f,1);m.version=b;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Ux(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,b){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],b[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,b,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*b[v];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Ox(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Bx(s,e,t){let n=new WeakMap,i=new mt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let T=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),b===!0&&(_=3);let x=a.attributes.position.count*_,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*M*4*h),y=new xo(S,x,M,h);y.type=Yn,y.needsUpdate=!0;let I=_*4;for(let w=0;w<h;w++){let R=m[w],N=p[w],L=v[w],U=x*M*4*w;for(let B=0;B<R.count;B++){let V=B*I;d===!0&&(i.fromBufferAttribute(R,B),S[U+V+0]=i.x,S[U+V+1]=i.y,S[U+V+2]=i.z,S[U+V+3]=0),g===!0&&(i.fromBufferAttribute(N,B),S[U+V+4]=i.x,S[U+V+5]=i.y,S[U+V+6]=i.z,S[U+V+7]=0),b===!0&&(i.fromBufferAttribute(L,B),S[U+V+8]=i.x,S[U+V+9]=i.y,S[U+V+10]=i.z,S[U+V+11]=L.itemSize===4?i.w:1)}}f={count:h,texture:y,size:new Ge(x,M)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let b=0;b<l.length;b++)d+=l[b];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function kx(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return h}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var lp=new en,Xd=new Eo(1,1),up=new xo,hp=new Ni,fp=new Mo,qd=[],jd=[],Yd=new Float32Array(16),Kd=new Float32Array(9),Zd=new Float32Array(4);function kr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=qd[i];if(r===void 0&&(r=new Float32Array(i),qd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function nn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function sn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Qc(s,e){let t=jd[e];t===void 0&&(t=new Int32Array(e),jd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function zx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Vx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2fv(this.addr,e),sn(t,e)}}function Hx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;s.uniform3fv(this.addr,e),sn(t,e)}}function Gx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4fv(this.addr,e),sn(t,e)}}function Wx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Zd.set(n),s.uniformMatrix2fv(this.addr,!1,Zd),sn(t,n)}}function Xx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Kd.set(n),s.uniformMatrix3fv(this.addr,!1,Kd),sn(t,n)}}function qx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Yd.set(n),s.uniformMatrix4fv(this.addr,!1,Yd),sn(t,n)}}function jx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Yx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2iv(this.addr,e),sn(t,e)}}function Kx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;s.uniform3iv(this.addr,e),sn(t,e)}}function Zx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4iv(this.addr,e),sn(t,e)}}function Jx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function $x(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2uiv(this.addr,e),sn(t,e)}}function Qx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;s.uniform3uiv(this.addr,e),sn(t,e)}}function e_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4uiv(this.addr,e),sn(t,e)}}function t_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Xd.compareFunction=Ru,r=Xd):r=lp,t.setTexture2D(e||r,i)}function n_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||hp,i)}function i_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||fp,i)}function s_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||up,i)}function r_(s){switch(s){case 5126:return zx;case 35664:return Vx;case 35665:return Hx;case 35666:return Gx;case 35674:return Wx;case 35675:return Xx;case 35676:return qx;case 5124:case 35670:return jx;case 35667:case 35671:return Yx;case 35668:case 35672:return Kx;case 35669:case 35673:return Zx;case 5125:return Jx;case 36294:return $x;case 36295:return Qx;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return s_}}function o_(s,e){s.uniform1fv(this.addr,e)}function a_(s,e){let t=kr(e,this.size,2);s.uniform2fv(this.addr,t)}function c_(s,e){let t=kr(e,this.size,3);s.uniform3fv(this.addr,t)}function l_(s,e){let t=kr(e,this.size,4);s.uniform4fv(this.addr,t)}function u_(s,e){let t=kr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function h_(s,e){let t=kr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function f_(s,e){let t=kr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function d_(s,e){s.uniform1iv(this.addr,e)}function p_(s,e){s.uniform2iv(this.addr,e)}function m_(s,e){s.uniform3iv(this.addr,e)}function g_(s,e){s.uniform4iv(this.addr,e)}function b_(s,e){s.uniform1uiv(this.addr,e)}function x_(s,e){s.uniform2uiv(this.addr,e)}function __(s,e){s.uniform3uiv(this.addr,e)}function y_(s,e){s.uniform4uiv(this.addr,e)}function v_(s,e,t){let n=this.cache,i=e.length,r=Qc(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||lp,r[o])}function M_(s,e,t){let n=this.cache,i=e.length,r=Qc(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||hp,r[o])}function S_(s,e,t){let n=this.cache,i=e.length,r=Qc(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||fp,r[o])}function w_(s,e,t){let n=this.cache,i=e.length,r=Qc(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||up,r[o])}function T_(s){switch(s){case 5126:return o_;case 35664:return a_;case 35665:return c_;case 35666:return l_;case 35674:return u_;case 35675:return h_;case 35676:return f_;case 5124:case 35670:return d_;case 35667:case 35671:return p_;case 35668:case 35672:return m_;case 35669:case 35673:return g_;case 5125:return b_;case 36294:return x_;case 36295:return __;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return w_}}var Gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=r_(t.type)}},Wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=T_(t.type)}},Xu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Hu=/(\w+)(\])?(\[|\.)?/g;function Jd(s,e){s.seq.push(e),s.map[e.id]=e}function A_(s,e,t){let n=s.name,i=n.length;for(Hu.lastIndex=0;;){let r=Hu.exec(n),o=Hu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Jd(t,l===void 0?new Gu(a,s,e):new Wu(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new Xu(a),Jd(t,h)),t=h}}}var Or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);A_(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function $d(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var E_=37297,C_=0;function R_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Qd=new at;function P_(s){ft._getMatrix(Qd,ft.workingColorSpace,s);let e=`mat3( ${Qd.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(s)){case go:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function ep(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+R_(s.getShaderSource(e),a)}else return r}function I_(s,e){let t=P_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function D_(s,e){let t;switch(e){case pd:t="Linear";break;case md:t="Reinhard";break;case gd:t="Cineon";break;case bd:t="ACESFilmic";break;case cc:t="AgX";break;case _d:t="Neutral";break;case xd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zc=new D;function L_(){ft.getLuminanceCoefficients(Zc);let s=Zc.x.toFixed(4),e=Zc.y.toFixed(4),t=Zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function F_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function U_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Wo(s){return s!==""}function tp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function np(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var O_=/^[ \t]*#include +<([\w\d./]+)>/gm;function qu(s){return s.replace(O_,k_)}var B_=new Map;function k_(s,e){let t=ct[e];if(t===void 0){let n=B_.get(e);if(n!==void 0)t=ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return qu(t)}var z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ip(s){return s.replace(z_,V_)}function V_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function sp(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function H_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===mu?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ec?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Mi&&(e="SHADOWMAP_TYPE_VSM"),e}function G_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ks:case zs:e="ENVMAP_TYPE_CUBE";break;case Oo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function W_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case zs:e="ENVMAP_MODE_REFRACTION";break}return e}function X_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case _u:e="ENVMAP_BLENDING_MULTIPLY";break;case fd:e="ENVMAP_BLENDING_MIX";break;case dd:e="ENVMAP_BLENDING_ADD";break}return e}function q_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function j_(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=H_(t),l=G_(t),u=W_(t),h=X_(t),f=q_(t),d=N_(t),g=F_(r),b=i.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wo).join(`
`),p.length>0&&(p+=`
`)):(m=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),p=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?ct.tonemapping_pars_fragment:"",t.toneMapping!==Wi?D_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,I_("linearToOutputTexel",t.outputColorSpace),L_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wo).join(`
`)),o=qu(o),o=tp(o,t),o=np(o,t),a=qu(a),a=tp(a,t),a=np(a,t),o=ip(o),a=ip(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=v+m+o,x=v+p+a,M=$d(i,i.VERTEX_SHADER,_),S=$d(i,i.FRAGMENT_SHADER,x);i.attachShader(b,M),i.attachShader(b,S),t.index0AttributeName!==void 0?i.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(b,0,"position"),i.linkProgram(b);function y(R){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(b)||"",L=i.getShaderInfoLog(M)||"",U=i.getShaderInfoLog(S)||"",B=N.trim(),V=L.trim(),F=U.trim(),O=!0,H=!0;if(i.getProgramParameter(b,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,b,M,S);else{let ee=ep(i,M,"vertex"),K=ep(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(b,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+ee+`
`+K)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(V===""||F==="")&&(H=!1);H&&(R.diagnostics={runnable:O,programLog:B,vertexShader:{log:V,prefix:m},fragmentShader:{log:F,prefix:p}})}i.deleteShader(M),i.deleteShader(S),I=new Or(i,b),T=U_(i,b)}let I;this.getUniforms=function(){return I===void 0&&y(this),I};let T;this.getAttributes=function(){return T===void 0&&y(this),T};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(b,E_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=C_++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=M,this.fragmentShader=S,this}var Y_=0,ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yu(e),t.set(e,n)),n}},Yu=class{constructor(e){this.id=Y_++,this.code=e,this.usedTimes=0}};function K_(s,e,t,n,i,r,o){let a=new yr,c=new ju,l=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,w,R,N,L){let U=N.fog,B=L.geometry,V=T.isMeshStandardMaterial?N.environment:null,F=(T.isMeshStandardMaterial?t:e).get(T.envMap||V),O=F&&F.mapping===Oo?F.image.height:null,H=g[T.type];T.precision!==null&&(d=i.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));let ee=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,K=ee!==void 0?ee.length:0,ge=0;B.morphAttributes.position!==void 0&&(ge=1),B.morphAttributes.normal!==void 0&&(ge=2),B.morphAttributes.color!==void 0&&(ge=3);let Pe,Be,pe,Z;if(H){let dt=Si[H];Pe=dt.vertexShader,Be=dt.fragmentShader}else Pe=T.vertexShader,Be=T.fragmentShader,c.update(T),pe=c.getVertexShaderID(T),Z=c.getFragmentShaderID(T);let se=s.getRenderTarget(),ue=s.state.buffers.depth.getReversed(),Se=L.isInstancedMesh===!0,we=L.isBatchedMesh===!0,Ne=!!T.map,ot=!!T.matcap,k=!!F,tt=!!T.aoMap,Ve=!!T.lightMap,be=!!T.bumpMap,Te=!!T.normalMap,He=!!T.displacementMap,Me=!!T.emissiveMap,Ue=!!T.metalnessMap,fe=!!T.roughnessMap,ve=T.anisotropy>0,C=T.clearcoat>0,A=T.dispersion>0,W=T.iridescence>0,$=T.sheen>0,me=T.transmission>0,G=ve&&!!T.anisotropyMap,Ie=C&&!!T.clearcoatMap,J=C&&!!T.clearcoatNormalMap,Re=C&&!!T.clearcoatRoughnessMap,ye=W&&!!T.iridescenceMap,de=W&&!!T.iridescenceThicknessMap,he=$&&!!T.sheenColorMap,Ke=$&&!!T.sheenRoughnessMap,q=!!T.specularMap,te=!!T.specularColorMap,Ee=!!T.specularIntensityMap,z=me&&!!T.transmissionMap,oe=me&&!!T.thicknessMap,ae=!!T.gradientMap,De=!!T.alphaMap,_e=T.alphaTest>0,le=!!T.alphaHash,ke=!!T.extensions,et=Wi;T.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(et=s.toneMapping);let xt={shaderID:H,shaderType:T.type,shaderName:T.name,vertexShader:Pe,fragmentShader:Be,defines:T.defines,customVertexShaderID:pe,customFragmentShaderID:Z,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:we,batchingColor:we&&L._colorsTexture!==null,instancing:Se,instancingColor:Se&&L.instanceColor!==null,instancingMorph:Se&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:se===null?s.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:hn,alphaToCoverage:!!T.alphaToCoverage,map:Ne,matcap:ot,envMap:k,envMapMode:k&&F.mapping,envMapCubeUVHeight:O,aoMap:tt,lightMap:Ve,bumpMap:be,normalMap:Te,displacementMap:f&&He,emissiveMap:Me,normalMapObjectSpace:Te&&T.normalMapType===Ed,normalMapTangentSpace:Te&&T.normalMapType===Cu,metalnessMap:Ue,roughnessMap:fe,anisotropy:ve,anisotropyMap:G,clearcoat:C,clearcoatMap:Ie,clearcoatNormalMap:J,clearcoatRoughnessMap:Re,dispersion:A,iridescence:W,iridescenceMap:ye,iridescenceThicknessMap:de,sheen:$,sheenColorMap:he,sheenRoughnessMap:Ke,specularMap:q,specularColorMap:te,specularIntensityMap:Ee,transmission:me,transmissionMap:z,thicknessMap:oe,gradientMap:ae,opaque:T.transparent===!1&&T.blending===Ts&&T.alphaToCoverage===!1,alphaMap:De,alphaTest:_e,alphaHash:le,combine:T.combine,mapUv:Ne&&b(T.map.channel),aoMapUv:tt&&b(T.aoMap.channel),lightMapUv:Ve&&b(T.lightMap.channel),bumpMapUv:be&&b(T.bumpMap.channel),normalMapUv:Te&&b(T.normalMap.channel),displacementMapUv:He&&b(T.displacementMap.channel),emissiveMapUv:Me&&b(T.emissiveMap.channel),metalnessMapUv:Ue&&b(T.metalnessMap.channel),roughnessMapUv:fe&&b(T.roughnessMap.channel),anisotropyMapUv:G&&b(T.anisotropyMap.channel),clearcoatMapUv:Ie&&b(T.clearcoatMap.channel),clearcoatNormalMapUv:J&&b(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&b(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&b(T.iridescenceMap.channel),iridescenceThicknessMapUv:de&&b(T.iridescenceThicknessMap.channel),sheenColorMapUv:he&&b(T.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&b(T.sheenRoughnessMap.channel),specularMapUv:q&&b(T.specularMap.channel),specularColorMapUv:te&&b(T.specularColorMap.channel),specularIntensityMapUv:Ee&&b(T.specularIntensityMap.channel),transmissionMapUv:z&&b(T.transmissionMap.channel),thicknessMapUv:oe&&b(T.thicknessMap.channel),alphaMapUv:De&&b(T.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Te||ve),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(Ne||De),fog:!!U,useFog:T.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ue,skinning:L.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ge,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:et,decodeVideoTexture:Ne&&T.map.isVideoTexture===!0&&ft.getTransfer(T.map.colorSpace)===Mt,decodeVideoTextureEmissive:Me&&T.emissiveMap.isVideoTexture===!0&&ft.getTransfer(T.emissiveMap.colorSpace)===Mt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Ot,flipSided:T.side===tn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ke&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&T.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return xt.vertexUv1s=l.has(1),xt.vertexUv2s=l.has(2),xt.vertexUv3s=l.has(3),l.clear(),xt}function p(T){let w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(let R in T.defines)w.push(R),w.push(T.defines[R]);return T.isRawShaderMaterial===!1&&(v(w,T),_(w,T),w.push(s.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function v(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function _(T,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),T.push(a.mask)}function x(T){let w=g[T.type],R;if(w){let N=Si[w];R=jc.clone(N.uniforms)}else R=T.uniforms;return R}function M(T,w){let R;for(let N=0,L=u.length;N<L;N++){let U=u[N];if(U.cacheKey===w){R=U,++R.usedTimes;break}}return R===void 0&&(R=new j_(s,w,T,r),u.push(R)),R}function S(T){if(--T.usedTimes===0){let w=u.indexOf(T);u[w]=u[u.length-1],u.pop(),T.destroy()}}function y(T){c.remove(T)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:M,releaseProgram:S,releaseShaderCache:y,programs:u,dispose:I}}function Z_(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function J_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function rp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function op(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,d,g,b,m){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:b,group:m},s[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=b,p.group=m),e++,p}function a(h,f,d,g,b,m){let p=o(h,f,d,g,b,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(h,f,d,g,b,m){let p=o(h,f,d,g,b,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||J_),n.length>1&&n.sort(f||rp),i.length>1&&i.sort(f||rp)}function u(){for(let h=e,f=s.length;h<f;h++){let d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function $_(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new op,s.set(n,[o])):i>=r.length?(o=new op,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Q_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new je};break;case"SpotLight":t={position:new D,direction:new D,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new D,halfWidth:new D,halfHeight:new D};break}return s[e.id]=t,t}}}function ey(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var ty=0;function ny(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function iy(s){let e=new Q_,t=ey(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let i=new D,r=new Ye,o=new Ye;function a(l){let u=0,h=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,g=0,b=0,m=0,p=0,v=0,_=0,x=0,M=0,S=0,y=0;l.sort(ny);for(let T=0,w=l.length;T<w;T++){let R=l[T],N=R.color,L=R.intensity,U=R.distance,B=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=N.r*L,h+=N.g*L,f+=N.b*L;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],L);y++}else if(R.isDirectionalLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let F=R.shadow,O=t.get(R);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=R.shadow.matrix,v++}n.directional[d]=V,d++}else if(R.isSpotLight){let V=e.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(N).multiplyScalar(L),V.distance=U,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[b]=V;let F=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,F.updateMatrices(R),R.castShadow&&S++),n.spotLightMatrix[b]=F.matrix,R.castShadow){let O=t.get(R);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,n.spotShadow[b]=O,n.spotShadowMap[b]=B,x++}b++}else if(R.isRectAreaLight){let V=e.get(R);V.color.copy(N).multiplyScalar(L),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=V,m++}else if(R.isPointLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let F=R.shadow,O=t.get(R);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,O.shadowCameraNear=F.camera.near,O.shadowCameraFar=F.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=R.shadow.matrix,_++}n.point[g]=V,g++}else if(R.isHemisphereLight){let V=e.get(R);V.skyColor.copy(R.color).multiplyScalar(L),V.groundColor.copy(R.groundColor).multiplyScalar(L),n.hemi[p]=V,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==b||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==v||I.numPointShadows!==_||I.numSpotShadows!==x||I.numSpotMaps!==M||I.numLightProbes!==y)&&(n.directional.length=d,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+M-S,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=y,I.directionalLength=d,I.pointLength=g,I.spotLength=b,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=v,I.numPointShadows=_,I.numSpotShadows=x,I.numSpotMaps=M,I.numLightProbes=y,n.version=ty++)}function c(l,u){let h=0,f=0,d=0,g=0,b=0,m=u.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let _=l[p];if(_.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),h++}else if(_.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let x=n.hemi[b];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),b++}}}return{setup:a,setupView:c,state:n}}function ap(s){let e=new iy(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function sy(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new ap(s),e.set(i,[a])):r>=o.length?(a=new ap(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oy=`uniform sampler2D shadow_pass;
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
}`;function ay(s,e,t){let n=new Tr,i=new Ge,r=new Ge,o=new mt,a=new Wa({depthPacking:Ad}),c=new Xa,l={},u=t.maxTextureSize,h={[_n]:tn,[tn]:_n,[Ot]:Ot},f=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:ry,fragmentShader:oy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new jt;g.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Lt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mu;let p=this.type;this.render=function(S,y,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let T=s.getRenderTarget(),w=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Gi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=p!==Mi&&this.type===Mi,U=p===Mi&&this.type!==Mi;for(let B=0,V=S.length;B<V;B++){let F=S[B],O=F.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let H=O.getFrameExtents();if(i.multiply(H),r.copy(O.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/H.x),i.x=r.x*H.x,O.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/H.y),i.y=r.y*H.y,O.mapSize.y=r.y)),O.map===null||L===!0||U===!0){let K=this.type!==Mi?{minFilter:un,magFilter:un}:{};O.map!==null&&O.map.dispose(),O.map=new yn(i.x,i.y,K),O.map.texture.name=F.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();let ee=O.getViewportCount();for(let K=0;K<ee;K++){let ge=O.getViewport(K);o.set(r.x*ge.x,r.y*ge.y,r.x*ge.z,r.y*ge.w),N.viewport(o),O.updateMatrices(F,K),n=O.getFrustum(),x(y,I,O.camera,F,this.type)}O.isPointLightShadow!==!0&&this.type===Mi&&v(O,I),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(T,w,R)};function v(S,y){let I=e.update(b);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new yn(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(y,null,I,f,b,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(y,null,I,d,b,null)}function _(S,y,I,T){let w=null,R=I.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)w=R;else if(w=I.isPointLight===!0?c:a,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let N=w.uuid,L=y.uuid,U=l[N];U===void 0&&(U={},l[N]=U);let B=U[L];B===void 0&&(B=w.clone(),U[L]=B,y.addEventListener("dispose",M)),w=B}if(w.visible=y.visible,w.wireframe=y.wireframe,T===Mi?w.side=y.shadowSide!==null?y.shadowSide:y.side:w.side=y.shadowSide!==null?y.shadowSide:h[y.side],w.alphaMap=y.alphaMap,w.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,w.map=y.map,w.clipShadows=y.clipShadows,w.clippingPlanes=y.clippingPlanes,w.clipIntersection=y.clipIntersection,w.displacementMap=y.displacementMap,w.displacementScale=y.displacementScale,w.displacementBias=y.displacementBias,w.wireframeLinewidth=y.wireframeLinewidth,w.linewidth=y.linewidth,I.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let N=s.properties.get(w);N.light=I}return w}function x(S,y,I,T,w){if(S.visible===!1)return;if(S.layers.test(y.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===Mi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,S.matrixWorld);let L=e.update(S),U=S.material;if(Array.isArray(U)){let B=L.groups;for(let V=0,F=B.length;V<F;V++){let O=B[V],H=U[O.materialIndex];if(H&&H.visible){let ee=_(S,H,T,w);S.onBeforeShadow(s,S,y,I,L,ee,O),s.renderBufferDirect(I,null,L,ee,S,O),S.onAfterShadow(s,S,y,I,L,ee,O)}}}else if(U.visible){let B=_(S,U,T,w);S.onBeforeShadow(s,S,y,I,L,B,null),s.renderBufferDirect(I,null,L,B,S,null),S.onAfterShadow(s,S,y,I,L,B,null)}}let N=S.children;for(let L=0,U=N.length;L<U;L++)x(N[L],y,I,T,w)}function M(S){S.target.removeEventListener("dispose",M);for(let I in l){let T=l[I],w=S.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}var cy={[tc]:nc,[ic]:oc,[sc]:ac,[As]:rc,[nc]:tc,[oc]:ic,[ac]:sc,[rc]:As};function ly(s,e){function t(){let z=!1,oe=new mt,ae=null,De=new mt(0,0,0,0);return{setMask:function(_e){ae!==_e&&!z&&(s.colorMask(_e,_e,_e,_e),ae=_e)},setLocked:function(_e){z=_e},setClear:function(_e,le,ke,et,xt){xt===!0&&(_e*=et,le*=et,ke*=et),oe.set(_e,le,ke,et),De.equals(oe)===!1&&(s.clearColor(_e,le,ke,et),De.copy(oe))},reset:function(){z=!1,ae=null,De.set(-1,0,0,0)}}}function n(){let z=!1,oe=!1,ae=null,De=null,_e=null;return{setReversed:function(le){if(oe!==le){let ke=e.get("EXT_clip_control");le?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),oe=le;let et=_e;_e=null,this.setClear(et)}},getReversed:function(){return oe},setTest:function(le){le?se(s.DEPTH_TEST):ue(s.DEPTH_TEST)},setMask:function(le){ae!==le&&!z&&(s.depthMask(le),ae=le)},setFunc:function(le){if(oe&&(le=cy[le]),De!==le){switch(le){case tc:s.depthFunc(s.NEVER);break;case nc:s.depthFunc(s.ALWAYS);break;case ic:s.depthFunc(s.LESS);break;case As:s.depthFunc(s.LEQUAL);break;case sc:s.depthFunc(s.EQUAL);break;case rc:s.depthFunc(s.GEQUAL);break;case oc:s.depthFunc(s.GREATER);break;case ac:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}De=le}},setLocked:function(le){z=le},setClear:function(le){_e!==le&&(oe&&(le=1-le),s.clearDepth(le),_e=le)},reset:function(){z=!1,ae=null,De=null,_e=null,oe=!1}}}function i(){let z=!1,oe=null,ae=null,De=null,_e=null,le=null,ke=null,et=null,xt=null;return{setTest:function(dt){z||(dt?se(s.STENCIL_TEST):ue(s.STENCIL_TEST))},setMask:function(dt){oe!==dt&&!z&&(s.stencilMask(dt),oe=dt)},setFunc:function(dt,ce,Ze){(ae!==dt||De!==ce||_e!==Ze)&&(s.stencilFunc(dt,ce,Ze),ae=dt,De=ce,_e=Ze)},setOp:function(dt,ce,Ze){(le!==dt||ke!==ce||et!==Ze)&&(s.stencilOp(dt,ce,Ze),le=dt,ke=ce,et=Ze)},setLocked:function(dt){z=dt},setClear:function(dt){xt!==dt&&(s.clearStencil(dt),xt=dt)},reset:function(){z=!1,oe=null,ae=null,De=null,_e=null,le=null,ke=null,et=null,xt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,b=!1,m=null,p=null,v=null,_=null,x=null,M=null,S=null,y=new je(0,0,0),I=0,T=!1,w=null,R=null,N=null,L=null,U=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,F=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(O)[1]),V=F>=1):O.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),V=F>=2);let H=null,ee={},K=s.getParameter(s.SCISSOR_BOX),ge=s.getParameter(s.VIEWPORT),Pe=new mt().fromArray(K),Be=new mt().fromArray(ge);function pe(z,oe,ae,De){let _e=new Uint8Array(4),le=s.createTexture();s.bindTexture(z,le),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ke=0;ke<ae;ke++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(oe,0,s.RGBA,1,1,De,0,s.RGBA,s.UNSIGNED_BYTE,_e):s.texImage2D(oe+ke,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_e);return le}let Z={};Z[s.TEXTURE_2D]=pe(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=pe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=pe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=pe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(s.DEPTH_TEST),o.setFunc(As),be(!1),Te(pu),se(s.CULL_FACE),tt(Gi);function se(z){u[z]!==!0&&(s.enable(z),u[z]=!0)}function ue(z){u[z]!==!1&&(s.disable(z),u[z]=!1)}function Se(z,oe){return h[z]!==oe?(s.bindFramebuffer(z,oe),h[z]=oe,z===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=oe),z===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=oe),!0):!1}function we(z,oe){let ae=d,De=!1;if(z){ae=f.get(oe),ae===void 0&&(ae=[],f.set(oe,ae));let _e=z.textures;if(ae.length!==_e.length||ae[0]!==s.COLOR_ATTACHMENT0){for(let le=0,ke=_e.length;le<ke;le++)ae[le]=s.COLOR_ATTACHMENT0+le;ae.length=_e.length,De=!0}}else ae[0]!==s.BACK&&(ae[0]=s.BACK,De=!0);De&&s.drawBuffers(ae)}function Ne(z){return g!==z?(s.useProgram(z),g=z,!0):!1}let ot={[es]:s.FUNC_ADD,[Kf]:s.FUNC_SUBTRACT,[Zf]:s.FUNC_REVERSE_SUBTRACT};ot[Jf]=s.MIN,ot[$f]=s.MAX;let k={[Qf]:s.ZERO,[ed]:s.ONE,[td]:s.SRC_COLOR,[Fa]:s.SRC_ALPHA,[ad]:s.SRC_ALPHA_SATURATE,[rd]:s.DST_COLOR,[id]:s.DST_ALPHA,[nd]:s.ONE_MINUS_SRC_COLOR,[Ua]:s.ONE_MINUS_SRC_ALPHA,[od]:s.ONE_MINUS_DST_COLOR,[sd]:s.ONE_MINUS_DST_ALPHA,[cd]:s.CONSTANT_COLOR,[ld]:s.ONE_MINUS_CONSTANT_COLOR,[ud]:s.CONSTANT_ALPHA,[hd]:s.ONE_MINUS_CONSTANT_ALPHA};function tt(z,oe,ae,De,_e,le,ke,et,xt,dt){if(z===Gi){b===!0&&(ue(s.BLEND),b=!1);return}if(b===!1&&(se(s.BLEND),b=!0),z!==Yf){if(z!==m||dt!==T){if((p!==es||x!==es)&&(s.blendEquation(s.FUNC_ADD),p=es,x=es),dt)switch(z){case Ts:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gu:s.blendFunc(s.ONE,s.ONE);break;case bu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ts:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case bu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}v=null,_=null,M=null,S=null,y.set(0,0,0),I=0,m=z,T=dt}return}_e=_e||oe,le=le||ae,ke=ke||De,(oe!==p||_e!==x)&&(s.blendEquationSeparate(ot[oe],ot[_e]),p=oe,x=_e),(ae!==v||De!==_||le!==M||ke!==S)&&(s.blendFuncSeparate(k[ae],k[De],k[le],k[ke]),v=ae,_=De,M=le,S=ke),(et.equals(y)===!1||xt!==I)&&(s.blendColor(et.r,et.g,et.b,xt),y.copy(et),I=xt),m=z,T=!1}function Ve(z,oe){z.side===Ot?ue(s.CULL_FACE):se(s.CULL_FACE);let ae=z.side===tn;oe&&(ae=!ae),be(ae),z.blending===Ts&&z.transparent===!1?tt(Gi):tt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let De=z.stencilWrite;a.setTest(De),De&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Me(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?se(s.SAMPLE_ALPHA_TO_COVERAGE):ue(s.SAMPLE_ALPHA_TO_COVERAGE)}function be(z){w!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),w=z)}function Te(z){z!==qf?(se(s.CULL_FACE),z!==R&&(z===pu?s.cullFace(s.BACK):z===jf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ue(s.CULL_FACE),R=z}function He(z){z!==N&&(V&&s.lineWidth(z),N=z)}function Me(z,oe,ae){z?(se(s.POLYGON_OFFSET_FILL),(L!==oe||U!==ae)&&(s.polygonOffset(oe,ae),L=oe,U=ae)):ue(s.POLYGON_OFFSET_FILL)}function Ue(z){z?se(s.SCISSOR_TEST):ue(s.SCISSOR_TEST)}function fe(z){z===void 0&&(z=s.TEXTURE0+B-1),H!==z&&(s.activeTexture(z),H=z)}function ve(z,oe,ae){ae===void 0&&(H===null?ae=s.TEXTURE0+B-1:ae=H);let De=ee[ae];De===void 0&&(De={type:void 0,texture:void 0},ee[ae]=De),(De.type!==z||De.texture!==oe)&&(H!==ae&&(s.activeTexture(ae),H=ae),s.bindTexture(z,oe||Z[z]),De.type=z,De.texture=oe)}function C(){let z=ee[H];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function A(){try{s.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function W(){try{s.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $(){try{s.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function me(){try{s.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function G(){try{s.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ie(){try{s.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{s.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Re(){try{s.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ye(){try{s.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function de(){try{s.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function he(z){Pe.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),Pe.copy(z))}function Ke(z){Be.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),Be.copy(z))}function q(z,oe){let ae=l.get(oe);ae===void 0&&(ae=new WeakMap,l.set(oe,ae));let De=ae.get(z);De===void 0&&(De=s.getUniformBlockIndex(oe,z.name),ae.set(z,De))}function te(z,oe){let De=l.get(oe).get(z);c.get(oe)!==De&&(s.uniformBlockBinding(oe,De,z.__bindingPointIndex),c.set(oe,De))}function Ee(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},H=null,ee={},h={},f=new WeakMap,d=[],g=null,b=!1,m=null,p=null,v=null,_=null,x=null,M=null,S=null,y=new je(0,0,0),I=0,T=!1,w=null,R=null,N=null,L=null,U=null,Pe.set(0,0,s.canvas.width,s.canvas.height),Be.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:ue,bindFramebuffer:Se,drawBuffers:we,useProgram:Ne,setBlending:tt,setMaterial:Ve,setFlipSided:be,setCullFace:Te,setLineWidth:He,setPolygonOffset:Me,setScissorTest:Ue,activeTexture:fe,bindTexture:ve,unbindTexture:C,compressedTexImage2D:A,compressedTexImage3D:W,texImage2D:ye,texImage3D:de,updateUBOMapping:q,uniformBlockBinding:te,texStorage2D:J,texStorage3D:Re,texSubImage2D:$,texSubImage3D:me,compressedTexSubImage2D:G,compressedTexSubImage3D:Ie,scissor:he,viewport:Ke,reset:Ee}}function uy(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ge,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,A){return d?new OffscreenCanvas(C,A):br("canvas")}function b(C,A,W){let $=1,me=ve(C);if((me.width>W||me.height>W)&&($=W/Math.max(me.width,me.height)),$<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let G=Math.floor($*me.width),Ie=Math.floor($*me.height);h===void 0&&(h=g(G,Ie));let J=A?g(G,Ie):h;return J.width=G,J.height=Ie,J.getContext("2d").drawImage(C,0,0,G,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+G+"x"+Ie+")."),J}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){s.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(C,A,W,$,me=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let G=A;if(A===s.RED&&(W===s.FLOAT&&(G=s.R32F),W===s.HALF_FLOAT&&(G=s.R16F),W===s.UNSIGNED_BYTE&&(G=s.R8)),A===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(G=s.R8UI),W===s.UNSIGNED_SHORT&&(G=s.R16UI),W===s.UNSIGNED_INT&&(G=s.R32UI),W===s.BYTE&&(G=s.R8I),W===s.SHORT&&(G=s.R16I),W===s.INT&&(G=s.R32I)),A===s.RG&&(W===s.FLOAT&&(G=s.RG32F),W===s.HALF_FLOAT&&(G=s.RG16F),W===s.UNSIGNED_BYTE&&(G=s.RG8)),A===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(G=s.RG8UI),W===s.UNSIGNED_SHORT&&(G=s.RG16UI),W===s.UNSIGNED_INT&&(G=s.RG32UI),W===s.BYTE&&(G=s.RG8I),W===s.SHORT&&(G=s.RG16I),W===s.INT&&(G=s.RG32I)),A===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(G=s.RGB8UI),W===s.UNSIGNED_SHORT&&(G=s.RGB16UI),W===s.UNSIGNED_INT&&(G=s.RGB32UI),W===s.BYTE&&(G=s.RGB8I),W===s.SHORT&&(G=s.RGB16I),W===s.INT&&(G=s.RGB32I)),A===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(G=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(G=s.RGBA16UI),W===s.UNSIGNED_INT&&(G=s.RGBA32UI),W===s.BYTE&&(G=s.RGBA8I),W===s.SHORT&&(G=s.RGBA16I),W===s.INT&&(G=s.RGBA32I)),A===s.RGB&&(W===s.UNSIGNED_INT_5_9_9_9_REV&&(G=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(G=s.R11F_G11F_B10F)),A===s.RGBA){let Ie=me?go:ft.getTransfer($);W===s.FLOAT&&(G=s.RGBA32F),W===s.HALF_FLOAT&&(G=s.RGBA16F),W===s.UNSIGNED_BYTE&&(G=Ie===Mt?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(G=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(G=s.RGB5_A1)}return(G===s.R16F||G===s.R32F||G===s.RG16F||G===s.RG32F||G===s.RGBA16F||G===s.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function x(C,A){let W;return C?A===null||A===os||A===Ir?W=s.DEPTH24_STENCIL8:A===Yn?W=s.DEPTH32F_STENCIL8:A===Pr&&(W=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===os||A===Ir?W=s.DEPTH_COMPONENT24:A===Yn?W=s.DEPTH_COMPONENT32F:A===Pr&&(W=s.DEPTH_COMPONENT16),W}function M(C,A){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==un&&C.minFilter!==wt?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function S(C){let A=C.target;A.removeEventListener("dispose",S),I(A),A.isVideoTexture&&u.delete(A)}function y(C){let A=C.target;A.removeEventListener("dispose",y),w(A)}function I(C){let A=n.get(C);if(A.__webglInit===void 0)return;let W=C.source,$=f.get(W);if($){let me=$[A.__cacheKey];me.usedTimes--,me.usedTimes===0&&T(C),Object.keys($).length===0&&f.delete(W)}n.remove(C)}function T(C){let A=n.get(C);s.deleteTexture(A.__webglTexture);let W=C.source,$=f.get(W);delete $[A.__cacheKey],o.memory.textures--}function w(C){let A=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(A.__webglFramebuffer[$]))for(let me=0;me<A.__webglFramebuffer[$].length;me++)s.deleteFramebuffer(A.__webglFramebuffer[$][me]);else s.deleteFramebuffer(A.__webglFramebuffer[$]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[$])}else{if(Array.isArray(A.__webglFramebuffer))for(let $=0;$<A.__webglFramebuffer.length;$++)s.deleteFramebuffer(A.__webglFramebuffer[$]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let $=0;$<A.__webglColorRenderbuffer.length;$++)A.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[$]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let W=C.textures;for(let $=0,me=W.length;$<me;$++){let G=n.get(W[$]);G.__webglTexture&&(s.deleteTexture(G.__webglTexture),o.memory.textures--),n.remove(W[$])}n.remove(C)}let R=0;function N(){R=0}function L(){let C=R;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),R+=1,C}function U(C){let A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function B(C,A){let W=n.get(C);if(C.isVideoTexture&&Ue(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let $=C.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(W,C,A);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+A)}function V(C,A){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Z(W,C,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+A)}function F(C,A){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Z(W,C,A);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+A)}function O(C,A){let W=n.get(C);if(C.version>0&&W.__version!==C.version){se(W,C,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+A)}let H={[ri]:s.REPEAT,[pi]:s.CLAMP_TO_EDGE,[mr]:s.MIRRORED_REPEAT},ee={[un]:s.NEAREST,[hc]:s.NEAREST_MIPMAP_NEAREST,[Vs]:s.NEAREST_MIPMAP_LINEAR,[wt]:s.LINEAR,[Rr]:s.LINEAR_MIPMAP_NEAREST,[An]:s.LINEAR_MIPMAP_LINEAR},K={[Cd]:s.NEVER,[Nd]:s.ALWAYS,[Rd]:s.LESS,[Ru]:s.LEQUAL,[Pd]:s.EQUAL,[Ld]:s.GEQUAL,[Id]:s.GREATER,[Dd]:s.NOTEQUAL};function ge(C,A){if(A.type===Yn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===wt||A.magFilter===Rr||A.magFilter===Vs||A.magFilter===An||A.minFilter===wt||A.minFilter===Rr||A.minFilter===Vs||A.minFilter===An)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,H[A.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,H[A.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,H[A.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,ee[A.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,ee[A.minFilter]),A.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,K[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===un||A.minFilter!==Vs&&A.minFilter!==An||A.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Pe(C,A){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",S));let $=A.source,me=f.get($);me===void 0&&(me={},f.set($,me));let G=U(A);if(G!==C.__cacheKey){me[G]===void 0&&(me[G]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),me[G].usedTimes++;let Ie=me[C.__cacheKey];Ie!==void 0&&(me[C.__cacheKey].usedTimes--,Ie.usedTimes===0&&T(A)),C.__cacheKey=G,C.__webglTexture=me[G].texture}return W}function Be(C,A,W){return Math.floor(Math.floor(C/W)/A)}function pe(C,A,W,$){let G=C.updateRanges;if(G.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,W,$,A.data);else{G.sort((de,he)=>de.start-he.start);let Ie=0;for(let de=1;de<G.length;de++){let he=G[Ie],Ke=G[de],q=he.start+he.count,te=Be(Ke.start,A.width,4),Ee=Be(he.start,A.width,4);Ke.start<=q+1&&te===Ee&&Be(Ke.start+Ke.count-1,A.width,4)===te?he.count=Math.max(he.count,Ke.start+Ke.count-he.start):(++Ie,G[Ie]=Ke)}G.length=Ie+1;let J=s.getParameter(s.UNPACK_ROW_LENGTH),Re=s.getParameter(s.UNPACK_SKIP_PIXELS),ye=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let de=0,he=G.length;de<he;de++){let Ke=G[de],q=Math.floor(Ke.start/4),te=Math.ceil(Ke.count/4),Ee=q%A.width,z=Math.floor(q/A.width),oe=te,ae=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ee),s.pixelStorei(s.UNPACK_SKIP_ROWS,z),t.texSubImage2D(s.TEXTURE_2D,0,Ee,z,oe,ae,W,$,A.data)}C.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,J),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Re),s.pixelStorei(s.UNPACK_SKIP_ROWS,ye)}}function Z(C,A,W){let $=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&($=s.TEXTURE_3D);let me=Pe(C,A),G=A.source;t.bindTexture($,C.__webglTexture,s.TEXTURE0+W);let Ie=n.get(G);if(G.version!==Ie.__version||me===!0){t.activeTexture(s.TEXTURE0+W);let J=ft.getPrimaries(ft.workingColorSpace),Re=A.colorSpace===ui?null:ft.getPrimaries(A.colorSpace),ye=A.colorSpace===ui||J===Re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let de=b(A.image,!1,i.maxTextureSize);de=fe(A,de);let he=r.convert(A.format,A.colorSpace),Ke=r.convert(A.type),q=_(A.internalFormat,he,Ke,A.colorSpace,A.isVideoTexture);ge($,A);let te,Ee=A.mipmaps,z=A.isVideoTexture!==!0,oe=Ie.__version===void 0||me===!0,ae=G.dataReady,De=M(A,de);if(A.isDepthTexture)q=x(A.format===Dr,A.type),oe&&(z?t.texStorage2D(s.TEXTURE_2D,1,q,de.width,de.height):t.texImage2D(s.TEXTURE_2D,0,q,de.width,de.height,0,he,Ke,null));else if(A.isDataTexture)if(Ee.length>0){z&&oe&&t.texStorage2D(s.TEXTURE_2D,De,q,Ee[0].width,Ee[0].height);for(let _e=0,le=Ee.length;_e<le;_e++)te=Ee[_e],z?ae&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,te.width,te.height,he,Ke,te.data):t.texImage2D(s.TEXTURE_2D,_e,q,te.width,te.height,0,he,Ke,te.data);A.generateMipmaps=!1}else z?(oe&&t.texStorage2D(s.TEXTURE_2D,De,q,de.width,de.height),ae&&pe(A,de,he,Ke)):t.texImage2D(s.TEXTURE_2D,0,q,de.width,de.height,0,he,Ke,de.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){z&&oe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,De,q,Ee[0].width,Ee[0].height,de.depth);for(let _e=0,le=Ee.length;_e<le;_e++)if(te=Ee[_e],A.format!==Hn)if(he!==null)if(z){if(ae)if(A.layerUpdates.size>0){let ke=Uu(te.width,te.height,A.format,A.type);for(let et of A.layerUpdates){let xt=te.data.subarray(et*ke/te.data.BYTES_PER_ELEMENT,(et+1)*ke/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,et,te.width,te.height,1,he,xt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,te.width,te.height,de.depth,he,te.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,_e,q,te.width,te.height,de.depth,0,te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?ae&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,te.width,te.height,de.depth,he,Ke,te.data):t.texImage3D(s.TEXTURE_2D_ARRAY,_e,q,te.width,te.height,de.depth,0,he,Ke,te.data)}else{z&&oe&&t.texStorage2D(s.TEXTURE_2D,De,q,Ee[0].width,Ee[0].height);for(let _e=0,le=Ee.length;_e<le;_e++)te=Ee[_e],A.format!==Hn?he!==null?z?ae&&t.compressedTexSubImage2D(s.TEXTURE_2D,_e,0,0,te.width,te.height,he,te.data):t.compressedTexImage2D(s.TEXTURE_2D,_e,q,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?ae&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,te.width,te.height,he,Ke,te.data):t.texImage2D(s.TEXTURE_2D,_e,q,te.width,te.height,0,he,Ke,te.data)}else if(A.isDataArrayTexture)if(z){if(oe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,De,q,de.width,de.height,de.depth),ae)if(A.layerUpdates.size>0){let _e=Uu(de.width,de.height,A.format,A.type);for(let le of A.layerUpdates){let ke=de.data.subarray(le*_e/de.data.BYTES_PER_ELEMENT,(le+1)*_e/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,le,de.width,de.height,1,he,Ke,ke)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,he,Ke,de.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,q,de.width,de.height,de.depth,0,he,Ke,de.data);else if(A.isData3DTexture)z?(oe&&t.texStorage3D(s.TEXTURE_3D,De,q,de.width,de.height,de.depth),ae&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,he,Ke,de.data)):t.texImage3D(s.TEXTURE_3D,0,q,de.width,de.height,de.depth,0,he,Ke,de.data);else if(A.isFramebufferTexture){if(oe)if(z)t.texStorage2D(s.TEXTURE_2D,De,q,de.width,de.height);else{let _e=de.width,le=de.height;for(let ke=0;ke<De;ke++)t.texImage2D(s.TEXTURE_2D,ke,q,_e,le,0,he,Ke,null),_e>>=1,le>>=1}}else if(Ee.length>0){if(z&&oe){let _e=ve(Ee[0]);t.texStorage2D(s.TEXTURE_2D,De,q,_e.width,_e.height)}for(let _e=0,le=Ee.length;_e<le;_e++)te=Ee[_e],z?ae&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,he,Ke,te):t.texImage2D(s.TEXTURE_2D,_e,q,he,Ke,te);A.generateMipmaps=!1}else if(z){if(oe){let _e=ve(de);t.texStorage2D(s.TEXTURE_2D,De,q,_e.width,_e.height)}ae&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,he,Ke,de)}else t.texImage2D(s.TEXTURE_2D,0,q,he,Ke,de);m(A)&&p($),Ie.__version=G.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function se(C,A,W){if(A.image.length!==6)return;let $=Pe(C,A),me=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+W);let G=n.get(me);if(me.version!==G.__version||$===!0){t.activeTexture(s.TEXTURE0+W);let Ie=ft.getPrimaries(ft.workingColorSpace),J=A.colorSpace===ui?null:ft.getPrimaries(A.colorSpace),Re=A.colorSpace===ui||Ie===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let ye=A.isCompressedTexture||A.image[0].isCompressedTexture,de=A.image[0]&&A.image[0].isDataTexture,he=[];for(let le=0;le<6;le++)!ye&&!de?he[le]=b(A.image[le],!0,i.maxCubemapSize):he[le]=de?A.image[le].image:A.image[le],he[le]=fe(A,he[le]);let Ke=he[0],q=r.convert(A.format,A.colorSpace),te=r.convert(A.type),Ee=_(A.internalFormat,q,te,A.colorSpace),z=A.isVideoTexture!==!0,oe=G.__version===void 0||$===!0,ae=me.dataReady,De=M(A,Ke);ge(s.TEXTURE_CUBE_MAP,A);let _e;if(ye){z&&oe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,De,Ee,Ke.width,Ke.height);for(let le=0;le<6;le++){_e=he[le].mipmaps;for(let ke=0;ke<_e.length;ke++){let et=_e[ke];A.format!==Hn?q!==null?z?ae&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,ke,0,0,et.width,et.height,q,et.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,ke,Ee,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,ke,0,0,et.width,et.height,q,te,et.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,ke,Ee,et.width,et.height,0,q,te,et.data)}}}else{if(_e=A.mipmaps,z&&oe){_e.length>0&&De++;let le=ve(he[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,De,Ee,le.width,le.height)}for(let le=0;le<6;le++)if(de){z?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,he[le].width,he[le].height,q,te,he[le].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Ee,he[le].width,he[le].height,0,q,te,he[le].data);for(let ke=0;ke<_e.length;ke++){let xt=_e[ke].image[le].image;z?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,ke+1,0,0,xt.width,xt.height,q,te,xt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,ke+1,Ee,xt.width,xt.height,0,q,te,xt.data)}}else{z?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,q,te,he[le]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Ee,q,te,he[le]);for(let ke=0;ke<_e.length;ke++){let et=_e[ke];z?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,ke+1,0,0,q,te,et.image[le]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,ke+1,Ee,q,te,et.image[le])}}}m(A)&&p(s.TEXTURE_CUBE_MAP),G.__version=me.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function ue(C,A,W,$,me,G){let Ie=r.convert(W.format,W.colorSpace),J=r.convert(W.type),Re=_(W.internalFormat,Ie,J,W.colorSpace),ye=n.get(A),de=n.get(W);if(de.__renderTarget=A,!ye.__hasExternalTextures){let he=Math.max(1,A.width>>G),Ke=Math.max(1,A.height>>G);me===s.TEXTURE_3D||me===s.TEXTURE_2D_ARRAY?t.texImage3D(me,G,Re,he,Ke,A.depth,0,Ie,J,null):t.texImage2D(me,G,Re,he,Ke,0,Ie,J,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),Me(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,me,de.__webglTexture,0,He(A)):(me===s.TEXTURE_2D||me>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,me,de.__webglTexture,G),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Se(C,A,W){if(s.bindRenderbuffer(s.RENDERBUFFER,C),A.depthBuffer){let $=A.depthTexture,me=$&&$.isDepthTexture?$.type:null,G=x(A.stencilBuffer,me),Ie=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=He(A);Me(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,J,G,A.width,A.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,J,G,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,G,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ie,s.RENDERBUFFER,C)}else{let $=A.textures;for(let me=0;me<$.length;me++){let G=$[me],Ie=r.convert(G.format,G.colorSpace),J=r.convert(G.type),Re=_(G.internalFormat,Ie,J,G.colorSpace),ye=He(A);W&&Me(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye,Re,A.width,A.height):Me(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye,Re,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Re,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function we(C,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(A.depthTexture);$.__renderTarget=A,(!$.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),B(A.depthTexture,0);let me=$.__webglTexture,G=He(A);if(A.depthTexture.format===gr)Me(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,me,0,G):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,me,0);else if(A.depthTexture.format===Dr)Me(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,me,0,G):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function Ne(C){let A=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==C.depthTexture){let $=C.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),$){let me=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,$.removeEventListener("dispose",me)};$.addEventListener("dispose",me),A.__depthDisposeCallback=me}A.__boundDepthTexture=$}if(C.depthTexture&&!A.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let $=C.texture.mipmaps;$&&$.length>0?we(A.__webglFramebuffer[0],C):we(A.__webglFramebuffer,C)}else if(W){A.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[$]),A.__webglDepthbuffer[$]===void 0)A.__webglDepthbuffer[$]=s.createRenderbuffer(),Se(A.__webglDepthbuffer[$],C,!1);else{let me=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,G=A.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,G),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,G)}}else{let $=C.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),Se(A.__webglDepthbuffer,C,!1);else{let me=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,G=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,G),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,G)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ot(C,A,W){let $=n.get(C);A!==void 0&&ue($.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&Ne(C)}function k(C){let A=C.texture,W=n.get(C),$=n.get(A);C.addEventListener("dispose",y);let me=C.textures,G=C.isWebGLCubeRenderTarget===!0,Ie=me.length>1;if(Ie||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=A.version,o.memory.textures++),G){W.__webglFramebuffer=[];for(let J=0;J<6;J++)if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer[J]=[];for(let Re=0;Re<A.mipmaps.length;Re++)W.__webglFramebuffer[J][Re]=s.createFramebuffer()}else W.__webglFramebuffer[J]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer=[];for(let J=0;J<A.mipmaps.length;J++)W.__webglFramebuffer[J]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(Ie)for(let J=0,Re=me.length;J<Re;J++){let ye=n.get(me[J]);ye.__webglTexture===void 0&&(ye.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&Me(C)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let J=0;J<me.length;J++){let Re=me[J];W.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[J]);let ye=r.convert(Re.format,Re.colorSpace),de=r.convert(Re.type),he=_(Re.internalFormat,ye,de,Re.colorSpace,C.isXRRenderTarget===!0),Ke=He(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ke,he,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,W.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Se(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(G){t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),ge(s.TEXTURE_CUBE_MAP,A);for(let J=0;J<6;J++)if(A.mipmaps&&A.mipmaps.length>0)for(let Re=0;Re<A.mipmaps.length;Re++)ue(W.__webglFramebuffer[J][Re],C,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re);else ue(W.__webglFramebuffer[J],C,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);m(A)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let J=0,Re=me.length;J<Re;J++){let ye=me[J],de=n.get(ye),he=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(he=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(he,de.__webglTexture),ge(he,ye),ue(W.__webglFramebuffer,C,ye,s.COLOR_ATTACHMENT0+J,he,0),m(ye)&&p(he)}t.unbindTexture()}else{let J=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(J,$.__webglTexture),ge(J,A),A.mipmaps&&A.mipmaps.length>0)for(let Re=0;Re<A.mipmaps.length;Re++)ue(W.__webglFramebuffer[Re],C,A,s.COLOR_ATTACHMENT0,J,Re);else ue(W.__webglFramebuffer,C,A,s.COLOR_ATTACHMENT0,J,0);m(A)&&p(J),t.unbindTexture()}C.depthBuffer&&Ne(C)}function tt(C){let A=C.textures;for(let W=0,$=A.length;W<$;W++){let me=A[W];if(m(me)){let G=v(C),Ie=n.get(me).__webglTexture;t.bindTexture(G,Ie),p(G),t.unbindTexture()}}}let Ve=[],be=[];function Te(C){if(C.samples>0){if(Me(C)===!1){let A=C.textures,W=C.width,$=C.height,me=s.COLOR_BUFFER_BIT,G=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=n.get(C),J=A.length>1;if(J)for(let ye=0;ye<A.length;ye++)t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let Re=C.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let ye=0;ye<A.length;ye++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(me|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(me|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[ye]);let de=n.get(A[ye]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,de,0)}s.blitFramebuffer(0,0,W,$,0,0,W,$,me,s.NEAREST),c===!0&&(Ve.length=0,be.length=0,Ve.push(s.COLOR_ATTACHMENT0+ye),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ve.push(G),be.push(G),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,be)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let ye=0;ye<A.length;ye++){t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[ye]);let de=n.get(A[ye]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,de,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let A=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function He(C){return Math.min(i.maxSamples,C.samples)}function Me(C){let A=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ue(C){let A=o.render.frame;u.get(C)!==A&&(u.set(C,A),C.update())}function fe(C,A){let W=C.colorSpace,$=C.format,me=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==hn&&W!==ui&&(ft.getTransfer(W)===Mt?($!==Hn||me!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),A}function ve(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=N,this.setTexture2D=B,this.setTexture2DArray=V,this.setTexture3D=F,this.setTextureCube=O,this.rebindTextures=ot,this.setupRenderTarget=k,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=Me}function hy(s,e){function t(n,i=ui){let r,o=ft.getTransfer(i);if(n===ci)return s.UNSIGNED_BYTE;if(n===dc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===pc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Su)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===wu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===vu)return s.BYTE;if(n===Mu)return s.SHORT;if(n===Pr)return s.UNSIGNED_SHORT;if(n===fc)return s.INT;if(n===os)return s.UNSIGNED_INT;if(n===Yn)return s.FLOAT;if(n===Kn)return s.HALF_FLOAT;if(n===Tu)return s.ALPHA;if(n===Au)return s.RGB;if(n===Hn)return s.RGBA;if(n===gr)return s.DEPTH_COMPONENT;if(n===Dr)return s.DEPTH_STENCIL;if(n===li)return s.RED;if(n===mc)return s.RED_INTEGER;if(n===Lr)return s.RG;if(n===gc)return s.RG_INTEGER;if(n===bc)return s.RGBA_INTEGER;if(n===Bo||n===ko||n===zo||n===Vo)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xc||n===_c||n===yc||n===vc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mc||n===Sc||n===wc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mc||n===Sc)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tc||n===Ac||n===Ec||n===Cc||n===Rc||n===Pc||n===Ic||n===Dc||n===Lc||n===Nc||n===Fc||n===Uc||n===Oc||n===Bc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ac)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ec)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ic)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kc||n===zc||n===Vc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===kc)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hc||n===Gc||n===Wc||n===Xc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ir?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var fy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dy=`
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

}`,Ku=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Co(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vn({vertexShader:fy,fragmentShader:dy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new Fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zu=class extends oi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,b=typeof XRWebGLBinding<"u",m=new Ku,p={},v=t.getContextAttributes(),_=null,x=null,M=[],S=[],y=new Ge,I=null,T=new Et;T.viewport=new mt;let w=new Et;w.viewport=new mt;let R=[T,w],N=new Ja,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let se=M[Z];return se===void 0&&(se=new vr,M[Z]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Z){let se=M[Z];return se===void 0&&(se=new vr,M[Z]=se),se.getGripSpace()},this.getHand=function(Z){let se=M[Z];return se===void 0&&(se=new vr,M[Z]=se),se.getHandSpace()};function B(Z){let se=S.indexOf(Z.inputSource);if(se===-1)return;let ue=M[se];ue!==void 0&&(ue.update(Z.inputSource,Z.frame,l||o),ue.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",F);for(let Z=0;Z<M.length;Z++){let se=S[Z];se!==null&&(S[Z]=null,M[Z].disconnect(se))}L=null,U=null,m.reset();for(let Z in p)delete p[Z];e.setRenderTarget(_),d=null,f=null,h=null,i=null,x=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",V),i.addEventListener("inputsourceschange",F),v.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(y),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,Se=null,we=null;v.depth&&(we=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=v.stencil?Dr:gr,Se=v.stencil?Ir:os);let Ne={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ne),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new yn(f.textureWidth,f.textureHeight,{format:Hn,type:ci,depthTexture:new Eo(f.textureWidth,f.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ue={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,ue),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new yn(d.framebufferWidth,d.framebufferHeight,{format:Hn,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),pe.setContext(i),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(Z){for(let se=0;se<Z.removed.length;se++){let ue=Z.removed[se],Se=S.indexOf(ue);Se>=0&&(S[Se]=null,M[Se].disconnect(ue))}for(let se=0;se<Z.added.length;se++){let ue=Z.added[se],Se=S.indexOf(ue);if(Se===-1){for(let Ne=0;Ne<M.length;Ne++)if(Ne>=S.length){S.push(ue),Se=Ne;break}else if(S[Ne]===null){S[Ne]=ue,Se=Ne;break}if(Se===-1)break}let we=M[Se];we&&we.connect(ue)}}let O=new D,H=new D;function ee(Z,se,ue){O.setFromMatrixPosition(se.matrixWorld),H.setFromMatrixPosition(ue.matrixWorld);let Se=O.distanceTo(H),we=se.projectionMatrix.elements,Ne=ue.projectionMatrix.elements,ot=we[14]/(we[10]-1),k=we[14]/(we[10]+1),tt=(we[9]+1)/we[5],Ve=(we[9]-1)/we[5],be=(we[8]-1)/we[0],Te=(Ne[8]+1)/Ne[0],He=ot*be,Me=ot*Te,Ue=Se/(-be+Te),fe=Ue*-be;if(se.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(fe),Z.translateZ(Ue),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),we[10]===-1)Z.projectionMatrix.copy(se.projectionMatrix),Z.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let ve=ot+Ue,C=k+Ue,A=He-fe,W=Me+(Se-fe),$=tt*k/C*ve,me=Ve*k/C*ve;Z.projectionMatrix.makePerspective(A,W,$,me,ve,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function K(Z,se){se===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(se.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let se=Z.near,ue=Z.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),N.near=w.near=T.near=se,N.far=w.far=T.far=ue,(L!==N.near||U!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),L=N.near,U=N.far),N.layers.mask=Z.layers.mask|6,T.layers.mask=N.layers.mask&3,w.layers.mask=N.layers.mask&5;let Se=Z.parent,we=N.cameras;K(N,Se);for(let Ne=0;Ne<we.length;Ne++)K(we[Ne],Se);we.length===2?ee(N,T,w):N.projectionMatrix.copy(T.projectionMatrix),ge(Z,N,Se)};function ge(Z,se,ue){ue===null?Z.matrix.copy(se.matrixWorld):(Z.matrix.copy(ue.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(se.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(se.projectionMatrix),Z.projectionMatrixInverse.copy(se.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Rs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Z){return p[Z]};let Pe=null;function Be(Z,se){if(u=se.getViewerPose(l||o),g=se,u!==null){let ue=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Se=!1;ue.length!==N.cameras.length&&(N.cameras.length=0,Se=!0);for(let k=0;k<ue.length;k++){let tt=ue[k],Ve=null;if(d!==null)Ve=d.getViewport(tt);else{let Te=h.getViewSubImage(f,tt);Ve=Te.viewport,k===0&&(e.setRenderTargetTextures(x,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(x))}let be=R[k];be===void 0&&(be=new Et,be.layers.enable(k),be.viewport=new mt,R[k]=be),be.matrix.fromArray(tt.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(tt.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),k===0&&(N.matrix.copy(be.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Se===!0&&N.cameras.push(be)}let we=i.enabledFeatures;if(we&&we.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let k=h.getDepthInformation(ue[0]);k&&k.isValid&&k.texture&&m.init(k,i.renderState)}if(we&&we.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let k=0;k<ue.length;k++){let tt=ue[k].camera;if(tt){let Ve=p[tt];Ve||(Ve=new Co,p[tt]=Ve);let be=h.getCameraImage(tt);Ve.sourceTexture=be}}}}for(let ue=0;ue<M.length;ue++){let Se=S[ue],we=M[ue];Se!==null&&we!==void 0&&we.update(Se,se,l||o)}Pe&&Pe(Z,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}let pe=new cp;pe.setAnimationLoop(Be),this.setAnimationLoop=function(Z){Pe=Z},this.dispose=function(){}}},Ws=new ai,py=new Ye;function my(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Lu(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),_=v.envMap,x=v.envMapRotation;_&&(m.envMap.value=_,Ws.copy(x),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),m.envMapRotation.value.setFromMatrix4(py.makeRotationFromEuler(Ws)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function gy(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){let x=_.program;n.uniformBlockBinding(v,x)}function l(v,_){let x=i[v.id];x===void 0&&(g(v),x=u(v),i[v.id]=x,v.addEventListener("dispose",m));let M=_.program;n.updateUBOMapping(v,M);let S=e.render.frame;r[v.id]!==S&&(f(v),r[v.id]=S)}function u(v){let _=h();v.__bindingPointIndex=_;let x=s.createBuffer(),M=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,M,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,x),x}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=i[v.id],x=v.uniforms,M=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let S=0,y=x.length;S<y;S++){let I=Array.isArray(x[S])?x[S]:[x[S]];for(let T=0,w=I.length;T<w;T++){let R=I[T];if(d(R,S,T,M)===!0){let N=R.__offset,L=Array.isArray(R.value)?R.value:[R.value],U=0;for(let B=0;B<L.length;B++){let V=L[B],F=b(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,N+U,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,U),U+=F.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(v,_,x,M){let S=v.value,y=_+"_"+x;if(M[y]===void 0)return typeof S=="number"||typeof S=="boolean"?M[y]=S:M[y]=S.clone(),!0;{let I=M[y];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return M[y]=S,!0}else if(I.equals(S)===!1)return I.copy(S),!0}return!1}function g(v){let _=v.uniforms,x=0,M=16;for(let y=0,I=_.length;y<I;y++){let T=Array.isArray(_[y])?_[y]:[_[y]];for(let w=0,R=T.length;w<R;w++){let N=T[w],L=Array.isArray(N.value)?N.value:[N.value];for(let U=0,B=L.length;U<B;U++){let V=L[U],F=b(V),O=x%M,H=O%F.boundary,ee=O+H;x+=H,ee!==0&&M-ee<F.storage&&(x+=M-ee),N.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=F.storage}}}let S=x%M;return S>0&&(x+=M-S),v.__size=x,v.__cache={},this}function b(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Jc=class{constructor(e={}){let{canvas:t=Fd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),b=new Int32Array(4),m=null,p=null,v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,M=!1;this._outputColorSpace=Ht;let S=0,y=0,I=null,T=-1,w=null,R=new mt,N=new mt,L=null,U=new je(0),B=0,V=t.width,F=t.height,O=1,H=null,ee=null,K=new mt(0,0,V,F),ge=new mt(0,0,V,F),Pe=!1,Be=new Tr,pe=!1,Z=!1,se=new Ye,ue=new D,Se=new mt,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function ot(){return I===null?O:1}let k=n;function tt(P,X){return t.getContext(P,X)}try{let P={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",_e,!1),k===null){let X="webgl2";if(k=tt(X,P),k===null)throw tt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Ve,be,Te,He,Me,Ue,fe,ve,C,A,W,$,me,G,Ie,J,Re,ye,de,he,Ke,q,te,Ee;function z(){Ve=new Nx(k),Ve.init(),q=new hy(k,Ve),be=new Ex(k,Ve,e,q),Te=new ly(k,Ve),be.reversedDepthBuffer&&f&&Te.buffers.depth.setReversed(!0),He=new Ox(k),Me=new Z_,Ue=new uy(k,Ve,Te,Me,be,q,He),fe=new Rx(x),ve=new Lx(x),C=new Gg(k),te=new Tx(k,C),A=new Fx(k,C,He,te),W=new kx(k,A,C,He),de=new Bx(k,be,Ue),J=new Cx(Me),$=new K_(x,fe,ve,Ve,be,te,J),me=new my(x,Me),G=new $_,Ie=new sy(Ve),ye=new wx(x,fe,ve,Te,W,d,c),Re=new ay(x,W,be),Ee=new gy(k,He,be,Te),he=new Ax(k,Ve,He),Ke=new Ux(k,Ve,He),He.programs=$.programs,x.capabilities=be,x.extensions=Ve,x.properties=Me,x.renderLists=G,x.shadowMap=Re,x.state=Te,x.info=He}z();let oe=new Zu(x,k);this.xr=oe,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let P=Ve.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Ve.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(P){P!==void 0&&(O=P,this.setSize(V,F,!1))},this.getSize=function(P){return P.set(V,F)},this.setSize=function(P,X,Q=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=P,F=X,t.width=Math.floor(P*O),t.height=Math.floor(X*O),Q===!0&&(t.style.width=P+"px",t.style.height=X+"px"),this.setViewport(0,0,P,X)},this.getDrawingBufferSize=function(P){return P.set(V*O,F*O).floor()},this.setDrawingBufferSize=function(P,X,Q){V=P,F=X,O=Q,t.width=Math.floor(P*Q),t.height=Math.floor(X*Q),this.setViewport(0,0,P,X)},this.getCurrentViewport=function(P){return P.copy(R)},this.getViewport=function(P){return P.copy(K)},this.setViewport=function(P,X,Q,ne){P.isVector4?K.set(P.x,P.y,P.z,P.w):K.set(P,X,Q,ne),Te.viewport(R.copy(K).multiplyScalar(O).round())},this.getScissor=function(P){return P.copy(ge)},this.setScissor=function(P,X,Q,ne){P.isVector4?ge.set(P.x,P.y,P.z,P.w):ge.set(P,X,Q,ne),Te.scissor(N.copy(ge).multiplyScalar(O).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(P){Te.setScissorTest(Pe=P)},this.setOpaqueSort=function(P){H=P},this.setTransparentSort=function(P){ee=P},this.getClearColor=function(P){return P.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(P=!0,X=!0,Q=!0){let ne=0;if(P){let Y=!1;if(I!==null){let Ae=I.texture.format;Y=Ae===bc||Ae===gc||Ae===mc}if(Y){let Ae=I.texture.type,Fe=Ae===ci||Ae===os||Ae===Pr||Ae===Ir||Ae===dc||Ae===pc,We=ye.getClearColor(),E=ye.getClearAlpha(),j=We.r,ie=We.g,xe=We.b;Fe?(g[0]=j,g[1]=ie,g[2]=xe,g[3]=E,k.clearBufferuiv(k.COLOR,0,g)):(b[0]=j,b[1]=ie,b[2]=xe,b[3]=E,k.clearBufferiv(k.COLOR,0,b))}else ne|=k.COLOR_BUFFER_BIT}X&&(ne|=k.DEPTH_BUFFER_BIT),Q&&(ne|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),ye.dispose(),G.dispose(),Ie.dispose(),Me.dispose(),fe.dispose(),ve.dispose(),W.dispose(),te.dispose(),Ee.dispose(),$.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Ze),oe.removeEventListener("sessionend",qe),ht.stop()};function ae(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let P=He.autoReset,X=Re.enabled,Q=Re.autoUpdate,ne=Re.needsUpdate,Y=Re.type;z(),He.autoReset=P,Re.enabled=X,Re.autoUpdate=Q,Re.needsUpdate=ne,Re.type=Y}function _e(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function le(P){let X=P.target;X.removeEventListener("dispose",le),ke(X)}function ke(P){et(P),Me.remove(P)}function et(P){let X=Me.get(P).programs;X!==void 0&&(X.forEach(function(Q){$.releaseProgram(Q)}),P.isShaderMaterial&&$.releaseShaderCache(P))}this.renderBufferDirect=function(P,X,Q,ne,Y,Ae){X===null&&(X=we);let Fe=Y.isMesh&&Y.matrixWorld.determinant()<0,We=Gn(P,X,Q,ne,Y);Te.setMaterial(ne,Fe);let E=Q.index,j=1;if(ne.wireframe===!0){if(E=A.getWireframeAttribute(Q),E===void 0)return;j=2}let ie=Q.drawRange,xe=Q.attributes.position,Ce=ie.start*j,$e=(ie.start+ie.count)*j;Ae!==null&&(Ce=Math.max(Ce,Ae.start*j),$e=Math.min($e,(Ae.start+Ae.count)*j)),E!==null?(Ce=Math.max(Ce,0),$e=Math.min($e,E.count)):xe!=null&&(Ce=Math.max(Ce,0),$e=Math.min($e,xe.count));let Qe=$e-Ce;if(Qe<0||Qe===1/0)return;te.setup(Y,ne,We,Q,E);let nt,st=he;if(E!==null&&(nt=C.get(E),st=Ke,st.setIndex(nt)),Y.isMesh)ne.wireframe===!0?(Te.setLineWidth(ne.wireframeLinewidth*ot()),st.setMode(k.LINES)):st.setMode(k.TRIANGLES);else if(Y.isLine){let Le=ne.linewidth;Le===void 0&&(Le=1),Te.setLineWidth(Le*ot()),Y.isLineSegments?st.setMode(k.LINES):Y.isLineLoop?st.setMode(k.LINE_LOOP):st.setMode(k.LINE_STRIP)}else Y.isPoints?st.setMode(k.POINTS):Y.isSprite&&st.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)xr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),st.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))st.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Le=Y._multiDrawStarts,lt=Y._multiDrawCounts,Xe=Y._multiDrawCount,Tt=E?C.get(E).bytesPerElement:1,Bn=Me.get(ne).currentProgram.getUniforms();for(let ln=0;ln<Xe;ln++)Bn.setValue(k,"_gl_DrawID",ln),st.render(Le[ln]/Tt,lt[ln])}else if(Y.isInstancedMesh)st.renderInstances(Ce,Qe,Y.count);else if(Q.isInstancedBufferGeometry){let Le=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,lt=Math.min(Q.instanceCount,Le);st.renderInstances(Ce,Qe,lt)}else st.render(Ce,Qe)};function xt(P,X,Q){P.transparent===!0&&P.side===Ot&&P.forceSinglePass===!1?(P.side=tn,P.needsUpdate=!0,_t(P,X,Q),P.side=_n,P.needsUpdate=!0,_t(P,X,Q),P.side=Ot):_t(P,X,Q)}this.compile=function(P,X,Q=null){Q===null&&(Q=P),p=Ie.get(Q),p.init(X),_.push(p),Q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),P!==Q&&P.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let ne=new Set;return P.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Ae=Y.material;if(Ae)if(Array.isArray(Ae))for(let Fe=0;Fe<Ae.length;Fe++){let We=Ae[Fe];xt(We,Q,Y),ne.add(We)}else xt(Ae,Q,Y),ne.add(Ae)}),p=_.pop(),ne},this.compileAsync=function(P,X,Q=null){let ne=this.compile(P,X,Q);return new Promise(Y=>{function Ae(){if(ne.forEach(function(Fe){Me.get(Fe).currentProgram.isReady()&&ne.delete(Fe)}),ne.size===0){Y(P);return}setTimeout(Ae,10)}Ve.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let dt=null;function ce(P){dt&&dt(P)}function Ze(){ht.stop()}function qe(){ht.start()}let ht=new cp;ht.setAnimationLoop(ce),typeof self<"u"&&ht.setContext(self),this.setAnimationLoop=function(P){dt=P,oe.setAnimationLoop(P),P===null?ht.stop():ht.start()},oe.addEventListener("sessionstart",Ze),oe.addEventListener("sessionend",qe),this.render=function(P,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(X),X=oe.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,X,I),p=Ie.get(P,_.length),p.init(X),_.push(p),se.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Be.setFromProjectionMatrix(se,ii,X.reversedDepth),Z=this.localClippingEnabled,pe=J.init(this.clippingPlanes,Z),m=G.get(P,v.length),m.init(),v.push(m),oe.enabled===!0&&oe.isPresenting===!0){let Ae=x.xr.getDepthSensingMesh();Ae!==null&&Je(Ae,X,-1/0,x.sortObjects)}Je(P,X,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(H,ee),Ne=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Ne&&ye.addToRenderList(m,P),this.info.render.frame++,pe===!0&&J.beginShadows();let Q=p.state.shadowsArray;Re.render(Q,P,X),pe===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=m.opaque,Y=m.transmissive;if(p.setupLights(),X.isArrayCamera){let Ae=X.cameras;if(Y.length>0)for(let Fe=0,We=Ae.length;Fe<We;Fe++){let E=Ae[Fe];pt(ne,Y,P,E)}Ne&&ye.render(P);for(let Fe=0,We=Ae.length;Fe<We;Fe++){let E=Ae[Fe];it(m,P,E,E.viewport)}}else Y.length>0&&pt(ne,Y,P,X),Ne&&ye.render(P),it(m,P,X);I!==null&&y===0&&(Ue.updateMultisampleRenderTarget(I),Ue.updateRenderTargetMipmap(I)),P.isScene===!0&&P.onAfterRender(x,P,X),te.resetDefaultState(),T=-1,w=null,_.pop(),_.length>0?(p=_[_.length-1],pe===!0&&J.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Je(P,X,Q,ne){if(P.visible===!1)return;if(P.layers.test(X.layers)){if(P.isGroup)Q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(X);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Be.intersectsSprite(P)){ne&&Se.setFromMatrixPosition(P.matrixWorld).applyMatrix4(se);let Fe=W.update(P),We=P.material;We.visible&&m.push(P,Fe,We,Q,Se.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Be.intersectsObject(P))){let Fe=W.update(P),We=P.material;if(ne&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Se.copy(P.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Se.copy(Fe.boundingSphere.center)),Se.applyMatrix4(P.matrixWorld).applyMatrix4(se)),Array.isArray(We)){let E=Fe.groups;for(let j=0,ie=E.length;j<ie;j++){let xe=E[j],Ce=We[xe.materialIndex];Ce&&Ce.visible&&m.push(P,Fe,Ce,Q,Se.z,xe)}}else We.visible&&m.push(P,Fe,We,Q,Se.z,null)}}let Ae=P.children;for(let Fe=0,We=Ae.length;Fe<We;Fe++)Je(Ae[Fe],X,Q,ne)}function it(P,X,Q,ne){let Y=P.opaque,Ae=P.transmissive,Fe=P.transparent;p.setupLightsView(Q),pe===!0&&J.setGlobalState(x.clippingPlanes,Q),ne&&Te.viewport(R.copy(ne)),Y.length>0&&Pt(Y,X,Q),Ae.length>0&&Pt(Ae,X,Q),Fe.length>0&&Pt(Fe,X,Q),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function pt(P,X,Q,ne){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ne.id]===void 0&&(p.state.transmissionRenderTarget[ne.id]=new yn(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?Kn:ci,minFilter:An,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let Ae=p.state.transmissionRenderTarget[ne.id],Fe=ne.viewport||R;Ae.setSize(Fe.z*x.transmissionResolutionScale,Fe.w*x.transmissionResolutionScale);let We=x.getRenderTarget(),E=x.getActiveCubeFace(),j=x.getActiveMipmapLevel();x.setRenderTarget(Ae),x.getClearColor(U),B=x.getClearAlpha(),B<1&&x.setClearColor(16777215,.5),x.clear(),Ne&&ye.render(Q);let ie=x.toneMapping;x.toneMapping=Wi;let xe=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),p.setupLightsView(ne),pe===!0&&J.setGlobalState(x.clippingPlanes,ne),Pt(P,Q,ne),Ue.updateMultisampleRenderTarget(Ae),Ue.updateRenderTargetMipmap(Ae),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let $e=0,Qe=X.length;$e<Qe;$e++){let nt=X[$e],st=nt.object,Le=nt.geometry,lt=nt.material,Xe=nt.group;if(lt.side===Ot&&st.layers.test(ne.layers)){let Tt=lt.side;lt.side=tn,lt.needsUpdate=!0,Cn(st,Q,ne,Le,lt,Xe),lt.side=Tt,lt.needsUpdate=!0,Ce=!0}}Ce===!0&&(Ue.updateMultisampleRenderTarget(Ae),Ue.updateRenderTargetMipmap(Ae))}x.setRenderTarget(We,E,j),x.setClearColor(U,B),xe!==void 0&&(ne.viewport=xe),x.toneMapping=ie}function Pt(P,X,Q){let ne=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,Ae=P.length;Y<Ae;Y++){let Fe=P[Y],We=Fe.object,E=Fe.geometry,j=Fe.group,ie=Fe.material;ie.allowOverride===!0&&ne!==null&&(ie=ne),We.layers.test(Q.layers)&&Cn(We,X,Q,E,ie,j)}}function Cn(P,X,Q,ne,Y,Ae){P.onBeforeRender(x,X,Q,ne,Y,Ae),P.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Y.onBeforeRender(x,X,Q,ne,P,Ae),Y.transparent===!0&&Y.side===Ot&&Y.forceSinglePass===!1?(Y.side=tn,Y.needsUpdate=!0,x.renderBufferDirect(Q,X,ne,Y,P,Ae),Y.side=_n,Y.needsUpdate=!0,x.renderBufferDirect(Q,X,ne,Y,P,Ae),Y.side=Ot):x.renderBufferDirect(Q,X,ne,Y,P,Ae),P.onAfterRender(x,X,Q,ne,Y,Ae)}function _t(P,X,Q){X.isScene!==!0&&(X=we);let ne=Me.get(P),Y=p.state.lights,Ae=p.state.shadowsArray,Fe=Y.state.version,We=$.getParameters(P,Y.state,Ae,X,Q),E=$.getProgramCacheKey(We),j=ne.programs;ne.environment=P.isMeshStandardMaterial?X.environment:null,ne.fog=X.fog,ne.envMap=(P.isMeshStandardMaterial?ve:fe).get(P.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&P.envMap===null?X.environmentRotation:P.envMapRotation,j===void 0&&(P.addEventListener("dispose",le),j=new Map,ne.programs=j);let ie=j.get(E);if(ie!==void 0){if(ne.currentProgram===ie&&ne.lightsStateVersion===Fe)return Ft(P,We),ie}else We.uniforms=$.getUniforms(P),P.onBeforeCompile(We,x),ie=$.acquireProgram(We,E),j.set(E,ie),ne.uniforms=We.uniforms;let xe=ne.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(xe.clippingPlanes=J.uniform),Ft(P,We),ne.needsLights=di(P),ne.lightsStateVersion=Fe,ne.needsLights&&(xe.ambientLightColor.value=Y.state.ambient,xe.lightProbe.value=Y.state.probe,xe.directionalLights.value=Y.state.directional,xe.directionalLightShadows.value=Y.state.directionalShadow,xe.spotLights.value=Y.state.spot,xe.spotLightShadows.value=Y.state.spotShadow,xe.rectAreaLights.value=Y.state.rectArea,xe.ltc_1.value=Y.state.rectAreaLTC1,xe.ltc_2.value=Y.state.rectAreaLTC2,xe.pointLights.value=Y.state.point,xe.pointLightShadows.value=Y.state.pointShadow,xe.hemisphereLights.value=Y.state.hemi,xe.directionalShadowMap.value=Y.state.directionalShadowMap,xe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,xe.spotShadowMap.value=Y.state.spotShadowMap,xe.spotLightMatrix.value=Y.state.spotLightMatrix,xe.spotLightMap.value=Y.state.spotLightMap,xe.pointShadowMap.value=Y.state.pointShadowMap,xe.pointShadowMatrix.value=Y.state.pointShadowMatrix),ne.currentProgram=ie,ne.uniformsList=null,ie}function zt(P){if(P.uniformsList===null){let X=P.currentProgram.getUniforms();P.uniformsList=Or.seqWithValue(X.seq,P.uniforms)}return P.uniformsList}function Ft(P,X){let Q=Me.get(P);Q.outputColorSpace=X.outputColorSpace,Q.batching=X.batching,Q.batchingColor=X.batchingColor,Q.instancing=X.instancing,Q.instancingColor=X.instancingColor,Q.instancingMorph=X.instancingMorph,Q.skinning=X.skinning,Q.morphTargets=X.morphTargets,Q.morphNormals=X.morphNormals,Q.morphColors=X.morphColors,Q.morphTargetsCount=X.morphTargetsCount,Q.numClippingPlanes=X.numClippingPlanes,Q.numIntersection=X.numClipIntersection,Q.vertexAlphas=X.vertexAlphas,Q.vertexTangents=X.vertexTangents,Q.toneMapping=X.toneMapping}function Gn(P,X,Q,ne,Y){X.isScene!==!0&&(X=we),Ue.resetTextureUnits();let Ae=X.fog,Fe=ne.isMeshStandardMaterial?X.environment:null,We=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:hn,E=(ne.isMeshStandardMaterial?ve:fe).get(ne.envMap||Fe),j=ne.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ie=!!Q.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),xe=!!Q.morphAttributes.position,Ce=!!Q.morphAttributes.normal,$e=!!Q.morphAttributes.color,Qe=Wi;ne.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Qe=x.toneMapping);let nt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,st=nt!==void 0?nt.length:0,Le=Me.get(ne),lt=p.state.lights;if(pe===!0&&(Z===!0||P!==w)){let Sn=P===w&&ne.id===T;J.setState(ne,P,Sn)}let Xe=!1;ne.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==lt.state.version||Le.outputColorSpace!==We||Y.isBatchedMesh&&Le.batching===!1||!Y.isBatchedMesh&&Le.batching===!0||Y.isBatchedMesh&&Le.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Le.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Le.instancing===!1||!Y.isInstancedMesh&&Le.instancing===!0||Y.isSkinnedMesh&&Le.skinning===!1||!Y.isSkinnedMesh&&Le.skinning===!0||Y.isInstancedMesh&&Le.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Le.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Le.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Le.instancingMorph===!1&&Y.morphTexture!==null||Le.envMap!==E||ne.fog===!0&&Le.fog!==Ae||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==J.numPlanes||Le.numIntersection!==J.numIntersection)||Le.vertexAlphas!==j||Le.vertexTangents!==ie||Le.morphTargets!==xe||Le.morphNormals!==Ce||Le.morphColors!==$e||Le.toneMapping!==Qe||Le.morphTargetsCount!==st)&&(Xe=!0):(Xe=!0,Le.__version=ne.version);let Tt=Le.currentProgram;Xe===!0&&(Tt=_t(ne,X,Y));let Bn=!1,ln=!1,gs=!1,Vt=Tt.getUniforms(),Wn=Le.uniforms;if(Te.useProgram(Tt.program)&&(Bn=!0,ln=!0,gs=!0),ne.id!==T&&(T=ne.id,ln=!0),Bn||w!==P){Te.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Vt.setValue(k,"projectionMatrix",P.projectionMatrix),Vt.setValue(k,"viewMatrix",P.matrixWorldInverse);let Rn=Vt.map.cameraPosition;Rn!==void 0&&Rn.setValue(k,ue.setFromMatrixPosition(P.matrixWorld)),be.logarithmicDepthBuffer&&Vt.setValue(k,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Vt.setValue(k,"isOrthographic",P.isOrthographicCamera===!0),w!==P&&(w=P,ln=!0,gs=!0)}if(Y.isSkinnedMesh){Vt.setOptional(k,Y,"bindMatrix"),Vt.setOptional(k,Y,"bindMatrixInverse");let Sn=Y.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),Vt.setValue(k,"boneTexture",Sn.boneTexture,Ue))}Y.isBatchedMesh&&(Vt.setOptional(k,Y,"batchingTexture"),Vt.setValue(k,"batchingTexture",Y._matricesTexture,Ue),Vt.setOptional(k,Y,"batchingIdTexture"),Vt.setValue(k,"batchingIdTexture",Y._indirectTexture,Ue),Vt.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Vt.setValue(k,"batchingColorTexture",Y._colorsTexture,Ue));let Xn=Q.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&de.update(Y,Q,Tt),(ln||Le.receiveShadow!==Y.receiveShadow)&&(Le.receiveShadow=Y.receiveShadow,Vt.setValue(k,"receiveShadow",Y.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(Wn.envMap.value=E,Wn.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&X.environment!==null&&(Wn.envMapIntensity.value=X.environmentIntensity),ln&&(Vt.setValue(k,"toneMappingExposure",x.toneMappingExposure),Le.needsLights&&ps(Wn,gs),Ae&&ne.fog===!0&&me.refreshFogUniforms(Wn,Ae),me.refreshMaterialUniforms(Wn,ne,O,F,p.state.transmissionRenderTarget[P.id]),Or.upload(k,zt(Le),Wn,Ue)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Or.upload(k,zt(Le),Wn,Ue),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Vt.setValue(k,"center",Y.center),Vt.setValue(k,"modelViewMatrix",Y.modelViewMatrix),Vt.setValue(k,"normalMatrix",Y.normalMatrix),Vt.setValue(k,"modelMatrix",Y.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let Sn=ne.uniformsGroups;for(let Rn=0,Pl=Sn.length;Rn<Pl;Rn++){let bs=Sn[Rn];Ee.update(bs,Tt),Ee.bind(bs,Tt)}}return Tt}function ps(P,X){P.ambientLightColor.needsUpdate=X,P.lightProbe.needsUpdate=X,P.directionalLights.needsUpdate=X,P.directionalLightShadows.needsUpdate=X,P.pointLights.needsUpdate=X,P.pointLightShadows.needsUpdate=X,P.spotLights.needsUpdate=X,P.spotLightShadows.needsUpdate=X,P.rectAreaLights.needsUpdate=X,P.hemisphereLights.needsUpdate=X}function di(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(P,X,Q){let ne=Me.get(P);ne.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),Me.get(P.texture).__webglTexture=X,Me.get(P.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:Q,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,X){let Q=Me.get(P);Q.__webglFramebuffer=X,Q.__useDefaultFramebuffer=X===void 0};let ms=k.createFramebuffer();this.setRenderTarget=function(P,X=0,Q=0){I=P,S=X,y=Q;let ne=!0,Y=null,Ae=!1,Fe=!1;if(P){let E=Me.get(P);if(E.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(k.FRAMEBUFFER,null),ne=!1;else if(E.__webglFramebuffer===void 0)Ue.setupRenderTarget(P);else if(E.__hasExternalTextures)Ue.rebindTextures(P,Me.get(P.texture).__webglTexture,Me.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let xe=P.depthTexture;if(E.__boundDepthTexture!==xe){if(xe!==null&&Me.has(xe)&&(P.width!==xe.image.width||P.height!==xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(P)}}let j=P.texture;(j.isData3DTexture||j.isDataArrayTexture||j.isCompressedArrayTexture)&&(Fe=!0);let ie=Me.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ie[X])?Y=ie[X][Q]:Y=ie[X],Ae=!0):P.samples>0&&Ue.useMultisampledRTT(P)===!1?Y=Me.get(P).__webglMultisampledFramebuffer:Array.isArray(ie)?Y=ie[Q]:Y=ie,R.copy(P.viewport),N.copy(P.scissor),L=P.scissorTest}else R.copy(K).multiplyScalar(O).floor(),N.copy(ge).multiplyScalar(O).floor(),L=Pe;if(Q!==0&&(Y=ms),Te.bindFramebuffer(k.FRAMEBUFFER,Y)&&ne&&Te.drawBuffers(P,Y),Te.viewport(R),Te.scissor(N),Te.setScissorTest(L),Ae){let E=Me.get(P.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+X,E.__webglTexture,Q)}else if(Fe){let E=X;for(let j=0;j<P.textures.length;j++){let ie=Me.get(P.textures[j]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+j,ie.__webglTexture,Q,E)}}else if(P!==null&&Q!==0){let E=Me.get(P.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,E.__webglTexture,Q)}T=-1},this.readRenderTargetPixels=function(P,X,Q,ne,Y,Ae,Fe,We=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let E=Me.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Fe!==void 0&&(E=E[Fe]),E){Te.bindFramebuffer(k.FRAMEBUFFER,E);try{let j=P.textures[We],ie=j.format,xe=j.type;if(!be.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=P.width-ne&&Q>=0&&Q<=P.height-Y&&(P.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+We),k.readPixels(X,Q,ne,Y,q.convert(ie),q.convert(xe),Ae))}finally{let j=I!==null?Me.get(I).__webglFramebuffer:null;Te.bindFramebuffer(k.FRAMEBUFFER,j)}}},this.readRenderTargetPixelsAsync=async function(P,X,Q,ne,Y,Ae,Fe,We=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let E=Me.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Fe!==void 0&&(E=E[Fe]),E)if(X>=0&&X<=P.width-ne&&Q>=0&&Q<=P.height-Y){Te.bindFramebuffer(k.FRAMEBUFFER,E);let j=P.textures[We],ie=j.format,xe=j.type;if(!be.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ce=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ce),k.bufferData(k.PIXEL_PACK_BUFFER,Ae.byteLength,k.STREAM_READ),P.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+We),k.readPixels(X,Q,ne,Y,q.convert(ie),q.convert(xe),0);let $e=I!==null?Me.get(I).__webglFramebuffer:null;Te.bindFramebuffer(k.FRAMEBUFFER,$e);let Qe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Ud(k,Qe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ce),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ae),k.deleteBuffer(Ce),k.deleteSync(Qe),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,X=null,Q=0){let ne=Math.pow(2,-Q),Y=Math.floor(P.image.width*ne),Ae=Math.floor(P.image.height*ne),Fe=X!==null?X.x:0,We=X!==null?X.y:0;Ue.setTexture2D(P,0),k.copyTexSubImage2D(k.TEXTURE_2D,Q,0,0,Fe,We,Y,Ae),Te.unbindTexture()};let Js=k.createFramebuffer(),ji=k.createFramebuffer();this.copyTextureToTexture=function(P,X,Q=null,ne=null,Y=0,Ae=null){Ae===null&&(Y!==0?(xr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ae=Y,Y=0):Ae=0);let Fe,We,E,j,ie,xe,Ce,$e,Qe,nt=P.isCompressedTexture?P.mipmaps[Ae]:P.image;if(Q!==null)Fe=Q.max.x-Q.min.x,We=Q.max.y-Q.min.y,E=Q.isBox3?Q.max.z-Q.min.z:1,j=Q.min.x,ie=Q.min.y,xe=Q.isBox3?Q.min.z:0;else{let Xn=Math.pow(2,-Y);Fe=Math.floor(nt.width*Xn),We=Math.floor(nt.height*Xn),P.isDataArrayTexture?E=nt.depth:P.isData3DTexture?E=Math.floor(nt.depth*Xn):E=1,j=0,ie=0,xe=0}ne!==null?(Ce=ne.x,$e=ne.y,Qe=ne.z):(Ce=0,$e=0,Qe=0);let st=q.convert(X.format),Le=q.convert(X.type),lt;X.isData3DTexture?(Ue.setTexture3D(X,0),lt=k.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Ue.setTexture2DArray(X,0),lt=k.TEXTURE_2D_ARRAY):(Ue.setTexture2D(X,0),lt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,X.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,X.unpackAlignment);let Xe=k.getParameter(k.UNPACK_ROW_LENGTH),Tt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Bn=k.getParameter(k.UNPACK_SKIP_PIXELS),ln=k.getParameter(k.UNPACK_SKIP_ROWS),gs=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,nt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,nt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,j),k.pixelStorei(k.UNPACK_SKIP_ROWS,ie),k.pixelStorei(k.UNPACK_SKIP_IMAGES,xe);let Vt=P.isDataArrayTexture||P.isData3DTexture,Wn=X.isDataArrayTexture||X.isData3DTexture;if(P.isDepthTexture){let Xn=Me.get(P),Sn=Me.get(X),Rn=Me.get(Xn.__renderTarget),Pl=Me.get(Sn.__renderTarget);Te.bindFramebuffer(k.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,Pl.__webglFramebuffer);for(let bs=0;bs<E;bs++)Vt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Me.get(P).__webglTexture,Y,xe+bs),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Me.get(X).__webglTexture,Ae,Qe+bs)),k.blitFramebuffer(j,ie,Fe,We,Ce,$e,Fe,We,k.DEPTH_BUFFER_BIT,k.NEAREST);Te.bindFramebuffer(k.READ_FRAMEBUFFER,null),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Y!==0||P.isRenderTargetTexture||Me.has(P)){let Xn=Me.get(P),Sn=Me.get(X);Te.bindFramebuffer(k.READ_FRAMEBUFFER,Js),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,ji);for(let Rn=0;Rn<E;Rn++)Vt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Xn.__webglTexture,Y,xe+Rn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Xn.__webglTexture,Y),Wn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Sn.__webglTexture,Ae,Qe+Rn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Sn.__webglTexture,Ae),Y!==0?k.blitFramebuffer(j,ie,Fe,We,Ce,$e,Fe,We,k.COLOR_BUFFER_BIT,k.NEAREST):Wn?k.copyTexSubImage3D(lt,Ae,Ce,$e,Qe+Rn,j,ie,Fe,We):k.copyTexSubImage2D(lt,Ae,Ce,$e,j,ie,Fe,We);Te.bindFramebuffer(k.READ_FRAMEBUFFER,null),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Wn?P.isDataTexture||P.isData3DTexture?k.texSubImage3D(lt,Ae,Ce,$e,Qe,Fe,We,E,st,Le,nt.data):X.isCompressedArrayTexture?k.compressedTexSubImage3D(lt,Ae,Ce,$e,Qe,Fe,We,E,st,nt.data):k.texSubImage3D(lt,Ae,Ce,$e,Qe,Fe,We,E,st,Le,nt):P.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ae,Ce,$e,Fe,We,st,Le,nt.data):P.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ae,Ce,$e,nt.width,nt.height,st,nt.data):k.texSubImage2D(k.TEXTURE_2D,Ae,Ce,$e,Fe,We,st,Le,nt);k.pixelStorei(k.UNPACK_ROW_LENGTH,Xe),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Tt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Bn),k.pixelStorei(k.UNPACK_SKIP_ROWS,ln),k.pixelStorei(k.UNPACK_SKIP_IMAGES,gs),Ae===0&&X.generateMipmaps&&k.generateMipmap(lt),Te.unbindTexture()},this.initRenderTarget=function(P){Me.get(P).__webglFramebuffer===void 0&&Ue.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ue.setTextureCube(P,0):P.isData3DTexture?Ue.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ue.setTexture2DArray(P,0):Ue.setTexture2D(P,0),Te.unbindTexture()},this.resetState=function(){S=0,y=0,I=null,Te.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var dp={type:"change"},Qu={type:"start"},mp={type:"end"},el=new jn,pp=new Ut,by=Math.cos(70*Ct.DEG2RAD),rn=new D,Nn=2*Math.PI,Rt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},$u=1e-6,zr=class extends Uo{constructor(e,t=null){super(e,t),this.state=Rt.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ss.ROTATE,MIDDLE:ss.DOLLY,RIGHT:ss.PAN},this.touches={ONE:rs.ROTATE,TWO:rs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new qt,this._lastTargetPosition=new D,this._quat=new qt().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Cr,this._sphericalDelta=new Cr,this._scale=1,this._panOffset=new D,this._rotateStart=new Ge,this._rotateEnd=new Ge,this._rotateDelta=new Ge,this._panStart=new Ge,this._panEnd=new Ge,this._panDelta=new Ge,this._dollyStart=new Ge,this._dollyEnd=new Ge,this._dollyDelta=new Ge,this._dollyDirection=new D,this._mouse=new Ge,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=_y.bind(this),this._onPointerDown=xy.bind(this),this._onPointerUp=yy.bind(this),this._onContextMenu=Ey.bind(this),this._onMouseWheel=Sy.bind(this),this._onKeyDown=wy.bind(this),this._onTouchStart=Ty.bind(this),this._onTouchMove=Ay.bind(this),this._onMouseDown=vy.bind(this),this._onMouseMove=My.bind(this),this._interceptControlDown=Cy.bind(this),this._interceptControlUp=Ry.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(dp),this.update(),this.state=Rt.NONE}update(e=null){let t=this.object.position;rn.copy(t).sub(this.target),rn.applyQuaternion(this._quat),this._spherical.setFromVector3(rn),this.autoRotate&&this.state===Rt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Nn:n>Math.PI&&(n-=Nn),i<-Math.PI?i+=Nn:i>Math.PI&&(i-=Nn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(rn.setFromSpherical(this._spherical),rn.applyQuaternion(this._quatInverse),t.copy(this.target).add(rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=rn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new D(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(el.origin.copy(this.object.position),el.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(el.direction))<by?this.object.lookAt(this.target):(pp.setFromNormalAndCoplanarPoint(this.object.up,this.target),el.intersectPlane(pp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>$u||8*(1-this._lastQuaternion.dot(this.object.quaternion))>$u||this._lastTargetPosition.distanceToSquared(this.target)>$u?(this.dispatchEvent(dp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Nn/60*this.autoRotateSpeed*e:Nn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){rn.setFromMatrixColumn(t,0),rn.multiplyScalar(-e),this._panOffset.add(rn)}_panUp(e,t){this.screenSpacePanning===!0?rn.setFromMatrixColumn(t,1):(rn.setFromMatrixColumn(t,0),rn.crossVectors(this.object.up,rn)),rn.multiplyScalar(e),this._panOffset.add(rn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;rn.copy(i).sub(this.target);let r=rn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ge,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function xy(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function _y(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function yy(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(mp),this.state=Rt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function vy(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ss.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Rt.DOLLY;break;case ss.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Rt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Rt.ROTATE}break;case ss.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Rt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Rt.PAN}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent(Qu)}function My(s){switch(this.state){case Rt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Rt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Sy(s){this.enabled===!1||this.enableZoom===!1||this.state!==Rt.NONE||(s.preventDefault(),this.dispatchEvent(Qu),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(mp))}function wy(s){this.enabled!==!1&&this._handleKeyDown(s)}function Ty(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case rs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Rt.TOUCH_ROTATE;break;case rs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Rt.TOUCH_PAN;break;default:this.state=Rt.NONE}break;case 2:switch(this.touches.TWO){case rs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Rt.TOUCH_DOLLY_PAN;break;case rs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Rt.TOUCH_DOLLY_ROTATE;break;default:this.state=Rt.NONE}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent(Qu)}function Ay(s){switch(this._trackPointer(s),this.state){case Rt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Rt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Rt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Rt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Rt.NONE}}function Ey(s){this.enabled!==!1&&s.preventDefault()}function Cy(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ry(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var tl=[[205,184,254],[-14,4,14]];function gp(s,e){let t=document.getElementById("openingView"),n=s.domElement;t.append(n);let i=new ts,r=new Et(43,1,1,1600);i.background=new je("#d5e2e4"),i.fog=new Ps("#d5e2e4",85e-5),r.position.fromArray(tl[0]);let o=new zr(r,n);o.target.fromArray(tl[1]),o.update(),o.minDistance=70,o.maxDistance=720,o.maxPolarAngle=Math.PI*.47,o.enablePan=!1;let a=!1,c=!1;function l(){!c&&!document.hidden&&s.render(i,r)}function u(){r.aspect=t.clientWidth/Math.max(1,t.clientHeight),r.updateProjectionMatrix(),s.setSize(t.clientWidth,t.clientHeight,!1),l()}return e.then(({scene:h})=>{c||(i.add(h),u(),document.getElementById("overviewHint").hidden=!1,performance.mark("campus-overview-ready"))},()=>{}),o.addEventListener("start",()=>{a=!0}),o.addEventListener("change",l),addEventListener("resize",u),()=>{c=!0;let h=a?[r.position.toArray(),o.target.toArray()]:null;return removeEventListener("resize",u),o.dispose(),document.querySelector("main").prepend(n),h}}var Py=[{center:new D(-69,8,65),normal:new D(.7339,0,-.67926),offset:-95.8,reach:64},{center:new D(22,8,-75),normal:new D(-.9958,0,-.0911),offset:-15.1,reach:89}];function bp(s){let{renderer:e,scene:t,camera:n,climate:i}=s,r=i.uniforms,o=!1,a=new yn(640,360,{type:Kn,minFilter:An,generateMipmaps:!0}),c=new Et,l=new D,u=new D,h=new Ut,f=0,d=null;return g=>{o&&s.level==="low"&&(a.dispose(),o=!1),n.getWorldDirection(l);let b=s.level==="low"?null:Py.find(y=>n.position.distanceTo(y.center)<y.reach&&y.normal.dot(n.position)>y.offset+.6&&l.dot(y.normal)<-.14);if(!b){r.facadeMix.value=0,d=null;return}if(f-=g,d===b&&f>0)return;f=s.level==="high"?.085:.15,d=b;let m=s.level==="high"?768:512,p=Math.max(1,Math.min(896,Math.round(m/n.aspect)));(a.width!==m||a.height!==p)&&a.setSize(m,p);let{normal:v,offset:_}=b;c.position.copy(n.position).addScaledVector(v,-2*(v.dot(n.position)-_)),c.up.copy(u.set(0,1,0).applyQuaternion(n.quaternion).reflect(v)),c.lookAt(l.reflect(v).add(c.position)),c.near=n.near,c.far=n.far,c.fov=n.fov,c.aspect=n.aspect,c._reversedDepth=n.reversedDepth,c.updateProjectionMatrix(),c.updateMatrixWorld();let x=e.getRenderTarget(),M=e.clippingPlanes[0],S=e.shadowMap.needsUpdate;h.copy(M),M.set(v,-_-.05),r.facadeMix.value=0,r.facadeMap.value=null,e.shadowMap.needsUpdate=!1;try{o=!0,e.setRenderTarget(a),e.render(t,c),r.facadeMatrix.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),r.facadePlane.value.set(v.x,0,v.z,-_)}finally{e.setRenderTarget(x),M.copy(h),e.shadowMap.needsUpdate=S,r.facadeMap.value=a.texture}r.facadeMix.value=1}}function xp(s){let{renderer:e,camera:t,scene:n,climate:i}=s,r=i.uniforms,o=!1,a=new yn(448,252,{type:Kn,minFilter:wt,magFilter:wt}),c=new Et,l=new D,u=new D,h=new D(0,1,0),f=new Ut(h.clone(),3e3);e.clippingPlanes=[f],r.floorImage.value=a.texture;let d=0,g=-1e3;return b=>{o&&s.level==="low"&&(a.dispose(),o=!1);let{x:m,y:p,z:v}=t.position,_=null;if(m>-122&&m<-37&&v>54&&v<130&&p<3.45&&(_=.205),m>-108&&m<-46&&v>-31&&v<2&&p<3.45&&(_=.18),m>22&&m<106&&v>64&&v<111&&p>.4&&p<13&&(_=p>9.05?8.66:p>4.78?4.38:.16),m>-45&&m<45&&v>132&&v<196&&p<3.5&&(_=.18),_===null||p<_+.12||s.level==="low"){r.floorAmount.value=0,d=0;return}if(d-=b,d>0&&g===_)return;d=s.level==="high"?.082:.13,g=_;let x=s.level==="high"?640:448,M=Math.max(1,Math.min(896,Math.round(x/t.aspect)));(a.width!==x||a.height!==M)&&a.setSize(x,M),t.updateMatrixWorld(),c.position.copy(t.position),c.position.y=2*_-p,c.up.copy(u.set(0,1,0).applyQuaternion(t.quaternion).reflect(h)),c.lookAt(l.set(0,0,-1).applyQuaternion(t.quaternion).reflect(h).add(c.position)),c.near=t.near,c.far=t.far,c.fov=t.fov,c.aspect=t.aspect,c._reversedDepth=t.reversedDepth,c.updateProjectionMatrix(),c.updateMatrixWorld();let S=e.getRenderTarget();f.constant=-_-.027,r.floorAmount.value=0,r.floorImage.value=null;let y=e.shadowMap.needsUpdate;e.shadowMap.needsUpdate=!1;try{o=!0,e.setRenderTarget(a),e.render(n,c),r.floorProjection.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),r.floorHeight.value=_}finally{e.shadowMap.needsUpdate=y,f.constant=3e3,e.setRenderTarget(S),r.floorImage.value=a.texture}r.floorAmount.value=1}}async function _p(s,e,t){let[n,i]=await Promise.all([e.loadAsync("turf.glb"),fetch("\u8349\u576A\u70B9\u4F4D.bin").then(g=>{if(!g.ok)throw Error("\u8349\u576A\u70B9\u4F4D");return g.arrayBuffer()})]),r=new Float32Array(i),o=new Map,a=12,c={value:21},l=new yt,u=[];n.scene.traverse(g=>{g.isMesh&&(u[Number(g.name.match(/(\d+)$/)[1])]=g)});for(let g of u){let b=g.material;b.side=Ot,b.roughness=.89,b.onBeforeCompile=m=>{Object.assign(m.uniforms,{swardRange:c,swardField:t.swardField,eGrass:t.eGrass,eClock:t.eClock,eWind:t.eWind}),m.vertexShader=`uniform float swardRange,eClock,eWind;varying float bladeHeight;varying vec2 rootUV;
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
    reflectedLight.indirectDiffuse+=.055*bladeHeight*diffuseColor.rgb;`)}}for(let g=0;g<r.length;g+=6){let b=r[g],m=r[g+2],p=r[g+5],v=Math.floor(b/a),_=Math.floor(m/a),x=v+","+_+","+p;o.has(x)||o.set(x,{x:(v+.5)*a,z:(_+.5)*a,kind:p,indices:[]}),o.get(x).indices.push(g)}let h=new kt;h.name="\u8FD1\u666F\u4FEE\u526A\u8349\u53F6",s.add(h);for(let g of o.values()){let b=u[g.kind],m=new In(b.geometry,b.material,g.indices.length);g.indices.forEach((p,v)=>{l.position.set(r[p],r[p+1]-.001,r[p+2]),l.rotation.y=-r[p+3],l.scale.setScalar(r[p+4]),l.updateMatrix(),m.setMatrixAt(v,l.matrix)}),m.computeBoundingSphere(),m.receiveShadow=!0,m.visible=!1,h.add(m),g.mesh=m,delete g.indices}let f=-1,d=0;return(g,b,m,p)=>{d+=g;let v={low:13,mid:21,high:31}[m];if(d<.13&&f===v)return;d=0,f=c.value=v;let _=(v+a*.73)**2;for(let x of o.values())x.mesh.visible=!p&&(x.x-b.position.x)**2+(x.z-b.position.z)**2+b.position.y**2<_}}function Vr(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new jt,l=0;for(let u=0;u<s.length;++u){let h=s[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=s[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=yp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let b=0;b<o[u].length;++b)d.push(o[u][b][f]);let g=yp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function yp(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new St(o,t,n),c=0;for(let l=0;l<s.length;++l){let u=s[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let b=u.getComponent(f,g);a.setComponent(f+h,g,b)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function eh(s,e){if(e===Eu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Nr||e===Ho){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Nr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var nl=class extends vi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ah(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new vh(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Vi.extractUrlBase(e);o=Vi.resolveURL(l,this.path)}else o=Vi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Er(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Tp){try{o[ut.KHR_BINARY_GLTF]=new Mh(e)}catch(h){i&&i(h);return}r=JSON.parse(o[ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Rh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case ut.KHR_MATERIALS_UNLIT:o[h]=new rh;break;case ut.KHR_DRACO_MESH_COMPRESSION:o[h]=new Sh(r,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:o[h]=new wh;break;case ut.KHR_MESH_QUANTIZATION:o[h]=new Th;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Iy(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},sh=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new je(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],hn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Bs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new zi(u),l.distance=h;break;case"spot":l=new Lo(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),wi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},rh=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return fn}extendParams(e,t,n){let i=[];e.color=new je(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],hn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ht))}return Promise.all(i)}},oh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},ah=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ge(a,a)}return Promise.all(r)}},ch=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},lh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},uh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new je(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],hn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ht)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},hh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},fh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new je().setRGB(a[0],a[1],a[2],hn),Promise.all(r)}},dh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},ph=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new je().setRGB(a[0],a[1],a[2],hn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ht)),Promise.all(r)}},mh=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},gh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},bh=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},xh=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},_h=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},yh=class{constructor(e){this.name=ut.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},vh=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Zn.TRIANGLES&&l.mode!==Zn.TRIANGLE_STRIP&&l.mode!==Zn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let g of h){let b=new Ye,m=new D,p=new qt,v=new D(1,1,1),_=new In(g.geometry,g.material,f);for(let x=0;x<f;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&v.fromBufferAttribute(c.SCALE,x),_.setMatrixAt(x,b.compose(m,p,v));for(let x in c)if(x==="_COLOR_0"){let M=c[x];_.instanceColor=new ns(M.array,M.itemSize,M.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);yt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),d.push(_)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Tp="glTF",Xo=12,vp={JSON:1313821514,BIN:5130562},Mh=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Xo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Tp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Xo,r=new DataView(e,Xo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===vp.JSON){let l=new Uint8Array(e,Xo+o,a);this.content=n.decode(l)}else if(c===vp.BIN){let l=Xo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Sh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Eh[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Eh[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Hr[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let g in d.attributes){let b=d.attributes[g],m=c[g];m!==void 0&&(b.normalized=m)}h(d)},a,l,hn,f)})})}},wh=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Th=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},il=class extends Oi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,g=e*l,b=g-l,m=-2*d+3*f,p=d-f,v=1-m,_=p-f+h;for(let x=0;x!==a;x++){let M=o[b+x+a],S=o[b+x+c]*u,y=o[g+x+a],I=o[g+x]*u;r[x]=v*M+_*S+m*y+p*I}return r}},Dy=new qt,Ah=class extends il{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Dy.fromArray(r).normalize().toArray(r),r}},Zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Hr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Mp={9728:un,9729:wt,9984:hc,9985:Rr,9986:Vs,9987:An},Sp={33071:pi,33648:mr,10497:ri},th={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Eh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},as={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ly={CUBICSPLINE:void 0,LINEAR:Cs,STEP:Es},nh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ny(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ui({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:_n})),s.DefaultMaterial}function js(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function wi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Fy(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Uy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Oy(s){let e,t=s.extensions&&s.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ih(t.attributes):e=s.indices+":"+ih(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+ih(s.targets[n]);return e}function ih(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Ch(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function By(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ky=new Ye,Rh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Iy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Fs(this.options.manager):this.textureLoader=new No(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Er(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return js(r,a,i),wi(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Vi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=th[i.type],a=Hr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new St(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=th[i.type],l=Hr[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,b,m;if(d&&d!==h){let p=Math.floor(f/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,_=t.cache.get(v);_||(b=new l(a,p*d,i.count*d/u),_=new Mr(b,d/u),t.cache.add(v,_)),m=new Sr(_,c,f%d/u,g)}else a===null?b=new l(i.count*c):b=new l(a,f,i.count*c),m=new St(b,c,g);if(i.sparse!==void 0){let p=th.SCALAR,v=Hr[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,M=new v(o[1],_,i.sparse.count*p),S=new l(o[2],x,i.sparse.count*c);a!==null&&(m=new St(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,I=M.length;y<I;y++){let T=M[y];if(m.setX(T,S[y*c]),c>=2&&m.setY(T,S[y*c+1]),c>=3&&m.setZ(T,S[y*c+2]),c>=4&&m.setW(T,S[y*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Mp[f.magFilter]||wt,u.minFilter=Mp[f.minFilter]||An,u.wrapS=Sp[f.wrapS]||ri,u.wrapT=Sp[f.wrapT]||ri,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==un&&u.minFilter!==wt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(b){let m=new en(b);m.needsUpdate=!0,f(m)}),t.load(Vi.resolveURL(h,r.path),g,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),wi(h,o),h.userData.mimeType=o.mimeType||By(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ut.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new is,Pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ar,Pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ui}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[ut.KHR_MATERIALS_UNLIT]){let h=i[ut.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new je(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],hn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Ht)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ot);let u=r.alphaMode||nh.OPAQUE;if(u===nh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===nh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==fn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ge(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==fn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==fn){let h=r.emissiveFactor;a.emissive=new je().setRGB(h[0],h[1],h[2],hn)}return r.emissiveTexture!==void 0&&o!==fn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ht)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),wi(h,r),t.associations.set(h,{materials:e}),r.extensions&&js(i,h,r),h})}createUniqueName(e){let t=At.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return wp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=Oy(l),h=i[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=wp(new jt,l,t),i[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?Ny(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let b=u[d],m=o[d],p,v=l[d];if(m.mode===Zn.TRIANGLES||m.mode===Zn.TRIANGLE_STRIP||m.mode===Zn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new So(b,v):new Lt(b,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Zn.TRIANGLE_STRIP?p.geometry=eh(p.geometry,Ho):m.mode===Zn.TRIANGLE_FAN&&(p.geometry=eh(p.geometry,Nr));else if(m.mode===Zn.LINES)p=new To(b,v);else if(m.mode===Zn.LINE_STRIP)p=new Is(b,v);else if(m.mode===Zn.LINE_LOOP)p=new Ao(b,v);else if(m.mode===Zn.POINTS)p=new Ds(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Uy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),wi(p,r),m.extensions&&js(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&js(i,h[0],r),h[0];let f=new kt;r.extensions&&js(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Et(Ct.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Os(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),wi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new Ye;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new wo(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],g=i.samplers[d.sampler],b=d.target,m=b.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;b.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(g),u.push(b))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],b=h[3],m=h[4],p=[];for(let _=0,x=f.length;_<x;_++){let M=f[_],S=d[_],y=g[_],I=b[_],T=m[_];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let w=n._createAnimationTracks(M,S,y,I,T);if(w)for(let R=0;R<w.length;R++)p.push(w[R])}let v=new Ns(r,void 0,p);return wi(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,ky)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new wr:l.length>1?u=new kt:l.length===1?u=l[0]:u=new yt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),wi(u,r),r.extensions&&js(n,u,r),r.matrix!==void 0){let h=new Ye;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new kt;n.name&&(r.name=i.createUniqueName(n.name)),wi(r,n),n.extensions&&js(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof Pn||f instanceof en)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];as[r.path]===as.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(as[r.path]){case as.weights:l=xi;break;case as.rotation:l=_i;break;case as.translation:case as.scale:l=yi;break;default:switch(n.itemSize){case 1:l=xi;break;case 2:case 3:default:l=yi;break}break}let u=i.interpolation!==void 0?Ly[i.interpolation]:Cs,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+as[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ch(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof _i?Ah:il;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function zy(s,e,t){let n=e.attributes,i=new gt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),a.normalized){let u=Ch(Hr[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,c=new D;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let b=Ch(Hr[f.componentType]);c.multiplyScalar(b)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new vn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function wp(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=Eh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return ft.workingColorSpace!==hn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),wi(s,e),zy(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Fy(s,e.targets,t):s})}var Ap=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?a(e):a(s),r,o=WebAssembly.instantiate(i,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function a(p){for(var v=new Uint8Array(p.length),_=0;_<p.length;++_){var x=p.charCodeAt(_);v[_]=x>96?x-97:x>64?x-39:x+4}for(var M=0,_=0;_<p.length;++_)v[M++]=v[_]<60?n[v[_]]:(v[_]-60)*64+v[++_];return v.buffer.slice(0,M)}function c(p,v,_,x,M,S,y){var I=p.exports.sbrk,T=x+3&-4,w=I(T*M),R=I(S.length),N=new Uint8Array(p.exports.memory.buffer);N.set(S,R);var L=v(w,x,M,R,S.length);if(L==0&&y&&y(w,T,M),_.set(N.subarray(w,w+x*M)),I(w-I(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(p){var v={object:new Worker(p),pending:0,requests:{}};return v.object.onmessage=function(_){var x=_.data;v.pending-=x.count,v.requests[x.id][x.action](x.value),delete v.requests[x.id]},v}function g(p){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),_=new Blob([v],{type:"text/javascript"}),x=URL.createObjectURL(_),M=h.length;M<p;++M)h[M]=d(x);for(var M=p;M<h.length;++M)h[M].object.postMessage({});h.length=p,URL.revokeObjectURL(x)}function b(p,v,_,x,M){for(var S=h[0],y=1;y<h.length;++y)h[y].pending<S.pending&&(S=h[y]);return new Promise(function(I,T){var w=new Uint8Array(_),R=++f;S.pending+=p,S.requests[R]={resolve:I,reject:T},S.object.postMessage({id:R,count:p,size:v,source:w,mode:x,filter:M},[w.buffer])})}function m(p){var v=p.data;if(!v.id)return self.close();self.ready.then(function(_){try{var x=new Uint8Array(v.count*v.size);c(_,_.exports[v.mode],x,v.count,v.size,v.source,_.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:x},[x.buffer])}catch(M){self.postMessage({id:v.id,count:v.count,action:"reject",value:M})}})}return{ready:o,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,v,_,x,M){c(r,r.exports.meshopt_decodeVertexBuffer,p,v,_,x,r.exports[l[M]])},decodeIndexBuffer:function(p,v,_,x){c(r,r.exports.meshopt_decodeIndexBuffer,p,v,_,x)},decodeIndexSequence:function(p,v,_,x){c(r,r.exports.meshopt_decodeIndexSequence,p,v,_,x)},decodeGltfBuffer:function(p,v,_,x,M,S){c(r,r.exports[u[M]],p,v,_,x,r.exports[l[S]])},decodeGltfBufferAsync:function(p,v,_,x,M){return h.length>0?b(p,v,_,u[x],l[M]):o.then(function(){var S=new Uint8Array(p*v);return c(r,r.exports[u[x]],S,p,v,_,r.exports[l[M]]),S})}}})();var cs=matchMedia("(pointer:coarse)").matches||navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4,Ih=[],Ph=0,Ep=!1;function sl(){for(;!document.hidden&&!Ep&&Ph<(cs?1:2)&&Ih.length;){let s=Ih.shift();Ph++,s().finally(()=>{Ph--,sl()})}}function Dh(s){Ep=s,sl()}document.addEventListener("visibilitychange",sl);var Ti=class extends nl{constructor(e){super(e),this.setMeshoptDecoder(Ap)}loadAsync(e,t){return new Promise((n,i)=>{Ih.push(async()=>{try{n(await super.loadAsync(e,t))}catch(r){i(r)}}),sl()})}};function Gr(s){let e=new Set;s.traverse(t=>{if(t.isMesh){t.isInstancedMesh&&e.add(t),e.add(t.geometry);for(let n of[].concat(t.material)){e.add(n);for(let i of Object.values(n))i?.isTexture&&!i.isRenderTargetTexture&&e.add(i)}}});for(let t of e)qo.set(t,(qo.get(t)||0)+1);return()=>{for(let t of e){let n=qo.get(t)-1;n?qo.set(t,n):(qo.delete(t),t.dispose())}e.clear()}}var qo=new WeakMap;function Cp(){let t=new Uint8Array(40960),n=[-18.6,-15.85,-12.85,-9.75,8.6,11.45],i=[4.25,13.2,-22,-27.9,-32];for(let o=0;o<128;o++)for(let a=0;a<320;a++){let c=-40+60*(a+.5)/320,l=-5+24*(o+.5)/128,u=0;for(let d of n){let g=(c-d)**2+(l-1.85)**2;u=Math.max(u,.81*Math.exp(-g/.079)+.16*Math.exp(-g/.31))}for(let d of i){let g=(c-d)**2+(l-2.8)**2;u=Math.max(u,.45*Math.exp(-g/.21))}let h=Math.max(0,Math.abs(c+17.35)-2.34),f=Math.max(0,Math.abs(l+.8)-1.3);u=Math.max(u,.42*Math.exp(-(h**2+f**2)/.19)),t[o*320+a]=Math.min(255,Math.round(u*255))}let r=new bi(t,320,128,li);return r.minFilter=r.magFilter=wt,r.needsUpdate=!0,r}var Rp=`
float cHash(vec2 p){return fract(sin(dot(mod(p,217.),vec2(37.17,79.63)))*4375.13);}
float cNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(cHash(i),cHash(i+vec2(1,0)),f.x),mix(cHash(i+vec2(0,1)),cHash(i+1.),f.x),f.y);}
`;function Vy(s){if(s.getAttribute("leafCenter"))return;let e=s.attributes.position,t=s.index,n=new Int32Array(e.count),i=new Map,r=c=>{for(;n[c]!==c;)n[c]=n[n[c]],c=n[c];return c};for(let c=0;c<e.count;c++){let l=[e.getX(c),e.getY(c),e.getZ(c)].map(u=>Math.round(u*1e4)).join("/");n[c]=i.get(l)??c,i.set(l,c)}for(let c=0;c<(t?.count||e.count);c+=3){let l=r(t?t.getX(c):c);n[r(t?t.getX(c+1):c+1)]=l,n[r(t?t.getX(c+2):c+2)]=l}let o=new Map,a=new Float32Array(e.count*3);for(let c=0;c<e.count;c++){let l=r(c),u=o.get(l)||[0,0,0,0];u[0]+=e.getX(c),u[1]+=e.getY(c),u[2]+=e.getZ(c),u[3]++,o.set(l,u)}for(let c=0;c<e.count;c++){let l=o.get(r(c));for(let u=0;u<3;u++)a[c*3+u]=l[u]/l[3]}s.setAttribute("leafCenter",new St(a,3))}function Pp(s){let e=new WeakSet,t=new Map,n=[];function i(r,o){if(!r.isMesh||!r.material?.isMeshStandardMaterial)return;let a=r.material,c=a.name,l=r.name+" "+(r.parent?.name||""),u=o==="juewen"||r.userData.building==="ZHC-004",h=!!r.geometry.getAttribute("_accessibility"),f=o==="avenue"&&/阔叶/.test(c),d=c==="11 \u6CB3\u5CB8\u8349\u53F6",g=d||f||o==="planting"&&/植被叶色|叶色|草叶|草花|芒草/.test(c),b=f||g&&/落叶乔木/.test(l),m=o==="planting"&&/树皮/.test(c);if(g){let K=a.uuid+(b?"decid":"ground");if(!t.has(K)){let ge=a.clone();ge.addEventListener("dispose",()=>t.delete(K)),t.set(K,ge)}r.material=t.get(K),b&&Vy(r.geometry)}let p=r.material;if(e.has(p))return;e.add(p);let v=/玻璃/.test(c),_=/朱雀河/.test(c),x=/草坪|秋草与裸土|场边种植土|远景草木地/.test(c),M=c==="P2 \u8349\u576A",S=/板铺步道|广场灰砖|门前细缝灰石板/.test(c),y=/沥青|板铺步道|扇弧小料石|广场灰砖|门前细缝灰石板|扇形石铺/.test(c),I=/混凝土|矿物墙面|水平石材|屋面|教学楼砂色|暖砂色露骨料|墙体/.test(c),T=/公共空间地坪|抛光|前厅浅石面|餐厅楼板|公共地面细粒石|枫木拼板/.test(c),w=/抛光水磨石|公共地面细粒石|公共空间地坪|餐厅楼板|暖砂色露骨料|粗磨花岗石|教学楼砂色|校门 · 浅灰清水|15 细骨料/.test(c),R=/炭灰座椅软包|反声顶浅色面|厅壁哑光灰|舞台与阶梯木面|舞台深色/.test(c),N=/枫木拼板/.test(c),L=/校门 · 浅灰清水/.test(c),U=/道路沥青/.test(c),B=/枫木拼板|白蜡木|阶梯木面|体育木地板/.test(c),V=/软包|织物/.test(c),F=/窗框|阳极铝|喷粉金属/.test(c),O=/灯具乳白|乳白漫射|07 线灯/.test(c);if(v||_||O){let K={m:p,glass:v,water:_,lamp:O,original:p.envMapIntensity};n.push(K),p.addEventListener("dispose",()=>{let ge=n.indexOf(K);ge>=0&&n.splice(ge,1)})}let H=p.onBeforeCompile.bind(p),ee=p.customProgramCacheKey();p.onBeforeCompile=(K,ge)=>{H(K,ge),Object.assign(K.uniforms,s),K.vertexShader=`${h?"attribute float _accessibility;varying float fAccess;":""}varying vec3 wPosition; uniform float eClock,eWind,eWinter; ${b?"attribute vec3 leafCenter;":""}
`+K.vertexShader,K.vertexShader=K.vertexShader.replace("#include <project_vertex>",`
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
    #include <project_vertex>`),K.fragmentShader=`${h?"varying float fAccess;":""}${u?"uniform highp sampler3D localSky;":""}varying vec3 wPosition; uniform float eClock,eWind,eWet,eRain,eSnow,eNight,eWinter,eWater;uniform vec3 eLeaf,eGrass,eWake; ${_?"uniform sampler2D riverImage; uniform float riverMix; uniform mat4 riverProjection;":""}${T?"uniform sampler2D floorImage;uniform mat4 floorProjection;uniform float floorHeight,floorAmount;":""}${v?"uniform sampler2D facadeMap;uniform mat4 facadeMatrix;uniform vec4 facadePlane;uniform float facadeMix;":""}uniform sampler2D swardField,mineralTile;uniform sampler2D roofMap,groundContext,swardMap,gateContact; uniform highp sampler3D skyAccess; uniform float eAutumn;
`+Rp+K.fragmentShader,K.fragmentShader=K.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float outsideRoof=texture2D(roofMap,(wPosition.xz+vec2(320.,280.))/640.).r*42.5;
    float exposed=smoothstep(-.8,.0,wPosition.y-outsideRoof);
    float wetPattern=cNoise(wPosition.xz*.19)*.60+.4*cNoise(wPosition.xz*.61);
    float dampness=eWet*${g?"1.":v||I?"mix(.40,1.,exposed)":"exposed"};
    vec2 contextRG=texture2D(groundContext,(wPosition.xz+vec2(320.,280.))/640.).rg;
    float puddle=smoothstep(.64,.79,wetPattern)*dampness;
    ${g?`diffuseColor.rgb*=mix(vec3(1.),${b?"eLeaf":"eGrass"},.32+.67*cNoise(wPosition.xz*.045));`:""}
    ${B||V||F||I?`vec2 grainUV=vec2(wPosition.x+wPosition.y*.49,wPosition.z+wPosition.y*.81)*${B?"vec2(7.,78.)":V?"vec2(180.,205.)":F?"vec2(32.,80.)":"vec2(5.,8.)"};
     float resolved=1.-smoothstep(.12,.7,max(fwidth(grainUV.x),fwidth(grainUV.y)));
     float grain=(cNoise(grainUV)-.5)*resolved;
     diffuseColor.rgb*=1.+grain*${B?".19":V?".14":".067"};`:""}
    ${w?`vec3 faceN=abs(normalize(cross(dFdx(wPosition),dFdy(wPosition))));
     vec2 mineralUV=faceN.y>.72?wPosition.xz:vec2(faceN.x>faceN.z?wPosition.z:wPosition.x,wPosition.y);
     vec3 chip=texture2D(mineralTile,mineralUV/.68).rgb;
     diffuseColor.rgb*=1.+(chip.r-.498)*${T?1.65:.78};
     ${T?`vec2 grid=mineralUV/1.0;vec2 footprint=max(fwidth(grid),.00005);
     vec2 edge=abs(fract(grid+.5)-.5);vec2 seam=(1.-smoothstep(vec2(.0008),vec2(.0008)+footprint,edge))/(1.+footprint*90.);
     diffuseColor.rgb*=1.-max(seam.x,seam.y)*.42;`:""}`:""}
    ${L?`vec2 formUV=vec2(dot(wPosition.xz,vec2(.573576,-.819152)),wPosition.y);
     float mottling=cNoise(formUV*2.2)*.36+cNoise(formUV*10.6)*.39+cNoise(formUV*25.)*.25;
     float sand=cNoise(formUV*230.)*(1.-smoothstep(.2,1.,max(fwidth(formUV.x),fwidth(formUV.y))*230.));
     diffuseColor.rgb*=.79+.37*mottling+.075*sand;`:""}
    ${U?"vec2 gritUV=wPosition.xz*83.;float grit=(cNoise(gritUV)-.5)*(1.-smoothstep(.2,1.3,max(fwidth(gritUV.x),fwidth(gritUV.y))));diffuseColor.rgb*=(.91+.17*cNoise(wPosition.xz*.45)+grit*.28)*.84;":""}
    ${x?"diffuseColor.rgb*=eGrass;":""}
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
    ${y||I||x||g?"diffuseColor.rgb*=1.-dampness*"+(y?".32":".15")+";":""}
    ${y||x?`vec2 litterUV=wPosition.xz*5.;vec2 cell=floor(litterUV),leafUV=fract(litterUV)-.5;
     float seed=cHash(cell);float leaf=(1.-smoothstep(.14,.24,length(vec2(leafUV.x+leafUV.y*(seed-.5),leafUV.y*1.9))))*step(.82,seed)*contextRG.r*eAutumn;
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.29,.15,.052),leaf*(1.-smoothstep(5.,24.,length(vViewPosition))));`:""}
    ${!_&&!v&&!m?`vec3 surfaceN=normalize(cross(dFdx(wPosition),dFdy(wPosition)));
     float deposit=eSnow*exposed*smoothstep(.48,.92,surfaceN.y)*(.42+.55*wetPattern);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.79,.83),deposit*${g?".48":".87"});`:""}`),K.fragmentShader=K.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
    ${w?"roughnessFactor=clamp(roughnessFactor+(chip.r-.50)*.26,.21,.94);":""}
    ${N?"roughnessFactor=clamp(roughnessFactor+.14,.39,.53);":""}
    ${B||V||F||I?"roughnessFactor=clamp(roughnessFactor+grain*.14,.055,.98);":""}
    ${y?"roughnessFactor=mix(roughnessFactor,max(.14,roughnessFactor*.49),dampness);roughnessFactor=mix(roughnessFactor,.075,puddle*.79);":I||g?"roughnessFactor*=1.-.28*dampness;":""}`),K.fragmentShader=K.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
    ${w?`vec2 slopes=chip.gb-vec2(.502);vec3 axisU=faceN.y>.72||faceN.z>=faceN.x?vec3(1,0,0):vec3(0,0,1);vec3 axisV=faceN.y>.72?vec3(0,0,1):vec3(0,1,0);normal=normalize(normal+mat3(viewMatrix)*(axisU*slopes.x+axisV*slopes.y)*${T?.15:.42});`:""}
    ${_?`vec2 waterUV=wPosition.xz;float atDistance=1.-smoothstep(22.,160.,length(vViewPosition));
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
     float bead=1.-smoothstep(.03,.17,length(drop*vec2(1.3,.8)));normal.xy+=drop*bead*eWet*.13*(1.-smoothstep(1.,7.,length(vViewPosition)));`:""}`),v&&(K.fragmentShader=K.fragmentShader.replace("#include <opaque_fragment>",`if(facadeMix>.5){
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
    #include <opaque_fragment>`)),g&&(K.fragmentShader=K.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*.045;`)),!_&&!v&&(K.fragmentShader=K.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
     vec3 sampleP=wPosition+inverseTransformDirection(normal,viewMatrix)*.42;
     float occlusion=texture(skyAccess,(sampleP.xzy+vec3(246.,144.,0.))/vec3(480.,380.,28.)).r;
     ${u?`vec3 localUV=(sampleP.xzy-vec3(12.,54.,0.))/vec3(112.,64.,20.);
     vec2 indoor=texture(localSky,clamp(localUV,.001,.999)).rg;
     if(all(greaterThan(localUV,vec3(0.)))&&all(lessThan(localUV,vec3(1.))))occlusion=max(occlusion,indoor.r*.93+indoor.g*.07);
     `:""}
     ${R?`vec2 theaterOffset=wPosition.xz-vec2(-46.45997,143.0404);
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
     ${R?"reflectedLight.indirectDiffuse+=ceilingBounce;":""}
     ${N?`vec2 glazingOffset=wPosition.xz-vec2(66.,84.);
       float windowFill=.20+.15*exp(-dot(glazingOffset,glazingOffset)*.0018);
       reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.98,.82,.62)*windowFill*(1.-eNight);`:""}
     ${y||x?`vec2 gateDelta=wPosition.xz-vec2(73.209655,149.79822);
     vec2 gateUV=(vec2(dot(gateDelta,vec2(.573576,-.819152)),dot(gateDelta,vec2(.819152,.573576)))+vec2(40.,5.))/vec2(60.,24.);
     if(all(greaterThanEqual(gateUV,vec2(0.)))&&all(lessThanEqual(gateUV,vec2(1.)))&&wPosition.y<.30){
      float contact=texture2D(gateContact,gateUV).r;reflectedLight.indirectDiffuse*=1.-.67*contact;reflectedLight.directDiffuse*=1.-.38*contact;
     }`:""}`)),(y||x)&&(K.fragmentShader=K.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight+=contextRG.g*eNight*diffuseColor.rgb*vec3(1.5,.97,.48);
    #if defined(USE_ENVMAP) && defined(ENVMAP_TYPE_CUBE_UV)
    vec3 reflectDir=reflect(normalize(wPosition-cameraPosition),inverseTransformDirection(normal,viewMatrix));
    outgoingLight=mix(outgoingLight,textureCubeUV(envMap,reflectDir,.17).rgb*(.09+.55*(1.-eNight)),puddle*.40*(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.)));
    #endif
    #include <opaque_fragment>`)),T&&(K.fragmentShader=K.fragmentShader.replace("#include <opaque_fragment>",`vec3 floorN=inverseTransformDirection(normal,viewMatrix);
    if(floorAmount>.5&&floorN.y>.76&&abs(wPosition.y-floorHeight)<.16){
     vec4 pClip=floorProjection*vec4(wPosition,1.);vec2 pUV=pClip.xy/max(.01,pClip.w)*.5+.5;
     float bounds=smoothstep(.0,.035,min(min(pUV.x,pUV.y),min(1.-pUV.x,1.-pUV.y)));
     float glancing=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
     vec2 radius=vec2(.0035,.007)*(1.+roughnessFactor*1.6);
     vec3 reflected=texture2D(floorImage,clamp(pUV,.002,.998)).rgb*.36;
     reflected+=.16*(texture2D(floorImage,clamp(pUV+radius,.002,.998)).rgb+texture2D(floorImage,clamp(pUV-radius,.002,.998)).rgb+texture2D(floorImage,clamp(pUV+vec2(-radius.x,radius.y),.002,.998)).rgb+texture2D(floorImage,clamp(pUV+vec2(radius.x,-radius.y),.002,.998)).rgb);
     outgoingLight=mix(outgoingLight,reflected*vec3(.89,.90,.88),bounds*(${N?".019+.12":".038+.21"}*glancing));
    }
    #include <opaque_fragment>`)),_&&(K.fragmentShader=K.fragmentShader.replace("#include <opaque_fragment>",`float nearBank=smoothstep(14.,23.,abs(wPosition.z-(-145.4+.089*wPosition.x)));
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
    #include <opaque_fragment>`))},p.customProgramCacheKey=()=>ee+["weather12",d,R,w,N,h,u,T,L,U,f,M,S,g,b,m,v,_,x,y,I,B,V,F].join(":"),p.needsUpdate=!0}return{bind:i,materials:n,noise:Rp}}function Ip(){let s=null,e=1,t,n,i,r,o,a,c,l,u,h,f=0,d=0,g=0;function b(M,S=0){let y=t.createGain();return y.gain.value=S,y.connect(M),y}function m(M,S,y,I){let T=t.createBuffer(1,t.sampleRate*5,t.sampleRate),w=T.getChannelData(0),R=0;for(let V=0;V<w.length;V++)R=.82*R+.18*(Math.random()*2-1),w[V]=R;let N=t.createBufferSource(),L=t.createBiquadFilter(),U=t.createStereoPanner();N.buffer=T,N.loop=!0,L.type=y,L.frequency.value=S,U.pan.value=I,N.connect(L).connect(U);let B=b(M);return U.connect(B),N.start(),{g:B,filter:L,stereo:U}}function p(){if(!t){let M=window.AudioContext||window.webkitAudioContext;if(!M)return;t=new M;let S=b(t.destination,.84);n=m(S,520,"lowpass",-.24).g,o=m(S,2400,"bandpass",.42).g;let y=m(S,2700,"lowpass",.08);i=y.g,l=y.filter;let I=m(S,900,"bandpass",-.57);r=I.g,u=I.stereo,h=b(S),a=b(S),c=b(S)}t.state==="suspended"&&t.resume().catch(()=>{})}function v(M,S,y,I,T,w,R=0,N="sine"){let L=t.createOscillator(),U=t.createGain(),B=t.createStereoPanner();L.type=N,L.frequency.setValueAtTime(y,S),L.frequency.exponentialRampToValueAtTime(I,S+T*.7),B.pan.value=R,U.gain.setValueAtTime(1e-4,S),U.gain.exponentialRampToValueAtTime(w,S+Math.min(.2,T*.18)),U.gain.exponentialRampToValueAtTime(1e-4,S+T),L.connect(U).connect(B).connect(M),L.start(S),L.stop(S+T+.05),L.onended=()=>{L.disconnect(),U.disconnect(),B.disconnect()}}function _(M,S,y,I,T,w,R){if(!t||t.state!=="running")return;let N=t.currentTime,L=M.audio?M.ambience*(e<1?.65:1):0,U=1-y*.79,B=(O,H)=>O.gain.setTargetAtTime(H,N,.36),V=-145.4+S.x*.089,F=Math.exp(-Math.hypot(Math.max(0,Math.abs(S.z-V)-19),S.y*.8)/32);if(B(n,L*(.055+.24*w)*U*(1+.15*Math.sin(N*.53))),B(o,L*w*U*(.075+.045*Math.sin(N*.89))),B(i,L*T*.62*U),l.frequency.setTargetAtTime(3100-y*2210,N,.4),B(r,L*F*U*.22),u.pan.setTargetAtTime(R,N,.8),B(c,L*T*(.2+y*.28)),B(h,L*I*U*(1-T*.85)),B(a,M.bgm*e*.42*(s?.level??1)),N>f){if(I>.18&&L>0){let O=Math.sin(N*5)*.8;for(let H=0;H<2;H++)v(h,N+H*.17,2100+H*260,3400-H*200,.13,.022,O)}T>.18&&L>0&&v(c,N+.38,1450,690,.1,.041,-.42),f=N+3.2+Math.random()*4.4}if(N>d){if(M.bgm>0){let O=s?.notes||[50,57,62,64,69,66,57,62],H=440*2**((O[g++%O.length]-69)/12);v(a,N,H,H,3.9,.11,.22*Math.sin(g)),v(a,N+.29,H*1.5,H*1.5,2.8,.03,-.2),s&&v(a,N+.04,H*.5,H*.5,4.2,.033,-.16,"triangle")}d=N+(s?.interval??2.55)}}let x=!1;return{sleep(){t?.state==="running"&&(x=!0,t.suspend().catch(()=>{}))},wake(){x&&(x=!1,t?.resume().catch(()=>{}))},unlock:p,update:_,duck(M){e=M?.32:1},setTheme(M){s=M,g=0,d=Math.min(d,(t?.currentTime||0)+.6)},get state(){return t?.state||"idle"}}}var Nh=["\u6625\u5B63","\u590F\u5B63","\u79CB\u5B63","\u51AC\u5B63"],Fh=["\u6674\u5929","\u9634\u5929","\u5C0F\u96E8","\u4E2D\u96E8","\u8584\u96FE","\u98D8\u96EA"],Dp=Object.freeze({season:"\u590F\u5B63",hour:10.5,timeOfDay:"\u4E0A\u5348",weather:"\u6674\u5929",light:"\u65E5\u5149",wind:.24,water:.65,audio:!1,ambience:.64,bgm:0}),rl={\u6E05\u6668:6.25,\u4E0A\u5348:10.5,\u65E5\u95F4:10.5,\u6B63\u5348:12,\u4E0B\u5348:15,\u9EC4\u91D1\u65F6\u523B:17,\u65E5\u843D:17.85,\u84DD\u8C03:18.55,\u591C\u665A:21.5},Lp=Ct.clamp,ol=Ct.smoothstep,Hy={\u6674\u5929:[.08,0,0,48e-5,0],\u9634\u5929:[.83,0,0,94e-5,.13],\u5C0F\u96E8:[.84,.42,0,.00118,.2],\u4E2D\u96E8:[.98,1,0,.00155,.38],\u8584\u96FE:[.45,0,0,.00182,.06],\u98D8\u96EA:[.78,0,1,.00132,.14]},Lh={\u6625\u5B63:[[1.13,1.22,.81],[1.09,1.14,.9],.04],\u590F\u5B63:[[.89,1.05,.9],[.97,1.03,.94],0],\u79CB\u5B63:[[2.27,1.02,.49],[1.31,1.07,.8],.2],\u51AC\u5B63:[[1.36,.94,.69],[1.46,1.03,.8],.96]};function Np(s,e,t){let n=t?1650:3200,i=new jt,r=new Float32Array(n*3),o=15651,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296);for(let u=0;u<r.length;u++)r[u]=a();i.setAttribute("position",new St(r,3));let c=new is({size:1,transparent:!0,depthWrite:!1,color:t?15002606:12440283,fog:!0});c.onBeforeCompile=u=>{Object.assign(u.uniforms,e),u.vertexShader=`uniform float eClock,eWind,eRain,eFlakes,ePixel; uniform sampler2D roofMap; varying float pFade;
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
  diffuseColor.a*=pFade*${t?"eFlakes*(1.-smoothstep(.16,.5,length(coord)))*.70":"eRain*(1.-smoothstep(.025,.17,abs(coord.x+coord.y*.16)))*(1.-smoothstep(.29,.5,abs(coord.y)))*.63"};`)};let l=new Ds(i,c);return l.frustumCulled=!1,l.renderOrder=4,s.add(l),l.visible=!1,l}async function Fp({scene:s,camera:e,renderer:t,sky:n,sun:i,hemi:r,rooms7:o}){async function a(be,Te){let He=await fetch(be);if(!He.ok)throw Error(be+" "+He.status);let Me=new Uint8Array(await He.arrayBuffer());if(Me.length!==Te)throw Error(be+" \u5C3A\u5BF8");return Me}let c=new Fs,[l,u,h,f,d,...g]=await Promise.all([a("\u906E\u96E8\u9AD8\u5EA6.bin",640*640),a("\u6811\u51A0\u4E0E\u706F\u4F4D.bin",320*320*2),a("\u5EFA\u7B51\u906E\u853D.bin",29184*14),a("\u53A5\u6587\u5206\u5C42\u906E\u853D.bin",7168*20*2),...["\u4FEE\u526A\u8349\u576A.jpg","sward-512.png","aggregate-512.png"].map(be=>c.loadAsync(be))]),b=new bi(l,640,640,li);b.needsUpdate=!0;let m=new bi(u,320,320,Lr);m.minFilter=m.magFilter=wt,m.needsUpdate=!0;let p=be=>({value:be}),v=new Ni(h,192,152,14);v.format=li,v.minFilter=v.magFilter=wt,v.unpackAlignment=1,v.needsUpdate=!0;let _={facadeMix:p(0),facadePlane:p(new mt),facadeMatrix:p(new Ye),facadeMap:p(null),gateContact:p(Cp()),floorImage:p(null),floorProjection:p(new Ye),floorHeight:p(0),floorAmount:p(0),riverImage:p(null),riverMix:p(0),riverProjection:p(new Ye),eWake:p(new D),skyAccess:p(v),roofMap:p(b),groundContext:p(m),eAutumn:p(0),eClock:p(0),eWind:p(.24),eWinter:p(0),eSnow:p(0),eRain:p(0),eFlakes:p(0),eNight:o.night,eWet:p(0),eWater:p(.65),ePixel:p(1),eLeaf:p(new D(...Lh.\u590F\u5B63[0])),eGrass:p(new D(...Lh.\u590F\u5B63[1]))};d.wrapS=d.wrapT=ri,d.colorSpace=Ht,d.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),_.swardMap=p(d);for(let be of g)be.colorSpace=ui,be.wrapS=be.wrapT=ri,be.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy());_.swardField=p(g[0]),_.mineralTile=p(g[1]);let x=new Ni(f,112,64,20);x.format=Lr,x.unpackAlignment=1,x.minFilter=x.magFilter=wt,x.needsUpdate=!0,_.localSky=p(x);let M=Pp(_),S=Ip(),y=Np(s,_,!1),I=Np(s,_,!0),T={...Dp},w=new EventTarget,R=n.material.uniforms;Object.assign(R,{cover:p(.08),eNight:_.eNight,eClock:_.eClock}),n.material.fragmentShader=`uniform float cover,eNight,eClock;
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
  gl_FragColor=vec4(mix(horizon,skyColor,smoothstep(-.085,.09,direction.y)),1.);`),n.material.needsUpdate=!0;let N=10.5,L=.08,U=.0016,B=0,V=-1,F=new D(20,20,20),O=-1,H=0,ee=0,K=0,ge=new D,Pe=new D,Be=new D,pe=new je,Z=new je(16759164),se=new je(16775406),ue=new je(3491419),Se=new je(14148071),we=new je(11977159),Ne=[0,1].map(()=>{let be=new zi(16768947,0,17,2);return s.add(be),be.visible=!0,{p:be,current:null}}),ot=(be,Te,He)=>Number.isFinite(be)?Lp(be,Te,He):void 0;function k(be={}){Nh.includes(be.season)&&(T.season=be.season),Fh.includes(be.weather)&&(T.weather=be.weather),(be.light==="\u65E5\u5149"||be.light==="\u9634\u5929")&&(T.weather=be.light==="\u9634\u5929"?"\u9634\u5929":"\u6674\u5929"),rl[be.timeOfDay]!=null&&(T.hour=rl[be.timeOfDay]);for(let He of["hour","wind","water","ambience","bgm"]){let Me=ot(be[He],0,He==="hour"?24:1);Me!==void 0&&(T[He]=Me)}typeof be.audio=="boolean"&&(T.audio=be.audio),T.light=T.weather==="\u6674\u5929"?"\u65E5\u5149":T.weather,T.timeOfDay=Object.keys(rl).find(He=>rl[He]===T.hour)||"\u81EA\u5B9A\u4E49";let Te=Object.freeze({...T});w.dispatchEvent(new CustomEvent("change",{detail:Te})),dispatchEvent(new CustomEvent("campus:environment",{detail:Te}))}let tt={getState:()=>({...T}),update:k,reset:()=>k(Dp),subscribe(be){let Te=He=>be(He.detail);return w.addEventListener("change",Te),()=>w.removeEventListener("change",Te)}};function Ve(be,Te){B+=be,_.eClock.value=B,_.eWater.value=T.water;let He=1-Math.exp(-3.2*be),Me=1-Math.exp(-.35*be),Ue=Hy[T.weather],fe=Lh[T.season],ve=(T.hour-N+36)%24-12;N=(N+He*ve+24)%24,K+=(.0174533*{\u6625\u5B63:6,\u590F\u5B63:18,\u79CB\u5B63:-3,\u51AC\u5B63:-18}[T.season]-K)*He;let C=(N-12)*Math.PI/12,A=.55,W=Math.sin(A),$=Math.cos(A),me=Math.sin(K),G=Math.cos(K);ge.set(-G*Math.sin(C),W*me+$*G*Math.cos(C),W*G*Math.cos(C)-$*me).normalize();let Ie=ge.y,J=ol(Ie,-.2,.19),Re=1-ol(Ie,-.22,.14),ye=1-ol(Ie,0,.65);L+=(Ue[0]-L)*He,U+=(Ue[3]*(T.weather==="\u8584\u96FE"?2.15:1.04)+1e-4-U)*He,_.eRain.value+=(Ue[1]-_.eRain.value)*He,_.eFlakes.value+=(Ue[2]-_.eFlakes.value)*He,H+=(Ue[1]-H)*(1-Math.exp(-(Ue[1]>H?.55:.13)*be)),_.eWet.value=H,_.eSnow.value+=(Ue[2]-_.eSnow.value)*(1-Math.exp(-.18*be)),_.eWind.value+=(Math.min(1,T.wind+Ue[4])-_.eWind.value)*He,_.eAutumn.value+=((T.season==="\u79CB\u5B63"?1:0)-_.eAutumn.value)*Me,_.eWinter.value+=(fe[2]-_.eWinter.value)*Me,_.eLeaf.value.lerp(Pe.fromArray(fe[0]),Me),_.eGrass.value.lerp(Pe.fromArray(fe[1]),Me),_.eNight.value=Re,_.ePixel.value=t.getPixelRatio(),y.visible=_.eRain.value>.005,I.visible=_.eFlakes.value>.005,y.geometry.setDrawRange(0,Te==="low"?1100:Te==="mid"?2150:3200),I.geometry.setDrawRange(0,Te==="low"?620:Te==="mid"?1100:1650),R.cover.value=L,R.sunPosition.value.copy(ge),R.turbidity.value=2.65+L*4,R.rayleigh.value=1.15+ye*.55;let de=e.position.y>40?245:86,he=de*2/i.shadow.mapSize.x,Ke=Math.round(e.position.x/he)*he,q=Math.round(e.position.z/he)*he;(Math.abs(i.target.position.x-Ke)>3||Math.abs(i.target.position.z-q)>3||i.shadow.camera.right!==de)&&(i.target.position.set(Ke,0,q),Object.assign(i.shadow.camera,{left:-de,right:de,top:de,bottom:-de}),i.shadow.camera.updateProjectionMatrix(),t.shadowMap.needsUpdate=!0),i.position.copy(ge).multiplyScalar(390).add(i.target.position),i.intensity=(.1+2.83*ol(Ie,-.045,.35))*(1-L*.78)*(1-Re),i.color.copy(se).lerp(Z,ye*.98),r.intensity=.21+(.84+L*.32)*J,r.color.setRGB(.47+J*.4,.57+J*.34,.79+J*.2),s.environmentIntensity=.085+J*.43,t.toneMappingExposure=1.18+Re*.13,pe.copy(Se).lerp(we,L).lerp(Z,ye*.15*J).lerp(ue,Re),s.fog.color.copy(pe),s.background.copy(pe),s.fog.density=U,F.distanceToSquared(ge)>2e-6&&i.intensity>.055&&(t.shadowMap.needsUpdate=!0,F.copy(ge));for(let{m:ae,glass:De,water:_e,lamp:le,original:ke}of M.materials){if((De||_e)&&(ae.envMapIntensity=ke*(.095+.905*J)*(1-.22*L)),le&&ae.name==="T3 \u4E73\u767D\u6F2B\u5C04\u9762"){ae.emissive.setRGB(1,.89,.73),ae.emissiveIntensity=1.65;continue}le&&(ae.emissive.setRGB(1,.74,.47),ae.emissiveIntensity=.11+Re*(ae.name.endsWith("1")?1.02:2.5))}let te=e.position,Ee=Math.floor(te.x+320),z=Math.floor(te.z+280),oe=Ee>=0&&Ee<640&&z>=0&&z<640?l[z*640+Ee]/6:0;if(ee+=((te.y<oe-.18?1:0)-ee)*He,B-O>.32){O=B;let ae,De,_e=260,le=260;for(let ke of o.data.lights){let et=(ke.pos[0]-te.x)**2+(ke.pos[1]-te.y)**2+(ke.pos[2]-te.z)**2;et<_e?(De=ae,le=_e,ae=ke,_e=et):et<le&&(De=ke,le=et)}Ne[0].next=ae,Ne[1].next=De}for(let ae of Ne){let De=ae.current!==ae.next,_e=De?0:(ae.current?.power||0)*(.15+.31*ee+.65*Re)*(1-L*.09);ae.p.intensity+=(_e-ae.p.intensity)*Math.min(1,be*(De?15:5)),De&&ae.p.intensity<1&&(ae.current=ae.next,ae.current&&ae.p.position.fromArray(ae.current.pos))}B-V>.13&&(V=B,e.getWorldDirection(Be),S.update(T,te,ee,J,_.eRain.value,_.eWind.value,Lp(-Be.x*.81,-.9,.9)))}return{api:tt,st:T,draw:Ve,bind:M.bind,uniforms:_,sound:S,get indoor(){return ee},get hour(){return N}}}var Up=async s=>{let e=await fetch(s);if(!e.ok)throw Error(s+" "+e.status);return e.json()},Gy={"ZHC-001":[16,-107,81,-3],"ZHC-005":[-49,0,51,99],"ZHC-003":[-118,52,-37,134],"ZHC-002":[-123,-45,-42,8],"ZHC-008":[-47,106,53,200]};async function Op(s,e){let t=await Up("\u5BA4\u5185\u5206\u533A.json"),n=new Map,i=new Map,r=[0,3,5,8,11,14,17],o=256,a=new Uint8Array(o*o*r.length);for(let{pos:[O,H,ee],power:K,group:ge}of t.lights){let Pe=(O+256)/2,Be=(ee+246)/2;r.forEach((pe,Z)=>{let se=H-pe;if(!(se<-.65||se>5.8))for(let ue=Math.max(0,Math.floor(Be)-5);ue<Math.min(o,Be+5);ue++)for(let Se=Math.max(0,Math.floor(Pe)-5);Se<Math.min(o,Pe+5);Se++){let we=4*((Se+.5-Pe)**2+(ue+.5-Be)**2),Ne=Math.exp(-we/(K>500?23:9.5))*(ge===1?.38:ge===2?.72:1)*Math.exp(-Math.abs(se-2)*.12),ot=(Z*o+ue)*o+Se;a[ot]=Math.min(245,a[ot]+Math.round(195*Ne))}})}let c=new Ni(a,o,o,r.length);c.format=li,c.minFilter=c.magFilter=wt,c.unpackAlignment=1,c.needsUpdate=!0;let l={value:0},u=null,h=new WeakSet;function f(O,H=!1){if(h.has(O)||!O.isMeshStandardMaterial)return;h.add(O);let ee=O.onBeforeCompile.bind(O),K=O.customProgramCacheKey();O.onBeforeCompile=(ge,Pe)=>{ee(ge,Pe),ge.uniforms.roomNight=l,ge.uniforms.roomField={value:c},ge.vertexShader=`varying vec3 campusP;
`+ge.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    vec4 roomLocal=vec4(transformed,1.);
    #ifdef USE_INSTANCING
    roomLocal=instanceMatrix*roomLocal;
    #endif
    campusP=(modelMatrix*roomLocal).xyz;`),ge.fragmentShader=`varying vec3 campusP; uniform float roomNight; uniform highp sampler3D roomField;
`+ge.fragmentShader,H?ge.fragmentShader=ge.fragmentShader.replace("#include <opaque_fragment>",`float angle=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),4.2);
    #if defined(USE_ENVMAP) && defined(ENVMAP_TYPE_CUBE_UV)
    vec3 dir=reflect(normalize(campusP-cameraPosition),inverseTransformDirection(normal,viewMatrix));
    vec3 reflection=textureCubeUV(envMap,dir,roughnessFactor).rgb*(.07+.91*(1.-roomNight));
    outgoingLight=mix(outgoingLight*.68,reflection,.44+.50*angle);
    #endif
    diffuseColor.a=clamp(${/门卫窗/.test(O.name)?".54":/淡青/.test(O.name)?".32":".23"}+.60*angle+.025*(1.-roomNight),.13,.87);
    #include <opaque_fragment>`):ge.fragmentShader=ge.fragmentShader.replace("#include <opaque_fragment>",`float slice=campusP.y<3.?campusP.y/3.:campusP.y<5.?1.+(campusP.y-3.)*.5:2.+(campusP.y-5.)/3.;
    float indirect=texture(roomField,vec3((campusP.xz+vec2(256.,246.))/512.,(clamp(slice,0.,6.)+.5)/7.)).r;
    outgoingLight*=.96+.04*indirect;
    outgoingLight+=diffuseColor.rgb*vec3(1.,.80,.60)*indirect*(.26+1.62*roomNight);
    #include <opaque_fragment>`)},O.customProgramCacheKey=()=>K+(H?"glassAngle11"+O.name:"roomField7")}let d=document.createElement("canvas");d.width=d.height=64;let g=d.getContext("2d"),b=g.createRadialGradient(32,32,0,32,32,32);b.addColorStop(0,"rgba(25,20,14,.32)"),b.addColorStop(.6,"rgba(25,20,14,.13)"),b.addColorStop(1,"rgba(25,20,14,0)"),g.fillStyle=b,g.fillRect(0,0,64,64);let m=new fn({map:new Ls(d),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),p=new Fi(1,1).rotateX(-Math.PI/2),v=new Map,_=new yt,x={\u9910\u684C:[1.55,.76],\u6559\u5B66\u53CC\u684C:[1.28,.52],\u5B9E\u8BAD\u5DE5\u4F5C\u53F0:[1.8,.76],\u9605\u89C8\u684C:[1.65,.77],\u9910\u6905:[.425,.415],\u6559\u5B66\u6905:[.425,.415],\u516C\u5171\u5EA7\u6905:[1.45,.64],\u524D\u5385\u6C99\u53D1:[1.78,.64]},M=new Map;function S(O){return v.has(O)||v.set(O,e.loadAsync(O).catch(H=>{throw v.delete(O),H})),v.get(O)}function y(O,H){let ee=new kt,K=O.userData.rows,ge=H.scene.getObjectByName(K[0][0]);return ge.updateWorldMatrix(!0,!0),ge.traverse(Pe=>{if(!Pe.isMesh)return;f(Pe.material);let Be=new In(Pe.geometry,Pe.material,K.length);Be.userData.building=O.userData.id,Be.receiveShadow=!0,Be.castShadow=H===U,u?.(Be,"interiors"),K.forEach(([,pe,Z,se,ue],Se)=>{_.position.set(pe,Z,se),_.scale.setScalar(1),_.rotation.y=ue,_.updateMatrix(),Be.setMatrixAt(Se,_.matrix.clone().multiply(Pe.matrixWorld))}),Be.computeBoundingSphere(),ee.add(Be)}),ee}async function I(O){let[H,ee]=await Promise.all([S("\u5BB6\u5177\u8F6E\u5ED3.glb"),Up(O+"-furniture.json")]),K=new Map,ge=new kt;for(let Pe of ee){let[Be,pe,Z,se,ue]=Pe,Se=[Be,Math.floor(pe/14),Math.floor(se/14)].join("/");K.has(Se)||K.set(Se,[]),K.get(Se).push(Pe);let we=[Math.floor(pe/4),Math.floor(se/4)].join("/");M.has(we)||M.set(we,[]),M.get(we).push({id:O,x:pe,y:Z,z:se,c:Math.cos(ue),s:Math.sin(ue),w:x[Be][0]/2,d:x[Be][1]/2})}for(let Pe of K.values()){let Be=new kt;Be.userData={id:O,rows:Pe,center:new D,near:null,far:null};let pe=new In(p,m,Pe.length);Pe.forEach(([Z,se,ue,Se,we],Ne)=>{Be.userData.center.add(new D(se,ue,Se)),_.position.set(se,ue+.008,Se),_.rotation.y=we,_.scale.set(x[Z][0]*1.6,1,x[Z][1]*1.65),_.updateMatrix(),pe.setMatrixAt(Ne,_.matrix)}),Be.userData.center.divideScalar(Pe.length),pe.renderOrder=1,pe.computeBoundingSphere(),Be.userData.far=y(Be,H),Be.add(Be.userData.far,pe),ge.add(Be)}return s.add(ge),n.set(O,ge),ge}function T(O){return i.has(O)||i.set(O,I(O).catch(H=>{throw i.delete(O),H})),i.get(O)}let w=new Map;for(let[O,H]of Object.entries(t.volumes))for(let[ee,K,,ge,Pe,Be]of H){if(O==="ZHC-003"&&Pe<1)continue;let pe=[K[0]-ee[0],ee[1]-K[1]],Z=[ge[0]-ee[0],ee[1]-ge[1]],se=ee[0],ue=-ee[1],Se={x:se,y:ue,u:pe,v:Z,uu:pe[0]**2+pe[1]**2,vv:Z[0]**2+Z[1]**2,z:Pe,h:Be},we=[se,se+pe[0],se+Z[0],se+pe[0]+Z[0]],Ne=[ue,ue+pe[1],ue+Z[1],ue+pe[1]+Z[1]];for(let ot=Math.floor(Math.min(...we)/8);ot<=Math.floor(Math.max(...we)/8);ot++)for(let k=Math.floor(Math.min(...Ne)/8);k<=Math.floor(Math.max(...Ne)/8);k++){let tt=ot+"/"+k;w.has(tt)||w.set(tt,[]),w.get(tt).push(Se)}}function R(O,H,ee){for(let K of w.get(Math.floor(O/8)+"/"+Math.floor(H/8))||[]){if(ee<K.z-.15||ee>K.h-.1)continue;let ge=O-K.x,Pe=H-K.y,Be=ge*K.u[0]+Pe*K.u[1],pe=ge*K.v[0]+Pe*K.v[1];if(Be>0&&Be<K.uu&&pe>0&&pe<K.vv)return!0}for(let K=Math.floor((O-1.45)/4);K<=Math.floor((O+1.45)/4);K++)for(let ge=Math.floor((H-1.45)/4);ge<=Math.floor((H+1.45)/4);ge++)for(let Pe of M.get(K+"/"+ge)||[]){if(Math.abs(ee-Pe.y)>.5)continue;let Be=O-Pe.x,pe=H-Pe.z;if(Math.abs(Pe.c*Be-Pe.s*pe)<Pe.w+.22&&Math.abs(Pe.s*Be+Pe.c*pe)<Pe.d+.22)return!0}return!1}let N=new Map,L=new Map,U,B=!1;function V(O,H){H.traverse(ee=>{ee.isInstancedMesh&&ee.dispose()}),s.remove(H),n.delete(O),i.delete(O),N.delete(O);for(let[ee,K]of M){let ge=K.filter(Pe=>Pe.id!==O);ge.length?M.set(ee,ge):M.delete(ee)}}function F(O,H){for(let[ee,[K,ge,Pe,Be]]of Object.entries(Gy)){let pe=O.position,Z=Math.hypot(Math.max(0,K-pe.x,pe.x-Pe),Math.max(0,ge-pe.z,pe.z-Be),Math.max(0,pe.y-18)),se=performance.now();Z<42&&(!H||ee==="ZHC-008")&&(N.set(ee,se),!i.has(ee)&&se>=(L.get(ee)||0)&&T(ee).catch(()=>L.set(ee,se+2e4)));let ue=n.get(ee);if(ue){if(N.has(ee)||N.set(ee,se),Z>105&&se-N.get(ee)>45e3){V(ee,ue);continue}if(ue.visible=(!H||ee==="ZHC-008")&&Z<(ue.visible?166:150),!!ue.visible)for(let Se of ue.children){let we=Se.userData,Ne=pe.distanceTo(we.center);if(Se.visible=Ne<(Se.visible?157:142),!Se.visible)continue;let ot=Ne<(we.near?.visible?29:24);ot&&!U&&!B&&(B=!0,S("\u516C\u5171\u5BB6\u5177.glb").then(k=>{U=k}).catch(console.error).finally(()=>{B=!1})),ot&&U&&!we.near&&(we.near=y(Se,U),Se.add(we.near)),we.near&&(we.near.visible=ot),we.far.visible=!(we.near&&ot)}}}}return{setEnvironmentShader(O){u=O},data:t,shade:f,stream:F,ensure:T,blocked:R,night:l,zones:n}}var jo=class s extends Lt{constructor(){let e=s.SkyShader,t=new Vn({name:e.name,uniforms:jc.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:tn,depthWrite:!1});super(new gi(1,1,1),t),this.isSky=!0}};jo.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new D},up:{value:new D(0,1,0)}},vertexShader:`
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

		}`};var Yo=async s=>{let e=await fetch(s);if(!e.ok)throw Error(s+" "+e.status);return e.json()};function Uh(s,e){let t=e[s.name];t&&(s.color.multiply(new je(...t.slice(0,3))),s.roughness=t[3])}function Bp(){let s=document.createElement("canvas"),e={antialias:!cs,alpha:!1,depth:!0,powerPreference:"default"},t=s.getContext("webgl2",e);if(!t)throw Error("WebGL2");let n=!!t.getExtension("EXT_clip_control");return new Jc({...e,canvas:s,context:t,reversedDepthBuffer:n,logarithmicDepthBuffer:!n})}async function kp(s,e,t,n){let i=s.capabilities.reversedDepthBuffer;s.localClippingEnabled=!0,s.outputColorSpace=Ht,s.toneMapping=cc,s.toneMappingExposure=1.12,s.shadowMap.enabled=!0,s.shadowMap.type=ec,s.shadowMap.autoUpdate=!1;let r=new ts,o=new Et(43,1,.22,1500),a=new jo;a.scale.setScalar(1400),a.material.depthWrite=!1,a.material.depthTest=!1,a.renderOrder=-1e4;let c=a.material.uniforms;c.turbidity.value=3.6,c.rayleigh.value=1.3,c.mieCoefficient.value=.004,c.mieDirectionalG.value=.8,c.sunPosition.value.set(-.65,.78,.55);let l=new Br(s),u=new ts;u.add(a);let h=l.fromScene(u,.01,.1,2200,{size:cs?64:128});r.environment=h.texture,r.add(a);function f(){u.add(a),h.dispose(),h=l.fromScene(u,.01,.1,2200,{size:64}),r.environment=h.texture,r.add(a)}r.environmentIntensity=.24,r.fog=new Ps(14147814,46e-5),r.background=new je(14279137);let d=new Io(15922943,10721921,.77),g=new Bs(16772045,2.2);g.position.set(-180,330,120),g.castShadow=!0,r.add(d,g,g.target),g.shadow.camera._reversedDepth=i,Object.assign(g.shadow.camera,{left:-246,right:246,top:218,bottom:-218,near:25,far:700}),g.shadow.camera.updateProjectionMatrix(),g.shadow.normalBias=.022,g.shadow.bias=i?12e-5:-12e-5;let b=new Ti,m=new Map,p=[],v=[],_=new WeakSet,x=new Ut(new D(0,1,0),2e3),M=x.clone(),S=x.clone(),[y,I,T]=await Promise.all([Yo("\u673A\u4F4D\u4E0E\u5BA4\u5185\u7167\u660E.json"),Op(r,b),Yo("surface-finish.json")]),w=[],R=new Ut(new D(0,1,0),2e3);for(let fe of y.lights.filter(ve=>["\u95E8\u5385\u6F2B\u5C04 \xB7 \u6A21\u62DF.001","\u9876\u68DA\u6F2B\u5C04 \xB7 \u6A21\u62DF","\u5EA7\u533A\u53CD\u5C04\u8865\u5149 \xB7 \u865A\u62DF","\u53F0\u53E3\u5C55\u793A\u5149 \xB7 \u865A\u62DF.001"].includes(ve.name))){let ve=fe.name.startsWith("\u53F0\u53E3"),C=new zi(ve?16764819:16772823,ve?46:Math.max(120,fe.power)*.81,ve?19:30,2);C.position.fromArray(fe.pos),r.add(C),ve&&w.push(C)}let N=cs?"low":"mid",L;function U(){s.setSize(innerWidth,innerHeight),o.aspect=innerWidth/innerHeight,o.updateProjectionMatrix()}function B(fe){N=fe;let ve=Math.min(2,devicePixelRatio),C=Math.min(fe==="high"?1.6:fe==="mid"?1.25:.92,ve);s.setPixelRatio(Math.min(C,Math.sqrt({high:35e5,mid:19e5,low:85e4}[fe]/Math.max(1,innerWidth*innerHeight))));let A=fe==="high"?2048:fe==="mid"?1024:512;A!==g.shadow.mapSize.x&&(g.shadow.mapSize.set(A,A),g.shadow.map?.dispose(),g.shadow.map=null),s.shadowMap.needsUpdate=!0,U()}addEventListener("resize",()=>B(N)),B(N);let V=await Fp({scene:r,camera:o,renderer:s,sky:a,sun:g,hemi:d,rooms7:I});I.setEnvironmentShader(V.bind);let F=V.st,O=V.api,H=fe=>O.update({light:fe});function ee(fe,ve){for(let A=fe;A;A=A.parent)if(A.userData.buildingId&&n.has(A.userData.buildingId))return A.userData.buildingId;if(ve==="theatre")return"ZHC-008";if(ve==="field")return"ZHC-009";let C;for(let A=fe;A&&!C;A=A.parent)C=A.name.match(/^ZHC-[0-9A-Z]+/)?.[0];if(C)return C;if(ve==="plaza"&&!/草缘|广场扇形|低位灯/.test(fe.name))return"ZHC-008";if(/女生公寓/.test(fe.name))return"ZHC-007";if(/男生公寓/.test(fe.name))return"ZHC-006";if(/元培楼/.test(fe.name))return"ZHC-001"}function K(fe,ve){let C=[];fe.traverse(G=>{G.isMesh&&/窗后遮挡|窗后浅层墙段/.test(G.name)&&C.push(G)});for(let G of C)G.removeFromParent();fe.updateMatrixWorld(!0);let A=new Map,W=new Map;fe.traverse(G=>{if(!G.isMesh)return;let Ie=ee(G,ve);G.userData.building=Ie;let J=G.material;if(Ie==="ZHC-004"){let ye=/上屋面|薄檐挑板|屋面可见横梁/.test(G.name),de=J.uuid+"J"+ye;if(!W.has(de)){let he=J.clone();he.clippingPlanes=[ye?M:x,S],he.clipShadows=!0,W.set(de,he)}J=G.material=W.get(de)}if(Ie==="ZHC-008"){let ye=/屋面|屋盖|盖板|反声顶|顶棚|顶灯|圆形漫射灯面/.test(G.name)?"roof":"body",de=J.uuid+ye;if(!W.has(de)){let he=J.clone();he.clippingPlanes=[R],he.clipShadows=!0,W.set(de,he),p.push({material:he,part:ye})}J=G.material=W.get(de)}if(G.receiveShadow=!0,G.castShadow=!J.transparent,(ve==="site"&&!/桥面|桥头坡接|支承|栏|柱|遮阳|棚|灯|牌|墙|凳|弯管|出水口|消火栓/.test(G.name)||ve==="field"&&/草皮|跑道基面|标线|中圈/.test(G.name))&&(G.castShadow=!1),!_.has(J)){_.add(J),Uh(J,T);for(let ye of[J.map,J.normalMap,J.roughnessMap,J.metalnessMap])ye&&(ye.anisotropy=Math.min(ye===J.map?8:4,s.capabilities.getMaxAnisotropy()),ye.generateMipmaps=!0,ye.minFilter=An);if(J.normalMap&&J.normalScale.multiplyScalar(.67),/玻璃/.test(J.name)){let ye=/淡青/.test(J.name);J.roughness=ye?.16:.1,J.metalness=.035,J.color.setRGB(ye?.25:.46,ye?.38:.54,ye?.36:.51),J.envMapIntensity=ye?1:.87,J.transparent=!0,J.opacity=ye?.31:.235,J.depthWrite=!1,J.side=_n,I.shade(J,!0)}ve==="theatre"&&/座椅软包/.test(J.name)&&(J.roughness=.94,J.metalness=0,J.envMapIntensity=.35),(ve==="interiors"||/公共空间地坪|室内暖白|木面|哑光灰|软包|吸声|思危厅|餐厅抛光/.test(J.name))&&I.shade(J),/朱雀河|T3 池水/.test(J.name)&&(J.transmission=0),/朱雀河/.test(J.name)&&(J.roughness=.22,J.metalness=.28,J.envMapIntensity=.84),/T3 池水/.test(J.name)&&(J.transparent=!0,J.opacity=.56,J.depthWrite=!1)}if(V.bind(G,ve),J.transparent&&(G.renderOrder=/玻璃/.test(J.name)?3:2),!Ie||G.isInstancedMesh||J.transparent||!G.castShadow)return;let Re=Ie+"|"+J.uuid+"|"+Object.keys(G.geometry.attributes).sort().join(",");A.has(Re)||A.set(Re,[]),A.get(Re).push(G)});let $=t(fe,ve);for(let G of A.values()){if(G.length<2)continue;let Ie=G[0],J=G.map(ye=>ye.geometry.clone().applyMatrix4(ye.matrixWorld)),Re=Vr(J);if(Re){let ye=new Lt(Re,Ie.material);ye.name=Ie.name,ye.userData.building=Ie.userData.building,ye.castShadow=!0,ye.receiveShadow=!0,G.forEach(de=>de.removeFromParent()),fe.add(ye)}J.forEach(ye=>ye.dispose())}m.set(ve,fe),r.add(fe),s.shadowMap.needsUpdate=!0;let me=new Set([...W.values()]);return()=>{$?.();for(let G=p.length-1;G>=0;G--)me.has(p[G].material)&&p.splice(G,1)}}let ge=null,Pe=0;async function Be(){return Pe=performance.now(),L||(L=Promise.all([b.loadAsync("theatre.glb"),b.loadAsync("\u5267\u573A\u706F\u9762.glb")]).then(([fe,ve])=>{fe.scene.add(ve.scene);let C=K(fe.scene,"theatre"),A=Gr(fe.scene);return ge=()=>{C(),fe.scene.removeFromParent(),m.delete("theatre"),A(),L=null,ge=null},fe.scene}).catch(fe=>{throw L=null,fe})),L}let pe=new Map,Z=new Map,se=new Ui({vertexColors:!0,roughness:.87,side:Ot}),ue=["west","teaching","plaza","planting"];(await e).scene.traverse(fe=>{let ve=fe.userData.district;if(!fe.isMesh||!ue.includes(ve))return;pe.has(ve)||pe.set(ve,new kt);let C=new Lt(fe.geometry,se);C.userData={...fe.userData},C.geometry.computeVertexNormals(),C.receiveShadow=!0,C.castShadow=ve!=="planting",pe.get(ve).add(C)});for(let[fe,ve]of pe)m.set(fe,ve),r.add(ve);let we={fixings:"\u8FD1\u666F\u5B89\u88C5\u4EF6",details12:"\u7EC6\u90E812",interiors:"\u5BA4\u5185\u7ED3\u6784"},Ne={west:[-303,-131,-39,138],teaching:[-113,-112,87,104],plaza:[-55,88,65,211],planting:[-298,-124,231,196],avenue:[46,113,145,210],interiors:[-125,-106,100,192],details12:[-118,-105,103,185],joints:[-121,50,-37,136],fixings:[-121,-103,95,194]};function ot(fe,ve){let[C,A,W,$]=Ne[fe];return Math.hypot(Math.max(0,C-ve.x,ve.x-W),Math.max(0,A-ve.z,ve.z-$),Math.max(0,ve.y-18))}let k=fe=>fe==="planting"?95:fe==="interiors"?23:fe==="west"||fe==="teaching"||fe==="plaza"?105:53;function tt(fe){let ve=Z.get(fe);if(ve?.task)return ve.task;let C={last:performance.now()};return Z.set(fe,C),C.task=b.loadAsync((we[fe]||fe)+".glb").then(({scene:A})=>{let W=pe.get(fe);return C.clear=K(A,fe),C.release=Gr(A),C.root=A,W&&r.remove(W),A}).catch(A=>{throw C.task=null,C.retry=performance.now()+2e4,A}),C.task}function Ve(fe,ve){let C=ve.root;if(!C)return;ve.clear?.(),r.remove(C),m.delete(fe),ve.release();let A=pe.get(fe);A&&(A.visible=!0,r.add(A),m.set(fe,A)),Z.delete(fe),s.shadowMap.needsUpdate=!0}function be(fe,ve){let C=performance.now();Math.hypot(fe.x-4,fe.z-154,fe.y-7)<115?Pe=C:ge&&C-Pe>9e4&&ge();for(let A of Object.keys(Ne)){let W=ot(A,fe),$=Z.get(A);!ve&&(W<k(A)||N==="high"&&ue.includes(A))?($&&($.last=C),!$?.task&&!(C<$?.retry)&&tt(A).catch(()=>{})):$?.root&&W>k(A)+45&&C-$.last>(cs?22e3:45e3)&&Ve(A,$)}}async function Te(fe){await Promise.all(Object.keys(Ne).filter(ve=>ot(ve,fe)<k(ve)).map(tt))}let He=[];for(let fe of["site","entrance","field","forecourt","perimeter"]){let{scene:ve}=await b.loadAsync(fe+".glb");K(ve,fe),fe==="perimeter"&&ve.traverse(C=>{C.isInstancedMesh&&(/近景竖栏/.test(C.name+" "+C.geometry.name+" "+C.parent?.name)||C.material.name.startsWith("15 \u7EFF\u7F18\u53F6\u7247"))&&(C.computeBoundingSphere(),He.push(C))})}function Me(fe){for(let ve of He)ve.visible=ve.boundingSphere.distanceToPoint(fe)<(ve.visible?140:125)}let Ue=await _p(r,b,V.uniforms);return{finishes:T,turfFrame:Ue,restoreSky:f,stream:be,ensureWalk:Te,perimeterFrame:Me,juewenPlane:x,juewenRoof:M,juewenBottom:S,stageLights:w,restPlane:R,climate:V,rooms7:I,sun:g,hemi:d,sky:a,scene:r,camera:o,renderer:s,rig:y,loads:v,districts:m,sections:p,quality:B,environment:H,environmentControl:O,skyState:F,loadTheatre:Be,depthMode:i?"\u53CD\u5411\u6DF1\u5EA6":"\u5BF9\u6570\u6DF1\u5EA6",clipNear:.22,get level(){return N}}}function zp(s,e){let{renderer:t,scene:n,camera:i,climate:r}=s,o=r.uniforms,a=!1,c=new yn(640,360,{type:Kn,minFilter:wt,magFilter:wt}),l=new Et,u=new D,h=new D,f=new D(0,1,0),d=-.96,g=new D(1e4,0,0),b=new qt,m=0;return o.riverImage.value=c.texture,p=>{a&&s.level==="low"&&(c.dispose(),a=!1);let v=i.position;if(!(v.y<24&&v.y>d&&Math.abs(v.z-(-145.4+.089*v.x))<46)||s.level==="low"){o.riverMix.value=0,m=0;return}if(m-=p,m>0)return;let x={low:448,mid:640,high:896}[s.level],M=Math.max(1,Math.min(896,Math.round(x/i.aspect)));(c.width!==x||c.height!==M)&&c.setSize(x,M),m=g.distanceToSquared(v)<.035**2&&b.angleTo(i.quaternion)<.008?.28:s.level==="low"?.15:s.level==="high"?.065:.1,g.copy(v),b.copy(i.quaternion),i.updateMatrixWorld(),l.position.copy(v),l.position.y=2*d-v.y,l.up.copy(h.set(0,1,0).applyQuaternion(i.quaternion).reflect(f)),l.lookAt(u.set(0,0,-1).applyQuaternion(i.quaternion).reflect(f).add(l.position)),l.near=i.near,l.far=i.far,l.fov=Ct.radToDeg(2*Math.atan(1.21*Math.tan(Ct.degToRad(i.fov/2)))),l.aspect=i.aspect,l._reversedDepth=i.reversedDepth,l.updateProjectionMatrix(),l.updateMatrixWorld();let y=t.getRenderTarget(),I=e.map(w=>w.visible);e.forEach(w=>w.visible=!1);let T=t.shadowMap.needsUpdate;t.shadowMap.needsUpdate=!1;try{a=!0,t.setRenderTarget(c),t.render(n,l),o.riverProjection.value.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),o.riverMix.value=1}finally{t.shadowMap.needsUpdate=T,e.forEach((w,R)=>w.visible=I[R]),t.setRenderTarget(y)}}}var Wr=s=>document.getElementById(s),Xr=["\u4E00\u5C42\u4F11\u95F2\u5385","\u4E8C\u5C42\u56FE\u4E66\u9986","\u4E09\u5C42\u7BEE\u7403\u573A"];async function Vp(s){let{campus:e,space:t,state:n,orbit:i,panel:r,el:o,btn:a,setMode:c,setPose:l,dissolve:u,status:h,goRoad:f,hidePanel:d,enterWalk:g}=s,{scene:b,camera:m,renderer:p,climate:v,environmentControl:_}=e,x=await(await fetch("\u7279\u5199\u673A\u4F4D.json")).json(),{views:M,seats:S,angle:y,origin:I}=x,T=new Ti,w=e.juewenPlane,R=new Hi,N=[],L=new D,U=new D(...x.boatCenter),B=new Map;function V(ce){return B.has(ce)||B.set(ce,T.loadAsync(ce).then(Ze=>Ze.scene).catch(Ze=>{throw B.delete(ce),Ze})),B.get(ce)}let[F,O]=await Promise.all([V("juewen-shell.glb"),V("river-ends.glb")]),H=new kt,ee=new kt,K=new kt;H.add(F),b.add(ee,K,H);let ge=[];e.districts.get("site").traverse(ce=>{ce.isMesh&&/朱雀河/.test(ce.material.name)&&ge.push(ce)});let Pe=ge.find(ce=>ce.name.includes("WATER")).material;O.traverse(ce=>{ce.isMesh&&(ce.material=Pe,ge.push(ce))}),b.add(O);let Be=zp(e,ge),pe=new Map;function Z(ce,Ze){ce.traverse(qe=>{if(qe.isMesh){if(Ze){qe.userData.building="ZHC-004";let ht=/Roof|L3_线灯/.test(qe.name),Je=qe.material.uuid+ht;if(!pe.has(Je)){let it=qe.material.clone();Uh(it,e.finishes),it.clippingPlanes=[ht?e.juewenRoof:w,e.juewenBottom],it.clipShadows=!0,it.side=it.transparent?Ot:it.side,e.rooms7.shade(it),pe.set(Je,it)}qe.material=pe.get(Je)}v.bind(qe,Ze?"juewen":"river-detail"),qe.receiveShadow=!0,qe.castShadow=!qe.material.transparent,qe.material.map&&(qe.material.map.anisotropy=Math.min(8,p.capabilities.getMaxAnisotropy())),qe.material.transparent&&(qe.material.depthWrite=!1,qe.renderOrder=3)}}),ce.updateMatrixWorld(!0)}Z(H,!0),t.add(H,"juewen");let se;function ue(){return se||(se=Promise.all([V("dock.glb"),V("eight.glb")]).then(([ce,Ze])=>{Z(ce,!1),Z(Ze,!1),K.add(ce),ee.add(Ze),t.add(ce,"pier"),p.shadowMap.needsUpdate=!0}).catch(ce=>{throw se=null,ce})),se}let Se=document.createElement("canvas");Se.width=Se.height=64;let we=Se.getContext("2d"),Ne=we.createRadialGradient(32,32,0,32,32,32);Ne.addColorStop(0,"rgba(37,30,22,.43)"),Ne.addColorStop(.51,"rgba(42,35,25,.25)"),Ne.addColorStop(1,"rgba(48,43,34,0)"),we.fillStyle=Ne,we.fillRect(0,0,64,64);let ot=new fn({map:new Ls(Se),transparent:!0,depthWrite:!1,clippingPlanes:[w,e.juewenBottom]}),k=new In(new Fi(1,1).rotateX(-Math.PI/2),ot,x.obstacles.length),tt=new yt;x.obstacles.forEach(([ce,Ze,qe,ht,Je],it)=>{tt.position.set(I[0]+Math.cos(y)*ce-Math.sin(y)*Ze,qe+.006,-I[1]-Math.sin(y)*ce-Math.cos(y)*Ze),tt.rotation.y=y,tt.scale.set(ht*1.7,1,Je*1.85),tt.updateMatrix(),k.setMatrixAt(it,tt.matrix)}),k.computeBoundingSphere(),k.renderOrder=1;let Ve=x.obstacles,be=Math.cos(y),Te=Math.sin(y),He=t.furniture;t.furniture=(ce,Ze,qe)=>{if(He(ce,Ze,qe))return!0;let ht=ce-I[0],Je=-Ze-I[1],it=be*ht+Te*Je,pt=-Te*ht+be*Je;return it>=0&&it<=74&&pt>=2&&pt<=40&&Ve.some(([Pt,Cn,_t,zt,Ft,Gn])=>qe+.2<_t+Gn&&qe+1.72>_t&&Math.abs(it-Pt)<zt/2+.24&&Math.abs(pt-Cn)<Ft/2+.24)};let Me,Ue,fe,ve=0,C=[],A=new Set(pe.values());function W(){return Ue||(Ue=Promise.all([V("juewen.glb"),V("reading.glb")]).then(async([ce,Ze])=>{Ze.updateMatrixWorld(!0);let qe=new Map,ht=[],Je=[];Ze.traverse(_t=>{if(!_t.isMesh)return;let zt=_t.getWorldPosition(new D),Ft=_t.geometry.uuid+"-"+_t.material.uuid+"-"+Math.floor(zt.y/4);qe.has(Ft)||qe.set(Ft,[]),qe.get(Ft).push(_t)});let it=new kt;for(let _t of qe.values()){let zt=_t[0],Ft=new In(zt.geometry,zt.material,_t.length);if(Ft.name=zt.name,_t.forEach((Gn,ps)=>Ft.setMatrixAt(ps,Gn.matrixWorld)),Ft.computeBoundingSphere(),it.add(Ft),zt.name.includes("\u66F2\u6728\u9605\u8BFB\u6905")&&ht.push(Ft),zt.name.includes("\u901A\u666F\u4E66\u67B6")){let Gn=zt.geometry,ps=Gn.attributes.color,di=Gn.index,ms=[],Js=[new je(14736333),new je(14076851)],ji=new je;for(let Q=0;Q<di.count;Q+=3)ji.fromBufferAttribute(ps,di.getX(Q)),!Js.some(ne=>Math.abs(ne.r-ji.r)+Math.abs(ne.g-ji.g)+Math.abs(ne.b-ji.b)<.024)&&ms.push(di.getX(Q),di.getX(Q+1),di.getX(Q+2));let P=new jt;for(let[Q,ne]of Object.entries(Gn.attributes))P.setAttribute(Q,ne);P.setIndex(ms);let X=new In(P,zt.material,Ft.count);X.instanceMatrix=Ft.instanceMatrix,X.name=Ft.name+"_\u8FDC\u666F",X.computeBoundingSphere(),X.visible=!1,it.add(X),Je.push({mesh:Ft,far:X,center:Ft.boundingSphere.center.clone()})}}Z(it,!0),Z(ce,!0),await Promise.all([p.compileAsync(it,m,b),p.compileAsync(ce,m,b)]),C.push(...Je),N.push(...ht),Me=it,H.add(ce);let pt=t.add(ce,"juewen"),Pt=Gr(ce),Cn=Gr(it);b.add(it,k),ve=performance.now(),p.shadowMap.needsUpdate=!0,fe=()=>{it.removeFromParent(),ce.removeFromParent(),k.removeFromParent(),pt?.(),Pt(),Cn(),N.length=0,C.length=0;for(let _t of["reading.glb","juewen.glb"])B.delete(_t);for(let[_t,zt]of pe)A.has(zt)||pe.delete(_t);Me=null,Ue=null,fe=null,p.shadowMap.needsUpdate=!0}}).catch(ce=>{throw Ue=null,ce}),Ue)}function $(ce,Ze=55){l(new D(...ce[0]),new D(...ce[1]),Ze)}function me(){for(let ce of[w,e.juewenRoof,e.juewenBottom])ce.normal.set(0,1,0),ce.constant=2e3}let G=null,Ie=0,J=!1,Re=!1,ye=0;function de(){G&&(me(),ee.position.set(0,0,0),v.uniforms.eWake.value.z=0,p.shadowMap.needsUpdate=!0),G=null,Ie=0,J=!1,Re=!1,ye=0}function he(ce,Ze){return a(Wr("actions"),ce,Ze)}function Ke(ce){let Ze=ce==="\u96E8\u540E\u6CB3\u5CB8"||ce==="\u96E8\u5929",qe={\u6E05\u6668:6.7,\u5348\u540E:14,\u65E5\u843D:17.6,\u96E8\u5929:14.2,\u96E8\u540E\u6CB3\u5CB8:16.1}[ce];Ze&&G==="\u6C34\u4E0A\u5DE1\u6E38"&&oe("\u96E8\u540E\u6CB3\u5CB8"),_.update({hour:qe,weather:Ze?"\u5C0F\u96E8":"\u6674\u5929",season:"\u79CB\u5B63"})}function q(ce){for(let Ze of["\u6E05\u6668","\u5348\u540E","\u65E5\u843D",ce?"\u96E8\u540E\u6CB3\u5CB8":"\u96E8\u5929"])he(Ze,()=>{ce&&Ze==="\u96E8\u540E\u6CB3\u5CB8"&&oe(Ze),Ke(Ze)});he("\u73AF\u5883\u97F3",()=>{v.sound.unlock(),_.update({audio:!_.getState().audio,bgm:0,ambience:.52}),h(_.getState().audio?"\u73AF\u5883\u97F3\u5DF2\u5F00\u542F":"\u73AF\u5883\u97F3\u5DF2\u5173\u95ED")})}function te(){for(let ce of Xr)he(ce,()=>oe(ce)).classList.toggle("active",ce===G);he("\u5EFA\u7B51\u5256\u9762",()=>oe("\u7EB5\u5256\u9762")),he("\u8FD4\u56DE\u6821\u56ED\u9053\u8DEF",f)}function Ee(ce){return[...Xr,"\u7A97\u8FB9\u684C\u6905","\u901A\u666F\u4E66\u67B6","\u7BEE\u67B6\u7EC6\u90E8","\u9605\u8BFB\u5E2D","\u7A97\u8FB9\u4F11\u606F"].includes(ce)}function z(ce){return["\u8D5B\u8247\u7801\u5934","\u8D5B\u8247\u5668\u6750","\u6C34\u4E0A\u5DE1\u6E38","\u96E8\u540E\u6CB3\u5CB8","\u6731\u96C0\u6CB3"].includes(ce)}async function oe(ce,Ze=null){let qe=++n.revision,ht=z(ce);(ht?!se:!Me)&&h(ht?"\u6B63\u5728\u8F7D\u5165\u7801\u5934\u4E0E\u8D5B\u8247\u2026":"\u6B63\u5728\u8F7D\u5165\u697C\u5C42\u4E0E\u5BB6\u5177\u2026");try{await(ht?ue():W())}catch{qe===n.revision&&(r("\u8D44\u6E90\u8F7D\u5165\u4E2D\u65AD",ce),o("p","\u8BF7\u68C0\u67E5\u7F51\u7EDC\u8FDE\u63A5\u540E\u91CD\u8BD5\u3002",Wr("copy")),he("\u91CD\u65B0\u8F7D\u5165",()=>oe(ce,Ze)),h("\u8F7D\u5165\u4E2D\u65AD"));return}if(qe===n.revision){if(u(),c("feature"),G=ce,n.room=ce,Ee(ce)){let Je=ce==="\u7A97\u8FB9\u4F11\u606F"||ce==="\u7A97\u8FB9\u684C\u6905"?0:ce==="\u9605\u8BFB\u5E2D"||ce==="\u901A\u666F\u4E66\u67B6"?1:ce==="\u7BEE\u67B6\u7EC6\u90E8"?2:Xr.indexOf(ce);n.selected=s.get("ZHC-004");let it=ce==="\u9605\u8BFB\u5E2D"||ce==="\u7A97\u8FB9\u4F11\u606F",pt=it?Ze||S[Je][1]:M[ce];$(pt,it?62:61),r("\u53A5\u6587\u697C\u3000/\u3000"+["\u4E00\u5C42","\u4E8C\u5C42","\u4E09\u5C42"][Je],ce),o("p",it?"\u62D6\u52A8\u753B\u9762\u73AF\u987E\u3002":["\u684C\u6905\u4E4B\u95F4\u7559\u51FA\u7A7F\u884C\u7684\u8FC7\u9053\u3002\u70B9\u51FB\u4E00\u628A\u6905\u5B50\uFF0C\u53EF\u4EE5\u5C31\u5EA7\u73AF\u987E\u3002","\u4ECE\u4E66\u67B6\u4E2D\u592E\u7684\u65B9\u7A97\u5411\u524D\u770B\uFF0C\u51E0\u6392\u9605\u89C8\u5E2D\u548C\u8FDC\u7AEF\u7684\u65E5\u5149\u843D\u5728\u540C\u4E00\u6761\u89C6\u7EBF\u4E0A\u3002\u70B9\u51FB\u5EA7\u6905\u53EF\u5C31\u5EA7\u3002","\u62AC\u5934\u53EF\u89C1\u6728\u8272\u683C\u6805\u548C\u60AC\u540A\u7BEE\u67B6\uFF0C\u6CBF\u8FB9\u7EBF\u53EF\u4EE5\u6B65\u884C\u5230\u7BEE\u4E0B\u3002"][Je],Wr("copy")),it||he("\u5728\u6B64\u6B65\u884C",()=>g(M[Xr[Je]],Xr[Je])),Je<2?(he(Je===1?"\u7A97\u8FB9\u9605\u8BFB\u5E2D":"\u7A97\u8FB9\u4F11\u606F",()=>oe(Je===1?"\u9605\u8BFB\u5E2D":"\u7A97\u8FB9\u4F11\u606F")),he(Je===1?"\u901A\u666F\u4E66\u67B6":"\u7A97\u8FB9\u684C\u6905",()=>oe(Je===1?"\u901A\u666F\u4E66\u67B6":"\u7A97\u8FB9\u684C\u6905")),Je===1&&q(!1)):he("\u7BEE\u67B6\u7EC6\u90E8",()=>oe("\u7BEE\u67B6\u7EC6\u90E8")),te(),o("p","\u697C\u5C42\u7528\u9014\u7ECF\u9879\u76EE\u4F5C\u8005\u786E\u8BA4\u3002\u6570\u91CF\u3001\u5750\u5E2D\u548C\u697C\u68AF\u4F4D\u7F6E\u4E3A\u5C55\u793A\u63A8\u5B9A\u3002",Wr("copy"),"source")}else if(z(ce)){if(n.selected=null,ce==="\u6C34\u4E0A\u5DE1\u6E38"&&/雨|雪/.test(_.getState().weather))return oe("\u96E8\u540E\u6CB3\u5CB8");if(ce==="\u96E8\u540E\u6CB3\u5CB8"&&!/雨/.test(_.getState().weather)&&_.update({hour:16.1,weather:"\u5C0F\u96E8"}),r("Rowing on the Zhuque River",ce==="\u8D5B\u8247\u7801\u5934"?"\u6CDB\u821F\u6731\u96C0":ce),o("p",ce==="\u6C34\u4E0A\u5DE1\u6E38"?"\u6CBF\u6731\u96C0\u6CB3\u7F13\u884C\uFF0C\u524D\u65B9\u662F\u6865\uFF0C\u53F3\u4FA7\u662F\u6821\u56ED\u3002":ce==="\u8D5B\u8247\u5668\u6750"?"\u767D\u8272\u957F\u8247\u8BBE\u516B\u4E2A\u6ED1\u5EA7\uFF0C\u5355\u6868\u6868\u67B6\u6CBF\u4E24\u8237\u4EA4\u9519\u5E03\u7F6E\u3002\u8239\u6868\u5E73\u653E\u5728\u5CB8\u4FA7\u652F\u67B6\u4E0A\u3002":"\u4ECE\u6D6E\u52A8\u5E73\u53F0\u770B\u5411\u516B\u5EA7\u8D5B\u8247\u548C\u6CBF\u5CB8\u6821\u56ED\u3002\u7801\u5934\u4F4D\u7F6E\u4E0E\u8BBE\u5907\u5C3A\u5BF8\u4E3A\u5C55\u793A\u63A8\u5B9A\u3002",Wr("copy")),ce==="\u6C34\u4E0A\u5DE1\u6E38"){Ie=0,ae(0);let Je=he("\u6682\u505C\u5DE1\u6E38",()=>{J=!J,Je.textContent=J?"\u7EE7\u7EED\u5DE1\u6E38":"\u6682\u505C\u5DE1\u6E38"}),it=he("\u56DE\u671B\u8247\u5C3E",()=>{Re=!Re,it.textContent=Re?"\u8F6C\u5411\u8247\u9996":"\u56DE\u671B\u8247\u5C3E"})}else $(M[ce],ce==="\u8D5B\u8247\u5668\u6750"?48:55);for(let[Je,it]of[["\u8D5B\u8247\u7801\u5934","\u9760\u5CB8\u89C2\u5BDF"],["\u8D5B\u8247\u5668\u6750","\u67E5\u770B\u8D5B\u8247"],["\u6C34\u4E0A\u5DE1\u6E38","\u5F00\u59CB\u6C34\u4E0A\u5DE1\u6E38"]])Je!==ce&&he(it,()=>{Je==="\u6C34\u4E0A\u5DE1\u6E38"&&/雨|雪/.test(_.getState().weather)&&Ke("\u5348\u540E"),oe(Je)});q(!0),he("\u8FD4\u56DE\u6821\u56ED\u9053\u8DEF",f),o("p","\u865A\u62DF\u6C34\u9762\u53C2\u89C2\u3002\u5B9E\u9645\u53C2\u89C2\u548C\u8FD0\u52A8\u6309\u5B66\u6821\u5B89\u6392\u3002",Wr("copy"),"source")}else{if(n.selected=s.get("ZHC-004"),$(M[ce]||M.\u53BB\u9876,47),i.enabled=!0,ce==="\u7EB5\u5256\u9762"){let Je=new D(I[0]-Te*20,0,-I[1]-be*20);w.setFromNormalAndCoplanarPoint(new D(-Te,0,-be),Je),e.juewenRoof.copy(w)}else if(["\u9996\u5C42\u5E73\u5207","\u4E8C\u5C42\u5E73\u5207","\u4E09\u5C42\u5E73\u5207"].includes(ce)){let Je=["\u9996\u5C42\u5E73\u5207","\u4E8C\u5C42\u5E73\u5207","\u4E09\u5C42\u5E73\u5207"].indexOf(ce),it=[.075,3.95,8.4][Je],pt=[3.85,8.2,15.8][Je];w.normal.set(0,-1,0),w.constant=pt,e.juewenRoof.copy(w),e.juewenBottom.normal.set(0,1,0),e.juewenBottom.constant=-it}else ce==="\u53BB\u9876"&&(e.juewenRoof.normal.set(0,-1,0),e.juewenRoof.constant=16.6);r("\u53A5\u6587\u697C\u3000/\u3000\u5EFA\u7B51\u5256\u8BFB",ce);for(let Je of["\u5B8C\u6574\u5EFA\u7B51","\u53BB\u9876","\u7EB5\u5256\u9762","\u9996\u5C42\u5E73\u5207","\u4E8C\u5C42\u5E73\u5207","\u4E09\u5C42\u5E73\u5207"])he(Je,()=>oe(Je)).classList.toggle("active",Je===ce);te()}p.shadowMap.needsUpdate=!0,h(ce)}}function ae(ce){Ie=Math.min(68,Ie+ce);let Ze=Ie/68,qe=96*(Ze-Math.sin(Ze*2*Math.PI)/(2*Math.PI)),ht=5.5*(1-Math.exp(-qe/18)),Je=x.phi,it=-Math.cos(Je)*qe-Math.sin(Je)*ht,pt=Math.sin(Je)*qe-Math.cos(Je)*ht;ee.position.set(it,.009*Math.sin(Ie*1.4)*Math.sin(Math.PI*Ze),pt);let Pt=U.clone().add(ee.position);ye=Ct.damp(ye,Re?1:0,1.1,ce);let Cn=Pt.clone().add(new D(-5+10*ye,1.22,.08)),_t=(2.64-.29*Math.sin(Math.PI*Ze))*(1-ye)+.12*ye,zt=Cn.clone().add(new D(20*Math.cos(_t),1.65-3.4*ye,20*Math.sin(_t)));l(Cn,zt,55),v.uniforms.eWake.value.set(Pt.x,Pt.z,Math.sin(De*Ze)**2),Ze===1&&oe("\u8D5B\u8247\u7801\u5934")}let De=Math.PI,_e=0,le=0;function ke(ce,Ze){let qe=m.position,ht=performance.now();if(Me&&(G&&!z(G)||Math.hypot(qe.x-67,qe.z-90,qe.y-7)<100?ve=ht:ht-ve>6e4&&fe()),qe.y<24&&!Ue&&ht>=_e){let Je=qe.x-I[0],it=-qe.z-I[1],pt=be*Je+Te*it,Pt=-Te*Je+be*it;Math.hypot(Math.max(0,-pt,pt-74),Math.max(0,2-Pt,Pt-40))<9&&W().catch(()=>{_e=performance.now()+15e3})}!se&&ht>=le&&qe.distanceToSquared(U)<38**2&&ue().catch(()=>{le=performance.now()+15e3});for(let{mesh:Je,far:it,center:pt}of C){let Pt=m.position.distanceToSquared(pt)<(Je.visible?62:51)**2;Je.visible=Pt,it.visible=!Pt}if(Me){let Je=m.position.distanceToSquared(L.set(67,7,90));Me.visible=!Ze&&Je<(Me.visible?215:200)**2}if(G==="\u6C34\u4E0A\u5DE1\u6E38"){if(/雨|雪/.test(_.getState().weather)){oe("\u96E8\u540E\u6CB3\u5CB8");return}J||ae(ce)}}function et(ce,Ze){if(!Me?.visible||!(Ee(G)||n.mode==="walk"))return!1;R.setFromCamera(new Ge(ce*2/innerWidth-1,1-Ze*2/innerHeight),m);let qe=R.intersectObjects(N)[0];if(!qe||qe.distance>8||R.intersectObjects([H,...e.districts.values(),Me],!0).filter(pt=>pt.object.visible).some(pt=>pt.distance<qe.distance-.05&&!pt.object.material.transparent))return!1;let Je=qe.point.y>4?1:0,it=S[Je].reduce((pt,Pt)=>Math.hypot(Pt[0][0]-qe.point.x,Pt[0][2]-qe.point.z)<Math.hypot(pt[0][0]-qe.point.x,pt[0][2]-qe.point.z)?Pt:pt);return oe(Je?"\u9605\u8BFB\u5E2D":"\u7A97\u8FB9\u4F11\u606F",it),!0}function xt(ce,Ze){Ee(G)&&(m.rotation.reorder("YXZ"),m.rotation.y-=ce*.003,m.rotation.x=Ct.clamp(m.rotation.x-Ze*.003,-1.15,1.15))}function dt(ce,Ze){R.setFromCamera(new Ge(ce*2/innerWidth-1,1-Ze*2/innerHeight),m);let qe=R.intersectObjects([K,ee],!0)[0];return!qe||R.intersectObjects([...e.districts.values()],!0).some(ht=>ht.distance<qe.distance-.03&&!ht.object.material.transparent)?!1:(oe("\u8D5B\u8247\u7801\u5934"),!0)}return{reflect:Be,open:oe,ensure:W,ensureRiver:ue,leave:de,frame:ke,pan:xt,pickSeat:et,pickPier:dt,levels:Xr,views:M,base:H,pier:K,boat:ee,seats:S,get current(){return G}}}var Bt=s=>document.getElementById(s);function Hp(s,e,t,n){let i="zhc.phase12.archive.1",r=new Set,o=null,a=null,c,l;try{let L=JSON.parse(localStorage.getItem(i)||"{}");for(let U of L.marks||[])r.add(U);o=L.last}catch{}function u(){try{localStorage.setItem(i,JSON.stringify({marks:[...r],last:o}))}catch{}}function h(L){L&&!r.has(L)&&(r.add(L),u())}let f=t.filter(L=>L.id!=="ZHC-P15");function d(){let L=Bt("recordList");L.replaceChildren();for(let[B,V]of Object.entries(s.records)){let F=document.createElement("li");F.textContent=V;let O=document.createElement("small");O.textContent=r.has(B)?"\u5DF2\u8BB0\u5F55":"\u5F85\u63A2\u7D22",F.classList.toggle("known",r.has(B)),F.append(O),L.append(F)}let U=f.filter(B=>r.has(B.id)).map(B=>B.name);Bt("visitedNames").textContent=U.length?"\u5DF2\u8FA8\u8BA4\u3000"+U.join("\u3001"):""}function g(L,U=[]){Bt("answer").textContent=L.replaceAll("{name}",s.name),Bt("answerSources").replaceChildren();for(let B of U){let[V,F]=e.sources[B],O=document.createElement(F?"a":"span");O.textContent=V,F&&(O.href=F,O.target="_blank",O.rel="noopener noreferrer"),Bt("answerSources").append(O)}}function b(L){g(L.a,L.sources),h(L.record),d()}function m(L){if(L=L.trim().toLowerCase(),!L)return;if(L.includes(s.name.toLowerCase())&&(L=L.replaceAll(s.name.toLowerCase(),"\u5C0F\u77E5")),/预约|实地参观|校园参访/.test(L)){g("\u8BF7\u6253\u5F00\u6821\u56ED\u53C2\u8BBF\u9080\u8BF7\u51FD\uFF0C\u67E5\u770B\u5F53\u524D\u5F00\u653E\u60C5\u51B5\u3002\u610F\u5411\u53C2\u8BBF\u65F6\u95F4\u7531\u62DB\u751F\u529E\u8001\u5E08\u8054\u7CFB\u786E\u8BA4\u3002");let O=document.createElement("a");O.href="visit.html?from=campus",O.textContent="\u6253\u5F00\u6821\u56ED\u53C2\u8BBF",Bt("answerSources").append(O);return}if(/几点|电话|收费|分数|学费|就业|工资|开放时间|地址|人数|排名/.test(L)){g("\u73B0\u6709\u8D44\u6599\u4E2D\u6CA1\u6709\u6838\u5B9E\u8FD9\u9879\u4FE1\u606F\u3002");return}if(/眼前|这是什么/.test(L)&&a&&!f.some(O=>[O.name,...O.aliases].some(H=>L.includes(H)))){g(a.name+"\u3002"+a.description);return}let U=f.filter(O=>[O.name,O.id.toLowerCase(),...O.aliases].some(H=>L.includes(H)));if(U.length>1){g(U.map(O=>O.name+"\u662F"+O.use+"\u3002"+O.access).join(" "));return}let B=U[0]||(/这栋|这座|这里|这楼/.test(L)?a:null),V=B?e.entries.filter(O=>O.buildingId===B.id):e.entries,F=V.find(O=>O.q.toLowerCase()===L)||V.find(O=>O.keys.some(H=>L.includes(H)));F?b(F):g(B?B.name+" \xB7 "+B.use+"\u3002"+B.description+" "+B.access:"\u73B0\u6709\u8D44\u6599\u4E2D\u6CA1\u6709\u6838\u5B9E\u8FD9\u9879\u4FE1\u606F\u3002\u4F60\u53EF\u4EE5\u6362\u4E00\u4E2A\u697C\u540D\uFF0C\u6216\u9009\u62E9\u4E0A\u65B9\u7684\u95EE\u9898\u3002")}for(let L of e.entries){let U=document.createElement("button");U.textContent=L.q,U.setAttribute("aria-label",L.q),U.onclick=()=>b(L),Bt("questions").append(U)}Bt("askForm").onsubmit=L=>{L.preventDefault(),m(Bt("askText").value)};function p(L){Bt("qaPage").hidden=L!=="qa",Bt("archivePage").hidden=L!=="archive",Bt("qaTab").setAttribute("aria-pressed",String(L==="qa")),Bt("archiveTab").setAttribute("aria-pressed",String(L==="archive")),d()}Bt("qaTab").onclick=()=>p("qa"),Bt("archiveTab").onclick=()=>p("archive");function v(L="qa"){l=document.activeElement,p(L),Bt("knowledge").showModal()}Bt("closeKnowledge").onclick=()=>Bt("knowledge").close(),Bt("knowledge").addEventListener("close",()=>l?.focus?.());let _=new Hi,x=new Ge,M={id:"arrival",name:"\u5B66\u6821\u5927\u95E8",use:"\u6821\u56ED\u5165\u53E3",description:"\u6821\u540D\u524D\u573A\u8FDE\u63A5\u6821\u56ED\u9053\u8DEF\u3002\u5165\u53E3\u540D\u79F0\u4E3A\u4E0A\u6D77\u4E2D\u534E\u804C\u4E1A\u6280\u672F\u5B66\u9662\u3002"};function S(){clearTimeout(c),a=null,Bt("listenPlace").hidden=!0,Bt("identified").hidden=!0}function y(L=!1){S(),_.setFromCamera(x,n.camera),_.far=170;let U=[];for(let[V,F]of n.districts)!F.visible||["planting","avenue"].includes(V)||F.traverseVisible(O=>{O.isMesh&&!O.isInstancedMesh&&U.push(O)});for(let V of n.scene.children)!V.visible||[...n.districts.values()].includes(V)||V.traverseVisible(F=>{F.isMesh&&F.userData.building&&U.push(F)});let B=_.intersectObjects(U,!1);for(let V of B){let F=V.object,O=t.find(H=>H.id===F.userData.building);if(O||/校门|校名/.test(F.name)||/朱雀河/.test(F.material.name)){a=O||(/朱雀河/.test(F.material.name)?f.find(H=>H.id==="RIVER"):M);break}if(!F.material.transparent)break}L&&!a||(a&&(h(a.id),Bt("listenPlace").hidden=!a.narration&&a!==M),Bt("identified").textContent=a?a.name+"\u3000\xB7\u3000"+a.use:"\u6B64\u65B9\u5411\u6682\u65E0\u5EFA\u7B51\u6807\u7B7E",Bt("identified").hidden=!1,c=setTimeout(()=>Bt("identified").hidden=!0,4400))}let I=new D,T=new qt,w=0,R=!1;function N(L,U){if(!U){R=!1,w=0;return}let B=n.camera;I.distanceToSquared(B.position)>.15**2||T.angleTo(B.quaternion)>.075?(I.copy(B.position),T.copy(B.quaternion),w=0,R=!1,S()):!R&&(w+=L)>.85&&(y(!0),R=!0)}return{mark:h,observe:N,get target(){return a},save(L){o=L,u()},get last(){return o},open:v,scan:y,clear:S,draw:d,marks:r}}async function Gp(s,e){let{scene:t,animations:n}=await new Ti().loadAsync("ZHI-01.glb"),i=t.getObjectByName("OpticalHead"),r=[];for(let f of[t,i]){if(!f)continue;t.updateMatrixWorld(!0);let d=new Map,g=f.matrixWorld.clone().invert();for(let b of[...f.children])if(!(!b.isMesh||b===i)){if(b.name.startsWith("Indicator")){r.push(b);continue}d.has(b.material)||d.set(b.material,[]),d.get(b.material).push(b)}for(let[b,m]of d){if(m.length<2)continue;let p=m.map(_=>_.geometry.clone().applyMatrix4(g.clone().multiply(_.matrixWorld)));for(let _ of p)_.deleteAttribute("uv");let v=Vr(p);if(v){for(let _ of m)f.remove(_);f.add(new Lt(v,b))}for(let _ of p)_.dispose()}}t.position.set(74.8,.083,154.7),t.rotation.y=.4,t.traverse(f=>{f.isMesh&&(f.castShadow=!0,f.receiveShadow=!0)}),s.scene.add(t),t.updateMatrixWorld(!0);let o=e.furniture;e.furniture=(f,d,g)=>o?.(f,d,g)||g<.84&&g+1.72>.083&&Math.hypot(f-74.8,d-154.7)<.55;let a=new Fo(t);n.length&&a.clipAction(n[0]).play();let c={wake:[.35,.28],idle:[.54,.35],observe:[.85,.4],thinking:[.42,.43],speaking:[.77,.61],recognized:[.62,.67],farewell:[.34,.34]},l=0,u=.35,h=.54;return(f,d)=>{if(t.visible=s.camera.position.distanceToSquared(t.position)<90**2,!t.visible)return;let[g,b]=c[d]||c.idle;h=Ct.damp(h,g,3,f),u=Ct.damp(u,b,3,f),l+=f,a.update(f*h);let m=1-.76*Math.exp(-((l%6.5-5.8)**2)/.005);for(let p of r)p.scale.y=m,p.material.emissiveIntensity=u+.09*Math.sin(l*(d==="speaking"?3:1.3))}}var Kt=s=>document.getElementById(s);function Wp(s,e,t){let n=new Audio;n.preload="auto";let i=null,r=!1,o=[],a=null,c=0,l=0,u=!0,h=!1,f=!0,d=!0,g=!1,b=null,m=()=>u&&!h,p=new Audio;p.preload="auto";let v=!1;function _(){v||!d||(n.src="data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==",n.play().then(()=>{v=!0}).catch(()=>{}))}function x(U){if(o.length&&!g&&a&&m()){let B=a.cues.find(V=>U>=V.start&&U<V.end);e(B?.text||"")}}function M(){t(!1),n.pause(),b&&(b=null,window.speechSynthesis?.cancel())}function S(){i=null,l++,f=!0,d=!0,M(),o=[],a=null,e("")}function y(){if(!m()||f||r||d||b)return;let U=window.speechSynthesis;if(!U){e(o.join(" ")),d=!0;return}let B=l,V=new SpeechSynthesisUtterance(o[c]);V.lang="zh-CN",V.voice=U.getVoices().find(F=>F.lang.replace("_","-")==="zh-CN")||null,V.volume=n.volume,V.rate=.97,b=V,V.onstart=()=>{B===l&&(t(!0),e(o[c]))},V.onend=()=>{B!==l||V!==b||(b=null,t(!1),++c<o.length?y():d=!0)},V.onerror=()=>{B===l&&b===V&&(t(!1),d=!0,e(o.join(" ")))},U.speak(V)}function I(){if(f=!1,!m()||d||r)return;if(g){y();return}let U=l;n.play().catch(B=>{U!==l||f||B.name==="AbortError"||T()})}function T(){g||d||(g=!0,n.pause(),t(!1),Kt("voiceSource").textContent="\u8BBE\u5907\u4E2D\u6587\u8BED\u97F3\u5907\u9009",y())}function w(){f=!0,M()}function R(U){S(),i=U.id,r=!1,Kt("sensorPause").textContent=Kt("holdVoice").textContent="\u6682\u505C\u8BB2\u89E3",o=U.lines,c=0,a=s[U.id],d=!1,g=!a||a.cues.map(B=>B.text).join(`
`)!==o.join(`
`),Kt("voiceSource").textContent=g?"\u8BBE\u5907\u4E2D\u6587\u8BED\u97F3\u5907\u9009":"\u672C\u5730\u4E2D\u6587\u914D\u97F3 \xB7 MeloTTS",g||(n.src=a.file,n.load()),m()||e(o.join(" ")),I()}n.ontimeupdate=()=>{!g&&!d&&m()&&x(n.currentTime)},n.onplaying=()=>{!f&&m()&&!g&&(t(!0),x(n.currentTime))},n.onended=()=>{g||(d=!0,t(!1),e(""))},n.onerror=()=>{!f&&o.length&&T()};function N(){d=!0,M(),e("")}function L(){Kt("voiceEnable").checked=u,m()?f||I():(M(),e(o.join(" ")))}return Kt("voiceGain").oninput=U=>{n.volume=Number(U.target.value),Kt("sensorVolume").value=n.volume,b&&(b.volume=n.volume)},Kt("voiceEnable").onchange=U=>{u=U.target.checked,Kt("sensorVoiceOn").checked=u,L()},Kt("sensorVoiceOn").onchange=U=>{Kt("voiceEnable").checked=U.target.checked,Kt("voiceEnable").dispatchEvent(new Event("change"))},Kt("sensorVolume").oninput=U=>{Kt("voiceGain").value=U.target.value,Kt("voiceGain").dispatchEvent(new Event("input"))},Kt("sensorPause").onclick=()=>Kt("holdVoice").click(),Kt("skipVoice").onclick=N,Kt("holdVoice").onclick=()=>{d||(r=!r,Kt("sensorPause").textContent=Kt("holdVoice").textContent=r?"\u7EE7\u7EED\u8BB2\u89E3":"\u6682\u505C\u8BB2\u89E3",r?M():I())},{start:R,stop:S,pause:w,resume:I,skip:N,unlock:_,prime(U){s[U?.id]&&(p.src=s[U.id].file)},mute(U){U!==h&&(h=U,L())},get currentId(){return d?null:i},get speaking(){return!f&&!d&&m()&&(!n.paused||!!b)},get player(){return n}}}var hi=s=>document.getElementById(s);function Xp(s,e){let t={letterEn:"eyebrow",letterTitle:"title",letterSchool:"school",letterSig:"signature",reviewNote:"review"};for(let[i,r]of Object.entries(t))hi(i).textContent=s[r];hi("visitStatus").textContent=e.status,hi("letterFree").addEventListener("click",()=>{for(let i of["sessionStorage","localStorage"])try{window[i].setItem("campusVisitLater","1")}catch{}});for(let i of[s.lead.join(`
`),s.body,s.closing]){let r=document.createElement("p");r.style.whiteSpace="pre-line",r.textContent=i,hi("letterText").append(r)}async function n(){hi("saveLetter").disabled=!0;try{let h=function(M,S,y,I,T=u,w="#263f35"){l.fillStyle=w,l.font=I+"px "+T,l.fillText(M,S,y)},f=function(M){l.beginPath(),l.moveTo(86,M),l.lineTo(a-86,M),l.stroke()};await document.fonts.ready;let i=hi("letter").querySelector("img:not(.guide-seal)"),r=hi("letter").querySelector(".guide-seal");await Promise.all([i.decode(),r.decode()]);let o=document.createElement("canvas"),a=1080,c=1450;o.width=a*2,o.height=c*2;let l=o.getContext("2d");l.scale(2,2),l.fillStyle="#f6f0df",l.fillRect(0,0,a,c),l.strokeStyle="#b7a47f",l.lineWidth=1.4,l.strokeRect(30,30,a-60,c-60);let u='"Songti SC","STSong",SimSun,serif';l.drawImage(r,907,65,65,65*r.naturalHeight/r.naturalWidth),h(s.eyebrow.split("").join(" "),86,129,23,"Georgia"),h(s.title,80,255,80);let d=Math.min(910/i.naturalWidth,314/i.naturalHeight),g=i.naturalWidth*d,b=i.naturalHeight*d;l.drawImage(i,(a-g)/2,330+(314-b)/2,g,b),f(695);let m=786,p=(M,S,y)=>{let I="";l.font=S+"px "+u;let T=typeof Intl.Segmenter=="function"?Array.from(new Intl.Segmenter("zh",{granularity:"word"}).segment(M),R=>R.segment):Array.from(M),w=[];for(let R of T)w.length&&/^[，。、；！？）》」]/u.test(R)?w[w.length-1]+=R:w.push(R);for(let R of w)I&&l.measureText(I+R).width>905&&(h(I,86,m,S),m+=y,I=""),I+=R;I&&(h(I,86,m,S),m+=y)};s.lead.forEach(M=>p(M,37,54)),m+=36,p(s.body,32,54),m+=30,p(s.closing,36,54),h(s.school,86,1260,37),h(s.signature,86,1304,22),f(1336),h(e.status,86,1382,21),l.textAlign="right",h(s.review,a-86,1382,21);let v=await new Promise((M,S)=>o.toBlob(y=>y?M(y):S(Error("PNG \u7F16\u7801\u5931\u8D25")),"image/png")),_=URL.createObjectURL(v),x=document.createElement("a");x.href=_,x.download=s.title+".png",document.body.append(x),x.click(),x.remove(),setTimeout(()=>URL.revokeObjectURL(_),6e4),hi("saved").textContent="\u9080\u8BF7\u51FD\u56FE\u7247\u5DF2\u751F\u6210 \xB7 2160 \xD7 2900"}catch(i){hi("saved").textContent="\u56FE\u7247\u751F\u6210\u5931\u8D25\uFF0C\u8BF7\u518D\u6B21\u4FDD\u5B58\u3002",console.error(i)}finally{hi("saveLetter").disabled=!1}}hi("saveLetter").onclick=n}var ze=s=>document.getElementById(s),qp=s=>s*s*(3-2*s);function ls(s,e,t){let n=document.createElement("button");return n.textContent=e,n.onclick=t,s.append(n),n}function jp(s,e,t,n){return n.set(Ct.lerp(s[0],e[0],t),Ct.lerp(s[1],e[1],t),Ct.lerp(s[2],e[2],t))}function Yp({config:s,profile:e,tracks:t,records:n,letter:i,registration:r,buildings:o,features:a,campus:c,orbit:l,state:u,setMode:h,setPose:f,dissolve:d,hidePanel:g,sectionView:b,openRoom:m,enterWalk:p,selectBuilding:v,clean:_}){let x=s.chapters,M=c.environmentControl,S=c.climate.sound,y={screen:"home",index:0,shot:0,elapsed:0,playing:!1,observing:!1,revision:0},I=new D,T=new D,w=new D,R=matchMedia("(prefers-reduced-motion:reduce)").matches,N=M.getState(),L=0,U=!1,B=.44,V=.52,F=!0,O=[],H=[],ee=-1,K=()=>x[y.index],ge=new Map(o.map(q=>[q.id,q]));function Pe(q,te){return te.voiceId?{id:te.voiceId,lines:[q.lines[te.cue]]}:q}function Be(q){let te=ge.get(q.placeId);return te&&q.detail?te.name+" \xB7 "+q.detail:q.label}let pe=Wp(t,q=>{ze("narration").textContent=q,ze("visionCaption").textContent=y.screen==="free"?q:"",y.screen==="home"&&q&&(ze("bootWords").textContent=q)},q=>S.duck(q)),Z=-1,se=0,ue=!1,Se=q=>q.replaceAll("{name}",e.name).replaceAll("{code}",e.code);for(let[q,te]of Object.entries({homeTitle:e.storyTitle,homeTheme:e.theme,homeEnglish:e.english,plateCode:e.code,plateName:e.name+" \xB7 \u6821\u56ED\u5411\u5BFC",bootCode:e.code,fileCode:e.code,fileName:e.name+"\u7684\u6821\u56ED\u6863\u6848",startStory:"\u4E0E"+e.name+"\u4E00\u8D77\u63A2\u7D22\u3000\u2192",askStory:"\u95EE\u95EE"+e.name}))ze(q).textContent=te;let we=s.chapters[0].shots;ze("hearBoot").onclick=()=>{U=!1,be(),S.unlock(),se=performance.now()-7e3,Z=-1,pe.start({id:"boot",lines:e.openingVoice.map(Se)})};function Ne(){pe.stop(),ue=!0,ze("landing").classList.remove("booting"),Ve(we[1],.18)}ze("skipBoot").onclick=Ne;function ot(){if(ue)return;se||(se=performance.now());let q=(performance.now()-se)/1e3;if(q>=19||R){Ne();return}let te=q<2.5?0:q<7?1:q<11?2:q<15?3:4;te!==Z&&(te>1&&d(),pe.speaking||(ze("bootWords").textContent=Se(e.boot[te])),Z=te),ze("landing").style.setProperty("--boot-dark",Math.max(0,.86-q*.3)),te<2?Ve(s.opening,Math.min(1,q/7)):te<4?f(I.set(75.71,1.03,155.89),T.set(74.8,.47,154.7),40):Ve(we[1],(q-15)/4)}function k(q){y.screen=q,document.body.dataset.journey=q,document.body.classList.remove("observing")}function tt(){for(let q of["soundPanel","chapterList","placePanel"])ze(q).hidden=!0;ze("contents").setAttribute("aria-expanded","false"),ze("places").setAttribute("aria-expanded","false")}function Ve(q,te){let Ee=R?.5:qp(Math.max(0,Math.min(te,1)));f(jp(q.start[0],q.end[0],Ee,I),jp(q.start[1],q.end[1],Ee,T),q.fov)}function be(){pe.mute(U),M.update({audio:!U,ambience:V,bgm:U?0:B}),ze("muteStory").textContent=U?"\u5F00\u542F\u58F0\u97F3":"\u9759\u97F3",ze("homeSound").textContent=U?"\u5BFC\u89C8\u58F0\u97F3 \xB7 \u5173":"\u5BFC\u89C8\u58F0\u97F3 \xB7 \u5F00",ze("letterSound").textContent=U?"\u5F00\u542F\u58F0\u97F3":"\u9759\u97F3",ze("storySound").textContent=U?"\u58F0\u97F3 \xB7 \u5173":"\u58F0\u97F3"}function Te(q){S.setTheme(q)}function He(){pe.stop(),ue=!1,Z=-1,se=0,ze("landing").classList.add("booting"),ze("continueChapter").hidden=!n.last,y.screen!=="home"&&d(),y.screen==="free"&&(N=M.getState()),++y.revision,h("story"),g(),tt(),y.playing=!1,y.observing=!1,k("home"),L=0,M.update({...N,hour:10.25,weather:"\u6674\u5929",audio:!1,bgm:0}),Te(null),Ve(s.opening,0),ze("skipBoot").focus({preventScroll:!0})}function Me({immediate:q=!1}={}){pe.stop(),n.clear(),q||d(),++y.revision;let te=y.screen==="home";tt(),g(),h("orbit"),k("free"),y.playing=!1,y.observing=!1,Te(null),M.update(N),te&&Ve(s.opening,.4),ze("journeyHome").focus({preventScroll:!0})}function Ue(){let q=K();ze("togglePlay").textContent=y.observing?"\u7EE7\u7EED\u65C5\u7A0B":y.playing?"\u6682\u505C":"\u7EE7\u7EED",ze("inspect").textContent=y.observing?"\u56DE\u5230\u955C\u5934":"\u81EA\u7531\u89C2\u5BDF",ze("prevStory").disabled=y.index===0,ze("nextStory").textContent=y.index===x.length-1?"\u9605\u8BFB\u9080\u8BF7\u51FD\u3000\u2192":"\u4E0B\u4E00\u7AE0\u3000\u2192",ze("chapterCopy").hidden=!F||y.observing,ze("hideText").textContent=F?"\u9690\u85CF\u6587\u5B57":"\u663E\u793A\u6587\u5B57",ze("chapterNo").textContent=q.number+"\u3000/\u3000"+q.name,ze("chapterTitle").textContent=q.title,ze("locator").textContent=y.observing?"\u81EA\u4E3B\u89C2\u5BDF":Be(q.shots[y.shot]),ze("places").hidden=!q.hotspots.length}function fe(){let q=ze("hotspots");q.replaceChildren(),O=[];for(let te of K().hotspots){let Ee=o.find(ae=>ae.id===te),z=ls(q,"",()=>me(Ee));z.hidden=!0,z.dataset.placeId=Ee.id,z.className="hotspot",z.title=Ee.feature,z.setAttribute("aria-label","\u67E5\u770B"+Ee.name);let oe=document.createElement("span");oe.textContent=Ee.name,z.append(oe),O.push({pin:z,b:Ee})}}function ve(){y.observing||(pe.pause(),d(),y.playing=!1,y.observing=!0,document.body.classList.add("observing"),h("orbit"),g(),Ue())}function C(){y.observing&&(d(),h("story"),g(),y.observing=!1,document.body.classList.remove("observing"),M.update(K().environment),ee=-1,be(),Ve(K().shots[y.shot],y.elapsed/H[y.shot])),tt(),y.playing=!0,pe.resume(),Ue()}function A(){y.playing?(y.playing=!1,pe.pause(),Ue()):C()}function W(q){let te=ze(q).hidden;tt(),ze(q).hidden=!te,q==="chapterList"&&ze("contents").setAttribute("aria-expanded",String(te)),q==="placePanel"&&ze("places").setAttribute("aria-expanded",String(te))}function $(q){ve(),tt(),q()}function me(q){n.mark(q.id),ve(),tt();let te=ze("placePanel");te.hidden=!1,te.replaceChildren();let Ee=document.createElement("h2");Ee.textContent=q.name,te.append(Ee);for(let z of[q.description,q.access]){let oe=document.createElement("p");oe.textContent=z,te.append(oe)}q.id!=="RIVER"&&ls(te,"\u89C2\u5BDF\u7ACB\u9762",()=>$(()=>v(q.id)));for(let z of K().rooms.filter(oe=>q.rooms.includes(oe)))ls(te,"\u8FDB\u5165"+z,()=>$(()=>m(z)));K().section&&q.id==="ZHC-008"&&ls(te,"\u5EFA\u7B51\u5256\u9762",()=>$(()=>b("\u7EB5\u5411\u5256\u9762"))),ls(te,"\u7EE7\u7EED\u65C5\u7A0B",C)}function G(){let q=ze("placePanel");if(W("placePanel"),!q.hidden){q.replaceChildren();for(let te of K().hotspots){let Ee=o.find(z=>z.id===te);ls(q,Ee.name,()=>me(Ee))}}}async function Ie(q){if(!q)return;let te=q.buildings.filter(Ee=>["ZHC-001","ZHC-002","ZHC-003","ZHC-005","ZHC-008"].includes(Ee)).map(Ee=>c.rooms7.ensure(Ee));q.buildings.includes("ZHC-004")&&te.push(a.ensure()),q.buildings.includes("RIVER")&&te.push(a.ensureRiver()),q.enter.preloadTheatre&&te.push(c.loadTheatre()),await Promise.all(te)}async function J(q){pe.stop(),pe.unlock();let te=++y.revision,Ee=x[q];if(Ee){y.playing=!1,h("story"),g(),tt(),S.unlock();try{await Ie(Ee)}catch(z){te===y.revision&&(Me(),ze("feedback").textContent="\u7AE0\u8282\u8D44\u6E90\u672A\u80FD\u8F7D\u5165\uFF0C\u8BF7\u91CD\u65B0\u8FDB\u5165\u6545\u4E8B\u3002"),console.error(z);return}te===y.revision&&(d(),k("story"),y.index=q,y.shot=0,y.elapsed=0,y.observing=!1,y.playing=!0,ee=-1,M.update(Ee.environment),be(),Te(Ee.audio),n.save(Ee.id),pe.start(Pe(Ee,Ee.shots[0])),pe.prime(x[q+1]&&Pe(x[q+1],x[q+1].shots[0])),H=Ee.shots.map(z=>z.voiceId?Math.max(z.seconds,(t[z.voiceId]?.cues.at(-1)?.end||0)+.7):z.seconds),fe(),Ue(),Ve(Ee.shots[0],0),R||ze("chapterCopy").animate([{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:900}))}}function Re(){if(["sessionStorage","localStorage"].some(te=>{try{return window[te].getItem("campusVisitLater")==="1"}catch{return!1}})){Me();return}pe.stop(),n.mark(K().id);let q=x.at(-1);++y.revision,y.playing=!1,y.observing=!1,K().exit.clearSection&&h("story"),g(),tt(),Ve(q.shots.at(-1),1),M.update({hour:q.endHour}),k("letter"),ze("saved").textContent="",Te({...q.audio,interval:5,level:.55}),ze("saveLetter").focus({preventScroll:!0})}function ye(q=!1){q&&(n.mark(K().id),K().id==="learning"&&n.mark("ai")),y.index+1<x.length?J(y.index+1):Re()}function de(q){for(let z of c.stageLights){let oe=y.screen==="story"&&K().section&&!y.observing&&y.shot===K().shots.length-1;z.intensity=Ct.damp(z.intensity,oe?195:71,.68,q)}if(y.screen==="home"){ot();return}if(y.screen!=="story")return;let te=K(),Ee=te.shots[y.shot];if(y.playing){let z=H[y.shot];y.elapsed=Math.min(z,y.elapsed+q),Ve(Ee,y.elapsed/z);let oe=(H.slice(0,y.shot).reduce((ae,De)=>ae+De,0)+y.elapsed)/H.reduce((ae,De)=>ae+De,0);if(te.endHour!=null){let ae=te.environment.hour+(te.endHour-te.environment.hour)*qp(oe);Math.abs(ae-ee)>.018&&(M.update({hour:ae}),ee=ae)}if(Ke.forEach((ae,De)=>ae.style.setProperty("--filled",De<y.index?1:De===y.index?oe:0)),y.elapsed>=z)if(y.shot+1<te.shots.length){d(),y.shot++,y.elapsed=0;let ae=te.shots[y.shot];Ve(ae,0),ae.voiceId&&pe.start(Pe(te,ae)),Ue()}else ye(!0)}if(O.length){c.camera.updateMatrixWorld();for(let{pin:z,b:oe}of O)w.set(oe.x,9,-oe.y).project(c.camera),z.hidden=oe.id!==K().shots[y.shot].placeId||y.observing||w.z<0||w.z>1||Math.abs(w.x)>.84||w.y<-.26||w.y>.7,z.hidden||(z.style.transform="translate("+(w.x+1)*innerWidth/2+"px,"+(1-w.y)*innerHeight/2+"px)")}}function he(){let q=x.findIndex(te=>te.id===n.last);return J(Math.max(0,q))}ze("continueChapter").onclick=he,ze("askStory").onclick=()=>{y.playing&&A(),n.open()},ze("replayVoice").onclick=()=>{pe.start(Pe(K(),K().shots[y.shot]))},Xp(i,r);let Ke=x.map((q,te)=>{ls(ze("chapterList"),q.number+"\u3000"+q.name,()=>J(te)).title=q.title;let Ee=ls(ze("chapterProgress"),"",()=>J(te));return Ee.title=q.name,Ee.setAttribute("aria-label",q.number+" "+q.name),Ee});return ze("startStory").onclick=()=>J(0),ze("filmStory").onclick=ze("journeyHome").onclick=He,ze("freeExplore").onclick=ze("quitStory").onclick=ze("letterFree").onclick=Me,ze("prevStory").onclick=()=>J(y.index-1),ze("nextStory").onclick=()=>{y.index===x.length-1&&d(),ye()},ze("togglePlay").onclick=A,ze("inspect").onclick=()=>y.observing?C():ve(),ze("contents").onclick=()=>W("chapterList"),ze("places").onclick=G,ze("hideText").onclick=()=>{F=!F,Ue()},ze("pure").onclick=_,ze("homeSound").onclick=ze("letterSound").onclick=()=>{U=!U,pe.unlock(),S.unlock(),be()},ze("storySound").onclick=()=>W("soundPanel"),ze("muteStory").onclick=()=>{U=!U,be()},ze("scoreGain").value=B,ze("airGain").value=V,ze("scoreGain").oninput=q=>{B=Number(q.target.value),be()},ze("airGain").oninput=q=>{V=Number(q.target.value),be()},ze("chapterList").addEventListener("keydown",q=>{q.key==="Escape"&&tt()}),He(),{frame:de,model:y,observe:ve,go:J,free:Me,home:He,resume:C,continueSaved:he,voice:pe}}var Kp=Math.pow(2,-24),al=Symbol("SKIP_GENERATION");function Wy(s){return s.index?s.index.count:s.attributes.position.count}function Fn(s){return Wy(s)/3}function Xy(s,e=ArrayBuffer){return s>65535?new Uint32Array(new e(4*s)):new Uint16Array(new e(2*s))}function Zp(s,e){if(!s.index){let t=s.attributes.position.count,n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=Xy(t,n);s.setIndex(new St(i,1));for(let r=0;r<t;r++)i[r]=r}}function Oh(s,e){let t=Fn(s),n=e||s.drawRange,i=n.start/3,r=(n.start+n.count)/3,o=Math.max(0,i),a=Math.min(t,r)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function Bh(s,e){if(!s.groups||!s.groups.length)return Oh(s,e);let t=[],n=new Set,i=e||s.drawRange,r=i.start/3,o=(i.start+i.count)/3;for(let c of s.groups){let l=c.start/3,u=(c.start+c.count)/3;n.add(Math.max(r,l)),n.add(Math.min(o,u))}let a=Array.from(n.values()).sort((c,l)=>c-l);for(let c=0;c<a.length-1;c++){let l=a[c],u=a[c+1];t.push({offset:Math.floor(l),count:Math.floor(u-l)})}return t}function Jp(s,e){let t=Fn(s),n=Bh(s,e).sort((o,a)=>o.offset-a.offset),i=n[n.length-1];i.count=Math.min(t-i.offset,i.count);let r=0;return n.forEach(({count:o})=>r+=o),t!==r}function cl(s,e,t,n,i){let r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0,h=1/0,f=1/0,d=1/0,g=-1/0,b=-1/0,m=-1/0;for(let p=e*6,v=(e+t)*6;p<v;p+=6){let _=s[p+0],x=s[p+1],M=_-x,S=_+x;M<r&&(r=M),S>c&&(c=S),_<h&&(h=_),_>g&&(g=_);let y=s[p+2],I=s[p+3],T=y-I,w=y+I;T<o&&(o=T),w>l&&(l=w),y<f&&(f=y),y>b&&(b=y);let R=s[p+4],N=s[p+5],L=R-N,U=R+N;L<a&&(a=L),U>u&&(u=U),R<d&&(d=R),R>m&&(m=R)}n[0]=r,n[1]=o,n[2]=a,n[3]=c,n[4]=l,n[5]=u,i[0]=h,i[1]=f,i[2]=d,i[3]=g,i[4]=b,i[5]=m}function $p(s,e=null,t=null,n=null){let i=s.attributes.position,r=s.index?s.index.array:null,o=Fn(s),a=i.normalized,c;e===null?c=new Float32Array(o*6):c=e,t=t||0,n=n||o;let l=i.array,u=i.offset||0,h=3;i.isInterleavedBufferAttribute&&(h=i.data.stride);let f=["getX","getY","getZ"];for(let d=t;d<t+n;d++){let g=d*3,b=d*6,m=g+0,p=g+1,v=g+2;r&&(m=r[m],p=r[p],v=r[v]),a||(m=m*h+u,p=p*h+u,v=v*h+u);for(let _=0;_<3;_++){let x,M,S;a?(x=i[f[_]](m),M=i[f[_]](p),S=i[f[_]](v)):(x=l[m+_],M=l[p+_],S=l[v+_]);let y=x;M<y&&(y=M),S<y&&(y=S);let I=x;M>I&&(I=M),S>I&&(I=S);let T=(I-y)/2,w=_*2;c[b+w+0]=y+T,c[b+w+1]=T+(Math.abs(y)+T)*Kp}}return c}function It(s,e,t){return t.min.x=e[s],t.min.y=e[s+1],t.min.z=e[s+2],t.max.x=e[s+3],t.max.y=e[s+4],t.max.z=e[s+5],t}function kh(s){let e=-1,t=-1/0;for(let n=0;n<3;n++){let i=s[n+3]-s[n];i>t&&(t=i,e=n)}return e}function zh(s,e){e.set(s)}function Vh(s,e,t){let n,i;for(let r=0;r<3;r++){let o=r+3;n=s[r],i=e[r],t[r]=n<i?n:i,n=s[o],i=e[o],t[o]=n>i?n:i}}function Ko(s,e,t){for(let n=0;n<3;n++){let i=e[s+2*n],r=e[s+2*n+1],o=i-r,a=i+r;o<t[n]&&(t[n]=o),a>t[n+3]&&(t[n+3]=a)}}function qr(s){let e=s[3]-s[0],t=s[4]-s[1],n=s[5]-s[2];return 2*(e*t+t*n+n*e)}var Xi=32,jy=(s,e)=>s.candidate-e.candidate,us=new Array(Xi).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),ll=new Float32Array(6);function tm(s,e,t,n,i,r){let o=-1,a=0;if(r===0)o=kh(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(r===1)o=kh(s),o!==-1&&(a=Yy(t,n,i,o));else if(r===2){let c=qr(s),l=1.25*i,u=n*6,h=(n+i)*6;for(let f=0;f<3;f++){let d=e[f],m=(e[f+3]-d)/Xi;if(i<Xi/4){let p=[...us];p.length=i;let v=0;for(let x=u;x<h;x+=6,v++){let M=p[v];M.candidate=t[x+2*f],M.count=0;let{bounds:S,leftCacheBounds:y,rightCacheBounds:I}=M;for(let T=0;T<3;T++)I[T]=1/0,I[T+3]=-1/0,y[T]=1/0,y[T+3]=-1/0,S[T]=1/0,S[T+3]=-1/0;Ko(x,t,S)}p.sort(jy);let _=i;for(let x=0;x<_;x++){let M=p[x];for(;x+1<_&&p[x+1].candidate===M.candidate;)p.splice(x+1,1),_--}for(let x=u;x<h;x+=6){let M=t[x+2*f];for(let S=0;S<_;S++){let y=p[S];M>=y.candidate?Ko(x,t,y.rightCacheBounds):(Ko(x,t,y.leftCacheBounds),y.count++)}}for(let x=0;x<_;x++){let M=p[x],S=M.count,y=i-M.count,I=M.leftCacheBounds,T=M.rightCacheBounds,w=0;S!==0&&(w=qr(I)/c);let R=0;y!==0&&(R=qr(T)/c);let N=1+1.25*(w*S+R*y);N<l&&(o=f,l=N,a=M.candidate)}}else{for(let _=0;_<Xi;_++){let x=us[_];x.count=0,x.candidate=d+m+_*m;let M=x.bounds;for(let S=0;S<3;S++)M[S]=1/0,M[S+3]=-1/0}for(let _=u;_<h;_+=6){let S=~~((t[_+2*f]-d)/m);S>=Xi&&(S=Xi-1);let y=us[S];y.count++,Ko(_,t,y.bounds)}let p=us[Xi-1];zh(p.bounds,p.rightCacheBounds);for(let _=Xi-2;_>=0;_--){let x=us[_],M=us[_+1];Vh(x.bounds,M.rightCacheBounds,x.rightCacheBounds)}let v=0;for(let _=0;_<Xi-1;_++){let x=us[_],M=x.count,S=x.bounds,I=us[_+1].rightCacheBounds;M!==0&&(v===0?zh(S,ll):Vh(S,ll,ll)),v+=M;let T=0,w=0;v!==0&&(T=qr(ll)/c);let R=i-v;R!==0&&(w=qr(I)/c);let N=1+1.25*(T*v+w*R);N<l&&(o=f,l=N,a=x.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function Yy(s,e,t,n){let i=0;for(let r=e,o=e+t;r<o;r++)i+=s[r*6+n*2];return i/t}var jr=class{constructor(){this.boundingData=new Float32Array(6)}};function nm(s,e,t,n,i,r){let o=n,a=n+i-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&t[o*6+l]<c;)o++;for(;o<=a&&t[a*6+l]>=c;)a--;if(o<a){for(let u=0;u<3;u++){let h=e[o*3+u];e[o*3+u]=e[a*3+u],e[a*3+u]=h}for(let u=0;u<6;u++){let h=t[o*6+u];t[o*6+u]=t[a*6+u],t[a*6+u]=h}o++,a--}else return o}}function im(s,e,t,n,i,r){let o=n,a=n+i-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&t[o*6+l]<c;)o++;for(;o<=a&&t[a*6+l]>=c;)a--;if(o<a){let u=s[o];s[o]=s[a],s[a]=u;for(let h=0;h<6;h++){let f=t[o*6+h];t[o*6+h]=t[a*6+h],t[a*6+h]=f}o++,a--}else return o}}function Gt(s,e){return e[s+15]===65535}function Zt(s,e){return e[s+6]}function $t(s,e){return e[s+14]}function an(s){return s+8}function cn(s,e){return e[s+6]}function ul(s,e){return e[s+7]}var sm,Zo,hl,rm,Ky=Math.pow(2,32);function fl(s){return"count"in s?1:1+fl(s.left)+fl(s.right)}function om(s,e,t){return sm=new Float32Array(t),Zo=new Uint32Array(t),hl=new Uint16Array(t),rm=new Uint8Array(t),Hh(s,e)}function Hh(s,e){let t=s/4,n=s/2,i="count"in e,r=e.boundingData;for(let o=0;o<6;o++)sm[t+o]=r[o];if(i)if(e.buffer){let o=e.buffer;rm.set(new Uint8Array(o),s);for(let a=s,c=s+o.byteLength;a<c;a+=32){let l=a/2;Gt(l,hl)||(Zo[a/4+6]+=t)}return s+o.byteLength}else{let o=e.offset,a=e.count;return Zo[t+6]=o,hl[n+14]=a,hl[n+15]=65535,s+32}else{let o=e.left,a=e.right,c=e.splitAxis,l;if(l=Hh(s+32,o),l/4>Ky)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return Zo[t+6]=l/4,l=Hh(l,a),Zo[t+7]=c,l}}function Zy(s,e){let t=(s.index?s.index.count:s.attributes.position.count)/3,n=t>2**16,i=n?4:2,r=e?new SharedArrayBuffer(t*i):new ArrayBuffer(t*i),o=n?new Uint32Array(r):new Uint16Array(r);for(let a=0,c=o.length;a<c;a++)o[a]=a;return o}function Jy(s,e,t,n,i){let{maxDepth:r,verbose:o,maxLeafTris:a,strategy:c,onProgress:l,indirect:u}=i,h=s._indirectBuffer,f=s.geometry,d=f.index?f.index.array:null,g=u?im:nm,b=Fn(f),m=new Float32Array(6),p=!1,v=new jr;return cl(e,t,n,v.boundingData,m),x(v,t,n,m),v;function _(M){l&&l(M/b)}function x(M,S,y,I=null,T=0){if(!p&&T>=r&&(p=!0,o&&(console.warn(`MeshBVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`),console.warn(f))),y<=a||T>=r)return _(S+y),M.offset=S,M.count=y,M;let w=tm(M.boundingData,I,e,S,y,c);if(w.axis===-1)return _(S+y),M.offset=S,M.count=y,M;let R=g(h,d,e,S,y,w);if(R===S||R===S+y)_(S+y),M.offset=S,M.count=y;else{M.splitAxis=w.axis;let N=new jr,L=S,U=R-S;M.left=N,cl(e,L,U,N.boundingData,m),x(N,L,U,m,T+1);let B=new jr,V=R,F=y-U;M.right=B,cl(e,V,F,B.boundingData,m),x(B,V,F,m,T+1)}return M}}function am(s,e){let t=s.geometry;e.indirect&&(s._indirectBuffer=Zy(t,e.useSharedArrayBuffer),Jp(t,e.range)&&!e.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),s._indirectBuffer||Zp(t,e);let n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=Oh(t,e.range),r=$p(t,null,i[0].offset,i[0].count),o=e.indirect?i:Bh(t,e.range);s._roots=o.map(a=>{let c=Jy(s,r,a.offset,a.count,e),l=fl(c),u=new n(32*l);return om(0,c,u),u})}var Un=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,i=-1/0;for(let r=0,o=e.length;r<o;r++){let c=e[r][t];n=c<n?c:n,i=c>i?c:i}this.min=n,this.max=i}setFromPoints(e,t){let n=1/0,i=-1/0;for(let r=0,o=t.length;r<o;r++){let a=t[r],c=e.dot(a);n=c<n?c:n,i=c>i?c:i}this.min=n,this.max=i}isSeparated(e){return this.min>e.max||e.min>this.max}};Un.prototype.setFromBox=(function(){let s=new D;return function(t,n){let i=n.min,r=n.max,o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let u=0;u<=1;u++){s.x=i.x*c+r.x*(1-c),s.y=i.y*l+r.y*(1-l),s.z=i.z*u+r.z*(1-u);let h=t.dot(s);o=Math.min(h,o),a=Math.max(h,a)}this.min=o,this.max=a}})();var CT=(function(){let s=new Un;return function(t,n){let i=t.points,r=t.satAxes,o=t.satBounds,a=n.points,c=n.satAxes,l=n.satBounds;for(let u=0;u<3;u++){let h=o[u],f=r[u];if(s.setFromPoints(f,a),h.isSeparated(s))return!1}for(let u=0;u<3;u++){let h=l[u],f=c[u];if(s.setFromPoints(f,i),h.isSeparated(s))return!1}}})();var $y=(function(){let s=new D,e=new D,t=new D;return function(i,r,o){let a=i.start,c=s,l=r.start,u=e;t.subVectors(a,l),s.subVectors(i.end,i.start),e.subVectors(r.end,r.start);let h=t.dot(u),f=u.dot(c),d=u.dot(u),g=t.dot(c),m=c.dot(c)*d-f*f,p,v;m!==0?p=(h*f-g*d)/m:p=0,v=(h+p*f)/d,o.x=p,o.y=v}})(),$o=(function(){let s=new Ge,e=new D,t=new D;return function(i,r,o,a){$y(i,r,s);let c=s.x,l=s.y;if(c>=0&&c<=1&&l>=0&&l<=1){i.at(c,o),r.at(l,a);return}else if(c>=0&&c<=1){l<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;c<0?u=i.start:u=i.end;let h;l<0?h=r.start:h=r.end;let f=e,d=t;if(i.closestPointToPoint(h,!0,e),r.closestPointToPoint(u,!0,t),f.distanceToSquared(h)<=d.distanceToSquared(u)){o.copy(f),a.copy(h);return}else{o.copy(u),a.copy(d);return}}}})(),cm=(function(){let s=new D,e=new D,t=new Ut,n=new dn;return function(r,o){let{radius:a,center:c}=r,{a:l,b:u,c:h}=o;if(n.start=l,n.end=u,n.closestPointToPoint(c,!0,s).distanceTo(c)<=a||(n.start=l,n.end=h,n.closestPointToPoint(c,!0,s).distanceTo(c)<=a)||(n.start=u,n.end=h,n.closestPointToPoint(c,!0,s).distanceTo(c)<=a))return!0;let b=o.getPlane(t);if(Math.abs(b.distanceToPoint(c))<=a){let p=b.projectPoint(c,e);if(o.containsPoint(p))return!0}return!1}})();var Qy=["x","y","z"],qi=1e-15,lm=qi*qi;function Jn(s){return Math.abs(s)<qi}var mn=class extends xn{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new D),this.satBounds=new Array(4).fill().map(()=>new Un),this.points=[this.a,this.b,this.c],this.plane=new Ut,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new dn,this.needsUpdate=!0}intersectsSphere(e){return cm(e,this)}update(){let e=this.a,t=this.b,n=this.c,i=this.points,r=this.satAxes,o=this.satBounds,a=r[0],c=o[0];this.getNormal(a),c.setFromPoints(a,i);let l=r[1],u=o[1];l.subVectors(e,t),u.setFromPoints(l,i);let h=r[2],f=o[2];h.subVectors(t,n),f.setFromPoints(h,i);let d=r[3],g=o[3];d.subVectors(n,e),g.setFromPoints(d,i);let b=l.length(),m=h.length(),p=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,b<qi?m<qi||p<qi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):m<qi?p<qi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):p<qi&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}};mn.prototype.closestPointToSegment=(function(){let s=new D,e=new D,t=new dn;return function(i,r=null,o=null){let{start:a,end:c}=i,l=this.points,u,h=1/0;for(let f=0;f<3;f++){let d=(f+1)%3;t.start.copy(l[f]),t.end.copy(l[d]),$o(t,i,s,e),u=s.distanceToSquared(e),u<h&&(h=u,r&&r.copy(s),o&&o.copy(e))}return this.closestPointToPoint(a,s),u=a.distanceToSquared(s),u<h&&(h=u,r&&r.copy(s),o&&o.copy(a)),this.closestPointToPoint(c,s),u=c.distanceToSquared(s),u<h&&(h=u,r&&r.copy(s),o&&o.copy(c)),Math.sqrt(h)}})();mn.prototype.intersectsTriangle=(function(){let s=new mn,e=new Un,t=new Un,n=new D,i=new D,r=new D,o=new D,a=new dn,c=new dn,l=new D,u=new Ge,h=new Ge;function f(_,x,M,S){let y=n;!_.isDegenerateIntoPoint&&!_.isDegenerateIntoSegment?y.copy(_.plane.normal):y.copy(x.plane.normal);let I=_.satBounds,T=_.satAxes;for(let N=1;N<4;N++){let L=I[N],U=T[N];if(e.setFromPoints(U,x.points),L.isSeparated(e)||(o.copy(y).cross(U),e.setFromPoints(o,_.points),t.setFromPoints(o,x.points),e.isSeparated(t)))return!1}let w=x.satBounds,R=x.satAxes;for(let N=1;N<4;N++){let L=w[N],U=R[N];if(e.setFromPoints(U,_.points),L.isSeparated(e)||(o.crossVectors(y,U),e.setFromPoints(o,_.points),t.setFromPoints(o,x.points),e.isSeparated(t)))return!1}return M&&(S||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),M.start.set(0,0,0),M.end.set(0,0,0)),!0}function d(_,x,M,S,y,I,T,w,R,N,L){let U=T/(T-w);N.x=S+(y-S)*U,L.start.subVectors(x,_).multiplyScalar(U).add(_),U=T/(T-R),N.y=S+(I-S)*U,L.end.subVectors(M,_).multiplyScalar(U).add(_)}function g(_,x,M,S,y,I,T,w,R,N,L){if(y>0)d(_.c,_.a,_.b,S,x,M,R,T,w,N,L);else if(I>0)d(_.b,_.a,_.c,M,x,S,w,T,R,N,L);else if(w*R>0||T!=0)d(_.a,_.b,_.c,x,M,S,T,w,R,N,L);else if(w!=0)d(_.b,_.a,_.c,M,x,S,w,T,R,N,L);else if(R!=0)d(_.c,_.a,_.b,S,x,M,R,T,w,N,L);else return!0;return!1}function b(_,x,M,S){let y=x.degenerateSegment,I=_.plane.distanceToPoint(y.start),T=_.plane.distanceToPoint(y.end);return Jn(I)?Jn(T)?f(_,x,M,S):(M&&(M.start.copy(y.start),M.end.copy(y.start)),_.containsPoint(y.start)):Jn(T)?(M&&(M.start.copy(y.end),M.end.copy(y.end)),_.containsPoint(y.end)):_.plane.intersectLine(y,n)!=null?(M&&(M.start.copy(n),M.end.copy(n)),_.containsPoint(n)):!1}function m(_,x,M){let S=x.a;return Jn(_.plane.distanceToPoint(S))&&_.containsPoint(S)?(M&&(M.start.copy(S),M.end.copy(S)),!0):!1}function p(_,x,M){let S=_.degenerateSegment,y=x.a;return S.closestPointToPoint(y,!0,n),y.distanceToSquared(n)<lm?(M&&(M.start.copy(y),M.end.copy(y)),!0):!1}function v(_,x,M,S){if(_.isDegenerateIntoSegment)if(x.isDegenerateIntoSegment){let y=_.degenerateSegment,I=x.degenerateSegment,T=i,w=r;y.delta(T),I.delta(w);let R=n.subVectors(I.start,y.start),N=T.x*w.y-T.y*w.x;if(Jn(N))return!1;let L=(R.x*w.y-R.y*w.x)/N,U=-(T.x*R.y-T.y*R.x)/N;if(L<0||L>1||U<0||U>1)return!1;let B=y.start.z+T.z*L,V=I.start.z+w.z*U;return Jn(B-V)?(M&&(M.start.copy(y.start).addScaledVector(T,L),M.end.copy(y.start).addScaledVector(T,L)),!0):!1}else return x.isDegenerateIntoPoint?p(_,x,M):b(x,_,M,S);else{if(_.isDegenerateIntoPoint)return x.isDegenerateIntoPoint?x.a.distanceToSquared(_.a)<lm?(M&&(M.start.copy(_.a),M.end.copy(_.a)),!0):!1:x.isDegenerateIntoSegment?p(x,_,M):m(x,_,M);if(x.isDegenerateIntoPoint)return m(_,x,M);if(x.isDegenerateIntoSegment)return b(_,x,M,S)}}return function(x,M=null,S=!1){this.needsUpdate&&this.update(),x.isExtendedTriangle?x.needsUpdate&&x.update():(s.copy(x),s.update(),x=s);let y=v(this,x,M,S);if(y!==void 0)return y;let I=this.plane,T=x.plane,w=T.distanceToPoint(this.a),R=T.distanceToPoint(this.b),N=T.distanceToPoint(this.c);Jn(w)&&(w=0),Jn(R)&&(R=0),Jn(N)&&(N=0);let L=w*R,U=w*N;if(L>0&&U>0)return!1;let B=I.distanceToPoint(x.a),V=I.distanceToPoint(x.b),F=I.distanceToPoint(x.c);Jn(B)&&(B=0),Jn(V)&&(V=0),Jn(F)&&(F=0);let O=B*V,H=B*F;if(O>0&&H>0)return!1;i.copy(I.normal),r.copy(T.normal);let ee=i.cross(r),K=0,ge=Math.abs(ee.x),Pe=Math.abs(ee.y);Pe>ge&&(ge=Pe,K=1),Math.abs(ee.z)>ge&&(K=2);let pe=Qy[K],Z=this.a[pe],se=this.b[pe],ue=this.c[pe],Se=x.a[pe],we=x.b[pe],Ne=x.c[pe];if(g(this,Z,se,ue,L,U,w,R,N,u,a))return f(this,x,M,S);if(g(x,Se,we,Ne,O,H,B,V,F,h,c))return f(this,x,M,S);if(u.y<u.x){let ot=u.y;u.y=u.x,u.x=ot,l.copy(a.start),a.start.copy(a.end),a.end.copy(l)}if(h.y<h.x){let ot=h.y;h.y=h.x,h.x=ot,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<h.x||h.y<u.x?!1:(M&&(h.x>u.x?M.start.copy(c.start):M.start.copy(a.start),h.y<u.y?M.end.copy(c.end):M.end.copy(a.end)),!0)}})();mn.prototype.distanceToPoint=(function(){let s=new D;return function(t){return this.closestPointToPoint(t,s),t.distanceTo(s)}})();mn.prototype.distanceToTriangle=(function(){let s=new D,e=new D,t=["a","b","c"],n=new dn,i=new dn;return function(o,a=null,c=null){let l=a||c?n:null;if(this.intersectsTriangle(o,l))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let u=1/0;for(let h=0;h<3;h++){let f,d=t[h],g=o[d];this.closestPointToPoint(g,s),f=g.distanceToSquared(s),f<u&&(u=f,a&&a.copy(s),c&&c.copy(g));let b=this[d];o.closestPointToPoint(b,s),f=b.distanceToSquared(s),f<u&&(u=f,a&&a.copy(b),c&&c.copy(s))}for(let h=0;h<3;h++){let f=t[h],d=t[(h+1)%3];n.set(this[f],this[d]);for(let g=0;g<3;g++){let b=t[g],m=t[(g+1)%3];i.set(o[b],o[m]),$o(n,i,s,e);let p=s.distanceToSquared(e);p<u&&(u=p,a&&a.copy(s),c&&c.copy(e))}}return Math.sqrt(u)}})();var Yt=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new D,this.max=new D,this.matrix=new Ye,this.invMatrix=new Ye,this.points=new Array(8).fill().map(()=>new D),this.satAxes=new Array(3).fill().map(()=>new D),this.satBounds=new Array(3).fill().map(()=>new Un),this.alignedSatBounds=new Array(3).fill().map(()=>new Un),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};Yt.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,i=this.points;for(let l=0;l<=1;l++)for(let u=0;u<=1;u++)for(let h=0;h<=1;h++){let f=1*l|2*u|4*h,d=i[f];d.x=l?n.x:t.x,d.y=u?n.y:t.y,d.z=h?n.z:t.z,d.applyMatrix4(e)}let r=this.satBounds,o=this.satAxes,a=i[0];for(let l=0;l<3;l++){let u=o[l],h=r[l],f=1<<l,d=i[f];u.subVectors(a,d),h.setFromPoints(u,i)}let c=this.alignedSatBounds;c[0].setFromPointsField(i,"x"),c[1].setFromPointsField(i,"y"),c[2].setFromPointsField(i,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Yt.prototype.intersectsBox=(function(){let s=new Un;return function(t){this.needsUpdate&&this.update();let n=t.min,i=t.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(s.min=n.x,s.max=i.x,a[0].isSeparated(s)||(s.min=n.y,s.max=i.y,a[1].isSeparated(s))||(s.min=n.z,s.max=i.z,a[2].isSeparated(s)))return!1;for(let c=0;c<3;c++){let l=o[c],u=r[c];if(s.setFromBox(l,t),u.isSeparated(s))return!1}return!0}})();Yt.prototype.intersectsTriangle=(function(){let s=new mn,e=new Array(3),t=new Un,n=new Un,i=new D;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(s.copy(o),s.update(),o=s);let a=this.satBounds,c=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let f=0;f<3;f++){let d=a[f],g=c[f];if(t.setFromPoints(g,e),d.isSeparated(t))return!1}let l=o.satBounds,u=o.satAxes,h=this.points;for(let f=0;f<3;f++){let d=l[f],g=u[f];if(t.setFromPoints(g,h),d.isSeparated(t))return!1}for(let f=0;f<3;f++){let d=c[f];for(let g=0;g<4;g++){let b=u[g];if(i.crossVectors(d,b),t.setFromPoints(i,e),n.setFromPoints(i,h),t.isSeparated(n))return!1}}return!0}})();Yt.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();Yt.prototype.distanceToPoint=(function(){let s=new D;return function(t){return this.closestPointToPoint(t,s),t.distanceTo(s)}})();Yt.prototype.distanceToBox=(function(){let s=["x","y","z"],e=new Array(12).fill().map(()=>new dn),t=new Array(12).fill().map(()=>new dn),n=new D,i=new D;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(i),this.closestPointToPoint(i,n),o.closestPointToPoint(n,i),c&&c.copy(n),l&&l.copy(i)),0;let u=a*a,h=o.min,f=o.max,d=this.points,g=1/0;for(let m=0;m<8;m++){let p=d[m];i.copy(p).clamp(h,f);let v=p.distanceToSquared(i);if(v<g&&(g=v,c&&c.copy(p),l&&l.copy(i),v<u))return Math.sqrt(v)}let b=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){let _=(m+1)%3,x=(m+2)%3,M=p<<_|v<<x,S=1<<m|p<<_|v<<x,y=d[M],I=d[S];e[b].set(y,I);let w=s[m],R=s[_],N=s[x],L=t[b],U=L.start,B=L.end;U[w]=h[w],U[R]=p?h[R]:f[R],U[N]=v?h[N]:f[R],B[w]=f[w],B[R]=p?h[R]:f[R],B[N]=v?h[N]:f[R],b++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){i.x=m?f.x:h.x,i.y=p?f.y:h.y,i.z=v?f.z:h.z,this.closestPointToPoint(i,n);let _=i.distanceToSquared(n);if(_<g&&(g=_,c&&c.copy(n),l&&l.copy(i),_<u))return Math.sqrt(_)}for(let m=0;m<12;m++){let p=e[m];for(let v=0;v<12;v++){let _=t[v];$o(p,_,n,i);let x=n.distanceToSquared(i);if(x<g&&(g=x,c&&c.copy(n),l&&l.copy(i),x<u))return Math.sqrt(x)}}return Math.sqrt(g)}})();var hs=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};var Gh=class extends hs{constructor(){super(()=>new mn)}},En=new Gh;var Wh=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},bt=new Wh;var fs,Kr,Yr=[],pl=new hs(()=>new gt);function um(s,e,t,n,i,r){fs=pl.getPrimitive(),Kr=pl.getPrimitive(),Yr.push(fs,Kr),bt.setBuffer(s._roots[e]);let o=Xh(0,s.geometry,t,n,i,r);bt.clearBuffer(),pl.releasePrimitive(fs),pl.releasePrimitive(Kr),Yr.pop(),Yr.pop();let a=Yr.length;return a>0&&(Kr=Yr[a-1],fs=Yr[a-2]),o}function Xh(s,e,t,n,i=null,r=0,o=0){let{float32Array:a,uint16Array:c,uint32Array:l}=bt,u=s*2;if(Gt(u,c)){let f=Zt(s,l),d=$t(u,c);return It(s,a,fs),n(f,d,!1,o,r+s,fs)}else{let w=function(N){let{uint16Array:L,uint32Array:U}=bt,B=N*2;for(;!Gt(B,L);)N=an(N),B=N*2;return Zt(N,U)},R=function(N){let{uint16Array:L,uint32Array:U}=bt,B=N*2;for(;!Gt(B,L);)N=cn(N,U),B=N*2;return Zt(N,U)+$t(B,L)},f=an(s),d=cn(s,l),g=f,b=d,m,p,v,_;if(i&&(v=fs,_=Kr,It(g,a,v),It(b,a,_),m=i(v),p=i(_),p<m)){g=d,b=f;let N=m;m=p,p=N,v=_}v||(v=fs,It(g,a,v));let x=Gt(g*2,c),M=t(v,x,m,o+1,r+g),S;if(M===2){let N=w(g),U=R(g)-N;S=n(N,U,!0,o+1,r+g,v)}else S=M&&Xh(g,e,t,n,i,r,o+1);if(S)return!0;_=Kr,It(b,a,_);let y=Gt(b*2,c),I=t(_,y,p,o+1,r+b),T;if(I===2){let N=w(b),U=R(b)-N;T=n(N,U,!0,o+1,r+b,_)}else T=I&&Xh(b,e,t,n,i,r,o+1);return!!T}}var Qo=new D,jh=new D;function hm(s,e,t={},n=0,i=1/0){let r=n*n,o=i*i,a=1/0,c=null;if(s.shapecast({boundsTraverseOrder:u=>(Qo.copy(e).clamp(u.min,u.max),Qo.distanceToSquared(e)),intersectsBounds:(u,h,f)=>f<a&&f<o,intersectsTriangle:(u,h)=>{u.closestPointToPoint(e,Qo);let f=e.distanceToSquared(Qo);return f<a&&(jh.copy(Qo),a=f,c=h),f<r}}),a===1/0)return null;let l=Math.sqrt(a);return t.point?t.point.copy(jh):t.point=jh.clone(),t.distance=l,t.faceIndex=c,t}var ml=parseInt("180")>=169,tv=parseInt("180")<=161,Ys=new D,Ks=new D,Zs=new D,gl=new Ge,bl=new Ge,xl=new Ge,fm=new D,dm=new D,pm=new D,ea=new D;function nv(s,e,t,n,i,r,o,a){let c;if(r===tn?c=s.intersectTriangle(n,t,e,!0,i):c=s.intersectTriangle(e,t,n,r!==Ot,i),c===null)return null;let l=s.origin.distanceTo(i);return l<o||l>a?null:{distance:l,point:i.clone()}}function iv(s,e,t,n,i,r,o,a,c,l,u){Ys.fromBufferAttribute(e,r),Ks.fromBufferAttribute(e,o),Zs.fromBufferAttribute(e,a);let h=nv(s,Ys,Ks,Zs,ea,c,l,u);if(h){if(n){gl.fromBufferAttribute(n,r),bl.fromBufferAttribute(n,o),xl.fromBufferAttribute(n,a),h.uv=new Ge;let d=xn.getInterpolation(ea,Ys,Ks,Zs,gl,bl,xl,h.uv);ml||(h.uv=d)}if(i){gl.fromBufferAttribute(i,r),bl.fromBufferAttribute(i,o),xl.fromBufferAttribute(i,a),h.uv1=new Ge;let d=xn.getInterpolation(ea,Ys,Ks,Zs,gl,bl,xl,h.uv1);ml||(h.uv1=d),tv&&(h.uv2=h.uv1)}if(t){fm.fromBufferAttribute(t,r),dm.fromBufferAttribute(t,o),pm.fromBufferAttribute(t,a),h.normal=new D;let d=xn.getInterpolation(ea,Ys,Ks,Zs,fm,dm,pm,h.normal);h.normal.dot(s.direction)>0&&h.normal.multiplyScalar(-1),ml||(h.normal=d)}let f={a:r,b:o,c:a,normal:new D,materialIndex:0};if(xn.getNormal(Ys,Ks,Zs,f.normal),h.face=f,h.faceIndex=r,ml){let d=new D;xn.getBarycoord(ea,Ys,Ks,Zs,d),h.barycoord=d}}return h}function Zr(s,e,t,n,i,r,o){let a=n*3,c=a+0,l=a+1,u=a+2,h=s.index;s.index&&(c=h.getX(c),l=h.getX(l),u=h.getX(u));let{position:f,normal:d,uv:g,uv1:b}=s.attributes,m=iv(t,f,d,g,b,c,l,u,e,r,o);return m?(m.faceIndex=n,i&&i.push(m),m):null}function Dt(s,e,t,n){let i=s.a,r=s.b,o=s.c,a=e,c=e+1,l=e+2;t&&(a=t.getX(a),c=t.getX(c),l=t.getX(l)),i.x=n.getX(a),i.y=n.getY(a),i.z=n.getZ(a),r.x=n.getX(c),r.y=n.getY(c),r.z=n.getZ(c),o.x=n.getX(l),o.y=n.getY(l),o.z=n.getZ(l)}function mm(s,e,t,n,i,r,o,a){let{geometry:c,_indirectBuffer:l}=s;for(let u=n,h=n+i;u<h;u++)Zr(c,e,t,u,r,o,a)}function gm(s,e,t,n,i,r,o){let{geometry:a,_indirectBuffer:c}=s,l=1/0,u=null;for(let h=n,f=n+i;h<f;h++){let d;d=Zr(a,e,t,h,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function bm(s,e,t,n,i,r,o){let{geometry:a}=t,{index:c}=a,l=a.attributes.position;for(let u=s,h=e+s;u<h;u++){let f;if(f=u,Dt(o,f*3,c,l),o.needsUpdate=!0,n(o,f,i,r))return!0}return!1}function xm(s,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=s.geometry,n=t.index?t.index.array:null,i=t.attributes.position,r,o,a,c,l=0,u=s._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),h(0,l),l+=r.byteLength;function h(f,d,g=!1){let b=f*2;if(a[b+15]===65535){let p=o[f+6],v=a[b+14],_=1/0,x=1/0,M=1/0,S=-1/0,y=-1/0,I=-1/0;for(let T=3*p,w=3*(p+v);T<w;T++){let R=n[T],N=i.getX(R),L=i.getY(R),U=i.getZ(R);N<_&&(_=N),N>S&&(S=N),L<x&&(x=L),L>y&&(y=L),U<M&&(M=U),U>I&&(I=U)}return c[f+0]!==_||c[f+1]!==x||c[f+2]!==M||c[f+3]!==S||c[f+4]!==y||c[f+5]!==I?(c[f+0]=_,c[f+1]=x,c[f+2]=M,c[f+3]=S,c[f+4]=y,c[f+5]=I,!0):!1}else{let p=f+8,v=o[f+6],_=p+d,x=v+d,M=g,S=!1,y=!1;e?M||(S=e.has(_),y=e.has(x),M=!S&&!y):(S=!0,y=!0);let I=M||S,T=M||y,w=!1;I&&(w=h(p,d,M));let R=!1;T&&(R=h(v,d,M));let N=w||R;if(N)for(let L=0;L<3;L++){let U=p+L,B=v+L,V=c[U],F=c[U+3],O=c[B],H=c[B+3];c[f+L]=V<O?V:O,c[f+L+3]=F>H?F:H}return N}}}function $n(s,e,t,n,i){let r,o,a,c,l,u,h=1/t.direction.x,f=1/t.direction.y,d=1/t.direction.z,g=t.origin.x,b=t.origin.y,m=t.origin.z,p=e[s],v=e[s+3],_=e[s+1],x=e[s+3+1],M=e[s+2],S=e[s+3+2];return h>=0?(r=(p-g)*h,o=(v-g)*h):(r=(v-g)*h,o=(p-g)*h),f>=0?(a=(_-b)*f,c=(x-b)*f):(a=(x-b)*f,c=(_-b)*f),r>c||a>o||((a>r||isNaN(r))&&(r=a),(c<o||isNaN(o))&&(o=c),d>=0?(l=(M-m)*d,u=(S-m)*d):(l=(S-m)*d,u=(M-m)*d),r>u||l>o)?!1:((l>r||r!==r)&&(r=l),(u<o||o!==o)&&(o=u),r<=i&&o>=n)}function _m(s,e,t,n,i,r,o,a){let{geometry:c,_indirectBuffer:l}=s;for(let u=n,h=n+i;u<h;u++){let f=l?l[u]:u;Zr(c,e,t,f,r,o,a)}}function ym(s,e,t,n,i,r,o){let{geometry:a,_indirectBuffer:c}=s,l=1/0,u=null;for(let h=n,f=n+i;h<f;h++){let d;d=Zr(a,e,t,c?c[h]:h,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function vm(s,e,t,n,i,r,o){let{geometry:a}=t,{index:c}=a,l=a.attributes.position;for(let u=s,h=e+s;u<h;u++){let f;if(f=t.resolveTriangleIndex(u),Dt(o,f*3,c,l),o.needsUpdate=!0,n(o,f,i,r))return!0}return!1}function Mm(s,e,t,n,i,r,o){bt.setBuffer(s._roots[e]),Yh(0,s,t,n,i,r,o),bt.clearBuffer()}function Yh(s,e,t,n,i,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=bt,u=s*2;if(Gt(u,c)){let f=Zt(s,l),d=$t(u,c);mm(e,t,n,f,d,i,r,o)}else{let f=an(s);$n(f,a,n,r,o)&&Yh(f,e,t,n,i,r,o);let d=cn(s,l);$n(d,a,n,r,o)&&Yh(d,e,t,n,i,r,o)}}var sv=["x","y","z"];function Sm(s,e,t,n,i,r){bt.setBuffer(s._roots[e]);let o=Kh(0,s,t,n,i,r);return bt.clearBuffer(),o}function Kh(s,e,t,n,i,r){let{float32Array:o,uint16Array:a,uint32Array:c}=bt,l=s*2;if(Gt(l,a)){let h=Zt(s,c),f=$t(l,a);return gm(e,t,n,h,f,i,r)}else{let h=ul(s,c),f=sv[h],g=n.direction[f]>=0,b,m;g?(b=an(s),m=cn(s,c)):(b=cn(s,c),m=an(s));let v=$n(b,o,n,i,r)?Kh(b,e,t,n,i,r):null;if(v){let M=v.point[f];if(g?M<=o[m+h]:M>=o[m+h+3])return v}let x=$n(m,o,n,i,r)?Kh(m,e,t,n,i,r):null;return v&&x?v.distance<=x.distance?v:x:v||x||null}}var _l=new gt,Jr=new mn,$r=new mn,ta=new Ye,wm=new Yt,yl=new Yt;function Tm(s,e,t,n){bt.setBuffer(s._roots[e]);let i=Zh(0,s,t,n);return bt.clearBuffer(),i}function Zh(s,e,t,n,i=null){let{float32Array:r,uint16Array:o,uint32Array:a}=bt,c=s*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),wm.set(t.boundingBox.min,t.boundingBox.max,n),i=wm),Gt(c,o)){let u=e.geometry,h=u.index,f=u.attributes.position,d=t.index,g=t.attributes.position,b=Zt(s,a),m=$t(c,o);if(ta.copy(n).invert(),t.boundsTree)return It(s,r,yl),yl.matrix.copy(ta),yl.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:v=>yl.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let _=b*3,x=(m+b)*3;_<x;_+=3)if(Dt($r,_,h,f),$r.needsUpdate=!0,v.intersectsTriangle($r))return!0;return!1}});{let p=Fn(t);for(let v=b*3,_=(m+b)*3;v<_;v+=3){Dt(Jr,v,h,f),Jr.a.applyMatrix4(ta),Jr.b.applyMatrix4(ta),Jr.c.applyMatrix4(ta),Jr.needsUpdate=!0;for(let x=0,M=p*3;x<M;x+=3)if(Dt($r,x,d,g),$r.needsUpdate=!0,Jr.intersectsTriangle($r))return!0}}}else{let u=s+8,h=a[s+6];return It(u,r,_l),!!(i.intersectsBox(_l)&&Zh(u,e,t,n,i)||(It(h,r,_l),i.intersectsBox(_l)&&Zh(h,e,t,n,i)))}}var vl=new Ye,Jh=new Yt,na=new Yt,rv=new D,ov=new D,av=new D,cv=new D;function Am(s,e,t,n={},i={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),Jh.set(e.boundingBox.min,e.boundingBox.max,t),Jh.needsUpdate=!0;let a=s.geometry,c=a.attributes.position,l=a.index,u=e.attributes.position,h=e.index,f=En.getPrimitive(),d=En.getPrimitive(),g=rv,b=ov,m=null,p=null;i&&(m=av,p=cv);let v=1/0,_=null,x=null;return vl.copy(t).invert(),na.matrix.copy(vl),s.shapecast({boundsTraverseOrder:M=>Jh.distanceToBox(M),intersectsBounds:(M,S,y)=>y<v&&y<o?(S&&(na.min.copy(M.min),na.max.copy(M.max),na.needsUpdate=!0),!0):!1,intersectsRange:(M,S)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:I=>na.distanceToBox(I),intersectsBounds:(I,T,w)=>w<v&&w<o,intersectsRange:(I,T)=>{for(let w=I,R=I+T;w<R;w++){Dt(d,3*w,h,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let N=M,L=M+S;N<L;N++){Dt(f,3*N,l,c),f.needsUpdate=!0;let U=f.distanceToTriangle(d,g,m);if(U<v&&(b.copy(g),p&&p.copy(m),v=U,_=N,x=w),U<r)return!0}}}});{let y=Fn(e);for(let I=0,T=y;I<T;I++){Dt(d,3*I,h,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let w=M,R=M+S;w<R;w++){Dt(f,3*w,l,c),f.needsUpdate=!0;let N=f.distanceToTriangle(d,g,m);if(N<v&&(b.copy(g),p&&p.copy(m),v=N,_=w,x=I),N<r)return!0}}}}}),En.releasePrimitive(f),En.releasePrimitive(d),v===1/0?null:(n.point?n.point.copy(b):n.point=b.clone(),n.distance=v,n.faceIndex=_,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(vl),b.applyMatrix4(vl),i.distance=b.sub(i.point).length(),i.faceIndex=x),n)}function Em(s,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=s.geometry,n=t.index?t.index.array:null,i=t.attributes.position,r,o,a,c,l=0,u=s._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),h(0,l),l+=r.byteLength;function h(f,d,g=!1){let b=f*2;if(a[b+15]===65535){let p=o[f+6],v=a[b+14],_=1/0,x=1/0,M=1/0,S=-1/0,y=-1/0,I=-1/0;for(let T=p,w=p+v;T<w;T++){let R=3*s.resolveTriangleIndex(T);for(let N=0;N<3;N++){let L=R+N;L=n?n[L]:L;let U=i.getX(L),B=i.getY(L),V=i.getZ(L);U<_&&(_=U),U>S&&(S=U),B<x&&(x=B),B>y&&(y=B),V<M&&(M=V),V>I&&(I=V)}}return c[f+0]!==_||c[f+1]!==x||c[f+2]!==M||c[f+3]!==S||c[f+4]!==y||c[f+5]!==I?(c[f+0]=_,c[f+1]=x,c[f+2]=M,c[f+3]=S,c[f+4]=y,c[f+5]=I,!0):!1}else{let p=f+8,v=o[f+6],_=p+d,x=v+d,M=g,S=!1,y=!1;e?M||(S=e.has(_),y=e.has(x),M=!S&&!y):(S=!0,y=!0);let I=M||S,T=M||y,w=!1;I&&(w=h(p,d,M));let R=!1;T&&(R=h(v,d,M));let N=w||R;if(N)for(let L=0;L<3;L++){let U=p+L,B=v+L,V=c[U],F=c[U+3],O=c[B],H=c[B+3];c[f+L]=V<O?V:O,c[f+L+3]=F>H?F:H}return N}}}function Cm(s,e,t,n,i,r,o){bt.setBuffer(s._roots[e]),$h(0,s,t,n,i,r,o),bt.clearBuffer()}function $h(s,e,t,n,i,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=bt,u=s*2;if(Gt(u,c)){let f=Zt(s,l),d=$t(u,c);_m(e,t,n,f,d,i,r,o)}else{let f=an(s);$n(f,a,n,r,o)&&$h(f,e,t,n,i,r,o);let d=cn(s,l);$n(d,a,n,r,o)&&$h(d,e,t,n,i,r,o)}}var lv=["x","y","z"];function Rm(s,e,t,n,i,r){bt.setBuffer(s._roots[e]);let o=Qh(0,s,t,n,i,r);return bt.clearBuffer(),o}function Qh(s,e,t,n,i,r){let{float32Array:o,uint16Array:a,uint32Array:c}=bt,l=s*2;if(Gt(l,a)){let h=Zt(s,c),f=$t(l,a);return ym(e,t,n,h,f,i,r)}else{let h=ul(s,c),f=lv[h],g=n.direction[f]>=0,b,m;g?(b=an(s),m=cn(s,c)):(b=cn(s,c),m=an(s));let v=$n(b,o,n,i,r)?Qh(b,e,t,n,i,r):null;if(v){let M=v.point[f];if(g?M<=o[m+h]:M>=o[m+h+3])return v}let x=$n(m,o,n,i,r)?Qh(m,e,t,n,i,r):null;return v&&x?v.distance<=x.distance?v:x:v||x||null}}var Ml=new gt,Qr=new mn,eo=new mn,ia=new Ye,Pm=new Yt,Sl=new Yt;function Im(s,e,t,n){bt.setBuffer(s._roots[e]);let i=ef(0,s,t,n);return bt.clearBuffer(),i}function ef(s,e,t,n,i=null){let{float32Array:r,uint16Array:o,uint32Array:a}=bt,c=s*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),Pm.set(t.boundingBox.min,t.boundingBox.max,n),i=Pm),Gt(c,o)){let u=e.geometry,h=u.index,f=u.attributes.position,d=t.index,g=t.attributes.position,b=Zt(s,a),m=$t(c,o);if(ia.copy(n).invert(),t.boundsTree)return It(s,r,Sl),Sl.matrix.copy(ia),Sl.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:v=>Sl.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let _=b,x=m+b;_<x;_++)if(Dt(eo,3*e.resolveTriangleIndex(_),h,f),eo.needsUpdate=!0,v.intersectsTriangle(eo))return!0;return!1}});{let p=Fn(t);for(let v=b,_=m+b;v<_;v++){let x=e.resolveTriangleIndex(v);Dt(Qr,3*x,h,f),Qr.a.applyMatrix4(ia),Qr.b.applyMatrix4(ia),Qr.c.applyMatrix4(ia),Qr.needsUpdate=!0;for(let M=0,S=p*3;M<S;M+=3)if(Dt(eo,M,d,g),eo.needsUpdate=!0,Qr.intersectsTriangle(eo))return!0}}}else{let u=s+8,h=a[s+6];return It(u,r,Ml),!!(i.intersectsBox(Ml)&&ef(u,e,t,n,i)||(It(h,r,Ml),i.intersectsBox(Ml)&&ef(h,e,t,n,i)))}}var wl=new Ye,tf=new Yt,sa=new Yt,uv=new D,hv=new D,fv=new D,dv=new D;function Dm(s,e,t,n={},i={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),tf.set(e.boundingBox.min,e.boundingBox.max,t),tf.needsUpdate=!0;let a=s.geometry,c=a.attributes.position,l=a.index,u=e.attributes.position,h=e.index,f=En.getPrimitive(),d=En.getPrimitive(),g=uv,b=hv,m=null,p=null;i&&(m=fv,p=dv);let v=1/0,_=null,x=null;return wl.copy(t).invert(),sa.matrix.copy(wl),s.shapecast({boundsTraverseOrder:M=>tf.distanceToBox(M),intersectsBounds:(M,S,y)=>y<v&&y<o?(S&&(sa.min.copy(M.min),sa.max.copy(M.max),sa.needsUpdate=!0),!0):!1,intersectsRange:(M,S)=>{if(e.boundsTree){let y=e.boundsTree;return y.shapecast({boundsTraverseOrder:I=>sa.distanceToBox(I),intersectsBounds:(I,T,w)=>w<v&&w<o,intersectsRange:(I,T)=>{for(let w=I,R=I+T;w<R;w++){let N=y.resolveTriangleIndex(w);Dt(d,3*N,h,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let L=M,U=M+S;L<U;L++){let B=s.resolveTriangleIndex(L);Dt(f,3*B,l,c),f.needsUpdate=!0;let V=f.distanceToTriangle(d,g,m);if(V<v&&(b.copy(g),p&&p.copy(m),v=V,_=L,x=w),V<r)return!0}}}})}else{let y=Fn(e);for(let I=0,T=y;I<T;I++){Dt(d,3*I,h,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let w=M,R=M+S;w<R;w++){let N=s.resolveTriangleIndex(w);Dt(f,3*N,l,c),f.needsUpdate=!0;let L=f.distanceToTriangle(d,g,m);if(L<v&&(b.copy(g),p&&p.copy(m),v=L,_=w,x=I),L<r)return!0}}}}}),En.releasePrimitive(f),En.releasePrimitive(d),v===1/0?null:(n.point?n.point.copy(b):n.point=b.clone(),n.distance=v,n.faceIndex=_,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(wl),b.applyMatrix4(wl),i.distance=b.sub(i.point).length(),i.faceIndex=x),n)}function Lm(){return typeof SharedArrayBuffer<"u"}var ra=new bt.constructor,Tl=new bt.constructor,ds=new hs(()=>new gt),to=new gt,no=new gt,nf=new gt,sf=new gt,rf=!1;function Nm(s,e,t,n){if(rf)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");rf=!0;let i=s._roots,r=e._roots,o,a=0,c=0,l=new Ye().copy(t).invert();for(let u=0,h=i.length;u<h;u++){ra.setBuffer(i[u]),c=0;let f=ds.getPrimitive();It(0,ra.float32Array,f),f.applyMatrix4(l);for(let d=0,g=r.length;d<g&&(Tl.setBuffer(r[d]),o=fi(0,0,t,l,n,a,c,0,0,f),Tl.clearBuffer(),c+=r[d].length,!o);d++);if(ds.releasePrimitive(f),ra.clearBuffer(),a+=i[u].length,o)break}return rf=!1,o}function fi(s,e,t,n,i,r=0,o=0,a=0,c=0,l=null,u=!1){let h,f;u?(h=Tl,f=ra):(h=ra,f=Tl);let d=h.float32Array,g=h.uint32Array,b=h.uint16Array,m=f.float32Array,p=f.uint32Array,v=f.uint16Array,_=s*2,x=e*2,M=Gt(_,b),S=Gt(x,v),y=!1;if(S&&M)u?y=i(Zt(e,p),$t(e*2,v),Zt(s,g),$t(s*2,b),c,o+e,a,r+s):y=i(Zt(s,g),$t(s*2,b),Zt(e,p),$t(e*2,v),a,r+s,c,o+e);else if(S){let I=ds.getPrimitive();It(e,m,I),I.applyMatrix4(t);let T=an(s),w=cn(s,g);It(T,d,to),It(w,d,no);let R=I.intersectsBox(to),N=I.intersectsBox(no);y=R&&fi(e,T,n,t,i,o,r,c,a+1,I,!u)||N&&fi(e,w,n,t,i,o,r,c,a+1,I,!u),ds.releasePrimitive(I)}else{let I=an(e),T=cn(e,p);It(I,m,nf),It(T,m,sf);let w=l.intersectsBox(nf),R=l.intersectsBox(sf);if(w&&R)y=fi(s,I,t,n,i,r,o,a,c+1,l,u)||fi(s,T,t,n,i,r,o,a,c+1,l,u);else if(w)if(M)y=fi(s,I,t,n,i,r,o,a,c+1,l,u);else{let N=ds.getPrimitive();N.copy(nf).applyMatrix4(t);let L=an(s),U=cn(s,g);It(L,d,to),It(U,d,no);let B=N.intersectsBox(to),V=N.intersectsBox(no);y=B&&fi(I,L,n,t,i,o,r,c,a+1,N,!u)||V&&fi(I,U,n,t,i,o,r,c,a+1,N,!u),ds.releasePrimitive(N)}else if(R)if(M)y=fi(s,T,t,n,i,r,o,a,c+1,l,u);else{let N=ds.getPrimitive();N.copy(sf).applyMatrix4(t);let L=an(s),U=cn(s,g);It(L,d,to),It(U,d,no);let B=N.intersectsBox(to),V=N.intersectsBox(no);y=B&&fi(T,L,n,t,i,o,r,c,a+1,N,!u)||V&&fi(T,U,n,t,i,o,r,c,a+1,N,!u),ds.releasePrimitive(N)}}return y}var Al=new Yt,Fm=new gt,pv={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},oa=class s{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,i=e._roots,r=e._indirectBuffer,o=n.getIndex(),a;return t.cloneBuffers?a={roots:i.map(c=>c.slice()),index:o?o.array.slice():null,indirectBuffer:r?r.slice():null}:a={roots:i,index:o?o.array:null,indirectBuffer:r},a}static deserialize(e,t,n={}){n={setIndex:!0,indirect:!!e.indirectBuffer,...n};let{index:i,roots:r,indirectBuffer:o}=e,a=new s(t,{...n,[al]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let c=t.getIndex();if(c===null){let l=new St(e.index,1,!1);t.setIndex(l)}else c.array!==i&&(c.array.set(i),c.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(t=Object.assign({...pv,[al]:!1},t),t.useSharedArrayBuffer&&!Lm())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=e,this._roots=null,this._indirectBuffer=null,t[al]||(am(this,t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new gt))),this.resolveTriangleIndex=t.indirect?n=>this._indirectBuffer[n]:n=>n}refit(e=null){return(this.indirect?Em:xm)(this,e)}traverse(e,t=0){let n=this._roots[t],i=new Uint32Array(n),r=new Uint16Array(n);o(0);function o(a,c=0){let l=a*2,u=r[l+15]===65535;if(u){let h=i[a+6],f=r[l+14];e(c,u,new Float32Array(n,a*4,6),h,f)}else{let h=a+32/4,f=i[a+6],d=i[a+7];e(c,u,new Float32Array(n,a*4,6),d)||(o(h,c+1),o(f,c+1))}}}raycast(e,t=_n,n=0,i=1/0){let r=this._roots,o=this.geometry,a=[],c=t.isMaterial,l=Array.isArray(t),u=o.groups,h=c?t.side:t,f=this.indirect?Cm:Mm;for(let d=0,g=r.length;d<g;d++){let b=l?t[u[d].materialIndex].side:h,m=a.length;if(f(this,d,b,e,a,n,i),l){let p=u[d].materialIndex;for(let v=m,_=a.length;v<_;v++)a[v].face.materialIndex=p}}return a}raycastFirst(e,t=_n,n=0,i=1/0){let r=this._roots,o=this.geometry,a=t.isMaterial,c=Array.isArray(t),l=null,u=o.groups,h=a?t.side:t,f=this.indirect?Rm:Sm;for(let d=0,g=r.length;d<g;d++){let b=c?t[u[d].materialIndex].side:h,m=f(this,d,b,e,n,i);m!=null&&(l==null||m.distance<l.distance)&&(l=m,c&&(m.face.materialIndex=u[d].materialIndex))}return l}intersectsGeometry(e,t){let n=!1,i=this._roots,r=this.indirect?Im:Tm;for(let o=0,a=i.length;o<a&&(n=r(this,o,e,t),!n);o++);return n}shapecast(e){let t=En.getPrimitive(),n=this.indirect?vm:bm,{boundsTraverseOrder:i,intersectsBounds:r,intersectsRange:o,intersectsTriangle:a}=e;if(o&&a){let h=o;o=(f,d,g,b,m)=>h(f,d,g,b,m)?!0:n(f,d,this,a,g,b,t)}else o||(a?o=(h,f,d,g)=>n(h,f,this,a,d,g,t):o=(h,f,d)=>d);let c=!1,l=0,u=this._roots;for(let h=0,f=u.length;h<f;h++){let d=u[h];if(c=um(this,h,r,o,i,l),c)break;l+=d.byteLength}return En.releasePrimitive(t),c}bvhcast(e,t,n){let{intersectsRanges:i,intersectsTriangles:r}=n,o=En.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?g=>{let b=this.resolveTriangleIndex(g);Dt(o,b*3,a,c)}:g=>{Dt(o,g*3,a,c)},u=En.getPrimitive(),h=e.geometry.index,f=e.geometry.attributes.position,d=e.indirect?g=>{let b=e.resolveTriangleIndex(g);Dt(u,b*3,h,f)}:g=>{Dt(u,g*3,h,f)};if(r){let g=(b,m,p,v,_,x,M,S)=>{for(let y=p,I=p+v;y<I;y++){d(y),u.a.applyMatrix4(t),u.b.applyMatrix4(t),u.c.applyMatrix4(t),u.needsUpdate=!0;for(let T=b,w=b+m;T<w;T++)if(l(T),o.needsUpdate=!0,r(o,u,T,y,_,x,M,S))return!0}return!1};if(i){let b=i;i=function(m,p,v,_,x,M,S,y){return b(m,p,v,_,x,M,S,y)?!0:g(m,p,v,_,x,M,S,y)}}else i=g}return Nm(this,e,t,i)}intersectsBox(e,t){return Al.set(e.min,e.max,t),Al.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Al.intersectsBox(n),intersectsTriangle:n=>Al.intersectsTriangle(n)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},i={},r=0,o=1/0){return(this.indirect?Dm:Am)(this,e,t,n,i,r,o)}closestPointToPoint(e,t={},n=0,i=1/0){return hm(this,e,t,n,i)}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(n=>{It(0,new Float32Array(n),Fm),e.union(Fm)}),e}};var Um=`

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
`;var Om=`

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
`;var GA=`
	${Um}
	${Om}
`;var gv=/LAND|BANKS|STREET|GREEN|地块|地形|草坪|铺|地面|地坪|地板|石板|草带|步行|步道|基板|级|阶|踏步|排台|平台|楼板|前厅夹层|楼梯上端走廊|横通道|过渡级|接驳|舞台结构|跑道基面|场心草皮|广场|桥面|桥头坡|桥头接路|桥头收口|檐下|泳池走道|池岸|观察廊板|池沿|楼面|观景廊|廊桥|池边|公共前室/,bv=/水面|池水|水体/,xv=new D(0,-1,0),El=new jn,aa=new dn,Bm=new gt,eE=new D,ca=.24,_v=1.64;function yv(s,e){let t=new jt;return t.setAttribute("position",s.geometry.attributes.position.clone()),s.geometry.index?t.setIndex(s.geometry.index.clone()):t.setIndex([...Array(t.attributes.position.count).keys()]),t.applyMatrix4(e)}function vv(s){if(!s.length)return null;let e=Vr(s);return s.forEach(t=>t.dispose()),new oa(e)}function of(s,e,t){let n=!1;for(let i=0,r=t.length-1;i<t.length;r=i++){let[o,a]=t[i],[c,l]=t[r];a>e!=l>e&&s<(c-o)*(e-a)/(l-a)+o&&(n=!n)}return n}var Cl=class{constructor(e,t=[]){this.perimeter=t,this.floor=[],this.wall=[],this.water=[],this.map=e,this.blocks=0}add(e,t){if(t==="perimeter")return;let n=[],i=[],r=[],o=[],a=new Ye,c=new Ye,l=new gt;e.traverse(u=>{if(!u.isMesh||u.material?.name==="11 \u6CB3\u5CB8\u8349\u53F6"||t==="avenue"&&!/灰褐树皮|护干布|阳极氧化铝/.test(u.name))return;let h=u.name+" "+(u.parent?.name||""),f=t==="planting";if(f&&!/落叶乔木|常绿乔木|幼树|树撑/.test(h))return;if(u.isInstancedMesh||f){if(!f&&!/席位/.test(h))return;u.geometry.computeBoundingBox();let g=u.isInstancedMesh?u.count:1;for(let b=0;b<g;b++){u.isInstancedMesh?(u.getMatrixAt(b,c),a.multiplyMatrices(u.matrixWorld,c)):a.copy(u.matrixWorld),l.copy(u.geometry.boundingBox).applyMatrix4(a);let m=l.getCenter(new D),p=l.getSize(new D);f&&(p.set(.26,Math.min(p.y,2.3),.26),m.y=l.min.y+p.y/2);let v=new gi(p.x,p.y,p.z).translate(...m.toArray());v.deleteAttribute("normal"),v.deleteAttribute("uv"),i.push(v)}return}let d=yv(u,u.matrixWorld);if(bv.test(h)||/水面|池水/.test(u.material.name)){o.push(d);return}gv.test(h)&&!/围栏|扶手|立杆|绿窗框|灯|下墙|夹层实栏板|石板边柱/.test(h)&&r.push(d.clone()),i.push(d)});for(let[u,h]of[[i,this.wall],[r,this.floor],[o,this.water]]){let f=vv(u);f&&(h.push(f),n.push([h,f]))}return()=>{for(let[u,h]of n)u.splice(u.indexOf(h),1),h.geometry.dispose()}}surface(e,t,n,i=.32){El.origin.set(e,n+i+.015,t),El.direction.copy(xv);let r=-1/0;for(let o of this.floor){let a=o.raycastFirst(El,Ot,0,i+1.2);a&&Math.abs(a.face.normal.y)>.6&&(r=Math.max(r,a.point.y))}if(!Number.isFinite(r)||n-r>.59)return null;for(let o of this.water){let a=o.raycastFirst(El,Ot,0,i+9);if(a&&a.point.y>=r-1.1)return null}return r}permitted(e,t){if(!of(e,t,this.map.boundary)&&!this.map.extra.some(n=>of(e,t,n)))return!1;for(let n of this.map.private)if(n.some(i=>of(e,t,i)))return!1;return!0}clear(e,t,n){for(let{a:i,b:r,edge:o}of this.perimeter){if(n>=(o===0?1.32:1.77))continue;let a=r[0]-i[0],c=r[1]-i[1],l=Math.min(1,Math.max(0,((e-i[0])*a+(-t-i[1])*c)/(a*a+c*c)));if(Math.hypot(e-i[0]-l*a,-t-i[1]-l*c)<ca+.14)return!1}if(this.furniture?.(e,t,n))return!1;aa.start.set(e,n+.32+ca,t),aa.end.set(e,n+1.72-ca,t),Bm.makeEmpty().expandByPoint(aa.start).expandByPoint(aa.end).expandByScalar(ca);for(let i of this.wall)if(i.shapecast({intersectsBounds:o=>o.intersectsBox(Bm),intersectsTriangle:o=>o.a.y<n+.315&&o.b.y<n+.315&&o.c.y<n+.315?!1:o.closestPointToSegment(aa)<ca-.001}))return!1;return!0}place(e){for(let n=0;n<=4;n+=.25)for(let i=0;i<(n?16:1);i++){let r=e.x+Math.cos(i*Math.PI/8)*n,o=e.z+Math.sin(i*Math.PI/8)*n,a=this.surface(r,o,e.y-_v,.48);if(a!==null&&this.permitted(r,o)&&this.clear(r,o,a))return new D(r,a,o)}return null}advance(e,t,n){let i=Math.ceil(Math.hypot(t,n)/.11);for(let r=0;r<i;r++){let o=t/i,a=n/i,c=!1;for(let[l,u]of[[o,a],[o,0],[0,a]]){if(Math.abs(l)+Math.abs(u)<1e-7)continue;let h=e.x+l,f=e.z+u;if(!this.permitted(h,f))continue;let d=this.surface(h,f,e.y);if(!(d===null||!this.clear(h,f,d))){e.set(h,d,f),c=!0;break}}if(!c){this.blocks++;break}}}};var Wt=s=>document.getElementById(s);function km(s,e){let{api:t,sound:n}=s.climate;function i(c,l){for(let u of l)Wt(c).add(new Option(u,u))}i("season",Nh),i("light",Fh.filter(c=>!["\u6674\u5929","\u9634\u5929"].includes(c)));let r=c=>{let l=Math.round(c*60)%1440;return String(Math.floor(l/60)).padStart(2,"0")+"\u2009:\u2009"+String(l%60).padStart(2,"0")},o={\u6821\u540D\u5899\u4FA7\u5149:["\u590F\u5B63",15.7,"\u6674\u5929",.16,"\u6821\u540D\u5899"],\u5143\u57F9\u697C\u524D\u8349\u576A:["\u79CB\u5B63",13.4,"\u9634\u5929",.17,"\u5143\u57F9\u8349\u576A"],\u6E05\u6668\u6821\u56ED:["\u6625\u5B63",6.3,"\u6674\u5929",.18,"\u6821\u95E8"],\u96E8\u4E2D\u7684\u4E2D\u534E\u6821\u56ED:["\u590F\u5B63",14.2,"\u4E2D\u96E8",.29,"\u9910\u5385\u96E8\u7A97"],\u65E5\u843D\u6F2B\u6E38:["\u79CB\u5B63",17.45,"\u6674\u5929",.23,"\u6CB3\u5CB8"],\u84DD\u8C03\u65F6\u523B:["\u79CB\u5B63",18.4,"\u6674\u5929",.14,"\u6841\u67B6"],\u51AC\u65E5\u6821\u56ED:["\u51AC\u5B63",9.45,"\u98D8\u96EA",.27,"\u6559\u5B66\u8857"]};i("experience",Object.keys(o));function a(c){Wt("season").value=c.season,Wt("hour").value=c.hour,Wt("timeRead").textContent=r(c.hour),Wt("wind").value=c.wind,Wt("light").value=c.weather==="\u6674\u5929"?"\u65E5\u5149":c.weather,Wt("ambientOn").checked=c.audio,Wt("ambience").value=c.ambience,Wt("bgm").value=c.bgm}t.subscribe(a),a(t.getState()),Wt("season").onchange=c=>t.update({season:c.target.value}),Wt("light").onchange=c=>t.update({weather:c.target.value==="\u65E5\u5149"?"\u6674\u5929":c.target.value});for(let c of["hour","wind","ambience","bgm"])Wt(c).oninput=l=>{(c==="ambience"||c==="bgm")&&n.unlock(),t.update({[c]:+l.target.value,...c==="ambience"?{audio:!0}:{}})};Wt("ambientOn").onchange=c=>{n.unlock(),t.update({audio:c.target.checked})};for(let c of document.querySelectorAll("[data-hour]"))c.onclick=()=>t.update({hour:+c.dataset.hour});Wt("resetClimate").onclick=()=>{t.reset(),s.quality("mid"),Wt("quality").value="auto",Wt("quality").dispatchEvent(new Event("change")),Wt("experience").selectedIndex=0},Wt("experience").onchange=()=>{let c=o[Wt("experience").value];if(!c)return;let[l,u,h,f,d]=c;n.unlock(),t.update({season:l,hour:u,weather:h,wind:f}),e(d),Wt("experience").selectedIndex=0},Wt("filmEnvironment").onclick=()=>{Wt("prefs").hidden=!Wt("prefs").hidden}}var Rl=class{constructor(e){this.data=e,this.graph=new Map;let t=n=>n.map(i=>i.toFixed(2)).join(",");this.key=t;for(let n of e.walks)for(let i=1;i<n.points.length;i++){let r=n.points[i-1],o=n.points[i],a=Math.hypot(...r.map((c,l)=>c-o[l]));for(let[c,l]of[[r,o],[o,r]]){let u=t(c);this.graph.has(u)||this.graph.set(u,{p:c,edges:new Map}),this.graph.get(u).edges.set(t(l),a)}}}path(e,t){let n=this.data.stops[e],i=this.data.stops[t];if(!n||!i||e===t)return null;let r=this.key(n),o=this.key(i),a=new Set([r]),c=new Map([[r,0]]),l=new Map;for(;a.size;){let u=[...a].reduce((h,f)=>c.get(h)<c.get(f)?h:f);if(a.delete(u),u===o){let h=[];for(let f=u;f;f=l.get(f))h.unshift(this.graph.get(f).p);return this.track(h)}for(let[h,f]of this.graph.get(u).edges){let d=c.get(u)+f;d<(c.get(h)??1/0)&&(c.set(h,d),l.set(h,u),a.add(h))}}return null}track(e){let t=e.map(o=>new D(...o)),n=[0];for(let o=1;o<t.length;o++)n.push(n[o-1]+t[o].distanceTo(t[o-1]));let i=n.at(-1);function r(o){let a=Ct.clamp(o,0,i),c=1;for(;c<n.length-1&&n[c]<a;)c++;return t[c-1].clone().lerp(t[c],(a-n[c-1])/(n[c]-n[c-1]||1))}return{pts:t,size:i,sample:r}}};var Mv="http://www.w3.org/2000/svg",Ai=(s,e,t)=>{let n=document.createElementNS(Mv,s);for(let[i,r]of Object.entries(e))n.setAttribute(i,r);return t.append(n),n};function zm(s,e,t,n){let i=(u,h,f)=>Ai(u,{points:h.map(d=>d.join(",")).join(" "),...f},s);i("polygon",e.water,{fill:"#b2c6bd"}),i("polygon",e.boundary,{fill:"#d9e2cb",stroke:"#aeb9a6","stroke-width":1});for(let u of e.roads)i("polyline",u,{fill:"none",stroke:"#faf7ed","stroke-width":4});for(let u of e.buildings){let h=t.find(g=>g.id===u.id),f=Ai("g",{"data-id":u.id,tabindex:0,role:"button","aria-label":h.name},s);for(let g of u.outlines)Ai("polygon",{points:g.join(" "),fill:"#98a393",stroke:"#72826d","stroke-width":1},f);let d=Ai("text",{x:h.x,y:-h.y+4,"text-anchor":"middle"},f);d.textContent=h.id==="ZHC-P15"?"\u516C\u5BD3":h.name,f.onclick=()=>n(u.id),f.onkeydown=g=>{g.key==="Enter"&&n(u.id)}}let r=t.find(u=>u.id==="RIVER"),o=Ai("g",{tabindex:0,role:"button","aria-label":r.name+"\u8D5B\u8247\u7801\u5934",cursor:"pointer"},s);Ai("circle",{cx:r.x,cy:-r.y,r:6,fill:"#316d72",stroke:"#fff"},o),Ai("text",{x:r.x-8,y:-r.y,"text-anchor":"end"},o).textContent=r.name,o.onclick=()=>n("RIVER"),o.onkeydown=u=>{["Enter"," "].includes(u.key)&&(u.preventDefault(),o.onclick())};let a=i("polyline",[],{fill:"none",stroke:"#ad5734","stroke-width":4,"stroke-linecap":"round","stroke-linejoin":"round","pointer-events":"none"}),c=Ai("g",{"pointer-events":"none"},s);Ai("path",{d:"M0 -14 L8 7 L0 4 L-8 7 Z",fill:"#193c2f",stroke:"#fffaf1","stroke-width":2},c);let l=Ai("text",{x:205,y:-111,"text-anchor":"middle"},s);return l.textContent="\u2191 N",{mark:u=>{for(let h of s.querySelectorAll("[data-id]"))for(let f of h.querySelectorAll("polygon"))f.setAttribute("fill",h.dataset.id===u?"#52765d":"#98a393"),f.setAttribute("stroke-width",h.dataset.id===u?"3":"1")},route:u=>a.setAttribute("points",u?u.pts.map(h=>h.x+","+h.z).join(" "):""),update:(u,h)=>{let f=Math.min(-250,u.x-14),d=Math.min(-146,u.z-14),g=Math.max(230,u.x+14)-f,b=Math.max(219,u.z+14)-d;s.setAttribute("viewBox",[f,d,g,b].join(" ")),c.setAttribute("transform","translate("+u.x+" "+u.z+") rotate("+Math.atan2(h.x,-h.z)*180/Math.PI+")")}}}var re=s=>document.getElementById(s),On=s=>new D(...s),io=Ct.clamp,Xt=s=>{re("feedback").textContent=s},Nt=(s,e,t)=>{let n=document.createElement("button");return n.textContent=e,n.onclick=t,s.append(n),n},Qt=(s,e,t,n)=>{let i=document.createElement(s);return i.textContent=e,n&&(i.className=n),t.append(i),i};async function Sv(){let s=Bp(),e=new Ti().loadAsync(document.querySelector("link[as=fetch]").href),t=gp(s,e),n=new Set(["site","entrance","field","forecourt","perimeter","turf","river-ends","juewen-shell","ZHI-01"].map(E=>E+".glb")),i=new Set;re("loadBar").max=n.size,Go.onProgress=E=>{let j=decodeURIComponent(E.split("/").pop());n.has(j)&&(i.add(j),re("loadBar").value=i.size,re("loadLabel").textContent="\u57FA\u7840\u6A21\u578B\u3000"+i.size+" / "+n.size)};let[r,o,a,c,l,u,h,f,d,g,b,m,p,v]=await Promise.all(["\u6821\u56ED\u8DEF\u7F51.json","buildings.json","\u8FD0\u955C.json","\u516C\u5171\u7A7A\u95F4\u673A\u4F4D.json","interior.json","\u5267\u573A\u516C\u5171\u52A8\u7EBF.json","\u7A97\u540E\u673A\u4F4D.json","story.json","invitation.json","visit-registration.json","guide-profile.json","voice.json","knowledge.json","building-voice.json"].map(Yo)),_=E=>E.replaceAll("{name}",b.name).replaceAll("{code}",b.code);for(let E of f.chapters)E.lines=E.lines.map(_);d.signature=_(d.signature);for(let E of o)E.routeStop&&(r.stops[E.name]=E.routeStop);let x=new Cl(r,await Yo("perimeter.json")),M=new Rl(r),S=await kp(s,e,(E,j)=>x.add(E,j),new Set(o.map(E=>E.id)));x.furniture=S.rooms7.blocked;let{camera:y,scene:I,rig:T,districts:w}=S,R=s.domElement,N=xp(S),L=bp(S),U=E=>{N(E),L(E)},B=new zr(y,R);B.enableDamping=!0,B.dampingFactor=.12,B.minDistance=.65,B.maxDistance=720,B.maxPolarAngle=Math.PI*.79,B.panSpeed=.8,B.zoomSpeed=.8;let V=zm(re("map"),r,o,E=>Re(E)),F={mode:"orbit",selected:null,feet:null,flight:null,track:null,d:0,paused:!1,revision:0,section:"\u5B8C\u6574\u5916\u89C2",heading:0,pitch:0,room:null,chapter:0,filmTime:0},O=null,H=null,ee=new Set,K={...c,...l},ge=tl,Pe=T.facades["ZHC-003"],Be=new D,pe=new Hi,Z=!1,se=0,ue=null,Se=null,we=null,Ne=null,ot=0,k=0,tt=["arrival","ZHC-001","ZHC-002","ZHC-003","ZHC-009","ZHC-008","residences"],Ve=tt.map(E=>He(E)?.name||{arrival:"\u6821\u95E8",residences:"\u5BBF\u820D\u533A"}[E]),be=["\u6821\u56ED\u4F4E\u7A7A","\u6559\u5B66\u8857","\u5143\u57F9\u697C\u957F\u7FFC","\u8D77\u5B5F\u697C\u7EFF\u8272\u6841\u67B6","\u6731\u96C0\u6CB3\u4E0E\u6865","\u5267\u573A\u524D\u573A","\u89C2\u4F17\u5385","\u6CB3\u5CB8\u56DE\u671B"],Te=[["ZHC-003","\u7EFF\u8272\u6841\u67B6\u7AEF\u811A","\u4E09\u89D2\u5F62\u8179\u6746\u628A\u4E0A\u3001\u4E0B\u5F26\u8FDE\u63A5\u6210\u8DE8\u8D8A\u6311\u7A7A\u7684\u7EFF\u8272\u6784\u67B6\u3002\u5728\u7AEF\u811A\u673A\u4F4D\uFF0C\u53EF\u4EE5\u5BF9\u8BFB\u94A2\u6746\u4E0E\u73BB\u7483\u5206\u683C\u7684\u5C3A\u5EA6\u3002","\u7EFF\u8272\u6841\u67B6\u7AEF\u811A"],["ZHC-001","\u7FFC\u95F4\u5165\u53E3","\u4ECE\u8349\u576A\u65B9\u5411\u770B\uFF0C\u5B9E\u5899\u3001\u67F1\u5217\u548C\u540E\u9000\u7684\u5165\u53E3\u5F62\u6210\u4E86\u4E09\u5C42\u6DF1\u5EA6\u3002\u6CBF\u95E8\u524D\u94FA\u5730\u6A2A\u79FB\uFF0C\u80FD\u8BFB\u51FA\u4E24\u7FFC\u7684\u5173\u7CFB\u3002","\u5143\u57F9\u697C\u7FFC\u95F4\u5165\u53E3"],["ZHC-002","\u8FDE\u6865\u4E0B\u7684\u6D3B\u52A8\u5385","\u5916\u68AF\u4E0E\u8FDE\u6865\u628A\u89C6\u7EBF\u5F15\u5411\u4E0A\u5C42\u3002\u8FDB\u5165\u9996\u5C42\uFF0C\u4ECE\u65B9\u51F3\u65C1\u53EF\u4EE5\u770B\u89C1\u5BF9\u4FA7\u5EAD\u9662\u3002","\u601D\u5371\u697C\u6D3B\u52A8\u5385"],["ZHC-004","\u8DD1\u9053\u65C1\u7684\u957F\u6A90","\u503E\u659C\u7684\u652F\u67F1\u4E0E\u6C34\u5E73\u6A90\u7EBF\u5728\u5F2F\u9053\u65C1\u76F8\u9047\u3002\u4FDD\u6301\u8FD9\u5904\u659C\u5411\u89C6\u89D2\uFF0C\u53EF\u4EE5\u770B\u6E05\u91CD\u590D\u652F\u70B9\u548C\u8DE8\u8DDD\u3002",null],["ZHC-008","\u4ECE\u5EA7\u533A\u770B\u53F0\u53E3","\u5256\u9762\u56FE\u4E2D\u7684\u9636\u68AF\u6392\u53F0\u5EFA\u7ACB\u4E86\u4E0D\u540C\u9AD8\u5EA6\u7684\u89C2\u770B\u4F4D\u7F6E\u3002\u4ECE\u540E\u6392\u5411\u53F0\u53E3\u770B\uFF0C\u5F27\u5F62\u9876\u9762\u6536\u675F\u4E86\u89C6\u7EBF\u3002","\u89C2\u4F17\u5385"]];function He(E){return o.find(j=>j.id===E)}function Me(E,j,ie=43){y.position.copy(E),B.target.copy(j),y.lookAt(j),Math.abs(y.fov-ie)>.001&&(y.fov=ie,y.updateProjectionMatrix())}function Ue(){let E=we;s.render(I,y);let j=document.createElement("canvas");j.width=R.width,j.height=R.height;let ie=j.getContext("2d");ie.drawImage(R,0,0),E&&(ie.globalAlpha=Number(getComputedStyle(E).opacity),ie.drawImage(E,0,0,j.width,j.height),E.remove()),Object.assign(j.style,{position:"fixed",inset:"0",width:"100%",height:"100%",pointerEvents:"none",transition:"opacity .38s ease"}),document.querySelector("main").append(j),we=j,j.getBoundingClientRect(),j.style.opacity=0,setTimeout(()=>{j.remove(),we===j&&(we=null)},450)}function fe(E,{interior:j=!1,done:ie=null,instant:xe=!1}={}){let[Ce,$e]=E.map(On);if(xe||j||document.body.dataset.journey==="story"){xe||Ue(),Me(Ce,$e),F.flight=null,ie?.();return}let Qe=y.position.clone(),nt=Qe.distanceTo(Ce),st=y.getWorldDirection(new D),Le=Qe.clone().addScaledVector(st,io(B.target.distanceTo(Qe),3,180)),lt=nt>38?Math.min(84,nt*.45):0,Xe=new vn(Qe.clone(),.28),Tt=Math.max(2,Math.ceil((nt+2*lt)/.28));for(let Bn=0;Bn<=Tt;Bn++){let ln=Bn/Tt;if(Xe.center.lerpVectors(Qe,Ce,ln),Xe.center.y+=4*ln*(1-ln)*lt,x.wall.some(gs=>gs.intersectsSphere(Xe))||x.furniture?.(Xe.center.x,Xe.center.z,Xe.center.y-1.64)){Ue(),Me(Ce,$e),F.flight=null,ie?.();return}}F.flight={old:Qe,fromAt:Le,p:Ce,q:$e,elapsed:0,duration:io(.55+nt*.004,.65,2.1),lift:lt,done:ie}}function ve(E,j){delete re("card").dataset.catalogue,re("card").hidden=!1,document.body.classList.add("panel"),re("kicker").textContent=E,re("name").textContent=j,re("copy").replaceChildren(),re("actions").replaceChildren(),re("intro").hidden=!0}function C(){re("card").hidden=!0,document.body.classList.remove("panel")}function A(E){re("directory").hidden=!E,re("catalog").setAttribute("aria-expanded",String(E)),document.body.classList.toggle("directory-open",E)}function W(){for(let E of document.querySelectorAll("[data-mode]"))E.setAttribute("aria-pressed",String(E.dataset.mode===F.mode));document.body.classList.toggle("cinema",F.mode==="film"),re("pad").hidden=F.mode!=="walk"||!matchMedia("(pointer:coarse)").matches}function $(E){(F.sensor||H?.voice.currentId?.startsWith("place-"))&&H?.voice.stop(),F.sensor=!1,F.eye=1.64,delete document.body.dataset.sensor,re("aiWalk").setAttribute("aria-pressed","false"),re("identified").hidden=!0,O?.leave(),++F.revision,ee.clear(),ue=null,F.flight=null,F.feet=null,F.paused=!1,F.track=null,F.d=0,F.room=null,F.freshTarget=null,B.enableDamping=!1,B.enabled&&B.update(),B.enableDamping=!0,B.enabled=E==="orbit"||E==="art"||E==="section"||E==="route",E!=="section"&&me(),F.mode=E,W(),re("transport").hidden=!0,V.route(null),oe(null),A(!1),re("prefs").hidden=!0,re("instructions").hidden=!0,re("intro").hidden=!0}function me(){for(let{material:E}of S.sections)E.clippingPlanes[0]=S.restPlane;Ne&&(s.shadowMap.needsUpdate=!0),Ne=null,F.section="\u5B8C\u6574\u5916\u89C2"}function G(){re("atlas").classList.remove("expanded"),V.mark(null),$("orbit"),C(),F.selected=null,fe(ge),Xt("\u6821\u56ED\u5168\u666F \xB7 \u62D6\u52A8\u73AF\u7ED5 / \u6EDA\u8F6E\u7F29\u653E")}function Ie(E){return T.facades[E.id]||[[E.x+47,27,-E.y+40],[E.x,5,-E.y]]}function J(E){ve(E.use,E.name),Qt("h3",E.feature,re("copy")),Qt("p",E.description,re("copy")),Qt("p","\u53C2\u89C2\u8303\u56F4\u3000"+E.access,re("copy")),E.credit&&Qt("p",E.credit,re("copy"));let j=Qt("p","\u4F9D\u636E\u3000"+E.evidence,re("copy"),"source");if(E.source){let ie=Qt("a"," \xB7 \u8BBE\u8BA1\u65B9\u9879\u76EE\u9875",j);ie.href=E.source,ie.target="_blank",ie.rel="noopener"}E.narration&&Nt(re("actions"),"\u542C\u5C0F\u77E5\u4ECB\u7ECD",()=>{H.voice.start(E.narration),Xt(E.narration.lines.join(" "))}),Nt(re("actions"),"\u5730\u9762\u53C2\u89C2",()=>he()),Nt(re("actions"),"\u5B9A\u4F4D\u5EFA\u7B51",()=>Re(E.id));for(let ie of E.rooms)Nt(re("actions"),ie,()=>Ke(ie));["ZHC-001","ZHC-002","ZHC-003","ZHC-005","ZHC-004"].includes(E.id)&&Nt(re("actions"),"\u7A97\u540E\u7A7A\u95F4\u89C2\u5BDF",async()=>{$("art");let ie=F.revision;E.id!=="ZHC-004"&&await S.rooms7.ensure(E.id),ie===F.revision&&(ve(E.name,"\u7A97\u540E\u7A7A\u95F4"),Qt("p",E.id==="ZHC-003"?"\u6D45\u8272\u684C\u9762\u3001\u7EFF\u8272\u684C\u811A\u548C\u9EC4\u6905\u4F9D\u636E\u6821\u65B9\u9910\u5385\u7167\u7247\u3002\u684C\u5217\u4F4D\u7F6E\u4E0E\u53D6\u666F\u70B9\u4E3A\u5C55\u793A\u63A8\u65AD\u3002":"\u6B64\u673A\u4F4D\u7528\u4E8E\u89C2\u5BDF\u5185\u90E8\u8FDB\u6DF1\u3002\u623F\u95F4\u5206\u9694\u4E0E\u5BB6\u5177\u4F4D\u7F6E\u6309\u529F\u80FD\u63A8\u65AD\u3002",re("copy")),Nt(re("actions"),"\u8FD4\u56DE\u7ACB\u9762",()=>Re(E.id)),fe(h[E.id],{interior:!0}),Xt(E.name+" \xB7 \u7A97\u540E\u7A7A\u95F4\u89C2\u5BDF"))}),E.id==="ZHC-004"&&Nt(re("actions"),"\u4E09\u5C42\u5EFA\u7B51\u5256\u9762",()=>O.open("\u7EB5\u5256\u9762")),E.id==="ZHC-008"&&(Nt(re("actions"),"\u4EA4\u4E92\u5256\u9762",()=>Ee("\u7EB5\u5411\u5256\u9762")),Nt(re("actions"),"\u4ECE\u5E7F\u573A\u6B65\u5165\u89C2\u4F17\u5385",le))}function Re(E){if(He(E)&&E!=="ZHC-P15"&&Q.mark(E),re("atlas").classList.remove("expanded"),V.mark(E),E==="RIVER")return O.open("\u8D5B\u8247\u7801\u5934");let j=He(E);j&&($("orbit"),F.selected=j,J(j),fe(Ie(j)),Xt(j.name))}function ye(E=""){let j=re("list");j.replaceChildren();for(let ie of o.filter(xe=>[xe.name,xe.id,...xe.aliases].some(Ce=>Ce.toLowerCase().includes(E.trim().toLowerCase())))){let xe=Nt(j,ie.name,()=>Re(ie.id));Qt("small",ie.id==="ZHC-P15"?"\u5F85\u6838":ie.use,xe)}j.children.length||Qt("p","\u6CA1\u6709\u5339\u914D\u7684\u697C\u5B87",j)}ye(),re("search").oninput=E=>ye(E.target.value),re("search").onkeydown=E=>{E.key==="Enter"&&re("list").querySelector("button")?.click()},re("catalog").onclick=()=>{let E=re("directory").hidden;A(E),E&&re("search").focus()};function de(){let E=F.selected;if(E&&r.stops[E.name])return[r.stops[E.name],[E.x,2.1,-E.y]];if(E){let j=Ie(E);return[[j[0][0],1.79,j[0][2]],j[1]]}return[r.stops.\u6821\u95E8,r.stops.\u5C71\u5CF0\u5267\u573A]}async function he(E=null,j="\u6821\u56ED\u6B65\u884C",ie=!1){let xe=E||(F.room?K[F.room]:de());$("walk"),C();let Ce=F.revision;if(Math.hypot(xe[0][0]-4,xe[0][2]-150)<79&&await S.loadTheatre(),Ce!==F.revision)return;try{await S.ensureWalk(On(xe[0]))}catch{Xt("\u6B65\u884C\u533A\u57DF\u5C1A\u672A\u8F7D\u5165\uFF0C\u8BF7\u518D\u6B21\u8FDB\u5165");return}if(Ce!==F.revision)return;let $e=x.place(On(xe[0]));if(!$e){$("orbit"),Xt("\u6B64\u673A\u4F4D\u6CA1\u6709\u53EF\u7AD9\u7ACB\u7684\u652F\u627F\u9762"),F.selected&&J(F.selected);return}F.feet=$e,F.sensor=ie,F.eye=ie?b.height:1.64,document.body.dataset.sensor=String(ie),re("aiWalk").setAttribute("aria-pressed",String(ie)),re("height").textContent="\u4EBA\u773C\u9AD8\u5EA6";let Qe=$e.clone();Qe.y+=F.eye;let nt=On(xe[1]).sub(On(xe[0])).normalize();F.heading=Math.atan2(nt.x,-nt.z),F.pitch=Math.asin(io(nt.y,-.9,.9)),Ue(),Me(Qe,Qe.clone().add(nt),54),Xt(j+" \xB7 WASD \u79FB\u52A8 / \u62D6\u52A8\u8F6C\u5934 / Esc \u9000\u51FA")}async function Ke(E){if(O.levels.includes(E)||["\u8D5B\u8247\u7801\u5934","\u6C34\u4E0A\u5DE1\u6E38"].includes(E))return O.open(E);$("orbit");let j=F.revision;if(l[E]&&await S.loadTheatre(),j!==F.revision)return;F.room=E;let ie=o.find(xe=>xe.rooms.includes(E));F.selected=ie,ve(ie.name,E),Qt("p",ie.access,re("copy")),Qt("p",ie.evidence,re("copy"),"source"),Nt(re("actions"),"\u5728\u6B64\u6B65\u884C",()=>he(K[E],E)),Nt(re("actions"),"\u8FD4\u56DE\u5916\u89C2",()=>Re(ie.id)),ie.id==="ZHC-008"&&Nt(re("actions"),"\u67E5\u770B\u5256\u9762",()=>Ee("\u7EB5\u5411\u5256\u9762")),fe(K[E],{interior:!0}),Xt(ie.name+" \xB7 "+E)}async function q(E){$("art");let j=Te[(E+Te.length)%Te.length],ie=He(j[0]);F.artIndex=Te.indexOf(j),F.selected=ie;let xe=F.revision;l[j[3]]&&await S.loadTheatre(),xe===F.revision&&(ve("\u5EFA\u7B51\u827A\u672F\u3000/\u3000"+ie.name,j[1]),Qt("p",j[2],re("copy")),Qt("p","\u7A7A\u95F4\u89C2\u5BDF\u4E0E\u89E3\u8BFB \xB7 "+ie.evidence,re("copy"),"source"),Nt(re("actions"),"\u4E0B\u4E00\u7AE0\u8282",()=>q(F.artIndex+1)),Nt(re("actions"),"\u4E0A\u4E00\u7AE0\u8282",()=>q(F.artIndex-1)),Nt(re("actions"),"\u697C\u5B87\u6863\u6848",()=>Re(ie.id)),fe(K[j[3]]||Ie(ie),{interior:["\u89C2\u4F17\u5385","\u601D\u5371\u697C\u6D3B\u52A8\u5385"].includes(j[3])}),Xt("\u5EFA\u7B51\u827A\u672F \xB7 "+(F.artIndex+1)+" / "+Te.length))}let te={\u5B8C\u6574\u5916\u89C2:[[66,17,214],[4,6,153]],\u79FB\u9664\u5C4B\u9876:[[45,77,209],[2,4,155]],\u9996\u5C42\u5E73\u5207:[[44,68,208],[2,3,156]],\u5939\u5C42\u5E73\u5207:[[44,68,208],[2,3,156]],\u7EB5\u5411\u5256\u9762:[[66,34,109],[0,4,155]]};async function Ee(E){let j=F.mode==="section",ie=j?F.section:null;j||$("section");let xe=++F.revision;if(await S.loadTheatre(),xe!==F.revision)return;F.selected=He("ZHC-008"),F.section=E;let Ce=E==="\u7EB5\u5411\u5256\u9762",$e=Ce?new D(-.669,0,.743):new D(0,-1,0),Qe=Ce?-$e.dot(new D(2,0,155)):E==="\u9996\u5C42\u5E73\u5207"?3.4:E==="\u5939\u5C42\u5E73\u5207"?6.2:E==="\u79FB\u9664\u5C4B\u9876"?-2:70,nt=Ne&&!Ce&&Ne.normal.dot($e)>.99?Ne.plane.constant:Ce?Qe+75:70;ie&&ie!==E&&Ue(),me(),F.section=E;let st=new Ut($e,nt);if(E!=="\u5B8C\u6574\u5916\u89C2"){for(let Le of S.sections)(E!=="\u79FB\u9664\u5C4B\u9876"||Le.part==="roof")&&(Le.material.clippingPlanes[0]=st);Ne={plane:st,normal:$e,start:nt,end:Qe,elapsed:0}}s.shadowMap.needsUpdate=!0,ve("\u5C71\u5CF0\u5267\u573A\u3000/\u3000\u7A7A\u95F4\u5256\u8BFB",E),Qt("p","\u4ECE\u5C4B\u76D6\u3001\u5939\u5C42\u5230\u5EA7\u533A\uFF0C\u6CBF\u771F\u5B9E\u6A21\u578B\u9010\u5C42\u89C2\u5BDF\u3002\u56FE\u7EB8\u590D\u539F\u8303\u56F4\u5305\u62EC\u524D\u5385\u3001\u89C2\u4F17\u5385\u4E0E\u821E\u53F0\u3002",re("copy"));for(let Le of Object.keys(te))Nt(re("actions"),Le,()=>Ee(Le)).classList.toggle("active",Le===E);for(let Le of Object.keys(l))Nt(re("actions"),Le,()=>Ke(Le));fe(te[E]),Xt("\u5C71\u5CF0\u5267\u573A \xB7 "+E)}let z;function oe(E){if(z&&(I.remove(z),z.geometry.dispose(),z.material.dispose(),z=null),!E)return;let j=[],ie=[];for(let Ce=0;Ce<E.pts.length;Ce++){let $e=E.pts[Ce],Qe=E.pts[Math.max(0,Ce-1)],nt=E.pts[Math.min(E.pts.length-1,Ce+1)],st=new D(nt.z-Qe.z,0,Qe.x-nt.x).normalize().multiplyScalar(.31);if(j.push($e.x+st.x,$e.y-1.5,$e.z+st.z,$e.x-st.x,$e.y-1.5,$e.z-st.z),Ce){let Le=Ce*2;ie.push(Le-2,Le-1,Le,Le,Le-1,Le+1)}}let xe=new jt;xe.setAttribute("position",new Tn(j,3)),xe.setIndex(ie),z=new Lt(xe,new fn({color:11426109,side:Ot})),I.add(z)}function ae(E,j=!0){re("transport").hidden=!1,re("chapter").textContent=E,re("pause").textContent=F.paused?"\u7EE7\u7EED":"\u6682\u505C",re("pause").hidden=!1,re("next").hidden=!j}function De(){$("route"),ve("\u6821\u56ED\u6B65\u884C","\u8DEF\u7EBF\u5BFC\u822A");function E(Qe,nt,st){let Le=Qt("label",Qe,re("copy")),lt=document.createElement("select");lt.id=nt,Le.append(lt);for(let Xe of Object.keys(r.stops))lt.append(new Option(Xe,Xe));return lt.value=st,lt.onchange=Ce,lt}let j=E("\u51FA\u53D1\u5730\u70B9","from","\u6821\u95E8"),ie=E("\u76EE\u7684\u5730","to","\u5143\u57F9\u697C"),xe=Qt("p","",re("copy"));function Ce(){let Qe=M.path(j.value,ie.value);if(F.preview=Qe,V.route(Qe),oe(Qe),xe.textContent=Qe?"\u53C2\u8003\u8DDD\u79BB "+Math.round(Qe.size)+" \u7C73 \xB7 \u4F9D\u636E\u6A21\u578B\u9053\u8DEF\u4E0E\u516C\u5171\u94FA\u5730\u3002":"\u8BF7\u9009\u62E9\u4E24\u4E2A\u53EF\u8FDE\u901A\u7684\u4E0D\u540C\u5730\u70B9\u3002",$e.disabled=!Qe,Qe){let nt=new gt().setFromPoints(Qe.pts),st=nt.getCenter(new D),Le=Math.max(34,nt.getSize(new D).length()*.89);fe([st.clone().add(new D(Le*.55,Le,Le*.8)).toArray(),st.toArray()])}}let $e=Nt(re("actions"),"\u8DDF\u968F\u8DEF\u7EBF",()=>_e(F.preview,j.value+" \u2192 "+ie.value));Nt(re("actions"),"\u5E73\u9762\u8DEF\u7EBF\u56FE",()=>{re("atlas").hidden=!1,re("map").style.display="block",re("atlas").classList.toggle("expanded")}),Nt(re("actions"),"\u7ED3\u675F",G),Ce(),Xt("\u9009\u62E9\u51FA\u53D1\u5730\u70B9\u548C\u76EE\u7684\u5730")}function _e(E,j){E&&(re("atlas").classList.remove("expanded"),F.flight=null,F.track=E,F.d=0,F.paused=!1,B.enabled=!1,V.route(E),oe(null),C(),Ue(),ke(),ae(j,!1),Xt("\u6CBF\u6821\u56ED\u516C\u5171\u9053\u8DEF\u524D\u8FDB"))}async function le(){$("route");let E=F.revision;await S.loadTheatre(),E===F.revision&&_e(M.track(u),"\u524D\u573A \u2192 \u524D\u5385\u697C\u68AF \u2192 \u89C2\u4F17\u5385")}function ke(){let E=F.track,j=E.sample(F.d),ie=E.sample(F.d-1.35),xe=E.sample(F.d+2.7),Ce=xe.sub(ie).normalize();Me(j,j.clone().addScaledVector(Ce,5),52)}function et(E){$("fresh"),F.chapter=E;let j=Ve[E],ie=He(tt[E])||(tt[E]==="residences"?He("ZHC-007"):null);if(F.selected=ie,ve("\u65B0\u751F\u5BFC\u89C8\u3000"+(E+1)+" / "+Ve.length,j),Qt("p",ie?ie.description:"\u4ECE\u4E3B\u8981\u5165\u53E3\u51FA\u53D1\uFF0C\u6CBF\u516C\u5171\u9053\u8DEF\u8BA4\u8BC6\u6559\u5B66\u3001\u751F\u6D3B\u4E0E\u4F53\u80B2\u7A7A\u95F4\u3002",re("copy")),E===0){let xe=Qt("p","\u5B66\u6821\u5C06\u5F00\u653E\u8857\u9053\u4E0E\u9662\u843D\u4F5C\u4E3A\u4E24\u4E2A\u5C42\u6B21\u7684\u6821\u56ED\u516C\u5171\u7A7A\u95F4\u3002",re("copy"),"source"),Ce=Qt("a"," \u6821\u56ED\u751F\u6D3B",xe);Ce.href="https://www.shzhc.edu.cn/life",Ce.target="_blank",Ce.rel="noopener"}Nt(re("actions"),E===Ve.length-1?"\u7ED3\u675F\u5BFC\u89C8":"\u524D\u5F80"+Ve[E+1],()=>{if(E===Ve.length-1){G();return}let xe=M.path(j,Ve[E+1]);if(!xe){Xt("\u4E24\u7AD9\u4E4B\u95F4\u6682\u672A\u8FDE\u901A");return}F.freshTarget=E+1,_e(xe,j+" \u2192 "+Ve[E+1]),re("next").hidden=!1,re("next").textContent="\u5230\u7AD9\u67E5\u770B"}),Nt(re("actions"),"\u5728\u6B64\u6B65\u884C",()=>he([r.stops[j],ie?[ie.x,2.1,-ie.y]:r.stops.\u5C71\u5CF0\u5267\u573A],j)),Nt(re("actions"),"\u7ED3\u675F\u5BFC\u89C8",G),fe(ie?Ie(ie):K.\u6821\u95E8),Xt("\u5DF2\u5230\u53C2\u89C2\u70B9 \xB7 "+j)}async function xt(E=0){F.mode!=="film"&&$("film"),F.filmTime=-1;let j=++F.revision;await S.loadTheatre(),j===F.revision&&(C(),F.chapter=E,F.filmTime=0,F.paused=!1,Ue(),dt(),re("next").textContent="\u4E0B\u4E00\u7AE0",ae(be[E]))}function dt(){let E=F.chapter*108,j=io(F.filmTime*24,0,107),ie=Math.floor(j),xe=Math.min(ie+1,107),Ce=a[E+ie],$e=a[E+xe];Me(On(Ce[0]).lerp(On($e[0]),j-ie),On(Ce[1]).lerp(On($e[1]),j-ie),Ce[2])}function ce(){let E=y.position.clone(),j=E.clone().addScaledVector(y.getWorldDirection(Be),10);$("orbit"),C(),Me(E,j),Xt("\u81EA\u7531\u63A2\u7D22"),F.selected&&J(F.selected)}re("pause").onclick=()=>{F.paused=!F.paused,re("pause").textContent=F.paused?"\u7EE7\u7EED":"\u6682\u505C"},re("next").onclick=()=>{F.mode==="film"?F.chapter===7?G():xt(F.chapter+1):F.freshTarget!=null&&et(F.freshTarget)},re("exitMode").onclick=ce;let Ze={orbit:G,walk:()=>he(),art:()=>q(0),route:De,fresh:()=>et(0),film:()=>xt(0)};for(let E of document.querySelectorAll("[data-mode]"))E.onclick=Ze[E.dataset.mode];re("closeCard").onclick=()=>{if(F.mode==="feature"){G();return}["fresh","section","art","route"].includes(F.mode)&&ce(),C()},re("featured").onclick=()=>q(0),re("mapHome").onclick=G,re("mapExpand").onclick=()=>{re("map").style.display="block",re("atlas").classList.toggle("expanded")},re("mapFold").onclick=()=>{let E=re("map").style.display==="none";re("map").style.display=E?"block":"none",re("mapFold").textContent=E?"\u2212":"+"},re("mapToggle").onclick=()=>{re("atlas").hidden=!re("atlas").hidden},re("quality").onchange=E=>{it=E.target.value==="auto",it||S.quality(E.target.value),Ft()},re("light").onchange=E=>S.environment(E.target.value),re("settings").onclick=()=>{re("prefs").hidden=!re("prefs").hidden,re("instructions").hidden=!0},re("help").onclick=()=>{re("instructions").hidden=!re("instructions").hidden,re("prefs").hidden=!0};function qe(){let E=document.body.classList.toggle("clean");re("restore").hidden=!E}re("clean").onclick=re("restore").onclick=qe,re("full").onclick=async()=>{if(document.fullscreenElement){await document.exitFullscreen();return}if(document.body.classList.contains("clean")){qe();return}try{await document.documentElement.requestFullscreen()}catch{qe(),Xt("\u5F53\u524D\u7A97\u53E3\u51C0\u89C8")}},document.addEventListener("fullscreenchange",()=>{re("full").textContent=document.fullscreenElement?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F"}),R.addEventListener("pointerdown",()=>{document.body.dataset.journey==="story"&&!H.model.observing&&H.observe()},{capture:!0}),R.addEventListener("pointerdown",E=>{Se=[E.clientX,E.clientY],F.flight&&(F.flight=null),(F.mode==="walk"||F.mode==="feature")&&(ue=Se,R.setPointerCapture(E.pointerId))}),R.addEventListener("pointermove",E=>{F.mode==="feature"&&ue&&(O.pan(E.clientX-ue[0],E.clientY-ue[1]),ue=[E.clientX,E.clientY]),F.mode==="walk"&&ue&&(F.heading+=(E.clientX-ue[0])*.003,F.pitch=io(F.pitch-(E.clientY-ue[1])*.003,-1.3,1.3),ue=[E.clientX,E.clientY])}),R.addEventListener("pointerup",E=>{if(ue=null,Se&&E.button===0&&Math.hypot(E.clientX-Se[0],E.clientY-Se[1])<4&&(["free","story"].includes(document.body.dataset.journey)&&O.pickSeat(E.clientX,E.clientY)||F.mode==="orbit"&&O.pickPier(E.clientX,E.clientY))){Se=null;return}if(!Se||Math.hypot(E.clientX-Se[0],E.clientY-Se[1])>4||F.mode!=="orbit"||E.button!==0){Se=null;return}Se=null,pe.setFromCamera(new Ge(2*E.clientX/innerWidth-1,1-2*E.clientY/innerHeight),y);let j=pe.intersectObjects([...w.entries()].filter(([ie])=>ie!=="planting").map(([,ie])=>ie),!0);for(let ie of j){let xe=ie.object.userData.building;if(xe){Re(xe);break}if(!ie.object.material.transparent)break}}),R.addEventListener("pointercancel",()=>{ue=null,Se=null});for(let E of document.querySelectorAll("[data-key]"))E.onpointerdown=j=>{E.setPointerCapture(j.pointerId),ee.add(E.dataset.key)},E.onpointerup=E.onpointercancel=()=>ee.delete(E.dataset.key);addEventListener("blur",()=>{ee.clear(),ue=null}),addEventListener("keydown",E=>{if(!E.target.matches("input,select")){if(E.code==="KeyH"&&!E.repeat){qe();return}if(E.code==="Escape"&&document.body.dataset.journey==="story"&&!document.body.classList.contains("clean")){H.model.observing?H.resume():H.free();return}if(!(E.code==="Escape"&&["home","letter"].includes(document.body.dataset.journey))){if(E.code==="Escape"){document.body.classList.contains("clean")?qe():!re("prefs").hidden||!re("instructions").hidden?re("prefs").hidden=re("instructions").hidden=!0:F.mode==="walk"?G():ce();return}F.mode==="walk"&&/^(Key[WASD]|Arrow|Shift)/.test(E.code)&&(ee.add(E.code),E.preventDefault())}}}),addEventListener("keyup",E=>ee.delete(E.code));function ht(E){if(!F.feet)return;let j=Number(ee.has("KeyW")||ee.has("ArrowUp"))-Number(ee.has("KeyS")||ee.has("ArrowDown")),ie=Number(ee.has("KeyD")||ee.has("ArrowRight"))-Number(ee.has("KeyA")||ee.has("ArrowLeft")),xe=F.heading,Ce=E*(ee.has("ShiftLeft")||ee.has("ShiftRight")?2.9:1.55)/Math.max(1,Math.hypot(ie,j));(j||ie)&&x.advance(F.feet,(Math.sin(xe)*j+Math.cos(xe)*ie)*Ce,(-Math.cos(xe)*j+Math.sin(xe)*ie)*Ce),y.position.x=F.feet.x,y.position.z=F.feet.z,y.position.y=Ct.damp(y.position.y,F.feet.y+F.eye,14,E),y.rotation.order="YXZ",y.rotation.set(F.pitch,-xe,0)}function Je(){return re("knowledge").open?"thinking":H.model.screen==="home"?re("landing").classList.contains("booting")?"wake":"idle":H.model.screen==="letter"||H.model.screen==="story"&&H.model.index===f.chapters.length-1?"farewell":H.voice.speaking?"speaking":F.sensor?re("identified").hidden?"observe":"recognized":"idle"}let it=!0,pt=0,Pt=0,Cn=0,_t=0,zt=0;function Ft(){Pt=0,Cn=0,_t=0,zt=0,pt=0}let Gn=0;function ps(E){if(!it||document.hidden){Ft();return}if(zt||(zt=E),pt&&E-pt>42&&Pt++,pt&&E-pt<19&&Cn++,pt=E,_t++,E-zt<12e3||E-Gn<24e3)return;let j=["low","mid","high"],ie=j.indexOf(S.level);Pt/_t>.24&&ie>0?S.quality(j[ie-1]):Cn/_t>.98&&ie===0&&!cs?S.quality("mid"):Cn/_t>.995&&ie===1&&!matchMedia("(pointer:coarse)").matches?S.quality("high"):S.level==="low"&&Pt/_t>.7&&(Xt("\u5F53\u524D\u8BBE\u5907\u5E27\u7387\u8F83\u4F4E\uFF0C\u53EF\u5207\u6362\u8F7B\u91CF\u5BFC\u89C8"),re("lightTourLink").hidden=!1),j[ie]!==S.level&&(Gn=E),Ft()}let di=0,ms=0,Js=0;function ji(E){if(document.hidden||s.getContext().isContextLost())return;if(document.body.dataset.journey==="letter"){if(E-ms<350)return;ms=E,Ft()}else ps(E);let j=Math.min(.085,Math.max(0,(E-(se||E))/1e3));if(se=E,k+=j,F.flight){let Xe=F.flight;Xe.elapsed+=j;let Tt=Math.min(1,Xe.elapsed/Xe.duration);Tt=Tt*Tt*(3-2*Tt);let Bn=Xe.old.clone().lerp(Xe.p,Tt);Bn.y+=4*Tt*(1-Tt)*Xe.lift,Me(Bn,Xe.fromAt.clone().lerp(Xe.q,Tt)),Tt>=1&&(F.flight=null,Xe.done?.())}else F.mode==="walk"?ht(j):F.mode==="film"&&F.filmTime>=0?(F.paused||(F.filmTime+=j),dt(),F.filmTime>=4.5&&(F.chapter<7?(F.filmTime=-1,xt(F.chapter+1)):G())):F.track?(F.paused||(F.d=Math.min(F.track.size,F.d+j*1.62)),ke(),F.d>=F.track.size&&(F.freshTarget!=null?et(F.freshTarget):(ce(),Xt("\u5DF2\u5230\u8FBE\u76EE\u7684\u5730")))):B.enabled&&(B.update(),y.position.y<.55&&(B.target.y+=.55-y.position.y,y.position.y=.55));if(O.frame(j,Z),H.frame(j),X(j,Je()),F.sensor&&(re("listenPlace").textContent=H.voice.speaking?"\u505C\u6B62\u4ECB\u7ECD":"\u542C\u4ECB\u7ECD"),Q.observe(j,F.sensor&&!document.body.classList.contains("clean")),F.sensor&&H.voice.currentId?.startsWith("place-")&&H.voice.currentId!==v[Q.target?.id]?.id&&H.voice.stop(),Ne&&Ne.elapsed<.9){Ne.elapsed+=j;let Xe=io(Ne.elapsed/.9,0,1);Ne.plane.constant=Ct.lerp(Ne.start,Ne.end,Xe*Xe*(3-2*Xe)),s.shadowMap.needsUpdate=!0}E-ot>110&&(V.update(y.position,y.getWorldDirection(Be)),ot=E);let ie=y.position.x+46.45997,xe=y.position.z-143.0404,Ce=.743145*ie+.669131*xe,$e=.669131*ie-.743145*xe,Qe=y.getWorldDirection(Be),nt=Z?.18:.8,st=w.has("theatre")&&F.mode!=="section"&&Ce>12.4+nt&&Ce<62-nt&&$e>3+nt&&$e<27-nt&&y.position.y<10&&y.position.y>-.4&&(.743145*Qe.x+.669131*Qe.z<.52||Ce<41);if(st!==Z){Z=st;for(let[Xe,Tt]of w)Xe!=="plaza"&&Xe!=="theatre"&&(Tt.visible=!Z);w.get("plaza")?.traverse(Xe=>{Xe.isMesh&&Xe.userData.building!=="ZHC-008"&&(Xe.visible=!Z)}),s.shadowMap.needsUpdate=!0}let Le=w.get("theatre"),lt=Math.hypot(y.position.x-4,y.position.z-154);if(Le){let Xe=F.mode==="section"||lt<(Le.visible?105:92);Le.visible!==Xe&&(Le.visible=Xe,s.shadowMap.needsUpdate=!0)}else F.mode==="walk"&&lt<83&&E>=Js&&(Js=E+2e4,S.loadTheatre().catch(()=>Xt("\u5267\u573A\u5BA4\u5185\u52A0\u8F7D\u5931\u8D25")));E>=di&&(S.stream(y.position,Z),S.perimeterFrame(y.position),di=E+300),S.rooms7.stream(y,Z),S.climate.draw(j,S.level),S.turfFrame(j,y,S.level,Z),O.reflect(j),U(j),s.render(I,y)}Me(On(Pe[0]),On(Pe[1]),57),W(),Xt("\u62D6\u52A8\u73AF\u7ED5 \xB7 \u6EDA\u8F6E\u7F29\u653E"),km(S,E=>{if(E==="\u6821\u540D\u5899"||E==="\u5143\u57F9\u8349\u576A"){$("orbit"),C(),re("prefs").hidden=!0,fe(E==="\u6821\u540D\u5899"?[[80.72,2,156.3],[72.17,1.57,151.22]]:[[-49,1.7,-51],[10,4,-56]],{done:()=>{y.fov=E==="\u6821\u540D\u5899"?31:51,y.updateProjectionMatrix()}});return}if(E==="\u6821\u95E8"){he(K.\u6821\u95E8,"\u6E05\u6668\u6821\u56ED");return}if(E==="\u9910\u5385\u96E8\u7A97"){he(K.\u9910\u5385\u7A97\u8FB9\u5E2D\u4F4D,"\u9910\u5385\u7A97\u8FB9\u5E2D\u4F4D \xB7 \u96E8\u666F");return}$("orbit"),C(),fe({\u6CB3\u5CB8:[[156,4,-138],[76,6,-113]],\u6841\u67B6:Pe,\u6559\u5B66\u8857:[[6,3,-13],[30,6,-40]]}[E]),Xt("\u81EA\u7531\u63A2\u7D22")}),O=await Vp({campus:S,space:x,state:F,orbit:B,panel:ve,el:Qt,btn:Nt,setMode:$,setPose:Me,dissolve:Ue,status:Xt,hidePanel:C,enterWalk:he,get:He,goRoad:()=>{F.selected=He("ZHC-004"),he(de(),"\u53A5\u6587\u697C\u5916\u6B65\u9053")}});function P(){$("orbit"),C(),A(!1),ve("\u6821\u56ED\u5BFC\u89C8","\u7279\u8272\u4F53\u9A8C");let E=[["\u5EFA\u7B51\u827A\u672F\u6F2B\u6E38",()=>q(0)],["\u53A5\u6587\u697C\u4E09\u5C42\u63A2\u7D22",()=>O.open("\u5B8C\u6574\u5EFA\u7B51")],["\u56FE\u4E66\u9986\u9605\u8BFB\u65F6\u5149",()=>O.open("\u4E8C\u5C42\u56FE\u4E66\u9986")],["\u7BEE\u7403\u573A\u4F53\u9A8C",()=>O.open("\u4E09\u5C42\u7BEE\u7403\u573A")],["\u6CDB\u821F\u6731\u96C0",()=>O.open("\u8D5B\u8247\u7801\u5934")],["\u5C71\u5CF0\u5267\u573A",()=>Ee("\u7EB5\u5411\u5256\u9762")],["\u56DB\u5B63\u6821\u56ED",()=>{C(),re("prefs").hidden=!1}],["\u65E5\u843D\u4E0E\u84DD\u8C03\u65F6\u523B",()=>{G(),S.environmentControl.update({hour:18.1,weather:"\u6674\u5929"})}]];re("card").dataset.catalogue="features";let j=["architecture","juewen","library","court","river","theatre","seasons","evening"];E.forEach(([ie,xe],Ce)=>{let $e=Nt(re("actions"),ie,xe),Qe=document.createElement("img");Qe.src="covers/"+j[Ce]+".jpg",Qe.alt="",$e.prepend(Qe)})}re("featureMenu").onclick=()=>{if(!re("card").hidden&&re("name").textContent==="\u7279\u8272\u4F53\u9A8C"){C();return}P()};let X=await Gp(S,x),Q=Hp(b,p,o,S);H=Yp({profile:b,records:Q,tracks:m,config:f,letter:d,registration:g,buildings:o,features:O,campus:S,orbit:B,state:F,setMode:$,setPose:Me,dissolve:Ue,hidePanel:C,sectionView:Ee,openRoom:Ke,enterWalk:he,selectBuilding:Re,clean:qe}),re("askFree").onclick=()=>Q.open(),re("askFree").textContent="\u95EE\u95EE"+b.name;function ne(E){let j=f.chapters[H.model.index].shots[H.model.shot],ie=He(j.placeId),xe=[[80.72,1.72,156.3],[72.22,2.35,151.1]],Ce=F.selected?de():xe;E&&(Ce=j.start,(Ce[0][1]>12||j.placeId==="RIVER"||!j.placeId||j.placeId==="arrival")&&(Ce=j.placeId==="RIVER"?O.views.\u8D5B\u8247\u7801\u5934||xe:ie?Ie(ie):xe)),E&&!x.place(On(Ce[0]))&&ie&&(Ce=[ie.routeStop||[Ce[0][0],1.79,Ce[0][2]],[ie.x,2.1,-ie.y]]),E&&H.free(),Q.clear(),he(Ce,b.name+" \xB7 \u89C6\u89C9\u4F20\u611F\u5668",!0)}re("aiWalk").onclick=()=>{if(F.sensor){ce();return}ne(!1)},re("storyWalk").onclick=()=>ne(!0),re("height").onclick=()=>{F.eye=F.eye===b.height?1.64:b.height,re("height").textContent=F.eye===1.64?"\u4F20\u611F\u5668\u9AD8\u5EA6":"\u4EBA\u773C\u9AD8\u5EA6"},re("listenPlace").onclick=()=>{let E=Q.target?.narration||v[Q.target?.id];E&&(re("sensorVoiceOn").checked||re("sensorVoiceOn").click(),H.voice.speaking?H.voice.skip():H.voice.start(E))},re("scan").onclick=()=>Q.scan(),re("backStory").onclick=H.continueSaved,document.body.dataset.journey="loading",re("loadLabel").textContent="\u6B63\u5728\u51C6\u5907\u65E5\u5149\u4E0E\u5EFA\u7B51\u6750\u8D28",S.climate.draw(.035,S.level),await s.compileAsync(I,y),s.render(I,y),await new Promise(E=>requestAnimationFrame(E));let Y=t(),Ae=(await e).scene;Ae.traverse(E=>{E.isMesh&&(["west","teaching","plaza","planting"].includes(E.userData.district)||E.geometry.dispose(),E.material.dispose())}),Ae.clear(),document.body.dataset.journey="home",Go.onProgress=void 0,performance.mark("campus-ready"),window.campusEnvironment=S.environmentControl,window.campusTest={...S,polish:U,features:O,story:H,records:Q,state:F,space:x,net:M,buildings:o,overview:G,selectBuilding:Re,enterWalk:he,openRoom:Ke,sectionView:Ee,orbit:B,facade:Ie,artView:q};let Fe=!1;function We(){let E=document.hidden||s.getContext().isContextLost()||document.body.dataset.gpu==="lost";se=0,Ft(),s.setAnimationLoop(E?null:ji),E?(H.voice.speaking&&(Fe=!0,H.voice.pause()),S.climate.sound.sleep()):(S.climate.sound.wake(),Fe&&(Fe=!1,H.voice.resume()))}if(document.addEventListener("visibilitychange",We),R.addEventListener("webglcontextlost",()=>{Dh(!0),We()}),R.addEventListener("webglcontextrestored",()=>{try{S.quality("low"),S.restoreSky(),s.shadowMap.needsUpdate=!0,document.body.removeAttribute("data-gpu"),re("gpuRecovery").hidden=!0,Dh(!1),We()}catch{location.replace("lite.html?reason=gpu")}}),We(),location.hash==="#free"||Y){H.free({immediate:!0});let[E,j]=Y||ge;Me(On(E),On(j)),s.render(I,y),Xt("\u6821\u56ED\u5168\u666F \xB7 \u62D6\u52A8\u73AF\u7ED5 / \u6EDA\u8F6E\u7F29\u653E")}}Sv().catch(()=>location.replace("lite.html?reason=load"));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
