var ns={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},is={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Bf=0,lu=1,kf=2;var uu=1,Ka=2,vi=3,gn=0,Jt=1,Ft=2,Vi=0,vs=1,hu=2,fu=3,du=4,zf=5,$i=100,Vf=101,Hf=102,Gf=103,Wf=104,Xf=200,qf=201,jf=202,Yf=203,Da=204,La=205,Kf=206,Zf=207,Jf=208,$f=209,Qf=210,ed=211,td=212,nd=213,id=214,Za=0,Ja=1,$a=2,Ms=3,Qa=4,ec=5,tc=6,nc=7,pu=0,sd=1,rd=2,Hi=0,od=1,ad=2,cd=3,ld=4,ud=5,ic=6,hd=7,eu="attached",fd="detached",mu=300,Ns=301,Us=302,sc=303,rc=304,Fo=306,ii=1e3,di=1001,ur=1002,cn=1003,oc=1004;var Fs=1005;var _t=1006,Er=1007;var wn=1008;var oi=1009,gu=1010,bu=1011,Cr=1012,ac=1013,ss=1014,jn=1015,Dn=1016,cc=1017,lc=1018,Rr=1020,xu=35902,_u=35899,yu=1021,vu=1022,Vn=1023,hr=1026,Pr=1027,ai=1028,uc=1029,Ir=1030,hc=1031;var fc=1033,Oo=33776,Bo=33777,ko=33778,zo=33779,dc=35840,pc=35841,mc=35842,gc=35843,bc=36196,xc=37492,_c=37496,yc=37808,vc=37809,Mc=37810,Sc=37811,wc=37812,Tc=37813,Ac=37814,Ec=37815,Cc=37816,Rc=37817,Pc=37818,Ic=37819,Dc=37820,Lc=37821,Nc=36492,Uc=36494,Fc=36495,Oc=36283,Bc=36284,kc=36285,zc=36286,dd=2200,pd=2201,md=2202,Ss=2300,ws=2301,Ia=2302,_s=2400,ys=2401,fo=2402,Vc=2500,gd=2501,Mu=0,Vo=1,Dr=2,bd=3200,xd=3201;var Su=0,_d=1,ci="",Ut="srgb",ln="srgb-linear",po="linear",bt="srgb";var xs=7680;var tu=519,yd=512,vd=513,Md=514,wu=515,Sd=516,wd=517,Td=518,Ad=519,Na=35044;var Tu="300 es",ti=2e3,mo=2001;var si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$h=1234567,uo=Math.PI/180,Ts=180/Math.PI;function ni(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[s&255]+dn[s>>8&255]+dn[s>>16&255]+dn[s>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function Qe(s,e,t){return Math.max(e,Math.min(t,s))}function Au(s,e){return(s%e+e)%e}function Pm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Im(s,e,t){return s!==e?(t-s)/(e-s):0}function ho(s,e,t){return(1-t)*s+t*e}function Dm(s,e,t,n){return ho(s,e,1-Math.exp(-t*n))}function Lm(s,e=1){return e-Math.abs(Au(s,e*2)-e)}function Nm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Um(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Fm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Om(s,e){return s+Math.random()*(e-s)}function Bm(s){return s*(.5-Math.random())}function km(s){s!==void 0&&($h=s);let e=$h+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zm(s){return s*uo}function Vm(s){return s*Ts}function Hm(s){return(s&s-1)===0&&s!==0}function Gm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Wm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Xm(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*h,c*f,a*l);break;case"YZY":s.set(c*f,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*f,a*u,a*l);break;case"XZX":s.set(a*u,c*g,c*d,a*l);break;case"YXY":s.set(c*d,a*u,c*g,a*l);break;case"ZYZ":s.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ei(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function gt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var vt={DEG2RAD:uo,RAD2DEG:Ts,generateUUID:ni,clamp:Qe,euclideanModulo:Au,mapLinear:Pm,inverseLerp:Im,lerp:ho,damp:Dm,pingpong:Lm,smoothstep:Nm,smootherstep:Um,randInt:Fm,randFloat:Om,randFloatSpread:Bm,seededRandom:km,degToRad:zm,radToDeg:Vm,isPowerOfTwo:Hm,ceilPowerOfTwo:Gm,floorPowerOfTwo:Wm,setQuaternionFromProperEuler:Xm,normalize:gt,denormalize:ei},We=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],b=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=b;return}if(h!==b||c!==f||l!==d||u!==g){let m=1-a,p=c*f+l*d+u*g+h*b,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let y=Math.sqrt(_),A=Math.atan2(y,p*v);m=Math.sin(m*A)/y,a=Math.sin(a*A)/y}let x=a*v;if(c=c*m+f*x,l=l*m+d*x,u=u*m+g*x,h=h*m+b*x,m===1-a){let y=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=y,l*=y,u*=y,h*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-a*d,e[t+2]=l*g+u*d+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),f=c(n/2),d=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=i+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Al.copy(this).projectOnVector(e),this.sub(Al)}reflect(e){return this.sub(Al.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Al=new D,Qh=new zt,it=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],b=i[0],m=i[3],p=i[6],v=i[1],_=i[4],x=i[7],y=i[2],A=i[5],S=i[8];return r[0]=o*b+a*v+c*y,r[3]=o*m+a*_+c*A,r[6]=o*p+a*x+c*S,r[1]=l*b+u*v+h*y,r[4]=l*m+u*_+h*A,r[7]=l*p+u*x+h*S,r[2]=f*b+d*v+g*y,r[5]=f*m+d*_+g*A,r[8]=f*p+d*x+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=t*h+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=h*b,e[1]=(i*l-u*n)*b,e[2]=(a*n-i*o)*b,e[3]=f*b,e[4]=(u*t-i*c)*b,e[5]=(i*r-a*t)*b,e[6]=d*b,e[7]=(n*c-l*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(El.makeScale(e,t)),this}rotate(e){return this.premultiply(El.makeRotation(-e)),this}translate(e,t){return this.premultiply(El.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},El=new it;function Eu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function fr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ed(){let s=fr("canvas");return s.style.display="block",s}var ef={};function dr(s){s in ef||(ef[s]=!0,console.warn(s))}function Cd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var tf=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nf=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qm(){let s={enabled:!0,workingColorSpace:ln,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===bt&&(i.r=Di(i.r),i.g=Di(i.g),i.b=Di(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(i.r=lr(i.r),i.g=lr(i.g),i.b=lr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ci?po:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return dr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return dr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ln]:{primaries:e,whitePoint:n,transfer:po,toXYZ:tf,fromXYZ:nf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:tf,fromXYZ:nf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),s}var at=qm();function Di(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function lr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var js,Ua=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{js===void 0&&(js=fr("canvas")),js.width=e.width,js.height=e.height;let i=js.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=js}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Di(t[n]/255)*255):t[n]=Di(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jm=0,pr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Cl(i[o].image)):r.push(Cl(i[o]))}else r=Cl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Cl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ua.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ym=0,Rl=new D,Zt=class s extends si{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=di,i=di,r=_t,o=wn,a=Vn,c=oi,l=s.DEFAULT_ANISOTROPY,u=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=ni(),this.name="",this.source=new pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ii:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case ur:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ii:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case ur:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=mu;Zt.DEFAULT_ANISOTROPY=1;var ct=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],b=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,x=(d+1)/2,y=(p+1)/2,A=(u+f)/4,S=(h+b)/4,P=(g+m)/4;return _>x&&_>y?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=A/n,r=S/n):x>y?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=A/i,r=P/i):y<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(y),n=S/r,i=P/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-b)*(h-b)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-b)/v,this.z=(f-u)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fa=class extends si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Zt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:_t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new pr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends Fa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},go=class extends Zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Li=class extends Zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ut=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oa.copy(n.boundingBox)),oa.applyMatrix4(e.matrixWorld),this.union(oa)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(no),aa.subVectors(this.max,no),Ys.subVectors(e.a,no),Ks.subVectors(e.b,no),Zs.subVectors(e.c,no),qi.subVectors(Ks,Ys),ji.subVectors(Zs,Ks),ps.subVectors(Ys,Zs);let t=[0,-qi.z,qi.y,0,-ji.z,ji.y,0,-ps.z,ps.y,qi.z,0,-qi.x,ji.z,0,-ji.x,ps.z,0,-ps.x,-qi.y,qi.x,0,-ji.y,ji.x,0,-ps.y,ps.x,0];return!Pl(t,Ys,Ks,Zs,aa)||(t=[1,0,0,0,1,0,0,0,1],!Pl(t,Ys,Ks,Zs,aa))?!1:(ca.crossVectors(qi,ji),t=[ca.x,ca.y,ca.z],Pl(t,Ys,Ks,Zs,aa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ai=[new D,new D,new D,new D,new D,new D,new D,new D],Jn=new D,oa=new ut,Ys=new D,Ks=new D,Zs=new D,qi=new D,ji=new D,ps=new D,no=new D,aa=new D,ca=new D,ms=new D;function Pl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ms.fromArray(s,r);let a=i.x*Math.abs(ms.x)+i.y*Math.abs(ms.y)+i.z*Math.abs(ms.z),c=e.dot(ms),l=t.dot(ms),u=n.dot(ms);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Km=new ut,io=new D,Il=new D,xn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Km.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);let t=io.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(io,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(Il)),this.expandByPoint(io.copy(e.center).sub(Il))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ei=new D,Dl=new D,la=new D,Yi=new D,Ll=new D,ua=new D,Nl=new D,qn=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Dl.copy(e).add(t).multiplyScalar(.5),la.copy(t).sub(e).normalize(),Yi.copy(this.origin).sub(Dl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(la),a=Yi.dot(this.direction),c=-Yi.dot(la),l=Yi.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let b=1/u;h*=b,f*=b,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Dl).addScaledVector(la,f),d}intersectSphere(e,t){Ei.subVectors(e.center,this.origin);let n=Ei.dot(this.direction),i=Ei.dot(Ei)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,n,i,r){Ll.subVectors(t,e),ua.subVectors(n,e),Nl.crossVectors(Ll,ua);let o=this.direction.dot(Nl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yi.subVectors(this.origin,e);let c=a*this.direction.dot(ua.crossVectors(Yi,ua));if(c<0)return null;let l=a*this.direction.dot(Ll.cross(Yi));if(l<0||c+l>o)return null;let u=-a*Yi.dot(Nl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class s{constructor(e,t,n,i,r,o,a,c,l,u,h,f,d,g,b,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,h,f,d,g,b,m)}set(e,t,n,i,r,o,a,c,l,u,h,f,d,g,b,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Js.setFromMatrixColumn(e,0).length(),r=1/Js.setFromMatrixColumn(e,1).length(),o=1/Js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,b=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-b*l,t[9]=-a*c,t[2]=b-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,g=l*u,b=l*h;t[0]=f+b*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=b+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,g=l*u,b=l*h;t[0]=f-b*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=b-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,b=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+b,t[1]=c*h,t[5]=b*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,b=a*l;t[0]=c*u,t[4]=b-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-b*h}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,b=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+b,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=b*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zm,e,Jm)}lookAt(e,t,n){let i=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Ki.crossVectors(n,Bn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Ki.crossVectors(n,Bn)),Ki.normalize(),ha.crossVectors(Bn,Ki),i[0]=Ki.x,i[4]=ha.x,i[8]=Bn.x,i[1]=Ki.y,i[5]=ha.y,i[9]=Bn.y,i[2]=Ki.z,i[6]=ha.z,i[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],b=n[6],m=n[10],p=n[14],v=n[3],_=n[7],x=n[11],y=n[15],A=i[0],S=i[4],P=i[8],T=i[12],M=i[1],R=i[5],L=i[9],I=i[13],N=i[2],E=i[6],k=i[10],H=i[14],B=i[3],Q=i[7],se=i[11],J=i[15];return r[0]=o*A+a*M+c*N+l*B,r[4]=o*S+a*R+c*E+l*Q,r[8]=o*P+a*L+c*k+l*se,r[12]=o*T+a*I+c*H+l*J,r[1]=u*A+h*M+f*N+d*B,r[5]=u*S+h*R+f*E+d*Q,r[9]=u*P+h*L+f*k+d*se,r[13]=u*T+h*I+f*H+d*J,r[2]=g*A+b*M+m*N+p*B,r[6]=g*S+b*R+m*E+p*Q,r[10]=g*P+b*L+m*k+p*se,r[14]=g*T+b*I+m*H+p*J,r[3]=v*A+_*M+x*N+y*B,r[7]=v*S+_*R+x*E+y*Q,r[11]=v*P+_*L+x*k+y*se,r[15]=v*T+_*I+x*H+y*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],b=e[7],m=e[11],p=e[15];return g*(+r*c*h-i*l*h-r*a*f+n*l*f+i*a*d-n*c*d)+b*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*u-r*c*u)+m*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-i*a*u-t*c*h+t*a*f+i*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],b=e[13],m=e[14],p=e[15],v=h*m*l-b*f*l+b*c*d-a*m*d-h*c*p+a*f*p,_=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,x=u*b*l-g*h*l+g*a*d-o*b*d-u*a*p+o*h*p,y=g*h*c-u*b*c-g*a*f+o*b*f+u*a*m-o*h*m,A=t*v+n*_+i*x+r*y;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/A;return e[0]=v*S,e[1]=(b*f*r-h*m*r-b*i*d+n*m*d+h*i*p-n*f*p)*S,e[2]=(a*m*r-b*c*r+b*i*l-n*m*l-a*i*p+n*c*p)*S,e[3]=(h*c*r-a*f*r-h*i*l+n*f*l+a*i*d-n*c*d)*S,e[4]=_*S,e[5]=(u*m*r-g*f*r+g*i*d-t*m*d-u*i*p+t*f*p)*S,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*p-t*c*p)*S,e[7]=(o*f*r-u*c*r+u*i*l-t*f*l-o*i*d+t*c*d)*S,e[8]=x*S,e[9]=(g*h*r-u*b*r-g*n*d+t*b*d+u*n*p-t*h*p)*S,e[10]=(o*b*r-g*a*r+g*n*l-t*b*l-o*n*p+t*a*p)*S,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*S,e[12]=y*S,e[13]=(u*b*i-g*h*i+g*n*f-t*b*f-u*n*m+t*h*m)*S,e[14]=(g*a*i-o*b*i-g*n*c+t*b*c+o*n*m-t*a*m)*S,e[15]=(o*h*i-u*a*i+u*n*c-t*h*c-o*n*f+t*a*f)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,b=o*u,m=o*h,p=a*h,v=c*l,_=c*u,x=c*h,y=n.x,A=n.y,S=n.z;return i[0]=(1-(b+p))*y,i[1]=(d+x)*y,i[2]=(g-_)*y,i[3]=0,i[4]=(d-x)*A,i[5]=(1-(f+p))*A,i[6]=(m+v)*A,i[7]=0,i[8]=(g+_)*S,i[9]=(m-v)*S,i[10]=(1-(f+b))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Js.set(i[0],i[1],i[2]).length(),o=Js.set(i[4],i[5],i[6]).length(),a=Js.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],$n.copy(this);let l=1/r,u=1/o,h=1/a;return $n.elements[0]*=l,$n.elements[1]*=l,$n.elements[2]*=l,$n.elements[4]*=u,$n.elements[5]*=u,$n.elements[6]*=u,$n.elements[8]*=h,$n.elements[9]*=h,$n.elements[10]*=h,t.setFromRotationMatrix($n),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=ti,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),g,b;if(c)g=r/(o-r),b=o*r/(o-r);else if(a===ti)g=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===mo)g=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ti,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),g,b;if(c)g=1/(o-r),b=o/(o-r);else if(a===ti)g=-2/(o-r),b=-(o+r)/(o-r);else if(a===mo)g=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Js=new D,$n=new Ye,Zm=new D(0,0,0),Jm=new D(1,1,1),Ki=new D,ha=new D,Bn=new D,sf=new Ye,rf=new zt,ri=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rf.setFromEuler(this),this.setFromQuaternion(rf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$m=0,of=new D,$s=new zt,Ci=new Ye,fa=new D,so=new D,Qm=new D,eg=new zt,af=new D(1,0,0),cf=new D(0,1,0),lf=new D(0,0,1),uf={type:"added"},tg={type:"removed"},Qs={type:"childadded",child:null},Ul={type:"childremoved",child:null},pt=class s extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new D,t=new ri,n=new zt,i=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ye},normalMatrix:{value:new it}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(af,e)}rotateY(e){return this.rotateOnAxis(cf,e)}rotateZ(e){return this.rotateOnAxis(lf,e)}translateOnAxis(e,t){return of.copy(e).applyQuaternion(this.quaternion),this.position.add(of.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(af,e)}translateY(e){return this.translateOnAxis(cf,e)}translateZ(e){return this.translateOnAxis(lf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fa.copy(e):fa.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(so,fa,this.up):Ci.lookAt(fa,so,this.up),this.quaternion.setFromRotationMatrix(Ci),i&&(Ci.extractRotation(i.matrixWorld),$s.setFromRotationMatrix(Ci),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uf),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tg),Ul.child=e,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uf),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,e,Qm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,eg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};pt.DEFAULT_UP=new D(0,1,0);pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new D,Ri=new D,Fl=new D,Pi=new D,er=new D,tr=new D,hf=new D,Ol=new D,Bl=new D,kl=new D,zl=new ct,Vl=new ct,Hl=new ct,mn=class s{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Qn.subVectors(e,t),i.cross(Qn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Qn.subVectors(i,t),Ri.subVectors(n,t),Fl.subVectors(e,t);let o=Qn.dot(Qn),a=Qn.dot(Ri),c=Qn.dot(Fl),l=Ri.dot(Ri),u=Ri.dot(Fl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Pi.x),c.addScaledVector(o,Pi.y),c.addScaledVector(a,Pi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return zl.setScalar(0),Vl.setScalar(0),Hl.setScalar(0),zl.fromBufferAttribute(e,t),Vl.fromBufferAttribute(e,n),Hl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(zl,r.x),o.addScaledVector(Vl,r.y),o.addScaledVector(Hl,r.z),o}static isFrontFacing(e,t,n,i){return Qn.subVectors(n,t),Ri.subVectors(e,t),Qn.cross(Ri).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),Qn.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;er.subVectors(i,n),tr.subVectors(r,n),Ol.subVectors(e,n);let c=er.dot(Ol),l=tr.dot(Ol);if(c<=0&&l<=0)return t.copy(n);Bl.subVectors(e,i);let u=er.dot(Bl),h=tr.dot(Bl);if(u>=0&&h<=u)return t.copy(i);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(er,o);kl.subVectors(e,r);let d=er.dot(kl),g=tr.dot(kl);if(g>=0&&d<=g)return t.copy(r);let b=d*l-c*g;if(b<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(tr,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return hf.subVectors(r,i),a=(h-u)/(h-u+(d-g)),t.copy(i).addScaledVector(hf,a);let p=1/(m+b+f);return o=b*p,a=f*p,t.copy(n).addScaledVector(er,o).addScaledVector(tr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},da={h:0,s:0,l:0};function Gl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=at.workingColorSpace){if(e=Au(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Gl(o,r,e+1/3),this.g=Gl(o,r,e),this.b=Gl(o,r,e-1/3)}return at.colorSpaceToWorking(this,i),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=Rd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return at.workingToColorSpace(pn.copy(this),e),Math.round(Qe(pn.r*255,0,255))*65536+Math.round(Qe(pn.g*255,0,255))*256+Math.round(Qe(pn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(pn.copy(this),t);let n=pn.r,i=pn.g,r=pn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Ut){at.workingToColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,i=pn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Zi),this.setHSL(Zi.h+e,Zi.s+t,Zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zi),e.getHSL(da);let n=ho(Zi.h,da.h,t),i=ho(Zi.s,da.s,t),r=ho(Zi.l,da.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new je;je.NAMES=Rd;var ng=0,Cn=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=vs,this.side=gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=La,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vs&&(n.blending=this.blending),this.side!==gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Da&&(n.blendSrc=this.blendSrc),this.blendDst!==La&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},un=class extends Cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Xt=new D,pa=new We,ig=0,xt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ig++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Na,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix3(e),this.setXY(t,pa.x,pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Na&&(e.usage=this.usage),e}};var bo=class extends xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xo=class extends xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Sn=class extends xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},sg=0,Xn=new Ye,Wl=new pt,nr=new D,kn=new ut,ro=new ut,nn=new D,Vt=class s extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Eu(e)?xo:bo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return Wl.lookAt(e),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Sn(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ut);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ro.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(kn.min,ro.min),kn.expandByPoint(nn),nn.addVectors(kn.max,ro.max),kn.expandByPoint(nn)):(kn.expandByPoint(ro.min),kn.expandByPoint(ro.max))}kn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)nn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(nn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)nn.fromBufferAttribute(a,l),c&&(nr.fromBufferAttribute(e,l),nn.add(nr)),i=Math.max(i,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new D,c[P]=new D;let l=new D,u=new D,h=new D,f=new We,d=new We,g=new We,b=new D,m=new D;function p(P,T,M){l.fromBufferAttribute(n,P),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,M),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,M),u.sub(l),h.sub(l),d.sub(f),g.sub(f);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(b.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(R),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(R),a[P].add(b),a[T].add(b),a[M].add(b),c[P].add(m),c[T].add(m),c[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let P=0,T=v.length;P<T;++P){let M=v[P],R=M.start,L=M.count;for(let I=R,N=R+L;I<N;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let _=new D,x=new D,y=new D,A=new D;function S(P){y.fromBufferAttribute(i,P),A.copy(y);let T=a[P];_.copy(T),_.sub(y.multiplyScalar(y.dot(T))).normalize(),x.crossVectors(A,T);let R=x.dot(c[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,R)}for(let P=0,T=v.length;P<T;++P){let M=v[P],R=M.start,L=M.count;for(let I=R,N=R+L;I<N;I+=3)S(e.getX(I+0)),S(e.getX(I+1)),S(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new D,r=new D,o=new D,a=new D,c=new D,l=new D,u=new D,h=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),b=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let b=0,m=c.length;b<m;b++){a.isInterleavedBufferAttribute?d=c[b]*a.data.stride+a.offset:d=c[b]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new xt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ff=new Ye,gs=new qn,ma=new xn,df=new D,ga=new D,ba=new D,xa=new D,Xl=new D,_a=new D,pf=new D,ya=new D,Pt=class extends pt{constructor(e=new Vt,t=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){_a.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Xl.fromBufferAttribute(h,e),o?_a.addScaledVector(Xl,u):_a.addScaledVector(Xl.sub(t),u))}t.add(_a)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!(ma.containsPoint(gs.origin)===!1&&(gs.intersectSphere(ma,df)===null||gs.origin.distanceToSquared(df)>(e.far-e.near)**2))&&(ff.copy(r).invert(),gs.copy(e.ray).applyMatrix4(ff),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,b=f.length;g<b;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,y=_;x<y;x+=3){let A=a.getX(x),S=a.getX(x+1),P=a.getX(x+2);i=va(this,p,e,n,l,u,h,A,S,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),b=Math.min(a.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let v=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);i=va(this,o,e,n,l,u,h,v,_,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,b=f.length;g<b;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,y=_;x<y;x+=3){let A=x,S=x+1,P=x+2;i=va(this,p,e,n,l,u,h,A,S,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),b=Math.min(c.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let v=m,_=m+1,x=m+2;i=va(this,o,e,n,l,u,h,v,_,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function rg(s,e,t,n,i,r,o,a){let c;if(e.side===Jt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===gn,a),c===null)return null;ya.copy(a),ya.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(ya);return l<t.near||l>t.far?null:{distance:l,point:ya.clone(),object:s}}function va(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,ga),s.getVertexPosition(c,ba),s.getVertexPosition(l,xa);let u=rg(s,e,t,n,ga,ba,xa,pf);if(u){let h=new D;mn.getBarycoord(pf,ga,ba,xa,h),i&&(u.uv=mn.getInterpolatedAttribute(i,a,c,l,h,new We)),r&&(u.uv1=mn.getInterpolatedAttribute(r,a,c,l,h,new We)),o&&(u.normal=mn.getInterpolatedAttribute(o,a,c,l,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};mn.getNormal(ga,ba,xa,f.normal),u.face=f,u.barycoord=h}return u}var mi=class s extends Vt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Sn(l,3)),this.setAttribute("normal",new Sn(u,3)),this.setAttribute("uv",new Sn(h,2));function g(b,m,p,v,_,x,y,A,S,P,T){let M=x/S,R=y/P,L=x/2,I=y/2,N=A/2,E=S+1,k=P+1,H=0,B=0,Q=new D;for(let se=0;se<k;se++){let J=se*R-I;for(let me=0;me<E;me++){let ze=me*M-L;Q[b]=ze*v,Q[m]=J*_,Q[p]=N,l.push(Q.x,Q.y,Q.z),Q[b]=0,Q[m]=0,Q[p]=A>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(me/S),h.push(1-se/P),H+=1}}for(let se=0;se<P;se++)for(let J=0;J<S;J++){let me=f+J+E*se,ze=f+J+E*(se+1),Ve=f+(J+1)+E*(se+1),ie=f+(J+1)+E*se;c.push(me,ze,ie),c.push(ze,Ve,ie),B+=6}a.addGroup(d,B,T),d+=B,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Os(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function _n(s){let e={};for(let t=0;t<s.length;t++){let n=Os(s[t]);for(let i in n)e[i]=n[i]}return e}function og(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Cu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Hc={clone:Os,merge:_n},ag=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends Cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ag,this.fragmentShader=cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=og(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},_o=class extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ji=new D,mf=new We,gf=new We,At=class extends _o{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,mf,gf),t.subVectors(gf,mf)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ir=-90,sr=1,gr=class extends pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new At(ir,sr,e,t);i.layers=this.layers,this.add(i);let r=new At(ir,sr,e,t);r.layers=this.layers,this.add(r);let o=new At(ir,sr,e,t);o.layers=this.layers,this.add(o);let a=new At(ir,sr,e,t);a.layers=this.layers,this.add(a);let c=new At(ir,sr,e,t);c.layers=this.layers,this.add(c);let l=new At(ir,sr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},yo=class extends Zt{constructor(e=[],t=Ns,n,i,r,o,a,c,l,u){super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},br=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new yo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new mi(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:Vi});r.uniforms.tEquirect.value=t;let o=new Pt(i,r),a=t.minFilter;return t.minFilter===wn&&(t.minFilter=_t),new gr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},kt=class extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},lg={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),p=this._getHandJoint(l,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lg)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vo=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new je(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var _r=class extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},yr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Na,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Mn=new D,vr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ei(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ei(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ei(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ei(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var bf=new D,xf=new ct,_f=new ct,ug=new D,yf=new Ye,Ma=new D,ql=new xn,vf=new Ye,jl=new qn,Mo=class extends Pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=eu,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ut),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ma),this.boundingBox.expandByPoint(Ma)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ma),this.boundingSphere.expandByPoint(Ma)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ql.copy(this.boundingSphere),ql.applyMatrix4(i),e.ray.intersectsSphere(ql)!==!1&&(vf.copy(i).invert(),jl.copy(e.ray).applyMatrix4(vf),!(this.boundingBox!==null&&jl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,jl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===eu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===fd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;xf.fromBufferAttribute(i.attributes.skinIndex,e),_f.fromBufferAttribute(i.attributes.skinWeight,e),bf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=_f.getComponent(r);if(o!==0){let a=xf.getComponent(r);yf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(ug.copy(bf).applyMatrix4(yf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Mr=class extends pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},gi=class extends Zt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=cn,u=cn,h,f){super(null,o,a,c,l,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Mf=new Ye,hg=new Ye,So=class s{constructor(e=[],t=[]){this.uuid=ni(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:hg;Mf.multiplyMatrices(a,t[r]),Mf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new gi(t,e,e,Vn,jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Mr),this.bones.push(o),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Qi=class extends xt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rr=new Ye,Sf=new Ye,Sa=[],wf=new ut,fg=new Ye,oo=new Pt,ao=new xn,Rn=class extends Pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,fg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ut),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),wf.copy(e.boundingBox).applyMatrix4(rr),this.boundingBox.union(wf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),ao.copy(e.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(oo.geometry=this.geometry,oo.material=this.material,oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(n),e.ray.intersectsSphere(ao)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,rr),Sf.multiplyMatrices(n,rr),oo.matrixWorld=Sf,oo.raycast(e,Sa);for(let o=0,a=Sa.length;o<a;o++){let c=Sa[o];c.instanceId=r,c.object=this,t.push(c)}Sa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new gi(new Float32Array(i*this.count),i,this.count,ai,jn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yl=new D,dg=new D,pg=new it,Rt=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Yl.subVectors(n,t).cross(dg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Yl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pg.getNormalMatrix(e),i=this.coplanarPoint(Yl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},bs=new xn,mg=new We(.5,.5),wa=new D,Sr=class{constructor(e=new Rt,t=new Rt,n=new Rt,i=new Rt,r=new Rt,o=new Rt){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],b=r[9],m=r[10],p=r[11],v=r[12],_=r[13],x=r[14],y=r[15];if(i[0].setComponents(l-o,d-u,p-g,y-v).normalize(),i[1].setComponents(l+o,d+u,p+g,y+v).normalize(),i[2].setComponents(l+a,d+h,p+b,y+_).normalize(),i[3].setComponents(l-a,d-h,p-b,y-_).normalize(),n)i[4].setComponents(c,f,m,x).normalize(),i[5].setComponents(l-c,d-f,p-m,y-x).normalize();else if(i[4].setComponents(l-c,d-f,p-m,y-x).normalize(),t===ti)i[5].setComponents(l+c,d+f,p+m,y+x).normalize();else if(t===mo)i[5].setComponents(c,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);let t=mg.distanceTo(e.center);return bs.radius=.7071067811865476+t,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(wa.x=i.normal.x>0?e.max.x:e.min.x,wa.y=i.normal.y>0?e.max.y:e.min.y,wa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var wr=class extends Cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Oa=new D,Ba=new D,Tf=new Ye,co=new qn,Ta=new xn,Kl=new D,Af=new D,As=class extends pt{constructor(e=new Vt,t=new wr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Oa.fromBufferAttribute(t,i-1),Ba.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Oa.distanceTo(Ba);e.setAttribute("lineDistance",new Sn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(i),Ta.radius+=r,e.ray.intersectsSphere(Ta)===!1)return;Tf.copy(i).invert(),co.copy(e.ray).applyMatrix4(Tf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let b=d,m=g-1;b<m;b+=l){let p=u.getX(b),v=u.getX(b+1),_=Aa(this,e,co,c,p,v,b);_&&t.push(_)}if(this.isLineLoop){let b=u.getX(g-1),m=u.getX(d),p=Aa(this,e,co,c,b,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let b=d,m=g-1;b<m;b+=l){let p=Aa(this,e,co,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){let b=Aa(this,e,co,c,g-1,d,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Aa(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Oa.fromBufferAttribute(a,i),Ba.fromBufferAttribute(a,r),t.distanceSqToSegment(Oa,Ba,Kl,Af)>n)return;Kl.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Kl);if(!(l<e.near||l>e.far))return{distance:l,point:Af.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Ef=new D,Cf=new D,wo=class extends As{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Ef.fromBufferAttribute(t,i),Cf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ef.distanceTo(Cf);e.setAttribute("lineDistance",new Sn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},To=class extends As{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},es=class extends Cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rf=new Ye,nu=new qn,Ea=new xn,Ca=new D,Es=class extends pt{constructor(e=new Vt,t=new es){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(i),Ea.radius+=r,e.ray.intersectsSphere(Ea)===!1)return;Rf.copy(i).invert(),nu.copy(e.ray).applyMatrix4(Rf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,b=d;g<b;g++){let m=l.getX(g);Ca.fromBufferAttribute(h,m),Pf(Ca,m,c,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,b=d;g<b;g++)Ca.fromBufferAttribute(h,g),Pf(Ca,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pf(s,e,t,n,i,r,o){let a=nu.distanceSqToPoint(s);if(a<t){let c=new D;nu.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Cs=class extends Zt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ao=class extends Zt{constructor(e,t,n=ss,i,r,o,a=cn,c=cn,l,u=hr,h=1){if(u!==hr&&u!==Pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Eo=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ni=class s extends Vt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=e/a,f=t/c,d=[],g=[],b=[],m=[];for(let p=0;p<u;p++){let v=p*f-o;for(let _=0;_<l;_++){let x=_*h-r;g.push(x,-v,0),b.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let _=v+l*p,x=v+l*(p+1),y=v+1+l*(p+1),A=v+1+l*p;d.push(_,x,A),d.push(x,y,A)}this.setIndex(d),this.setAttribute("position",new Sn(g,3)),this.setAttribute("normal",new Sn(b,3)),this.setAttribute("uv",new Sn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Rs=class extends Cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Su,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pn=class extends Rs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new We(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ka=class extends Cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},za=class extends Cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ra(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function gg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function bg(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function If(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Pd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Ui=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Va=class extends Ui{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_s,endingEnd:_s}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ys:r=e,a=2*t-n;break;case fo:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ys:o=e,c=2*n-t;break;case fo:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),b=g*g,m=b*g,p=-f*m+2*f*b-f*g,v=(1+f)*m+(-1.5-2*f)*b+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*b+.5*g,x=d*m-d*b;for(let y=0;y!==a;++y)r[y]=p*o[u+y]+v*o[l+y]+_*o[c+y]+x*o[h+y];return r}},Co=class extends Ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Ha=class extends Ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},In=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ra(t,this.TimeBufferType),this.values=Ra(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ra(e.times,Array),values:Ra(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Va(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ss:t=this.InterpolantFactoryMethodDiscrete;break;case ws:t=this.InterpolantFactoryMethodLinear;break;case Ia:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ss;case this.InterpolantFactoryMethodLinear:return ws;case this.InterpolantFactoryMethodSmooth:return Ia}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&gg(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ia,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let b=t[h+g];if(b!==t[f+g]||b!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=ws;var Fi=class extends In{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Ss;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends In{constructor(e,t,n,i){super(e,t,n,i)}};Ro.prototype.ValueTypeName="color";var bi=class extends In{constructor(e,t,n,i){super(e,t,n,i)}};bi.prototype.ValueTypeName="number";var Ga=class extends Ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let u=l+a;l!==u;l+=4)zt.slerpFlat(r,0,o,l-a,o,l,c);return r}},xi=class extends In{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}};xi.prototype.ValueTypeName="quaternion";xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends In{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Ss;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends In{constructor(e,t,n,i){super(e,t,n,i)}};_i.prototype.ValueTypeName="vector";var Ps=class{constructor(e="",t=-1,n=[],i=Vc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ni(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(_g(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(In.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=bg(c);c=If(c,1,u),l=If(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new bi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,g,b){if(d.length!==0){let m=[],p=[];Pd(d,m,p,g),m.length!==0&&b.push(new h(f,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let b=0;b<f[g].morphTargets.length;b++)d[f[g].morphTargets[b]]=-1;for(let b in d){let m=[],p=[];for(let v=0;v!==f[g].morphTargets.length;++v){let _=f[g];m.push(_.time),p.push(_.morphTarget===b?1:0)}i.push(new bi(".morphTargetInfluence["+b+"]",m,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";n(_i,d+".position",f,"pos",i),n(xi,d+".quaternion",f,"rot",i),n(_i,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function xg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return bi;case"vector":case"vector2":case"vector3":case"vector4":return _i;case"color":return Ro;case"quaternion":return xi;case"bool":case"boolean":return Fi;case"string":return Oi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function _g(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=xg(s.type);if(s.times===void 0){let t=[],n=[];Pd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var pi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Wa=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ho=new Wa,yi=class{constructor(e){this.manager=e!==void 0?e:Ho,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};yi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ii={},iu=class extends Error{constructor(e,t){super(e),this.response=t}},Tr=class extends yi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=pi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ii[e]!==void 0){Ii[e].push({onLoad:t,onProgress:n,onError:i});return}Ii[e]=[],Ii[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Ii[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,b=0,m=new ReadableStream({start(p){v();function v(){h.read().then(({done:_,value:x})=>{if(_)p.close();else{b+=x.byteLength;let y=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:d});for(let A=0,S=u.length;A<S;A++){let P=u[A];P.onProgress&&P.onProgress(y)}p.enqueue(x),v()}},_=>{p.error(_)})}}});return new Response(m)}else throw new iu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{pi.add(`file:${e}`,l);let u=Ii[e];delete Ii[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=Ii[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ii[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var or=new WeakMap,Xa=class extends yi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=pi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=or.get(o);h===void 0&&(h=[],or.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=fr("img");function c(){u(),t&&t(this);let h=or.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}or.delete(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),pi.remove(`image:${e}`);let f=or.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}or.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),pi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ts=class extends yi{constructor(e){super(e)}load(e,t,n,i){let r=new Zt,o=new Xa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Is=class extends pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Po=class extends Is{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Zl=new Ye,Df=new D,Lf=new D,Io=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Df.setFromMatrixPosition(e.matrixWorld),t.position.copy(Df),Lf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lf),t.updateMatrixWorld(),Zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},su=class extends Io{constructor(){super(new At(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ts*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Do=class extends Is{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new su}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Nf=new Ye,lo=new D,Jl=new D,ru=class extends Io{constructor(){super(new At(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new We(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),lo.setFromMatrixPosition(e.matrixWorld),n.position.copy(lo),Jl.copy(n.position),Jl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Jl),n.updateMatrixWorld(),i.makeTranslation(-lo.x,-lo.y,-lo.z),Nf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nf,n.coordinateSystem,n.reversedDepth)}},Bi=class extends Is{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ru}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ds=class extends _o{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ou=class extends Io{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends Is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new ou}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ki=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var $l=new WeakMap,Lo=class extends yi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=pi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if($l.has(o)===!0)i&&i($l.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return pi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),$l.set(c,l),pi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});pi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var qa=class extends At{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ja=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){zt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;zt.multiplyQuaternionsFlat(e,o,e,t,e,n),zt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Ru="\\[\\]\\.:\\/",yg=new RegExp("["+Ru+"]","g"),Pu="[^"+Ru+"]",vg="[^"+Ru.replace("\\.","")+"]",Mg=/((?:WC+[\/:])*)/.source.replace("WC",Pu),Sg=/(WCOD+)?/.source.replace("WCOD",vg),wg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pu),Tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pu),Ag=new RegExp("^"+Mg+Sg+wg+Tg+"$"),Eg=["material","materials","bones","map"],au=class{constructor(e,t,n){let i=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yg,"")}static parseTrackName(e){let t=Ag.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Eg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=au;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ya=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:_s,endingEnd:_s};for(let l=0;l!==o;++l){let u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=pd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case gd:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case Vc:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===md;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===dd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=ys,i.endingEnd=ys):(e?i.endingStart=this.zeroSlopeAtStart?ys:_s:i.endingStart=fo,t?i.endingEnd=this.zeroSlopeAtEnd?ys:_s:i.endingEnd=fo)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},Cg=new Float32Array(1),No=class extends si{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){let f=i[h],d=f.name,g=u[d];if(g!==void 0)++g.referenceCount,o[h]=g;else{if(g=o[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,d));continue}let b=t&&t._propertyBindings[h].binding.parsedPath;g=new ja(yt.create(n,d,b),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,d),o[h]=g}a[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Co(new Float32Array(2),new Float32Array(2),1,Cg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?Ps.findByName(i,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Vc),c!==void 0){let h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let u=new Ya(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Ps.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Uf=new Ye,zi=class{constructor(e,t,n=0,i=1/0){this.ray=new qn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Uf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uf),this}intersectObject(e,t=!0,n=[]){return cu(e,this,n,t),n.sort(Ff),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)cu(e[i],this,n,t);return n.sort(Ff),n}};function Ff(s,e){return s.distance-e.distance}function cu(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)cu(r[o],e,t,!0)}}var Ar=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Of=new D,Pa=new D,ar=new D,cr=new D,Ql=new D,Rg=new D,Pg=new D,hn=class{constructor(e=new D,t=new D){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Of.subVectors(e,this.start),Pa.subVectors(this.end,this.start);let n=Pa.dot(Pa),r=Pa.dot(Of)/n;return t&&(r=Qe(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=Rg,n=Pg){let i=10000000000000001e-32,r,o,a=this.start,c=e.start,l=this.end,u=e.end;ar.subVectors(l,a),cr.subVectors(u,c),Ql.subVectors(a,c);let h=ar.dot(ar),f=cr.dot(cr),d=cr.dot(Ql);if(h<=i&&f<=i)return t.copy(a),n.copy(c),t.sub(n),t.dot(t);if(h<=i)r=0,o=d/f,o=Qe(o,0,1);else{let g=ar.dot(Ql);if(f<=i)o=0,r=Qe(-g/h,0,1);else{let b=ar.dot(cr),m=h*f-b*b;m!==0?r=Qe((b*d-g*f)/m,0,1):r=0,o=(b*r+d)/f,o<0?(o=0,r=Qe(-g/h,0,1)):o>1&&(o=1,r=Qe((b-g)/h,0,1))}}return t.copy(a).add(ar.multiplyScalar(r)),n.copy(c).add(cr.multiplyScalar(o)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Uo=class extends si{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Iu(s,e,t,n){let i=Ig(n);switch(t){case yu:return s*e;case ai:return s*e/i.components*i.byteLength;case uc:return s*e/i.components*i.byteLength;case Ir:return s*e*2/i.components*i.byteLength;case hc:return s*e*2/i.components*i.byteLength;case vu:return s*e*3/i.components*i.byteLength;case Vn:return s*e*4/i.components*i.byteLength;case fc:return s*e*4/i.components*i.byteLength;case Oo:case Bo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ko:case zo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case pc:case gc:return Math.max(s,16)*Math.max(e,8)/4;case dc:case mc:return Math.max(s,8)*Math.max(e,8)/2;case bc:case xc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case _c:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case yc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case vc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case wc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Cc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Lc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Nc:case Uc:case Fc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Oc:case Bc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case kc:case zc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ig(s){switch(s){case oi:case gu:return{byteLength:1,components:1};case Cr:case bu:case Dn:return{byteLength:2,components:1};case cc:case lc:return{byteLength:2,components:4};case ss:case ac:case jn:return{byteLength:4,components:1};case xu:case _u:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ep(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Dg(s){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],b=h[d];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++f,h[f]=b)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let b=h[d];s.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Lg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ng=`#ifdef USE_ALPHAHASH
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
#endif`,Ug=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Og=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kg=`#ifdef USE_AOMAP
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
#endif`,zg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vg=`#ifdef USE_BATCHING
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
#endif`,Hg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qg=`#ifdef USE_IRIDESCENCE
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
#endif`,jg=`#ifdef USE_BUMPMAP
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
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$g=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,n0=`#define PI 3.141592653589793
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
} // validated`,i0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,s0=`vec3 transformedNormal = objectNormal;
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
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l0="gl_FragColor = linearToOutputTexel( gl_FragColor );",u0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y0=`#ifdef USE_GRADIENTMAP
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
}`,v0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w0=`uniform bool receiveShadow;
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
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P0=`PhysicalMaterial material;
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
#endif`,I0=`struct PhysicalMaterial {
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
}`,D0=`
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
#endif`,L0=`#if defined( RE_IndirectDiffuse )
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H0=`#if defined( USE_POINTS_UV )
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
#endif`,G0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,j0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y0=`#ifdef USE_MORPHTARGETS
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
#endif`,K0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,J0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tb=`#ifdef USE_NORMALMAP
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
#endif`,nb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ib=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ob=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ab=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ub=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,db=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bb=`float getShadowMask() {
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
}`,xb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_b=`#ifdef USE_SKINNING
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
#endif`,yb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vb=`#ifdef USE_SKINNING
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
#endif`,Mb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ab=`#ifdef USE_TRANSMISSION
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
#endif`,Eb=`#ifdef USE_TRANSMISSION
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
#endif`,Cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ib=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Db=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lb=`uniform sampler2D t2D;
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
}`,Nb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ub=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ob=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bb=`#include <common>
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
}`,kb=`#if DEPTH_PACKING == 3200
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
}`,zb=`#define DISTANCE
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
}`,Vb=`#define DISTANCE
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
}`,Hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wb=`uniform float scale;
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
}`,Xb=`uniform vec3 diffuse;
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
}`,qb=`#include <common>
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
}`,jb=`uniform vec3 diffuse;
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
}`,Yb=`#define LAMBERT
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
}`,Kb=`#define LAMBERT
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
}`,Zb=`#define MATCAP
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
}`,Jb=`#define MATCAP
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
}`,$b=`#define NORMAL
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
}`,Qb=`#define NORMAL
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
}`,ex=`#define PHONG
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
}`,tx=`#define PHONG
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
}`,nx=`#define STANDARD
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
}`,ix=`#define STANDARD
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
}`,sx=`#define TOON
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
}`,rx=`#define TOON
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
}`,ox=`uniform float size;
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
}`,ax=`uniform vec3 diffuse;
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
}`,cx=`#include <common>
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
}`,lx=`uniform vec3 color;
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
}`,ux=`uniform float rotation;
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
}`,hx=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Lg,alphahash_pars_fragment:Ng,alphamap_fragment:Ug,alphamap_pars_fragment:Fg,alphatest_fragment:Og,alphatest_pars_fragment:Bg,aomap_fragment:kg,aomap_pars_fragment:zg,batching_pars_vertex:Vg,batching_vertex:Hg,begin_vertex:Gg,beginnormal_vertex:Wg,bsdfs:Xg,iridescence_fragment:qg,bumpmap_pars_fragment:jg,clipping_planes_fragment:Yg,clipping_planes_pars_fragment:Kg,clipping_planes_pars_vertex:Zg,clipping_planes_vertex:Jg,color_fragment:$g,color_pars_fragment:Qg,color_pars_vertex:e0,color_vertex:t0,common:n0,cube_uv_reflection_fragment:i0,defaultnormal_vertex:s0,displacementmap_pars_vertex:r0,displacementmap_vertex:o0,emissivemap_fragment:a0,emissivemap_pars_fragment:c0,colorspace_fragment:l0,colorspace_pars_fragment:u0,envmap_fragment:h0,envmap_common_pars_fragment:f0,envmap_pars_fragment:d0,envmap_pars_vertex:p0,envmap_physical_pars_fragment:T0,envmap_vertex:m0,fog_vertex:g0,fog_pars_vertex:b0,fog_fragment:x0,fog_pars_fragment:_0,gradientmap_pars_fragment:y0,lightmap_pars_fragment:v0,lights_lambert_fragment:M0,lights_lambert_pars_fragment:S0,lights_pars_begin:w0,lights_toon_fragment:A0,lights_toon_pars_fragment:E0,lights_phong_fragment:C0,lights_phong_pars_fragment:R0,lights_physical_fragment:P0,lights_physical_pars_fragment:I0,lights_fragment_begin:D0,lights_fragment_maps:L0,lights_fragment_end:N0,logdepthbuf_fragment:U0,logdepthbuf_pars_fragment:F0,logdepthbuf_pars_vertex:O0,logdepthbuf_vertex:B0,map_fragment:k0,map_pars_fragment:z0,map_particle_fragment:V0,map_particle_pars_fragment:H0,metalnessmap_fragment:G0,metalnessmap_pars_fragment:W0,morphinstance_vertex:X0,morphcolor_vertex:q0,morphnormal_vertex:j0,morphtarget_pars_vertex:Y0,morphtarget_vertex:K0,normal_fragment_begin:Z0,normal_fragment_maps:J0,normal_pars_fragment:$0,normal_pars_vertex:Q0,normal_vertex:eb,normalmap_pars_fragment:tb,clearcoat_normal_fragment_begin:nb,clearcoat_normal_fragment_maps:ib,clearcoat_pars_fragment:sb,iridescence_pars_fragment:rb,opaque_fragment:ob,packing:ab,premultiplied_alpha_fragment:cb,project_vertex:lb,dithering_fragment:ub,dithering_pars_fragment:hb,roughnessmap_fragment:fb,roughnessmap_pars_fragment:db,shadowmap_pars_fragment:pb,shadowmap_pars_vertex:mb,shadowmap_vertex:gb,shadowmask_pars_fragment:bb,skinbase_vertex:xb,skinning_pars_vertex:_b,skinning_vertex:yb,skinnormal_vertex:vb,specularmap_fragment:Mb,specularmap_pars_fragment:Sb,tonemapping_fragment:wb,tonemapping_pars_fragment:Tb,transmission_fragment:Ab,transmission_pars_fragment:Eb,uv_pars_fragment:Cb,uv_pars_vertex:Rb,uv_vertex:Pb,worldpos_vertex:Ib,background_vert:Db,background_frag:Lb,backgroundCube_vert:Nb,backgroundCube_frag:Ub,cube_vert:Fb,cube_frag:Ob,depth_vert:Bb,depth_frag:kb,distanceRGBA_vert:zb,distanceRGBA_frag:Vb,equirect_vert:Hb,equirect_frag:Gb,linedashed_vert:Wb,linedashed_frag:Xb,meshbasic_vert:qb,meshbasic_frag:jb,meshlambert_vert:Yb,meshlambert_frag:Kb,meshmatcap_vert:Zb,meshmatcap_frag:Jb,meshnormal_vert:$b,meshnormal_frag:Qb,meshphong_vert:ex,meshphong_frag:tx,meshphysical_vert:nx,meshphysical_frag:ix,meshtoon_vert:sx,meshtoon_frag:rx,points_vert:ox,points_frag:ax,shadow_vert:cx,shadow_frag:lx,sprite_vert:ux,sprite_frag:hx},Le={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Mi={basic:{uniforms:_n([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:_n([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new je(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:_n([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:_n([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:_n([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new je(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:_n([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:_n([Le.points,Le.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:_n([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:_n([Le.common,Le.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:_n([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:_n([Le.sprite,Le.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:_n([Le.common,Le.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:_n([Le.lights,Le.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Mi.physical={uniforms:_n([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Gc={r:0,b:0,g:0},Bs=new ri,fx=new Ye;function dx(s,e,t,n,i,r,o){let a=new je(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function b(_){let x=!1,y=g(_);y===null?p(a,c):y&&y.isColor&&(p(y,1),x=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,x){let y=g(x);y&&(y.isCubeTexture||y.mapping===Fo)?(u===void 0&&(u=new Pt(new mi(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Os(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,S,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Bs.copy(x.backgroundRotation),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(fx.makeRotationFromEuler(Bs)),u.material.toneMapped=at.getTransfer(y.colorSpace)!==bt,(h!==y||f!==y.version||d!==s.toneMapping)&&(u.material.needsUpdate=!0,h=y,f=y.version,d=s.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Pt(new Ni(2,2),new zn({name:"BackgroundMaterial",uniforms:Os(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=at.getTransfer(y.colorSpace)!==bt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,d=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,x){_.getRGB(Gc,Cu(s)),n.buffers.color.setClear(Gc.r,Gc.g,Gc.b,x,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:b,addToRenderList:m,dispose:v}}function px(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(M,R,L,I,N){let E=!1,k=h(I,L,R);r!==k&&(r=k,l(r.object)),E=d(M,I,L,N),E&&g(M,I,L,N),N!==null&&e.update(N,s.ELEMENT_ARRAY_BUFFER),(E||o)&&(o=!1,x(M,R,L,I),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function u(M){return s.deleteVertexArray(M)}function h(M,R,L){let I=L.wireframe===!0,N=n[M.id];N===void 0&&(N={},n[M.id]=N);let E=N[R.id];E===void 0&&(E={},N[R.id]=E);let k=E[I];return k===void 0&&(k=f(c()),E[I]=k),k}function f(M){let R=[],L=[],I=[];for(let N=0;N<t;N++)R[N]=0,L[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:I,object:M,attributes:{},index:null}}function d(M,R,L,I){let N=r.attributes,E=R.attributes,k=0,H=L.getAttributes();for(let B in H)if(H[B].location>=0){let se=N[B],J=E[B];if(J===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),se===void 0||se.attribute!==J||J&&se.data!==J.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function g(M,R,L,I){let N={},E=R.attributes,k=0,H=L.getAttributes();for(let B in H)if(H[B].location>=0){let se=E[B];se===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(se=M.instanceColor));let J={};J.attribute=se,se&&se.data&&(J.data=se.data),N[B]=J,k++}r.attributes=N,r.attributesNum=k,r.index=I}function b(){let M=r.newAttributes;for(let R=0,L=M.length;R<L;R++)M[R]=0}function m(M){p(M,0)}function p(M,R){let L=r.newAttributes,I=r.enabledAttributes,N=r.attributeDivisors;L[M]=1,I[M]===0&&(s.enableVertexAttribArray(M),I[M]=1),N[M]!==R&&(s.vertexAttribDivisor(M,R),N[M]=R)}function v(){let M=r.newAttributes,R=r.enabledAttributes;for(let L=0,I=R.length;L<I;L++)R[L]!==M[L]&&(s.disableVertexAttribArray(L),R[L]=0)}function _(M,R,L,I,N,E,k){k===!0?s.vertexAttribIPointer(M,R,L,N,E):s.vertexAttribPointer(M,R,L,I,N,E)}function x(M,R,L,I){b();let N=I.attributes,E=L.getAttributes(),k=R.defaultAttributeValues;for(let H in E){let B=E[H];if(B.location>=0){let Q=N[H];if(Q===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){let se=Q.normalized,J=Q.itemSize,me=e.get(Q);if(me===void 0)continue;let ze=me.buffer,Ve=me.type,ie=me.bytesPerElement,j=Ve===s.INT||Ve===s.UNSIGNED_INT||Q.gpuType===ac;if(Q.isInterleavedBufferAttribute){let K=Q.data,le=K.stride,Ce=Q.offset;if(K.isInstancedInterleavedBuffer){for(let ue=0;ue<B.locationSize;ue++)p(B.location+ue,K.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ue=0;ue<B.locationSize;ue++)m(B.location+ue);s.bindBuffer(s.ARRAY_BUFFER,ze);for(let ue=0;ue<B.locationSize;ue++)_(B.location+ue,J/B.locationSize,Ve,se,le*ie,(Ce+J/B.locationSize*ue)*ie,j)}else{if(Q.isInstancedBufferAttribute){for(let K=0;K<B.locationSize;K++)p(B.location+K,Q.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let K=0;K<B.locationSize;K++)m(B.location+K);s.bindBuffer(s.ARRAY_BUFFER,ze);for(let K=0;K<B.locationSize;K++)_(B.location+K,J/B.locationSize,Ve,se,J*ie,J/B.locationSize*K*ie,j)}}else if(k!==void 0){let se=k[H];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(B.location,se);break;case 3:s.vertexAttrib3fv(B.location,se);break;case 4:s.vertexAttrib4fv(B.location,se);break;default:s.vertexAttrib1fv(B.location,se)}}}}v()}function y(){P();for(let M in n){let R=n[M];for(let L in R){let I=R[L];for(let N in I)u(I[N].object),delete I[N];delete R[L]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;let R=n[M.id];for(let L in R){let I=R[L];for(let N in I)u(I[N].object),delete I[N];delete R[L]}delete n[M.id]}function S(M){for(let R in n){let L=n[R];if(L[M.id]===void 0)continue;let I=L[M.id];for(let N in I)u(I[N].object),delete I[N];delete L[M.id]}}function P(){T(),o=!0,r!==i&&(r=i,l(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:T,dispose:y,releaseStatesOfGeometry:A,releaseStatesOfProgram:S,initAttributes:b,enableAttribute:m,disableUnusedAttributes:v}}function mx(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let b=0;b<h;b++)g+=u[b]*f[b];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function gx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==Vn&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let P=S===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==oi&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==jn&&!P)}function c(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:y,maxSamples:A}}function bx(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Rt,a=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,b=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?u(null):l();else{let v=r?0:n,_=v*4,x=p.clippingState||null;c.value=x,x=u(g,f,_,d);for(let y=0;y!==_;++y)x[y]=t[y];p.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let b=h!==null?h.length:0,m=null;if(b!==0){if(m=c.value,g!==!0||m===null){let p=d+b*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,x=d;_!==b;++_,x+=4)o.copy(h[_]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function xx(s){let e=new WeakMap;function t(o,a){return a===sc?o.mapping=Ns:a===rc&&(o.mapping=Us),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===sc||a===rc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new br(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Nr=4,Id=[.125,.215,.35,.446,.526,.582],Vs=20,Du=new Ds,Dd=new je,Lu=null,Nu=0,Uu=0,Fu=!1,zs=(1+Math.sqrt(5))/2,Lr=1/zs,Ld=[new D(-zs,Lr,0),new D(zs,Lr,0),new D(-Lr,0,zs),new D(Lr,0,zs),new D(0,zs,-Lr),new D(0,zs,Lr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],_x=new D,Fr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=_x}=r;Lu=this._renderer.getRenderTarget(),Nu=this._renderer.getActiveCubeFace(),Uu=this._renderer.getActiveMipmapLevel(),Fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ud(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lu,Nu,Uu),this._renderer.xr.enabled=Fu,e.scissorTest=!1,Wc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ns||e.mapping===Us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lu=this._renderer.getRenderTarget(),Nu=this._renderer.getActiveCubeFace(),Uu=this._renderer.getActiveMipmapLevel(),Fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_t,minFilter:_t,generateMipmaps:!1,type:Dn,format:Vn,colorSpace:ln,depthBuffer:!1},i=Nd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yx(r)),this._blurMaterial=vx(r,e,t)}return i}_compileMaterial(e){let t=new Pt(this._lodPlanes[0],e);this._renderer.compile(t,Du)}_sceneToCubeUV(e,t,n,i,r){let c=new At(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Dd),h.toneMapping=Hi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let b=new un({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),m=new Pt(new mi,b),p=!1,v=e.background;v?v.isColor&&(b.color.copy(v),e.background=null,p=!0):(b.color.copy(Dd),p=!0);for(let _=0;_<6;_++){let x=_%3;x===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[_],r.y,r.z)):x===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[_]));let y=this._cubeSize;Wc(i,x*y,_>2?y:0,y,y),h.setRenderTarget(i),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ns||e.mapping===Us;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ud());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Wc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Du)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ld[(i-r-1)%Ld.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Pt(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Vs-1),b=r/g,m=isFinite(r)?1+Math.floor(u*b):Vs;m>Vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vs}`);let p=[],v=0;for(let S=0;S<Vs;++S){let P=S/b,T=Math.exp(-P*P/2);p.push(T),S===0?v+=T:S<m&&(v+=2*T)}for(let S=0;S<p.length;S++)p[S]=p[S]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let x=this._sizeLods[i],y=3*x*(i>_-Nr?i-_+Nr:0),A=4*(this._cubeSize-x);Wc(t,y,A,3*x,2*x),c.setRenderTarget(t),c.render(h,Du)}};function yx(s){let e=[],t=[],n=[],i=s,r=s-Nr+1+Id.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Nr?c=Id[o-s+Nr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,b=3,m=2,p=1,v=new Float32Array(b*g*d),_=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let A=0;A<d;A++){let S=A%3*2/3-1,P=A>2?0:-1,T=[S,P,0,S+2/3,P,0,S+2/3,P+1,0,S,P,0,S+2/3,P+1,0,S,P+1,0];v.set(T,b*g*A),_.set(f,m*g*A);let M=[A,A,A,A,A,A];x.set(M,p*g*A)}let y=new Vt;y.setAttribute("position",new xt(v,b)),y.setAttribute("uv",new xt(_,m)),y.setAttribute("faceIndex",new xt(x,p)),e.push(y),i>Nr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Nd(s,e,t){let n=new bn(s,e,t);return n.texture.mapping=Fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function vx(s,e,t){let n=new Float32Array(Vs),i=new D(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:Vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:qu(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Ud(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qu(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Fd(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function qu(){return`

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
	`}function Mx(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===sc||c===rc,u=c===Ns||c===Us;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Fr(s)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new Fr(s)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Sx(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&dr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function wx(s,e,t,n){let i={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,g=h.attributes.position,b=0;if(d!==null){let v=d.array;b=d.version;for(let _=0,x=v.length;_<x;_+=3){let y=v[_+0],A=v[_+1],S=v[_+2];f.push(y,A,A,S,S,y)}}else if(g!==void 0){let v=g.array;b=g.version;for(let _=0,x=v.length/3-1;_<x;_+=3){let y=_+0,A=_+1,S=_+2;f.push(y,A,A,S,S,y)}}else return;let m=new(Eu(f)?xo:bo)(f,1);m.version=b;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Tx(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,b){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],b[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,b,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*b[v];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Ax(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Ex(s,e,t){let n=new WeakMap,i=new ct;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let T=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),b===!0&&(_=3);let x=a.attributes.position.count*_,y=1;x>e.maxTextureSize&&(y=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*y*4*h),S=new go(A,x,y,h);S.type=jn,S.needsUpdate=!0;let P=_*4;for(let M=0;M<h;M++){let R=m[M],L=p[M],I=v[M],N=x*y*4*M;for(let E=0;E<R.count;E++){let k=E*P;d===!0&&(i.fromBufferAttribute(R,E),A[N+k+0]=i.x,A[N+k+1]=i.y,A[N+k+2]=i.z,A[N+k+3]=0),g===!0&&(i.fromBufferAttribute(L,E),A[N+k+4]=i.x,A[N+k+5]=i.y,A[N+k+6]=i.z,A[N+k+7]=0),b===!0&&(i.fromBufferAttribute(I,E),A[N+k+8]=i.x,A[N+k+9]=i.y,A[N+k+10]=i.z,A[N+k+11]=I.itemSize===4?i.w:1)}}f={count:h,texture:S,size:new We(x,y)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let b=0;b<l.length;b++)d+=l[b];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Cx(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return h}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var tp=new Zt,Od=new Ao(1,1),np=new go,ip=new Li,sp=new yo,Bd=[],kd=[],zd=new Float32Array(16),Vd=new Float32Array(9),Hd=new Float32Array(4);function Or(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Bd[i];if(r===void 0&&(r=new Float32Array(i),Bd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function $t(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Qt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Yc(s,e){let t=kd[e];t===void 0&&(t=new Int32Array(e),kd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Rx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Px(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2fv(this.addr,e),Qt(t,e)}}function Ix(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;s.uniform3fv(this.addr,e),Qt(t,e)}}function Dx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4fv(this.addr,e),Qt(t,e)}}function Lx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,n))return;Hd.set(n),s.uniformMatrix2fv(this.addr,!1,Hd),Qt(t,n)}}function Nx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,n))return;Vd.set(n),s.uniformMatrix3fv(this.addr,!1,Vd),Qt(t,n)}}function Ux(s,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,n))return;zd.set(n),s.uniformMatrix4fv(this.addr,!1,zd),Qt(t,n)}}function Fx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Ox(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2iv(this.addr,e),Qt(t,e)}}function Bx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;s.uniform3iv(this.addr,e),Qt(t,e)}}function kx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4iv(this.addr,e),Qt(t,e)}}function zx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Vx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2uiv(this.addr,e),Qt(t,e)}}function Hx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;s.uniform3uiv(this.addr,e),Qt(t,e)}}function Gx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4uiv(this.addr,e),Qt(t,e)}}function Wx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Od.compareFunction=wu,r=Od):r=tp,t.setTexture2D(e||r,i)}function Xx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ip,i)}function qx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||sp,i)}function jx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||np,i)}function Yx(s){switch(s){case 5126:return Rx;case 35664:return Px;case 35665:return Ix;case 35666:return Dx;case 35674:return Lx;case 35675:return Nx;case 35676:return Ux;case 5124:case 35670:return Fx;case 35667:case 35671:return Ox;case 35668:case 35672:return Bx;case 35669:case 35673:return kx;case 5125:return zx;case 36294:return Vx;case 36295:return Hx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return qx;case 36289:case 36303:case 36311:case 36292:return jx}}function Kx(s,e){s.uniform1fv(this.addr,e)}function Zx(s,e){let t=Or(e,this.size,2);s.uniform2fv(this.addr,t)}function Jx(s,e){let t=Or(e,this.size,3);s.uniform3fv(this.addr,t)}function $x(s,e){let t=Or(e,this.size,4);s.uniform4fv(this.addr,t)}function Qx(s,e){let t=Or(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function e_(s,e){let t=Or(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function t_(s,e){let t=Or(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function n_(s,e){s.uniform1iv(this.addr,e)}function i_(s,e){s.uniform2iv(this.addr,e)}function s_(s,e){s.uniform3iv(this.addr,e)}function r_(s,e){s.uniform4iv(this.addr,e)}function o_(s,e){s.uniform1uiv(this.addr,e)}function a_(s,e){s.uniform2uiv(this.addr,e)}function c_(s,e){s.uniform3uiv(this.addr,e)}function l_(s,e){s.uniform4uiv(this.addr,e)}function u_(s,e,t){let n=this.cache,i=e.length,r=Yc(t,i);$t(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||tp,r[o])}function h_(s,e,t){let n=this.cache,i=e.length,r=Yc(t,i);$t(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||ip,r[o])}function f_(s,e,t){let n=this.cache,i=e.length,r=Yc(t,i);$t(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||sp,r[o])}function d_(s,e,t){let n=this.cache,i=e.length,r=Yc(t,i);$t(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||np,r[o])}function p_(s){switch(s){case 5126:return Kx;case 35664:return Zx;case 35665:return Jx;case 35666:return $x;case 35674:return Qx;case 35675:return e_;case 35676:return t_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return o_;case 36294:return a_;case 36295:return c_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return d_}}var Bu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yx(t.type)}},ku=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p_(t.type)}},zu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Ou=/(\w+)(\])?(\[|\.)?/g;function Gd(s,e){s.seq.push(e),s.map[e.id]=e}function m_(s,e,t){let n=s.name,i=n.length;for(Ou.lastIndex=0;;){let r=Ou.exec(n),o=Ou.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Gd(t,l===void 0?new Bu(a,s,e):new ku(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new zu(a),Gd(t,h)),t=h}}}var Ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);m_(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Wd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var g_=37297,b_=0;function x_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Xd=new it;function __(s){at._getMatrix(Xd,at.workingColorSpace,s);let e=`mat3( ${Xd.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(s)){case po:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function qd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+x_(s.getShaderSource(e),a)}else return r}function y_(s,e){let t=__(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function v_(s,e){let t;switch(e){case od:t="Linear";break;case ad:t="Reinhard";break;case cd:t="Cineon";break;case ld:t="ACESFilmic";break;case ic:t="AgX";break;case hd:t="Neutral";break;case ud:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xc=new D;function M_(){at.getLuminanceCoefficients(Xc);let s=Xc.x.toFixed(4),e=Xc.y.toFixed(4),t=Xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Go).join(`
`)}function w_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function T_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Go(s){return s!==""}function jd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var A_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vu(s){return s.replace(A_,C_)}var E_=new Map;function C_(s,e){let t=st[e];if(t===void 0){let n=E_.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Vu(t)}var R_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kd(s){return s.replace(R_,P_)}function P_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Zd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function I_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===uu?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ka?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function D_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ns:case Us:e="ENVMAP_TYPE_CUBE";break;case Fo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function L_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Us:e="ENVMAP_MODE_REFRACTION";break}return e}function N_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case pu:e="ENVMAP_BLENDING_MULTIPLY";break;case sd:e="ENVMAP_BLENDING_MIX";break;case rd:e="ENVMAP_BLENDING_ADD";break}return e}function U_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function F_(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=I_(t),l=D_(t),u=L_(t),h=N_(t),f=U_(t),d=S_(t),g=w_(r),b=i.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Go).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Go).join(`
`),p.length>0&&(p+=`
`)):(m=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Go).join(`
`),p=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?st.tonemapping_pars_fragment:"",t.toneMapping!==Hi?v_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,y_("linearToOutputTexel",t.outputColorSpace),M_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Go).join(`
`)),o=Vu(o),o=jd(o,t),o=Yd(o,t),a=Vu(a),a=jd(a,t),a=Yd(a,t),o=Kd(o),a=Kd(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=v+m+o,x=v+p+a,y=Wd(i,i.VERTEX_SHADER,_),A=Wd(i,i.FRAGMENT_SHADER,x);i.attachShader(b,y),i.attachShader(b,A),t.index0AttributeName!==void 0?i.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(b,0,"position"),i.linkProgram(b);function S(R){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(b)||"",I=i.getShaderInfoLog(y)||"",N=i.getShaderInfoLog(A)||"",E=L.trim(),k=I.trim(),H=N.trim(),B=!0,Q=!0;if(i.getProgramParameter(b,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,b,y,A);else{let se=qd(i,y,"vertex"),J=qd(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(b,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+E+`
`+se+`
`+J)}else E!==""?console.warn("THREE.WebGLProgram: Program Info Log:",E):(k===""||H==="")&&(Q=!1);Q&&(R.diagnostics={runnable:B,programLog:E,vertexShader:{log:k,prefix:m},fragmentShader:{log:H,prefix:p}})}i.deleteShader(y),i.deleteShader(A),P=new Ur(i,b),T=T_(i,b)}let P;this.getUniforms=function(){return P===void 0&&S(this),P};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(b,g_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=b_++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=y,this.fragmentShader=A,this}var O_=0,Hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gu(e),t.set(e,n)),n}},Gu=class{constructor(e){this.id=O_++,this.code=e,this.usedTimes=0}};function B_(s,e,t,n,i,r,o){let a=new mr,c=new Hu,l=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,M,R,L,I){let N=L.fog,E=I.geometry,k=T.isMeshStandardMaterial?L.environment:null,H=(T.isMeshStandardMaterial?t:e).get(T.envMap||k),B=H&&H.mapping===Fo?H.image.height:null,Q=g[T.type];T.precision!==null&&(d=i.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));let se=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,J=se!==void 0?se.length:0,me=0;E.morphAttributes.position!==void 0&&(me=1),E.morphAttributes.normal!==void 0&&(me=2),E.morphAttributes.color!==void 0&&(me=3);let ze,Ve,ie,j;if(Q){let Se=Mi[Q];ze=Se.vertexShader,Ve=Se.fragmentShader}else ze=T.vertexShader,Ve=T.fragmentShader,c.update(T),ie=c.getVertexShaderID(T),j=c.getFragmentShaderID(T);let K=s.getRenderTarget(),le=s.state.buffers.depth.getReversed(),Ce=I.isInstancedMesh===!0,ue=I.isBatchedMesh===!0,He=!!T.map,Ae=!!T.matcap,z=!!H,Ee=!!T.aoMap,Be=!!T.lightMap,Re=!!T.bumpMap,ce=!!T.normalMap,Ke=!!T.displacementMap,be=!!T.emissiveMap,Ue=!!T.metalnessMap,nt=!!T.roughnessMap,Je=T.anisotropy>0,F=T.clearcoat>0,C=T.dispersion>0,q=T.iridescence>0,ne=T.sheen>0,oe=T.transmission>0,te=Je&&!!T.anisotropyMap,De=F&&!!T.clearcoatMap,de=F&&!!T.clearcoatNormalMap,we=F&&!!T.clearcoatRoughnessMap,Ne=q&&!!T.iridescenceMap,fe=q&&!!T.iridescenceThicknessMap,Me=ne&&!!T.sheenColorMap,Xe=ne&&!!T.sheenRoughnessMap,Y=!!T.specularMap,$=!!T.specularColorMap,ye=!!T.specularIntensityMap,V=oe&&!!T.transmissionMap,he=oe&&!!T.thicknessMap,ge=!!T.gradientMap,xe=!!T.alphaMap,pe=T.alphaTest>0,ae=!!T.alphaHash,Fe=!!T.extensions,Z=Hi;T.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Z=s.toneMapping);let Te={shaderID:Q,shaderType:T.type,shaderName:T.name,vertexShader:ze,fragmentShader:Ve,defines:T.defines,customVertexShaderID:ie,customFragmentShaderID:j,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:ue,batchingColor:ue&&I._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&I.instanceColor!==null,instancingMorph:Ce&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?s.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ln,alphaToCoverage:!!T.alphaToCoverage,map:He,matcap:Ae,envMap:z,envMapMode:z&&H.mapping,envMapCubeUVHeight:B,aoMap:Ee,lightMap:Be,bumpMap:Re,normalMap:ce,displacementMap:f&&Ke,emissiveMap:be,normalMapObjectSpace:ce&&T.normalMapType===_d,normalMapTangentSpace:ce&&T.normalMapType===Su,metalnessMap:Ue,roughnessMap:nt,anisotropy:Je,anisotropyMap:te,clearcoat:F,clearcoatMap:De,clearcoatNormalMap:de,clearcoatRoughnessMap:we,dispersion:C,iridescence:q,iridescenceMap:Ne,iridescenceThicknessMap:fe,sheen:ne,sheenColorMap:Me,sheenRoughnessMap:Xe,specularMap:Y,specularColorMap:$,specularIntensityMap:ye,transmission:oe,transmissionMap:V,thicknessMap:he,gradientMap:ge,opaque:T.transparent===!1&&T.blending===vs&&T.alphaToCoverage===!1,alphaMap:xe,alphaTest:pe,alphaHash:ae,combine:T.combine,mapUv:He&&b(T.map.channel),aoMapUv:Ee&&b(T.aoMap.channel),lightMapUv:Be&&b(T.lightMap.channel),bumpMapUv:Re&&b(T.bumpMap.channel),normalMapUv:ce&&b(T.normalMap.channel),displacementMapUv:Ke&&b(T.displacementMap.channel),emissiveMapUv:be&&b(T.emissiveMap.channel),metalnessMapUv:Ue&&b(T.metalnessMap.channel),roughnessMapUv:nt&&b(T.roughnessMap.channel),anisotropyMapUv:te&&b(T.anisotropyMap.channel),clearcoatMapUv:De&&b(T.clearcoatMap.channel),clearcoatNormalMapUv:de&&b(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&b(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&b(T.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&b(T.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&b(T.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&b(T.sheenRoughnessMap.channel),specularMapUv:Y&&b(T.specularMap.channel),specularColorMapUv:$&&b(T.specularColorMap.channel),specularIntensityMapUv:ye&&b(T.specularIntensityMap.channel),transmissionMapUv:V&&b(T.transmissionMap.channel),thicknessMapUv:he&&b(T.thicknessMap.channel),alphaMapUv:xe&&b(T.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(ce||Je),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!E.attributes.uv&&(He||xe),fog:!!N,useFog:T.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:le,skinning:I.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:me,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Z,decodeVideoTexture:He&&T.map.isVideoTexture===!0&&at.getTransfer(T.map.colorSpace)===bt,decodeVideoTextureEmissive:be&&T.emissiveMap.isVideoTexture===!0&&at.getTransfer(T.emissiveMap.colorSpace)===bt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Ft,flipSided:T.side===Jt,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Fe&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&T.extensions.multiDraw===!0||ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function p(T){let M=[];if(T.shaderID?M.push(T.shaderID):(M.push(T.customVertexShaderID),M.push(T.customFragmentShaderID)),T.defines!==void 0)for(let R in T.defines)M.push(R),M.push(T.defines[R]);return T.isRawShaderMaterial===!1&&(v(M,T),_(M,T),M.push(s.outputColorSpace)),M.push(T.customProgramCacheKey),M.join()}function v(T,M){T.push(M.precision),T.push(M.outputColorSpace),T.push(M.envMapMode),T.push(M.envMapCubeUVHeight),T.push(M.mapUv),T.push(M.alphaMapUv),T.push(M.lightMapUv),T.push(M.aoMapUv),T.push(M.bumpMapUv),T.push(M.normalMapUv),T.push(M.displacementMapUv),T.push(M.emissiveMapUv),T.push(M.metalnessMapUv),T.push(M.roughnessMapUv),T.push(M.anisotropyMapUv),T.push(M.clearcoatMapUv),T.push(M.clearcoatNormalMapUv),T.push(M.clearcoatRoughnessMapUv),T.push(M.iridescenceMapUv),T.push(M.iridescenceThicknessMapUv),T.push(M.sheenColorMapUv),T.push(M.sheenRoughnessMapUv),T.push(M.specularMapUv),T.push(M.specularColorMapUv),T.push(M.specularIntensityMapUv),T.push(M.transmissionMapUv),T.push(M.thicknessMapUv),T.push(M.combine),T.push(M.fogExp2),T.push(M.sizeAttenuation),T.push(M.morphTargetsCount),T.push(M.morphAttributeCount),T.push(M.numDirLights),T.push(M.numPointLights),T.push(M.numSpotLights),T.push(M.numSpotLightMaps),T.push(M.numHemiLights),T.push(M.numRectAreaLights),T.push(M.numDirLightShadows),T.push(M.numPointLightShadows),T.push(M.numSpotLightShadows),T.push(M.numSpotLightShadowsWithMaps),T.push(M.numLightProbes),T.push(M.shadowMapType),T.push(M.toneMapping),T.push(M.numClippingPlanes),T.push(M.numClipIntersection),T.push(M.depthPacking)}function _(T,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),T.push(a.mask)}function x(T){let M=g[T.type],R;if(M){let L=Mi[M];R=Hc.clone(L.uniforms)}else R=T.uniforms;return R}function y(T,M){let R;for(let L=0,I=u.length;L<I;L++){let N=u[L];if(N.cacheKey===M){R=N,++R.usedTimes;break}}return R===void 0&&(R=new F_(s,M,T,r),u.push(R)),R}function A(T){if(--T.usedTimes===0){let M=u.indexOf(T);u[M]=u[u.length-1],u.pop(),T.destroy()}}function S(T){c.remove(T)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:y,releaseProgram:A,releaseShaderCache:S,programs:u,dispose:P}}function k_(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function z_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Jd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function $d(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,d,g,b,m){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:b,group:m},s[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=b,p.group=m),e++,p}function a(h,f,d,g,b,m){let p=o(h,f,d,g,b,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(h,f,d,g,b,m){let p=o(h,f,d,g,b,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||z_),n.length>1&&n.sort(f||Jd),i.length>1&&i.sort(f||Jd)}function u(){for(let h=e,f=s.length;h<f;h++){let d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function V_(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new $d,s.set(n,[o])):i>=r.length?(o=new $d,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function H_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new je};break;case"SpotLight":t={position:new D,direction:new D,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new D,halfWidth:new D,halfHeight:new D};break}return s[e.id]=t,t}}}function G_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var W_=0;function X_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function q_(s){let e=new H_,t=G_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let i=new D,r=new Ye,o=new Ye;function a(l){let u=0,h=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,g=0,b=0,m=0,p=0,v=0,_=0,x=0,y=0,A=0,S=0;l.sort(X_);for(let T=0,M=l.length;T<M;T++){let R=l[T],L=R.color,I=R.intensity,N=R.distance,E=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=L.r*I,h+=L.g*I,f+=L.b*I;else if(R.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(R.sh.coefficients[k],I);S++}else if(R.isDirectionalLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let H=R.shadow,B=t.get(R);B.shadowIntensity=H.intensity,B.shadowBias=H.bias,B.shadowNormalBias=H.normalBias,B.shadowRadius=H.radius,B.shadowMapSize=H.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=E,n.directionalShadowMatrix[d]=R.shadow.matrix,v++}n.directional[d]=k,d++}else if(R.isSpotLight){let k=e.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(L).multiplyScalar(I),k.distance=N,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,n.spot[b]=k;let H=R.shadow;if(R.map&&(n.spotLightMap[y]=R.map,y++,H.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[b]=H.matrix,R.castShadow){let B=t.get(R);B.shadowIntensity=H.intensity,B.shadowBias=H.bias,B.shadowNormalBias=H.normalBias,B.shadowRadius=H.radius,B.shadowMapSize=H.mapSize,n.spotShadow[b]=B,n.spotShadowMap[b]=E,x++}b++}else if(R.isRectAreaLight){let k=e.get(R);k.color.copy(L).multiplyScalar(I),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=k,m++}else if(R.isPointLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let H=R.shadow,B=t.get(R);B.shadowIntensity=H.intensity,B.shadowBias=H.bias,B.shadowNormalBias=H.normalBias,B.shadowRadius=H.radius,B.shadowMapSize=H.mapSize,B.shadowCameraNear=H.camera.near,B.shadowCameraFar=H.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=E,n.pointShadowMatrix[g]=R.shadow.matrix,_++}n.point[g]=k,g++}else if(R.isHemisphereLight){let k=e.get(R);k.skyColor.copy(R.color).multiplyScalar(I),k.groundColor.copy(R.groundColor).multiplyScalar(I),n.hemi[p]=k,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==b||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==v||P.numPointShadows!==_||P.numSpotShadows!==x||P.numSpotMaps!==y||P.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+y-A,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=S,P.directionalLength=d,P.pointLength=g,P.spotLength=b,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=v,P.numPointShadows=_,P.numSpotShadows=x,P.numSpotMaps=y,P.numLightProbes=S,n.version=W_++)}function c(l,u){let h=0,f=0,d=0,g=0,b=0,m=u.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let _=l[p];if(_.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),h++}else if(_.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let x=n.hemi[b];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),b++}}}return{setup:a,setupView:c,state:n}}function Qd(s){let e=new q_(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function j_(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Qd(s),e.set(i,[a])):r>=o.length?(a=new Qd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K_=`uniform sampler2D shadow_pass;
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
}`;function Z_(s,e,t){let n=new Sr,i=new We,r=new We,o=new ct,a=new ka({depthPacking:xd}),c=new za,l={},u=t.maxTextureSize,h={[gn]:Jt,[Jt]:gn,[Ft]:Ft},f=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:Y_,fragmentShader:K_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Vt;g.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Pt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uu;let p=this.type;this.render=function(A,S,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let T=s.getRenderTarget(),M=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Vi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let I=p!==vi&&this.type===vi,N=p===vi&&this.type!==vi;for(let E=0,k=A.length;E<k;E++){let H=A[E],B=H.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let Q=B.getFrameExtents();if(i.multiply(Q),r.copy(B.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/Q.x),i.x=r.x*Q.x,B.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/Q.y),i.y=r.y*Q.y,B.mapSize.y=r.y)),B.map===null||I===!0||N===!0){let J=this.type!==vi?{minFilter:cn,magFilter:cn}:{};B.map!==null&&B.map.dispose(),B.map=new bn(i.x,i.y,J),B.map.texture.name=H.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();let se=B.getViewportCount();for(let J=0;J<se;J++){let me=B.getViewport(J);o.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),L.viewport(o),B.updateMatrices(H,J),n=B.getFrustum(),x(S,P,B.camera,H,this.type)}B.isPointLightShadow!==!0&&this.type===vi&&v(B,P),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(T,M,R)};function v(A,S){let P=e.update(b);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new bn(i.x,i.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(S,null,P,f,b,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(S,null,P,d,b,null)}function _(A,S,P,T){let M=null,R=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)M=R;else if(M=P.isPointLight===!0?c:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let L=M.uuid,I=S.uuid,N=l[L];N===void 0&&(N={},l[L]=N);let E=N[I];E===void 0&&(E=M.clone(),N[I]=E,S.addEventListener("dispose",y)),M=E}if(M.visible=S.visible,M.wireframe=S.wireframe,T===vi?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:h[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=s.properties.get(M);L.light=P}return M}function x(A,S,P,T,M){if(A.visible===!1)return;if(A.layers.test(S.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===vi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let I=e.update(A),N=A.material;if(Array.isArray(N)){let E=I.groups;for(let k=0,H=E.length;k<H;k++){let B=E[k],Q=N[B.materialIndex];if(Q&&Q.visible){let se=_(A,Q,T,M);A.onBeforeShadow(s,A,S,P,I,se,B),s.renderBufferDirect(P,null,I,se,A,B),A.onAfterShadow(s,A,S,P,I,se,B)}}}else if(N.visible){let E=_(A,N,T,M);A.onBeforeShadow(s,A,S,P,I,E,null),s.renderBufferDirect(P,null,I,E,A,null),A.onAfterShadow(s,A,S,P,I,E,null)}}let L=A.children;for(let I=0,N=L.length;I<N;I++)x(L[I],S,P,T,M)}function y(A){A.target.removeEventListener("dispose",y);for(let P in l){let T=l[P],M=A.target.uuid;M in T&&(T[M].dispose(),delete T[M])}}}var J_={[Za]:Ja,[$a]:tc,[Qa]:nc,[Ms]:ec,[Ja]:Za,[tc]:$a,[nc]:Qa,[ec]:Ms};function $_(s,e){function t(){let V=!1,he=new ct,ge=null,xe=new ct(0,0,0,0);return{setMask:function(pe){ge!==pe&&!V&&(s.colorMask(pe,pe,pe,pe),ge=pe)},setLocked:function(pe){V=pe},setClear:function(pe,ae,Fe,Z,Te){Te===!0&&(pe*=Z,ae*=Z,Fe*=Z),he.set(pe,ae,Fe,Z),xe.equals(he)===!1&&(s.clearColor(pe,ae,Fe,Z),xe.copy(he))},reset:function(){V=!1,ge=null,xe.set(-1,0,0,0)}}}function n(){let V=!1,he=!1,ge=null,xe=null,pe=null;return{setReversed:function(ae){if(he!==ae){let Fe=e.get("EXT_clip_control");ae?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),he=ae;let Z=pe;pe=null,this.setClear(Z)}},getReversed:function(){return he},setTest:function(ae){ae?K(s.DEPTH_TEST):le(s.DEPTH_TEST)},setMask:function(ae){ge!==ae&&!V&&(s.depthMask(ae),ge=ae)},setFunc:function(ae){if(he&&(ae=J_[ae]),xe!==ae){switch(ae){case Za:s.depthFunc(s.NEVER);break;case Ja:s.depthFunc(s.ALWAYS);break;case $a:s.depthFunc(s.LESS);break;case Ms:s.depthFunc(s.LEQUAL);break;case Qa:s.depthFunc(s.EQUAL);break;case ec:s.depthFunc(s.GEQUAL);break;case tc:s.depthFunc(s.GREATER);break;case nc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xe=ae}},setLocked:function(ae){V=ae},setClear:function(ae){pe!==ae&&(he&&(ae=1-ae),s.clearDepth(ae),pe=ae)},reset:function(){V=!1,ge=null,xe=null,pe=null,he=!1}}}function i(){let V=!1,he=null,ge=null,xe=null,pe=null,ae=null,Fe=null,Z=null,Te=null;return{setTest:function(Se){V||(Se?K(s.STENCIL_TEST):le(s.STENCIL_TEST))},setMask:function(Se){he!==Se&&!V&&(s.stencilMask(Se),he=Se)},setFunc:function(Se,ot,Oe){(ge!==Se||xe!==ot||pe!==Oe)&&(s.stencilFunc(Se,ot,Oe),ge=Se,xe=ot,pe=Oe)},setOp:function(Se,ot,Oe){(ae!==Se||Fe!==ot||Z!==Oe)&&(s.stencilOp(Se,ot,Oe),ae=Se,Fe=ot,Z=Oe)},setLocked:function(Se){V=Se},setClear:function(Se){Te!==Se&&(s.clearStencil(Se),Te=Se)},reset:function(){V=!1,he=null,ge=null,xe=null,pe=null,ae=null,Fe=null,Z=null,Te=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,b=!1,m=null,p=null,v=null,_=null,x=null,y=null,A=null,S=new je(0,0,0),P=0,T=!1,M=null,R=null,L=null,I=null,N=null,E=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,H=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=H>=1):B.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=H>=2);let Q=null,se={},J=s.getParameter(s.SCISSOR_BOX),me=s.getParameter(s.VIEWPORT),ze=new ct().fromArray(J),Ve=new ct().fromArray(me);function ie(V,he,ge,xe){let pe=new Uint8Array(4),ae=s.createTexture();s.bindTexture(V,ae),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Fe=0;Fe<ge;Fe++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(he,0,s.RGBA,1,1,xe,0,s.RGBA,s.UNSIGNED_BYTE,pe):s.texImage2D(he+Fe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pe);return ae}let j={};j[s.TEXTURE_2D]=ie(s.TEXTURE_2D,s.TEXTURE_2D,1),j[s.TEXTURE_CUBE_MAP]=ie(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[s.TEXTURE_2D_ARRAY]=ie(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),j[s.TEXTURE_3D]=ie(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(s.DEPTH_TEST),o.setFunc(Ms),Re(!1),ce(lu),K(s.CULL_FACE),Ee(Vi);function K(V){u[V]!==!0&&(s.enable(V),u[V]=!0)}function le(V){u[V]!==!1&&(s.disable(V),u[V]=!1)}function Ce(V,he){return h[V]!==he?(s.bindFramebuffer(V,he),h[V]=he,V===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=he),V===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=he),!0):!1}function ue(V,he){let ge=d,xe=!1;if(V){ge=f.get(he),ge===void 0&&(ge=[],f.set(he,ge));let pe=V.textures;if(ge.length!==pe.length||ge[0]!==s.COLOR_ATTACHMENT0){for(let ae=0,Fe=pe.length;ae<Fe;ae++)ge[ae]=s.COLOR_ATTACHMENT0+ae;ge.length=pe.length,xe=!0}}else ge[0]!==s.BACK&&(ge[0]=s.BACK,xe=!0);xe&&s.drawBuffers(ge)}function He(V){return g!==V?(s.useProgram(V),g=V,!0):!1}let Ae={[$i]:s.FUNC_ADD,[Vf]:s.FUNC_SUBTRACT,[Hf]:s.FUNC_REVERSE_SUBTRACT};Ae[Gf]=s.MIN,Ae[Wf]=s.MAX;let z={[Xf]:s.ZERO,[qf]:s.ONE,[jf]:s.SRC_COLOR,[Da]:s.SRC_ALPHA,[Qf]:s.SRC_ALPHA_SATURATE,[Jf]:s.DST_COLOR,[Kf]:s.DST_ALPHA,[Yf]:s.ONE_MINUS_SRC_COLOR,[La]:s.ONE_MINUS_SRC_ALPHA,[$f]:s.ONE_MINUS_DST_COLOR,[Zf]:s.ONE_MINUS_DST_ALPHA,[ed]:s.CONSTANT_COLOR,[td]:s.ONE_MINUS_CONSTANT_COLOR,[nd]:s.CONSTANT_ALPHA,[id]:s.ONE_MINUS_CONSTANT_ALPHA};function Ee(V,he,ge,xe,pe,ae,Fe,Z,Te,Se){if(V===Vi){b===!0&&(le(s.BLEND),b=!1);return}if(b===!1&&(K(s.BLEND),b=!0),V!==zf){if(V!==m||Se!==T){if((p!==$i||x!==$i)&&(s.blendEquation(s.FUNC_ADD),p=$i,x=$i),Se)switch(V){case vs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hu:s.blendFunc(s.ONE,s.ONE);break;case fu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case du:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case vs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case fu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case du:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}v=null,_=null,y=null,A=null,S.set(0,0,0),P=0,m=V,T=Se}return}pe=pe||he,ae=ae||ge,Fe=Fe||xe,(he!==p||pe!==x)&&(s.blendEquationSeparate(Ae[he],Ae[pe]),p=he,x=pe),(ge!==v||xe!==_||ae!==y||Fe!==A)&&(s.blendFuncSeparate(z[ge],z[xe],z[ae],z[Fe]),v=ge,_=xe,y=ae,A=Fe),(Z.equals(S)===!1||Te!==P)&&(s.blendColor(Z.r,Z.g,Z.b,Te),S.copy(Z),P=Te),m=V,T=!1}function Be(V,he){V.side===Ft?le(s.CULL_FACE):K(s.CULL_FACE);let ge=V.side===Jt;he&&(ge=!ge),Re(ge),V.blending===vs&&V.transparent===!1?Ee(Vi):Ee(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let xe=V.stencilWrite;a.setTest(xe),xe&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),be(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?K(s.SAMPLE_ALPHA_TO_COVERAGE):le(s.SAMPLE_ALPHA_TO_COVERAGE)}function Re(V){M!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),M=V)}function ce(V){V!==Bf?(K(s.CULL_FACE),V!==R&&(V===lu?s.cullFace(s.BACK):V===kf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):le(s.CULL_FACE),R=V}function Ke(V){V!==L&&(k&&s.lineWidth(V),L=V)}function be(V,he,ge){V?(K(s.POLYGON_OFFSET_FILL),(I!==he||N!==ge)&&(s.polygonOffset(he,ge),I=he,N=ge)):le(s.POLYGON_OFFSET_FILL)}function Ue(V){V?K(s.SCISSOR_TEST):le(s.SCISSOR_TEST)}function nt(V){V===void 0&&(V=s.TEXTURE0+E-1),Q!==V&&(s.activeTexture(V),Q=V)}function Je(V,he,ge){ge===void 0&&(Q===null?ge=s.TEXTURE0+E-1:ge=Q);let xe=se[ge];xe===void 0&&(xe={type:void 0,texture:void 0},se[ge]=xe),(xe.type!==V||xe.texture!==he)&&(Q!==ge&&(s.activeTexture(ge),Q=ge),s.bindTexture(V,he||j[V]),xe.type=V,xe.texture=he)}function F(){let V=se[Q];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function C(){try{s.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function q(){try{s.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ne(){try{s.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function oe(){try{s.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function te(){try{s.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function De(){try{s.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function de(){try{s.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function we(){try{s.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ne(){try{s.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function fe(){try{s.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Me(V){ze.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),ze.copy(V))}function Xe(V){Ve.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),Ve.copy(V))}function Y(V,he){let ge=l.get(he);ge===void 0&&(ge=new WeakMap,l.set(he,ge));let xe=ge.get(V);xe===void 0&&(xe=s.getUniformBlockIndex(he,V.name),ge.set(V,xe))}function $(V,he){let xe=l.get(he).get(V);c.get(he)!==xe&&(s.uniformBlockBinding(he,xe,V.__bindingPointIndex),c.set(he,xe))}function ye(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},Q=null,se={},h={},f=new WeakMap,d=[],g=null,b=!1,m=null,p=null,v=null,_=null,x=null,y=null,A=null,S=new je(0,0,0),P=0,T=!1,M=null,R=null,L=null,I=null,N=null,ze.set(0,0,s.canvas.width,s.canvas.height),Ve.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:le,bindFramebuffer:Ce,drawBuffers:ue,useProgram:He,setBlending:Ee,setMaterial:Be,setFlipSided:Re,setCullFace:ce,setLineWidth:Ke,setPolygonOffset:be,setScissorTest:Ue,activeTexture:nt,bindTexture:Je,unbindTexture:F,compressedTexImage2D:C,compressedTexImage3D:q,texImage2D:Ne,texImage3D:fe,updateUBOMapping:Y,uniformBlockBinding:$,texStorage2D:de,texStorage3D:we,texSubImage2D:ne,texSubImage3D:oe,compressedTexSubImage2D:te,compressedTexSubImage3D:De,scissor:Me,viewport:Xe,reset:ye}}function Q_(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new We,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,C){return d?new OffscreenCanvas(F,C):fr("canvas")}function b(F,C,q){let ne=1,oe=Je(F);if((oe.width>q||oe.height>q)&&(ne=q/Math.max(oe.width,oe.height)),ne<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let te=Math.floor(ne*oe.width),De=Math.floor(ne*oe.height);h===void 0&&(h=g(te,De));let de=C?g(te,De):h;return de.width=te,de.height=De,de.getContext("2d").drawImage(F,0,0,te,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+te+"x"+De+")."),de}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),F;return F}function m(F){return F.generateMipmaps}function p(F){s.generateMipmap(F)}function v(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(F,C,q,ne,oe=!1){if(F!==null){if(s[F]!==void 0)return s[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let te=C;if(C===s.RED&&(q===s.FLOAT&&(te=s.R32F),q===s.HALF_FLOAT&&(te=s.R16F),q===s.UNSIGNED_BYTE&&(te=s.R8)),C===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(te=s.R8UI),q===s.UNSIGNED_SHORT&&(te=s.R16UI),q===s.UNSIGNED_INT&&(te=s.R32UI),q===s.BYTE&&(te=s.R8I),q===s.SHORT&&(te=s.R16I),q===s.INT&&(te=s.R32I)),C===s.RG&&(q===s.FLOAT&&(te=s.RG32F),q===s.HALF_FLOAT&&(te=s.RG16F),q===s.UNSIGNED_BYTE&&(te=s.RG8)),C===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(te=s.RG8UI),q===s.UNSIGNED_SHORT&&(te=s.RG16UI),q===s.UNSIGNED_INT&&(te=s.RG32UI),q===s.BYTE&&(te=s.RG8I),q===s.SHORT&&(te=s.RG16I),q===s.INT&&(te=s.RG32I)),C===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(te=s.RGB8UI),q===s.UNSIGNED_SHORT&&(te=s.RGB16UI),q===s.UNSIGNED_INT&&(te=s.RGB32UI),q===s.BYTE&&(te=s.RGB8I),q===s.SHORT&&(te=s.RGB16I),q===s.INT&&(te=s.RGB32I)),C===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(te=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(te=s.RGBA16UI),q===s.UNSIGNED_INT&&(te=s.RGBA32UI),q===s.BYTE&&(te=s.RGBA8I),q===s.SHORT&&(te=s.RGBA16I),q===s.INT&&(te=s.RGBA32I)),C===s.RGB&&(q===s.UNSIGNED_INT_5_9_9_9_REV&&(te=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(te=s.R11F_G11F_B10F)),C===s.RGBA){let De=oe?po:at.getTransfer(ne);q===s.FLOAT&&(te=s.RGBA32F),q===s.HALF_FLOAT&&(te=s.RGBA16F),q===s.UNSIGNED_BYTE&&(te=De===bt?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT_4_4_4_4&&(te=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(te=s.RGB5_A1)}return(te===s.R16F||te===s.R32F||te===s.RG16F||te===s.RG32F||te===s.RGBA16F||te===s.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function x(F,C){let q;return F?C===null||C===ss||C===Rr?q=s.DEPTH24_STENCIL8:C===jn?q=s.DEPTH32F_STENCIL8:C===Cr&&(q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ss||C===Rr?q=s.DEPTH_COMPONENT24:C===jn?q=s.DEPTH_COMPONENT32F:C===Cr&&(q=s.DEPTH_COMPONENT16),q}function y(F,C){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==cn&&F.minFilter!==_t?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function A(F){let C=F.target;C.removeEventListener("dispose",A),P(C),C.isVideoTexture&&u.delete(C)}function S(F){let C=F.target;C.removeEventListener("dispose",S),M(C)}function P(F){let C=n.get(F);if(C.__webglInit===void 0)return;let q=F.source,ne=f.get(q);if(ne){let oe=ne[C.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&T(F),Object.keys(ne).length===0&&f.delete(q)}n.remove(F)}function T(F){let C=n.get(F);s.deleteTexture(C.__webglTexture);let q=F.source,ne=f.get(q);delete ne[C.__cacheKey],o.memory.textures--}function M(F){let C=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(C.__webglFramebuffer[ne]))for(let oe=0;oe<C.__webglFramebuffer[ne].length;oe++)s.deleteFramebuffer(C.__webglFramebuffer[ne][oe]);else s.deleteFramebuffer(C.__webglFramebuffer[ne]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[ne])}else{if(Array.isArray(C.__webglFramebuffer))for(let ne=0;ne<C.__webglFramebuffer.length;ne++)s.deleteFramebuffer(C.__webglFramebuffer[ne]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ne=0;ne<C.__webglColorRenderbuffer.length;ne++)C.__webglColorRenderbuffer[ne]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[ne]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let q=F.textures;for(let ne=0,oe=q.length;ne<oe;ne++){let te=n.get(q[ne]);te.__webglTexture&&(s.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove(q[ne])}n.remove(F)}let R=0;function L(){R=0}function I(){let F=R;return F>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+i.maxTextures),R+=1,F}function N(F){let C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function E(F,C){let q=n.get(F);if(F.isVideoTexture&&Ue(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&q.__version!==F.version){let ne=F.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(q,F,C);return}}else F.isExternalTexture&&(q.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+C)}function k(F,C){let q=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&q.__version!==F.version){j(q,F,C);return}t.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+C)}function H(F,C){let q=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&q.__version!==F.version){j(q,F,C);return}t.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+C)}function B(F,C){let q=n.get(F);if(F.version>0&&q.__version!==F.version){K(q,F,C);return}t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+C)}let Q={[ii]:s.REPEAT,[di]:s.CLAMP_TO_EDGE,[ur]:s.MIRRORED_REPEAT},se={[cn]:s.NEAREST,[oc]:s.NEAREST_MIPMAP_NEAREST,[Fs]:s.NEAREST_MIPMAP_LINEAR,[_t]:s.LINEAR,[Er]:s.LINEAR_MIPMAP_NEAREST,[wn]:s.LINEAR_MIPMAP_LINEAR},J={[yd]:s.NEVER,[Ad]:s.ALWAYS,[vd]:s.LESS,[wu]:s.LEQUAL,[Md]:s.EQUAL,[Td]:s.GEQUAL,[Sd]:s.GREATER,[wd]:s.NOTEQUAL};function me(F,C){if(C.type===jn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===_t||C.magFilter===Er||C.magFilter===Fs||C.magFilter===wn||C.minFilter===_t||C.minFilter===Er||C.minFilter===Fs||C.minFilter===wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(F,s.TEXTURE_WRAP_S,Q[C.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,Q[C.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,Q[C.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,se[C.magFilter]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,se[C.minFilter]),C.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,J[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===cn||C.minFilter!==Fs&&C.minFilter!==wn||C.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(F,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function ze(F,C){let q=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",A));let ne=C.source,oe=f.get(ne);oe===void 0&&(oe={},f.set(ne,oe));let te=N(C);if(te!==F.__cacheKey){oe[te]===void 0&&(oe[te]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,q=!0),oe[te].usedTimes++;let De=oe[F.__cacheKey];De!==void 0&&(oe[F.__cacheKey].usedTimes--,De.usedTimes===0&&T(C)),F.__cacheKey=te,F.__webglTexture=oe[te].texture}return q}function Ve(F,C,q){return Math.floor(Math.floor(F/q)/C)}function ie(F,C,q,ne){let te=F.updateRanges;if(te.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,q,ne,C.data);else{te.sort((fe,Me)=>fe.start-Me.start);let De=0;for(let fe=1;fe<te.length;fe++){let Me=te[De],Xe=te[fe],Y=Me.start+Me.count,$=Ve(Xe.start,C.width,4),ye=Ve(Me.start,C.width,4);Xe.start<=Y+1&&$===ye&&Ve(Xe.start+Xe.count-1,C.width,4)===$?Me.count=Math.max(Me.count,Xe.start+Xe.count-Me.start):(++De,te[De]=Xe)}te.length=De+1;let de=s.getParameter(s.UNPACK_ROW_LENGTH),we=s.getParameter(s.UNPACK_SKIP_PIXELS),Ne=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let fe=0,Me=te.length;fe<Me;fe++){let Xe=te[fe],Y=Math.floor(Xe.start/4),$=Math.ceil(Xe.count/4),ye=Y%C.width,V=Math.floor(Y/C.width),he=$,ge=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ye),s.pixelStorei(s.UNPACK_SKIP_ROWS,V),t.texSubImage2D(s.TEXTURE_2D,0,ye,V,he,ge,q,ne,C.data)}F.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,de),s.pixelStorei(s.UNPACK_SKIP_PIXELS,we),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ne)}}function j(F,C,q){let ne=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ne=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ne=s.TEXTURE_3D);let oe=ze(F,C),te=C.source;t.bindTexture(ne,F.__webglTexture,s.TEXTURE0+q);let De=n.get(te);if(te.version!==De.__version||oe===!0){t.activeTexture(s.TEXTURE0+q);let de=at.getPrimaries(at.workingColorSpace),we=C.colorSpace===ci?null:at.getPrimaries(C.colorSpace),Ne=C.colorSpace===ci||de===we?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let fe=b(C.image,!1,i.maxTextureSize);fe=nt(C,fe);let Me=r.convert(C.format,C.colorSpace),Xe=r.convert(C.type),Y=_(C.internalFormat,Me,Xe,C.colorSpace,C.isVideoTexture);me(ne,C);let $,ye=C.mipmaps,V=C.isVideoTexture!==!0,he=De.__version===void 0||oe===!0,ge=te.dataReady,xe=y(C,fe);if(C.isDepthTexture)Y=x(C.format===Pr,C.type),he&&(V?t.texStorage2D(s.TEXTURE_2D,1,Y,fe.width,fe.height):t.texImage2D(s.TEXTURE_2D,0,Y,fe.width,fe.height,0,Me,Xe,null));else if(C.isDataTexture)if(ye.length>0){V&&he&&t.texStorage2D(s.TEXTURE_2D,xe,Y,ye[0].width,ye[0].height);for(let pe=0,ae=ye.length;pe<ae;pe++)$=ye[pe],V?ge&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,$.width,$.height,Me,Xe,$.data):t.texImage2D(s.TEXTURE_2D,pe,Y,$.width,$.height,0,Me,Xe,$.data);C.generateMipmaps=!1}else V?(he&&t.texStorage2D(s.TEXTURE_2D,xe,Y,fe.width,fe.height),ge&&ie(C,fe,Me,Xe)):t.texImage2D(s.TEXTURE_2D,0,Y,fe.width,fe.height,0,Me,Xe,fe.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){V&&he&&t.texStorage3D(s.TEXTURE_2D_ARRAY,xe,Y,ye[0].width,ye[0].height,fe.depth);for(let pe=0,ae=ye.length;pe<ae;pe++)if($=ye[pe],C.format!==Vn)if(Me!==null)if(V){if(ge)if(C.layerUpdates.size>0){let Fe=Iu($.width,$.height,C.format,C.type);for(let Z of C.layerUpdates){let Te=$.data.subarray(Z*Fe/$.data.BYTES_PER_ELEMENT,(Z+1)*Fe/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,Z,$.width,$.height,1,Me,Te)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,0,$.width,$.height,fe.depth,Me,$.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,pe,Y,$.width,$.height,fe.depth,0,$.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?ge&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,0,$.width,$.height,fe.depth,Me,Xe,$.data):t.texImage3D(s.TEXTURE_2D_ARRAY,pe,Y,$.width,$.height,fe.depth,0,Me,Xe,$.data)}else{V&&he&&t.texStorage2D(s.TEXTURE_2D,xe,Y,ye[0].width,ye[0].height);for(let pe=0,ae=ye.length;pe<ae;pe++)$=ye[pe],C.format!==Vn?Me!==null?V?ge&&t.compressedTexSubImage2D(s.TEXTURE_2D,pe,0,0,$.width,$.height,Me,$.data):t.compressedTexImage2D(s.TEXTURE_2D,pe,Y,$.width,$.height,0,$.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?ge&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,$.width,$.height,Me,Xe,$.data):t.texImage2D(s.TEXTURE_2D,pe,Y,$.width,$.height,0,Me,Xe,$.data)}else if(C.isDataArrayTexture)if(V){if(he&&t.texStorage3D(s.TEXTURE_2D_ARRAY,xe,Y,fe.width,fe.height,fe.depth),ge)if(C.layerUpdates.size>0){let pe=Iu(fe.width,fe.height,C.format,C.type);for(let ae of C.layerUpdates){let Fe=fe.data.subarray(ae*pe/fe.data.BYTES_PER_ELEMENT,(ae+1)*pe/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ae,fe.width,fe.height,1,Me,Xe,Fe)}C.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Me,Xe,fe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Y,fe.width,fe.height,fe.depth,0,Me,Xe,fe.data);else if(C.isData3DTexture)V?(he&&t.texStorage3D(s.TEXTURE_3D,xe,Y,fe.width,fe.height,fe.depth),ge&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Me,Xe,fe.data)):t.texImage3D(s.TEXTURE_3D,0,Y,fe.width,fe.height,fe.depth,0,Me,Xe,fe.data);else if(C.isFramebufferTexture){if(he)if(V)t.texStorage2D(s.TEXTURE_2D,xe,Y,fe.width,fe.height);else{let pe=fe.width,ae=fe.height;for(let Fe=0;Fe<xe;Fe++)t.texImage2D(s.TEXTURE_2D,Fe,Y,pe,ae,0,Me,Xe,null),pe>>=1,ae>>=1}}else if(ye.length>0){if(V&&he){let pe=Je(ye[0]);t.texStorage2D(s.TEXTURE_2D,xe,Y,pe.width,pe.height)}for(let pe=0,ae=ye.length;pe<ae;pe++)$=ye[pe],V?ge&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,Me,Xe,$):t.texImage2D(s.TEXTURE_2D,pe,Y,Me,Xe,$);C.generateMipmaps=!1}else if(V){if(he){let pe=Je(fe);t.texStorage2D(s.TEXTURE_2D,xe,Y,pe.width,pe.height)}ge&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Me,Xe,fe)}else t.texImage2D(s.TEXTURE_2D,0,Y,Me,Xe,fe);m(C)&&p(ne),De.__version=te.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function K(F,C,q){if(C.image.length!==6)return;let ne=ze(F,C),oe=C.source;t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+q);let te=n.get(oe);if(oe.version!==te.__version||ne===!0){t.activeTexture(s.TEXTURE0+q);let De=at.getPrimaries(at.workingColorSpace),de=C.colorSpace===ci?null:at.getPrimaries(C.colorSpace),we=C.colorSpace===ci||De===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Ne=C.isCompressedTexture||C.image[0].isCompressedTexture,fe=C.image[0]&&C.image[0].isDataTexture,Me=[];for(let ae=0;ae<6;ae++)!Ne&&!fe?Me[ae]=b(C.image[ae],!0,i.maxCubemapSize):Me[ae]=fe?C.image[ae].image:C.image[ae],Me[ae]=nt(C,Me[ae]);let Xe=Me[0],Y=r.convert(C.format,C.colorSpace),$=r.convert(C.type),ye=_(C.internalFormat,Y,$,C.colorSpace),V=C.isVideoTexture!==!0,he=te.__version===void 0||ne===!0,ge=oe.dataReady,xe=y(C,Xe);me(s.TEXTURE_CUBE_MAP,C);let pe;if(Ne){V&&he&&t.texStorage2D(s.TEXTURE_CUBE_MAP,xe,ye,Xe.width,Xe.height);for(let ae=0;ae<6;ae++){pe=Me[ae].mipmaps;for(let Fe=0;Fe<pe.length;Fe++){let Z=pe[Fe];C.format!==Vn?Y!==null?V?ge&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe,0,0,Z.width,Z.height,Y,Z.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe,ye,Z.width,Z.height,0,Z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe,0,0,Z.width,Z.height,Y,$,Z.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe,ye,Z.width,Z.height,0,Y,$,Z.data)}}}else{if(pe=C.mipmaps,V&&he){pe.length>0&&xe++;let ae=Je(Me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,xe,ye,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(fe){V?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Me[ae].width,Me[ae].height,Y,$,Me[ae].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ye,Me[ae].width,Me[ae].height,0,Y,$,Me[ae].data);for(let Fe=0;Fe<pe.length;Fe++){let Te=pe[Fe].image[ae].image;V?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe+1,0,0,Te.width,Te.height,Y,$,Te.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe+1,ye,Te.width,Te.height,0,Y,$,Te.data)}}else{V?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Y,$,Me[ae]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ye,Y,$,Me[ae]);for(let Fe=0;Fe<pe.length;Fe++){let Z=pe[Fe];V?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe+1,0,0,Y,$,Z.image[ae]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe+1,ye,Y,$,Z.image[ae])}}}m(C)&&p(s.TEXTURE_CUBE_MAP),te.__version=oe.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function le(F,C,q,ne,oe,te){let De=r.convert(q.format,q.colorSpace),de=r.convert(q.type),we=_(q.internalFormat,De,de,q.colorSpace),Ne=n.get(C),fe=n.get(q);if(fe.__renderTarget=C,!Ne.__hasExternalTextures){let Me=Math.max(1,C.width>>te),Xe=Math.max(1,C.height>>te);oe===s.TEXTURE_3D||oe===s.TEXTURE_2D_ARRAY?t.texImage3D(oe,te,we,Me,Xe,C.depth,0,De,de,null):t.texImage2D(oe,te,we,Me,Xe,0,De,de,null)}t.bindFramebuffer(s.FRAMEBUFFER,F),be(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ne,oe,fe.__webglTexture,0,Ke(C)):(oe===s.TEXTURE_2D||oe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ne,oe,fe.__webglTexture,te),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ce(F,C,q){if(s.bindRenderbuffer(s.RENDERBUFFER,F),C.depthBuffer){let ne=C.depthTexture,oe=ne&&ne.isDepthTexture?ne.type:null,te=x(C.stencilBuffer,oe),De=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=Ke(C);be(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de,te,C.width,C.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,de,te,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,te,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,De,s.RENDERBUFFER,F)}else{let ne=C.textures;for(let oe=0;oe<ne.length;oe++){let te=ne[oe],De=r.convert(te.format,te.colorSpace),de=r.convert(te.type),we=_(te.internalFormat,De,de,te.colorSpace),Ne=Ke(C);q&&be(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne,we,C.width,C.height):be(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ne,we,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,we,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ue(F,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(C.depthTexture);ne.__renderTarget=C,(!ne.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),E(C.depthTexture,0);let oe=ne.__webglTexture,te=Ke(C);if(C.depthTexture.format===hr)be(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0,te):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0);else if(C.depthTexture.format===Pr)be(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0,te):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function He(F){let C=n.get(F),q=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){let ne=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ne){let oe=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ne.removeEventListener("dispose",oe)};ne.addEventListener("dispose",oe),C.__depthDisposeCallback=oe}C.__boundDepthTexture=ne}if(F.depthTexture&&!C.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let ne=F.texture.mipmaps;ne&&ne.length>0?ue(C.__webglFramebuffer[0],F):ue(C.__webglFramebuffer,F)}else if(q){C.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[ne]),C.__webglDepthbuffer[ne]===void 0)C.__webglDepthbuffer[ne]=s.createRenderbuffer(),Ce(C.__webglDepthbuffer[ne],F,!1);else{let oe=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,te=C.__webglDepthbuffer[ne];s.bindRenderbuffer(s.RENDERBUFFER,te),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,te)}}else{let ne=F.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),Ce(C.__webglDepthbuffer,F,!1);else{let oe=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,te=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,te),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,te)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ae(F,C,q){let ne=n.get(F);C!==void 0&&le(ne.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&He(F)}function z(F){let C=F.texture,q=n.get(F),ne=n.get(C);F.addEventListener("dispose",S);let oe=F.textures,te=F.isWebGLCubeRenderTarget===!0,De=oe.length>1;if(De||(ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture()),ne.__version=C.version,o.memory.textures++),te){q.__webglFramebuffer=[];for(let de=0;de<6;de++)if(C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer[de]=[];for(let we=0;we<C.mipmaps.length;we++)q.__webglFramebuffer[de][we]=s.createFramebuffer()}else q.__webglFramebuffer[de]=s.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer=[];for(let de=0;de<C.mipmaps.length;de++)q.__webglFramebuffer[de]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(De)for(let de=0,we=oe.length;de<we;de++){let Ne=n.get(oe[de]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=s.createTexture(),o.memory.textures++)}if(F.samples>0&&be(F)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let de=0;de<oe.length;de++){let we=oe[de];q.__webglColorRenderbuffer[de]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[de]);let Ne=r.convert(we.format,we.colorSpace),fe=r.convert(we.type),Me=_(we.internalFormat,Ne,fe,we.colorSpace,F.isXRRenderTarget===!0),Xe=Ke(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,Xe,Me,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,q.__webglColorRenderbuffer[de])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),Ce(q.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(te){t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture),me(s.TEXTURE_CUBE_MAP,C);for(let de=0;de<6;de++)if(C.mipmaps&&C.mipmaps.length>0)for(let we=0;we<C.mipmaps.length;we++)le(q.__webglFramebuffer[de][we],F,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,we);else le(q.__webglFramebuffer[de],F,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(C)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let de=0,we=oe.length;de<we;de++){let Ne=oe[de],fe=n.get(Ne),Me=s.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Me=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Me,fe.__webglTexture),me(Me,Ne),le(q.__webglFramebuffer,F,Ne,s.COLOR_ATTACHMENT0+de,Me,0),m(Ne)&&p(Me)}t.unbindTexture()}else{let de=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(de=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,ne.__webglTexture),me(de,C),C.mipmaps&&C.mipmaps.length>0)for(let we=0;we<C.mipmaps.length;we++)le(q.__webglFramebuffer[we],F,C,s.COLOR_ATTACHMENT0,de,we);else le(q.__webglFramebuffer,F,C,s.COLOR_ATTACHMENT0,de,0);m(C)&&p(de),t.unbindTexture()}F.depthBuffer&&He(F)}function Ee(F){let C=F.textures;for(let q=0,ne=C.length;q<ne;q++){let oe=C[q];if(m(oe)){let te=v(F),De=n.get(oe).__webglTexture;t.bindTexture(te,De),p(te),t.unbindTexture()}}}let Be=[],Re=[];function ce(F){if(F.samples>0){if(be(F)===!1){let C=F.textures,q=F.width,ne=F.height,oe=s.COLOR_BUFFER_BIT,te=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,De=n.get(F),de=C.length>1;if(de)for(let Ne=0;Ne<C.length;Ne++)t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let we=F.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ne=0;Ne<C.length;Ne++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(oe|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(oe|=s.STENCIL_BUFFER_BIT)),de){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,De.__webglColorRenderbuffer[Ne]);let fe=n.get(C[Ne]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,fe,0)}s.blitFramebuffer(0,0,q,ne,0,0,q,ne,oe,s.NEAREST),c===!0&&(Be.length=0,Re.length=0,Be.push(s.COLOR_ATTACHMENT0+Ne),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Be.push(te),Re.push(te),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Re)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),de)for(let Ne=0;Ne<C.length;Ne++){t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,De.__webglColorRenderbuffer[Ne]);let fe=n.get(C[Ne]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,fe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let C=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function Ke(F){return Math.min(i.maxSamples,F.samples)}function be(F){let C=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ue(F){let C=o.render.frame;u.get(F)!==C&&(u.set(F,C),F.update())}function nt(F,C){let q=F.colorSpace,ne=F.format,oe=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||q!==ln&&q!==ci&&(at.getTransfer(q)===bt?(ne!==Vn||oe!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),C}function Je(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=L,this.setTexture2D=E,this.setTexture2DArray=k,this.setTexture3D=H,this.setTextureCube=B,this.rebindTextures=Ae,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=le,this.useMultisampledRTT=be}function ey(s,e){function t(n,i=ci){let r,o=at.getTransfer(i);if(n===oi)return s.UNSIGNED_BYTE;if(n===cc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===lc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===xu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===_u)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===gu)return s.BYTE;if(n===bu)return s.SHORT;if(n===Cr)return s.UNSIGNED_SHORT;if(n===ac)return s.INT;if(n===ss)return s.UNSIGNED_INT;if(n===jn)return s.FLOAT;if(n===Dn)return s.HALF_FLOAT;if(n===yu)return s.ALPHA;if(n===vu)return s.RGB;if(n===Vn)return s.RGBA;if(n===hr)return s.DEPTH_COMPONENT;if(n===Pr)return s.DEPTH_STENCIL;if(n===ai)return s.RED;if(n===uc)return s.RED_INTEGER;if(n===Ir)return s.RG;if(n===hc)return s.RG_INTEGER;if(n===fc)return s.RGBA_INTEGER;if(n===Oo||n===Bo||n===ko||n===zo)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dc||n===pc||n===mc||n===gc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bc||n===xc||n===_c)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bc||n===xc)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_c)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yc||n===vc||n===Mc||n===Sc||n===wc||n===Tc||n===Ac||n===Ec||n===Cc||n===Rc||n===Pc||n===Ic||n===Dc||n===Lc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ac)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ec)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ic)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nc||n===Uc||n===Fc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Nc)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oc||n===Bc||n===kc||n===zc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ny=`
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

}`,Wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new zn({vertexShader:ty,fragmentShader:ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new Ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xu=class extends si{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,b=typeof XRWebGLBinding<"u",m=new Wu,p={},v=t.getContextAttributes(),_=null,x=null,y=[],A=[],S=new We,P=null,T=new At;T.viewport=new ct;let M=new At;M.viewport=new ct;let R=[T,M],L=new qa,I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let K=y[j];return K===void 0&&(K=new xr,y[j]=K),K.getTargetRaySpace()},this.getControllerGrip=function(j){let K=y[j];return K===void 0&&(K=new xr,y[j]=K),K.getGripSpace()},this.getHand=function(j){let K=y[j];return K===void 0&&(K=new xr,y[j]=K),K.getHandSpace()};function E(j){let K=A.indexOf(j.inputSource);if(K===-1)return;let le=y[K];le!==void 0&&(le.update(j.inputSource,j.frame,l||o),le.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){i.removeEventListener("select",E),i.removeEventListener("selectstart",E),i.removeEventListener("selectend",E),i.removeEventListener("squeeze",E),i.removeEventListener("squeezestart",E),i.removeEventListener("squeezeend",E),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",H);for(let j=0;j<y.length;j++){let K=A[j];K!==null&&(A[j]=null,y[j].disconnect(K))}I=null,N=null,m.reset();for(let j in p)delete p[j];e.setRenderTarget(_),d=null,f=null,h=null,i=null,x=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",E),i.addEventListener("selectstart",E),i.addEventListener("selectend",E),i.addEventListener("squeeze",E),i.addEventListener("squeezestart",E),i.addEventListener("squeezeend",E),i.addEventListener("end",k),i.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(S),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,Ce=null,ue=null;v.depth&&(ue=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=v.stencil?Pr:hr,Ce=v.stencil?Rr:ss);let He={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(He),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new bn(f.textureWidth,f.textureHeight,{format:Vn,type:oi,depthTexture:new Ao(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let le={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,le),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new bn(d.framebufferWidth,d.framebufferHeight,{format:Vn,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ie.setContext(i),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(j){for(let K=0;K<j.removed.length;K++){let le=j.removed[K],Ce=A.indexOf(le);Ce>=0&&(A[Ce]=null,y[Ce].disconnect(le))}for(let K=0;K<j.added.length;K++){let le=j.added[K],Ce=A.indexOf(le);if(Ce===-1){for(let He=0;He<y.length;He++)if(He>=A.length){A.push(le),Ce=He;break}else if(A[He]===null){A[He]=le,Ce=He;break}if(Ce===-1)break}let ue=y[Ce];ue&&ue.connect(le)}}let B=new D,Q=new D;function se(j,K,le){B.setFromMatrixPosition(K.matrixWorld),Q.setFromMatrixPosition(le.matrixWorld);let Ce=B.distanceTo(Q),ue=K.projectionMatrix.elements,He=le.projectionMatrix.elements,Ae=ue[14]/(ue[10]-1),z=ue[14]/(ue[10]+1),Ee=(ue[9]+1)/ue[5],Be=(ue[9]-1)/ue[5],Re=(ue[8]-1)/ue[0],ce=(He[8]+1)/He[0],Ke=Ae*Re,be=Ae*ce,Ue=Ce/(-Re+ce),nt=Ue*-Re;if(K.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(nt),j.translateZ(Ue),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),ue[10]===-1)j.projectionMatrix.copy(K.projectionMatrix),j.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Je=Ae+Ue,F=z+Ue,C=Ke-nt,q=be+(Ce-nt),ne=Ee*z/F*Je,oe=Be*z/F*Je;j.projectionMatrix.makePerspective(C,q,ne,oe,Je,F),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function J(j,K){K===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(K.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let K=j.near,le=j.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(le=m.depthFar)),L.near=M.near=T.near=K,L.far=M.far=T.far=le,(I!==L.near||N!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,N=L.far),L.layers.mask=j.layers.mask|6,T.layers.mask=L.layers.mask&3,M.layers.mask=L.layers.mask&5;let Ce=j.parent,ue=L.cameras;J(L,Ce);for(let He=0;He<ue.length;He++)J(ue[He],Ce);ue.length===2?se(L,T,M):L.projectionMatrix.copy(T.projectionMatrix),me(j,L,Ce)};function me(j,K,le){le===null?j.matrix.copy(K.matrixWorld):(j.matrix.copy(le.matrixWorld),j.matrix.invert(),j.matrix.multiply(K.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(K.projectionMatrix),j.projectionMatrixInverse.copy(K.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ts*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(j){return p[j]};let ze=null;function Ve(j,K){if(u=K.getViewerPose(l||o),g=K,u!==null){let le=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Ce=!1;le.length!==L.cameras.length&&(L.cameras.length=0,Ce=!0);for(let z=0;z<le.length;z++){let Ee=le[z],Be=null;if(d!==null)Be=d.getViewport(Ee);else{let ce=h.getViewSubImage(f,Ee);Be=ce.viewport,z===0&&(e.setRenderTargetTextures(x,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(x))}let Re=R[z];Re===void 0&&(Re=new At,Re.layers.enable(z),Re.viewport=new ct,R[z]=Re),Re.matrix.fromArray(Ee.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Ee.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Be.x,Be.y,Be.width,Be.height),z===0&&(L.matrix.copy(Re.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ce===!0&&L.cameras.push(Re)}let ue=i.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let z=h.getDepthInformation(le[0]);z&&z.isValid&&z.texture&&m.init(z,i.renderState)}if(ue&&ue.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let z=0;z<le.length;z++){let Ee=le[z].camera;if(Ee){let Be=p[Ee];Be||(Be=new Eo,p[Ee]=Be);let Re=h.getCameraImage(Ee);Be.sourceTexture=Re}}}}for(let le=0;le<y.length;le++){let Ce=A[le],ue=y[le];Ce!==null&&ue!==void 0&&ue.update(Ce,K,l||o)}ze&&ze(j,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let ie=new ep;ie.setAnimationLoop(Ve),this.setAnimationLoop=function(j){ze=j},this.dispose=function(){}}},ks=new ri,iy=new Ye;function sy(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Cu(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),_=v.envMap,x=v.envMapRotation;_&&(m.envMap.value=_,ks.copy(x),ks.x*=-1,ks.y*=-1,ks.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),m.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(ks)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ry(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){let x=_.program;n.uniformBlockBinding(v,x)}function l(v,_){let x=i[v.id];x===void 0&&(g(v),x=u(v),i[v.id]=x,v.addEventListener("dispose",m));let y=_.program;n.updateUBOMapping(v,y);let A=e.render.frame;r[v.id]!==A&&(f(v),r[v.id]=A)}function u(v){let _=h();v.__bindingPointIndex=_;let x=s.createBuffer(),y=v.__size,A=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,y,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,x),x}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=i[v.id],x=v.uniforms,y=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let A=0,S=x.length;A<S;A++){let P=Array.isArray(x[A])?x[A]:[x[A]];for(let T=0,M=P.length;T<M;T++){let R=P[T];if(d(R,A,T,y)===!0){let L=R.__offset,I=Array.isArray(R.value)?R.value:[R.value],N=0;for(let E=0;E<I.length;E++){let k=I[E],H=b(k);typeof k=="number"||typeof k=="boolean"?(R.__data[0]=k,s.bufferSubData(s.UNIFORM_BUFFER,L+N,R.__data)):k.isMatrix3?(R.__data[0]=k.elements[0],R.__data[1]=k.elements[1],R.__data[2]=k.elements[2],R.__data[3]=0,R.__data[4]=k.elements[3],R.__data[5]=k.elements[4],R.__data[6]=k.elements[5],R.__data[7]=0,R.__data[8]=k.elements[6],R.__data[9]=k.elements[7],R.__data[10]=k.elements[8],R.__data[11]=0):(k.toArray(R.__data,N),N+=H.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(v,_,x,y){let A=v.value,S=_+"_"+x;if(y[S]===void 0)return typeof A=="number"||typeof A=="boolean"?y[S]=A:y[S]=A.clone(),!0;{let P=y[S];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return y[S]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(v){let _=v.uniforms,x=0,y=16;for(let S=0,P=_.length;S<P;S++){let T=Array.isArray(_[S])?_[S]:[_[S]];for(let M=0,R=T.length;M<R;M++){let L=T[M],I=Array.isArray(L.value)?L.value:[L.value];for(let N=0,E=I.length;N<E;N++){let k=I[N],H=b(k),B=x%y,Q=B%H.boundary,se=B+Q;x+=Q,se!==0&&y-se<H.storage&&(x+=y-se),L.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=H.storage}}}let A=x%y;return A>0&&(x+=y-A),v.__size=x,v.__cache={},this}function b(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var qc=class{constructor(e={}){let{canvas:t=Ed(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),b=new Int32Array(4),m=null,p=null,v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,y=!1;this._outputColorSpace=Ut;let A=0,S=0,P=null,T=-1,M=null,R=new ct,L=new ct,I=null,N=new je(0),E=0,k=t.width,H=t.height,B=1,Q=null,se=null,J=new ct(0,0,k,H),me=new ct(0,0,k,H),ze=!1,Ve=new Sr,ie=!1,j=!1,K=new Ye,le=new D,Ce=new ct,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function Ae(){return P===null?B:1}let z=n;function Ee(w,O){return t.getContext(w,O)}try{let w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",pe,!1),z===null){let O="webgl2";if(z=Ee(O,w),z===null)throw Ee(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Be,Re,ce,Ke,be,Ue,nt,Je,F,C,q,ne,oe,te,De,de,we,Ne,fe,Me,Xe,Y,$,ye;function V(){Be=new Sx(z),Be.init(),Y=new ey(z,Be),Re=new gx(z,Be,e,Y),ce=new $_(z,Be),Re.reversedDepthBuffer&&f&&ce.buffers.depth.setReversed(!0),Ke=new Ax(z),be=new k_,Ue=new Q_(z,Be,ce,be,Re,Y,Ke),nt=new xx(x),Je=new Mx(x),F=new Dg(z),$=new px(z,F),C=new wx(z,F,Ke,$),q=new Cx(z,C,F,Ke),fe=new Ex(z,Re,Ue),de=new bx(be),ne=new B_(x,nt,Je,Be,Re,$,de),oe=new sy(x,be),te=new V_,De=new j_(Be),Ne=new dx(x,nt,Je,ce,q,d,c),we=new Z_(x,q,Re),ye=new ry(z,Ke,Re,ce),Me=new mx(z,Be,Ke),Xe=new Tx(z,Be,Ke),Ke.programs=ne.programs,x.capabilities=Re,x.extensions=Be,x.properties=be,x.renderLists=te,x.shadowMap=we,x.state=ce,x.info=Ke}V();let he=new Xu(x,z);this.xr=he,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=Be.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Be.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(w){w!==void 0&&(B=w,this.setSize(k,H,!1))},this.getSize=function(w){return w.set(k,H)},this.setSize=function(w,O,W=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=w,H=O,t.width=Math.floor(w*B),t.height=Math.floor(O*B),W===!0&&(t.style.width=w+"px",t.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(k*B,H*B).floor()},this.setDrawingBufferSize=function(w,O,W){k=w,H=O,B=W,t.width=Math.floor(w*W),t.height=Math.floor(O*W),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(J)},this.setViewport=function(w,O,W,X){w.isVector4?J.set(w.x,w.y,w.z,w.w):J.set(w,O,W,X),ce.viewport(R.copy(J).multiplyScalar(B).round())},this.getScissor=function(w){return w.copy(me)},this.setScissor=function(w,O,W,X){w.isVector4?me.set(w.x,w.y,w.z,w.w):me.set(w,O,W,X),ce.scissor(L.copy(me).multiplyScalar(B).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(w){ce.setScissorTest(ze=w)},this.setOpaqueSort=function(w){Q=w},this.setTransparentSort=function(w){se=w},this.getClearColor=function(w){return w.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,W=!0){let X=0;if(w){let G=!1;if(P!==null){let re=P.texture.format;G=re===fc||re===hc||re===uc}if(G){let re=P.texture.type,_e=re===oi||re===ss||re===Cr||re===Rr||re===cc||re===lc,Pe=Ne.getClearColor(),ve=Ne.getClearAlpha(),qe=Pe.r,Ie=Pe.g,Ge=Pe.b;_e?(g[0]=qe,g[1]=Ie,g[2]=Ge,g[3]=ve,z.clearBufferuiv(z.COLOR,0,g)):(b[0]=qe,b[1]=Ie,b[2]=Ge,b[3]=ve,z.clearBufferiv(z.COLOR,0,b))}else X|=z.COLOR_BUFFER_BIT}O&&(X|=z.DEPTH_BUFFER_BIT),W&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Ne.dispose(),te.dispose(),De.dispose(),be.dispose(),nt.dispose(),Je.dispose(),q.dispose(),$.dispose(),ye.dispose(),ne.dispose(),he.dispose(),he.removeEventListener("sessionstart",Oe),he.removeEventListener("sessionend",$e),et.stop()};function ge(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let w=Ke.autoReset,O=we.enabled,W=we.autoUpdate,X=we.needsUpdate,G=we.type;V(),Ke.autoReset=w,we.enabled=O,we.autoUpdate=W,we.needsUpdate=X,we.type=G}function pe(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ae(w){let O=w.target;O.removeEventListener("dispose",ae),Fe(O)}function Fe(w){Z(w),be.remove(w)}function Z(w){let O=be.get(w).programs;O!==void 0&&(O.forEach(function(W){ne.releaseProgram(W)}),w.isShaderMaterial&&ne.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,W,X,G,re){O===null&&(O=ue);let _e=G.isMesh&&G.matrixWorld.determinant()<0,Pe=fs(w,O,W,X,G);ce.setMaterial(X,_e);let ve=W.index,qe=1;if(X.wireframe===!0){if(ve=C.getWireframeAttribute(W),ve===void 0)return;qe=2}let Ie=W.drawRange,Ge=W.attributes.position,tt=Ie.start*qe,ft=(Ie.start+Ie.count)*qe;re!==null&&(tt=Math.max(tt,re.start*qe),ft=Math.min(ft,(re.start+re.count)*qe)),ve!==null?(tt=Math.max(tt,0),ft=Math.min(ft,ve.count)):Ge!=null&&(tt=Math.max(tt,0),ft=Math.min(ft,Ge.count));let Dt=ft-tt;if(Dt<0||Dt===1/0)return;$.setup(G,X,Pe,W,ve);let Ct,St=Me;if(ve!==null&&(Ct=F.get(ve),St=Xe,St.setIndex(Ct)),G.isMesh)X.wireframe===!0?(ce.setLineWidth(X.wireframeLinewidth*Ae()),St.setMode(z.LINES)):St.setMode(z.TRIANGLES);else if(G.isLine){let Ze=X.linewidth;Ze===void 0&&(Ze=1),ce.setLineWidth(Ze*Ae()),G.isLineSegments?St.setMode(z.LINES):G.isLineLoop?St.setMode(z.LINE_LOOP):St.setMode(z.LINE_STRIP)}else G.isPoints?St.setMode(z.POINTS):G.isSprite&&St.setMode(z.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)dr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))St.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ze=G._multiDrawStarts,Lt=G._multiDrawCounts,dt=G._multiDrawCount,Fn=ve?F.get(ve).bytesPerElement:1,qs=be.get(X).currentProgram.getUniforms();for(let On=0;On<dt;On++)qs.setValue(z,"_gl_DrawID",On),St.render(Ze[On]/Fn,Lt[On])}else if(G.isInstancedMesh)St.renderInstances(tt,Dt,G.count);else if(W.isInstancedBufferGeometry){let Ze=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Lt=Math.min(W.instanceCount,Ze);St.renderInstances(tt,Dt,Lt)}else St.render(tt,Dt)};function Te(w,O,W){w.transparent===!0&&w.side===Ft&&w.forceSinglePass===!1?(w.side=Jt,w.needsUpdate=!0,An(w,O,W),w.side=gn,w.needsUpdate=!0,An(w,O,W),w.side=Ft):An(w,O,W)}this.compile=function(w,O,W=null){W===null&&(W=w),p=De.get(W),p.init(O),_.push(p),W.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),w!==W&&w.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let X=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let re=G.material;if(re)if(Array.isArray(re))for(let _e=0;_e<re.length;_e++){let Pe=re[_e];Te(Pe,W,G),X.add(Pe)}else Te(re,W,G),X.add(re)}),p=_.pop(),X},this.compileAsync=function(w,O,W=null){let X=this.compile(w,O,W);return new Promise(G=>{function re(){if(X.forEach(function(_e){be.get(_e).currentProgram.isReady()&&X.delete(_e)}),X.size===0){G(w);return}setTimeout(re,10)}Be.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let Se=null;function ot(w){Se&&Se(w)}function Oe(){et.stop()}function $e(){et.start()}let et=new ep;et.setAnimationLoop(ot),typeof self<"u"&&et.setContext(self),this.setAnimationLoop=function(w){Se=w,he.setAnimationLoop(w),w===null?et.stop():et.start()},he.addEventListener("sessionstart",Oe),he.addEventListener("sessionend",$e),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(O),O=he.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,O,P),p=De.get(w,_.length),p.init(O),_.push(p),K.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Ve.setFromProjectionMatrix(K,ti,O.reversedDepth),j=this.localClippingEnabled,ie=de.init(this.clippingPlanes,j),m=te.get(w,v.length),m.init(),v.push(m),he.enabled===!0&&he.isPresenting===!0){let re=x.xr.getDepthSensingMesh();re!==null&&lt(re,O,-1/0,x.sortObjects)}lt(w,O,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Q,se),He=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,He&&Ne.addToRenderList(m,w),this.info.render.frame++,ie===!0&&de.beginShadows();let W=p.state.shadowsArray;we.render(W,w,O),ie===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,G=m.transmissive;if(p.setupLights(),O.isArrayCamera){let re=O.cameras;if(G.length>0)for(let _e=0,Pe=re.length;_e<Pe;_e++){let ve=re[_e];Kt(X,G,w,ve)}He&&Ne.render(w);for(let _e=0,Pe=re.length;_e<Pe;_e++){let ve=re[_e];mt(m,w,ve,ve.viewport)}}else G.length>0&&Kt(X,G,w,O),He&&Ne.render(w),mt(m,w,O);P!==null&&S===0&&(Ue.updateMultisampleRenderTarget(P),Ue.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(x,w,O),$.resetDefaultState(),T=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],ie===!0&&de.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function lt(w,O,W,X){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Ve.intersectsSprite(w)){X&&Ce.setFromMatrixPosition(w.matrixWorld).applyMatrix4(K);let _e=q.update(w),Pe=w.material;Pe.visible&&m.push(w,_e,Pe,W,Ce.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Ve.intersectsObject(w))){let _e=q.update(w),Pe=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ce.copy(w.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ce.copy(_e.boundingSphere.center)),Ce.applyMatrix4(w.matrixWorld).applyMatrix4(K)),Array.isArray(Pe)){let ve=_e.groups;for(let qe=0,Ie=ve.length;qe<Ie;qe++){let Ge=ve[qe],tt=Pe[Ge.materialIndex];tt&&tt.visible&&m.push(w,_e,tt,W,Ce.z,Ge)}}else Pe.visible&&m.push(w,_e,Pe,W,Ce.z,null)}}let re=w.children;for(let _e=0,Pe=re.length;_e<Pe;_e++)lt(re[_e],O,W,X)}function mt(w,O,W,X){let G=w.opaque,re=w.transmissive,_e=w.transparent;p.setupLightsView(W),ie===!0&&de.setGlobalState(x.clippingPlanes,W),X&&ce.viewport(R.copy(X)),G.length>0&&on(G,O,W),re.length>0&&on(re,O,W),_e.length>0&&on(_e,O,W),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Kt(w,O,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new bn(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?Dn:oi,minFilter:wn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let re=p.state.transmissionRenderTarget[X.id],_e=X.viewport||R;re.setSize(_e.z*x.transmissionResolutionScale,_e.w*x.transmissionResolutionScale);let Pe=x.getRenderTarget(),ve=x.getActiveCubeFace(),qe=x.getActiveMipmapLevel();x.setRenderTarget(re),x.getClearColor(N),E=x.getClearAlpha(),E<1&&x.setClearColor(16777215,.5),x.clear(),He&&Ne.render(W);let Ie=x.toneMapping;x.toneMapping=Hi;let Ge=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),ie===!0&&de.setGlobalState(x.clippingPlanes,X),on(w,W,X),Ue.updateMultisampleRenderTarget(re),Ue.updateRenderTargetMipmap(re),Be.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let ft=0,Dt=O.length;ft<Dt;ft++){let Ct=O[ft],St=Ct.object,Ze=Ct.geometry,Lt=Ct.material,dt=Ct.group;if(Lt.side===Ft&&St.layers.test(X.layers)){let Fn=Lt.side;Lt.side=Jt,Lt.needsUpdate=!0,an(St,W,X,Ze,Lt,dt),Lt.side=Fn,Lt.needsUpdate=!0,tt=!0}}tt===!0&&(Ue.updateMultisampleRenderTarget(re),Ue.updateRenderTargetMipmap(re))}x.setRenderTarget(Pe,ve,qe),x.setClearColor(N,E),Ge!==void 0&&(X.viewport=Ge),x.toneMapping=Ie}function on(w,O,W){let X=O.isScene===!0?O.overrideMaterial:null;for(let G=0,re=w.length;G<re;G++){let _e=w[G],Pe=_e.object,ve=_e.geometry,qe=_e.group,Ie=_e.material;Ie.allowOverride===!0&&X!==null&&(Ie=X),Pe.layers.test(W.layers)&&an(Pe,O,W,ve,Ie,qe)}}function an(w,O,W,X,G,re){w.onBeforeRender(x,O,W,X,G,re),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(x,O,W,X,w,re),G.transparent===!0&&G.side===Ft&&G.forceSinglePass===!1?(G.side=Jt,G.needsUpdate=!0,x.renderBufferDirect(W,O,X,G,w,re),G.side=gn,G.needsUpdate=!0,x.renderBufferDirect(W,O,X,G,w,re),G.side=Ft):x.renderBufferDirect(W,O,X,G,w,re),w.onAfterRender(x,O,W,X,G,re)}function An(w,O,W){O.isScene!==!0&&(O=ue);let X=be.get(w),G=p.state.lights,re=p.state.shadowsArray,_e=G.state.version,Pe=ne.getParameters(w,G.state,re,O,W),ve=ne.getProgramCacheKey(Pe),qe=X.programs;X.environment=w.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(w.isMeshStandardMaterial?Je:nt).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,qe===void 0&&(w.addEventListener("dispose",ae),qe=new Map,X.programs=qe);let Ie=qe.get(ve);if(Ie!==void 0){if(X.currentProgram===Ie&&X.lightsStateVersion===_e)return Ti(w,Pe),Ie}else Pe.uniforms=ne.getUniforms(w),w.onBeforeCompile(Pe,x),Ie=ne.acquireProgram(Pe,ve),qe.set(ve,Ie),X.uniforms=Pe.uniforms;let Ge=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ge.clippingPlanes=de.uniform),Ti(w,Pe),X.needsLights=Hn(w),X.lightsStateVersion=_e,X.needsLights&&(Ge.ambientLightColor.value=G.state.ambient,Ge.lightProbe.value=G.state.probe,Ge.directionalLights.value=G.state.directional,Ge.directionalLightShadows.value=G.state.directionalShadow,Ge.spotLights.value=G.state.spot,Ge.spotLightShadows.value=G.state.spotShadow,Ge.rectAreaLights.value=G.state.rectArea,Ge.ltc_1.value=G.state.rectAreaLTC1,Ge.ltc_2.value=G.state.rectAreaLTC2,Ge.pointLights.value=G.state.point,Ge.pointLightShadows.value=G.state.pointShadow,Ge.hemisphereLights.value=G.state.hemi,Ge.directionalShadowMap.value=G.state.directionalShadowMap,Ge.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ge.spotShadowMap.value=G.state.spotShadowMap,Ge.spotLightMatrix.value=G.state.spotLightMatrix,Ge.spotLightMap.value=G.state.spotLightMap,Ge.pointShadowMap.value=G.state.pointShadowMap,Ge.pointShadowMatrix.value=G.state.pointShadowMatrix),X.currentProgram=Ie,X.uniformsList=null,Ie}function Xi(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=Ur.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Ti(w,O){let W=be.get(w);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function fs(w,O,W,X,G){O.isScene!==!0&&(O=ue),Ue.resetTextureUnits();let re=O.fog,_e=X.isMeshStandardMaterial?O.environment:null,Pe=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ln,ve=(X.isMeshStandardMaterial?Je:nt).get(X.envMap||_e),qe=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ie=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ge=!!W.morphAttributes.position,tt=!!W.morphAttributes.normal,ft=!!W.morphAttributes.color,Dt=Hi;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Dt=x.toneMapping);let Ct=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,St=Ct!==void 0?Ct.length:0,Ze=be.get(X),Lt=p.state.lights;if(ie===!0&&(j===!0||w!==M)){let vn=w===M&&X.id===T;de.setState(X,w,vn)}let dt=!1;X.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==Lt.state.version||Ze.outputColorSpace!==Pe||G.isBatchedMesh&&Ze.batching===!1||!G.isBatchedMesh&&Ze.batching===!0||G.isBatchedMesh&&Ze.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ze.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ze.instancing===!1||!G.isInstancedMesh&&Ze.instancing===!0||G.isSkinnedMesh&&Ze.skinning===!1||!G.isSkinnedMesh&&Ze.skinning===!0||G.isInstancedMesh&&Ze.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ze.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ze.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ze.instancingMorph===!1&&G.morphTexture!==null||Ze.envMap!==ve||X.fog===!0&&Ze.fog!==re||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==de.numPlanes||Ze.numIntersection!==de.numIntersection)||Ze.vertexAlphas!==qe||Ze.vertexTangents!==Ie||Ze.morphTargets!==Ge||Ze.morphNormals!==tt||Ze.morphColors!==ft||Ze.toneMapping!==Dt||Ze.morphTargetsCount!==St)&&(dt=!0):(dt=!0,Ze.__version=X.version);let Fn=Ze.currentProgram;dt===!0&&(Fn=An(X,O,G));let qs=!1,On=!1,to=!1,Nt=Fn.getUniforms(),Gn=Ze.uniforms;if(ce.useProgram(Fn.program)&&(qs=!0,On=!0,to=!0),X.id!==T&&(T=X.id,On=!0),qs||M!==w){ce.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Nt.setValue(z,"projectionMatrix",w.projectionMatrix),Nt.setValue(z,"viewMatrix",w.matrixWorldInverse);let En=Nt.map.cameraPosition;En!==void 0&&En.setValue(z,le.setFromMatrixPosition(w.matrixWorld)),Re.logarithmicDepthBuffer&&Nt.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Nt.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,On=!0,to=!0)}if(G.isSkinnedMesh){Nt.setOptional(z,G,"bindMatrix"),Nt.setOptional(z,G,"bindMatrixInverse");let vn=G.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Nt.setValue(z,"boneTexture",vn.boneTexture,Ue))}G.isBatchedMesh&&(Nt.setOptional(z,G,"batchingTexture"),Nt.setValue(z,"batchingTexture",G._matricesTexture,Ue),Nt.setOptional(z,G,"batchingIdTexture"),Nt.setValue(z,"batchingIdTexture",G._indirectTexture,Ue),Nt.setOptional(z,G,"batchingColorTexture"),G._colorsTexture!==null&&Nt.setValue(z,"batchingColorTexture",G._colorsTexture,Ue));let Wn=W.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&fe.update(G,W,Fn),(On||Ze.receiveShadow!==G.receiveShadow)&&(Ze.receiveShadow=G.receiveShadow,Nt.setValue(z,"receiveShadow",G.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Gn.envMap.value=ve,Gn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(Gn.envMapIntensity.value=O.environmentIntensity),On&&(Nt.setValue(z,"toneMappingExposure",x.toneMappingExposure),Ze.needsLights&&fi(Gn,to),re&&X.fog===!0&&oe.refreshFogUniforms(Gn,re),oe.refreshMaterialUniforms(Gn,X,B,H,p.state.transmissionRenderTarget[w.id]),Ur.upload(z,Xi(Ze),Gn,Ue)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ur.upload(z,Xi(Ze),Gn,Ue),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Nt.setValue(z,"center",G.center),Nt.setValue(z,"modelViewMatrix",G.modelViewMatrix),Nt.setValue(z,"normalMatrix",G.normalMatrix),Nt.setValue(z,"modelMatrix",G.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let vn=X.uniformsGroups;for(let En=0,Tl=vn.length;En<Tl;En++){let ds=vn[En];ye.update(ds,Fn),ye.bind(ds,Fn)}}return Fn}function fi(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Hn(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,O,W){let X=be.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),be.get(w.texture).__webglTexture=O,be.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let W=be.get(w);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0};let tn=z.createFramebuffer();this.setRenderTarget=function(w,O=0,W=0){P=w,A=O,S=W;let X=!0,G=null,re=!1,_e=!1;if(w){let ve=be.get(w);if(ve.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(z.FRAMEBUFFER,null),X=!1;else if(ve.__webglFramebuffer===void 0)Ue.setupRenderTarget(w);else if(ve.__hasExternalTextures)Ue.rebindTextures(w,be.get(w.texture).__webglTexture,be.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ge=w.depthTexture;if(ve.__boundDepthTexture!==Ge){if(Ge!==null&&be.has(Ge)&&(w.width!==Ge.image.width||w.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(w)}}let qe=w.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(_e=!0);let Ie=be.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ie[O])?G=Ie[O][W]:G=Ie[O],re=!0):w.samples>0&&Ue.useMultisampledRTT(w)===!1?G=be.get(w).__webglMultisampledFramebuffer:Array.isArray(Ie)?G=Ie[W]:G=Ie,R.copy(w.viewport),L.copy(w.scissor),I=w.scissorTest}else R.copy(J).multiplyScalar(B).floor(),L.copy(me).multiplyScalar(B).floor(),I=ze;if(W!==0&&(G=tn),ce.bindFramebuffer(z.FRAMEBUFFER,G)&&X&&ce.drawBuffers(w,G),ce.viewport(R),ce.scissor(L),ce.setScissorTest(I),re){let ve=be.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,ve.__webglTexture,W)}else if(_e){let ve=O;for(let qe=0;qe<w.textures.length;qe++){let Ie=be.get(w.textures[qe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+qe,Ie.__webglTexture,W,ve)}}else if(w!==null&&W!==0){let ve=be.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ve.__webglTexture,W)}T=-1},this.readRenderTargetPixels=function(w,O,W,X,G,re,_e,Pe=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=be.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(ve=ve[_e]),ve){ce.bindFramebuffer(z.FRAMEBUFFER,ve);try{let qe=w.textures[Pe],Ie=qe.format,Ge=qe.type;if(!Re.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-X&&W>=0&&W<=w.height-G&&(w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Pe),z.readPixels(O,W,X,G,Y.convert(Ie),Y.convert(Ge),re))}finally{let qe=P!==null?be.get(P).__webglFramebuffer:null;ce.bindFramebuffer(z.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(w,O,W,X,G,re,_e,Pe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=be.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(ve=ve[_e]),ve)if(O>=0&&O<=w.width-X&&W>=0&&W<=w.height-G){ce.bindFramebuffer(z.FRAMEBUFFER,ve);let qe=w.textures[Pe],Ie=qe.format,Ge=qe.type;if(!Re.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,tt),z.bufferData(z.PIXEL_PACK_BUFFER,re.byteLength,z.STREAM_READ),w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Pe),z.readPixels(O,W,X,G,Y.convert(Ie),Y.convert(Ge),0);let ft=P!==null?be.get(P).__webglFramebuffer:null;ce.bindFramebuffer(z.FRAMEBUFFER,ft);let Dt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Cd(z,Dt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,tt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,re),z.deleteBuffer(tt),z.deleteSync(Dt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,W=0){let X=Math.pow(2,-W),G=Math.floor(w.image.width*X),re=Math.floor(w.image.height*X),_e=O!==null?O.x:0,Pe=O!==null?O.y:0;Ue.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,W,0,0,_e,Pe,G,re),ce.unbindTexture()};let ra=z.createFramebuffer(),U=z.createFramebuffer();this.copyTextureToTexture=function(w,O,W=null,X=null,G=0,re=null){re===null&&(G!==0?(dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=G,G=0):re=0);let _e,Pe,ve,qe,Ie,Ge,tt,ft,Dt,Ct=w.isCompressedTexture?w.mipmaps[re]:w.image;if(W!==null)_e=W.max.x-W.min.x,Pe=W.max.y-W.min.y,ve=W.isBox3?W.max.z-W.min.z:1,qe=W.min.x,Ie=W.min.y,Ge=W.isBox3?W.min.z:0;else{let Wn=Math.pow(2,-G);_e=Math.floor(Ct.width*Wn),Pe=Math.floor(Ct.height*Wn),w.isDataArrayTexture?ve=Ct.depth:w.isData3DTexture?ve=Math.floor(Ct.depth*Wn):ve=1,qe=0,Ie=0,Ge=0}X!==null?(tt=X.x,ft=X.y,Dt=X.z):(tt=0,ft=0,Dt=0);let St=Y.convert(O.format),Ze=Y.convert(O.type),Lt;O.isData3DTexture?(Ue.setTexture3D(O,0),Lt=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ue.setTexture2DArray(O,0),Lt=z.TEXTURE_2D_ARRAY):(Ue.setTexture2D(O,0),Lt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let dt=z.getParameter(z.UNPACK_ROW_LENGTH),Fn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),qs=z.getParameter(z.UNPACK_SKIP_PIXELS),On=z.getParameter(z.UNPACK_SKIP_ROWS),to=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ct.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ct.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,qe),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ie),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ge);let Nt=w.isDataArrayTexture||w.isData3DTexture,Gn=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let Wn=be.get(w),vn=be.get(O),En=be.get(Wn.__renderTarget),Tl=be.get(vn.__renderTarget);ce.bindFramebuffer(z.READ_FRAMEBUFFER,En.__webglFramebuffer),ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,Tl.__webglFramebuffer);for(let ds=0;ds<ve;ds++)Nt&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,be.get(w).__webglTexture,G,Ge+ds),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,be.get(O).__webglTexture,re,Dt+ds)),z.blitFramebuffer(qe,Ie,_e,Pe,tt,ft,_e,Pe,z.DEPTH_BUFFER_BIT,z.NEAREST);ce.bindFramebuffer(z.READ_FRAMEBUFFER,null),ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||be.has(w)){let Wn=be.get(w),vn=be.get(O);ce.bindFramebuffer(z.READ_FRAMEBUFFER,ra),ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,U);for(let En=0;En<ve;En++)Nt?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wn.__webglTexture,G,Ge+En):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Wn.__webglTexture,G),Gn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,vn.__webglTexture,re,Dt+En):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,vn.__webglTexture,re),G!==0?z.blitFramebuffer(qe,Ie,_e,Pe,tt,ft,_e,Pe,z.COLOR_BUFFER_BIT,z.NEAREST):Gn?z.copyTexSubImage3D(Lt,re,tt,ft,Dt+En,qe,Ie,_e,Pe):z.copyTexSubImage2D(Lt,re,tt,ft,qe,Ie,_e,Pe);ce.bindFramebuffer(z.READ_FRAMEBUFFER,null),ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Gn?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(Lt,re,tt,ft,Dt,_e,Pe,ve,St,Ze,Ct.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Lt,re,tt,ft,Dt,_e,Pe,ve,St,Ct.data):z.texSubImage3D(Lt,re,tt,ft,Dt,_e,Pe,ve,St,Ze,Ct):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,re,tt,ft,_e,Pe,St,Ze,Ct.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,re,tt,ft,Ct.width,Ct.height,St,Ct.data):z.texSubImage2D(z.TEXTURE_2D,re,tt,ft,_e,Pe,St,Ze,Ct);z.pixelStorei(z.UNPACK_ROW_LENGTH,dt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Fn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,qs),z.pixelStorei(z.UNPACK_SKIP_ROWS,On),z.pixelStorei(z.UNPACK_SKIP_IMAGES,to),re===0&&O.generateMipmaps&&z.generateMipmap(Lt),ce.unbindTexture()},this.initRenderTarget=function(w){be.get(w).__webglFramebuffer===void 0&&Ue.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ue.setTextureCube(w,0):w.isData3DTexture?Ue.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ue.setTexture2DArray(w,0):Ue.setTexture2D(w,0),ce.unbindTexture()},this.resetState=function(){A=0,S=0,P=null,ce.reset(),$.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var oy=[{center:new D(-69,8,65),normal:new D(.7339,0,-.67926),offset:-95.8,reach:64},{center:new D(22,8,-75),normal:new D(-.9958,0,-.0911),offset:-15.1,reach:89}];function rp(s){let{renderer:e,scene:t,camera:n,climate:i}=s,r=i.uniforms,o=new bn(640,360,{type:Dn,minFilter:wn,generateMipmaps:!0}),a=new At,c=new D,l=new D,u=new Rt,h=0,f=null;return d=>{n.getWorldDirection(c);let g=s.level==="low"?null:oy.find(A=>n.position.distanceTo(A.center)<A.reach&&A.normal.dot(n.position)>A.offset+.6&&c.dot(A.normal)<-.14);if(!g){r.facadeMix.value=0,f=null;return}if(h-=d,f===g&&h>0)return;h=s.level==="high"?.085:.15,f=g;let b=s.level==="high"?768:512,m=Math.round(b/n.aspect);(o.width!==b||o.height!==m)&&o.setSize(b,m);let{normal:p,offset:v}=g;a.position.copy(n.position).addScaledVector(p,-2*(p.dot(n.position)-v)),a.up.copy(l.set(0,1,0).applyQuaternion(n.quaternion).reflect(p)),a.lookAt(c.reflect(p).add(a.position)),a.near=n.near,a.far=n.far,a.fov=n.fov,a.aspect=n.aspect,a._reversedDepth=n.reversedDepth,a.updateProjectionMatrix(),a.updateMatrixWorld();let _=e.getRenderTarget(),x=e.clippingPlanes[0],y=e.shadowMap.needsUpdate;u.copy(x),x.set(p,-v-.05),r.facadeMix.value=0,r.facadeMap.value=null,e.shadowMap.needsUpdate=!1;try{e.setRenderTarget(o),e.render(t,a),r.facadeMatrix.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),r.facadePlane.value.set(p.x,0,p.z,-v)}finally{e.setRenderTarget(_),x.copy(u),e.shadowMap.needsUpdate=y,r.facadeMap.value=o.texture}r.facadeMix.value=1}}function op(s){let{renderer:e,camera:t,scene:n,climate:i}=s,r=i.uniforms,o=new bn(448,252,{type:Dn,minFilter:_t,magFilter:_t}),a=new At,c=new D,l=new D,u=new D(0,1,0),h=new Rt(u.clone(),3e3);e.clippingPlanes=[h],r.floorImage.value=o.texture;let f=0,d=-1e3;return g=>{let{x:b,y:m,z:p}=t.position,v=null;if(b>-122&&b<-37&&p>54&&p<130&&m<3.45&&(v=.205),b>-108&&b<-46&&p>-31&&p<2&&m<3.45&&(v=.18),b>22&&b<106&&p>64&&p<111&&m>.4&&m<13&&(v=m>9.05?8.66:m>4.78?4.38:.16),b>-45&&b<45&&p>132&&p<196&&m<3.5&&(v=.18),v===null||m<v+.12||s.level==="low"){r.floorAmount.value=0,f=0;return}if(f-=g,f>0&&d===v)return;f=s.level==="high"?.082:.13,d=v;let _=s.level==="high"?640:448,x=Math.round(_/t.aspect);(o.width!==_||o.height!==x)&&o.setSize(_,x),t.updateMatrixWorld(),a.position.copy(t.position),a.position.y=2*v-m,a.up.copy(l.set(0,1,0).applyQuaternion(t.quaternion).reflect(u)),a.lookAt(c.set(0,0,-1).applyQuaternion(t.quaternion).reflect(u).add(a.position)),a.near=t.near,a.far=t.far,a.fov=t.fov,a.aspect=t.aspect,a._reversedDepth=t.reversedDepth,a.updateProjectionMatrix(),a.updateMatrixWorld();let y=e.getRenderTarget();h.constant=-v-.027,r.floorAmount.value=0,r.floorImage.value=null;let A=e.shadowMap.needsUpdate;e.shadowMap.needsUpdate=!1;try{e.setRenderTarget(o),e.render(n,a),r.floorProjection.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),r.floorHeight.value=v}finally{e.shadowMap.needsUpdate=A,h.constant=3e3,e.setRenderTarget(y),r.floorImage.value=o.texture}r.floorAmount.value=1}}async function ap(s,e,t){let[n,i]=await Promise.all([e.loadAsync("turf.glb"),fetch("\u8349\u576A\u70B9\u4F4D.bin").then(g=>{if(!g.ok)throw Error("\u8349\u576A\u70B9\u4F4D");return g.arrayBuffer()})]),r=new Float32Array(i),o=new Map,a=12,c={value:21},l=new pt,u=[];n.scene.traverse(g=>{g.isMesh&&(u[Number(g.name.match(/(\d+)$/)[1])]=g)});for(let g of u){let b=g.material;b.side=Ft,b.roughness=.89,b.onBeforeCompile=m=>{Object.assign(m.uniforms,{swardRange:c,swardField:t.swardField,eGrass:t.eGrass,eClock:t.eClock,eWind:t.eWind}),m.vertexShader=`uniform float swardRange,eClock,eWind;varying float bladeHeight;varying vec2 rootUV;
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
    reflectedLight.indirectDiffuse+=.055*bladeHeight*diffuseColor.rgb;`)}}for(let g=0;g<r.length;g+=6){let b=r[g],m=r[g+2],p=r[g+5],v=Math.floor(b/a),_=Math.floor(m/a),x=v+","+_+","+p;o.has(x)||o.set(x,{x:(v+.5)*a,z:(_+.5)*a,kind:p,indices:[]}),o.get(x).indices.push(g)}let h=new kt;h.name="\u8FD1\u666F\u4FEE\u526A\u8349\u53F6",s.add(h);for(let g of o.values()){let b=u[g.kind],m=new Rn(b.geometry,b.material,g.indices.length);g.indices.forEach((p,v)=>{l.position.set(r[p],r[p+1]-.001,r[p+2]),l.rotation.y=-r[p+3],l.scale.setScalar(r[p+4]),l.updateMatrix(),m.setMatrixAt(v,l.matrix)}),m.computeBoundingSphere(),m.receiveShadow=!0,m.visible=!1,h.add(m),g.mesh=m,delete g.indices}let f=-1,d=0;return(g,b,m,p)=>{d+=g;let v={low:13,mid:21,high:31}[m];if(d<.13&&f===v)return;d=0,f=c.value=v;let _=(v+a*.73)**2;for(let x of o.values())x.mesh.visible=!p&&(x.x-b.position.x)**2+(x.z-b.position.z)**2+b.position.y**2<_}}function Br(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Vt,l=0;for(let u=0;u<s.length;++u){let h=s[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=s[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=cp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let b=0;b<o[u].length;++b)d.push(o[u][b][f]);let g=cp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function cp(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new xt(o,t,n),c=0;for(let l=0;l<s.length;++l){let u=s[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let b=u.getComponent(f,g);a.setComponent(f+h,g,b)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function ju(s,e){if(e===Mu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Dr||e===Vo){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Dr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Kc=class extends yi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new eh(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new ph(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ki.extractUrlBase(e);o=ki.resolveURL(l,this.path)}else o=ki.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Tr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===dp){try{o[rt.KHR_BINARY_GLTF]=new mh(e)}catch(h){i&&i(h);return}r=JSON.parse(o[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Mh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case rt.KHR_MATERIALS_UNLIT:o[h]=new $u;break;case rt.KHR_DRACO_MESH_COMPRESSION:o[h]=new gh(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:o[h]=new bh;break;case rt.KHR_MESH_QUANTIZATION:o[h]=new xh;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function ay(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ju=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new je(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],ln);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ls(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Bi(u),l.distance=h;break;case"spot":l=new Do(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Si(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},$u=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return un}extendParams(e,t,n){let i=[];e.color=new je(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],ln),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ut))}return Promise.all(i)}},Qu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},eh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new We(a,a)}return Promise.all(r)}},th=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},nh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},ih=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new je(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],ln)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ut)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},sh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},rh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new je().setRGB(a[0],a[1],a[2],ln),Promise.all(r)}},oh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},ah=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new je().setRGB(a[0],a[1],a[2],ln),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ut)),Promise.all(r)}},ch=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},lh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},uh=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},hh=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},fh=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},dh=class{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},ph=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Yn.TRIANGLES&&l.mode!==Yn.TRIANGLE_STRIP&&l.mode!==Yn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let g of h){let b=new Ye,m=new D,p=new zt,v=new D(1,1,1),_=new Rn(g.geometry,g.material,f);for(let x=0;x<f;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&v.fromBufferAttribute(c.SCALE,x),_.setMatrixAt(x,b.compose(m,p,v));for(let x in c)if(x==="_COLOR_0"){let y=c[x];_.instanceColor=new Qi(y.array,y.itemSize,y.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);pt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),d.push(_)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},dp="glTF",Wo=12,lp={JSON:1313821514,BIN:5130562},mh=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Wo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==dp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Wo,r=new DataView(e,Wo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===lp.JSON){let l=new Uint8Array(e,Wo+o,a);this.content=n.decode(l)}else if(c===lp.BIN){let l=Wo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},gh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=yh[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=yh[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=kr[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let g in d.attributes){let b=d.attributes[g],m=c[g];m!==void 0&&(b.normalized=m)}h(d)},a,l,ln,f)})})}},bh=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},xh=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},Zc=class extends Ui{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,g=e*l,b=g-l,m=-2*d+3*f,p=d-f,v=1-m,_=p-f+h;for(let x=0;x!==a;x++){let y=o[b+x+a],A=o[b+x+c]*u,S=o[g+x+a],P=o[g+x]*u;r[x]=v*y+_*A+m*S+p*P}return r}},cy=new zt,_h=class extends Zc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return cy.fromArray(r).normalize().toArray(r),r}},Yn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},kr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},up={9728:cn,9729:_t,9984:oc,9985:Er,9986:Fs,9987:wn},hp={33071:di,33648:ur,10497:ii},Yu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},yh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},rs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ly={CUBICSPLINE:void 0,LINEAR:ws,STEP:Ss},Ku={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function uy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Rs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gn})),s.DefaultMaterial}function Hs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Si(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function hy(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function fy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function dy(s){let e,t=s.extensions&&s.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Zu(t.attributes):e=s.indices+":"+Zu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Zu(s.targets[n]);return e}function Zu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function vh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function py(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var my=new Ye,Mh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ay,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new ts(this.options.manager):this.textureLoader=new Lo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Tr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Hs(r,a,i),Si(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(ki.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Yu[i.type],a=kr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new xt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Yu[i.type],l=kr[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,b,m;if(d&&d!==h){let p=Math.floor(f/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,_=t.cache.get(v);_||(b=new l(a,p*d,i.count*d/u),_=new yr(b,d/u),t.cache.add(v,_)),m=new vr(_,c,f%d/u,g)}else a===null?b=new l(i.count*c):b=new l(a,f,i.count*c),m=new xt(b,c,g);if(i.sparse!==void 0){let p=Yu.SCALAR,v=kr[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,y=new v(o[1],_,i.sparse.count*p),A=new l(o[2],x,i.sparse.count*c);a!==null&&(m=new xt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let S=0,P=y.length;S<P;S++){let T=y[S];if(m.setX(T,A[S*c]),c>=2&&m.setY(T,A[S*c+1]),c>=3&&m.setZ(T,A[S*c+2]),c>=4&&m.setW(T,A[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=up[f.magFilter]||_t,u.minFilter=up[f.minFilter]||wn,u.wrapS=hp[f.wrapS]||ii,u.wrapT=hp[f.wrapT]||ii,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==cn&&u.minFilter!==_t,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(b){let m=new Zt(b);m.needsUpdate=!0,f(m)}),t.load(ki.resolveURL(h,r.path),g,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Si(h,o),h.userData.mimeType=o.mimeType||py(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new es,Cn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new wr,Cn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Rs}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[rt.KHR_MATERIALS_UNLIT]){let h=i[rt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new je(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],ln),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Ut)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ft);let u=r.alphaMode||Ku.OPAQUE;if(u===Ku.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Ku.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==un&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new We(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==un&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==un){let h=r.emissiveFactor;a.emissive=new je().setRGB(h[0],h[1],h[2],ln)}return r.emissiveTexture!==void 0&&o!==un&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ut)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Si(h,r),t.associations.set(h,{materials:e}),r.extensions&&Hs(i,h,r),h})}createUniqueName(e){let t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return fp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=dy(l),h=i[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=fp(new Vt,l,t),i[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?uy(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let b=u[d],m=o[d],p,v=l[d];if(m.mode===Yn.TRIANGLES||m.mode===Yn.TRIANGLE_STRIP||m.mode===Yn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Mo(b,v):new Pt(b,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Yn.TRIANGLE_STRIP?p.geometry=ju(p.geometry,Vo):m.mode===Yn.TRIANGLE_FAN&&(p.geometry=ju(p.geometry,Dr));else if(m.mode===Yn.LINES)p=new wo(b,v);else if(m.mode===Yn.LINE_STRIP)p=new As(b,v);else if(m.mode===Yn.LINE_LOOP)p=new To(b,v);else if(m.mode===Yn.POINTS)p=new Es(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&fy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Si(p,r),m.extensions&&Hs(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Hs(i,h[0],r),h[0];let f=new kt;r.extensions&&Hs(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new At(vt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ds(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Si(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new Ye;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new So(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],g=i.samplers[d.sampler],b=d.target,m=b.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;b.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(g),u.push(b))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],b=h[3],m=h[4],p=[];for(let _=0,x=f.length;_<x;_++){let y=f[_],A=d[_],S=g[_],P=b[_],T=m[_];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let M=n._createAnimationTracks(y,A,S,P,T);if(M)for(let R=0;R<M.length;R++)p.push(M[R])}let v=new Ps(r,void 0,p);return Si(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,my)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Mr:l.length>1?u=new kt:l.length===1?u=l[0]:u=new pt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Si(u,r),r.extensions&&Hs(n,u,r),r.matrix!==void 0){let h=new Ye;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new kt;n.name&&(r.name=i.createUniqueName(n.name)),Si(r,n),n.extensions&&Hs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof Cn||f instanceof Zt)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];rs[r.path]===rs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(rs[r.path]){case rs.weights:l=bi;break;case rs.rotation:l=xi;break;case rs.translation:case rs.scale:l=_i;break;default:switch(n.itemSize){case 1:l=bi;break;case 2:case 3:default:l=_i;break}break}let u=i.interpolation!==void 0?ly[i.interpolation]:ws,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+rs[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=vh(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof xi?_h:Zc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function gy(s,e,t){let n=e.attributes,i=new ut;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),a.normalized){let u=vh(kr[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,c=new D;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let b=vh(kr[f.componentType]);c.multiplyScalar(b)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new xn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function fp(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=yh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return at.workingColorSpace!==ln&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),Si(s,e),gy(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?hy(s,e.targets,t):s})}var pp=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?a(e):a(s),r,o=WebAssembly.instantiate(i,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function a(p){for(var v=new Uint8Array(p.length),_=0;_<p.length;++_){var x=p.charCodeAt(_);v[_]=x>96?x-97:x>64?x-39:x+4}for(var y=0,_=0;_<p.length;++_)v[y++]=v[_]<60?n[v[_]]:(v[_]-60)*64+v[++_];return v.buffer.slice(0,y)}function c(p,v,_,x,y,A,S){var P=p.exports.sbrk,T=x+3&-4,M=P(T*y),R=P(A.length),L=new Uint8Array(p.exports.memory.buffer);L.set(A,R);var I=v(M,x,y,R,A.length);if(I==0&&S&&S(M,T,y),_.set(L.subarray(M,M+x*y)),P(M-P(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(p){var v={object:new Worker(p),pending:0,requests:{}};return v.object.onmessage=function(_){var x=_.data;v.pending-=x.count,v.requests[x.id][x.action](x.value),delete v.requests[x.id]},v}function g(p){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),_=new Blob([v],{type:"text/javascript"}),x=URL.createObjectURL(_),y=h.length;y<p;++y)h[y]=d(x);for(var y=p;y<h.length;++y)h[y].object.postMessage({});h.length=p,URL.revokeObjectURL(x)}function b(p,v,_,x,y){for(var A=h[0],S=1;S<h.length;++S)h[S].pending<A.pending&&(A=h[S]);return new Promise(function(P,T){var M=new Uint8Array(_),R=++f;A.pending+=p,A.requests[R]={resolve:P,reject:T},A.object.postMessage({id:R,count:p,size:v,source:M,mode:x,filter:y},[M.buffer])})}function m(p){var v=p.data;if(!v.id)return self.close();self.ready.then(function(_){try{var x=new Uint8Array(v.count*v.size);c(_,_.exports[v.mode],x,v.count,v.size,v.source,_.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:x},[x.buffer])}catch(y){self.postMessage({id:v.id,count:v.count,action:"reject",value:y})}})}return{ready:o,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,v,_,x,y){c(r,r.exports.meshopt_decodeVertexBuffer,p,v,_,x,r.exports[l[y]])},decodeIndexBuffer:function(p,v,_,x){c(r,r.exports.meshopt_decodeIndexBuffer,p,v,_,x)},decodeIndexSequence:function(p,v,_,x){c(r,r.exports.meshopt_decodeIndexSequence,p,v,_,x)},decodeGltfBuffer:function(p,v,_,x,y,A){c(r,r.exports[u[y]],p,v,_,x,r.exports[l[A]])},decodeGltfBufferAsync:function(p,v,_,x,y){return h.length>0?b(p,v,_,u[x],l[y]):o.then(function(){var A=new Uint8Array(p*v);return c(r,r.exports[u[x]],A,p,v,_,r.exports[l[y]]),A})}}})();var os=class extends Kc{constructor(e){super(e),this.setMeshoptDecoder(pp)}};function mp(){let t=new Uint8Array(40960),n=[-18.6,-15.85,-12.85,-9.75,8.6,11.45],i=[4.25,13.2,-22,-27.9,-32];for(let o=0;o<128;o++)for(let a=0;a<320;a++){let c=-40+60*(a+.5)/320,l=-5+24*(o+.5)/128,u=0;for(let d of n){let g=(c-d)**2+(l-1.85)**2;u=Math.max(u,.81*Math.exp(-g/.079)+.16*Math.exp(-g/.31))}for(let d of i){let g=(c-d)**2+(l-2.8)**2;u=Math.max(u,.45*Math.exp(-g/.21))}let h=Math.max(0,Math.abs(c+17.35)-2.34),f=Math.max(0,Math.abs(l+.8)-1.3);u=Math.max(u,.42*Math.exp(-(h**2+f**2)/.19)),t[o*320+a]=Math.min(255,Math.round(u*255))}let r=new gi(t,320,128,ai);return r.minFilter=r.magFilter=_t,r.needsUpdate=!0,r}var gp=`
float cHash(vec2 p){return fract(sin(dot(mod(p,217.),vec2(37.17,79.63)))*4375.13);}
float cNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(cHash(i),cHash(i+vec2(1,0)),f.x),mix(cHash(i+vec2(0,1)),cHash(i+1.),f.x),f.y);}
`;function by(s){if(s.getAttribute("leafCenter"))return;let e=s.attributes.position,t=s.index,n=new Int32Array(e.count),i=new Map,r=c=>{for(;n[c]!==c;)n[c]=n[n[c]],c=n[c];return c};for(let c=0;c<e.count;c++){let l=[e.getX(c),e.getY(c),e.getZ(c)].map(u=>Math.round(u*1e4)).join("/");n[c]=i.get(l)??c,i.set(l,c)}for(let c=0;c<(t?.count||e.count);c+=3){let l=r(t?t.getX(c):c);n[r(t?t.getX(c+1):c+1)]=l,n[r(t?t.getX(c+2):c+2)]=l}let o=new Map,a=new Float32Array(e.count*3);for(let c=0;c<e.count;c++){let l=r(c),u=o.get(l)||[0,0,0,0];u[0]+=e.getX(c),u[1]+=e.getY(c),u[2]+=e.getZ(c),u[3]++,o.set(l,u)}for(let c=0;c<e.count;c++){let l=o.get(r(c));for(let u=0;u<3;u++)a[c*3+u]=l[u]/l[3]}s.setAttribute("leafCenter",new xt(a,3))}function bp(s){let e=new WeakSet,t=new Map,n=[];function i(r,o){if(!r.isMesh||!r.material?.isMeshStandardMaterial)return;let a=r.material,c=a.name,l=r.name+" "+(r.parent?.name||""),u=o==="juewen"||r.userData.building==="ZHC-004",h=!!r.geometry.getAttribute("_accessibility"),f=o==="avenue"&&/阔叶/.test(c),d=c==="11 \u6CB3\u5CB8\u8349\u53F6",g=d||f||o==="planting"&&/植被叶色|叶色|草叶|草花|芒草/.test(c),b=f||g&&/落叶乔木/.test(l),m=o==="planting"&&/树皮/.test(c);if(g){let J=a.uuid+(b?"decid":"ground");t.has(J)||t.set(J,a.clone()),r.material=t.get(J),b&&by(r.geometry)}let p=r.material;if(e.has(p))return;e.add(p);let v=/玻璃/.test(c),_=/朱雀河/.test(c),x=/草坪|秋草与裸土|场边种植土|远景草木地/.test(c),y=c==="P2 \u8349\u576A",A=/板铺步道|广场灰砖|门前细缝灰石板/.test(c),S=/沥青|板铺步道|扇弧小料石|广场灰砖|门前细缝灰石板|扇形石铺/.test(c),P=/混凝土|矿物墙面|水平石材|屋面|教学楼砂色|暖砂色露骨料|墙体/.test(c),T=/公共空间地坪|抛光|前厅浅石面|餐厅楼板|公共地面细粒石|枫木拼板/.test(c),M=/抛光水磨石|公共地面细粒石|公共空间地坪|餐厅楼板|暖砂色露骨料|粗磨花岗石|教学楼砂色|校门 · 浅灰清水/.test(c),R=/炭灰座椅软包|反声顶浅色面|厅壁哑光灰|舞台与阶梯木面|舞台深色/.test(c),L=/枫木拼板/.test(c),I=/校门 · 浅灰清水/.test(c),N=/道路沥青/.test(c),E=/枫木拼板|白蜡木|阶梯木面|体育木地板/.test(c),k=/软包|织物/.test(c),H=/窗框|阳极铝|喷粉金属/.test(c),B=/灯具乳白|乳白漫射|07 线灯/.test(c);(v||_||B)&&n.push({m:p,glass:v,water:_,lamp:B,original:p.envMapIntensity});let Q=p.onBeforeCompile.bind(p),se=p.customProgramCacheKey();p.onBeforeCompile=(J,me)=>{Q(J,me),Object.assign(J.uniforms,s),J.vertexShader=`${h?"attribute float _accessibility;varying float fAccess;":""}varying vec3 wPosition; uniform float eClock,eWind,eWinter; ${b?"attribute vec3 leafCenter;":""}
`+J.vertexShader,J.vertexShader=J.vertexShader.replace("#include <project_vertex>",`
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
    #include <project_vertex>`),J.fragmentShader=`${h?"varying float fAccess;":""}${u?"uniform highp sampler3D localSky;":""}varying vec3 wPosition; uniform float eClock,eWind,eWet,eRain,eSnow,eNight,eWinter,eWater;uniform vec3 eLeaf,eGrass,eWake; ${_?"uniform sampler2D riverImage; uniform float riverMix; uniform mat4 riverProjection;":""}${T?"uniform sampler2D floorImage;uniform mat4 floorProjection;uniform float floorHeight,floorAmount;":""}${v?"uniform sampler2D facadeMap;uniform mat4 facadeMatrix;uniform vec4 facadePlane;uniform float facadeMix;":""}uniform sampler2D swardField,mineralTile;uniform sampler2D roofMap,groundContext,swardMap,gateContact; uniform highp sampler3D skyAccess; uniform float eAutumn;
`+gp+J.fragmentShader,J.fragmentShader=J.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float outsideRoof=texture2D(roofMap,(wPosition.xz+vec2(320.,280.))/640.).r*42.5;
    float exposed=smoothstep(-.8,.0,wPosition.y-outsideRoof);
    float wetPattern=cNoise(wPosition.xz*.19)*.60+.4*cNoise(wPosition.xz*.61);
    float dampness=eWet*${g?"1.":v||P?"mix(.40,1.,exposed)":"exposed"};
    vec2 contextRG=texture2D(groundContext,(wPosition.xz+vec2(320.,280.))/640.).rg;
    float puddle=smoothstep(.64,.79,wetPattern)*dampness;
    ${g?`diffuseColor.rgb*=mix(vec3(1.),${b?"eLeaf":"eGrass"},.32+.67*cNoise(wPosition.xz*.045));`:""}
    ${E||k||H||P?`vec2 grainUV=vec2(wPosition.x+wPosition.y*.49,wPosition.z+wPosition.y*.81)*${E?"vec2(7.,78.)":k?"vec2(180.,205.)":H?"vec2(32.,80.)":"vec2(5.,8.)"};
     float resolved=1.-smoothstep(.12,.7,max(fwidth(grainUV.x),fwidth(grainUV.y)));
     float grain=(cNoise(grainUV)-.5)*resolved;
     diffuseColor.rgb*=1.+grain*${E?".19":k?".14":".067"};`:""}
    ${M?`vec3 faceN=abs(normalize(cross(dFdx(wPosition),dFdy(wPosition))));
     vec2 mineralUV=faceN.y>.72?wPosition.xz:vec2(faceN.x>faceN.z?wPosition.z:wPosition.x,wPosition.y);
     vec3 chip=texture2D(mineralTile,mineralUV/.68).rgb;
     diffuseColor.rgb*=1.+(chip.r-.498)*${T?1.65:.78};
     ${T?`vec2 grid=mineralUV/1.0;vec2 footprint=max(fwidth(grid),.00005);
     vec2 edge=abs(fract(grid+.5)-.5);vec2 seam=(1.-smoothstep(vec2(.0008),vec2(.0008)+footprint,edge))/(1.+footprint*90.);
     diffuseColor.rgb*=1.-max(seam.x,seam.y)*.42;`:""}`:""}
    ${I?`vec2 formUV=vec2(dot(wPosition.xz,vec2(.573576,-.819152)),wPosition.y);
     float mottling=cNoise(formUV*2.2)*.36+cNoise(formUV*10.6)*.39+cNoise(formUV*25.)*.25;
     float sand=cNoise(formUV*230.)*(1.-smoothstep(.2,1.,max(fwidth(formUV.x),fwidth(formUV.y))*230.));
     diffuseColor.rgb*=.79+.37*mottling+.075*sand;`:""}
    ${N?"vec2 gritUV=wPosition.xz*83.;float grit=(cNoise(gritUV)-.5)*(1.-smoothstep(.2,1.3,max(fwidth(gritUV.x),fwidth(gritUV.y))));diffuseColor.rgb*=(.91+.17*cNoise(wPosition.xz*.45)+grit*.28)*.84;":""}
    ${x?"diffuseColor.rgb*=eGrass;":""}
    ${y?`vec2 soilUV=wPosition.xz/1.8;vec3 cutGrass=texture2D(swardMap,soilUV).rgb;
     vec3 rotatedGrass=texture2D(swardMap,mat2(.8,-.6,.6,.8)*soilUV*.79).rgb;
     float soilPatch=cNoise(wPosition.xz*.073)*.63+cNoise(wPosition.xz*.32)*.37;
     diffuseColor.rgb=mix(cutGrass,rotatedGrass,smoothstep(.27,.77,soilPatch))*(.72+.35*soilPatch)*eGrass*mix(vec3(.95,1.,.91),vec3(.86,.73,.57),eAutumn);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.18,.14,.076)*eGrass,.13*smoothstep(.61,.85,soilPatch));`:""}
    ${y?`float vigor=smoothstep(.24,.75,texture2D(swardField,vec2(wPosition.x,-wPosition.z)/42.).r);
     diffuseColor.rgb*=mix(vec3(.52,.68,.46),vec3(1.49,1.16,.87),vigor);`:""}
    ${A?`vec2 pUV=wPosition.xz/vec2(.82,.43);pUV.x+=mod(floor(pUV.y),2.)*.5;
     vec2 edge=abs(fract(pUV+.5)-.5),footprint=max(fwidth(pUV),vec2(.0005));
     float joint=max((1.-smoothstep(.003,.003+footprint.x,edge.x))/(1.+footprint.x*35.),(1.-smoothstep(.005,.005+footprint.y,edge.y))/(1.+footprint.y*30.));
     diffuseColor.rgb*=1.-.31*joint;
     diffuseColor.rgb*=.964+.07*cHash(floor(pUV));`:""}
    ${S||P||x||g?"diffuseColor.rgb*=1.-dampness*"+(S?".32":".15")+";":""}
    ${S||x?`vec2 litterUV=wPosition.xz*5.;vec2 cell=floor(litterUV),leafUV=fract(litterUV)-.5;
     float seed=cHash(cell);float leaf=(1.-smoothstep(.14,.24,length(vec2(leafUV.x+leafUV.y*(seed-.5),leafUV.y*1.9))))*step(.82,seed)*contextRG.r*eAutumn;
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.29,.15,.052),leaf*(1.-smoothstep(5.,24.,length(vViewPosition))));`:""}
    ${!_&&!v&&!m?`vec3 surfaceN=normalize(cross(dFdx(wPosition),dFdy(wPosition)));
     float deposit=eSnow*exposed*smoothstep(.48,.92,surfaceN.y)*(.42+.55*wetPattern);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.79,.83),deposit*${g?".48":".87"});`:""}`),J.fragmentShader=J.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
    ${M?"roughnessFactor=clamp(roughnessFactor+(chip.r-.50)*.26,.21,.94);":""}
    ${L?"roughnessFactor=clamp(roughnessFactor+.14,.39,.53);":""}
    ${E||k||H||P?"roughnessFactor=clamp(roughnessFactor+grain*.14,.055,.98);":""}
    ${S?"roughnessFactor=mix(roughnessFactor,max(.14,roughnessFactor*.49),dampness);roughnessFactor=mix(roughnessFactor,.075,puddle*.79);":P||g?"roughnessFactor*=1.-.28*dampness;":""}`),J.fragmentShader=J.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
    ${M?`vec2 slopes=chip.gb-vec2(.502);vec3 axisU=faceN.y>.72||faceN.z>=faceN.x?vec3(1,0,0):vec3(0,0,1);vec3 axisV=faceN.y>.72?vec3(0,0,1):vec3(0,1,0);normal=normalize(normal+mat3(viewMatrix)*(axisU*slopes.x+axisV*slopes.y)*${T?.15:.42});`:""}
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
     float bead=1.-smoothstep(.03,.17,length(drop*vec2(1.3,.8)));normal.xy+=drop*bead*eWet*.13*(1.-smoothstep(1.,7.,length(vViewPosition)));`:""}`),v&&(J.fragmentShader=J.fragmentShader.replace("#include <opaque_fragment>",`if(facadeMix>.5){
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
    #include <opaque_fragment>`)),g&&(J.fragmentShader=J.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*.045;`)),!_&&!v&&(J.fragmentShader=J.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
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
     ${L?`vec2 glazingOffset=wPosition.xz-vec2(66.,84.);
       float windowFill=.20+.15*exp(-dot(glazingOffset,glazingOffset)*.0018);
       reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.98,.82,.62)*windowFill*(1.-eNight);`:""}
     ${S||x?`vec2 gateDelta=wPosition.xz-vec2(73.209655,149.79822);
     vec2 gateUV=(vec2(dot(gateDelta,vec2(.573576,-.819152)),dot(gateDelta,vec2(.819152,.573576)))+vec2(40.,5.))/vec2(60.,24.);
     if(all(greaterThanEqual(gateUV,vec2(0.)))&&all(lessThanEqual(gateUV,vec2(1.)))&&wPosition.y<.30){
      float contact=texture2D(gateContact,gateUV).r;reflectedLight.indirectDiffuse*=1.-.67*contact;reflectedLight.directDiffuse*=1.-.38*contact;
     }`:""}`)),(S||x)&&(J.fragmentShader=J.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight+=contextRG.g*eNight*diffuseColor.rgb*vec3(1.5,.97,.48);
    #if defined(USE_ENVMAP) && defined(ENVMAP_TYPE_CUBE_UV)
    vec3 reflectDir=reflect(normalize(wPosition-cameraPosition),inverseTransformDirection(normal,viewMatrix));
    outgoingLight=mix(outgoingLight,textureCubeUV(envMap,reflectDir,.17).rgb*(.09+.55*(1.-eNight)),puddle*.40*(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.)));
    #endif
    #include <opaque_fragment>`)),T&&(J.fragmentShader=J.fragmentShader.replace("#include <opaque_fragment>",`vec3 floorN=inverseTransformDirection(normal,viewMatrix);
    if(floorAmount>.5&&floorN.y>.76&&abs(wPosition.y-floorHeight)<.16){
     vec4 pClip=floorProjection*vec4(wPosition,1.);vec2 pUV=pClip.xy/max(.01,pClip.w)*.5+.5;
     float bounds=smoothstep(.0,.035,min(min(pUV.x,pUV.y),min(1.-pUV.x,1.-pUV.y)));
     float glancing=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
     vec2 radius=vec2(.0035,.007)*(1.+roughnessFactor*1.6);
     vec3 reflected=texture2D(floorImage,clamp(pUV,.002,.998)).rgb*.36;
     reflected+=.16*(texture2D(floorImage,clamp(pUV+radius,.002,.998)).rgb+texture2D(floorImage,clamp(pUV-radius,.002,.998)).rgb+texture2D(floorImage,clamp(pUV+vec2(-radius.x,radius.y),.002,.998)).rgb+texture2D(floorImage,clamp(pUV+vec2(radius.x,-radius.y),.002,.998)).rgb);
     outgoingLight=mix(outgoingLight,reflected*vec3(.89,.90,.88),bounds*(${L?".019+.12":".038+.21"}*glancing));
    }
    #include <opaque_fragment>`)),_&&(J.fragmentShader=J.fragmentShader.replace("#include <opaque_fragment>",`float nearBank=smoothstep(14.,23.,abs(wPosition.z-(-145.4+.089*wPosition.x)));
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
    #include <opaque_fragment>`))},p.customProgramCacheKey=()=>se+["weather12",d,R,M,L,h,u,T,I,N,f,y,A,g,b,m,v,_,x,S,P,E,k,H].join(":"),p.needsUpdate=!0}return{bind:i,materials:n,noise:gp}}function xp(){let s=null,e=1,t,n,i,r,o,a,c,l,u,h,f=0,d=0,g=0;function b(x,y=0){let A=t.createGain();return A.gain.value=y,A.connect(x),A}function m(x,y,A,S){let P=t.createBuffer(1,t.sampleRate*5,t.sampleRate),T=P.getChannelData(0),M=0;for(let E=0;E<T.length;E++)M=.82*M+.18*(Math.random()*2-1),T[E]=M;let R=t.createBufferSource(),L=t.createBiquadFilter(),I=t.createStereoPanner();R.buffer=P,R.loop=!0,L.type=A,L.frequency.value=y,I.pan.value=S,R.connect(L).connect(I);let N=b(x);return I.connect(N),R.start(),{g:N,filter:L,stereo:I}}function p(){if(!t){let x=window.AudioContext||window.webkitAudioContext;if(!x)return;t=new x;let y=b(t.destination,.84);n=m(y,520,"lowpass",-.24).g,o=m(y,2400,"bandpass",.42).g;let A=m(y,2700,"lowpass",.08);i=A.g,l=A.filter;let S=m(y,900,"bandpass",-.57);r=S.g,u=S.stereo,h=b(y),a=b(y),c=b(y)}t.state==="suspended"&&t.resume().catch(()=>{})}function v(x,y,A,S,P,T,M=0,R="sine"){let L=t.createOscillator(),I=t.createGain(),N=t.createStereoPanner();L.type=R,L.frequency.setValueAtTime(A,y),L.frequency.exponentialRampToValueAtTime(S,y+P*.7),N.pan.value=M,I.gain.setValueAtTime(1e-4,y),I.gain.exponentialRampToValueAtTime(T,y+Math.min(.2,P*.18)),I.gain.exponentialRampToValueAtTime(1e-4,y+P),L.connect(I).connect(N).connect(x),L.start(y),L.stop(y+P+.05),L.onended=()=>{L.disconnect(),I.disconnect(),N.disconnect()}}function _(x,y,A,S,P,T,M){if(!t||t.state!=="running")return;let R=t.currentTime,L=x.audio?x.ambience*(e<1?.65:1):0,I=1-A*.79,N=(H,B)=>H.gain.setTargetAtTime(B,R,.36),E=-145.4+y.x*.089,k=Math.exp(-Math.hypot(Math.max(0,Math.abs(y.z-E)-19),y.y*.8)/32);if(N(n,L*(.055+.24*T)*I*(1+.15*Math.sin(R*.53))),N(o,L*T*I*(.075+.045*Math.sin(R*.89))),N(i,L*P*.62*I),l.frequency.setTargetAtTime(3100-A*2210,R,.4),N(r,L*k*I*.22),u.pan.setTargetAtTime(M,R,.8),N(c,L*P*(.2+A*.28)),N(h,L*S*I*(1-P*.85)),N(a,x.bgm*e*.42*(s?.level??1)),R>f){if(S>.18&&L>0){let H=Math.sin(R*5)*.8;for(let B=0;B<2;B++)v(h,R+B*.17,2100+B*260,3400-B*200,.13,.022,H)}P>.18&&L>0&&v(c,R+.38,1450,690,.1,.041,-.42),f=R+3.2+Math.random()*4.4}if(R>d){if(x.bgm>0){let H=s?.notes||[50,57,62,64,69,66,57,62],B=440*2**((H[g++%H.length]-69)/12);v(a,R,B,B,3.9,.11,.22*Math.sin(g)),v(a,R+.29,B*1.5,B*1.5,2.8,.03,-.2),s&&v(a,R+.04,B*.5,B*.5,4.2,.033,-.16,"triangle")}d=R+(s?.interval??2.55)}}return{unlock:p,update:_,duck(x){e=x?.32:1},setTheme(x){s=x,g=0,d=Math.min(d,(t?.currentTime||0)+.6)},get state(){return t?.state||"idle"}}}var wh=["\u6625\u5B63","\u590F\u5B63","\u79CB\u5B63","\u51AC\u5B63"],Th=["\u6674\u5929","\u9634\u5929","\u5C0F\u96E8","\u4E2D\u96E8","\u8584\u96FE","\u98D8\u96EA"],_p=Object.freeze({season:"\u590F\u5B63",hour:10.5,timeOfDay:"\u4E0A\u5348",weather:"\u6674\u5929",light:"\u65E5\u5149",wind:.24,water:.65,audio:!1,ambience:.64,bgm:0}),Jc={\u6E05\u6668:6.25,\u4E0A\u5348:10.5,\u65E5\u95F4:10.5,\u6B63\u5348:12,\u4E0B\u5348:15,\u9EC4\u91D1\u65F6\u523B:17,\u65E5\u843D:17.85,\u84DD\u8C03:18.55,\u591C\u665A:21.5},yp=vt.clamp,$c=vt.smoothstep,xy={\u6674\u5929:[.08,0,0,48e-5,0],\u9634\u5929:[.83,0,0,94e-5,.13],\u5C0F\u96E8:[.84,.42,0,.00118,.2],\u4E2D\u96E8:[.98,1,0,.00155,.38],\u8584\u96FE:[.45,0,0,.00182,.06],\u98D8\u96EA:[.78,0,1,.00132,.14]},Sh={\u6625\u5B63:[[1.13,1.22,.81],[1.09,1.14,.9],.04],\u590F\u5B63:[[.89,1.05,.9],[.97,1.03,.94],0],\u79CB\u5B63:[[2.27,1.02,.49],[1.31,1.07,.8],.2],\u51AC\u5B63:[[1.36,.94,.69],[1.46,1.03,.8],.96]};function vp(s,e,t){let n=t?1650:3200,i=new Vt,r=new Float32Array(n*3),o=15651,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296);for(let u=0;u<r.length;u++)r[u]=a();i.setAttribute("position",new xt(r,3));let c=new es({size:1,transparent:!0,depthWrite:!1,color:t?15002606:12440283,fog:!0});c.onBeforeCompile=u=>{Object.assign(u.uniforms,e),u.vertexShader=`uniform float eClock,eWind,eRain,eFlakes,ePixel; uniform sampler2D roofMap; varying float pFade;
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
  diffuseColor.a*=pFade*${t?"eFlakes*(1.-smoothstep(.16,.5,length(coord)))*.70":"eRain*(1.-smoothstep(.025,.17,abs(coord.x+coord.y*.16)))*(1.-smoothstep(.29,.5,abs(coord.y)))*.63"};`)};let l=new Es(i,c);return l.frustumCulled=!1,l.renderOrder=4,s.add(l),l.visible=!1,l}async function Mp({scene:s,camera:e,renderer:t,sky:n,sun:i,hemi:r,rooms7:o}){let a=await fetch("\u906E\u96E8\u9AD8\u5EA6.bin");if(!a.ok)throw Error("\u906E\u96E8\u9AD8\u5EA6 "+a.status);let c=new Uint8Array(await a.arrayBuffer());if(c.length!==640*640)throw Error("\u906E\u96E8\u9AD8\u5EA6\u5C3A\u5BF8");let l=new gi(c,640,640,ai);l.needsUpdate=!0;let u=await fetch("\u6811\u51A0\u4E0E\u706F\u4F4D.bin");if(!u.ok)throw Error("\u6811\u51A0\u4E0E\u706F\u4F4D "+u.status);let h=new gi(new Uint8Array(await u.arrayBuffer()),320,320,Ir);h.minFilter=h.magFilter=_t,h.needsUpdate=!0;let f=ce=>({value:ce}),d=await fetch("\u5EFA\u7B51\u906E\u853D.bin");if(!d.ok)throw Error("\u5EFA\u7B51\u906E\u853D "+d.status);let g=new Uint8Array(await d.arrayBuffer());if(g.length!==29184*14)throw Error("\u5EFA\u7B51\u906E\u853D\u5C3A\u5BF8");let b=new Li(g,192,152,14);b.format=ai,b.minFilter=b.magFilter=_t,b.unpackAlignment=1,b.needsUpdate=!0;let m={facadeMix:f(0),facadePlane:f(new ct),facadeMatrix:f(new Ye),facadeMap:f(null),gateContact:f(mp()),floorImage:f(null),floorProjection:f(new Ye),floorHeight:f(0),floorAmount:f(0),riverImage:f(null),riverMix:f(0),riverProjection:f(new Ye),eWake:f(new D),skyAccess:f(b),roofMap:f(l),groundContext:f(h),eAutumn:f(0),eClock:f(0),eWind:f(.24),eWinter:f(0),eSnow:f(0),eRain:f(0),eFlakes:f(0),eNight:o.night,eWet:f(0),eWater:f(.65),ePixel:f(1),eLeaf:f(new D(...Sh.\u590F\u5B63[0])),eGrass:f(new D(...Sh.\u590F\u5B63[1]))},p=await new ts().loadAsync("\u4FEE\u526A\u8349\u576A.jpg");p.wrapS=p.wrapT=ii,p.colorSpace=Ut,p.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),m.swardMap=f(p);let v=await Promise.all(["\u8349\u576A\u957F\u52BF.png","\u77FF\u7269\u9897\u7C92.png"].map(ce=>new ts().loadAsync(ce)));for(let ce of v)ce.colorSpace=ci,ce.wrapS=ce.wrapT=ii,ce.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy());m.swardField=f(v[0]),m.mineralTile=f(v[1]);let _=await fetch("\u53A5\u6587\u5206\u5C42\u906E\u853D.bin");if(!_.ok)throw Error("\u53A5\u6587\u697C\u906E\u853D");let x=new Uint8Array(await _.arrayBuffer());if(x.length!==7168*20*2)throw Error("\u53A5\u6587\u697C\u906E\u853D\u5C3A\u5BF8");let y=new Li(x,112,64,20);y.format=Ir,y.unpackAlignment=1,y.minFilter=y.magFilter=_t,y.needsUpdate=!0,m.localSky=f(y);let A=bp(m),S=xp(),P=vp(s,m,!1),T=vp(s,m,!0),M={..._p},R=new EventTarget,L=n.material.uniforms;Object.assign(L,{cover:f(.08),eNight:m.eNight,eClock:m.eClock}),n.material.fragmentShader=`uniform float cover,eNight,eClock;
`+A.noise+n.material.fragmentShader.replace("gl_FragColor = vec4( retColor, 1.0 );",`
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
  gl_FragColor=vec4(mix(horizon,skyColor,smoothstep(-.085,.09,direction.y)),1.);`),n.material.needsUpdate=!0;let I=10.5,N=.08,E=.0016,k=0,H=-1,B=new D(20,20,20),Q=-1,se=0,J=0,me=0,ze=new D,Ve=new D,ie=new D,j=new je,K=new je(16759164),le=new je(16775406),Ce=new je(3491419),ue=new je(14148071),He=new je(11977159),Ae=[0,1].map(()=>{let ce=new Bi(16768947,0,17,2);return s.add(ce),ce.visible=!0,{p:ce,current:null}}),z=(ce,Ke,be)=>Number.isFinite(ce)?yp(ce,Ke,be):void 0;function Ee(ce={}){wh.includes(ce.season)&&(M.season=ce.season),Th.includes(ce.weather)&&(M.weather=ce.weather),(ce.light==="\u65E5\u5149"||ce.light==="\u9634\u5929")&&(M.weather=ce.light==="\u9634\u5929"?"\u9634\u5929":"\u6674\u5929"),Jc[ce.timeOfDay]!=null&&(M.hour=Jc[ce.timeOfDay]);for(let be of["hour","wind","water","ambience","bgm"]){let Ue=z(ce[be],0,be==="hour"?24:1);Ue!==void 0&&(M[be]=Ue)}typeof ce.audio=="boolean"&&(M.audio=ce.audio),M.light=M.weather==="\u6674\u5929"?"\u65E5\u5149":M.weather,M.timeOfDay=Object.keys(Jc).find(be=>Jc[be]===M.hour)||"\u81EA\u5B9A\u4E49";let Ke=Object.freeze({...M});R.dispatchEvent(new CustomEvent("change",{detail:Ke})),dispatchEvent(new CustomEvent("campus:environment",{detail:Ke}))}let Be={getState:()=>({...M}),update:Ee,reset:()=>Ee(_p),subscribe(ce){let Ke=be=>ce(be.detail);return R.addEventListener("change",Ke),()=>R.removeEventListener("change",Ke)}};function Re(ce,Ke){k+=ce,m.eClock.value=k,m.eWater.value=M.water;let be=1-Math.exp(-3.2*ce),Ue=1-Math.exp(-.35*ce),nt=xy[M.weather],Je=Sh[M.season],F=(M.hour-I+36)%24-12;I=(I+be*F+24)%24,me+=(.0174533*{\u6625\u5B63:6,\u590F\u5B63:18,\u79CB\u5B63:-3,\u51AC\u5B63:-18}[M.season]-me)*be;let C=(I-12)*Math.PI/12,q=.55,ne=Math.sin(q),oe=Math.cos(q),te=Math.sin(me),De=Math.cos(me);ze.set(-De*Math.sin(C),ne*te+oe*De*Math.cos(C),ne*De*Math.cos(C)-oe*te).normalize();let de=ze.y,we=$c(de,-.2,.19),Ne=1-$c(de,-.22,.14),fe=1-$c(de,0,.65);N+=(nt[0]-N)*be,E+=(nt[3]*(M.weather==="\u8584\u96FE"?2.15:1.04)+1e-4-E)*be,m.eRain.value+=(nt[1]-m.eRain.value)*be,m.eFlakes.value+=(nt[2]-m.eFlakes.value)*be,se+=(nt[1]-se)*(1-Math.exp(-(nt[1]>se?.55:.13)*ce)),m.eWet.value=se,m.eSnow.value+=(nt[2]-m.eSnow.value)*(1-Math.exp(-.18*ce)),m.eWind.value+=(Math.min(1,M.wind+nt[4])-m.eWind.value)*be,m.eAutumn.value+=((M.season==="\u79CB\u5B63"?1:0)-m.eAutumn.value)*Ue,m.eWinter.value+=(Je[2]-m.eWinter.value)*Ue,m.eLeaf.value.lerp(Ve.fromArray(Je[0]),Ue),m.eGrass.value.lerp(Ve.fromArray(Je[1]),Ue),m.eNight.value=Ne,m.ePixel.value=t.getPixelRatio(),P.visible=m.eRain.value>.005,T.visible=m.eFlakes.value>.005,P.geometry.setDrawRange(0,Ke==="low"?1100:Ke==="mid"?2150:3200),T.geometry.setDrawRange(0,Ke==="low"?620:Ke==="mid"?1100:1650),L.cover.value=N,L.sunPosition.value.copy(ze),L.turbidity.value=2.65+N*4,L.rayleigh.value=1.15+fe*.55;let Me=e.position.y>40?245:86,Xe=Me*2/i.shadow.mapSize.x,Y=Math.round(e.position.x/Xe)*Xe,$=Math.round(e.position.z/Xe)*Xe;(Math.abs(i.target.position.x-Y)>3||Math.abs(i.target.position.z-$)>3||i.shadow.camera.right!==Me)&&(i.target.position.set(Y,0,$),Object.assign(i.shadow.camera,{left:-Me,right:Me,top:Me,bottom:-Me}),i.shadow.camera.updateProjectionMatrix(),t.shadowMap.needsUpdate=!0),i.position.copy(ze).multiplyScalar(390).add(i.target.position),i.intensity=(.1+2.83*$c(de,-.045,.35))*(1-N*.78)*(1-Ne),i.color.copy(le).lerp(K,fe*.98),r.intensity=.21+(.84+N*.32)*we,r.color.setRGB(.47+we*.4,.57+we*.34,.79+we*.2),s.environmentIntensity=.085+we*.43,t.toneMappingExposure=1.18+Ne*.13,j.copy(ue).lerp(He,N).lerp(K,fe*.15*we).lerp(Ce,Ne),s.fog.color.copy(j),s.background.copy(j),s.fog.density=E,B.distanceToSquared(ze)>2e-6&&i.intensity>.055&&(t.shadowMap.needsUpdate=!0,B.copy(ze));for(let{m:xe,glass:pe,water:ae,lamp:Fe,original:Z}of A.materials){if((pe||ae)&&(xe.envMapIntensity=Z*(.095+.905*we)*(1-.22*N)),Fe&&xe.name==="T3 \u4E73\u767D\u6F2B\u5C04\u9762"){xe.emissive.setRGB(1,.89,.73),xe.emissiveIntensity=1.65;continue}Fe&&(xe.emissive.setRGB(1,.74,.47),xe.emissiveIntensity=.11+Ne*(xe.name.endsWith("1")?1.02:2.5))}let ye=e.position,V=Math.floor(ye.x+320),he=Math.floor(ye.z+280),ge=V>=0&&V<640&&he>=0&&he<640?c[he*640+V]/6:0;if(J+=((ye.y<ge-.18?1:0)-J)*be,k-Q>.32){Q=k;let xe,pe,ae=260,Fe=260;for(let Z of o.data.lights){let Te=(Z.pos[0]-ye.x)**2+(Z.pos[1]-ye.y)**2+(Z.pos[2]-ye.z)**2;Te<ae?(pe=xe,Fe=ae,xe=Z,ae=Te):Te<Fe&&(pe=Z,Fe=Te)}Ae[0].next=xe,Ae[1].next=pe}for(let xe of Ae){let pe=xe.current!==xe.next,ae=pe?0:(xe.current?.power||0)*(.15+.31*J+.65*Ne)*(1-N*.09);xe.p.intensity+=(ae-xe.p.intensity)*Math.min(1,ce*(pe?15:5)),pe&&xe.p.intensity<1&&(xe.current=xe.next,xe.current&&xe.p.position.fromArray(xe.current.pos))}k-H>.13&&(H=k,e.getWorldDirection(ie),S.update(M,ye,J,we,m.eRain.value,m.eWind.value,yp(-ie.x*.81,-.9,.9)))}return{api:Be,st:M,draw:Re,bind:A.bind,uniforms:m,sound:S,get indoor(){return J},get hour(){return I}}}var Sp=async s=>{let e=await fetch(s);if(!e.ok)throw Error(s+" "+e.status);return e.json()},_y={"ZHC-001":[16,-107,81,-3],"ZHC-005":[-49,0,51,99],"ZHC-003":[-118,52,-37,134],"ZHC-002":[-123,-45,-42,8],"ZHC-008":[-47,106,53,200]};async function wp(s,e){let t=await Sp("\u5BA4\u5185\u5206\u533A.json"),n=new Map,i=new Map,r=[0,3,5,8,11,14,17],o=256,a=new Uint8Array(o*o*r.length);for(let{pos:[E,k,H],power:B,group:Q}of t.lights){let se=(E+256)/2,J=(H+246)/2;r.forEach((me,ze)=>{let Ve=k-me;if(!(Ve<-.65||Ve>5.8))for(let ie=Math.max(0,Math.floor(J)-5);ie<Math.min(o,J+5);ie++)for(let j=Math.max(0,Math.floor(se)-5);j<Math.min(o,se+5);j++){let K=4*((j+.5-se)**2+(ie+.5-J)**2),le=Math.exp(-K/(B>500?23:9.5))*(Q===1?.38:Q===2?.72:1)*Math.exp(-Math.abs(Ve-2)*.12),Ce=(ze*o+ie)*o+j;a[Ce]=Math.min(245,a[Ce]+Math.round(195*le))}})}let c=new Li(a,o,o,r.length);c.format=ai,c.minFilter=c.magFilter=_t,c.unpackAlignment=1,c.needsUpdate=!0;let l={value:0},u=null,h=new WeakSet;function f(E,k=!1){if(h.has(E)||!E.isMeshStandardMaterial)return;h.add(E);let H=E.onBeforeCompile.bind(E),B=E.customProgramCacheKey();E.onBeforeCompile=(Q,se)=>{H(Q,se),Q.uniforms.roomNight=l,Q.uniforms.roomField={value:c},Q.vertexShader=`varying vec3 campusP;
`+Q.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    vec4 roomLocal=vec4(transformed,1.);
    #ifdef USE_INSTANCING
    roomLocal=instanceMatrix*roomLocal;
    #endif
    campusP=(modelMatrix*roomLocal).xyz;`),Q.fragmentShader=`varying vec3 campusP; uniform float roomNight; uniform highp sampler3D roomField;
`+Q.fragmentShader,k?Q.fragmentShader=Q.fragmentShader.replace("#include <opaque_fragment>",`float angle=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),4.2);
    #if defined(USE_ENVMAP) && defined(ENVMAP_TYPE_CUBE_UV)
    vec3 dir=reflect(normalize(campusP-cameraPosition),inverseTransformDirection(normal,viewMatrix));
    vec3 reflection=textureCubeUV(envMap,dir,roughnessFactor).rgb*(.07+.91*(1.-roomNight));
    outgoingLight=mix(outgoingLight*.68,reflection,.44+.50*angle);
    #endif
    diffuseColor.a=clamp(${/门卫窗/.test(E.name)?".54":/淡青/.test(E.name)?".32":".23"}+.60*angle+.025*(1.-roomNight),.13,.87);
    #include <opaque_fragment>`):Q.fragmentShader=Q.fragmentShader.replace("#include <opaque_fragment>",`float slice=campusP.y<3.?campusP.y/3.:campusP.y<5.?1.+(campusP.y-3.)*.5:2.+(campusP.y-5.)/3.;
    float indirect=texture(roomField,vec3((campusP.xz+vec2(256.,246.))/512.,(clamp(slice,0.,6.)+.5)/7.)).r;
    outgoingLight*=.96+.04*indirect;
    outgoingLight+=diffuseColor.rgb*vec3(1.,.80,.60)*indirect*(.26+1.62*roomNight);
    #include <opaque_fragment>`)},E.customProgramCacheKey=()=>B+(k?"glassAngle11"+E.name:"roomField7")}let d=document.createElement("canvas");d.width=d.height=64;let g=d.getContext("2d"),b=g.createRadialGradient(32,32,0,32,32,32);b.addColorStop(0,"rgba(25,20,14,.32)"),b.addColorStop(.6,"rgba(25,20,14,.13)"),b.addColorStop(1,"rgba(25,20,14,0)"),g.fillStyle=b,g.fillRect(0,0,64,64);let m=new un({map:new Cs(d),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),p=new Ni(1,1).rotateX(-Math.PI/2),v=new Map,_=new pt,x={\u9910\u684C:[1.55,.76],\u6559\u5B66\u53CC\u684C:[1.28,.52],\u5B9E\u8BAD\u5DE5\u4F5C\u53F0:[1.8,.76],\u9605\u89C8\u684C:[1.65,.77],\u9910\u6905:[.425,.415],\u6559\u5B66\u6905:[.425,.415],\u516C\u5171\u5EA7\u6905:[1.45,.64],\u524D\u5385\u6C99\u53D1:[1.78,.64]},y=new Map;function A(E){return v.has(E)||v.set(E,e.loadAsync(E).catch(k=>{throw v.delete(E),k})),v.get(E)}function S(E,k){let H=new kt,B=E.userData.rows,Q=k.scene.getObjectByName(B[0][0]);return Q.updateWorldMatrix(!0,!0),Q.traverse(se=>{if(!se.isMesh)return;f(se.material);let J=new Rn(se.geometry,se.material,B.length);J.userData.building=E.userData.id,J.receiveShadow=!0,J.castShadow=k===L,u?.(J,"interiors"),B.forEach(([,me,ze,Ve,ie],j)=>{_.position.set(me,ze,Ve),_.scale.setScalar(1),_.rotation.y=ie,_.updateMatrix(),J.setMatrixAt(j,_.matrix.clone().multiply(se.matrixWorld))}),J.computeBoundingSphere(),H.add(J)}),H}async function P(E){let[k,H]=await Promise.all([A("\u5BB6\u5177\u8F6E\u5ED3.glb"),Sp(E+"-furniture.json")]),B=new Map,Q=new kt;for(let se of H){let[J,me,ze,Ve,ie]=se,j=[J,Math.floor(me/14),Math.floor(Ve/14)].join("/");B.has(j)||B.set(j,[]),B.get(j).push(se);let K=[Math.floor(me/4),Math.floor(Ve/4)].join("/");y.has(K)||y.set(K,[]),y.get(K).push({x:me,y:ze,z:Ve,c:Math.cos(ie),s:Math.sin(ie),w:x[J][0]/2,d:x[J][1]/2})}for(let se of B.values()){let J=new kt;J.userData={id:E,rows:se,center:new D,near:null,far:null};let me=new Rn(p,m,se.length);se.forEach(([ze,Ve,ie,j,K],le)=>{J.userData.center.add(new D(Ve,ie,j)),_.position.set(Ve,ie+.008,j),_.rotation.y=K,_.scale.set(x[ze][0]*1.6,1,x[ze][1]*1.65),_.updateMatrix(),me.setMatrixAt(le,_.matrix)}),J.userData.center.divideScalar(se.length),me.renderOrder=1,me.computeBoundingSphere(),J.userData.far=S(J,k),J.add(J.userData.far,me),Q.add(J)}return s.add(Q),n.set(E,Q),Q}function T(E){return i.has(E)||i.set(E,P(E).catch(k=>{throw i.delete(E),k})),i.get(E)}let M=new Map;for(let[E,k]of Object.entries(t.volumes))for(let[H,B,,Q,se,J]of k){if(E==="ZHC-003"&&se<1)continue;let me=[B[0]-H[0],H[1]-B[1]],ze=[Q[0]-H[0],H[1]-Q[1]],Ve=H[0],ie=-H[1],j={x:Ve,y:ie,u:me,v:ze,uu:me[0]**2+me[1]**2,vv:ze[0]**2+ze[1]**2,z:se,h:J},K=[Ve,Ve+me[0],Ve+ze[0],Ve+me[0]+ze[0]],le=[ie,ie+me[1],ie+ze[1],ie+me[1]+ze[1]];for(let Ce=Math.floor(Math.min(...K)/8);Ce<=Math.floor(Math.max(...K)/8);Ce++)for(let ue=Math.floor(Math.min(...le)/8);ue<=Math.floor(Math.max(...le)/8);ue++){let He=Ce+"/"+ue;M.has(He)||M.set(He,[]),M.get(He).push(j)}}function R(E,k,H){for(let B of M.get(Math.floor(E/8)+"/"+Math.floor(k/8))||[]){if(H<B.z-.15||H>B.h-.1)continue;let Q=E-B.x,se=k-B.y,J=Q*B.u[0]+se*B.u[1],me=Q*B.v[0]+se*B.v[1];if(J>0&&J<B.uu&&me>0&&me<B.vv)return!0}for(let B=Math.floor((E-1.45)/4);B<=Math.floor((E+1.45)/4);B++)for(let Q=Math.floor((k-1.45)/4);Q<=Math.floor((k+1.45)/4);Q++)for(let se of y.get(B+"/"+Q)||[]){if(Math.abs(H-se.y)>.5)continue;let J=E-se.x,me=k-se.z;if(Math.abs(se.c*J-se.s*me)<se.w+.22&&Math.abs(se.s*J+se.c*me)<se.d+.22)return!0}return!1}let L,I=!1;function N(E,k){for(let[H,[B,Q,se,J]]of Object.entries(_y)){let me=E.position,ze=Math.hypot(Math.max(0,B-me.x,me.x-se),Math.max(0,Q-me.z,me.z-J),Math.max(0,me.y-18));ze<96&&!i.has(H)&&(!k||H==="ZHC-008")&&T(H).catch(console.error);let Ve=n.get(H);if(Ve&&(Ve.visible=(!k||H==="ZHC-008")&&ze<(Ve.visible?166:150),!!Ve.visible))for(let ie of Ve.children){let j=ie.userData,K=me.distanceTo(j.center);if(ie.visible=K<(ie.visible?157:142),!ie.visible)continue;let le=K<(j.near?.visible?29:24);le&&!L&&!I&&(I=!0,A("\u516C\u5171\u5BB6\u5177.glb").then(Ce=>{L=Ce}).catch(console.error).finally(()=>{I=!1})),le&&L&&!j.near&&(j.near=S(ie,L),ie.add(j.near)),j.near&&(j.near.visible=le),j.far.visible=!(j.near&&le)}}}return{setEnvironmentShader(E){u=E},data:t,shade:f,stream:N,ensure:T,blocked:R,night:l,zones:n}}var Xo=class s extends Pt{constructor(){let e=s.SkyShader,t=new zn({name:e.name,uniforms:Hc.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Jt,depthWrite:!1});super(new mi(1,1,1),t),this.isSky=!0}};Xo.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new D},up:{value:new D(0,1,0)}},vertexShader:`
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

		}`};var zr=async s=>{let e=await fetch(s);if(!e.ok)throw Error(s+" "+e.status);return e.json()};function Ah(s,e){let t=e[s.name];t&&(s.color.multiply(new je(...t.slice(0,3))),s.roughness=t[3])}async function Tp(s,e=()=>{},t=new Set){let n=document.createElement("canvas"),i=n.getContext("webgl2",{antialias:!0,alpha:!1,depth:!0,powerPreference:"high-performance"}),r=!!i?.getExtension("EXT_clip_control"),o=new qc({canvas:n,context:i,antialias:!0,reversedDepthBuffer:r,logarithmicDepthBuffer:!r,powerPreference:"high-performance"});document.querySelector("main").prepend(o.domElement),o.localClippingEnabled=!0,o.outputColorSpace=Ut,o.toneMapping=ic,o.toneMappingExposure=1.12,o.shadowMap.enabled=!0,o.shadowMap.type=Ka,o.shadowMap.autoUpdate=!1;let a=new _r,c=new At(43,1,.22,1500),l=new Xo;l.scale.setScalar(1400),l.material.depthWrite=!1,l.material.depthTest=!1,l.renderOrder=-1e4;let u=l.material.uniforms;u.turbidity.value=3.6,u.rayleigh.value=1.3,u.mieCoefficient.value=.004,u.mieDirectionalG.value=.8,u.sunPosition.value.set(-.65,.78,.55);let h=new Fr(o),f=new _r;f.add(l);let d=h.fromScene(f,.01,.1,2200);a.environment=d.texture,a.add(l),a.environmentIntensity=.24,a.fog=new vo(14147814,46e-5),a.background=new je(14279137);let g=new Po(15922943,10721921,.77),b=new Ls(16772045,2.2);b.position.set(-180,330,120),b.castShadow=!0,a.add(g,b,b.target),b.shadow.camera._reversedDepth=r,Object.assign(b.shadow.camera,{left:-246,right:246,top:218,bottom:-218,near:25,far:700}),b.shadow.camera.updateProjectionMatrix(),b.shadow.normalBias=.022,b.shadow.bias=r?12e-5:-12e-5;let m=await zr("\u673A\u4F4D\u4E0E\u5BA4\u5185\u7167\u660E.json"),p=new os,v=new Map,_=[],x=[],y=new Set,A=new Rt(new D(0,1,0),2e3),S=A.clone(),P=A.clone(),T=await wp(a,p),M=await zr("surface-finish.json"),R=[],L=new Rt(new D(0,1,0),2e3);for(let ie of m.lights.filter(j=>["\u95E8\u5385\u6F2B\u5C04 \xB7 \u6A21\u62DF.001","\u9876\u68DA\u6F2B\u5C04 \xB7 \u6A21\u62DF","\u5EA7\u533A\u53CD\u5C04\u8865\u5149 \xB7 \u865A\u62DF","\u53F0\u53E3\u5C55\u793A\u5149 \xB7 \u865A\u62DF.001"].includes(j.name))){let j=ie.name.startsWith("\u53F0\u53E3"),K=new Bi(j?16764819:16772823,j?46:Math.max(120,ie.power)*.81,j?19:30,2);K.position.fromArray(ie.pos),a.add(K),j&&R.push(K)}let I="mid",N;function E(){o.setSize(innerWidth,innerHeight),c.aspect=innerWidth/innerHeight,c.updateProjectionMatrix()}function k(ie){I=ie;let j=Math.min(2,devicePixelRatio);o.setPixelRatio(ie==="high"?Math.min(1.8,Math.max(1.45,j)):ie==="mid"?Math.min(1.4,Math.max(1.03,j)):Math.min(.92,j));let K=ie==="high"?4096:ie==="mid"?2048:1024;K!==b.shadow.mapSize.x&&(b.shadow.mapSize.set(K,K),b.shadow.map?.dispose(),b.shadow.map=null),o.shadowMap.needsUpdate=!0,E()}addEventListener("resize",E),k(I);let H=await Mp({scene:a,camera:c,renderer:o,sky:l,sun:b,hemi:g,rooms7:T});T.setEnvironmentShader(H.bind);let B=H.st,Q=H.api,se=ie=>Q.update({light:ie});function J(ie,j){for(let le=ie;le;le=le.parent)if(le.userData.buildingId&&t.has(le.userData.buildingId))return le.userData.buildingId;if(j==="theatre")return"ZHC-008";if(j==="field")return"ZHC-009";let K;for(let le=ie;le&&!K;le=le.parent)K=le.name.match(/^ZHC-[0-9A-Z]+/)?.[0];if(K)return K;if(j==="plaza"&&!/草缘|广场扇形|低位灯/.test(ie.name))return"ZHC-008";if(/女生公寓/.test(ie.name))return"ZHC-007";if(/男生公寓/.test(ie.name))return"ZHC-006";if(/元培楼/.test(ie.name))return"ZHC-001"}function me(ie,j){let K=[];ie.traverse(ue=>{ue.isMesh&&/窗后遮挡|窗后浅层墙段/.test(ue.name)&&K.push(ue)});for(let ue of K)ue.removeFromParent();ie.updateMatrixWorld(!0);let le=new Map,Ce=new Map;ie.traverse(ue=>{if(!ue.isMesh)return;let He=J(ue,j);ue.userData.building=He;let Ae=ue.material;if(He==="ZHC-004"){let Ee=/上屋面|薄檐挑板|屋面可见横梁/.test(ue.name),Be=Ae.uuid+"J"+Ee;if(!Ce.has(Be)){let Re=Ae.clone();Re.clippingPlanes=[Ee?S:A,P],Re.clipShadows=!0,Ce.set(Be,Re)}Ae=ue.material=Ce.get(Be)}if(He==="ZHC-008"){let Ee=/屋面|屋盖|盖板|反声顶|顶棚|顶灯|圆形漫射灯面/.test(ue.name)?"roof":"body",Be=Ae.uuid+Ee;if(!Ce.has(Be)){let Re=Ae.clone();Re.clippingPlanes=[L],Re.clipShadows=!0,Ce.set(Be,Re),_.push({material:Re,part:Ee})}Ae=ue.material=Ce.get(Be)}if(ue.receiveShadow=!0,ue.castShadow=!Ae.transparent,(j==="site"&&!/桥面|桥头坡接|支承|栏|柱|遮阳|棚|灯|牌|墙|凳|弯管|出水口|消火栓/.test(ue.name)||j==="field"&&/草皮|跑道基面|标线|中圈/.test(ue.name))&&(ue.castShadow=!1),!y.has(Ae)){y.add(Ae),Ah(Ae,M);for(let Ee of[Ae.map,Ae.normalMap,Ae.roughnessMap,Ae.metalnessMap])Ee&&(Ee.anisotropy=Math.min(Ee===Ae.map?8:4,o.capabilities.getMaxAnisotropy()),Ee.generateMipmaps=!0,Ee.minFilter=wn);if(Ae.normalMap&&Ae.normalScale.multiplyScalar(.67),/玻璃/.test(Ae.name)){let Ee=/淡青/.test(Ae.name);Ae.roughness=Ee?.16:.1,Ae.metalness=.035,Ae.color.setRGB(Ee?.25:.46,Ee?.38:.54,Ee?.36:.51),Ae.envMapIntensity=Ee?1:.87,Ae.transparent=!0,Ae.opacity=Ee?.31:.235,Ae.depthWrite=!1,Ae.side=gn,T.shade(Ae,!0)}j==="theatre"&&/座椅软包/.test(Ae.name)&&(Ae.roughness=.94,Ae.metalness=0,Ae.envMapIntensity=.35),(j==="interiors"||/公共空间地坪|室内暖白|木面|哑光灰|软包|吸声|思危厅|餐厅抛光/.test(Ae.name))&&T.shade(Ae),/朱雀河|T3 池水/.test(Ae.name)&&(Ae.transmission=0),/朱雀河/.test(Ae.name)&&(Ae.roughness=.22,Ae.metalness=.28,Ae.envMapIntensity=.84),/T3 池水/.test(Ae.name)&&(Ae.transparent=!0,Ae.opacity=.56,Ae.depthWrite=!1)}if(H.bind(ue,j),Ae.transparent&&(ue.renderOrder=/玻璃/.test(Ae.name)?3:2),!He||ue.isInstancedMesh||Ae.transparent||!ue.castShadow)return;let z=He+"|"+Ae.uuid+"|"+Object.keys(ue.geometry.attributes).sort().join(",");le.has(z)||le.set(z,[]),le.get(z).push(ue)}),e(ie,j);for(let ue of le.values()){if(ue.length<2)continue;let He=ue[0],Ae=ue.map(Ee=>Ee.geometry.clone().applyMatrix4(Ee.matrixWorld)),z=Br(Ae);if(z){let Ee=new Pt(z,He.material);Ee.name=He.name,Ee.userData.building=He.userData.building,Ee.castShadow=!0,Ee.receiveShadow=!0,ue.forEach(Be=>Be.removeFromParent()),ie.add(Ee)}Ae.forEach(Ee=>Ee.dispose())}v.set(j,ie),a.add(ie),o.shadowMap.needsUpdate=!0}async function ze(){return N||(N=Promise.all([p.loadAsync("theatre.glb"),p.loadAsync("\u5267\u573A\u706F\u9762.glb")]).then(async([ie,j])=>(ie.scene.add(j.scene),me(ie.scene,"theatre"),await o.compileAsync(ie.scene,c,a),ie.scene)).catch(ie=>{throw N=null,ie})),N}me((await p.loadAsync("entrance.glb")).scene,"entrance");for(let ie of["site","teaching","west","plaza","field","planting"]){let j=performance.now();me((await p.loadAsync(ie+".glb")).scene,ie),x.push({group:ie,milliseconds:performance.now()-j}),s(ie,x.length)}me((await p.loadAsync("\u8FD1\u666F\u5B89\u88C5\u4EF6.glb")).scene,"fixings"),me((await p.loadAsync("\u7EC6\u90E812.glb")).scene,"details12"),me((await p.loadAsync("joints.glb")).scene,"joints"),me((await p.loadAsync("avenue.glb")).scene,"avenue"),me((await p.loadAsync("forecourt.glb")).scene,"forecourt");let Ve=await ap(a,p,H.uniforms);me((await p.loadAsync("\u5BA4\u5185\u7ED3\u6784.glb")).scene,"interiors"),s("interiors",7);for(let[ie,j]of[[[-42,5,46],["plaza"]],[[3,4,-48],["teaching"]],[[-131,4,0],["west"]],[[170,2,-115],["site"]]]){let K=new br(128,{type:Dn}),le=new gr(.35,1400,K);le.position.set(...ie),le.update(o,a);let Ce=h.fromCubemap(K.texture);for(let ue of j)v.get(ue).traverse(He=>{He.isMesh&&/玻璃|朱雀河/.test(He.material.name)&&(He.material.envMap=Ce.texture,He.material.needsUpdate=!0)});K.dispose()}return s("interiors",8),h.dispose(),{finishes:M,turfFrame:Ve,juewenPlane:A,juewenRoof:S,juewenBottom:P,stageLights:R,restPlane:L,climate:H,rooms7:T,sun:b,hemi:g,sky:l,scene:a,camera:c,renderer:o,rig:m,loads:x,districts:v,sections:_,quality:k,environment:se,environmentControl:Q,skyState:B,loadTheatre:ze,depthMode:r?"\u53CD\u5411\u6DF1\u5EA6":"\u5BF9\u6570\u6DF1\u5EA6",clipNear:.22,get level(){return I}}}function Ap(s,e){let{renderer:t,scene:n,camera:i,climate:r}=s,o=r.uniforms,a=new bn(640,360,{type:Dn,minFilter:_t,magFilter:_t}),c=new At,l=new D,u=new D,h=new D(0,1,0),f=-.96,d=new D(1e4,0,0),g=new zt,b=0;return o.riverImage.value=a.texture,m=>{let p=i.position;if(!(p.y<24&&p.y>f&&Math.abs(p.z-(-145.4+.089*p.x))<46)){o.riverMix.value=0,b=0;return}if(b-=m,b>0)return;let _={low:448,mid:640,high:896}[s.level],x=Math.round(_/i.aspect);(a.width!==_||a.height!==x)&&a.setSize(_,x),b=d.distanceToSquared(p)<.035**2&&g.angleTo(i.quaternion)<.008?.28:s.level==="low"?.15:s.level==="high"?.065:.1,d.copy(p),g.copy(i.quaternion),i.updateMatrixWorld(),c.position.copy(p),c.position.y=2*f-p.y,c.up.copy(u.set(0,1,0).applyQuaternion(i.quaternion).reflect(h)),c.lookAt(l.set(0,0,-1).applyQuaternion(i.quaternion).reflect(h).add(c.position)),c.near=i.near,c.far=i.far,c.fov=vt.radToDeg(2*Math.atan(1.21*Math.tan(vt.degToRad(i.fov/2)))),c.aspect=i.aspect,c._reversedDepth=i.reversedDepth,c.updateProjectionMatrix(),c.updateMatrixWorld();let A=t.getRenderTarget(),S=e.map(T=>T.visible);e.forEach(T=>T.visible=!1);let P=t.shadowMap.needsUpdate;t.shadowMap.needsUpdate=!1;try{t.setRenderTarget(a),t.render(n,c),o.riverProjection.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),o.riverMix.value=1}finally{t.shadowMap.needsUpdate=P,e.forEach((T,M)=>T.visible=S[M]),t.setRenderTarget(A)}}}var Vr=s=>document.getElementById(s),Hr=["\u4E00\u5C42\u4F11\u95F2\u5385","\u4E8C\u5C42\u56FE\u4E66\u9986","\u4E09\u5C42\u7BEE\u7403\u573A"];async function Ep(s){let{campus:e,space:t,state:n,orbit:i,panel:r,el:o,btn:a,setMode:c,setPose:l,dissolve:u,status:h,goRoad:f,hidePanel:d,enterWalk:g}=s,{scene:b,camera:m,renderer:p,climate:v,environmentControl:_}=e,x=await(await fetch("\u7279\u5199\u673A\u4F4D.json")).json(),{views:y,seats:A,angle:S,origin:P}=x,T=new os,M=e.juewenPlane,R=new zi,L=[],I=new D,N=new D(...x.boatCenter),E=new Map;function k(Z){return E.has(Z)||E.set(Z,T.loadAsync(Z).then(Te=>Te.scene).catch(Te=>{throw E.delete(Z),Te})),E.get(Z)}let[H,B]=await Promise.all([k("juewen-shell.glb"),k("river-ends.glb")]),Q=new kt,se=new kt,J=new kt;Q.add(H),b.add(se,J,Q);let me=[];e.districts.get("site").traverse(Z=>{Z.isMesh&&/朱雀河/.test(Z.material.name)&&me.push(Z)});let ze=me.find(Z=>Z.name.includes("WATER")).material;B.traverse(Z=>{Z.isMesh&&(Z.material=ze,me.push(Z))}),b.add(B);let Ve=Ap(e,me),ie=new Map;function j(Z,Te){Z.traverse(Se=>{if(Se.isMesh){if(Te){Se.userData.building="ZHC-004";let ot=/Roof|L3_线灯/.test(Se.name),Oe=Se.material.uuid+ot;if(!ie.has(Oe)){let $e=Se.material.clone();Ah($e,e.finishes),$e.clippingPlanes=[ot?e.juewenRoof:M,e.juewenBottom],$e.clipShadows=!0,$e.side=$e.transparent?Ft:$e.side,e.rooms7.shade($e),ie.set(Oe,$e)}Se.material=ie.get(Oe)}v.bind(Se,Te?"juewen":"river-detail"),Se.receiveShadow=!0,Se.castShadow=!Se.material.transparent,Se.material.map&&(Se.material.map.anisotropy=Math.min(8,p.capabilities.getMaxAnisotropy())),Se.material.transparent&&(Se.material.depthWrite=!1,Se.renderOrder=3)}}),Z.updateMatrixWorld(!0)}j(Q,!0),t.add(Q,"juewen");let K;function le(){return K||(K=Promise.all([k("dock.glb"),k("eight.glb")]).then(([Z,Te])=>{j(Z,!1),j(Te,!1),J.add(Z),se.add(Te),t.add(Z,"pier"),p.shadowMap.needsUpdate=!0}).catch(Z=>{throw K=null,Z})),K}let Ce=document.createElement("canvas");Ce.width=Ce.height=64;let ue=Ce.getContext("2d"),He=ue.createRadialGradient(32,32,0,32,32,32);He.addColorStop(0,"rgba(37,30,22,.43)"),He.addColorStop(.51,"rgba(42,35,25,.25)"),He.addColorStop(1,"rgba(48,43,34,0)"),ue.fillStyle=He,ue.fillRect(0,0,64,64);let Ae=new un({map:new Cs(Ce),transparent:!0,depthWrite:!1,clippingPlanes:[M,e.juewenBottom]}),z=new Rn(new Ni(1,1).rotateX(-Math.PI/2),Ae,x.obstacles.length),Ee=new pt;x.obstacles.forEach(([Z,Te,Se,ot,Oe],$e)=>{Ee.position.set(P[0]+Math.cos(S)*Z-Math.sin(S)*Te,Se+.006,-P[1]-Math.sin(S)*Z-Math.cos(S)*Te),Ee.rotation.y=S,Ee.scale.set(ot*1.7,1,Oe*1.85),Ee.updateMatrix(),z.setMatrixAt($e,Ee.matrix)}),z.computeBoundingSphere(),z.renderOrder=1;let Be=x.obstacles,Re=Math.cos(S),ce=Math.sin(S),Ke=t.furniture;t.furniture=(Z,Te,Se)=>{if(Ke(Z,Te,Se))return!0;let ot=Z-P[0],Oe=-Te-P[1],$e=Re*ot+ce*Oe,et=-ce*ot+Re*Oe;return $e>=0&&$e<=74&&et>=2&&et<=40&&Be.some(([lt,mt,Kt,on,an,An])=>Se+.2<Kt+An&&Se+1.72>Kt&&Math.abs($e-lt)<on/2+.24&&Math.abs(et-mt)<an/2+.24)};let be,Ue,nt=[];function Je(){return Ue||(Ue=Promise.all([k("juewen.glb"),k("reading.glb")]).then(async([Z,Te])=>{Te.updateMatrixWorld(!0);let Se=new Map,ot=[],Oe=[];Te.traverse(et=>{if(!et.isMesh)return;let lt=et.getWorldPosition(new D),mt=et.geometry.uuid+"-"+et.material.uuid+"-"+Math.floor(lt.y/4);Se.has(mt)||Se.set(mt,[]),Se.get(mt).push(et)});let $e=new kt;for(let et of Se.values()){let lt=et[0],mt=new Rn(lt.geometry,lt.material,et.length);if(mt.name=lt.name,et.forEach((Kt,on)=>mt.setMatrixAt(on,Kt.matrixWorld)),mt.computeBoundingSphere(),$e.add(mt),lt.name.includes("\u66F2\u6728\u9605\u8BFB\u6905")&&ot.push(mt),lt.name.includes("\u901A\u666F\u4E66\u67B6")){let Kt=lt.geometry,on=Kt.attributes.color,an=Kt.index,An=[],Xi=[new je(14736333),new je(14076851)],Ti=new je;for(let Hn=0;Hn<an.count;Hn+=3)Ti.fromBufferAttribute(on,an.getX(Hn)),!Xi.some(tn=>Math.abs(tn.r-Ti.r)+Math.abs(tn.g-Ti.g)+Math.abs(tn.b-Ti.b)<.024)&&An.push(an.getX(Hn),an.getX(Hn+1),an.getX(Hn+2));let fs=new Vt;for(let[Hn,tn]of Object.entries(Kt.attributes))fs.setAttribute(Hn,tn);fs.setIndex(An);let fi=new Rn(fs,lt.material,mt.count);fi.instanceMatrix=mt.instanceMatrix,fi.name=mt.name+"_\u8FDC\u666F",fi.computeBoundingSphere(),fi.visible=!1,$e.add(fi),Oe.push({mesh:mt,far:fi,center:mt.boundingSphere.center.clone()})}}j($e,!0),j(Z,!0),await Promise.all([p.compileAsync($e,m,b),p.compileAsync(Z,m,b)]),nt.push(...Oe),L.push(...ot),be=$e,Q.add(Z),t.add(Z,"juewen"),b.add($e,z),p.shadowMap.needsUpdate=!0}).catch(Z=>{throw Ue=null,Z}),Ue)}function F(Z,Te=55){l(new D(...Z[0]),new D(...Z[1]),Te)}function C(){for(let Z of[M,e.juewenRoof,e.juewenBottom])Z.normal.set(0,1,0),Z.constant=2e3}let q=null,ne=0,oe=!1,te=!1,De=0;function de(){q&&(C(),se.position.set(0,0,0),v.uniforms.eWake.value.z=0,p.shadowMap.needsUpdate=!0),q=null,ne=0,oe=!1,te=!1,De=0}function we(Z,Te){return a(Vr("actions"),Z,Te)}function Ne(Z){let Te=Z==="\u96E8\u540E\u6CB3\u5CB8"||Z==="\u96E8\u5929",Se={\u6E05\u6668:6.7,\u5348\u540E:14,\u65E5\u843D:17.6,\u96E8\u5929:14.2,\u96E8\u540E\u6CB3\u5CB8:16.1}[Z];Te&&q==="\u6C34\u4E0A\u5DE1\u6E38"&&$("\u96E8\u540E\u6CB3\u5CB8"),_.update({hour:Se,weather:Te?"\u5C0F\u96E8":"\u6674\u5929",season:"\u79CB\u5B63"})}function fe(Z){for(let Te of["\u6E05\u6668","\u5348\u540E","\u65E5\u843D",Z?"\u96E8\u540E\u6CB3\u5CB8":"\u96E8\u5929"])we(Te,()=>{Z&&Te==="\u96E8\u540E\u6CB3\u5CB8"&&$(Te),Ne(Te)});we("\u73AF\u5883\u97F3",()=>{v.sound.unlock(),_.update({audio:!_.getState().audio,bgm:0,ambience:.52}),h(_.getState().audio?"\u73AF\u5883\u97F3\u5DF2\u5F00\u542F":"\u73AF\u5883\u97F3\u5DF2\u5173\u95ED")})}function Me(){for(let Z of Hr)we(Z,()=>$(Z)).classList.toggle("active",Z===q);we("\u5EFA\u7B51\u5256\u9762",()=>$("\u7EB5\u5256\u9762")),we("\u8FD4\u56DE\u6821\u56ED\u9053\u8DEF",f)}function Xe(Z){return[...Hr,"\u7A97\u8FB9\u684C\u6905","\u901A\u666F\u4E66\u67B6","\u7BEE\u67B6\u7EC6\u90E8","\u9605\u8BFB\u5E2D","\u7A97\u8FB9\u4F11\u606F"].includes(Z)}function Y(Z){return["\u8D5B\u8247\u7801\u5934","\u8D5B\u8247\u5668\u6750","\u6C34\u4E0A\u5DE1\u6E38","\u96E8\u540E\u6CB3\u5CB8","\u6731\u96C0\u6CB3"].includes(Z)}async function $(Z,Te=null){let Se=++n.revision,ot=Y(Z);(ot?!K:!be)&&h(ot?"\u6B63\u5728\u8F7D\u5165\u7801\u5934\u4E0E\u8D5B\u8247\u2026":"\u6B63\u5728\u8F7D\u5165\u697C\u5C42\u4E0E\u5BB6\u5177\u2026");try{await(ot?le():Je())}catch{Se===n.revision&&(r("\u8D44\u6E90\u8F7D\u5165\u4E2D\u65AD",Z),o("p","\u8BF7\u68C0\u67E5\u7F51\u7EDC\u8FDE\u63A5\u540E\u91CD\u8BD5\u3002",Vr("copy")),we("\u91CD\u65B0\u8F7D\u5165",()=>$(Z,Te)),h("\u8F7D\u5165\u4E2D\u65AD"));return}if(Se===n.revision){if(u(),c("feature"),q=Z,n.room=Z,Xe(Z)){let Oe=Z==="\u7A97\u8FB9\u4F11\u606F"||Z==="\u7A97\u8FB9\u684C\u6905"?0:Z==="\u9605\u8BFB\u5E2D"||Z==="\u901A\u666F\u4E66\u67B6"?1:Z==="\u7BEE\u67B6\u7EC6\u90E8"?2:Hr.indexOf(Z);n.selected=s.get("ZHC-004");let $e=Z==="\u9605\u8BFB\u5E2D"||Z==="\u7A97\u8FB9\u4F11\u606F",et=$e?Te||A[Oe][1]:y[Z];F(et,$e?62:61),r("\u53A5\u6587\u697C\u3000/\u3000"+["\u4E00\u5C42","\u4E8C\u5C42","\u4E09\u5C42"][Oe],Z),o("p",$e?"\u62D6\u52A8\u753B\u9762\u73AF\u987E\u3002":["\u684C\u6905\u4E4B\u95F4\u7559\u51FA\u7A7F\u884C\u7684\u8FC7\u9053\u3002\u70B9\u51FB\u4E00\u628A\u6905\u5B50\uFF0C\u53EF\u4EE5\u5C31\u5EA7\u73AF\u987E\u3002","\u4ECE\u4E66\u67B6\u4E2D\u592E\u7684\u65B9\u7A97\u5411\u524D\u770B\uFF0C\u51E0\u6392\u9605\u89C8\u5E2D\u548C\u8FDC\u7AEF\u7684\u65E5\u5149\u843D\u5728\u540C\u4E00\u6761\u89C6\u7EBF\u4E0A\u3002\u70B9\u51FB\u5EA7\u6905\u53EF\u5C31\u5EA7\u3002","\u62AC\u5934\u53EF\u89C1\u6728\u8272\u683C\u6805\u548C\u60AC\u540A\u7BEE\u67B6\uFF0C\u6CBF\u8FB9\u7EBF\u53EF\u4EE5\u6B65\u884C\u5230\u7BEE\u4E0B\u3002"][Oe],Vr("copy")),$e||we("\u5728\u6B64\u6B65\u884C",()=>g(y[Hr[Oe]],Hr[Oe])),Oe<2?(we(Oe===1?"\u7A97\u8FB9\u9605\u8BFB\u5E2D":"\u7A97\u8FB9\u4F11\u606F",()=>$(Oe===1?"\u9605\u8BFB\u5E2D":"\u7A97\u8FB9\u4F11\u606F")),we(Oe===1?"\u901A\u666F\u4E66\u67B6":"\u7A97\u8FB9\u684C\u6905",()=>$(Oe===1?"\u901A\u666F\u4E66\u67B6":"\u7A97\u8FB9\u684C\u6905")),Oe===1&&fe(!1)):we("\u7BEE\u67B6\u7EC6\u90E8",()=>$("\u7BEE\u67B6\u7EC6\u90E8")),Me(),o("p","\u697C\u5C42\u7528\u9014\u7ECF\u9879\u76EE\u4F5C\u8005\u786E\u8BA4\u3002\u6570\u91CF\u3001\u5750\u5E2D\u548C\u697C\u68AF\u4F4D\u7F6E\u4E3A\u5C55\u793A\u63A8\u5B9A\u3002",Vr("copy"),"source")}else if(Y(Z)){if(n.selected=null,Z==="\u6C34\u4E0A\u5DE1\u6E38"&&/雨|雪/.test(_.getState().weather))return $("\u96E8\u540E\u6CB3\u5CB8");if(Z==="\u96E8\u540E\u6CB3\u5CB8"&&!/雨/.test(_.getState().weather)&&_.update({hour:16.1,weather:"\u5C0F\u96E8"}),r("Rowing on the Zhuque River",Z==="\u8D5B\u8247\u7801\u5934"?"\u6CDB\u821F\u6731\u96C0":Z),o("p",Z==="\u6C34\u4E0A\u5DE1\u6E38"?"\u6CBF\u6731\u96C0\u6CB3\u7F13\u884C\uFF0C\u524D\u65B9\u662F\u6865\uFF0C\u53F3\u4FA7\u662F\u6821\u56ED\u3002":Z==="\u8D5B\u8247\u5668\u6750"?"\u767D\u8272\u957F\u8247\u8BBE\u516B\u4E2A\u6ED1\u5EA7\uFF0C\u5355\u6868\u6868\u67B6\u6CBF\u4E24\u8237\u4EA4\u9519\u5E03\u7F6E\u3002\u8239\u6868\u5E73\u653E\u5728\u5CB8\u4FA7\u652F\u67B6\u4E0A\u3002":"\u4ECE\u6D6E\u52A8\u5E73\u53F0\u770B\u5411\u516B\u5EA7\u8D5B\u8247\u548C\u6CBF\u5CB8\u6821\u56ED\u3002\u7801\u5934\u4F4D\u7F6E\u4E0E\u8BBE\u5907\u5C3A\u5BF8\u4E3A\u5C55\u793A\u63A8\u5B9A\u3002",Vr("copy")),Z==="\u6C34\u4E0A\u5DE1\u6E38"){ne=0,ye(0);let Oe=we("\u6682\u505C\u5DE1\u6E38",()=>{oe=!oe,Oe.textContent=oe?"\u7EE7\u7EED\u5DE1\u6E38":"\u6682\u505C\u5DE1\u6E38"}),$e=we("\u56DE\u671B\u8247\u5C3E",()=>{te=!te,$e.textContent=te?"\u8F6C\u5411\u8247\u9996":"\u56DE\u671B\u8247\u5C3E"})}else F(y[Z],Z==="\u8D5B\u8247\u5668\u6750"?48:55);for(let[Oe,$e]of[["\u8D5B\u8247\u7801\u5934","\u9760\u5CB8\u89C2\u5BDF"],["\u8D5B\u8247\u5668\u6750","\u67E5\u770B\u8D5B\u8247"],["\u6C34\u4E0A\u5DE1\u6E38","\u5F00\u59CB\u6C34\u4E0A\u5DE1\u6E38"]])Oe!==Z&&we($e,()=>{Oe==="\u6C34\u4E0A\u5DE1\u6E38"&&/雨|雪/.test(_.getState().weather)&&Ne("\u5348\u540E"),$(Oe)});fe(!0),we("\u8FD4\u56DE\u6821\u56ED\u9053\u8DEF",f),o("p","\u865A\u62DF\u6C34\u9762\u53C2\u89C2\u3002\u5B9E\u9645\u53C2\u89C2\u548C\u8FD0\u52A8\u6309\u5B66\u6821\u5B89\u6392\u3002",Vr("copy"),"source")}else{if(n.selected=s.get("ZHC-004"),F(y[Z]||y.\u53BB\u9876,47),i.enabled=!0,Z==="\u7EB5\u5256\u9762"){let Oe=new D(P[0]-ce*20,0,-P[1]-Re*20);M.setFromNormalAndCoplanarPoint(new D(-ce,0,-Re),Oe),e.juewenRoof.copy(M)}else if(["\u9996\u5C42\u5E73\u5207","\u4E8C\u5C42\u5E73\u5207","\u4E09\u5C42\u5E73\u5207"].includes(Z)){let Oe=["\u9996\u5C42\u5E73\u5207","\u4E8C\u5C42\u5E73\u5207","\u4E09\u5C42\u5E73\u5207"].indexOf(Z),$e=[.075,3.95,8.4][Oe],et=[3.85,8.2,15.8][Oe];M.normal.set(0,-1,0),M.constant=et,e.juewenRoof.copy(M),e.juewenBottom.normal.set(0,1,0),e.juewenBottom.constant=-$e}else Z==="\u53BB\u9876"&&(e.juewenRoof.normal.set(0,-1,0),e.juewenRoof.constant=16.6);r("\u53A5\u6587\u697C\u3000/\u3000\u5EFA\u7B51\u5256\u8BFB",Z);for(let Oe of["\u5B8C\u6574\u5EFA\u7B51","\u53BB\u9876","\u7EB5\u5256\u9762","\u9996\u5C42\u5E73\u5207","\u4E8C\u5C42\u5E73\u5207","\u4E09\u5C42\u5E73\u5207"])we(Oe,()=>$(Oe)).classList.toggle("active",Oe===Z);Me()}p.shadowMap.needsUpdate=!0,h(Z)}}function ye(Z){ne=Math.min(68,ne+Z);let Te=ne/68,Se=96*(Te-Math.sin(Te*2*Math.PI)/(2*Math.PI)),ot=5.5*(1-Math.exp(-Se/18)),Oe=x.phi,$e=-Math.cos(Oe)*Se-Math.sin(Oe)*ot,et=Math.sin(Oe)*Se-Math.cos(Oe)*ot;se.position.set($e,.009*Math.sin(ne*1.4)*Math.sin(Math.PI*Te),et);let lt=N.clone().add(se.position);De=vt.damp(De,te?1:0,1.1,Z);let mt=lt.clone().add(new D(-5+10*De,1.22,.08)),Kt=(2.64-.29*Math.sin(Math.PI*Te))*(1-De)+.12*De,on=mt.clone().add(new D(20*Math.cos(Kt),1.65-3.4*De,20*Math.sin(Kt)));l(mt,on,55),v.uniforms.eWake.value.set(lt.x,lt.z,Math.sin(V*Te)**2),Te===1&&$("\u8D5B\u8247\u7801\u5934")}let V=Math.PI,he=0,ge=0;function xe(Z,Te){let Se=m.position,ot=performance.now();if(Se.y<24&&!Ue&&ot>=he){let Oe=Se.x-P[0],$e=-Se.z-P[1],et=Re*Oe+ce*$e,lt=-ce*Oe+Re*$e;Math.hypot(Math.max(0,-et,et-74),Math.max(0,2-lt,lt-40))<9&&Je().catch(()=>{he=performance.now()+15e3})}!K&&ot>=ge&&Se.distanceToSquared(N)<38**2&&le().catch(()=>{ge=performance.now()+15e3});for(let{mesh:Oe,far:$e,center:et}of nt){let lt=m.position.distanceToSquared(et)<(Oe.visible?62:51)**2;Oe.visible=lt,$e.visible=!lt}if(be){let Oe=m.position.distanceToSquared(I.set(67,7,90));be.visible=!Te&&Oe<(be.visible?215:200)**2}if(q==="\u6C34\u4E0A\u5DE1\u6E38"){if(/雨|雪/.test(_.getState().weather)){$("\u96E8\u540E\u6CB3\u5CB8");return}oe||ye(Z)}}function pe(Z,Te){if(!be?.visible||!(Xe(q)||n.mode==="walk"))return!1;R.setFromCamera(new We(Z*2/innerWidth-1,1-Te*2/innerHeight),m);let Se=R.intersectObjects(L)[0];if(!Se||Se.distance>8||R.intersectObjects([Q,...e.districts.values(),be],!0).filter(et=>et.object.visible).some(et=>et.distance<Se.distance-.05&&!et.object.material.transparent))return!1;let Oe=Se.point.y>4?1:0,$e=A[Oe].reduce((et,lt)=>Math.hypot(lt[0][0]-Se.point.x,lt[0][2]-Se.point.z)<Math.hypot(et[0][0]-Se.point.x,et[0][2]-Se.point.z)?lt:et);return $(Oe?"\u9605\u8BFB\u5E2D":"\u7A97\u8FB9\u4F11\u606F",$e),!0}function ae(Z,Te){Xe(q)&&(m.rotation.reorder("YXZ"),m.rotation.y-=Z*.003,m.rotation.x=vt.clamp(m.rotation.x-Te*.003,-1.15,1.15))}function Fe(Z,Te){R.setFromCamera(new We(Z*2/innerWidth-1,1-Te*2/innerHeight),m);let Se=R.intersectObjects([J,se],!0)[0];return!Se||R.intersectObjects([...e.districts.values()],!0).some(ot=>ot.distance<Se.distance-.03&&!ot.object.material.transparent)?!1:($("\u8D5B\u8247\u7801\u5934"),!0)}return{reflect:Ve,open:$,ensure:Je,ensureRiver:le,leave:de,frame:xe,pan:ae,pickSeat:pe,pickPier:Fe,levels:Hr,views:y,base:Q,pier:J,boat:se,seats:A,get current(){return q}}}var It=s=>document.getElementById(s);function Cp(s,e,t,n){let i="zhc.phase12.archive.1",r=new Set,o=null,a=null,c,l;try{let I=JSON.parse(localStorage.getItem(i)||"{}");for(let N of I.marks||[])r.add(N);o=I.last}catch{}function u(){try{localStorage.setItem(i,JSON.stringify({marks:[...r],last:o}))}catch{}}function h(I){I&&!r.has(I)&&(r.add(I),u())}let f=t.filter(I=>I.id!=="ZHC-P15");function d(){let I=It("recordList");I.replaceChildren();for(let[E,k]of Object.entries(s.records)){let H=document.createElement("li");H.textContent=k;let B=document.createElement("small");B.textContent=r.has(E)?"\u5DF2\u8BB0\u5F55":"\u5F85\u63A2\u7D22",H.classList.toggle("known",r.has(E)),H.append(B),I.append(H)}let N=f.filter(E=>r.has(E.id)).map(E=>E.name);It("visitedNames").textContent=N.length?"\u5DF2\u8FA8\u8BA4\u3000"+N.join("\u3001"):""}function g(I,N=[]){It("answer").textContent=I.replaceAll("{name}",s.name),It("answerSources").replaceChildren();for(let E of N){let[k,H]=e.sources[E],B=document.createElement(H?"a":"span");B.textContent=k,H&&(B.href=H,B.target="_blank",B.rel="noopener noreferrer"),It("answerSources").append(B)}}function b(I){g(I.a,I.sources),h(I.record),d()}function m(I){if(I=I.trim().toLowerCase(),!I)return;if(I.includes(s.name.toLowerCase())&&(I=I.replaceAll(s.name.toLowerCase(),"\u5C0F\u77E5")),/预约|实地参观|校园参访/.test(I)){g("\u8BF7\u6253\u5F00\u6821\u56ED\u53C2\u8BBF\u9080\u8BF7\u51FD\uFF0C\u67E5\u770B\u5F53\u524D\u5F00\u653E\u60C5\u51B5\u3002\u610F\u5411\u53C2\u8BBF\u65F6\u95F4\u7531\u62DB\u751F\u529E\u8001\u5E08\u8054\u7CFB\u786E\u8BA4\u3002");let B=document.createElement("a");B.href="visit.html?from=campus",B.textContent="\u6253\u5F00\u6821\u56ED\u53C2\u8BBF",It("answerSources").append(B);return}if(/几点|电话|收费|分数|学费|就业|工资|开放时间|地址|人数|排名/.test(I)){g("\u73B0\u6709\u8D44\u6599\u4E2D\u6CA1\u6709\u6838\u5B9E\u8FD9\u9879\u4FE1\u606F\u3002");return}if(/眼前|这是什么/.test(I)&&a&&!f.some(B=>[B.name,...B.aliases].some(Q=>I.includes(Q)))){g(a.name+"\u3002"+a.description);return}let N=f.filter(B=>[B.name,B.id.toLowerCase(),...B.aliases].some(Q=>I.includes(Q)));if(N.length>1){g(N.map(B=>B.name+"\u662F"+B.use+"\u3002"+B.access).join(" "));return}let E=N[0]||(/这栋|这座|这里|这楼/.test(I)?a:null),k=E?e.entries.filter(B=>B.buildingId===E.id):e.entries,H=k.find(B=>B.q.toLowerCase()===I)||k.find(B=>B.keys.some(Q=>I.includes(Q)));H?b(H):g(E?E.name+" \xB7 "+E.use+"\u3002"+E.description+" "+E.access:"\u73B0\u6709\u8D44\u6599\u4E2D\u6CA1\u6709\u6838\u5B9E\u8FD9\u9879\u4FE1\u606F\u3002\u4F60\u53EF\u4EE5\u6362\u4E00\u4E2A\u697C\u540D\uFF0C\u6216\u9009\u62E9\u4E0A\u65B9\u7684\u95EE\u9898\u3002")}for(let I of e.entries){let N=document.createElement("button");N.textContent=I.q,N.setAttribute("aria-label",I.q),N.onclick=()=>b(I),It("questions").append(N)}It("askForm").onsubmit=I=>{I.preventDefault(),m(It("askText").value)};function p(I){It("qaPage").hidden=I!=="qa",It("archivePage").hidden=I!=="archive",It("qaTab").setAttribute("aria-pressed",String(I==="qa")),It("archiveTab").setAttribute("aria-pressed",String(I==="archive")),d()}It("qaTab").onclick=()=>p("qa"),It("archiveTab").onclick=()=>p("archive");function v(I="qa"){l=document.activeElement,p(I),It("knowledge").showModal()}It("closeKnowledge").onclick=()=>It("knowledge").close(),It("knowledge").addEventListener("close",()=>l?.focus?.());let _=new zi,x=new We,y={id:"arrival",name:"\u5B66\u6821\u5927\u95E8",use:"\u6821\u56ED\u5165\u53E3",description:"\u6821\u540D\u524D\u573A\u8FDE\u63A5\u6821\u56ED\u9053\u8DEF\u3002\u5165\u53E3\u540D\u79F0\u4E3A\u4E0A\u6D77\u4E2D\u534E\u804C\u4E1A\u6280\u672F\u5B66\u9662\u3002"};function A(){clearTimeout(c),a=null,It("listenPlace").hidden=!0,It("identified").hidden=!0}function S(I=!1){A(),_.setFromCamera(x,n.camera),_.far=170;let N=[];for(let[k,H]of n.districts)!H.visible||["planting","avenue"].includes(k)||H.traverseVisible(B=>{B.isMesh&&!B.isInstancedMesh&&N.push(B)});for(let k of n.scene.children)!k.visible||[...n.districts.values()].includes(k)||k.traverseVisible(H=>{H.isMesh&&H.userData.building&&N.push(H)});let E=_.intersectObjects(N,!1);for(let k of E){let H=k.object,B=t.find(Q=>Q.id===H.userData.building);if(B||/校门|校名/.test(H.name)||/朱雀河/.test(H.material.name)){a=B||(/朱雀河/.test(H.material.name)?f.find(Q=>Q.id==="RIVER"):y);break}if(!H.material.transparent)break}I&&!a||(a&&(h(a.id),It("listenPlace").hidden=!a.narration&&a!==y),It("identified").textContent=a?a.name+"\u3000\xB7\u3000"+a.use:"\u6B64\u65B9\u5411\u6682\u65E0\u5EFA\u7B51\u6807\u7B7E",It("identified").hidden=!1,c=setTimeout(()=>It("identified").hidden=!0,4400))}let P=new D,T=new zt,M=0,R=!1;function L(I,N){if(!N){R=!1,M=0;return}let E=n.camera;P.distanceToSquared(E.position)>.15**2||T.angleTo(E.quaternion)>.075?(P.copy(E.position),T.copy(E.quaternion),M=0,R=!1,A()):!R&&(M+=I)>.85&&(S(!0),R=!0)}return{mark:h,observe:L,get target(){return a},save(I){o=I,u()},get last(){return o},open:v,scan:S,clear:A,draw:d,marks:r}}async function Rp(s,e){let{scene:t,animations:n}=await new os().loadAsync("ZHI-01.glb"),i=t.getObjectByName("OpticalHead"),r=[];for(let f of[t,i]){if(!f)continue;t.updateMatrixWorld(!0);let d=new Map,g=f.matrixWorld.clone().invert();for(let b of[...f.children])if(!(!b.isMesh||b===i)){if(b.name.startsWith("Indicator")){r.push(b);continue}d.has(b.material)||d.set(b.material,[]),d.get(b.material).push(b)}for(let[b,m]of d){if(m.length<2)continue;let p=m.map(_=>_.geometry.clone().applyMatrix4(g.clone().multiply(_.matrixWorld)));for(let _ of p)_.deleteAttribute("uv");let v=Br(p);if(v){for(let _ of m)f.remove(_);f.add(new Pt(v,b))}for(let _ of p)_.dispose()}}t.position.set(74.8,.083,154.7),t.rotation.y=.4,t.traverse(f=>{f.isMesh&&(f.castShadow=!0,f.receiveShadow=!0)}),s.scene.add(t),t.updateMatrixWorld(!0);let o=e.furniture;e.furniture=(f,d,g)=>o?.(f,d,g)||g<.84&&g+1.72>.083&&Math.hypot(f-74.8,d-154.7)<.55;let a=new No(t);n.length&&a.clipAction(n[0]).play();let c={wake:[.35,.28],idle:[.54,.35],observe:[.85,.4],thinking:[.42,.43],speaking:[.77,.61],recognized:[.62,.67],farewell:[.34,.34]},l=0,u=.35,h=.54;return(f,d)=>{if(t.visible=s.camera.position.distanceToSquared(t.position)<90**2,!t.visible)return;let[g,b]=c[d]||c.idle;h=vt.damp(h,g,3,f),u=vt.damp(u,b,3,f),l+=f,a.update(f*h);let m=1-.76*Math.exp(-((l%6.5-5.8)**2)/.005);for(let p of r)p.scale.y=m,p.material.emissiveIntensity=u+.09*Math.sin(l*(d==="speaking"?3:1.3))}}var Gt=s=>document.getElementById(s);function Pp(s,e,t){let n=new Audio;n.preload="auto";let i=null,r=!1,o=[],a=null,c=0,l=0,u=!0,h=!1,f=!0,d=!0,g=!1,b=null,m=()=>u&&!h,p=new Audio;p.preload="auto";let v=!1;function _(){v||!d||(n.src="data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==",n.play().then(()=>{v=!0}).catch(()=>{}))}function x(N){if(o.length&&!g&&a&&m()){let E=a.cues.find(k=>N>=k.start&&N<k.end);e(E?.text||"")}}function y(){t(!1),n.pause(),b&&(b=null,window.speechSynthesis?.cancel())}function A(){i=null,l++,f=!0,d=!0,y(),o=[],a=null,e("")}function S(){if(!m()||f||r||d||b)return;let N=window.speechSynthesis;if(!N){e(o.join(" ")),d=!0;return}let E=l,k=new SpeechSynthesisUtterance(o[c]);k.lang="zh-CN",k.voice=N.getVoices().find(H=>H.lang.replace("_","-")==="zh-CN")||null,k.volume=n.volume,k.rate=.97,b=k,k.onstart=()=>{E===l&&(t(!0),e(o[c]))},k.onend=()=>{E!==l||k!==b||(b=null,t(!1),++c<o.length?S():d=!0)},k.onerror=()=>{E===l&&b===k&&(t(!1),d=!0,e(o.join(" ")))},N.speak(k)}function P(){if(f=!1,!m()||d||r)return;if(g){S();return}let N=l;n.play().catch(E=>{N!==l||f||E.name==="AbortError"||T()})}function T(){g||d||(g=!0,n.pause(),t(!1),Gt("voiceSource").textContent="\u8BBE\u5907\u4E2D\u6587\u8BED\u97F3\u5907\u9009",S())}function M(){f=!0,y()}function R(N){A(),i=N.id,r=!1,Gt("sensorPause").textContent=Gt("holdVoice").textContent="\u6682\u505C\u8BB2\u89E3",o=N.lines,c=0,a=s[N.id],d=!1,g=!a||a.cues.map(E=>E.text).join(`
`)!==o.join(`
`),Gt("voiceSource").textContent=g?"\u8BBE\u5907\u4E2D\u6587\u8BED\u97F3\u5907\u9009":"\u672C\u5730\u4E2D\u6587\u914D\u97F3 \xB7 MeloTTS",g||(n.src=a.file,n.load()),m()||e(o.join(" ")),P()}n.ontimeupdate=()=>{!g&&!d&&m()&&x(n.currentTime)},n.onplaying=()=>{!f&&m()&&!g&&(t(!0),x(n.currentTime))},n.onended=()=>{g||(d=!0,t(!1),e(""))},n.onerror=()=>{!f&&o.length&&T()};function L(){d=!0,y(),e("")}function I(){Gt("voiceEnable").checked=u,m()?f||P():(y(),e(o.join(" ")))}return Gt("voiceGain").oninput=N=>{n.volume=Number(N.target.value),Gt("sensorVolume").value=n.volume,b&&(b.volume=n.volume)},Gt("voiceEnable").onchange=N=>{u=N.target.checked,Gt("sensorVoiceOn").checked=u,I()},Gt("sensorVoiceOn").onchange=N=>{Gt("voiceEnable").checked=N.target.checked,Gt("voiceEnable").dispatchEvent(new Event("change"))},Gt("sensorVolume").oninput=N=>{Gt("voiceGain").value=N.target.value,Gt("voiceGain").dispatchEvent(new Event("input"))},Gt("sensorPause").onclick=()=>Gt("holdVoice").click(),Gt("skipVoice").onclick=L,Gt("holdVoice").onclick=()=>{d||(r=!r,Gt("sensorPause").textContent=Gt("holdVoice").textContent=r?"\u7EE7\u7EED\u8BB2\u89E3":"\u6682\u505C\u8BB2\u89E3",r?y():P())},{start:R,stop:A,pause:M,resume:P,skip:L,unlock:_,prime(N){s[N?.id]&&(p.src=s[N.id].file)},mute(N){N!==h&&(h=N,I())},get currentId(){return d?null:i},get speaking(){return!f&&!d&&m()&&(!n.paused||!!b)},get player(){return n}}}var li=s=>document.getElementById(s);function Ip(s,e){let t={letterEn:"eyebrow",letterTitle:"title",letterSchool:"school",letterSig:"signature",reviewNote:"review"};for(let[i,r]of Object.entries(t))li(i).textContent=s[r];li("visitStatus").textContent=e.status,li("letterFree").addEventListener("click",()=>{for(let i of["sessionStorage","localStorage"])try{window[i].setItem("campusVisitLater","1")}catch{}});for(let i of[s.lead.join(`
`),s.body,s.closing]){let r=document.createElement("p");r.style.whiteSpace="pre-line",r.textContent=i,li("letterText").append(r)}async function n(){li("saveLetter").disabled=!0;try{let h=function(y,A,S,P,T=u,M="#263f35"){l.fillStyle=M,l.font=P+"px "+T,l.fillText(y,A,S)},f=function(y){l.beginPath(),l.moveTo(86,y),l.lineTo(a-86,y),l.stroke()};await document.fonts.ready;let i=li("letter").querySelector("img:not(.guide-seal)"),r=li("letter").querySelector(".guide-seal");await Promise.all([i.decode(),r.decode()]);let o=document.createElement("canvas"),a=1080,c=1450;o.width=a*2,o.height=c*2;let l=o.getContext("2d");l.scale(2,2),l.fillStyle="#f6f0df",l.fillRect(0,0,a,c),l.strokeStyle="#b7a47f",l.lineWidth=1.4,l.strokeRect(30,30,a-60,c-60);let u='"Songti SC","STSong",SimSun,serif';l.drawImage(r,907,65,65,65*r.naturalHeight/r.naturalWidth),h(s.eyebrow.split("").join(" "),86,129,23,"Georgia"),h(s.title,80,255,80);let d=Math.min(910/i.naturalWidth,314/i.naturalHeight),g=i.naturalWidth*d,b=i.naturalHeight*d;l.drawImage(i,(a-g)/2,330+(314-b)/2,g,b),f(695);let m=786,p=(y,A,S)=>{let P="";l.font=A+"px "+u;let T=typeof Intl.Segmenter=="function"?Array.from(new Intl.Segmenter("zh",{granularity:"word"}).segment(y),R=>R.segment):Array.from(y),M=[];for(let R of T)M.length&&/^[，。、；！？）》」]/u.test(R)?M[M.length-1]+=R:M.push(R);for(let R of M)P&&l.measureText(P+R).width>905&&(h(P,86,m,A),m+=S,P=""),P+=R;P&&(h(P,86,m,A),m+=S)};s.lead.forEach(y=>p(y,37,54)),m+=36,p(s.body,32,54),m+=30,p(s.closing,36,54),h(s.school,86,1260,37),h(s.signature,86,1304,22),f(1336),h(e.status,86,1382,21),l.textAlign="right",h(s.review,a-86,1382,21);let v=await new Promise((y,A)=>o.toBlob(S=>S?y(S):A(Error("PNG \u7F16\u7801\u5931\u8D25")),"image/png")),_=URL.createObjectURL(v),x=document.createElement("a");x.href=_,x.download=s.title+".png",document.body.append(x),x.click(),x.remove(),setTimeout(()=>URL.revokeObjectURL(_),6e4),li("saved").textContent="\u9080\u8BF7\u51FD\u56FE\u7247\u5DF2\u751F\u6210 \xB7 2160 \xD7 2900"}catch(i){li("saved").textContent="\u56FE\u7247\u751F\u6210\u5931\u8D25\uFF0C\u8BF7\u518D\u6B21\u4FDD\u5B58\u3002",console.error(i)}finally{li("saveLetter").disabled=!1}}li("saveLetter").onclick=n}var ke=s=>document.getElementById(s),Dp=s=>s*s*(3-2*s);function as(s,e,t){let n=document.createElement("button");return n.textContent=e,n.onclick=t,s.append(n),n}function Lp(s,e,t,n){return n.set(vt.lerp(s[0],e[0],t),vt.lerp(s[1],e[1],t),vt.lerp(s[2],e[2],t))}function Np({config:s,profile:e,tracks:t,records:n,letter:i,registration:r,buildings:o,features:a,campus:c,orbit:l,state:u,setMode:h,setPose:f,dissolve:d,hidePanel:g,sectionView:b,openRoom:m,enterWalk:p,selectBuilding:v,clean:_}){let x=s.chapters,y=c.environmentControl,A=c.climate.sound,S={screen:"home",index:0,shot:0,elapsed:0,playing:!1,observing:!1,revision:0},P=new D,T=new D,M=new D,R=matchMedia("(prefers-reduced-motion:reduce)").matches,L=y.getState(),I=0,N=!1,E=.44,k=.52,H=!0,B=[],Q=[],se=-1,J=()=>x[S.index],me=new Map(o.map(Y=>[Y.id,Y]));function ze(Y,$){return $.voiceId?{id:$.voiceId,lines:[Y.lines[$.cue]]}:Y}function Ve(Y){let $=me.get(Y.placeId);return $&&Y.detail?$.name+" \xB7 "+Y.detail:Y.label}let ie=Pp(t,Y=>{ke("narration").textContent=Y,ke("visionCaption").textContent=S.screen==="free"?Y:"",S.screen==="home"&&Y&&(ke("bootWords").textContent=Y)},Y=>A.duck(Y)),j=-1,K=0,le=!1,Ce=Y=>Y.replaceAll("{name}",e.name).replaceAll("{code}",e.code);for(let[Y,$]of Object.entries({homeTitle:e.storyTitle,homeTheme:e.theme,homeEnglish:e.english,plateCode:e.code,plateName:e.name+" \xB7 \u6821\u56ED\u5411\u5BFC",bootCode:e.code,fileCode:e.code,fileName:e.name+"\u7684\u6821\u56ED\u6863\u6848",startStory:"\u4E0E"+e.name+"\u4E00\u8D77\u63A2\u7D22\u3000\u2192",askStory:"\u95EE\u95EE"+e.name}))ke(Y).textContent=$;let ue=s.chapters[0].shots;ke("hearBoot").onclick=()=>{N=!1,Re(),A.unlock(),K=performance.now()-7e3,j=-1,ie.start({id:"boot",lines:e.openingVoice.map(Ce)})};function He(){ie.stop(),le=!0,ke("landing").classList.remove("booting"),Be(ue[1],.18)}ke("skipBoot").onclick=He;function Ae(){if(le)return;K||(K=performance.now());let Y=(performance.now()-K)/1e3;if(Y>=19||R){He();return}let $=Y<2.5?0:Y<7?1:Y<11?2:Y<15?3:4;$!==j&&($>1&&d(),ie.speaking||(ke("bootWords").textContent=Ce(e.boot[$])),j=$),ke("landing").style.setProperty("--boot-dark",Math.max(0,.86-Y*.3)),$<2?Be(s.opening,Math.min(1,Y/7)):$<4?f(P.set(75.71,1.03,155.89),T.set(74.8,.47,154.7),40):Be(ue[1],(Y-15)/4)}function z(Y){S.screen=Y,document.body.dataset.journey=Y,document.body.classList.remove("observing")}function Ee(){for(let Y of["soundPanel","chapterList","placePanel"])ke(Y).hidden=!0;ke("contents").setAttribute("aria-expanded","false"),ke("places").setAttribute("aria-expanded","false")}function Be(Y,$){let ye=R?.5:Dp(Math.max(0,Math.min($,1)));f(Lp(Y.start[0],Y.end[0],ye,P),Lp(Y.start[1],Y.end[1],ye,T),Y.fov)}function Re(){ie.mute(N),y.update({audio:!N,ambience:k,bgm:N?0:E}),ke("muteStory").textContent=N?"\u5F00\u542F\u58F0\u97F3":"\u9759\u97F3",ke("homeSound").textContent=N?"\u5BFC\u89C8\u58F0\u97F3 \xB7 \u5173":"\u5BFC\u89C8\u58F0\u97F3 \xB7 \u5F00",ke("letterSound").textContent=N?"\u5F00\u542F\u58F0\u97F3":"\u9759\u97F3",ke("storySound").textContent=N?"\u58F0\u97F3 \xB7 \u5173":"\u58F0\u97F3"}function ce(Y){A.setTheme(Y)}function Ke(){ie.stop(),le=!1,j=-1,K=0,ke("landing").classList.add("booting"),ke("continueChapter").hidden=!n.last,S.screen!=="home"&&d(),S.screen==="free"&&(L=y.getState()),++S.revision,h("story"),g(),Ee(),S.playing=!1,S.observing=!1,z("home"),I=0,y.update({...L,hour:10.25,weather:"\u6674\u5929",audio:!1,bgm:0}),ce(null),Be(s.opening,0),ke("skipBoot").focus({preventScroll:!0})}function be(){ie.stop(),n.clear(),d(),++S.revision;let Y=S.screen==="home";Ee(),g(),h("orbit"),z("free"),S.playing=!1,S.observing=!1,ce(null),y.update(L),Y&&Be(s.opening,.4),ke("journeyHome").focus({preventScroll:!0})}function Ue(){let Y=J();ke("togglePlay").textContent=S.observing?"\u7EE7\u7EED\u65C5\u7A0B":S.playing?"\u6682\u505C":"\u7EE7\u7EED",ke("inspect").textContent=S.observing?"\u56DE\u5230\u955C\u5934":"\u81EA\u7531\u89C2\u5BDF",ke("prevStory").disabled=S.index===0,ke("nextStory").textContent=S.index===x.length-1?"\u9605\u8BFB\u9080\u8BF7\u51FD\u3000\u2192":"\u4E0B\u4E00\u7AE0\u3000\u2192",ke("chapterCopy").hidden=!H||S.observing,ke("hideText").textContent=H?"\u9690\u85CF\u6587\u5B57":"\u663E\u793A\u6587\u5B57",ke("chapterNo").textContent=Y.number+"\u3000/\u3000"+Y.name,ke("chapterTitle").textContent=Y.title,ke("locator").textContent=S.observing?"\u81EA\u4E3B\u89C2\u5BDF":Ve(Y.shots[S.shot]),ke("places").hidden=!Y.hotspots.length}function nt(){let Y=ke("hotspots");Y.replaceChildren(),B=[];for(let $ of J().hotspots){let ye=o.find(ge=>ge.id===$),V=as(Y,"",()=>oe(ye));V.hidden=!0,V.dataset.placeId=ye.id,V.className="hotspot",V.title=ye.feature,V.setAttribute("aria-label","\u67E5\u770B"+ye.name);let he=document.createElement("span");he.textContent=ye.name,V.append(he),B.push({pin:V,b:ye})}}function Je(){S.observing||(ie.pause(),d(),S.playing=!1,S.observing=!0,document.body.classList.add("observing"),h("orbit"),g(),Ue())}function F(){S.observing&&(d(),h("story"),g(),S.observing=!1,document.body.classList.remove("observing"),y.update(J().environment),se=-1,Re(),Be(J().shots[S.shot],S.elapsed/Q[S.shot])),Ee(),S.playing=!0,ie.resume(),Ue()}function C(){S.playing?(S.playing=!1,ie.pause(),Ue()):F()}function q(Y){let $=ke(Y).hidden;Ee(),ke(Y).hidden=!$,Y==="chapterList"&&ke("contents").setAttribute("aria-expanded",String($)),Y==="placePanel"&&ke("places").setAttribute("aria-expanded",String($))}function ne(Y){Je(),Ee(),Y()}function oe(Y){n.mark(Y.id),Je(),Ee();let $=ke("placePanel");$.hidden=!1,$.replaceChildren();let ye=document.createElement("h2");ye.textContent=Y.name,$.append(ye);for(let V of[Y.description,Y.access]){let he=document.createElement("p");he.textContent=V,$.append(he)}Y.id!=="RIVER"&&as($,"\u89C2\u5BDF\u7ACB\u9762",()=>ne(()=>v(Y.id)));for(let V of J().rooms.filter(he=>Y.rooms.includes(he)))as($,"\u8FDB\u5165"+V,()=>ne(()=>m(V)));J().section&&Y.id==="ZHC-008"&&as($,"\u5EFA\u7B51\u5256\u9762",()=>ne(()=>b("\u7EB5\u5411\u5256\u9762"))),as($,"\u7EE7\u7EED\u65C5\u7A0B",F)}function te(){let Y=ke("placePanel");if(q("placePanel"),!Y.hidden){Y.replaceChildren();for(let $ of J().hotspots){let ye=o.find(V=>V.id===$);as(Y,ye.name,()=>oe(ye))}}}async function De(Y){if(!Y)return;let $=Y.buildings.filter(ye=>["ZHC-001","ZHC-002","ZHC-003","ZHC-005","ZHC-008"].includes(ye)).map(ye=>c.rooms7.ensure(ye));Y.buildings.includes("ZHC-004")&&$.push(a.ensure()),Y.buildings.includes("RIVER")&&$.push(a.ensureRiver()),Y.enter.preloadTheatre&&$.push(c.loadTheatre()),await Promise.all($)}async function de(Y){ie.stop(),ie.unlock();let $=++S.revision,ye=x[Y];if(ye){S.playing=!1,h("story"),g(),Ee(),A.unlock();try{await De(ye)}catch(V){$===S.revision&&(be(),ke("feedback").textContent="\u7AE0\u8282\u8D44\u6E90\u672A\u80FD\u8F7D\u5165\uFF0C\u8BF7\u91CD\u65B0\u8FDB\u5165\u6545\u4E8B\u3002"),console.error(V);return}$===S.revision&&(d(),z("story"),S.index=Y,S.shot=0,S.elapsed=0,S.observing=!1,S.playing=!0,se=-1,y.update(ye.environment),Re(),ce(ye.audio),n.save(ye.id),ie.start(ze(ye,ye.shots[0])),ie.prime(x[Y+1]&&ze(x[Y+1],x[Y+1].shots[0])),Q=ye.shots.map(V=>V.voiceId?Math.max(V.seconds,(t[V.voiceId]?.cues.at(-1)?.end||0)+.7):V.seconds),nt(),Ue(),Be(ye.shots[0],0),R||ke("chapterCopy").animate([{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:900}),De(x[Y+1]).catch(console.error))}}function we(){if(["sessionStorage","localStorage"].some($=>{try{return window[$].getItem("campusVisitLater")==="1"}catch{return!1}})){be();return}ie.stop(),n.mark(J().id);let Y=x.at(-1);++S.revision,S.playing=!1,S.observing=!1,J().exit.clearSection&&h("story"),g(),Ee(),Be(Y.shots.at(-1),1),y.update({hour:Y.endHour}),z("letter"),ke("saved").textContent="",ce({...Y.audio,interval:5,level:.55}),ke("saveLetter").focus({preventScroll:!0})}function Ne(Y=!1){Y&&(n.mark(J().id),J().id==="learning"&&n.mark("ai")),S.index+1<x.length?de(S.index+1):we()}function fe(Y){for(let V of c.stageLights){let he=S.screen==="story"&&J().section&&!S.observing&&S.shot===J().shots.length-1;V.intensity=vt.damp(V.intensity,he?195:71,.68,Y)}if(S.screen==="home"){Ae();return}if(S.screen!=="story")return;let $=J(),ye=$.shots[S.shot];if(S.playing){let V=Q[S.shot];S.elapsed=Math.min(V,S.elapsed+Y),Be(ye,S.elapsed/V);let he=(Q.slice(0,S.shot).reduce((ge,xe)=>ge+xe,0)+S.elapsed)/Q.reduce((ge,xe)=>ge+xe,0);if($.endHour!=null){let ge=$.environment.hour+($.endHour-$.environment.hour)*Dp(he);Math.abs(ge-se)>.018&&(y.update({hour:ge}),se=ge)}if(Xe.forEach((ge,xe)=>ge.style.setProperty("--filled",xe<S.index?1:xe===S.index?he:0)),S.elapsed>=V)if(S.shot+1<$.shots.length){d(),S.shot++,S.elapsed=0;let ge=$.shots[S.shot];Be(ge,0),ge.voiceId&&ie.start(ze($,ge)),Ue()}else Ne(!0)}if(B.length){c.camera.updateMatrixWorld();for(let{pin:V,b:he}of B)M.set(he.x,9,-he.y).project(c.camera),V.hidden=he.id!==J().shots[S.shot].placeId||S.observing||M.z<0||M.z>1||Math.abs(M.x)>.84||M.y<-.26||M.y>.7,V.hidden||(V.style.transform="translate("+(M.x+1)*innerWidth/2+"px,"+(1-M.y)*innerHeight/2+"px)")}}function Me(){let Y=x.findIndex($=>$.id===n.last);return de(Math.max(0,Y))}ke("continueChapter").onclick=Me,ke("askStory").onclick=()=>{S.playing&&C(),n.open()},ke("replayVoice").onclick=()=>{ie.start(ze(J(),J().shots[S.shot]))},Ip(i,r);let Xe=x.map((Y,$)=>{as(ke("chapterList"),Y.number+"\u3000"+Y.name,()=>de($)).title=Y.title;let ye=as(ke("chapterProgress"),"",()=>de($));return ye.title=Y.name,ye.setAttribute("aria-label",Y.number+" "+Y.name),ye});return ke("startStory").onclick=()=>de(0),ke("filmStory").onclick=ke("journeyHome").onclick=Ke,ke("freeExplore").onclick=ke("quitStory").onclick=ke("letterFree").onclick=be,ke("prevStory").onclick=()=>de(S.index-1),ke("nextStory").onclick=()=>{S.index===x.length-1&&d(),Ne()},ke("togglePlay").onclick=C,ke("inspect").onclick=()=>S.observing?F():Je(),ke("contents").onclick=()=>q("chapterList"),ke("places").onclick=te,ke("hideText").onclick=()=>{H=!H,Ue()},ke("pure").onclick=_,ke("homeSound").onclick=ke("letterSound").onclick=()=>{N=!N,ie.unlock(),A.unlock(),Re()},ke("storySound").onclick=()=>q("soundPanel"),ke("muteStory").onclick=()=>{N=!N,Re()},ke("scoreGain").value=E,ke("airGain").value=k,ke("scoreGain").oninput=Y=>{E=Number(Y.target.value),Re()},ke("airGain").oninput=Y=>{k=Number(Y.target.value),Re()},ke("chapterList").addEventListener("keydown",Y=>{Y.key==="Escape"&&Ee()}),Ke(),{frame:fe,model:S,observe:Je,go:de,free:be,home:Ke,resume:F,continueSaved:Me,voice:ie}}var Up={type:"change"},Ch={type:"start"},Op={type:"end"},Qc=new qn,Fp=new Rt,yy=Math.cos(70*vt.DEG2RAD),en=new D,Ln=2*Math.PI,Mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Eh=1e-6,el=class extends Uo{constructor(e,t=null){super(e,t),this.state=Mt.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ns.ROTATE,MIDDLE:ns.DOLLY,RIGHT:ns.PAN},this.touches={ONE:is.ROTATE,TWO:is.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new zt,this._lastTargetPosition=new D,this._quat=new zt().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ar,this._sphericalDelta=new Ar,this._scale=1,this._panOffset=new D,this._rotateStart=new We,this._rotateEnd=new We,this._rotateDelta=new We,this._panStart=new We,this._panEnd=new We,this._panDelta=new We,this._dollyStart=new We,this._dollyEnd=new We,this._dollyDelta=new We,this._dollyDirection=new D,this._mouse=new We,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=My.bind(this),this._onPointerDown=vy.bind(this),this._onPointerUp=Sy.bind(this),this._onContextMenu=Py.bind(this),this._onMouseWheel=Ay.bind(this),this._onKeyDown=Ey.bind(this),this._onTouchStart=Cy.bind(this),this._onTouchMove=Ry.bind(this),this._onMouseDown=wy.bind(this),this._onMouseMove=Ty.bind(this),this._interceptControlDown=Iy.bind(this),this._interceptControlUp=Dy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Up),this.update(),this.state=Mt.NONE}update(e=null){let t=this.object.position;en.copy(t).sub(this.target),en.applyQuaternion(this._quat),this._spherical.setFromVector3(en),this.autoRotate&&this.state===Mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Ln:n>Math.PI&&(n-=Ln),i<-Math.PI?i+=Ln:i>Math.PI&&(i-=Ln),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(en.setFromSpherical(this._spherical),en.applyQuaternion(this._quatInverse),t.copy(this.target).add(en),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=en.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new D(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=en.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Qc.origin.copy(this.object.position),Qc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Qc.direction))<yy?this.object.lookAt(this.target):(Fp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Qc.intersectPlane(Fp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Eh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Eh||this._lastTargetPosition.distanceToSquared(this.target)>Eh?(this.dispatchEvent(Up),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ln/60*this.autoRotateSpeed*e:Ln/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){en.setFromMatrixColumn(t,0),en.multiplyScalar(-e),this._panOffset.add(en)}_panUp(e,t){this.screenSpacePanning===!0?en.setFromMatrixColumn(t,1):(en.setFromMatrixColumn(t,0),en.crossVectors(this.object.up,en)),en.multiplyScalar(e),this._panOffset.add(en)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;en.copy(i).sub(this.target);let r=en.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new We,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function vy(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function My(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Sy(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Op),this.state=Mt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function wy(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ns.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Mt.DOLLY;break;case ns.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Mt.ROTATE}break;case ns.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Mt.PAN}break;default:this.state=Mt.NONE}this.state!==Mt.NONE&&this.dispatchEvent(Ch)}function Ty(s){switch(this.state){case Mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Ay(s){this.enabled===!1||this.enableZoom===!1||this.state!==Mt.NONE||(s.preventDefault(),this.dispatchEvent(Ch),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Op))}function Ey(s){this.enabled!==!1&&this._handleKeyDown(s)}function Cy(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case is.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Mt.TOUCH_ROTATE;break;case is.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Mt.TOUCH_PAN;break;default:this.state=Mt.NONE}break;case 2:switch(this.touches.TWO){case is.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Mt.TOUCH_DOLLY_PAN;break;case is.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Mt.TOUCH_DOLLY_ROTATE;break;default:this.state=Mt.NONE}break;default:this.state=Mt.NONE}this.state!==Mt.NONE&&this.dispatchEvent(Ch)}function Ry(s){switch(this._trackPointer(s),this.state){case Mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Mt.NONE}}function Py(s){this.enabled!==!1&&s.preventDefault()}function Iy(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Dy(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Bp=Math.pow(2,-24),tl=Symbol("SKIP_GENERATION");function Ly(s){return s.index?s.index.count:s.attributes.position.count}function Nn(s){return Ly(s)/3}function Ny(s,e=ArrayBuffer){return s>65535?new Uint32Array(new e(4*s)):new Uint16Array(new e(2*s))}function kp(s,e){if(!s.index){let t=s.attributes.position.count,n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=Ny(t,n);s.setIndex(new xt(i,1));for(let r=0;r<t;r++)i[r]=r}}function Rh(s,e){let t=Nn(s),n=e||s.drawRange,i=n.start/3,r=(n.start+n.count)/3,o=Math.max(0,i),a=Math.min(t,r)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function Ph(s,e){if(!s.groups||!s.groups.length)return Rh(s,e);let t=[],n=new Set,i=e||s.drawRange,r=i.start/3,o=(i.start+i.count)/3;for(let c of s.groups){let l=c.start/3,u=(c.start+c.count)/3;n.add(Math.max(r,l)),n.add(Math.min(o,u))}let a=Array.from(n.values()).sort((c,l)=>c-l);for(let c=0;c<a.length-1;c++){let l=a[c],u=a[c+1];t.push({offset:Math.floor(l),count:Math.floor(u-l)})}return t}function zp(s,e){let t=Nn(s),n=Ph(s,e).sort((o,a)=>o.offset-a.offset),i=n[n.length-1];i.count=Math.min(t-i.offset,i.count);let r=0;return n.forEach(({count:o})=>r+=o),t!==r}function nl(s,e,t,n,i){let r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0,h=1/0,f=1/0,d=1/0,g=-1/0,b=-1/0,m=-1/0;for(let p=e*6,v=(e+t)*6;p<v;p+=6){let _=s[p+0],x=s[p+1],y=_-x,A=_+x;y<r&&(r=y),A>c&&(c=A),_<h&&(h=_),_>g&&(g=_);let S=s[p+2],P=s[p+3],T=S-P,M=S+P;T<o&&(o=T),M>l&&(l=M),S<f&&(f=S),S>b&&(b=S);let R=s[p+4],L=s[p+5],I=R-L,N=R+L;I<a&&(a=I),N>u&&(u=N),R<d&&(d=R),R>m&&(m=R)}n[0]=r,n[1]=o,n[2]=a,n[3]=c,n[4]=l,n[5]=u,i[0]=h,i[1]=f,i[2]=d,i[3]=g,i[4]=b,i[5]=m}function Vp(s,e=null,t=null,n=null){let i=s.attributes.position,r=s.index?s.index.array:null,o=Nn(s),a=i.normalized,c;e===null?c=new Float32Array(o*6):c=e,t=t||0,n=n||o;let l=i.array,u=i.offset||0,h=3;i.isInterleavedBufferAttribute&&(h=i.data.stride);let f=["getX","getY","getZ"];for(let d=t;d<t+n;d++){let g=d*3,b=d*6,m=g+0,p=g+1,v=g+2;r&&(m=r[m],p=r[p],v=r[v]),a||(m=m*h+u,p=p*h+u,v=v*h+u);for(let _=0;_<3;_++){let x,y,A;a?(x=i[f[_]](m),y=i[f[_]](p),A=i[f[_]](v)):(x=l[m+_],y=l[p+_],A=l[v+_]);let S=x;y<S&&(S=y),A<S&&(S=A);let P=x;y>P&&(P=y),A>P&&(P=A);let T=(P-S)/2,M=_*2;c[b+M+0]=S+T,c[b+M+1]=T+(Math.abs(S)+T)*Bp}}return c}function wt(s,e,t){return t.min.x=e[s],t.min.y=e[s+1],t.min.z=e[s+2],t.max.x=e[s+3],t.max.y=e[s+4],t.max.z=e[s+5],t}function Ih(s){let e=-1,t=-1/0;for(let n=0;n<3;n++){let i=s[n+3]-s[n];i>t&&(t=i,e=n)}return e}function Dh(s,e){e.set(s)}function Lh(s,e,t){let n,i;for(let r=0;r<3;r++){let o=r+3;n=s[r],i=e[r],t[r]=n<i?n:i,n=s[o],i=e[o],t[o]=n>i?n:i}}function qo(s,e,t){for(let n=0;n<3;n++){let i=e[s+2*n],r=e[s+2*n+1],o=i-r,a=i+r;o<t[n]&&(t[n]=o),a>t[n+3]&&(t[n+3]=a)}}function Gr(s){let e=s[3]-s[0],t=s[4]-s[1],n=s[5]-s[2];return 2*(e*t+t*n+n*e)}var Gi=32,Fy=(s,e)=>s.candidate-e.candidate,cs=new Array(Gi).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),il=new Float32Array(6);function Wp(s,e,t,n,i,r){let o=-1,a=0;if(r===0)o=Ih(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(r===1)o=Ih(s),o!==-1&&(a=Oy(t,n,i,o));else if(r===2){let c=Gr(s),l=1.25*i,u=n*6,h=(n+i)*6;for(let f=0;f<3;f++){let d=e[f],m=(e[f+3]-d)/Gi;if(i<Gi/4){let p=[...cs];p.length=i;let v=0;for(let x=u;x<h;x+=6,v++){let y=p[v];y.candidate=t[x+2*f],y.count=0;let{bounds:A,leftCacheBounds:S,rightCacheBounds:P}=y;for(let T=0;T<3;T++)P[T]=1/0,P[T+3]=-1/0,S[T]=1/0,S[T+3]=-1/0,A[T]=1/0,A[T+3]=-1/0;qo(x,t,A)}p.sort(Fy);let _=i;for(let x=0;x<_;x++){let y=p[x];for(;x+1<_&&p[x+1].candidate===y.candidate;)p.splice(x+1,1),_--}for(let x=u;x<h;x+=6){let y=t[x+2*f];for(let A=0;A<_;A++){let S=p[A];y>=S.candidate?qo(x,t,S.rightCacheBounds):(qo(x,t,S.leftCacheBounds),S.count++)}}for(let x=0;x<_;x++){let y=p[x],A=y.count,S=i-y.count,P=y.leftCacheBounds,T=y.rightCacheBounds,M=0;A!==0&&(M=Gr(P)/c);let R=0;S!==0&&(R=Gr(T)/c);let L=1+1.25*(M*A+R*S);L<l&&(o=f,l=L,a=y.candidate)}}else{for(let _=0;_<Gi;_++){let x=cs[_];x.count=0,x.candidate=d+m+_*m;let y=x.bounds;for(let A=0;A<3;A++)y[A]=1/0,y[A+3]=-1/0}for(let _=u;_<h;_+=6){let A=~~((t[_+2*f]-d)/m);A>=Gi&&(A=Gi-1);let S=cs[A];S.count++,qo(_,t,S.bounds)}let p=cs[Gi-1];Dh(p.bounds,p.rightCacheBounds);for(let _=Gi-2;_>=0;_--){let x=cs[_],y=cs[_+1];Lh(x.bounds,y.rightCacheBounds,x.rightCacheBounds)}let v=0;for(let _=0;_<Gi-1;_++){let x=cs[_],y=x.count,A=x.bounds,P=cs[_+1].rightCacheBounds;y!==0&&(v===0?Dh(A,il):Lh(A,il,il)),v+=y;let T=0,M=0;v!==0&&(T=Gr(il)/c);let R=i-v;R!==0&&(M=Gr(P)/c);let L=1+1.25*(T*v+M*R);L<l&&(o=f,l=L,a=x.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function Oy(s,e,t,n){let i=0;for(let r=e,o=e+t;r<o;r++)i+=s[r*6+n*2];return i/t}var Wr=class{constructor(){this.boundingData=new Float32Array(6)}};function Xp(s,e,t,n,i,r){let o=n,a=n+i-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&t[o*6+l]<c;)o++;for(;o<=a&&t[a*6+l]>=c;)a--;if(o<a){for(let u=0;u<3;u++){let h=e[o*3+u];e[o*3+u]=e[a*3+u],e[a*3+u]=h}for(let u=0;u<6;u++){let h=t[o*6+u];t[o*6+u]=t[a*6+u],t[a*6+u]=h}o++,a--}else return o}}function qp(s,e,t,n,i,r){let o=n,a=n+i-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&t[o*6+l]<c;)o++;for(;o<=a&&t[a*6+l]>=c;)a--;if(o<a){let u=s[o];s[o]=s[a],s[a]=u;for(let h=0;h<6;h++){let f=t[o*6+h];t[o*6+h]=t[a*6+h],t[a*6+h]=f}o++,a--}else return o}}function Ot(s,e){return e[s+15]===65535}function Wt(s,e){return e[s+6]}function qt(s,e){return e[s+14]}function sn(s){return s+8}function rn(s,e){return e[s+6]}function sl(s,e){return e[s+7]}var jp,jo,rl,Yp,By=Math.pow(2,32);function ol(s){return"count"in s?1:1+ol(s.left)+ol(s.right)}function Kp(s,e,t){return jp=new Float32Array(t),jo=new Uint32Array(t),rl=new Uint16Array(t),Yp=new Uint8Array(t),Nh(s,e)}function Nh(s,e){let t=s/4,n=s/2,i="count"in e,r=e.boundingData;for(let o=0;o<6;o++)jp[t+o]=r[o];if(i)if(e.buffer){let o=e.buffer;Yp.set(new Uint8Array(o),s);for(let a=s,c=s+o.byteLength;a<c;a+=32){let l=a/2;Ot(l,rl)||(jo[a/4+6]+=t)}return s+o.byteLength}else{let o=e.offset,a=e.count;return jo[t+6]=o,rl[n+14]=a,rl[n+15]=65535,s+32}else{let o=e.left,a=e.right,c=e.splitAxis,l;if(l=Nh(s+32,o),l/4>By)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return jo[t+6]=l/4,l=Nh(l,a),jo[t+7]=c,l}}function ky(s,e){let t=(s.index?s.index.count:s.attributes.position.count)/3,n=t>2**16,i=n?4:2,r=e?new SharedArrayBuffer(t*i):new ArrayBuffer(t*i),o=n?new Uint32Array(r):new Uint16Array(r);for(let a=0,c=o.length;a<c;a++)o[a]=a;return o}function zy(s,e,t,n,i){let{maxDepth:r,verbose:o,maxLeafTris:a,strategy:c,onProgress:l,indirect:u}=i,h=s._indirectBuffer,f=s.geometry,d=f.index?f.index.array:null,g=u?qp:Xp,b=Nn(f),m=new Float32Array(6),p=!1,v=new Wr;return nl(e,t,n,v.boundingData,m),x(v,t,n,m),v;function _(y){l&&l(y/b)}function x(y,A,S,P=null,T=0){if(!p&&T>=r&&(p=!0,o&&(console.warn(`MeshBVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`),console.warn(f))),S<=a||T>=r)return _(A+S),y.offset=A,y.count=S,y;let M=Wp(y.boundingData,P,e,A,S,c);if(M.axis===-1)return _(A+S),y.offset=A,y.count=S,y;let R=g(h,d,e,A,S,M);if(R===A||R===A+S)_(A+S),y.offset=A,y.count=S;else{y.splitAxis=M.axis;let L=new Wr,I=A,N=R-A;y.left=L,nl(e,I,N,L.boundingData,m),x(L,I,N,m,T+1);let E=new Wr,k=R,H=S-N;y.right=E,nl(e,k,H,E.boundingData,m),x(E,k,H,m,T+1)}return y}}function Zp(s,e){let t=s.geometry;e.indirect&&(s._indirectBuffer=ky(t,e.useSharedArrayBuffer),zp(t,e.range)&&!e.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),s._indirectBuffer||kp(t,e);let n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=Rh(t,e.range),r=Vp(t,null,i[0].offset,i[0].count),o=e.indirect?i:Ph(t,e.range);s._roots=o.map(a=>{let c=zy(s,r,a.offset,a.count,e),l=ol(c),u=new n(32*l);return Kp(0,c,u),u})}var Un=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,i=-1/0;for(let r=0,o=e.length;r<o;r++){let c=e[r][t];n=c<n?c:n,i=c>i?c:i}this.min=n,this.max=i}setFromPoints(e,t){let n=1/0,i=-1/0;for(let r=0,o=t.length;r<o;r++){let a=t[r],c=e.dot(a);n=c<n?c:n,i=c>i?c:i}this.min=n,this.max=i}isSeparated(e){return this.min>e.max||e.min>this.max}};Un.prototype.setFromBox=(function(){let s=new D;return function(t,n){let i=n.min,r=n.max,o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let u=0;u<=1;u++){s.x=i.x*c+r.x*(1-c),s.y=i.y*l+r.y*(1-l),s.z=i.z*u+r.z*(1-u);let h=t.dot(s);o=Math.min(h,o),a=Math.max(h,a)}this.min=o,this.max=a}})();var mT=(function(){let s=new Un;return function(t,n){let i=t.points,r=t.satAxes,o=t.satBounds,a=n.points,c=n.satAxes,l=n.satBounds;for(let u=0;u<3;u++){let h=o[u],f=r[u];if(s.setFromPoints(f,a),h.isSeparated(s))return!1}for(let u=0;u<3;u++){let h=l[u],f=c[u];if(s.setFromPoints(f,i),h.isSeparated(s))return!1}}})();var Vy=(function(){let s=new D,e=new D,t=new D;return function(i,r,o){let a=i.start,c=s,l=r.start,u=e;t.subVectors(a,l),s.subVectors(i.end,i.start),e.subVectors(r.end,r.start);let h=t.dot(u),f=u.dot(c),d=u.dot(u),g=t.dot(c),m=c.dot(c)*d-f*f,p,v;m!==0?p=(h*f-g*d)/m:p=0,v=(h+p*f)/d,o.x=p,o.y=v}})(),Ko=(function(){let s=new We,e=new D,t=new D;return function(i,r,o,a){Vy(i,r,s);let c=s.x,l=s.y;if(c>=0&&c<=1&&l>=0&&l<=1){i.at(c,o),r.at(l,a);return}else if(c>=0&&c<=1){l<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;c<0?u=i.start:u=i.end;let h;l<0?h=r.start:h=r.end;let f=e,d=t;if(i.closestPointToPoint(h,!0,e),r.closestPointToPoint(u,!0,t),f.distanceToSquared(h)<=d.distanceToSquared(u)){o.copy(f),a.copy(h);return}else{o.copy(u),a.copy(d);return}}}})(),Jp=(function(){let s=new D,e=new D,t=new Rt,n=new hn;return function(r,o){let{radius:a,center:c}=r,{a:l,b:u,c:h}=o;if(n.start=l,n.end=u,n.closestPointToPoint(c,!0,s).distanceTo(c)<=a||(n.start=l,n.end=h,n.closestPointToPoint(c,!0,s).distanceTo(c)<=a)||(n.start=u,n.end=h,n.closestPointToPoint(c,!0,s).distanceTo(c)<=a))return!0;let b=o.getPlane(t);if(Math.abs(b.distanceToPoint(c))<=a){let p=b.projectPoint(c,e);if(o.containsPoint(p))return!0}return!1}})();var Hy=["x","y","z"],Wi=1e-15,$p=Wi*Wi;function Kn(s){return Math.abs(s)<Wi}var fn=class extends mn{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new D),this.satBounds=new Array(4).fill().map(()=>new Un),this.points=[this.a,this.b,this.c],this.plane=new Rt,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new hn,this.needsUpdate=!0}intersectsSphere(e){return Jp(e,this)}update(){let e=this.a,t=this.b,n=this.c,i=this.points,r=this.satAxes,o=this.satBounds,a=r[0],c=o[0];this.getNormal(a),c.setFromPoints(a,i);let l=r[1],u=o[1];l.subVectors(e,t),u.setFromPoints(l,i);let h=r[2],f=o[2];h.subVectors(t,n),f.setFromPoints(h,i);let d=r[3],g=o[3];d.subVectors(n,e),g.setFromPoints(d,i);let b=l.length(),m=h.length(),p=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,b<Wi?m<Wi||p<Wi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):m<Wi?p<Wi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):p<Wi&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}};fn.prototype.closestPointToSegment=(function(){let s=new D,e=new D,t=new hn;return function(i,r=null,o=null){let{start:a,end:c}=i,l=this.points,u,h=1/0;for(let f=0;f<3;f++){let d=(f+1)%3;t.start.copy(l[f]),t.end.copy(l[d]),Ko(t,i,s,e),u=s.distanceToSquared(e),u<h&&(h=u,r&&r.copy(s),o&&o.copy(e))}return this.closestPointToPoint(a,s),u=a.distanceToSquared(s),u<h&&(h=u,r&&r.copy(s),o&&o.copy(a)),this.closestPointToPoint(c,s),u=c.distanceToSquared(s),u<h&&(h=u,r&&r.copy(s),o&&o.copy(c)),Math.sqrt(h)}})();fn.prototype.intersectsTriangle=(function(){let s=new fn,e=new Un,t=new Un,n=new D,i=new D,r=new D,o=new D,a=new hn,c=new hn,l=new D,u=new We,h=new We;function f(_,x,y,A){let S=n;!_.isDegenerateIntoPoint&&!_.isDegenerateIntoSegment?S.copy(_.plane.normal):S.copy(x.plane.normal);let P=_.satBounds,T=_.satAxes;for(let L=1;L<4;L++){let I=P[L],N=T[L];if(e.setFromPoints(N,x.points),I.isSeparated(e)||(o.copy(S).cross(N),e.setFromPoints(o,_.points),t.setFromPoints(o,x.points),e.isSeparated(t)))return!1}let M=x.satBounds,R=x.satAxes;for(let L=1;L<4;L++){let I=M[L],N=R[L];if(e.setFromPoints(N,_.points),I.isSeparated(e)||(o.crossVectors(S,N),e.setFromPoints(o,_.points),t.setFromPoints(o,x.points),e.isSeparated(t)))return!1}return y&&(A||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),y.start.set(0,0,0),y.end.set(0,0,0)),!0}function d(_,x,y,A,S,P,T,M,R,L,I){let N=T/(T-M);L.x=A+(S-A)*N,I.start.subVectors(x,_).multiplyScalar(N).add(_),N=T/(T-R),L.y=A+(P-A)*N,I.end.subVectors(y,_).multiplyScalar(N).add(_)}function g(_,x,y,A,S,P,T,M,R,L,I){if(S>0)d(_.c,_.a,_.b,A,x,y,R,T,M,L,I);else if(P>0)d(_.b,_.a,_.c,y,x,A,M,T,R,L,I);else if(M*R>0||T!=0)d(_.a,_.b,_.c,x,y,A,T,M,R,L,I);else if(M!=0)d(_.b,_.a,_.c,y,x,A,M,T,R,L,I);else if(R!=0)d(_.c,_.a,_.b,A,x,y,R,T,M,L,I);else return!0;return!1}function b(_,x,y,A){let S=x.degenerateSegment,P=_.plane.distanceToPoint(S.start),T=_.plane.distanceToPoint(S.end);return Kn(P)?Kn(T)?f(_,x,y,A):(y&&(y.start.copy(S.start),y.end.copy(S.start)),_.containsPoint(S.start)):Kn(T)?(y&&(y.start.copy(S.end),y.end.copy(S.end)),_.containsPoint(S.end)):_.plane.intersectLine(S,n)!=null?(y&&(y.start.copy(n),y.end.copy(n)),_.containsPoint(n)):!1}function m(_,x,y){let A=x.a;return Kn(_.plane.distanceToPoint(A))&&_.containsPoint(A)?(y&&(y.start.copy(A),y.end.copy(A)),!0):!1}function p(_,x,y){let A=_.degenerateSegment,S=x.a;return A.closestPointToPoint(S,!0,n),S.distanceToSquared(n)<$p?(y&&(y.start.copy(S),y.end.copy(S)),!0):!1}function v(_,x,y,A){if(_.isDegenerateIntoSegment)if(x.isDegenerateIntoSegment){let S=_.degenerateSegment,P=x.degenerateSegment,T=i,M=r;S.delta(T),P.delta(M);let R=n.subVectors(P.start,S.start),L=T.x*M.y-T.y*M.x;if(Kn(L))return!1;let I=(R.x*M.y-R.y*M.x)/L,N=-(T.x*R.y-T.y*R.x)/L;if(I<0||I>1||N<0||N>1)return!1;let E=S.start.z+T.z*I,k=P.start.z+M.z*N;return Kn(E-k)?(y&&(y.start.copy(S.start).addScaledVector(T,I),y.end.copy(S.start).addScaledVector(T,I)),!0):!1}else return x.isDegenerateIntoPoint?p(_,x,y):b(x,_,y,A);else{if(_.isDegenerateIntoPoint)return x.isDegenerateIntoPoint?x.a.distanceToSquared(_.a)<$p?(y&&(y.start.copy(_.a),y.end.copy(_.a)),!0):!1:x.isDegenerateIntoSegment?p(x,_,y):m(x,_,y);if(x.isDegenerateIntoPoint)return m(_,x,y);if(x.isDegenerateIntoSegment)return b(_,x,y,A)}}return function(x,y=null,A=!1){this.needsUpdate&&this.update(),x.isExtendedTriangle?x.needsUpdate&&x.update():(s.copy(x),s.update(),x=s);let S=v(this,x,y,A);if(S!==void 0)return S;let P=this.plane,T=x.plane,M=T.distanceToPoint(this.a),R=T.distanceToPoint(this.b),L=T.distanceToPoint(this.c);Kn(M)&&(M=0),Kn(R)&&(R=0),Kn(L)&&(L=0);let I=M*R,N=M*L;if(I>0&&N>0)return!1;let E=P.distanceToPoint(x.a),k=P.distanceToPoint(x.b),H=P.distanceToPoint(x.c);Kn(E)&&(E=0),Kn(k)&&(k=0),Kn(H)&&(H=0);let B=E*k,Q=E*H;if(B>0&&Q>0)return!1;i.copy(P.normal),r.copy(T.normal);let se=i.cross(r),J=0,me=Math.abs(se.x),ze=Math.abs(se.y);ze>me&&(me=ze,J=1),Math.abs(se.z)>me&&(J=2);let ie=Hy[J],j=this.a[ie],K=this.b[ie],le=this.c[ie],Ce=x.a[ie],ue=x.b[ie],He=x.c[ie];if(g(this,j,K,le,I,N,M,R,L,u,a))return f(this,x,y,A);if(g(x,Ce,ue,He,B,Q,E,k,H,h,c))return f(this,x,y,A);if(u.y<u.x){let Ae=u.y;u.y=u.x,u.x=Ae,l.copy(a.start),a.start.copy(a.end),a.end.copy(l)}if(h.y<h.x){let Ae=h.y;h.y=h.x,h.x=Ae,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<h.x||h.y<u.x?!1:(y&&(h.x>u.x?y.start.copy(c.start):y.start.copy(a.start),h.y<u.y?y.end.copy(c.end):y.end.copy(a.end)),!0)}})();fn.prototype.distanceToPoint=(function(){let s=new D;return function(t){return this.closestPointToPoint(t,s),t.distanceTo(s)}})();fn.prototype.distanceToTriangle=(function(){let s=new D,e=new D,t=["a","b","c"],n=new hn,i=new hn;return function(o,a=null,c=null){let l=a||c?n:null;if(this.intersectsTriangle(o,l))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let u=1/0;for(let h=0;h<3;h++){let f,d=t[h],g=o[d];this.closestPointToPoint(g,s),f=g.distanceToSquared(s),f<u&&(u=f,a&&a.copy(s),c&&c.copy(g));let b=this[d];o.closestPointToPoint(b,s),f=b.distanceToSquared(s),f<u&&(u=f,a&&a.copy(b),c&&c.copy(s))}for(let h=0;h<3;h++){let f=t[h],d=t[(h+1)%3];n.set(this[f],this[d]);for(let g=0;g<3;g++){let b=t[g],m=t[(g+1)%3];i.set(o[b],o[m]),Ko(n,i,s,e);let p=s.distanceToSquared(e);p<u&&(u=p,a&&a.copy(s),c&&c.copy(e))}}return Math.sqrt(u)}})();var Ht=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new D,this.max=new D,this.matrix=new Ye,this.invMatrix=new Ye,this.points=new Array(8).fill().map(()=>new D),this.satAxes=new Array(3).fill().map(()=>new D),this.satBounds=new Array(3).fill().map(()=>new Un),this.alignedSatBounds=new Array(3).fill().map(()=>new Un),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};Ht.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,i=this.points;for(let l=0;l<=1;l++)for(let u=0;u<=1;u++)for(let h=0;h<=1;h++){let f=1*l|2*u|4*h,d=i[f];d.x=l?n.x:t.x,d.y=u?n.y:t.y,d.z=h?n.z:t.z,d.applyMatrix4(e)}let r=this.satBounds,o=this.satAxes,a=i[0];for(let l=0;l<3;l++){let u=o[l],h=r[l],f=1<<l,d=i[f];u.subVectors(a,d),h.setFromPoints(u,i)}let c=this.alignedSatBounds;c[0].setFromPointsField(i,"x"),c[1].setFromPointsField(i,"y"),c[2].setFromPointsField(i,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Ht.prototype.intersectsBox=(function(){let s=new Un;return function(t){this.needsUpdate&&this.update();let n=t.min,i=t.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(s.min=n.x,s.max=i.x,a[0].isSeparated(s)||(s.min=n.y,s.max=i.y,a[1].isSeparated(s))||(s.min=n.z,s.max=i.z,a[2].isSeparated(s)))return!1;for(let c=0;c<3;c++){let l=o[c],u=r[c];if(s.setFromBox(l,t),u.isSeparated(s))return!1}return!0}})();Ht.prototype.intersectsTriangle=(function(){let s=new fn,e=new Array(3),t=new Un,n=new Un,i=new D;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(s.copy(o),s.update(),o=s);let a=this.satBounds,c=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let f=0;f<3;f++){let d=a[f],g=c[f];if(t.setFromPoints(g,e),d.isSeparated(t))return!1}let l=o.satBounds,u=o.satAxes,h=this.points;for(let f=0;f<3;f++){let d=l[f],g=u[f];if(t.setFromPoints(g,h),d.isSeparated(t))return!1}for(let f=0;f<3;f++){let d=c[f];for(let g=0;g<4;g++){let b=u[g];if(i.crossVectors(d,b),t.setFromPoints(i,e),n.setFromPoints(i,h),t.isSeparated(n))return!1}}return!0}})();Ht.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();Ht.prototype.distanceToPoint=(function(){let s=new D;return function(t){return this.closestPointToPoint(t,s),t.distanceTo(s)}})();Ht.prototype.distanceToBox=(function(){let s=["x","y","z"],e=new Array(12).fill().map(()=>new hn),t=new Array(12).fill().map(()=>new hn),n=new D,i=new D;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(i),this.closestPointToPoint(i,n),o.closestPointToPoint(n,i),c&&c.copy(n),l&&l.copy(i)),0;let u=a*a,h=o.min,f=o.max,d=this.points,g=1/0;for(let m=0;m<8;m++){let p=d[m];i.copy(p).clamp(h,f);let v=p.distanceToSquared(i);if(v<g&&(g=v,c&&c.copy(p),l&&l.copy(i),v<u))return Math.sqrt(v)}let b=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){let _=(m+1)%3,x=(m+2)%3,y=p<<_|v<<x,A=1<<m|p<<_|v<<x,S=d[y],P=d[A];e[b].set(S,P);let M=s[m],R=s[_],L=s[x],I=t[b],N=I.start,E=I.end;N[M]=h[M],N[R]=p?h[R]:f[R],N[L]=v?h[L]:f[R],E[M]=f[M],E[R]=p?h[R]:f[R],E[L]=v?h[L]:f[R],b++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){i.x=m?f.x:h.x,i.y=p?f.y:h.y,i.z=v?f.z:h.z,this.closestPointToPoint(i,n);let _=i.distanceToSquared(n);if(_<g&&(g=_,c&&c.copy(n),l&&l.copy(i),_<u))return Math.sqrt(_)}for(let m=0;m<12;m++){let p=e[m];for(let v=0;v<12;v++){let _=t[v];Ko(p,_,n,i);let x=n.distanceToSquared(i);if(x<g&&(g=x,c&&c.copy(n),l&&l.copy(i),x<u))return Math.sqrt(x)}}return Math.sqrt(g)}})();var ls=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};var Uh=class extends ls{constructor(){super(()=>new fn)}},Tn=new Uh;var Fh=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},ht=new Fh;var us,qr,Xr=[],cl=new ls(()=>new ut);function Qp(s,e,t,n,i,r){us=cl.getPrimitive(),qr=cl.getPrimitive(),Xr.push(us,qr),ht.setBuffer(s._roots[e]);let o=Oh(0,s.geometry,t,n,i,r);ht.clearBuffer(),cl.releasePrimitive(us),cl.releasePrimitive(qr),Xr.pop(),Xr.pop();let a=Xr.length;return a>0&&(qr=Xr[a-1],us=Xr[a-2]),o}function Oh(s,e,t,n,i=null,r=0,o=0){let{float32Array:a,uint16Array:c,uint32Array:l}=ht,u=s*2;if(Ot(u,c)){let f=Wt(s,l),d=qt(u,c);return wt(s,a,us),n(f,d,!1,o,r+s,us)}else{let M=function(L){let{uint16Array:I,uint32Array:N}=ht,E=L*2;for(;!Ot(E,I);)L=sn(L),E=L*2;return Wt(L,N)},R=function(L){let{uint16Array:I,uint32Array:N}=ht,E=L*2;for(;!Ot(E,I);)L=rn(L,N),E=L*2;return Wt(L,N)+qt(E,I)},f=sn(s),d=rn(s,l),g=f,b=d,m,p,v,_;if(i&&(v=us,_=qr,wt(g,a,v),wt(b,a,_),m=i(v),p=i(_),p<m)){g=d,b=f;let L=m;m=p,p=L,v=_}v||(v=us,wt(g,a,v));let x=Ot(g*2,c),y=t(v,x,m,o+1,r+g),A;if(y===2){let L=M(g),N=R(g)-L;A=n(L,N,!0,o+1,r+g,v)}else A=y&&Oh(g,e,t,n,i,r,o+1);if(A)return!0;_=qr,wt(b,a,_);let S=Ot(b*2,c),P=t(_,S,p,o+1,r+b),T;if(P===2){let L=M(b),N=R(b)-L;T=n(L,N,!0,o+1,r+b,_)}else T=P&&Oh(b,e,t,n,i,r,o+1);return!!T}}var Zo=new D,kh=new D;function em(s,e,t={},n=0,i=1/0){let r=n*n,o=i*i,a=1/0,c=null;if(s.shapecast({boundsTraverseOrder:u=>(Zo.copy(e).clamp(u.min,u.max),Zo.distanceToSquared(e)),intersectsBounds:(u,h,f)=>f<a&&f<o,intersectsTriangle:(u,h)=>{u.closestPointToPoint(e,Zo);let f=e.distanceToSquared(Zo);return f<a&&(kh.copy(Zo),a=f,c=h),f<r}}),a===1/0)return null;let l=Math.sqrt(a);return t.point?t.point.copy(kh):t.point=kh.clone(),t.distance=l,t.faceIndex=c,t}var ll=parseInt("180")>=169,Wy=parseInt("180")<=161,Gs=new D,Ws=new D,Xs=new D,ul=new We,hl=new We,fl=new We,tm=new D,nm=new D,im=new D,Jo=new D;function Xy(s,e,t,n,i,r,o,a){let c;if(r===Jt?c=s.intersectTriangle(n,t,e,!0,i):c=s.intersectTriangle(e,t,n,r!==Ft,i),c===null)return null;let l=s.origin.distanceTo(i);return l<o||l>a?null:{distance:l,point:i.clone()}}function qy(s,e,t,n,i,r,o,a,c,l,u){Gs.fromBufferAttribute(e,r),Ws.fromBufferAttribute(e,o),Xs.fromBufferAttribute(e,a);let h=Xy(s,Gs,Ws,Xs,Jo,c,l,u);if(h){if(n){ul.fromBufferAttribute(n,r),hl.fromBufferAttribute(n,o),fl.fromBufferAttribute(n,a),h.uv=new We;let d=mn.getInterpolation(Jo,Gs,Ws,Xs,ul,hl,fl,h.uv);ll||(h.uv=d)}if(i){ul.fromBufferAttribute(i,r),hl.fromBufferAttribute(i,o),fl.fromBufferAttribute(i,a),h.uv1=new We;let d=mn.getInterpolation(Jo,Gs,Ws,Xs,ul,hl,fl,h.uv1);ll||(h.uv1=d),Wy&&(h.uv2=h.uv1)}if(t){tm.fromBufferAttribute(t,r),nm.fromBufferAttribute(t,o),im.fromBufferAttribute(t,a),h.normal=new D;let d=mn.getInterpolation(Jo,Gs,Ws,Xs,tm,nm,im,h.normal);h.normal.dot(s.direction)>0&&h.normal.multiplyScalar(-1),ll||(h.normal=d)}let f={a:r,b:o,c:a,normal:new D,materialIndex:0};if(mn.getNormal(Gs,Ws,Xs,f.normal),h.face=f,h.faceIndex=r,ll){let d=new D;mn.getBarycoord(Jo,Gs,Ws,Xs,d),h.barycoord=d}}return h}function jr(s,e,t,n,i,r,o){let a=n*3,c=a+0,l=a+1,u=a+2,h=s.index;s.index&&(c=h.getX(c),l=h.getX(l),u=h.getX(u));let{position:f,normal:d,uv:g,uv1:b}=s.attributes,m=qy(t,f,d,g,b,c,l,u,e,r,o);return m?(m.faceIndex=n,i&&i.push(m),m):null}function Tt(s,e,t,n){let i=s.a,r=s.b,o=s.c,a=e,c=e+1,l=e+2;t&&(a=t.getX(a),c=t.getX(c),l=t.getX(l)),i.x=n.getX(a),i.y=n.getY(a),i.z=n.getZ(a),r.x=n.getX(c),r.y=n.getY(c),r.z=n.getZ(c),o.x=n.getX(l),o.y=n.getY(l),o.z=n.getZ(l)}function sm(s,e,t,n,i,r,o,a){let{geometry:c,_indirectBuffer:l}=s;for(let u=n,h=n+i;u<h;u++)jr(c,e,t,u,r,o,a)}function rm(s,e,t,n,i,r,o){let{geometry:a,_indirectBuffer:c}=s,l=1/0,u=null;for(let h=n,f=n+i;h<f;h++){let d;d=jr(a,e,t,h,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function om(s,e,t,n,i,r,o){let{geometry:a}=t,{index:c}=a,l=a.attributes.position;for(let u=s,h=e+s;u<h;u++){let f;if(f=u,Tt(o,f*3,c,l),o.needsUpdate=!0,n(o,f,i,r))return!0}return!1}function am(s,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=s.geometry,n=t.index?t.index.array:null,i=t.attributes.position,r,o,a,c,l=0,u=s._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),h(0,l),l+=r.byteLength;function h(f,d,g=!1){let b=f*2;if(a[b+15]===65535){let p=o[f+6],v=a[b+14],_=1/0,x=1/0,y=1/0,A=-1/0,S=-1/0,P=-1/0;for(let T=3*p,M=3*(p+v);T<M;T++){let R=n[T],L=i.getX(R),I=i.getY(R),N=i.getZ(R);L<_&&(_=L),L>A&&(A=L),I<x&&(x=I),I>S&&(S=I),N<y&&(y=N),N>P&&(P=N)}return c[f+0]!==_||c[f+1]!==x||c[f+2]!==y||c[f+3]!==A||c[f+4]!==S||c[f+5]!==P?(c[f+0]=_,c[f+1]=x,c[f+2]=y,c[f+3]=A,c[f+4]=S,c[f+5]=P,!0):!1}else{let p=f+8,v=o[f+6],_=p+d,x=v+d,y=g,A=!1,S=!1;e?y||(A=e.has(_),S=e.has(x),y=!A&&!S):(A=!0,S=!0);let P=y||A,T=y||S,M=!1;P&&(M=h(p,d,y));let R=!1;T&&(R=h(v,d,y));let L=M||R;if(L)for(let I=0;I<3;I++){let N=p+I,E=v+I,k=c[N],H=c[N+3],B=c[E],Q=c[E+3];c[f+I]=k<B?k:B,c[f+I+3]=H>Q?H:Q}return L}}}function Zn(s,e,t,n,i){let r,o,a,c,l,u,h=1/t.direction.x,f=1/t.direction.y,d=1/t.direction.z,g=t.origin.x,b=t.origin.y,m=t.origin.z,p=e[s],v=e[s+3],_=e[s+1],x=e[s+3+1],y=e[s+2],A=e[s+3+2];return h>=0?(r=(p-g)*h,o=(v-g)*h):(r=(v-g)*h,o=(p-g)*h),f>=0?(a=(_-b)*f,c=(x-b)*f):(a=(x-b)*f,c=(_-b)*f),r>c||a>o||((a>r||isNaN(r))&&(r=a),(c<o||isNaN(o))&&(o=c),d>=0?(l=(y-m)*d,u=(A-m)*d):(l=(A-m)*d,u=(y-m)*d),r>u||l>o)?!1:((l>r||r!==r)&&(r=l),(u<o||o!==o)&&(o=u),r<=i&&o>=n)}function cm(s,e,t,n,i,r,o,a){let{geometry:c,_indirectBuffer:l}=s;for(let u=n,h=n+i;u<h;u++){let f=l?l[u]:u;jr(c,e,t,f,r,o,a)}}function lm(s,e,t,n,i,r,o){let{geometry:a,_indirectBuffer:c}=s,l=1/0,u=null;for(let h=n,f=n+i;h<f;h++){let d;d=jr(a,e,t,c?c[h]:h,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function um(s,e,t,n,i,r,o){let{geometry:a}=t,{index:c}=a,l=a.attributes.position;for(let u=s,h=e+s;u<h;u++){let f;if(f=t.resolveTriangleIndex(u),Tt(o,f*3,c,l),o.needsUpdate=!0,n(o,f,i,r))return!0}return!1}function hm(s,e,t,n,i,r,o){ht.setBuffer(s._roots[e]),zh(0,s,t,n,i,r,o),ht.clearBuffer()}function zh(s,e,t,n,i,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=ht,u=s*2;if(Ot(u,c)){let f=Wt(s,l),d=qt(u,c);sm(e,t,n,f,d,i,r,o)}else{let f=sn(s);Zn(f,a,n,r,o)&&zh(f,e,t,n,i,r,o);let d=rn(s,l);Zn(d,a,n,r,o)&&zh(d,e,t,n,i,r,o)}}var jy=["x","y","z"];function fm(s,e,t,n,i,r){ht.setBuffer(s._roots[e]);let o=Vh(0,s,t,n,i,r);return ht.clearBuffer(),o}function Vh(s,e,t,n,i,r){let{float32Array:o,uint16Array:a,uint32Array:c}=ht,l=s*2;if(Ot(l,a)){let h=Wt(s,c),f=qt(l,a);return rm(e,t,n,h,f,i,r)}else{let h=sl(s,c),f=jy[h],g=n.direction[f]>=0,b,m;g?(b=sn(s),m=rn(s,c)):(b=rn(s,c),m=sn(s));let v=Zn(b,o,n,i,r)?Vh(b,e,t,n,i,r):null;if(v){let y=v.point[f];if(g?y<=o[m+h]:y>=o[m+h+3])return v}let x=Zn(m,o,n,i,r)?Vh(m,e,t,n,i,r):null;return v&&x?v.distance<=x.distance?v:x:v||x||null}}var dl=new ut,Yr=new fn,Kr=new fn,$o=new Ye,dm=new Ht,pl=new Ht;function pm(s,e,t,n){ht.setBuffer(s._roots[e]);let i=Hh(0,s,t,n);return ht.clearBuffer(),i}function Hh(s,e,t,n,i=null){let{float32Array:r,uint16Array:o,uint32Array:a}=ht,c=s*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),dm.set(t.boundingBox.min,t.boundingBox.max,n),i=dm),Ot(c,o)){let u=e.geometry,h=u.index,f=u.attributes.position,d=t.index,g=t.attributes.position,b=Wt(s,a),m=qt(c,o);if($o.copy(n).invert(),t.boundsTree)return wt(s,r,pl),pl.matrix.copy($o),pl.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:v=>pl.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let _=b*3,x=(m+b)*3;_<x;_+=3)if(Tt(Kr,_,h,f),Kr.needsUpdate=!0,v.intersectsTriangle(Kr))return!0;return!1}});{let p=Nn(t);for(let v=b*3,_=(m+b)*3;v<_;v+=3){Tt(Yr,v,h,f),Yr.a.applyMatrix4($o),Yr.b.applyMatrix4($o),Yr.c.applyMatrix4($o),Yr.needsUpdate=!0;for(let x=0,y=p*3;x<y;x+=3)if(Tt(Kr,x,d,g),Kr.needsUpdate=!0,Yr.intersectsTriangle(Kr))return!0}}}else{let u=s+8,h=a[s+6];return wt(u,r,dl),!!(i.intersectsBox(dl)&&Hh(u,e,t,n,i)||(wt(h,r,dl),i.intersectsBox(dl)&&Hh(h,e,t,n,i)))}}var ml=new Ye,Gh=new Ht,Qo=new Ht,Yy=new D,Ky=new D,Zy=new D,Jy=new D;function mm(s,e,t,n={},i={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),Gh.set(e.boundingBox.min,e.boundingBox.max,t),Gh.needsUpdate=!0;let a=s.geometry,c=a.attributes.position,l=a.index,u=e.attributes.position,h=e.index,f=Tn.getPrimitive(),d=Tn.getPrimitive(),g=Yy,b=Ky,m=null,p=null;i&&(m=Zy,p=Jy);let v=1/0,_=null,x=null;return ml.copy(t).invert(),Qo.matrix.copy(ml),s.shapecast({boundsTraverseOrder:y=>Gh.distanceToBox(y),intersectsBounds:(y,A,S)=>S<v&&S<o?(A&&(Qo.min.copy(y.min),Qo.max.copy(y.max),Qo.needsUpdate=!0),!0):!1,intersectsRange:(y,A)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:P=>Qo.distanceToBox(P),intersectsBounds:(P,T,M)=>M<v&&M<o,intersectsRange:(P,T)=>{for(let M=P,R=P+T;M<R;M++){Tt(d,3*M,h,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let L=y,I=y+A;L<I;L++){Tt(f,3*L,l,c),f.needsUpdate=!0;let N=f.distanceToTriangle(d,g,m);if(N<v&&(b.copy(g),p&&p.copy(m),v=N,_=L,x=M),N<r)return!0}}}});{let S=Nn(e);for(let P=0,T=S;P<T;P++){Tt(d,3*P,h,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let M=y,R=y+A;M<R;M++){Tt(f,3*M,l,c),f.needsUpdate=!0;let L=f.distanceToTriangle(d,g,m);if(L<v&&(b.copy(g),p&&p.copy(m),v=L,_=M,x=P),L<r)return!0}}}}}),Tn.releasePrimitive(f),Tn.releasePrimitive(d),v===1/0?null:(n.point?n.point.copy(b):n.point=b.clone(),n.distance=v,n.faceIndex=_,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(ml),b.applyMatrix4(ml),i.distance=b.sub(i.point).length(),i.faceIndex=x),n)}function gm(s,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=s.geometry,n=t.index?t.index.array:null,i=t.attributes.position,r,o,a,c,l=0,u=s._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),h(0,l),l+=r.byteLength;function h(f,d,g=!1){let b=f*2;if(a[b+15]===65535){let p=o[f+6],v=a[b+14],_=1/0,x=1/0,y=1/0,A=-1/0,S=-1/0,P=-1/0;for(let T=p,M=p+v;T<M;T++){let R=3*s.resolveTriangleIndex(T);for(let L=0;L<3;L++){let I=R+L;I=n?n[I]:I;let N=i.getX(I),E=i.getY(I),k=i.getZ(I);N<_&&(_=N),N>A&&(A=N),E<x&&(x=E),E>S&&(S=E),k<y&&(y=k),k>P&&(P=k)}}return c[f+0]!==_||c[f+1]!==x||c[f+2]!==y||c[f+3]!==A||c[f+4]!==S||c[f+5]!==P?(c[f+0]=_,c[f+1]=x,c[f+2]=y,c[f+3]=A,c[f+4]=S,c[f+5]=P,!0):!1}else{let p=f+8,v=o[f+6],_=p+d,x=v+d,y=g,A=!1,S=!1;e?y||(A=e.has(_),S=e.has(x),y=!A&&!S):(A=!0,S=!0);let P=y||A,T=y||S,M=!1;P&&(M=h(p,d,y));let R=!1;T&&(R=h(v,d,y));let L=M||R;if(L)for(let I=0;I<3;I++){let N=p+I,E=v+I,k=c[N],H=c[N+3],B=c[E],Q=c[E+3];c[f+I]=k<B?k:B,c[f+I+3]=H>Q?H:Q}return L}}}function bm(s,e,t,n,i,r,o){ht.setBuffer(s._roots[e]),Wh(0,s,t,n,i,r,o),ht.clearBuffer()}function Wh(s,e,t,n,i,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=ht,u=s*2;if(Ot(u,c)){let f=Wt(s,l),d=qt(u,c);cm(e,t,n,f,d,i,r,o)}else{let f=sn(s);Zn(f,a,n,r,o)&&Wh(f,e,t,n,i,r,o);let d=rn(s,l);Zn(d,a,n,r,o)&&Wh(d,e,t,n,i,r,o)}}var $y=["x","y","z"];function xm(s,e,t,n,i,r){ht.setBuffer(s._roots[e]);let o=Xh(0,s,t,n,i,r);return ht.clearBuffer(),o}function Xh(s,e,t,n,i,r){let{float32Array:o,uint16Array:a,uint32Array:c}=ht,l=s*2;if(Ot(l,a)){let h=Wt(s,c),f=qt(l,a);return lm(e,t,n,h,f,i,r)}else{let h=sl(s,c),f=$y[h],g=n.direction[f]>=0,b,m;g?(b=sn(s),m=rn(s,c)):(b=rn(s,c),m=sn(s));let v=Zn(b,o,n,i,r)?Xh(b,e,t,n,i,r):null;if(v){let y=v.point[f];if(g?y<=o[m+h]:y>=o[m+h+3])return v}let x=Zn(m,o,n,i,r)?Xh(m,e,t,n,i,r):null;return v&&x?v.distance<=x.distance?v:x:v||x||null}}var gl=new ut,Zr=new fn,Jr=new fn,ea=new Ye,_m=new Ht,bl=new Ht;function ym(s,e,t,n){ht.setBuffer(s._roots[e]);let i=qh(0,s,t,n);return ht.clearBuffer(),i}function qh(s,e,t,n,i=null){let{float32Array:r,uint16Array:o,uint32Array:a}=ht,c=s*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),_m.set(t.boundingBox.min,t.boundingBox.max,n),i=_m),Ot(c,o)){let u=e.geometry,h=u.index,f=u.attributes.position,d=t.index,g=t.attributes.position,b=Wt(s,a),m=qt(c,o);if(ea.copy(n).invert(),t.boundsTree)return wt(s,r,bl),bl.matrix.copy(ea),bl.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:v=>bl.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let _=b,x=m+b;_<x;_++)if(Tt(Jr,3*e.resolveTriangleIndex(_),h,f),Jr.needsUpdate=!0,v.intersectsTriangle(Jr))return!0;return!1}});{let p=Nn(t);for(let v=b,_=m+b;v<_;v++){let x=e.resolveTriangleIndex(v);Tt(Zr,3*x,h,f),Zr.a.applyMatrix4(ea),Zr.b.applyMatrix4(ea),Zr.c.applyMatrix4(ea),Zr.needsUpdate=!0;for(let y=0,A=p*3;y<A;y+=3)if(Tt(Jr,y,d,g),Jr.needsUpdate=!0,Zr.intersectsTriangle(Jr))return!0}}}else{let u=s+8,h=a[s+6];return wt(u,r,gl),!!(i.intersectsBox(gl)&&qh(u,e,t,n,i)||(wt(h,r,gl),i.intersectsBox(gl)&&qh(h,e,t,n,i)))}}var xl=new Ye,jh=new Ht,ta=new Ht,Qy=new D,ev=new D,tv=new D,nv=new D;function vm(s,e,t,n={},i={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),jh.set(e.boundingBox.min,e.boundingBox.max,t),jh.needsUpdate=!0;let a=s.geometry,c=a.attributes.position,l=a.index,u=e.attributes.position,h=e.index,f=Tn.getPrimitive(),d=Tn.getPrimitive(),g=Qy,b=ev,m=null,p=null;i&&(m=tv,p=nv);let v=1/0,_=null,x=null;return xl.copy(t).invert(),ta.matrix.copy(xl),s.shapecast({boundsTraverseOrder:y=>jh.distanceToBox(y),intersectsBounds:(y,A,S)=>S<v&&S<o?(A&&(ta.min.copy(y.min),ta.max.copy(y.max),ta.needsUpdate=!0),!0):!1,intersectsRange:(y,A)=>{if(e.boundsTree){let S=e.boundsTree;return S.shapecast({boundsTraverseOrder:P=>ta.distanceToBox(P),intersectsBounds:(P,T,M)=>M<v&&M<o,intersectsRange:(P,T)=>{for(let M=P,R=P+T;M<R;M++){let L=S.resolveTriangleIndex(M);Tt(d,3*L,h,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let I=y,N=y+A;I<N;I++){let E=s.resolveTriangleIndex(I);Tt(f,3*E,l,c),f.needsUpdate=!0;let k=f.distanceToTriangle(d,g,m);if(k<v&&(b.copy(g),p&&p.copy(m),v=k,_=I,x=M),k<r)return!0}}}})}else{let S=Nn(e);for(let P=0,T=S;P<T;P++){Tt(d,3*P,h,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let M=y,R=y+A;M<R;M++){let L=s.resolveTriangleIndex(M);Tt(f,3*L,l,c),f.needsUpdate=!0;let I=f.distanceToTriangle(d,g,m);if(I<v&&(b.copy(g),p&&p.copy(m),v=I,_=M,x=P),I<r)return!0}}}}}),Tn.releasePrimitive(f),Tn.releasePrimitive(d),v===1/0?null:(n.point?n.point.copy(b):n.point=b.clone(),n.distance=v,n.faceIndex=_,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(xl),b.applyMatrix4(xl),i.distance=b.sub(i.point).length(),i.faceIndex=x),n)}function Mm(){return typeof SharedArrayBuffer<"u"}var na=new ht.constructor,_l=new ht.constructor,hs=new ls(()=>new ut),$r=new ut,Qr=new ut,Yh=new ut,Kh=new ut,Zh=!1;function Sm(s,e,t,n){if(Zh)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Zh=!0;let i=s._roots,r=e._roots,o,a=0,c=0,l=new Ye().copy(t).invert();for(let u=0,h=i.length;u<h;u++){na.setBuffer(i[u]),c=0;let f=hs.getPrimitive();wt(0,na.float32Array,f),f.applyMatrix4(l);for(let d=0,g=r.length;d<g&&(_l.setBuffer(r[d]),o=ui(0,0,t,l,n,a,c,0,0,f),_l.clearBuffer(),c+=r[d].length,!o);d++);if(hs.releasePrimitive(f),na.clearBuffer(),a+=i[u].length,o)break}return Zh=!1,o}function ui(s,e,t,n,i,r=0,o=0,a=0,c=0,l=null,u=!1){let h,f;u?(h=_l,f=na):(h=na,f=_l);let d=h.float32Array,g=h.uint32Array,b=h.uint16Array,m=f.float32Array,p=f.uint32Array,v=f.uint16Array,_=s*2,x=e*2,y=Ot(_,b),A=Ot(x,v),S=!1;if(A&&y)u?S=i(Wt(e,p),qt(e*2,v),Wt(s,g),qt(s*2,b),c,o+e,a,r+s):S=i(Wt(s,g),qt(s*2,b),Wt(e,p),qt(e*2,v),a,r+s,c,o+e);else if(A){let P=hs.getPrimitive();wt(e,m,P),P.applyMatrix4(t);let T=sn(s),M=rn(s,g);wt(T,d,$r),wt(M,d,Qr);let R=P.intersectsBox($r),L=P.intersectsBox(Qr);S=R&&ui(e,T,n,t,i,o,r,c,a+1,P,!u)||L&&ui(e,M,n,t,i,o,r,c,a+1,P,!u),hs.releasePrimitive(P)}else{let P=sn(e),T=rn(e,p);wt(P,m,Yh),wt(T,m,Kh);let M=l.intersectsBox(Yh),R=l.intersectsBox(Kh);if(M&&R)S=ui(s,P,t,n,i,r,o,a,c+1,l,u)||ui(s,T,t,n,i,r,o,a,c+1,l,u);else if(M)if(y)S=ui(s,P,t,n,i,r,o,a,c+1,l,u);else{let L=hs.getPrimitive();L.copy(Yh).applyMatrix4(t);let I=sn(s),N=rn(s,g);wt(I,d,$r),wt(N,d,Qr);let E=L.intersectsBox($r),k=L.intersectsBox(Qr);S=E&&ui(P,I,n,t,i,o,r,c,a+1,L,!u)||k&&ui(P,N,n,t,i,o,r,c,a+1,L,!u),hs.releasePrimitive(L)}else if(R)if(y)S=ui(s,T,t,n,i,r,o,a,c+1,l,u);else{let L=hs.getPrimitive();L.copy(Kh).applyMatrix4(t);let I=sn(s),N=rn(s,g);wt(I,d,$r),wt(N,d,Qr);let E=L.intersectsBox($r),k=L.intersectsBox(Qr);S=E&&ui(T,I,n,t,i,o,r,c,a+1,L,!u)||k&&ui(T,N,n,t,i,o,r,c,a+1,L,!u),hs.releasePrimitive(L)}}return S}var yl=new Ht,wm=new ut,iv={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},ia=class s{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,i=e._roots,r=e._indirectBuffer,o=n.getIndex(),a;return t.cloneBuffers?a={roots:i.map(c=>c.slice()),index:o?o.array.slice():null,indirectBuffer:r?r.slice():null}:a={roots:i,index:o?o.array:null,indirectBuffer:r},a}static deserialize(e,t,n={}){n={setIndex:!0,indirect:!!e.indirectBuffer,...n};let{index:i,roots:r,indirectBuffer:o}=e,a=new s(t,{...n,[tl]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let c=t.getIndex();if(c===null){let l=new xt(e.index,1,!1);t.setIndex(l)}else c.array!==i&&(c.array.set(i),c.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(t=Object.assign({...iv,[tl]:!1},t),t.useSharedArrayBuffer&&!Mm())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=e,this._roots=null,this._indirectBuffer=null,t[tl]||(Zp(this,t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new ut))),this.resolveTriangleIndex=t.indirect?n=>this._indirectBuffer[n]:n=>n}refit(e=null){return(this.indirect?gm:am)(this,e)}traverse(e,t=0){let n=this._roots[t],i=new Uint32Array(n),r=new Uint16Array(n);o(0);function o(a,c=0){let l=a*2,u=r[l+15]===65535;if(u){let h=i[a+6],f=r[l+14];e(c,u,new Float32Array(n,a*4,6),h,f)}else{let h=a+32/4,f=i[a+6],d=i[a+7];e(c,u,new Float32Array(n,a*4,6),d)||(o(h,c+1),o(f,c+1))}}}raycast(e,t=gn,n=0,i=1/0){let r=this._roots,o=this.geometry,a=[],c=t.isMaterial,l=Array.isArray(t),u=o.groups,h=c?t.side:t,f=this.indirect?bm:hm;for(let d=0,g=r.length;d<g;d++){let b=l?t[u[d].materialIndex].side:h,m=a.length;if(f(this,d,b,e,a,n,i),l){let p=u[d].materialIndex;for(let v=m,_=a.length;v<_;v++)a[v].face.materialIndex=p}}return a}raycastFirst(e,t=gn,n=0,i=1/0){let r=this._roots,o=this.geometry,a=t.isMaterial,c=Array.isArray(t),l=null,u=o.groups,h=a?t.side:t,f=this.indirect?xm:fm;for(let d=0,g=r.length;d<g;d++){let b=c?t[u[d].materialIndex].side:h,m=f(this,d,b,e,n,i);m!=null&&(l==null||m.distance<l.distance)&&(l=m,c&&(m.face.materialIndex=u[d].materialIndex))}return l}intersectsGeometry(e,t){let n=!1,i=this._roots,r=this.indirect?ym:pm;for(let o=0,a=i.length;o<a&&(n=r(this,o,e,t),!n);o++);return n}shapecast(e){let t=Tn.getPrimitive(),n=this.indirect?um:om,{boundsTraverseOrder:i,intersectsBounds:r,intersectsRange:o,intersectsTriangle:a}=e;if(o&&a){let h=o;o=(f,d,g,b,m)=>h(f,d,g,b,m)?!0:n(f,d,this,a,g,b,t)}else o||(a?o=(h,f,d,g)=>n(h,f,this,a,d,g,t):o=(h,f,d)=>d);let c=!1,l=0,u=this._roots;for(let h=0,f=u.length;h<f;h++){let d=u[h];if(c=Qp(this,h,r,o,i,l),c)break;l+=d.byteLength}return Tn.releasePrimitive(t),c}bvhcast(e,t,n){let{intersectsRanges:i,intersectsTriangles:r}=n,o=Tn.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?g=>{let b=this.resolveTriangleIndex(g);Tt(o,b*3,a,c)}:g=>{Tt(o,g*3,a,c)},u=Tn.getPrimitive(),h=e.geometry.index,f=e.geometry.attributes.position,d=e.indirect?g=>{let b=e.resolveTriangleIndex(g);Tt(u,b*3,h,f)}:g=>{Tt(u,g*3,h,f)};if(r){let g=(b,m,p,v,_,x,y,A)=>{for(let S=p,P=p+v;S<P;S++){d(S),u.a.applyMatrix4(t),u.b.applyMatrix4(t),u.c.applyMatrix4(t),u.needsUpdate=!0;for(let T=b,M=b+m;T<M;T++)if(l(T),o.needsUpdate=!0,r(o,u,T,S,_,x,y,A))return!0}return!1};if(i){let b=i;i=function(m,p,v,_,x,y,A,S){return b(m,p,v,_,x,y,A,S)?!0:g(m,p,v,_,x,y,A,S)}}else i=g}return Sm(this,e,t,i)}intersectsBox(e,t){return yl.set(e.min,e.max,t),yl.needsUpdate=!0,this.shapecast({intersectsBounds:n=>yl.intersectsBox(n),intersectsTriangle:n=>yl.intersectsTriangle(n)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},i={},r=0,o=1/0){return(this.indirect?vm:mm)(this,e,t,n,i,r,o)}closestPointToPoint(e,t={},n=0,i=1/0){return em(this,e,t,n,i)}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(n=>{wt(0,new Float32Array(n),wm),e.union(wm)}),e}};var Tm=`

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
`;var Am=`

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
`;var PA=`
	${Tm}
	${Am}
`;var rv=/LAND|BANKS|STREET|GREEN|地块|地形|草坪|铺|地面|地坪|地板|石板|草带|步行|步道|基板|级|阶|踏步|排台|平台|楼板|前厅夹层|楼梯上端走廊|横通道|过渡级|接驳|舞台结构|跑道基面|场心草皮|广场|桥面|桥头坡|桥头接路|桥头收口|檐下|泳池走道|池岸|观察廊板|池沿|楼面|观景廊|廊桥|池边|公共前室/,ov=/水面|池水|水体/,av=new D(0,-1,0),vl=new qn,sa=new hn,Em=new ut,VA=new D,Ml=.24,cv=1.64;function lv(s,e){let t=new Vt;return t.setAttribute("position",s.geometry.attributes.position.clone()),s.geometry.index?t.setIndex(s.geometry.index.clone()):t.setIndex([...Array(t.attributes.position.count).keys()]),t.applyMatrix4(e)}function uv(s){if(!s.length)return null;let e=Br(s);return s.forEach(t=>t.dispose()),new ia(e)}function Jh(s,e,t){let n=!1;for(let i=0,r=t.length-1;i<t.length;r=i++){let[o,a]=t[i],[c,l]=t[r];a>e!=l>e&&s<(c-o)*(e-a)/(l-a)+o&&(n=!n)}return n}var Sl=class{constructor(e){this.floor=[],this.wall=[],this.water=[],this.map=e,this.blocks=0}add(e,t){let n=[],i=[],r=[],o=new Ye,a=new Ye,c=new ut;e.traverse(l=>{if(!l.isMesh||l.material?.name==="11 \u6CB3\u5CB8\u8349\u53F6"||t==="avenue"&&!/灰褐树皮|护干布|阳极氧化铝/.test(l.name))return;let u=l.name+" "+(l.parent?.name||""),h=t==="planting";if(h&&!/落叶乔木|常绿乔木|幼树|树撑/.test(u))return;if(l.isInstancedMesh||h){if(!h&&!/席位/.test(u))return;l.geometry.computeBoundingBox();let d=l.isInstancedMesh?l.count:1;for(let g=0;g<d;g++){l.isInstancedMesh?(l.getMatrixAt(g,a),o.multiplyMatrices(l.matrixWorld,a)):o.copy(l.matrixWorld),c.copy(l.geometry.boundingBox).applyMatrix4(o);let b=c.getCenter(new D),m=c.getSize(new D);h&&(m.set(.26,Math.min(m.y,2.3),.26),b.y=c.min.y+m.y/2);let p=new mi(m.x,m.y,m.z).translate(...b.toArray());p.deleteAttribute("normal"),p.deleteAttribute("uv"),n.push(p)}return}let f=lv(l,l.matrixWorld);if(ov.test(u)||/水面|池水/.test(l.material.name)){r.push(f);return}rv.test(u)&&!/围栏|扶手|立杆|绿窗框|灯|下墙|夹层实栏板|石板边柱/.test(u)&&i.push(f.clone()),n.push(f)});for(let[l,u]of[[n,this.wall],[i,this.floor],[r,this.water]]){let h=uv(l);h&&u.push(h)}}surface(e,t,n,i=.32){vl.origin.set(e,n+i+.015,t),vl.direction.copy(av);let r=-1/0;for(let o of this.floor){let a=o.raycastFirst(vl,Ft,0,i+1.2);a&&Math.abs(a.face.normal.y)>.6&&(r=Math.max(r,a.point.y))}if(!Number.isFinite(r)||n-r>.59)return null;for(let o of this.water){let a=o.raycastFirst(vl,Ft,0,i+9);if(a&&a.point.y>=r-1.1)return null}return r}permitted(e,t){if(!Jh(e,t,this.map.boundary)&&!this.map.extra.some(n=>Jh(e,t,n)))return!1;for(let n of this.map.private)if(n.some(i=>Jh(e,t,i)))return!1;return!0}clear(e,t,n){if(this.furniture?.(e,t,n))return!1;sa.start.set(e,n+.32+Ml,t),sa.end.set(e,n+1.72-Ml,t),Em.makeEmpty().expandByPoint(sa.start).expandByPoint(sa.end).expandByScalar(Ml);for(let i of this.wall)if(i.shapecast({intersectsBounds:o=>o.intersectsBox(Em),intersectsTriangle:o=>o.a.y<n+.315&&o.b.y<n+.315&&o.c.y<n+.315?!1:o.closestPointToSegment(sa)<Ml-.001}))return!1;return!0}place(e){for(let n=0;n<=4;n+=.25)for(let i=0;i<(n?16:1);i++){let r=e.x+Math.cos(i*Math.PI/8)*n,o=e.z+Math.sin(i*Math.PI/8)*n,a=this.surface(r,o,e.y-cv,.48);if(a!==null&&this.permitted(r,o)&&this.clear(r,o,a))return new D(r,a,o)}return null}advance(e,t,n){let i=Math.ceil(Math.hypot(t,n)/.11);for(let r=0;r<i;r++){let o=t/i,a=n/i,c=!1;for(let[l,u]of[[o,a],[o,0],[0,a]]){if(Math.abs(l)+Math.abs(u)<1e-7)continue;let h=e.x+l,f=e.z+u;if(!this.permitted(h,f))continue;let d=this.surface(h,f,e.y);if(!(d===null||!this.clear(h,f,d))){e.set(h,d,f),c=!0;break}}if(!c){this.blocks++;break}}}};var Bt=s=>document.getElementById(s);function Cm(s,e){let{api:t,sound:n}=s.climate;function i(c,l){for(let u of l)Bt(c).add(new Option(u,u))}i("season",wh),i("light",Th.filter(c=>!["\u6674\u5929","\u9634\u5929"].includes(c)));let r=c=>{let l=Math.round(c*60)%1440;return String(Math.floor(l/60)).padStart(2,"0")+"\u2009:\u2009"+String(l%60).padStart(2,"0")},o={\u6821\u540D\u5899\u4FA7\u5149:["\u590F\u5B63",15.7,"\u6674\u5929",.16,"\u6821\u540D\u5899"],\u5143\u57F9\u697C\u524D\u8349\u576A:["\u79CB\u5B63",13.4,"\u9634\u5929",.17,"\u5143\u57F9\u8349\u576A"],\u6E05\u6668\u6821\u56ED:["\u6625\u5B63",6.3,"\u6674\u5929",.18,"\u6821\u95E8"],\u96E8\u4E2D\u7684\u4E2D\u534E\u6821\u56ED:["\u590F\u5B63",14.2,"\u4E2D\u96E8",.29,"\u9910\u5385\u96E8\u7A97"],\u65E5\u843D\u6F2B\u6E38:["\u79CB\u5B63",17.45,"\u6674\u5929",.23,"\u6CB3\u5CB8"],\u84DD\u8C03\u65F6\u523B:["\u79CB\u5B63",18.4,"\u6674\u5929",.14,"\u6841\u67B6"],\u51AC\u65E5\u6821\u56ED:["\u51AC\u5B63",9.45,"\u98D8\u96EA",.27,"\u6559\u5B66\u8857"]};i("experience",Object.keys(o));function a(c){Bt("season").value=c.season,Bt("hour").value=c.hour,Bt("timeRead").textContent=r(c.hour),Bt("wind").value=c.wind,Bt("light").value=c.weather==="\u6674\u5929"?"\u65E5\u5149":c.weather,Bt("ambientOn").checked=c.audio,Bt("ambience").value=c.ambience,Bt("bgm").value=c.bgm}t.subscribe(a),a(t.getState()),Bt("season").onchange=c=>t.update({season:c.target.value}),Bt("light").onchange=c=>t.update({weather:c.target.value==="\u65E5\u5149"?"\u6674\u5929":c.target.value});for(let c of["hour","wind","ambience","bgm"])Bt(c).oninput=l=>{(c==="ambience"||c==="bgm")&&n.unlock(),t.update({[c]:+l.target.value,...c==="ambience"?{audio:!0}:{}})};Bt("ambientOn").onchange=c=>{n.unlock(),t.update({audio:c.target.checked})};for(let c of document.querySelectorAll("[data-hour]"))c.onclick=()=>t.update({hour:+c.dataset.hour});Bt("resetClimate").onclick=()=>{t.reset(),s.quality("mid"),Bt("quality").value="auto",Bt("quality").dispatchEvent(new Event("change")),Bt("experience").selectedIndex=0},Bt("experience").onchange=()=>{let c=o[Bt("experience").value];if(!c)return;let[l,u,h,f,d]=c;n.unlock(),t.update({season:l,hour:u,weather:h,wind:f}),e(d),Bt("experience").selectedIndex=0},Bt("filmEnvironment").onclick=()=>{Bt("prefs").hidden=!Bt("prefs").hidden}}var wl=class{constructor(e){this.data=e,this.graph=new Map;let t=n=>n.map(i=>i.toFixed(2)).join(",");this.key=t;for(let n of e.walks)for(let i=1;i<n.points.length;i++){let r=n.points[i-1],o=n.points[i],a=Math.hypot(...r.map((c,l)=>c-o[l]));for(let[c,l]of[[r,o],[o,r]]){let u=t(c);this.graph.has(u)||this.graph.set(u,{p:c,edges:new Map}),this.graph.get(u).edges.set(t(l),a)}}}path(e,t){let n=this.data.stops[e],i=this.data.stops[t];if(!n||!i||e===t)return null;let r=this.key(n),o=this.key(i),a=new Set([r]),c=new Map([[r,0]]),l=new Map;for(;a.size;){let u=[...a].reduce((h,f)=>c.get(h)<c.get(f)?h:f);if(a.delete(u),u===o){let h=[];for(let f=u;f;f=l.get(f))h.unshift(this.graph.get(f).p);return this.track(h)}for(let[h,f]of this.graph.get(u).edges){let d=c.get(u)+f;d<(c.get(h)??1/0)&&(c.set(h,d),l.set(h,u),a.add(h))}}return null}track(e){let t=e.map(o=>new D(...o)),n=[0];for(let o=1;o<t.length;o++)n.push(n[o-1]+t[o].distanceTo(t[o-1]));let i=n.at(-1);function r(o){let a=vt.clamp(o,0,i),c=1;for(;c<n.length-1&&n[c]<a;)c++;return t[c-1].clone().lerp(t[c],(a-n[c-1])/(n[c]-n[c-1]||1))}return{pts:t,size:i,sample:r}}};var hv="http://www.w3.org/2000/svg",wi=(s,e,t)=>{let n=document.createElementNS(hv,s);for(let[i,r]of Object.entries(e))n.setAttribute(i,r);return t.append(n),n};function Rm(s,e,t,n){let i=(u,h,f)=>wi(u,{points:h.map(d=>d.join(",")).join(" "),...f},s);i("polygon",e.water,{fill:"#b2c6bd"}),i("polygon",e.boundary,{fill:"#d9e2cb",stroke:"#aeb9a6","stroke-width":1});for(let u of e.roads)i("polyline",u,{fill:"none",stroke:"#faf7ed","stroke-width":4});for(let u of e.buildings){let h=t.find(g=>g.id===u.id),f=wi("g",{"data-id":u.id,tabindex:0,role:"button","aria-label":h.name},s);for(let g of u.outlines)wi("polygon",{points:g.join(" "),fill:"#98a393",stroke:"#72826d","stroke-width":1},f);let d=wi("text",{x:h.x,y:-h.y+4,"text-anchor":"middle"},f);d.textContent=h.id==="ZHC-P15"?"\u516C\u5BD3":h.name,f.onclick=()=>n(u.id),f.onkeydown=g=>{g.key==="Enter"&&n(u.id)}}let r=t.find(u=>u.id==="RIVER"),o=wi("g",{tabindex:0,role:"button","aria-label":r.name+"\u8D5B\u8247\u7801\u5934",cursor:"pointer"},s);wi("circle",{cx:r.x,cy:-r.y,r:6,fill:"#316d72",stroke:"#fff"},o),wi("text",{x:r.x-8,y:-r.y,"text-anchor":"end"},o).textContent=r.name,o.onclick=()=>n("RIVER"),o.onkeydown=u=>{["Enter"," "].includes(u.key)&&(u.preventDefault(),o.onclick())};let a=i("polyline",[],{fill:"none",stroke:"#ad5734","stroke-width":4,"stroke-linecap":"round","stroke-linejoin":"round","pointer-events":"none"}),c=wi("g",{"pointer-events":"none"},s);wi("path",{d:"M0 -14 L8 7 L0 4 L-8 7 Z",fill:"#193c2f",stroke:"#fffaf1","stroke-width":2},c);let l=wi("text",{x:205,y:-111,"text-anchor":"middle"},s);return l.textContent="\u2191 N",{mark:u=>{for(let h of s.querySelectorAll("[data-id]"))for(let f of h.querySelectorAll("polygon"))f.setAttribute("fill",h.dataset.id===u?"#52765d":"#98a393"),f.setAttribute("stroke-width",h.dataset.id===u?"3":"1")},route:u=>a.setAttribute("points",u?u.pts.map(h=>h.x+","+h.z).join(" "):""),update:(u,h)=>{let f=Math.min(-250,u.x-14),d=Math.min(-146,u.z-14),g=Math.max(230,u.x+14)-f,b=Math.max(219,u.z+14)-d;s.setAttribute("viewBox",[f,d,g,b].join(" ")),c.setAttribute("transform","translate("+u.x+" "+u.z+") rotate("+Math.atan2(h.x,-h.z)*180/Math.PI+")")}}}var ee=s=>document.getElementById(s),hi=s=>new D(...s),eo=vt.clamp,jt=s=>{ee("feedback").textContent=s},Et=(s,e,t)=>{let n=document.createElement("button");return n.textContent=e,n.onclick=t,s.append(n),n},Yt=(s,e,t,n)=>{let i=document.createElement(s);return i.textContent=e,n&&(i.className=n),t.append(i),i};async function fv(){let s=new Set(["site","teaching","west","plaza","field","planting","entrance","\u8FD1\u666F\u5B89\u88C5\u4EF6","\u7EC6\u90E812","avenue","forecourt","turf","\u5BA4\u5185\u7ED3\u6784","\u5BB6\u5177\u8F6E\u5ED3","juewen-shell","river-ends","ZHI-01"].map(U=>U+".glb")),e=new Set;ee("loadBar").max=s.size,Ho.onProgress=U=>{let w=decodeURIComponent(U.split("/").pop());s.has(w)&&(e.add(w),ee("loadBar").value=e.size,ee("loadLabel").textContent="\u57FA\u7840\u6A21\u578B\u3000"+e.size+" / "+s.size)};let[t,n,i,r,o,a]=await Promise.all(["\u6821\u56ED\u8DEF\u7F51.json","buildings.json","\u8FD0\u955C.json","\u516C\u5171\u7A7A\u95F4\u673A\u4F4D.json","interior.json","\u5267\u573A\u516C\u5171\u52A8\u7EBF.json"].map(zr)),[c,l,u,h]=await Promise.all(["\u7A97\u540E\u673A\u4F4D.json","story.json","invitation.json","visit-registration.json"].map(zr)),[f,d,g,b]=await Promise.all(["guide-profile.json","voice.json","knowledge.json","building-voice.json"].map(zr)),m=U=>U.replaceAll("{name}",f.name).replaceAll("{code}",f.code);for(let U of l.chapters)U.lines=U.lines.map(m);u.signature=m(u.signature);for(let U of n)U.routeStop&&(t.stops[U.name]=U.routeStop);let p=new Sl(t),v=new wl(t),_=await Tp(()=>{},(U,w)=>p.add(U,w),new Set(n.map(U=>U.id)));p.furniture=_.rooms7.blocked;let{renderer:x,camera:y,scene:A,rig:S,districts:P}=_,T=x.domElement,M=op(_),R=rp(_),L=U=>{M(U),R(U)},I=new el(y,T);I.enableDamping=!0,I.dampingFactor=.12,I.minDistance=.65,I.maxDistance=720,I.maxPolarAngle=Math.PI*.79,I.panSpeed=.8,I.zoomSpeed=.8;let N=Rm(ee("map"),t,n,U=>de(U)),E={mode:"orbit",selected:null,feet:null,flight:null,track:null,d:0,paused:!1,revision:0,section:"\u5B8C\u6574\u5916\u89C2",heading:0,pitch:0,room:null,chapter:0,filmTime:0},k=null,H=null,B=new Set,Q={...r,...o},se=[[205,184,254],[-14,4,14]],J=S.facades["ZHC-003"],me=new D,ze=new zi,Ve=!1,ie=[];P.get("plaza").traverse(U=>{U.isMesh&&U.userData.building!=="ZHC-008"&&ie.push(U)});let j=0,K=null,le=null,Ce=null,ue=null,He=0,Ae=0,z=["arrival","ZHC-001","ZHC-002","ZHC-003","ZHC-009","ZHC-008","residences"],Ee=z.map(U=>ce(U)?.name||{arrival:"\u6821\u95E8",residences:"\u5BBF\u820D\u533A"}[U]),Be=["\u6821\u56ED\u4F4E\u7A7A","\u6559\u5B66\u8857","\u5143\u57F9\u697C\u957F\u7FFC","\u8D77\u5B5F\u697C\u7EFF\u8272\u6841\u67B6","\u6731\u96C0\u6CB3\u4E0E\u6865","\u5267\u573A\u524D\u573A","\u89C2\u4F17\u5385","\u6CB3\u5CB8\u56DE\u671B"],Re=[["ZHC-003","\u7EFF\u8272\u6841\u67B6\u7AEF\u811A","\u4E09\u89D2\u5F62\u8179\u6746\u628A\u4E0A\u3001\u4E0B\u5F26\u8FDE\u63A5\u6210\u8DE8\u8D8A\u6311\u7A7A\u7684\u7EFF\u8272\u6784\u67B6\u3002\u5728\u7AEF\u811A\u673A\u4F4D\uFF0C\u53EF\u4EE5\u5BF9\u8BFB\u94A2\u6746\u4E0E\u73BB\u7483\u5206\u683C\u7684\u5C3A\u5EA6\u3002","\u7EFF\u8272\u6841\u67B6\u7AEF\u811A"],["ZHC-001","\u7FFC\u95F4\u5165\u53E3","\u4ECE\u8349\u576A\u65B9\u5411\u770B\uFF0C\u5B9E\u5899\u3001\u67F1\u5217\u548C\u540E\u9000\u7684\u5165\u53E3\u5F62\u6210\u4E86\u4E09\u5C42\u6DF1\u5EA6\u3002\u6CBF\u95E8\u524D\u94FA\u5730\u6A2A\u79FB\uFF0C\u80FD\u8BFB\u51FA\u4E24\u7FFC\u7684\u5173\u7CFB\u3002","\u5143\u57F9\u697C\u7FFC\u95F4\u5165\u53E3"],["ZHC-002","\u8FDE\u6865\u4E0B\u7684\u6D3B\u52A8\u5385","\u5916\u68AF\u4E0E\u8FDE\u6865\u628A\u89C6\u7EBF\u5F15\u5411\u4E0A\u5C42\u3002\u8FDB\u5165\u9996\u5C42\uFF0C\u4ECE\u65B9\u51F3\u65C1\u53EF\u4EE5\u770B\u89C1\u5BF9\u4FA7\u5EAD\u9662\u3002","\u601D\u5371\u697C\u6D3B\u52A8\u5385"],["ZHC-004","\u8DD1\u9053\u65C1\u7684\u957F\u6A90","\u503E\u659C\u7684\u652F\u67F1\u4E0E\u6C34\u5E73\u6A90\u7EBF\u5728\u5F2F\u9053\u65C1\u76F8\u9047\u3002\u4FDD\u6301\u8FD9\u5904\u659C\u5411\u89C6\u89D2\uFF0C\u53EF\u4EE5\u770B\u6E05\u91CD\u590D\u652F\u70B9\u548C\u8DE8\u8DDD\u3002",null],["ZHC-008","\u4ECE\u5EA7\u533A\u770B\u53F0\u53E3","\u5256\u9762\u56FE\u4E2D\u7684\u9636\u68AF\u6392\u53F0\u5EFA\u7ACB\u4E86\u4E0D\u540C\u9AD8\u5EA6\u7684\u89C2\u770B\u4F4D\u7F6E\u3002\u4ECE\u540E\u6392\u5411\u53F0\u53E3\u770B\uFF0C\u5F27\u5F62\u9876\u9762\u6536\u675F\u4E86\u89C6\u7EBF\u3002","\u89C2\u4F17\u5385"]];function ce(U){return n.find(w=>w.id===U)}function Ke(U,w,O=43){y.position.copy(U),I.target.copy(w),y.lookAt(w),Math.abs(y.fov-O)>.001&&(y.fov=O,y.updateProjectionMatrix())}function be(){let U=Ce;x.render(A,y);let w=document.createElement("canvas");w.width=T.width,w.height=T.height;let O=w.getContext("2d");O.drawImage(T,0,0),U&&(O.globalAlpha=Number(getComputedStyle(U).opacity),O.drawImage(U,0,0,w.width,w.height),U.remove()),Object.assign(w.style,{position:"fixed",inset:"0",width:"100%",height:"100%",pointerEvents:"none",transition:"opacity .38s ease"}),document.querySelector("main").append(w),Ce=w,w.getBoundingClientRect(),w.style.opacity=0,setTimeout(()=>{w.remove(),Ce===w&&(Ce=null)},450)}function Ue(U,{interior:w=!1,done:O=null,instant:W=!1}={}){let[X,G]=U.map(hi);if(W||w||document.body.dataset.journey==="story"){W||be(),Ke(X,G),E.flight=null,O?.();return}let re=y.position.clone(),_e=re.distanceTo(X),Pe=y.getWorldDirection(new D),ve=re.clone().addScaledVector(Pe,eo(I.target.distanceTo(re),3,180)),qe=_e>38?Math.min(84,_e*.45):0,Ie=new xn(re.clone(),.28),Ge=Math.max(2,Math.ceil((_e+2*qe)/.28));for(let tt=0;tt<=Ge;tt++){let ft=tt/Ge;if(Ie.center.lerpVectors(re,X,ft),Ie.center.y+=4*ft*(1-ft)*qe,p.wall.some(Dt=>Dt.intersectsSphere(Ie))||p.furniture?.(Ie.center.x,Ie.center.z,Ie.center.y-1.64)){be(),Ke(X,G),E.flight=null,O?.();return}}E.flight={old:re,fromAt:ve,p:X,q:G,elapsed:0,duration:eo(.55+_e*.004,.65,2.1),lift:qe,done:O}}function nt(U,w){delete ee("card").dataset.catalogue,ee("card").hidden=!1,document.body.classList.add("panel"),ee("kicker").textContent=U,ee("name").textContent=w,ee("copy").replaceChildren(),ee("actions").replaceChildren(),ee("intro").hidden=!0}function Je(){ee("card").hidden=!0,document.body.classList.remove("panel")}function F(U){ee("directory").hidden=!U,ee("catalog").setAttribute("aria-expanded",String(U)),document.body.classList.toggle("directory-open",U)}function C(){for(let U of document.querySelectorAll("[data-mode]"))U.setAttribute("aria-pressed",String(U.dataset.mode===E.mode));document.body.classList.toggle("cinema",E.mode==="film"),ee("pad").hidden=E.mode!=="walk"||!matchMedia("(pointer:coarse)").matches}function q(U){(E.sensor||H?.voice.currentId?.startsWith("place-"))&&H?.voice.stop(),E.sensor=!1,E.eye=1.64,delete document.body.dataset.sensor,ee("aiWalk").setAttribute("aria-pressed","false"),ee("identified").hidden=!0,k?.leave(),++E.revision,B.clear(),K=null,E.flight=null,E.feet=null,E.paused=!1,E.track=null,E.d=0,E.room=null,E.freshTarget=null,I.enableDamping=!1,I.enabled&&I.update(),I.enableDamping=!0,I.enabled=U==="orbit"||U==="art"||U==="section"||U==="route",U!=="section"&&ne(),E.mode=U,C(),ee("transport").hidden=!0,N.route(null),V(null),F(!1),ee("prefs").hidden=!0,ee("instructions").hidden=!0,ee("intro").hidden=!0}function ne(){for(let{material:U}of _.sections)U.clippingPlanes[0]=_.restPlane;ue&&(x.shadowMap.needsUpdate=!0),ue=null,E.section="\u5B8C\u6574\u5916\u89C2"}function oe(){ee("atlas").classList.remove("expanded"),N.mark(null),q("orbit"),Je(),E.selected=null,Ue(se),jt("\u6821\u56ED\u5168\u666F \xB7 \u62D6\u52A8\u73AF\u7ED5 / \u6EDA\u8F6E\u7F29\u653E")}function te(U){return S.facades[U.id]||[[U.x+47,27,-U.y+40],[U.x,5,-U.y]]}function De(U){nt(U.use,U.name),Yt("h3",U.feature,ee("copy")),Yt("p",U.description,ee("copy")),Yt("p","\u53C2\u89C2\u8303\u56F4\u3000"+U.access,ee("copy")),U.credit&&Yt("p",U.credit,ee("copy"));let w=Yt("p","\u4F9D\u636E\u3000"+U.evidence,ee("copy"),"source");if(U.source){let O=Yt("a"," \xB7 \u8BBE\u8BA1\u65B9\u9879\u76EE\u9875",w);O.href=U.source,O.target="_blank",O.rel="noopener"}U.narration&&Et(ee("actions"),"\u542C\u5C0F\u77E5\u4ECB\u7ECD",()=>{H.voice.start(U.narration),jt(U.narration.lines.join(" "))}),Et(ee("actions"),"\u5730\u9762\u53C2\u89C2",()=>fe()),Et(ee("actions"),"\u5B9A\u4F4D\u5EFA\u7B51",()=>de(U.id));for(let O of U.rooms)Et(ee("actions"),O,()=>Me(O));["ZHC-001","ZHC-002","ZHC-003","ZHC-005","ZHC-004"].includes(U.id)&&Et(ee("actions"),"\u7A97\u540E\u7A7A\u95F4\u89C2\u5BDF",async()=>{q("art");let O=E.revision;U.id!=="ZHC-004"&&await _.rooms7.ensure(U.id),O===E.revision&&(nt(U.name,"\u7A97\u540E\u7A7A\u95F4"),Yt("p",U.id==="ZHC-003"?"\u6D45\u8272\u684C\u9762\u3001\u7EFF\u8272\u684C\u811A\u548C\u9EC4\u6905\u4F9D\u636E\u6821\u65B9\u9910\u5385\u7167\u7247\u3002\u684C\u5217\u4F4D\u7F6E\u4E0E\u53D6\u666F\u70B9\u4E3A\u5C55\u793A\u63A8\u65AD\u3002":"\u6B64\u673A\u4F4D\u7528\u4E8E\u89C2\u5BDF\u5185\u90E8\u8FDB\u6DF1\u3002\u623F\u95F4\u5206\u9694\u4E0E\u5BB6\u5177\u4F4D\u7F6E\u6309\u529F\u80FD\u63A8\u65AD\u3002",ee("copy")),Et(ee("actions"),"\u8FD4\u56DE\u7ACB\u9762",()=>de(U.id)),Ue(c[U.id],{interior:!0}),jt(U.name+" \xB7 \u7A97\u540E\u7A7A\u95F4\u89C2\u5BDF"))}),U.id==="ZHC-004"&&Et(ee("actions"),"\u4E09\u5C42\u5EFA\u7B51\u5256\u9762",()=>k.open("\u7EB5\u5256\u9762")),U.id==="ZHC-008"&&(Et(ee("actions"),"\u4EA4\u4E92\u5256\u9762",()=>$("\u7EB5\u5411\u5256\u9762")),Et(ee("actions"),"\u4ECE\u5E7F\u573A\u6B65\u5165\u89C2\u4F17\u5385",pe))}function de(U){if(ce(U)&&U!=="ZHC-P15"&&tn.mark(U),ee("atlas").classList.remove("expanded"),N.mark(U),U==="RIVER")return k.open("\u8D5B\u8247\u7801\u5934");let w=ce(U);w&&(q("orbit"),E.selected=w,De(w),Ue(te(w)),jt(w.name))}function we(U=""){let w=ee("list");w.replaceChildren();for(let O of n.filter(W=>[W.name,W.id,...W.aliases].some(X=>X.toLowerCase().includes(U.trim().toLowerCase())))){let W=Et(w,O.name,()=>de(O.id));Yt("small",O.id==="ZHC-P15"?"\u5F85\u6838":O.use,W)}w.children.length||Yt("p","\u6CA1\u6709\u5339\u914D\u7684\u697C\u5B87",w)}we(),ee("search").oninput=U=>we(U.target.value),ee("search").onkeydown=U=>{U.key==="Enter"&&ee("list").querySelector("button")?.click()},ee("catalog").onclick=()=>{let U=ee("directory").hidden;F(U),U&&ee("search").focus()};function Ne(){let U=E.selected;if(U&&t.stops[U.name])return[t.stops[U.name],[U.x,2.1,-U.y]];if(U){let w=te(U);return[[w[0][0],1.79,w[0][2]],w[1]]}return[t.stops.\u6821\u95E8,t.stops.\u5C71\u5CF0\u5267\u573A]}async function fe(U=null,w="\u6821\u56ED\u6B65\u884C",O=!1){let W=U||(E.room?Q[E.room]:Ne());q("walk"),Je();let X=E.revision;if(Math.hypot(W[0][0]-4,W[0][2]-150)<79&&await _.loadTheatre(),X!==E.revision)return;let G=p.place(hi(W[0]));if(!G){q("orbit"),jt("\u6B64\u673A\u4F4D\u6CA1\u6709\u53EF\u7AD9\u7ACB\u7684\u652F\u627F\u9762"),E.selected&&De(E.selected);return}E.feet=G,E.sensor=O,E.eye=O?f.height:1.64,document.body.dataset.sensor=String(O),ee("aiWalk").setAttribute("aria-pressed",String(O)),ee("height").textContent="\u4EBA\u773C\u9AD8\u5EA6";let re=G.clone();re.y+=E.eye;let _e=hi(W[1]).sub(hi(W[0])).normalize();E.heading=Math.atan2(_e.x,-_e.z),E.pitch=Math.asin(eo(_e.y,-.9,.9)),be(),Ke(re,re.clone().add(_e),54),jt(w+" \xB7 WASD \u79FB\u52A8 / \u62D6\u52A8\u8F6C\u5934 / Esc \u9000\u51FA")}async function Me(U){if(k.levels.includes(U)||["\u8D5B\u8247\u7801\u5934","\u6C34\u4E0A\u5DE1\u6E38"].includes(U))return k.open(U);q("orbit");let w=E.revision;if(o[U]&&await _.loadTheatre(),w!==E.revision)return;E.room=U;let O=n.find(W=>W.rooms.includes(U));E.selected=O,nt(O.name,U),Yt("p",O.access,ee("copy")),Yt("p",O.evidence,ee("copy"),"source"),Et(ee("actions"),"\u5728\u6B64\u6B65\u884C",()=>fe(Q[U],U)),Et(ee("actions"),"\u8FD4\u56DE\u5916\u89C2",()=>de(O.id)),O.id==="ZHC-008"&&Et(ee("actions"),"\u67E5\u770B\u5256\u9762",()=>$("\u7EB5\u5411\u5256\u9762")),Ue(Q[U],{interior:!0}),jt(O.name+" \xB7 "+U)}async function Xe(U){q("art");let w=Re[(U+Re.length)%Re.length],O=ce(w[0]);E.artIndex=Re.indexOf(w),E.selected=O;let W=E.revision;o[w[3]]&&await _.loadTheatre(),W===E.revision&&(nt("\u5EFA\u7B51\u827A\u672F\u3000/\u3000"+O.name,w[1]),Yt("p",w[2],ee("copy")),Yt("p","\u7A7A\u95F4\u89C2\u5BDF\u4E0E\u89E3\u8BFB \xB7 "+O.evidence,ee("copy"),"source"),Et(ee("actions"),"\u4E0B\u4E00\u7AE0\u8282",()=>Xe(E.artIndex+1)),Et(ee("actions"),"\u4E0A\u4E00\u7AE0\u8282",()=>Xe(E.artIndex-1)),Et(ee("actions"),"\u697C\u5B87\u6863\u6848",()=>de(O.id)),Ue(Q[w[3]]||te(O),{interior:["\u89C2\u4F17\u5385","\u601D\u5371\u697C\u6D3B\u52A8\u5385"].includes(w[3])}),jt("\u5EFA\u7B51\u827A\u672F \xB7 "+(E.artIndex+1)+" / "+Re.length))}let Y={\u5B8C\u6574\u5916\u89C2:[[66,17,214],[4,6,153]],\u79FB\u9664\u5C4B\u9876:[[45,77,209],[2,4,155]],\u9996\u5C42\u5E73\u5207:[[44,68,208],[2,3,156]],\u5939\u5C42\u5E73\u5207:[[44,68,208],[2,3,156]],\u7EB5\u5411\u5256\u9762:[[66,34,109],[0,4,155]]};async function $(U){let w=E.mode==="section",O=w?E.section:null;w||q("section");let W=++E.revision;if(await _.loadTheatre(),W!==E.revision)return;E.selected=ce("ZHC-008"),E.section=U;let X=U==="\u7EB5\u5411\u5256\u9762",G=X?new D(-.669,0,.743):new D(0,-1,0),re=X?-G.dot(new D(2,0,155)):U==="\u9996\u5C42\u5E73\u5207"?3.4:U==="\u5939\u5C42\u5E73\u5207"?6.2:U==="\u79FB\u9664\u5C4B\u9876"?-2:70,_e=ue&&!X&&ue.normal.dot(G)>.99?ue.plane.constant:X?re+75:70;O&&O!==U&&be(),ne(),E.section=U;let Pe=new Rt(G,_e);if(U!=="\u5B8C\u6574\u5916\u89C2"){for(let ve of _.sections)(U!=="\u79FB\u9664\u5C4B\u9876"||ve.part==="roof")&&(ve.material.clippingPlanes[0]=Pe);ue={plane:Pe,normal:G,start:_e,end:re,elapsed:0}}x.shadowMap.needsUpdate=!0,nt("\u5C71\u5CF0\u5267\u573A\u3000/\u3000\u7A7A\u95F4\u5256\u8BFB",U),Yt("p","\u4ECE\u5C4B\u76D6\u3001\u5939\u5C42\u5230\u5EA7\u533A\uFF0C\u6CBF\u771F\u5B9E\u6A21\u578B\u9010\u5C42\u89C2\u5BDF\u3002\u56FE\u7EB8\u590D\u539F\u8303\u56F4\u5305\u62EC\u524D\u5385\u3001\u89C2\u4F17\u5385\u4E0E\u821E\u53F0\u3002",ee("copy"));for(let ve of Object.keys(Y))Et(ee("actions"),ve,()=>$(ve)).classList.toggle("active",ve===U);for(let ve of Object.keys(o))Et(ee("actions"),ve,()=>Me(ve));Ue(Y[U]),jt("\u5C71\u5CF0\u5267\u573A \xB7 "+U)}let ye;function V(U){if(ye&&(A.remove(ye),ye.geometry.dispose(),ye.material.dispose(),ye=null),!U)return;let w=[],O=[];for(let X=0;X<U.pts.length;X++){let G=U.pts[X],re=U.pts[Math.max(0,X-1)],_e=U.pts[Math.min(U.pts.length-1,X+1)],Pe=new D(_e.z-re.z,0,re.x-_e.x).normalize().multiplyScalar(.31);if(w.push(G.x+Pe.x,G.y-1.5,G.z+Pe.z,G.x-Pe.x,G.y-1.5,G.z-Pe.z),X){let ve=X*2;O.push(ve-2,ve-1,ve,ve,ve-1,ve+1)}}let W=new Vt;W.setAttribute("position",new Sn(w,3)),W.setIndex(O),ye=new Pt(W,new un({color:11426109,side:Ft})),A.add(ye)}function he(U,w=!0){ee("transport").hidden=!1,ee("chapter").textContent=U,ee("pause").textContent=E.paused?"\u7EE7\u7EED":"\u6682\u505C",ee("pause").hidden=!1,ee("next").hidden=!w}function ge(){q("route"),nt("\u6821\u56ED\u6B65\u884C","\u8DEF\u7EBF\u5BFC\u822A");function U(re,_e,Pe){let ve=Yt("label",re,ee("copy")),qe=document.createElement("select");qe.id=_e,ve.append(qe);for(let Ie of Object.keys(t.stops))qe.append(new Option(Ie,Ie));return qe.value=Pe,qe.onchange=X,qe}let w=U("\u51FA\u53D1\u5730\u70B9","from","\u6821\u95E8"),O=U("\u76EE\u7684\u5730","to","\u5143\u57F9\u697C"),W=Yt("p","",ee("copy"));function X(){let re=v.path(w.value,O.value);if(E.preview=re,N.route(re),V(re),W.textContent=re?"\u53C2\u8003\u8DDD\u79BB "+Math.round(re.size)+" \u7C73 \xB7 \u4F9D\u636E\u6A21\u578B\u9053\u8DEF\u4E0E\u516C\u5171\u94FA\u5730\u3002":"\u8BF7\u9009\u62E9\u4E24\u4E2A\u53EF\u8FDE\u901A\u7684\u4E0D\u540C\u5730\u70B9\u3002",G.disabled=!re,re){let _e=new ut().setFromPoints(re.pts),Pe=_e.getCenter(new D),ve=Math.max(34,_e.getSize(new D).length()*.89);Ue([Pe.clone().add(new D(ve*.55,ve,ve*.8)).toArray(),Pe.toArray()])}}let G=Et(ee("actions"),"\u8DDF\u968F\u8DEF\u7EBF",()=>xe(E.preview,w.value+" \u2192 "+O.value));Et(ee("actions"),"\u5E73\u9762\u8DEF\u7EBF\u56FE",()=>{ee("atlas").hidden=!1,ee("map").style.display="block",ee("atlas").classList.toggle("expanded")}),Et(ee("actions"),"\u7ED3\u675F",oe),X(),jt("\u9009\u62E9\u51FA\u53D1\u5730\u70B9\u548C\u76EE\u7684\u5730")}function xe(U,w){U&&(ee("atlas").classList.remove("expanded"),E.flight=null,E.track=U,E.d=0,E.paused=!1,I.enabled=!1,N.route(U),V(null),Je(),be(),ae(),he(w,!1),jt("\u6CBF\u6821\u56ED\u516C\u5171\u9053\u8DEF\u524D\u8FDB"))}async function pe(){q("route");let U=E.revision;await _.loadTheatre(),U===E.revision&&xe(v.track(a),"\u524D\u573A \u2192 \u524D\u5385\u697C\u68AF \u2192 \u89C2\u4F17\u5385")}function ae(){let U=E.track,w=U.sample(E.d),O=U.sample(E.d-1.35),W=U.sample(E.d+2.7),X=W.sub(O).normalize();Ke(w,w.clone().addScaledVector(X,5),52)}function Fe(U){q("fresh"),E.chapter=U;let w=Ee[U],O=ce(z[U])||(z[U]==="residences"?ce("ZHC-007"):null);if(E.selected=O,nt("\u65B0\u751F\u5BFC\u89C8\u3000"+(U+1)+" / "+Ee.length,w),Yt("p",O?O.description:"\u4ECE\u4E3B\u8981\u5165\u53E3\u51FA\u53D1\uFF0C\u6CBF\u516C\u5171\u9053\u8DEF\u8BA4\u8BC6\u6559\u5B66\u3001\u751F\u6D3B\u4E0E\u4F53\u80B2\u7A7A\u95F4\u3002",ee("copy")),U===0){let W=Yt("p","\u5B66\u6821\u5C06\u5F00\u653E\u8857\u9053\u4E0E\u9662\u843D\u4F5C\u4E3A\u4E24\u4E2A\u5C42\u6B21\u7684\u6821\u56ED\u516C\u5171\u7A7A\u95F4\u3002",ee("copy"),"source"),X=Yt("a"," \u6821\u56ED\u751F\u6D3B",W);X.href="https://www.shzhc.edu.cn/life",X.target="_blank",X.rel="noopener"}Et(ee("actions"),U===Ee.length-1?"\u7ED3\u675F\u5BFC\u89C8":"\u524D\u5F80"+Ee[U+1],()=>{if(U===Ee.length-1){oe();return}let W=v.path(w,Ee[U+1]);if(!W){jt("\u4E24\u7AD9\u4E4B\u95F4\u6682\u672A\u8FDE\u901A");return}E.freshTarget=U+1,xe(W,w+" \u2192 "+Ee[U+1]),ee("next").hidden=!1,ee("next").textContent="\u5230\u7AD9\u67E5\u770B"}),Et(ee("actions"),"\u5728\u6B64\u6B65\u884C",()=>fe([t.stops[w],O?[O.x,2.1,-O.y]:t.stops.\u5C71\u5CF0\u5267\u573A],w)),Et(ee("actions"),"\u7ED3\u675F\u5BFC\u89C8",oe),Ue(O?te(O):Q.\u6821\u95E8),jt("\u5DF2\u5230\u53C2\u89C2\u70B9 \xB7 "+w)}async function Z(U=0){E.mode!=="film"&&q("film"),E.filmTime=-1;let w=++E.revision;await _.loadTheatre(),w===E.revision&&(Je(),E.chapter=U,E.filmTime=0,E.paused=!1,be(),Te(),ee("next").textContent="\u4E0B\u4E00\u7AE0",he(Be[U]))}function Te(){let U=E.chapter*108,w=eo(E.filmTime*24,0,107),O=Math.floor(w),W=Math.min(O+1,107),X=i[U+O],G=i[U+W];Ke(hi(X[0]).lerp(hi(G[0]),w-O),hi(X[1]).lerp(hi(G[1]),w-O),X[2])}function Se(){let U=y.position.clone(),w=U.clone().addScaledVector(y.getWorldDirection(me),10);q("orbit"),Je(),Ke(U,w),jt("\u81EA\u7531\u63A2\u7D22"),E.selected&&De(E.selected)}ee("pause").onclick=()=>{E.paused=!E.paused,ee("pause").textContent=E.paused?"\u7EE7\u7EED":"\u6682\u505C"},ee("next").onclick=()=>{E.mode==="film"?E.chapter===7?oe():Z(E.chapter+1):E.freshTarget!=null&&Fe(E.freshTarget)},ee("exitMode").onclick=Se;let ot={orbit:oe,walk:()=>fe(),art:()=>Xe(0),route:ge,fresh:()=>Fe(0),film:()=>Z(0)};for(let U of document.querySelectorAll("[data-mode]"))U.onclick=ot[U.dataset.mode];ee("closeCard").onclick=()=>{if(E.mode==="feature"){oe();return}["fresh","section","art","route"].includes(E.mode)&&Se(),Je()},ee("featured").onclick=()=>Xe(0),ee("mapHome").onclick=oe,ee("mapExpand").onclick=()=>{ee("map").style.display="block",ee("atlas").classList.toggle("expanded")},ee("mapFold").onclick=()=>{let U=ee("map").style.display==="none";ee("map").style.display=U?"block":"none",ee("mapFold").textContent=U?"\u2212":"+"},ee("mapToggle").onclick=()=>{ee("atlas").hidden=!ee("atlas").hidden},ee("quality").onchange=U=>{lt=U.target.value==="auto",lt||_.quality(U.target.value),Xi()},ee("light").onchange=U=>_.environment(U.target.value),ee("settings").onclick=()=>{ee("prefs").hidden=!ee("prefs").hidden,ee("instructions").hidden=!0},ee("help").onclick=()=>{ee("instructions").hidden=!ee("instructions").hidden,ee("prefs").hidden=!0};function Oe(){let U=document.body.classList.toggle("clean");ee("restore").hidden=!U}ee("clean").onclick=ee("restore").onclick=Oe,ee("full").onclick=async()=>{if(document.fullscreenElement){await document.exitFullscreen();return}if(document.body.classList.contains("clean")){Oe();return}try{await document.documentElement.requestFullscreen()}catch{Oe(),jt("\u5F53\u524D\u7A97\u53E3\u51C0\u89C8")}},document.addEventListener("fullscreenchange",()=>{ee("full").textContent=document.fullscreenElement?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F"}),T.addEventListener("pointerdown",()=>{document.body.dataset.journey==="story"&&!H.model.observing&&H.observe()},{capture:!0}),T.addEventListener("pointerdown",U=>{le=[U.clientX,U.clientY],E.flight&&(E.flight=null),(E.mode==="walk"||E.mode==="feature")&&(K=le,T.setPointerCapture(U.pointerId))}),T.addEventListener("pointermove",U=>{E.mode==="feature"&&K&&(k.pan(U.clientX-K[0],U.clientY-K[1]),K=[U.clientX,U.clientY]),E.mode==="walk"&&K&&(E.heading+=(U.clientX-K[0])*.003,E.pitch=eo(E.pitch-(U.clientY-K[1])*.003,-1.3,1.3),K=[U.clientX,U.clientY])}),T.addEventListener("pointerup",U=>{if(K=null,le&&U.button===0&&Math.hypot(U.clientX-le[0],U.clientY-le[1])<4&&(["free","story"].includes(document.body.dataset.journey)&&k.pickSeat(U.clientX,U.clientY)||E.mode==="orbit"&&k.pickPier(U.clientX,U.clientY))){le=null;return}if(!le||Math.hypot(U.clientX-le[0],U.clientY-le[1])>4||E.mode!=="orbit"||U.button!==0){le=null;return}le=null,ze.setFromCamera(new We(2*U.clientX/innerWidth-1,1-2*U.clientY/innerHeight),y);let w=ze.intersectObjects([...P.entries()].filter(([O])=>O!=="planting").map(([,O])=>O),!0);for(let O of w){let W=O.object.userData.building;if(W){de(W);break}if(!O.object.material.transparent)break}}),T.addEventListener("pointercancel",()=>{K=null,le=null});for(let U of document.querySelectorAll("[data-key]"))U.onpointerdown=w=>{U.setPointerCapture(w.pointerId),B.add(U.dataset.key)},U.onpointerup=U.onpointercancel=()=>B.delete(U.dataset.key);addEventListener("blur",()=>{B.clear(),K=null}),addEventListener("keydown",U=>{if(!U.target.matches("input,select")){if(U.code==="KeyH"&&!U.repeat){Oe();return}if(U.code==="Escape"&&document.body.dataset.journey==="story"&&!document.body.classList.contains("clean")){H.model.observing?H.resume():H.free();return}if(!(U.code==="Escape"&&["home","letter"].includes(document.body.dataset.journey))){if(U.code==="Escape"){document.body.classList.contains("clean")?Oe():!ee("prefs").hidden||!ee("instructions").hidden?ee("prefs").hidden=ee("instructions").hidden=!0:E.mode==="walk"?oe():Se();return}E.mode==="walk"&&/^(Key[WASD]|Arrow|Shift)/.test(U.code)&&(B.add(U.code),U.preventDefault())}}}),addEventListener("keyup",U=>B.delete(U.code));function $e(U){if(!E.feet)return;let w=Number(B.has("KeyW")||B.has("ArrowUp"))-Number(B.has("KeyS")||B.has("ArrowDown")),O=Number(B.has("KeyD")||B.has("ArrowRight"))-Number(B.has("KeyA")||B.has("ArrowLeft")),W=E.heading,X=U*(B.has("ShiftLeft")||B.has("ShiftRight")?2.9:1.55)/Math.max(1,Math.hypot(O,w));(w||O)&&p.advance(E.feet,(Math.sin(W)*w+Math.cos(W)*O)*X,(-Math.cos(W)*w+Math.sin(W)*O)*X),y.position.x=E.feet.x,y.position.z=E.feet.z,y.position.y=vt.damp(y.position.y,E.feet.y+E.eye,14,U),y.rotation.order="YXZ",y.rotation.set(E.pitch,-W,0)}function et(){return ee("knowledge").open?"thinking":H.model.screen==="home"?ee("landing").classList.contains("booting")?"wake":"idle":H.model.screen==="letter"||H.model.screen==="story"&&H.model.index===l.chapters.length-1?"farewell":H.voice.speaking?"speaking":E.sensor?ee("identified").hidden?"observe":"recognized":"idle"}let lt=!0,mt=0,Kt=0,on=0,an=0,An=0;function Xi(){Kt=0,on=0,an=0,An=0,mt=0}function Ti(U){if(!lt||document.hidden){Xi();return}if(An||(An=U),mt&&U-mt>42&&Kt++,mt&&U-mt<19&&on++,mt=U,an++,U-An<12e3)return;let w=["low","mid","high"],O=w.indexOf(_.level);if(Kt/an>.24&&O>0)_.quality(w[O-1]);else if(on/an>.98&&O===0)_.quality("mid");else if(on/an>.995&&O===1&&!matchMedia("(pointer:coarse)").matches)_.quality("high");else if(_.level==="low"&&Kt/an>.7){location.replace("lite.html?reason=performance");return}Xi()}function fs(U){Ti(U);let w=Math.min(.085,Math.max(0,(U-(j||U))/1e3));if(j=U,Ae+=w,E.flight){let Ie=E.flight;Ie.elapsed+=w;let Ge=Math.min(1,Ie.elapsed/Ie.duration);Ge=Ge*Ge*(3-2*Ge);let tt=Ie.old.clone().lerp(Ie.p,Ge);tt.y+=4*Ge*(1-Ge)*Ie.lift,Ke(tt,Ie.fromAt.clone().lerp(Ie.q,Ge)),Ge>=1&&(E.flight=null,Ie.done?.())}else E.mode==="walk"?$e(w):E.mode==="film"&&E.filmTime>=0?(E.paused||(E.filmTime+=w),Te(),E.filmTime>=4.5&&(E.chapter<7?(E.filmTime=-1,Z(E.chapter+1)):oe())):E.track?(E.paused||(E.d=Math.min(E.track.size,E.d+w*1.62)),ae(),E.d>=E.track.size&&(E.freshTarget!=null?Fe(E.freshTarget):(Se(),jt("\u5DF2\u5230\u8FBE\u76EE\u7684\u5730")))):I.enabled&&(I.update(),y.position.y<.55&&(I.target.y+=.55-y.position.y,y.position.y=.55));if(k.frame(w,Ve),H.frame(w),Hn(w,et()),E.sensor&&(ee("listenPlace").textContent=H.voice.speaking?"\u505C\u6B62\u4ECB\u7ECD":"\u542C\u4ECB\u7ECD"),tn.observe(w,E.sensor&&!document.body.classList.contains("clean")),E.sensor&&H.voice.currentId?.startsWith("place-")&&H.voice.currentId!==b[tn.target?.id]?.id&&H.voice.stop(),ue&&ue.elapsed<.9){ue.elapsed+=w;let Ie=eo(ue.elapsed/.9,0,1);ue.plane.constant=vt.lerp(ue.start,ue.end,Ie*Ie*(3-2*Ie)),x.shadowMap.needsUpdate=!0}U-He>110&&(N.update(y.position,y.getWorldDirection(me)),He=U);let O=y.position.x+46.45997,W=y.position.z-143.0404,X=.743145*O+.669131*W,G=.669131*O-.743145*W,re=y.getWorldDirection(me),_e=Ve?.18:.8,Pe=P.has("theatre")&&E.mode!=="section"&&X>12.4+_e&&X<62-_e&&G>3+_e&&G<27-_e&&y.position.y<10&&y.position.y>-.4&&(.743145*re.x+.669131*re.z<.52||X<41);if(Pe!==Ve){Ve=Pe;for(let[Ie,Ge]of P)Ie!=="plaza"&&Ie!=="theatre"&&(Ge.visible=!Ve);for(let Ie of ie)Ie.visible=!Ve;x.shadowMap.needsUpdate=!0}let ve=P.get("theatre"),qe=Math.hypot(y.position.x-4,y.position.z-154);if(ve){let Ie=E.mode==="section"||qe<(ve.visible?105:92);ve.visible!==Ie&&(ve.visible=Ie,x.shadowMap.needsUpdate=!0)}else E.mode==="walk"&&qe<83&&_.loadTheatre().catch(()=>jt("\u5267\u573A\u5BA4\u5185\u52A0\u8F7D\u5931\u8D25"));_.rooms7.stream(y,Ve),_.climate.draw(w,_.level),_.turfFrame(w,y,_.level,Ve),k.reflect(w),L(w),x.render(A,y)}Ke(hi(J[0]),hi(J[1]),57),C(),jt("\u62D6\u52A8\u73AF\u7ED5 \xB7 \u6EDA\u8F6E\u7F29\u653E"),Cm(_,U=>{if(U==="\u6821\u540D\u5899"||U==="\u5143\u57F9\u8349\u576A"){q("orbit"),Je(),ee("prefs").hidden=!0,Ue(U==="\u6821\u540D\u5899"?[[80.72,2,156.3],[72.17,1.57,151.22]]:[[-49,1.7,-51],[10,4,-56]],{done:()=>{y.fov=U==="\u6821\u540D\u5899"?31:51,y.updateProjectionMatrix()}});return}if(U==="\u6821\u95E8"){fe(Q.\u6821\u95E8,"\u6E05\u6668\u6821\u56ED");return}if(U==="\u9910\u5385\u96E8\u7A97"){fe(Q.\u9910\u5385\u7A97\u8FB9\u5E2D\u4F4D,"\u9910\u5385\u7A97\u8FB9\u5E2D\u4F4D \xB7 \u96E8\u666F");return}q("orbit"),Je(),Ue({\u6CB3\u5CB8:[[156,4,-138],[76,6,-113]],\u6841\u67B6:J,\u6559\u5B66\u8857:[[6,3,-13],[30,6,-40]]}[U]),jt("\u81EA\u7531\u63A2\u7D22")}),k=await Ep({campus:_,space:p,state:E,orbit:I,panel:nt,el:Yt,btn:Et,setMode:q,setPose:Ke,dissolve:be,status:jt,hidePanel:Je,enterWalk:fe,get:ce,goRoad:()=>{E.selected=ce("ZHC-004"),fe(Ne(),"\u53A5\u6587\u697C\u5916\u6B65\u9053")}});function fi(){q("orbit"),Je(),F(!1),nt("\u6821\u56ED\u5BFC\u89C8","\u7279\u8272\u4F53\u9A8C");let U=[["\u5EFA\u7B51\u827A\u672F\u6F2B\u6E38",()=>Xe(0)],["\u53A5\u6587\u697C\u4E09\u5C42\u63A2\u7D22",()=>k.open("\u5B8C\u6574\u5EFA\u7B51")],["\u56FE\u4E66\u9986\u9605\u8BFB\u65F6\u5149",()=>k.open("\u4E8C\u5C42\u56FE\u4E66\u9986")],["\u7BEE\u7403\u573A\u4F53\u9A8C",()=>k.open("\u4E09\u5C42\u7BEE\u7403\u573A")],["\u6CDB\u821F\u6731\u96C0",()=>k.open("\u8D5B\u8247\u7801\u5934")],["\u5C71\u5CF0\u5267\u573A",()=>$("\u7EB5\u5411\u5256\u9762")],["\u56DB\u5B63\u6821\u56ED",()=>{Je(),ee("prefs").hidden=!1}],["\u65E5\u843D\u4E0E\u84DD\u8C03\u65F6\u523B",()=>{oe(),_.environmentControl.update({hour:18.1,weather:"\u6674\u5929"})}]];ee("card").dataset.catalogue="features";let w=["architecture","juewen","library","court","river","theatre","seasons","evening"];U.forEach(([O,W],X)=>{let G=Et(ee("actions"),O,W),re=document.createElement("img");re.src="covers/"+w[X]+".jpg",re.alt="",G.prepend(re)})}ee("featureMenu").onclick=()=>{if(!ee("card").hidden&&ee("name").textContent==="\u7279\u8272\u4F53\u9A8C"){Je();return}fi()};let Hn=await Rp(_,p),tn=Cp(f,g,n,_);H=Np({profile:f,records:tn,tracks:d,config:l,letter:u,registration:h,buildings:n,features:k,campus:_,orbit:I,state:E,setMode:q,setPose:Ke,dissolve:be,hidePanel:Je,sectionView:$,openRoom:Me,enterWalk:fe,selectBuilding:de,clean:Oe}),ee("askFree").onclick=()=>tn.open(),ee("askFree").textContent="\u95EE\u95EE"+f.name;function ra(U){let w=l.chapters[H.model.index].shots[H.model.shot],O=ce(w.placeId),W=[[80.72,1.72,156.3],[72.22,2.35,151.1]],X=E.selected?Ne():W;U&&(X=w.start,(X[0][1]>12||w.placeId==="RIVER"||!w.placeId||w.placeId==="arrival")&&(X=w.placeId==="RIVER"?k.views.\u8D5B\u8247\u7801\u5934||W:O?te(O):W)),U&&!p.place(hi(X[0]))&&O&&(X=[O.routeStop||[X[0][0],1.79,X[0][2]],[O.x,2.1,-O.y]]),U&&H.free(),tn.clear(),fe(X,f.name+" \xB7 \u89C6\u89C9\u4F20\u611F\u5668",!0)}ee("aiWalk").onclick=()=>{if(E.sensor){Se();return}ra(!1)},ee("storyWalk").onclick=()=>ra(!0),ee("height").onclick=()=>{E.eye=E.eye===f.height?1.64:f.height,ee("height").textContent=E.eye===1.64?"\u4F20\u611F\u5668\u9AD8\u5EA6":"\u4EBA\u773C\u9AD8\u5EA6"},ee("listenPlace").onclick=()=>{let U=tn.target?.narration||b[tn.target?.id];U&&(ee("sensorVoiceOn").checked||ee("sensorVoiceOn").click(),H.voice.speaking?H.voice.skip():H.voice.start(U))},ee("scan").onclick=()=>tn.scan(),ee("backStory").onclick=H.continueSaved,document.body.dataset.journey="loading",ee("loadLabel").textContent="\u6B63\u5728\u51C6\u5907\u65E5\u5149\u4E0E\u5EFA\u7B51\u6750\u8D28",_.climate.draw(.035,_.level),await x.compileAsync(A,y),x.render(A,y),await new Promise(U=>requestAnimationFrame(U)),document.body.dataset.journey="home",Ho.onProgress=void 0,performance.mark("campus-ready"),window.campusEnvironment=_.environmentControl,window.campusTest={..._,polish:L,features:k,story:H,records:tn,state:E,space:p,net:v,buildings:n,overview:oe,selectBuilding:de,enterWalk:fe,openRoom:Me,sectionView:$,orbit:I,facade:te,artView:Xe},x.setAnimationLoop(fs),location.hash==="#free"&&(H.free(),oe())}fv().catch(()=>location.replace("lite.html?reason=load"));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
