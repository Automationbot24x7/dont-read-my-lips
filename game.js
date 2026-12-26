var Yf=0,Gh=1,Jf=2;var bs=1,$f=2,pr=3,Ri=0,Xt=1,Gt=2,xs=0,mr=1,Aa=2,Hh=3,Vh=4,Zf=5;var vs=100,Qf=101,ep=102,tp=103,ip=104,np=200,sp=201,rp=202,ap=203,Wh=204,qh=205,op=206,lp=207,cp=208,hp=209,up=210,dp=211,fp=212,pp=213,mp=214,Bo=0,zo=1,Go=2,qs=3,Ho=4,Vo=5,Wo=6,qo=7,fl=0,gp=1,bp=2,rn=0,Xh=1,jh=2,Kh=3,Yh=4,Jh=5,$h=6,Ra=7,Eh="attached",xp="detached",Zh=300,An=301,Hn=302,Ca=303,Pa=304,Ki=1e3,Mi=1001,Xs=1002,wt=1003,gr=1004;var Ia=1005;var kt=1006,pl=1007;var an=1008;var fi=1009,Qh=1010,eu=1011,br=1012,ml=1013,Gi=1014,li=1015,Hi=1016,gl=1017,bl=1018,ys=1020,tu=35902,iu=35899,nu=1021,su=1022,Ci=1023,Yi=1026,on=1027,xr=1028,xl=1029,Vn=1030,vl=1031;var yl=1033,La=33776,Da=33777,Na=33778,ka=33779,_l=35840,wl=35841,Ml=35842,Sl=35843,Tl=36196,El=37492,Al=37496,Rl=37488,Cl=37489,Fa=37490,Pl=37491,Il=37808,Ll=37809,Dl=37810,Nl=37811,kl=37812,Fl=37813,Ul=37814,Ol=37815,Bl=37816,zl=37817,Gl=37818,Hl=37819,Vl=37820,Wl=37821,ql=36492,Xl=36494,jl=36495,Kl=36283,Yl=36284,Ua=36285,Jl=36286;var rs=2300,as=2301,Uo=2302,Ah=2303,Rh=2400,Ch=2401,Ph=2402,vp=2500;var ru=0,Oa=1,vr=2,yp=3200;var Ba=0,_p=1,Rn="",At="srgb",ai="srgb-linear",Yr="linear",mt="srgb";var Oo=7680;var wp=519,Mp=512,Sp=513,Tp=514,au=515,Ep=516,Ap=517,ou=518,lu=519,cu=35044;var hu="300 es",Si=2e3,js=2001;function zg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var Gg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gg.Float16Array=Float16Array);function Hg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ks(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Rp(){let s=Ks("canvas");return s.style.display="block",s}var Qd={},Ys=null;function Jr(...s){let e="THREE."+s.shift();Ys?Ys("log",e,...s):console.log(e,...s)}function Cp(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function De(...s){s=Cp(s);let e="THREE."+s.shift();if(Ys)Ys("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ge(...s){s=Cp(s);let e="THREE."+s.shift();if(Ys)Ys("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Ti(...s){let e=s.join(" ");e in Qd||(Qd[e]=!0,De(...s))}function Pp(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Ip={[Bo]:Bo,[Go]:Wo,[Ho]:Ho,[qs]:Vo,[zo]:zo,[Wo]:Go,[qo]:qo,[Vo]:qs},Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ef=1234567,qr=Math.PI/180,os=180/Math.PI;function Vi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[s&255]+Zt[s>>8&255]+Zt[s>>16&255]+Zt[s>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function $e(s,e,t){return Math.max(e,Math.min(t,s))}function uu(s,e){return(s%e+e)%e}function Vg(s,e,t,i,n){return i+(s-e)*(n-i)/(t-e)}function Wg(s,e,t){return s!==e?(t-s)/(e-s):0}function Xr(s,e,t){return(1-t)*s+t*e}function qg(s,e,t,i){return Xr(s,e,1-Math.exp(-t*i))}function Xg(s,e=1){return e-Math.abs(uu(s,e*2)-e)}function jg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Kg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Yg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Jg(s,e){return s+Math.random()*(e-s)}function $g(s){return s*(.5-Math.random())}function Zg(s){s!==void 0&&(ef=s);let e=ef+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qg(s){return s*qr}function e0(s){return s*os}function t0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function i0(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function za(s){return Math.pow(2,Math.floor(Math.log2(s)))}function n0(s,e,t,i,n){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),p=a((i-e)/2);switch(n){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function $l(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function du(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=$l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function fu(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=$l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var _s={DEG2RAD:qr,RAD2DEG:os,generateUUID:Vi,clamp:$e,euclideanModulo:uu,mapLinear:Vg,inverseLerp:Wg,lerp:Xr,damp:qg,pingpong:Xg,smoothstep:jg,smootherstep:Kg,randInt:Yg,randFloat:Jg,randFloatSpread:$g,seededRandom:Zg,degToRad:Qg,radToDeg:e0,isPowerOfTwo:t0,ceilPowerOfTwo:i0,floorPowerOfTwo:za,setQuaternionFromProperEuler:n0,normalize:fu,denormalize:du},se=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gi=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],p=r[a+2],b=r[a+3];if(u!==b||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*b;m<0&&(d=-d,f=-f,p=-p,b=-b,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),_=Math.sin(v);g=Math.sin(g*v)/_,o=Math.sin(o*v)/_,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+b*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+b*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-r*n),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $c.copy(this).projectOnVector(e),this.sub($c)}reflect(e){return this.sub($c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$c=new L,tf=new gi,Xe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c)}set(e,t,i,n,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],b=n[0],m=n[3],g=n[6],v=n[1],_=n[4],y=n[7],S=n[2],M=n[5],x=n[8];return r[0]=a*b+o*v+l*S,r[3]=a*m+o*_+l*M,r[6]=a*g+o*y+l*x,r[1]=c*b+h*v+u*S,r[4]=c*m+h*_+u*M,r[7]=c*g+h*y+u*x,r[2]=d*b+f*v+p*S,r[5]=d*m+f*_+p*M,r[8]=d*g+f*y+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=u*b,e[1]=(n*c-h*i)*b,e[2]=(o*i-n*a)*b,e[3]=d*b,e[4]=(h*t-n*l)*b,e[5]=(n*r-o*t)*b,e[6]=f*b,e[7]=(i*l-c*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zc.makeScale(e,t)),this}rotate(e){return Ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zc.makeRotation(-e)),this}translate(e,t){return Ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zc=new Xe,nf=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sf=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function s0(){let s={enabled:!0,workingColorSpace:ai,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(n.r=vn(n.r),n.g=vn(n.g),n.b=vn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(n.r=Ws(n.r),n.g=Ws(n.g),n.b=Ws(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Rn?Yr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[ai]:{primaries:e,whitePoint:i,transfer:Yr,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),s}var tt=s0();function vn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ws(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ps,Xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ps===void 0&&(Ps=Ks("canvas")),Ps.width=e.width,Ps.height=e.height;let n=Ps.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Ps}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ks("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=vn(r[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vn(t[i]/255)*255):t[i]=vn(t[i]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},r0=0,Js=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Vi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Qc(n[a].image)):r.push(Qc(n[a]))}else r=Qc(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function Qc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}var a0=0,eh=new L,qt=class s extends Ji{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=Mi,n=Mi,r=kt,a=an,o=Ci,l=fi,c=s.DEFAULT_ANISOTROPY,h=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Vi(),this.name="",this.source=new Js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eh).x}get height(){return this.source.getSize(eh).y}get depth(){return this.source.getSize(eh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ki:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case Xs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ki:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case Xs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=Zh;qt.DEFAULT_ANISOTROPY=1;var lt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=$e(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],b=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(f+1)/2,S=(g+1)/2,M=(h+d)/4,x=(u+b)/4,w=(p+m)/4;return _>y&&_>S?_<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(_),n=M/i,r=x/i):y>S?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=M/n,r=w/n):S<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(S),i=x/r,n=w/r),this.set(i,n,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-b)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jo=class extends Ji{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new qt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=e,n.image.height=t,n.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Js(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bi=class extends jo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},$r=class extends qt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=wt,this.minFilter=wt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $s=class extends qt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=wt,this.minFilter=wt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ve=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,i,n,r,a,o,l,c,h,u,d,f,p,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c,h,u,d,f,p,b,m)}set(e,t,i,n,r,a,o,l,c,h,u,d,f,p,b,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/Is.setFromMatrixColumn(e,0).length(),r=1/Is.setFromMatrixColumn(e,1).length(),a=1/Is.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,b=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,b=c*u;t[0]=d+b*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=b+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,b=c*u;t[0]=d-b*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,b=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+b,t[1]=l*u,t[5]=b*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=b-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+b,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(o0,e,l0)}lookAt(e,t,i){let n=this.elements;return pi.subVectors(e,t),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),Nn.crossVectors(i,pi),Nn.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),Nn.crossVectors(i,pi)),Nn.normalize(),so.crossVectors(pi,Nn),n[0]=Nn.x,n[4]=so.x,n[8]=pi.x,n[1]=Nn.y,n[5]=so.y,n[9]=pi.y,n[2]=Nn.z,n[6]=so.z,n[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],b=i[6],m=i[10],g=i[14],v=i[3],_=i[7],y=i[11],S=i[15],M=n[0],x=n[4],w=n[8],C=n[12],A=n[1],P=n[5],U=n[9],I=n[13],F=n[2],B=n[6],X=n[10],O=n[14],q=n[3],V=n[7],$=n[11],re=n[15];return r[0]=a*M+o*A+l*F+c*q,r[4]=a*x+o*P+l*B+c*V,r[8]=a*w+o*U+l*X+c*$,r[12]=a*C+o*I+l*O+c*re,r[1]=h*M+u*A+d*F+f*q,r[5]=h*x+u*P+d*B+f*V,r[9]=h*w+u*U+d*X+f*$,r[13]=h*C+u*I+d*O+f*re,r[2]=p*M+b*A+m*F+g*q,r[6]=p*x+b*P+m*B+g*V,r[10]=p*w+b*U+m*X+g*$,r[14]=p*C+b*I+m*O+g*re,r[3]=v*M+_*A+y*F+S*q,r[7]=v*x+_*P+y*B+S*V,r[11]=v*w+_*U+y*X+S*$,r[15]=v*C+_*I+y*O+S*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],b=e[7],m=e[11],g=e[15],v=l*f-c*d,_=o*f-c*u,y=o*d-l*u,S=a*f-c*h,M=a*d-l*h,x=a*u-o*h;return t*(b*v-m*_+g*y)-i*(p*v-m*S+g*M)+n*(p*_-b*S+g*x)-r*(p*y-b*M+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],b=e[13],m=e[14],g=e[15],v=t*o-i*a,_=t*l-n*a,y=t*c-r*a,S=i*l-n*o,M=i*c-r*o,x=n*c-r*l,w=h*b-u*p,C=h*m-d*p,A=h*g-f*p,P=u*m-d*b,U=u*g-f*b,I=d*g-f*m,F=v*I-_*U+y*P+S*A-M*C+x*w;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/F;return e[0]=(o*I-l*U+c*P)*B,e[1]=(n*U-i*I-r*P)*B,e[2]=(b*x-m*M+g*S)*B,e[3]=(d*M-u*x-f*S)*B,e[4]=(l*A-a*I-c*C)*B,e[5]=(t*I-n*A+r*C)*B,e[6]=(m*y-p*x-g*_)*B,e[7]=(h*x-d*y+f*_)*B,e[8]=(a*U-o*A+c*w)*B,e[9]=(i*A-t*U-r*w)*B,e[10]=(p*M-b*y+g*v)*B,e[11]=(u*y-h*M-f*v)*B,e[12]=(o*C-a*P-l*w)*B,e[13]=(t*P-i*C+n*w)*B,e[14]=(b*_-p*S-m*v)*B,e[15]=(h*S-u*_+d*v)*B,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,b=a*h,m=a*u,g=o*u,v=l*c,_=l*h,y=l*u,S=i.x,M=i.y,x=i.z;return n[0]=(1-(b+g))*S,n[1]=(f+y)*S,n[2]=(p-_)*S,n[3]=0,n[4]=(f-y)*M,n[5]=(1-(d+g))*M,n[6]=(m+v)*M,n[7]=0,n[8]=(p+_)*x,n[9]=(m-v)*x,n[10]=(1-(d+b))*x,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Is.set(n[0],n[1],n[2]).length(),o=Is.set(n[4],n[5],n[6]).length(),l=Is.set(n[8],n[9],n[10]).length();r<0&&(a=-a),ki.copy(this);let c=1/a,h=1/o,u=1/l;return ki.elements[0]*=c,ki.elements[1]*=c,ki.elements[2]*=c,ki.elements[4]*=h,ki.elements[5]*=h,ki.elements[6]*=h,ki.elements[8]*=u,ki.elements[9]*=u,ki.elements[10]*=u,t.setFromRotationMatrix(ki),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,n,r,a,o=Si,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-n),d=(t+e)/(t-e),f=(i+n)/(i-n),p,b;if(l)p=r/(a-r),b=a*r/(a-r);else if(o===Si)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===js)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=Si,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-n),d=-(t+e)/(t-e),f=-(i+n)/(i-n),p,b;if(l)p=1/(a-r),b=a/(a-r);else if(o===Si)p=-2/(a-r),b=-(a+r)/(a-r);else if(o===js)p=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Is=new L,ki=new Ve,o0=new L(0,0,0),l0=new L(1,1,1),Nn=new L,so=new L,pi=new L,rf=new Ve,af=new gi,$i=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return rf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return af.setFromEuler(this),this.setFromQuaternion(af,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$i.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},c0=0,of=new L,Ls=new gi,fn=new Ve,ro=new L,Nr=new L,h0=new L,u0=new gi,lf=new L(1,0,0),cf=new L(0,1,0),hf=new L(0,0,1),uf={type:"added"},d0={type:"removed"},Ds={type:"childadded",child:null},th={type:"childremoved",child:null},ih=!0,nh=!0,Tt=class s extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new $i,i=new gi,n=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Xe}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=ih,this.matrixWorldAutoUpdate=nh,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(lf,e)}rotateY(e){return this.rotateOnAxis(cf,e)}rotateZ(e){return this.rotateOnAxis(hf,e)}translateOnAxis(e,t){return of.copy(e).applyQuaternion(this.quaternion),this.position.add(of.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lf,e)}translateY(e){return this.translateOnAxis(cf,e)}translateZ(e){return this.translateOnAxis(hf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ro.copy(e):ro.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(Nr,ro,this.up):fn.lookAt(ro,Nr,this.up),this.quaternion.setFromRotationMatrix(fn),n&&(fn.extractRotation(n.matrixWorld),Ls.setFromRotationMatrix(fn),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uf),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(d0),th.child=e,this.dispatchEvent(th),th.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uf),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,e,h0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,u0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*n,r[13]+=i-r[1]*t-r[5]*i-r[9]*n,r[14]+=n-r[2]*t-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ih}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ih=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nh=e}};Tt.DEFAULT_UP=new L(0,1,0);var bt=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},f0={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,i),g=this._getHandJoint(c,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(f0)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new bt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},Qn={h:0,s:0,l:0};function sh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ie=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=tt.workingColorSpace){if(e=uu(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=sh(a,r,e+1/3),this.g=sh(a,r,e),this.b=sh(a,r,e-1/3)}return tt.colorSpaceToWorking(this,n),this}setStyle(e,t=At){function i(r){r!==void 0&&parseFloat(r)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let i=Lp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vn(e.r),this.g=vn(e.g),this.b=vn(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return tt.workingToColorSpace(Qt.copy(this),e),Math.round($e(Qt.r*255,0,255))*65536+Math.round($e(Qt.g*255,0,255))*256+Math.round($e(Qt.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Qt.copy(this),t);let i=Qt.r,n=Qt.g,r=Qt.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=At){tt.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,i=Qt.g,n=Qt.b;return e!==At?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(Qn),Fi.s===0&&(Fi.h=Qn.h),Qn.s===0&&(Qn.h=Fi.h);let i=Xr(Fi.h,Qn.h,t),n=Xr(Fi.s,Qn.s,t),r=Xr(Fi.l,Qn.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Ie;Ie.NAMES=Lp;var ls=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ui=new L,pn=new L,rh=new L,mn=new L,Ns=new L,ks=new L,df=new L,ah=new L,oh=new L,lh=new L,ch=new lt,hh=new lt,uh=new lt,Qr=class s{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Ui.subVectors(e,t),n.cross(Ui);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){Ui.subVectors(n,t),pn.subVectors(i,t),rh.subVectors(e,t);let a=Ui.dot(Ui),o=Ui.dot(pn),l=Ui.dot(rh),c=pn.dot(pn),h=pn.dot(rh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,mn)===null?!1:mn.x>=0&&mn.y>=0&&mn.x+mn.y<=1}static getInterpolation(e,t,i,n,r,a,o,l){return this.getBarycoord(e,t,i,n,mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mn.x),l.addScaledVector(a,mn.y),l.addScaledVector(o,mn.z),l)}static getInterpolatedAttribute(e,t,i,n,r,a){return ch.setScalar(0),hh.setScalar(0),uh.setScalar(0),ch.fromBufferAttribute(e,t),hh.fromBufferAttribute(e,i),uh.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(ch,r.x),a.addScaledVector(hh,r.y),a.addScaledVector(uh,r.z),a}static isFrontFacing(e,t,i,n){return Ui.subVectors(i,t),pn.subVectors(e,t),Ui.cross(pn).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),pn.subVectors(this.a,this.b),Ui.cross(pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,a,o;Ns.subVectors(n,i),ks.subVectors(r,i),ah.subVectors(e,i);let l=Ns.dot(ah),c=ks.dot(ah);if(l<=0&&c<=0)return t.copy(i);oh.subVectors(e,n);let h=Ns.dot(oh),u=ks.dot(oh);if(h>=0&&u<=h)return t.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Ns,a);lh.subVectors(e,r);let f=Ns.dot(lh),p=ks.dot(lh);if(p>=0&&f<=p)return t.copy(r);let b=f*c-l*p;if(b<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(ks,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return df.subVectors(r,n),o=(u-h)/(u-h+(f-p)),t.copy(n).addScaledVector(df,o);let g=1/(m+b+d);return a=b*g,o=d*g,t.copy(i).addScaledVector(Ns,a).addScaledVector(ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xi=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Oi):Oi.fromBufferAttribute(r,a),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ao.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ao.copy(i.boundingBox)),ao.applyMatrix4(e.matrixWorld),this.union(ao)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(kr),oo.subVectors(this.max,kr),Fs.subVectors(e.a,kr),Us.subVectors(e.b,kr),Os.subVectors(e.c,kr),!dh(p0,Fs,Us,Os,oo)))return!1;kn.subVectors(Us,Fs),Fn.subVectors(Os,Us),es.subVectors(Fs,Os);let t=[0,-kn.z,kn.y,0,-Fn.z,Fn.y,0,-es.z,es.y,kn.z,0,-kn.x,Fn.z,0,-Fn.x,es.z,0,-es.x,-kn.y,kn.x,0,-Fn.y,Fn.x,0,-es.y,es.x,0];return dh(t,Fs,Us,Os,oo)?(lo.crossVectors(kn,Fn),t=[lo.x,lo.y,lo.z],dh(t,Fs,Us,Os,oo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gn=[new L,new L,new L,new L,new L,new L,new L,new L],Oi=new L,ao=new xi,Fs=new L,Us=new L,Os=new L,kn=new L,Fn=new L,es=new L,kr=new L,oo=new L,lo=new L,ts=new L,p0=[1,0,0,0,1,0,0,0,1];function dh(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){ts.fromArray(s,r);let o=n.x*Math.abs(ts.x)+n.y*Math.abs(ts.y)+n.z*Math.abs(ts.z),l=e.dot(ts),c=t.dot(ts),h=i.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Bt=new L,co=new se,m0=0,zt=class extends Ji{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:m0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=cu,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=e!==void 0?$l(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):du(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):fu(e,this.array)}};var Qs=class extends zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var er=class extends zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var it=class extends zt{constructor(e,t,i){super(new Float32Array(e),t,i)}},g0=new xi,Fr=new L,fh=new L,hi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):g0.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fr.subVectors(e,this.center);let t=Fr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Fr,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fr.copy(e.center).add(fh)),this.expandByPoint(Fr.copy(e.center).sub(fh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},b0=0,wi=new Ve,ph=new Tt,Bs=new L,mi=new xi,Ur=new xi,qi=new L,ho=new L,uo=new L,Et=class s extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zg(e)?er:Qs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wi.makeRotationFromQuaternion(e),this.applyMatrix4(wi),this}rotateX(e){return wi.makeRotationX(e),this.applyMatrix4(wi),this}rotateY(e){return wi.makeRotationY(e),this.applyMatrix4(wi),this}rotateZ(e){return wi.makeRotationZ(e),this.applyMatrix4(wi),this}translate(e,t,i){return wi.makeTranslation(e,t,i),this.applyMatrix4(wi),this}scale(e,t,i){return wi.makeScale(e,t,i),this.applyMatrix4(wi),this}lookAt(e){return ph.lookAt(e),ph.updateMatrix(),this.applyMatrix4(ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new it(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(ho.addVectors(this.boundingBox.min,mi.min),uo.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(ho),this.boundingBox.expandByPoint(uo)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ur.setFromBufferAttribute(o),this.morphTargetsRelative?(ho.addVectors(mi.min,Ur.min),uo.addVectors(mi.max,Ur.max),mi.expandByPoint(ho),mi.expandByPoint(uo)):(mi.expandByPoint(Ur.min),mi.expandByPoint(Ur.max))}mi.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)qi.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(qi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qi.fromBufferAttribute(o,c),l&&(Bs.fromBufferAttribute(e,c),qi.add(Bs)),n=Math.max(n,i.distanceToSquared(qi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new zt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new L,l[C]=new L;let h=new L,u=new L,d=new L,f=new se,p=new se,b=new se,m=new L,g=new L;function v(C,A,P){c[C]=c[A]=c[P]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,P),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),b.fromBufferAttribute(r,P),u.sub(h),d.sub(h),p.sub(f),b.sub(f);let U=1/(p.x*b.y-b.x*p.y);isFinite(U)&&(m.copy(u).multiplyScalar(b.y).addScaledVector(d,-p.y).multiplyScalar(U),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-b.x).multiplyScalar(U),o[C].add(m),o[A].add(m),o[P].add(m),l[C].add(g),l[A].add(g),l[P].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,A=_.length;C<A;++C){let P=_[C],U=P.start,I=P.count;for(let F=U,B=Math.min(e.count,U+I);F<B;F+=3)v(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new L,S=new L,M=new L,x=new L;function w(C){M.fromBufferAttribute(n,C),x.copy(M);let A=o[C];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),S.crossVectors(x,A);let U=S.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,U)}for(let C=0,A=i.count;C<A;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);n.fromBufferAttribute(t,p),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)n.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)qi.fromBufferAttribute(e,t),qi.normalize(),e.setXYZ(t,qi.x,qi.y,qi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new zt(d,h,u)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(n[l]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},tr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=cu,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,r=this.stride;n<r;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ff(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ff(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function ff(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Vi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var ri=new L,ir=class s{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n,this._normalizationScale=e!==void 0?$l(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix4(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.applyNormalMatrix(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.transformDirection(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Jr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return new zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Jr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):du(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):fu(e,this.data.array)}},mh=new L,x0=new L,v0=new Xe,Bi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=mh.subVectors(i,t).cross(x0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(mh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||v0.getNormalMatrix(e),n=this.coplanarPoint(mh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},y0=0,oi=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=mr,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wh,this.blendDst=qh,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oo,this.stencilZFail=Oo,this.stencilZPass=Oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Bi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new se().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var bn=new L,gh=new L,fo=new L,po=new L,cs=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bn.copy(this.origin).addScaledVector(this.direction,t),bn.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){gh.copy(e).add(t).multiplyScalar(.5),fo.copy(t).sub(e).normalize(),po.copy(this.origin).sub(gh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fo),o=po.dot(this.direction),l=-po.dot(fo),c=po.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let b=1/h;u*=b,d*=b,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(gh).addScaledVector(fo,d),f}intersectSphere(e,t){if(e.radius<0)return null;bn.subVectors(e.center,this.origin);let i=bn.dot(this.direction),n=bn.dot(bn)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,bn)!==null}intersectTriangle(e,t,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,b=t.y-a.y,m=t.z-a.z,g=i.x-a.x,v=i.y-a.y,_=i.z-a.z,y=Math.abs(l),S=Math.abs(c),M=Math.abs(h),x,w,C,A,P,U,I,F,B,X,O,q;if(y>=S&&y>=M?(C=l,U=u,B=p,q=g,l>=0?(x=c,w=h,A=d,P=f,I=b,F=m,X=v,O=_):(x=h,w=c,A=f,P=d,I=m,F=b,X=_,O=v)):S>=M?(C=c,U=d,B=b,q=v,c>=0?(x=h,w=l,A=f,P=u,I=m,F=p,X=_,O=g):(x=l,w=h,A=u,P=f,I=p,F=m,X=g,O=_)):(C=h,U=f,B=m,q=_,h>=0?(x=l,w=c,A=u,P=d,I=p,F=b,X=g,O=v):(x=c,w=l,A=d,P=u,I=b,F=p,X=v,O=g)),C===0)return null;let V=x/C,$=w/C,re=1/C,de=A-V*U,ze=P-$*U,K=I-V*B,xe=F-$*B,Ee=X-V*q,Fe=O-$*q,ve=Ee*xe-Fe*K,Ue=de*Fe-ze*Ee,Mt=K*ze-xe*de;if(n){if(ve<0||Ue<0||Mt<0)return null}else if((ve<0||Ue<0||Mt<0)&&(ve>0||Ue>0||Mt>0))return null;let Oe=ve+Ue+Mt;if(Oe===0)return null;let et=re*(ve*U+Ue*B+Mt*q);return(Oe>0?et<0:et>0)?null:this.at(et/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ei=class extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pf=new Ve,is=new cs,mo=new hi,mf=new L,go=new L,bo=new L,xo=new L,gf=new L,bf=new L,xf=new L,vo=new se,yo=new se,_o=new se,bh=new lt,wo=new lt,vf=new L,Mo=new L,Se=class extends Tt{constructor(e=new Et,t=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let n=this.geometry,r=n.attributes[e],a=n.morphAttributes[e],o=n.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){wo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(bh.fromBufferAttribute(a[c],t),o?wo.addScaledVector(bh,u):wo.addScaledVector(bh.sub(i),u))}i.add(wo)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mo.copy(i.boundingSphere),mo.applyMatrix4(r),is.copy(e.ray).recast(e.near),!(mo.containsPoint(is.origin)===!1&&(is.intersectSphere(mo,mf)===null||is.origin.distanceToSquared(mf)>(e.far-e.near)**2))&&(pf.copy(r).invert(),is.copy(e.ray).applyMatrix4(pf),!(i.boundingBox!==null&&is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,S=_;y<S;y+=3){let M=o.getX(y),x=o.getX(y+1),w=o.getX(y+2);n=So(this,g,e,i,c,h,u,M,x,w),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let p=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let m=p,g=b;m<g;m+=3){let v=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);n=So(this,a,e,i,c,h,u,v,_,y),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,S=_;y<S;y+=3){let M=y,x=y+1,w=y+2;n=So(this,g,e,i,c,h,u,M,x,w),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let p=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let m=p,g=b;m<g;m+=3){let v=m,_=m+1,y=m+2;n=So(this,a,e,i,c,h,u,v,_,y),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}};function _0(s,e,t,i,n,r,a,o){let l;if(e.side===Xt?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,e.side===Ri,o),l===null)return null;Mo.copy(o),Mo.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Mo);return c<t.near||c>t.far?null:{distance:c,point:Mo.clone(),object:s}}function So(s,e,t,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,go),s.getVertexAttribute("position",l,bo),s.getVertexAttribute("position",c,xo);let h=_0(s,e,t,i,go,bo,xo,vf);if(h){let u=new L;Qr.getBarycoord(vf,go,bo,xo,u),n&&(s.getVertexAttribute("uv",o,vo),s.getVertexAttribute("uv",l,yo),s.getVertexAttribute("uv",c,_o),h.uv=new se().addScaledVector(vo,u.x).addScaledVector(yo,u.y).addScaledVector(_o,u.z)),r&&(s.getVertexAttribute("uv1",o,vo),s.getVertexAttribute("uv1",l,yo),s.getVertexAttribute("uv1",c,_o),h.uv1=new se().addScaledVector(vo,u.x).addScaledVector(yo,u.y).addScaledVector(_o,u.z)),a&&(s.getVertexAttribute("normal",o,gf),s.getVertexAttribute("normal",l,bf),s.getVertexAttribute("normal",c,xf),h.normal=new L().addScaledVector(gf,u.x).addScaledVector(bf,u.y).addScaledVector(xf,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};Qr.getNormal(go,bo,xo,d.normal),h.face=d,h.barycoord=u}return h}var Or=new lt,yf=new lt,_f=new lt,wf=new lt,Br=new lt,To=new L,xh=new hi,Mf=new Ve,vh=new cs,ea=class extends Se{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Eh,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,To),this.boundingBox.expandByPoint(To)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,To),this.boundingSphere.expandByPoint(To)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xh.copy(this.boundingSphere),xh.applyMatrix4(n),e.ray.intersectsSphere(xh)!==!1&&(Mf.copy(n).invert(),vh.copy(e.ray).applyMatrix4(Mf),!(this.boundingBox!==null&&vh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,vh)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(Br.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,Br),i.x=Br.x,i.y=Br.y,i.z=Br.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Eh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xp?this.bindMatrixInverse.copy(this.bindMatrix).invert():De("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,n=this.geometry;yf.fromBufferAttribute(n.attributes.skinIndex,e),_f.fromBufferAttribute(n.attributes.skinWeight,e),t.isVector4?(Or.copy(t),t.set(0,0,0,0)):(Or.set(t.x,t.y,t.z,1),t.set(0,0,0)),Or.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=_f.getComponent(r);if(a!==0){let o=yf.getComponent(r);wf.copy(Or).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(wf,a)}}return t.isVector4&&(t.w=Or.w),t.applyMatrix4(this.bindMatrixInverse)}},nr=class extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}},sr=class extends qt{constructor(e=null,t=1,i=1,n,r,a,o,l,c=wt,h=wt,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sf=new Ve,w0=new Ve,ta=class s{constructor(e=[],t=[]){this.uuid=Vi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){De("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ve;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:w0;Sf.multiplyMatrices(o,t[r]),Sf.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new sr(t,e,e,Ci,li);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){let r=e.bones[i],a=t[r];a===void 0&&(De("Skeleton: No bone found with UUID:",r),a=new nr),this.bones.push(a),this.boneInverses.push(new Ve().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let n=0,r=t.length;n<r;n++){let a=t[n];e.bones.push(a.uuid);let o=i[n];e.boneInverses.push(o.toArray())}return e}},yn=class extends zt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zs=new Ve,Tf=new Ve,Eo=[],Ef=new xi,M0=new Ve,zr=new Se,Gr=new hi,zi=class extends Se{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,M0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zs),Ef.copy(e.boundingBox).applyMatrix4(zs),this.boundingBox.union(Ef)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zs),Gr.copy(e.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(Gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(i),e.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,zs),Tf.multiplyMatrices(i,zs),zr.matrixWorld=Tf,zr.raycast(e,Eo);for(let a=0,o=Eo.length;a<o;a++){let l=Eo[a];l.instanceId=r,l.object=this,t.push(l)}Eo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new yn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new sr(new Float32Array(n*this.count),n,this.count,xr,li));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ns=new hi,S0=new se(.5,.5),Ao=new L,Bn=class{constructor(e=new Bi,t=new Bi,i=new Bi,n=new Bi,r=new Bi,a=new Bi){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Si,i=!1){let n=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],b=r[9],m=r[10],g=r[11],v=r[12],_=r[13],y=r[14],S=r[15];if(n[0].setComponents(c-a,f-h,g-p,S-v).normalize(),n[1].setComponents(c+a,f+h,g+p,S+v).normalize(),n[2].setComponents(c+o,f+u,g+b,S+_).normalize(),n[3].setComponents(c-o,f-u,g-b,S-_).normalize(),i)n[4].setComponents(l,d,m,y).normalize(),n[5].setComponents(c-l,f-d,g-m,S-y).normalize();else if(n[4].setComponents(c-l,f-d,g-m,S-y).normalize(),t===Si)n[5].setComponents(c+l,f+d,g+m,S+y).normalize();else if(t===js)n[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){ns.center.set(0,0,0);let t=S0.distanceTo(e.center);return ns.radius=.7071067811865476+t,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Ao.x=n.normal.x>0?e.max.x:e.min.x,Ao.y=n.normal.y>0?e.max.y:e.min.y,Ao.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Af=new Ve,Ko=class s{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let r=t[n];Af.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Bn),i[n].setFromProjectionMatrix(Af,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new Bn),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new s().copy(this)}};var rr=class extends oi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Yo=new L,Jo=new L,Rf=new Ve,Hr=new cs,Ro=new hi,yh=new L,Cf=new L,hs=class extends Tt{constructor(e=new Et,t=new rr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,r=t.count;n<r;n++)Yo.fromBufferAttribute(t,n-1),Jo.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=Yo.distanceTo(Jo);e.setAttribute("lineDistance",new it(i,1))}else De("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ro.copy(i.boundingSphere),Ro.applyMatrix4(n),Ro.radius+=r,e.ray.intersectsSphere(Ro)===!1)return;Rf.copy(n).invert(),Hr.copy(e.ray).applyMatrix4(Rf);let o=r/n.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let b=f,m=p-1;b<m;b+=c){let g=h.getX(b),v=h.getX(b+1),_=Co(this,e,Hr,l,g,v,b);_&&t.push(_)}if(this.isLineLoop){let b=h.getX(p-1),m=h.getX(f),g=Co(this,e,Hr,l,b,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let b=f,m=p-1;b<m;b+=c){let g=Co(this,e,Hr,l,b,b+1,b);g&&t.push(g)}if(this.isLineLoop){let b=Co(this,e,Hr,l,p-1,f,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Co(s,e,t,i,n,r,a){let o=s.geometry.attributes.position;if(Yo.fromBufferAttribute(o,n),Jo.fromBufferAttribute(o,r),t.distanceSqToSegment(Yo,Jo,yh,Cf)>i)return;yh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(yh);if(!(c<e.near||c>e.far))return{distance:c,point:Cf.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Pf=new L,If=new L,ia=class extends hs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,r=t.count;n<r;n+=2)Pf.fromBufferAttribute(t,n),If.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Pf.distanceTo(If);e.setAttribute("lineDistance",new it(i,1))}else De("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},na=class extends hs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ar=class extends oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lf=new Ve,Ih=new cs,Po=new hi,Io=new L,sa=class extends Tt{constructor(e=new Et,t=new ar){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Po.copy(i.boundingSphere),Po.applyMatrix4(n),Po.radius+=r,e.ray.intersectsSphere(Po)===!1)return;Lf.copy(n).invert(),Ih.copy(e.ray).applyMatrix4(Lf);let o=r/n.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,b=f;p<b;p++){let m=c.getX(p);Io.fromBufferAttribute(u,m),Df(Io,m,l,n,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,b=f;p<b;p++)Io.fromBufferAttribute(u,p),Df(Io,p,l,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Df(s,e,t,i,n,r,a){let o=Ih.distanceSqToPoint(s);if(o<t){let l=new L;Ih.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ra=class extends qt{constructor(e=[],t=An,i,n,r,a,o,l,c,h){super(e,t,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zi=class extends qt{constructor(e,t,i,n,r,a,o,l,c){super(e,t,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _n=class extends qt{constructor(e,t,i=Gi,n,r,a,o=wt,l=wt,c,h=Yi,u=1){if(h!==Yi&&h!==on)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},aa=class extends _n{constructor(e,t=Gi,i=An,n,r,a=wt,o=wt,l,c=Yi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},oa=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Qi=class s extends Et{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,n,a,2),p("x","z","y",1,-1,e,i,-t,n,a,3),p("x","y","z",1,-1,e,t,i,n,r,4),p("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(u,2));function p(b,m,g,v,_,y,S,M,x,w,C){let A=y/x,P=S/w,U=y/2,I=S/2,F=M/2,B=x+1,X=w+1,O=0,q=0,V=new L;for(let $=0;$<X;$++){let re=$*P-I;for(let de=0;de<B;de++){let ze=de*A-U;V[b]=ze*v,V[m]=re*_,V[g]=F,c.push(V.x,V.y,V.z),V[b]=0,V[m]=0,V[g]=M>0?1:-1,h.push(V.x,V.y,V.z),u.push(de/x),u.push(1-$/w),O+=1}}for(let $=0;$<w;$++)for(let re=0;re<x;re++){let de=d+re+B*$,ze=d+re+B*($+1),K=d+(re+1)+B*($+1),xe=d+(re+1)+B*$;l.push(de,ze,xe),l.push(ze,K,xe),q+=6}o.addGroup(f,q,C),f+=q,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},or=class s extends Et{constructor(e=1,t=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:n,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=i*2+r,b=n+1,m=new L,g=new L;for(let v=0;v<=p;v++){let _=0,y=0,S=0,M=0;if(v<=i){let C=v/i,A=C*Math.PI/2;y=-h-e*Math.cos(A),S=e*Math.sin(A),M=-e*Math.cos(A),_=C*u}else if(v<=i+r){let C=(v-i)/r;y=-h+C*t,S=e,M=0,_=u+C*d}else{let C=(v-i-r)/i,A=C*Math.PI/2;y=h+e*Math.sin(A),S=e*Math.cos(A),M=e*Math.sin(A),_=u+d+C*u}let x=Math.max(0,Math.min(1,_/f)),w=0;v===0?w=-.5/n:v===p&&(w=.5/n);for(let C=0;C<=n;C++){let A=C/n,P=A*Math.PI*2,U=Math.sin(P),I=Math.cos(P);g.x=-S*I,g.y=y,g.z=S*U,o.push(g.x,g.y,g.z),m.set(-S*I,M,S*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+w,x)}if(v>0){let C=(v-1)*b;for(let A=0;A<n;A++){let P=C+A,U=C+A+1,I=v*b+A,F=v*b+A+1;a.push(P,U,I),a.push(U,F,I)}}}this.setIndex(a),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Ei=class s extends Et{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,b=[],m=i/2,g=0;v(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(f,2));function v(){let y=new L,S=new L,M=0,x=(t-e)/i;for(let w=0;w<=r;w++){let C=[],A=w/r,P=A*(t-e)+e;for(let U=0;U<=n;U++){let I=U/n,F=I*l+o,B=Math.sin(F),X=Math.cos(F);S.x=P*B,S.y=-A*i+m,S.z=P*X,u.push(S.x,S.y,S.z),y.set(B,x,X).normalize(),d.push(y.x,y.y,y.z),f.push(I,1-A),C.push(p++)}b.push(C)}for(let w=0;w<n;w++)for(let C=0;C<r;C++){let A=b[C][w],P=b[C+1][w],U=b[C+1][w+1],I=b[C][w+1];(e>0||C!==0)&&(h.push(A,P,I),M+=3),(t>0||C!==r-1)&&(h.push(P,U,I),M+=3)}c.addGroup(g,M,0),g+=M}function _(y){let S=p,M=new se,x=new L,w=0,C=y===!0?e:t,A=y===!0?1:-1;for(let U=1;U<=n;U++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),p++;let P=p;for(let U=0;U<=n;U++){let F=U/n*l+o,B=Math.cos(F),X=Math.sin(F);x.x=C*X,x.y=m*A,x.z=C*B,u.push(x.x,x.y,x.z),d.push(0,A,0),M.x=B*.5+.5,M.y=X*.5*A+.5,f.push(M.x,M.y),p++}for(let U=0;U<n;U++){let I=S+U,F=P+U;y===!0?h.push(F,F+1,I):h.push(F+1,F,I),w+=3}c.addGroup(g,w,y===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},la=class s extends Ei{constructor(e=1,t=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){De("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(n),t.push(r),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],d=i[n+1]-h,f=(a-h)/d;return(n+f)/(r-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=t||(a.isVector2?new se:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,n=[],r=[],a=[],o=new L,l=new Ve;for(let f=0;f<=e;f++){let p=f/e;n[f]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos($e(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(n[f],r[f])}if(t===!0){let f=Math.acos($e(r[0].dot(r[e]),-1,1));f/=e,n[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),a[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},lr=class extends vi{constructor(e=0,t=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new se){let i=t,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$o=class extends lr{constructor(e,t,i,n,r,a){super(e,t,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function pu(){let s=0,e=0,t=0,i=0;function n(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,n(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+i*o}}}var Nf=new L,kf=new L,_h=new pu,wh=new pu,Mh=new pu,zn=class extends vi{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new L){let i=t,n=this.points,r=n.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(kf.subVectors(n[0],n[1]).add(n[0]),c=kf);let u=n[o%r],d=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(Nf.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Nf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),p<1e-4&&(p=b),m<1e-4&&(m=b),_h.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,b,m),wh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,b,m),Mh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,b,m)}else this.curveType==="catmullrom"&&(_h.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),wh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Mh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(_h.calc(l),wh.calc(l),Mh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new L().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ff(s,e,t,i,n){let r=(i-e)*.5,a=(n-t)*.5,o=s*s,l=s*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*s+t}function T0(s,e){let t=1-s;return t*t*e}function E0(s,e){return 2*(1-s)*s*e}function A0(s,e){return s*s*e}function jr(s,e,t,i){return T0(s,e)+E0(s,t)+A0(s,i)}function R0(s,e){let t=1-s;return t*t*t*e}function C0(s,e){let t=1-s;return 3*t*t*s*e}function P0(s,e){return 3*(1-s)*s*s*e}function I0(s,e){return s*s*s*e}function Kr(s,e,t,i,n){return R0(s,e)+C0(s,t)+P0(s,i)+I0(s,n)}var ca=class extends vi{constructor(e=new se,t=new se,i=new se,n=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new se){let i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Kr(e,n.x,r.x,a.x,o.x),Kr(e,n.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zo=class extends vi{constructor(e=new L,t=new L,i=new L,n=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new L){let i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Kr(e,n.x,r.x,a.x,o.x),Kr(e,n.y,r.y,a.y,o.y),Kr(e,n.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ha=class extends vi{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends vi{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends vi{constructor(e=new se,t=new se,i=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new se){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(jr(e,n.x,r.x,a.x),jr(e,n.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends vi{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(jr(e,n.x,r.x,a.x),jr(e,n.y,r.y,a.y),jr(e,n.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let i=t,n=this.points,r=(n.length-1)*e,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Ff(o,l.x,c.x,h.x,u.x),Ff(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new se().fromArray(n))}return this}},el=Object.freeze({__proto__:null,ArcCurve:$o,CatmullRomCurve3:zn,CubicBezierCurve:ca,CubicBezierCurve3:Zo,EllipseCurve:lr,LineCurve:ha,LineCurve3:Qo,QuadraticBezierCurve:ua,QuadraticBezierCurve3:da,SplineCurve:fa}),tl=class extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new el[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new el[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},pa=class extends tl{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ha(this.currentPoint.clone(),new se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let r=new ua(this.currentPoint.clone(),new se(e,t),new se(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,r,a){let o=new ca(this.currentPoint.clone(),new se(e,t),new se(i,n),new se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new fa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,r,a),this}absarc(e,t,i,n,r,a){return this.absellipse(e,t,i,i,n,r,a),this}ellipse(e,t,i,n,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,r,a,o,l),this}absellipse(e,t,i,n,r,a,o,l){let c=new lr(e,t,i,n,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},cr=class extends pa{constructor(e){super(e),this.uuid=Vi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new pa().fromJSON(n))}return this}};function L0(s,e,t=2){let i=e&&e.length,n=i?e[0]*t:s.length,r=Dp(s,0,n,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=U0(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,u=l;for(let d=t;d<n;d+=t){let f=s[d],p=s[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ma(r,a,t,o,l,c,0),a}function Dp(s,e,t,i,n){let r;if(n===K0(s,e,t,i)>0)for(let a=e;a<t;a+=i)r=Uf(a/i|0,s[a],s[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Uf(a/i|0,s[a],s[a+1],r);return r&&hr(r,r.next)&&(ba(r),r=r.next),r}function us(s,e){if(!s)return s;e||(e=s);let t=s,i;do if(i=!1,!t.steiner&&(hr(t,t.next)||Rt(t.prev,t,t.next)===0)){if(ba(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ma(s,e,t,i,n,r,a){if(!s)return;!a&&r&&H0(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?N0(s,i,n,r):D0(s)){e.push(l.i,s.i,c.i),ba(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=k0(us(s),e),ma(s,e,t,i,n,r,2)):a===2&&F0(s,e,t,i,n,r):ma(us(s),e,t,i,n,r,1);break}}}function D0(s){let e=s.prev,t=s,i=s.next;if(Rt(e,t,i)>=0)return!1;let n=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(n,r,a),u=Math.min(o,l,c),d=Math.max(n,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Vr(n,o,r,l,a,c,p.x,p.y)&&Rt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function N0(s,e,t,i){let n=s.prev,r=s,a=s.next;if(Rt(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,h=n.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),b=Math.max(o,l,c),m=Math.max(h,u,d),g=Lh(f,p,e,t,i),v=Lh(b,m,e,t,i),_=s.prevZ,y=s.nextZ;for(;_&&_.z>=g&&y&&y.z<=v;){if(_.x>=f&&_.x<=b&&_.y>=p&&_.y<=m&&_!==n&&_!==a&&Vr(o,h,l,u,c,d,_.x,_.y)&&Rt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=b&&y.y>=p&&y.y<=m&&y!==n&&y!==a&&Vr(o,h,l,u,c,d,y.x,y.y)&&Rt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=g;){if(_.x>=f&&_.x<=b&&_.y>=p&&_.y<=m&&_!==n&&_!==a&&Vr(o,h,l,u,c,d,_.x,_.y)&&Rt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=b&&y.y>=p&&y.y<=m&&y!==n&&y!==a&&Vr(o,h,l,u,c,d,y.x,y.y)&&Rt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function k0(s,e){let t=s;do{let i=t.prev,n=t.next.next;!hr(i,n)&&kp(i,t,t.next,n)&&ga(i,n)&&ga(n,i)&&(e.push(i.i,t.i,n.i),ba(t),ba(t.next),t=s=n),t=t.next}while(t!==s);return us(t)}function F0(s,e,t,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&q0(a,o)){let l=Fp(a,o);a=us(a,a.next),l=us(l,l.next),ma(a,e,t,i,n,r,0),ma(l,e,t,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function U0(s,e,t,i){let n=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:s.length,c=Dp(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(W0(c))}n.sort(O0);for(let r=0;r<n.length;r++)t=B0(n[r],t);return t}function O0(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(e.next.y-e.y)/(e.next.x-e.x);t=i-n}return t}function B0(s,e){let t=z0(s,e);if(!t)return e;let i=Fp(t,s);return us(i,i.next),us(t,t.next)}function z0(s,e){let t=e,i=s.x,n=s.y,r=-1/0,a;if(hr(s,t))return t;do{if(hr(s,t.next))return t.next;if(n<=t.y&&n>=t.next.y&&t.next.y!==t.y){let u=t.x+(n-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Np(n<c?i:r,n,l,c,n<c?r:i,n,t.x,t.y)){let u=Math.abs(n-t.y)/(i-t.x);ga(t,s)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&G0(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function G0(s,e){return Rt(s.prev,s,e.prev)<0&&Rt(e.next,s,s.next)<0}function H0(s,e,t,i){let n=s;do n.z===0&&(n.z=Lh(n.x,n.y,e,t,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,V0(n)}function V0(s){let e,t=1;do{let i=s,n;s=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,t*=2}while(e>1);return s}function Lh(s,e,t,i,n){return s=(s-t)*n|0,e=(e-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function W0(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Np(s,e,t,i,n,r,a,o){return(n-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(n-a)*(i-o)}function Vr(s,e,t,i,n,r,a,o){return!(s===a&&e===o)&&Np(s,e,t,i,n,r,a,o)}function q0(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!X0(s,e)&&(ga(s,e)&&ga(e,s)&&j0(s,e)&&(Rt(s.prev,s,e.prev)||Rt(s,e.prev,e))||hr(s,e)&&Rt(s.prev,s,s.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function hr(s,e){return s.x===e.x&&s.y===e.y}function kp(s,e,t,i){let n=Do(Rt(s,e,t)),r=Do(Rt(s,e,i)),a=Do(Rt(t,i,s)),o=Do(Rt(t,i,e));return!!(n!==r&&a!==o||n===0&&Lo(s,t,e)||r===0&&Lo(s,i,e)||a===0&&Lo(t,s,i)||o===0&&Lo(t,e,i))}function Lo(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Do(s){return s>0?1:s<0?-1:0}function X0(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&kp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ga(s,e){return Rt(s.prev,s,s.next)<0?Rt(s,e,s.next)>=0&&Rt(s,s.prev,e)>=0:Rt(s,e,s.prev)<0||Rt(s,s.next,e)<0}function j0(s,e){let t=s,i=!1,n=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&n<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==s);return i}function Fp(s,e){let t=Dh(s.i,s.x,s.y),i=Dh(e.i,e.x,e.y),n=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=n,n.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Uf(s,e,t,i){let n=Dh(s,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function ba(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Dh(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function K0(s,e,t,i){let n=0;for(let r=e,a=t-i;r<t;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var Nh=class{static triangulate(e,t,i=2){return L0(e,t,i)}},ss=class s{static area(e){let t=e.length,i=0;for(let n=t-1,r=0;r<t;n=r++)i+=e[n].x*e[r].y-e[r].x*e[n].y;return i*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let i=[],n=[],r=[];Of(e),Bf(i,e);let a=e.length;t.forEach(Of);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,Bf(i,t[l]);let o=Nh.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Of(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Bf(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var xa=class s extends Et{constructor(e=new cr([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new it(n,3)),this.setAttribute("uv",new it(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Y0,_,y=!1,S,M,x,w;if(g){_=g.getSpacedPoints(h),y=!0,d=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,Q),M=new L,x=new L,w=new L}d||(m=0,f=0,p=0,b=0);let C=o.extractPoints(c),A=C.shape,P=C.holes;!ss.isClockWise(A)&&(A=A.reverse());for(let Q=0,he=P.length;Q<he;Q++){let oe=P[Q];ss.isClockWise(oe)&&(P[Q]=oe.reverse())}function I(Q){let oe=10000000000000001e-36,Te=Q[0];for(let ge=1;ge<=Q.length;ge++){let je=ge%Q.length,Ne=Q[je],rt=Ne.x-Te.x,ct=Ne.y-Te.y,ft=rt*rt+ct*ct,k=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(Te.x),Math.abs(Te.y)),Ut=oe*k*k;if(ft<=Ut){Q.splice(je,1),ge--;continue}Te=Ne}}I(A),P.forEach(I);let F=P.length,B=A;for(let Q=0;Q<F;Q++){let he=P[Q];A=A.concat(he)}function X(Q,he,oe){return he||Ge("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(he,oe)}let O=A.length;function q(Q,he,oe){let Te,ge,je,Ne=Q.x-he.x,rt=Q.y-he.y,ct=oe.x-Q.x,ft=oe.y-Q.y,k=Ne*Ne+rt*rt,Ut=Ne*ft-rt*ct;if(Math.abs(Ut)>Number.EPSILON){let at=Math.sqrt(k),xt=Math.sqrt(ct*ct+ft*ft),le=he.x-rt/at,It=he.y+Ne/at,Be=oe.x-ft/xt,qe=oe.y+ct/xt,R=((Be-le)*ft-(qe-It)*ct)/(Ne*ft-rt*ct);Te=le+Ne*R-Q.x,ge=It+rt*R-Q.y;let T=Te*Te+ge*ge;if(T<=2)return new se(Te,ge);je=Math.sqrt(T/2)}else{let at=!1;Ne>Number.EPSILON?ct>Number.EPSILON&&(at=!0):Ne<-Number.EPSILON?ct<-Number.EPSILON&&(at=!0):Math.sign(rt)===Math.sign(ft)&&(at=!0),at?(Te=-rt,ge=Ne,je=Math.sqrt(k)):(Te=Ne,ge=rt,je=Math.sqrt(k/2))}return new se(Te/je,ge/je)}let V=[];for(let Q=0,he=B.length,oe=he-1,Te=Q+1;Q<he;Q++,oe++,Te++)oe===he&&(oe=0),Te===he&&(Te=0),V[Q]=q(B[Q],B[oe],B[Te]);let $=[],re,de=V.concat();for(let Q=0,he=F;Q<he;Q++){let oe=P[Q];re=[];for(let Te=0,ge=oe.length,je=ge-1,Ne=Te+1;Te<ge;Te++,je++,Ne++)je===ge&&(je=0),Ne===ge&&(Ne=0),re[Te]=q(oe[Te],oe[je],oe[Ne]);$.push(re),de=de.concat(re)}let ze;if(m===0)ze=ss.triangulateShape(B,P);else{let Q=[],he=[];for(let oe=0;oe<m;oe++){let Te=oe/m,ge=f*Math.cos(Te*Math.PI/2),je=p*Math.sin(Te*Math.PI/2)+b;for(let Ne=0,rt=B.length;Ne<rt;Ne++){let ct=X(B[Ne],V[Ne],je);Ue(ct.x,ct.y,-ge),Te===0&&Q.push(ct)}for(let Ne=0,rt=F;Ne<rt;Ne++){let ct=P[Ne];re=$[Ne];let ft=[];for(let k=0,Ut=ct.length;k<Ut;k++){let at=X(ct[k],re[k],je);Ue(at.x,at.y,-ge),Te===0&&ft.push(at)}Te===0&&he.push(ft)}}ze=ss.triangulateShape(Q,he)}let K=ze.length,xe=p+b;for(let Q=0;Q<O;Q++){let he=d?X(A[Q],de[Q],xe):A[Q];y?(x.copy(S.normals[0]).multiplyScalar(he.x),M.copy(S.binormals[0]).multiplyScalar(he.y),w.copy(_[0]).add(x).add(M),Ue(w.x,w.y,w.z)):Ue(he.x,he.y,0)}for(let Q=1;Q<=h;Q++)for(let he=0;he<O;he++){let oe=d?X(A[he],de[he],xe):A[he];y?(x.copy(S.normals[Q]).multiplyScalar(oe.x),M.copy(S.binormals[Q]).multiplyScalar(oe.y),w.copy(_[Q]).add(x).add(M),Ue(w.x,w.y,w.z)):Ue(oe.x,oe.y,u/h*Q)}for(let Q=m-1;Q>=0;Q--){let he=Q/m,oe=f*Math.cos(he*Math.PI/2),Te=p*Math.sin(he*Math.PI/2)+b;for(let ge=0,je=B.length;ge<je;ge++){let Ne=X(B[ge],V[ge],Te);Ue(Ne.x,Ne.y,u+oe)}for(let ge=0,je=P.length;ge<je;ge++){let Ne=P[ge];re=$[ge];for(let rt=0,ct=Ne.length;rt<ct;rt++){let ft=X(Ne[rt],re[rt],Te);y?Ue(ft.x,ft.y+_[h-1].y,_[h-1].x+oe):Ue(ft.x,ft.y,u+oe)}}}Ee(),Fe();function Ee(){let Q=n.length/3;if(d){let he=0,oe=O*he;for(let Te=0;Te<K;Te++){let ge=ze[Te];Mt(ge[2]+oe,ge[1]+oe,ge[0]+oe)}he=h+m*2,oe=O*he;for(let Te=0;Te<K;Te++){let ge=ze[Te];Mt(ge[0]+oe,ge[1]+oe,ge[2]+oe)}}else{for(let he=0;he<K;he++){let oe=ze[he];Mt(oe[2],oe[1],oe[0])}for(let he=0;he<K;he++){let oe=ze[he];Mt(oe[0]+O*h,oe[1]+O*h,oe[2]+O*h)}}i.addGroup(Q,n.length/3-Q,0)}function Fe(){let Q=n.length/3,he=0;ve(B,he),he+=B.length;for(let oe=0,Te=P.length;oe<Te;oe++){let ge=P[oe];ve(ge,he),he+=ge.length}i.addGroup(Q,n.length/3-Q,1)}function ve(Q,he){let oe=Q.length;for(;--oe>=0;){let Te=oe,ge=oe-1;ge<0&&(ge=Q.length-1);for(let je=0,Ne=h+m*2;je<Ne;je++){let rt=O*je,ct=O*(je+1),ft=he+Te+rt,k=he+ge+rt,Ut=he+ge+ct,at=he+Te+ct;Oe(ft,k,Ut,at)}}}function Ue(Q,he,oe){l.push(Q),l.push(he),l.push(oe)}function Mt(Q,he,oe){et(Q),et(he),et(oe);let Te=n.length/3,ge=v.generateTopUV(i,n,Te-3,Te-2,Te-1);ut(ge[0]),ut(ge[1]),ut(ge[2])}function Oe(Q,he,oe,Te){et(Q),et(he),et(Te),et(he),et(oe),et(Te);let ge=n.length/3,je=v.generateSideWallUV(i,n,ge-6,ge-3,ge-2,ge-1);ut(je[0]),ut(je[1]),ut(je[3]),ut(je[1]),ut(je[2]),ut(je[3])}function et(Q){n.push(l[Q*3+0]),n.push(l[Q*3+1]),n.push(l[Q*3+2])}function ut(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return J0(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new el[n.type]().fromJSON(n)),new s(i,e.options)}},Y0={generateTopUV:function(s,e,t,i,n){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[n*3],h=e[n*3+1];return[new se(r,a),new se(o,l),new se(c,h)]},generateSideWallUV:function(s,e,t,i,n,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[n*3],f=e[n*3+1],p=e[n*3+2],b=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new se(a,1-l),new se(c,1-u),new se(d,1-p),new se(b,1-g)]:[new se(o,1-l),new se(h,1-u),new se(f,1-p),new se(m,1-g)]}};function J0(s,e,t){if(t.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ds=class s extends Et{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=$e(n,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new L,d=new se,f=new L,p=new L,b=new L,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,b.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),l.push(f.x,f.y,f.z),b.copy(p)}for(let v=0;v<=t;v++){let _=i+v*h*n,y=Math.sin(_),S=Math.cos(_);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*y,u.y=e[M].y,u.z=e[M].x*S,a.push(u.x,u.y,u.z),d.x=v/t,d.y=M/(e.length-1),o.push(d.x,d.y);let x=l[3*M+0]*y,w=l[3*M+1],C=l[3*M+0]*S;c.push(x,w,C)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let y=_+v*e.length,S=y,M=y+e.length,x=y+e.length+1,w=y+1;r.push(S,M,w),r.push(x,w,M)}this.setIndex(r),this.setAttribute("position",new it(a,3)),this.setAttribute("uv",new it(o,2)),this.setAttribute("normal",new it(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var ui=class s extends Et{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],b=[],m=[];for(let g=0;g<h;g++){let v=g*d-a;for(let _=0;_<c;_++){let y=_*u-r;p.push(y,-v,0),b.push(0,0,1),m.push(_/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let _=v+c*g,y=v+c*(g+1),S=v+1+c*(g+1),M=v+1+c*g;f.push(_,y,M),f.push(y,S,M)}this.setIndex(f),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(b,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ft=class s extends Et{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,f=[],p=[],b=[],m=[];for(let g=0;g<=i;g++){let v=[],_=g/i,y=a+_*o,S=e*Math.cos(y),M=Math.sqrt(e*e-S*S),x=0;g===0&&a===0?x=.5/t:g===i&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let C=w/t,A=n+C*r;u.x=-M*Math.cos(A),u.y=S,u.z=M*Math.sin(A),p.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),m.push(C+x,1-_),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){let _=h[g][v+1],y=h[g][v],S=h[g+1][v],M=h[g+1][v+1];(g!==0||a>0)&&f.push(_,y,M),(g!==i-1||l<Math.PI)&&f.push(y,S,M)}this.setIndex(f),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(b,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var en=class s extends Et{constructor(e=1,t=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=new L,f=new L,p=new L;for(let b=0;b<=i;b++){let m=a+b/i*o;for(let g=0;g<=n;g++){let v=g/n*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/n),u.push(b/i)}}for(let b=1;b<=i;b++)for(let m=1;m<=n;m++){let g=(n+1)*b+m-1,v=(n+1)*(b-1)+m-1,_=(n+1)*(b-1)+m,y=(n+1)*b+m;l.push(g,v,y),l.push(v,_,y)}this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var fs=class s extends Et{constructor(e=new da(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new se,h=new L,u=[],d=[],f=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(f,2));function b(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),v(),g()}function m(_){h=e.getPointAt(_/t,h);let y=a.normals[_],S=a.binormals[_];for(let M=0;M<=n;M++){let x=M/n*Math.PI*2,w=Math.sin(x),C=-Math.cos(x);l.x=C*y.x+w*S.x,l.y=C*y.y+w*S.y,l.z=C*y.z+w*S.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let _=1;_<=t;_++)for(let y=1;y<=n;y++){let S=(n+1)*(_-1)+(y-1),M=(n+1)*_+(y-1),x=(n+1)*_+y,w=(n+1)*(_-1)+y;p.push(S,M,w),p.push(M,x,w)}}function v(){for(let _=0;_<=t;_++)for(let y=0;y<=n;y++)c.x=_/t,c.y=y/n,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new el[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ws(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];if(zf(n))n.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(zf(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();e[t][i]=r}else e[t][i]=n.slice();else e[t][i]=n}}return e}function ti(s){let e={};for(let t=0;t<s.length;t++){let i=ws(s[t]);for(let n in i)e[n]=i[n]}return e}function zf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function $0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function mu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Up={clone:ws,merge:ti},Z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Q0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z0,this.fragmentShader=Q0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ws(e.uniforms),this.uniformsGroups=$0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new Ie().setHex(n.value);break;case"v2":this.uniforms[i].value=new se().fromArray(n.value);break;case"v3":this.uniforms[i].value=new L().fromArray(n.value);break;case"v4":this.uniforms[i].value=new lt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Xe().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Ve().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},il=class extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dt=class extends oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ct=class extends Dt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ti('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ti('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var va=class extends oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=fl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nl=class extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sl=class extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function On(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Wr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function eb(s){function e(n,r){return s[n]-s[r]}let t=s.length,i=new Array(t);for(let n=0;n!==t;++n)i[n]=n;return i.sort(e),i}function Gf(s,e,t){let i=s.length,n=new s.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let l=0;l!==e;++l)n[a++]=s[o+l]}return n}function tb(s,e,t,i){let n=1,r=s[0];for(;r!==void 0&&r[i]===void 0;)r=s[n++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[n++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[n++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=s[n++];while(r!==void 0)}var nn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rl=class extends nn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ch:r=e,o=2*t-i;break;case Ph:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ch:a=e,l=2*i-t;break;case Ph:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(n-t),b=p*p,m=b*p,g=-d*m+2*d*b-d*p,v=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*p+1,_=(-1-f)*m+(1.5+f)*b+.5*p,y=f*m-f*b;for(let S=0;S!==o;++S)r[S]=g*a[h+S]+v*a[c+S]+_*a[l+S]+y*a[u+S];return r}},al=class extends nn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},ol=class extends nn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},ll=class extends nn{interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(n-t),b=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*b+a[l+m]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let b=a[c+p],m=a[l+p],g=f*d+p*2,v=u[g],_=u[g+1],y=e*d+p*2,S=h[y],M=h[y+1],x=nb(i,t,v,S,n);r[p]=Op(x,b,_,M,m)}return r}};function Op(s,e,t,i,n){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*i+s*s*s*n}function ib(s,e,t,i,n){let r=1-s;return 3*r*r*(t-e)+6*r*s*(i-t)+3*s*s*(n-i)}function nb(s,e,t,i,n){let r=(s-e)/(n-e);for(let a=0;a<8;a++){let o=Op(r,e,t,i,n)-s;if(Math.abs(o)<1e-10)break;let l=ib(r,e,t,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var di=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=On(t,this.TimeBufferType),this.values=On(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:On(e.times,Array),values:On(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),Wr(e.settings)&&(i.settings={inTangents:On(e.settings.inTangents,Array),outTangents:On(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ll(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rs:t=this.InterpolantFactoryMethodDiscrete;break;case as:t=this.InterpolantFactoryMethodLinear;break;case Uo:t=this.InterpolantFactoryMethodSmooth;break;case Ah:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return De("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rs;case this.InterpolantFactoryMethodLinear:return as;case this.InterpolantFactoryMethodSmooth:return Uo;case this.InterpolantFactoryMethodBezier:return Ah}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;Wr(this.settings)&&(Hf(this.settings.inTangents,e),Hf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;Wr(this.settings)&&(Vf(this.settings.inTangents,e),Vf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ge("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ge("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&Hg(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Ge("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Uo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let b=t[u+p];if(b!==t[d+p]||b!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,Wr(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Hf(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]+=e}function Vf(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]*=e}di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=as;var wn=class extends di{constructor(e,t,i){super(e,t,i)}};wn.prototype.ValueTypeName="bool";wn.prototype.ValueBufferType=Array;wn.prototype.DefaultInterpolation=rs;wn.prototype.InterpolantFactoryMethodLinear=void 0;wn.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends di{constructor(e,t,i,n){super(e,t,i,n)}};ya.prototype.ValueTypeName="color";var Mn=class extends di{constructor(e,t,i,n){super(e,t,i,n)}};Mn.prototype.ValueTypeName="number";var cl=class extends nn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)gi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Sn=class extends di{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}};Sn.prototype.ValueTypeName="quaternion";Sn.prototype.InterpolantFactoryMethodSmooth=void 0;var Tn=class extends di{constructor(e,t,i){super(e,t,i)}};Tn.prototype.ValueTypeName="string";Tn.prototype.ValueBufferType=Array;Tn.prototype.DefaultInterpolation=rs;Tn.prototype.InterpolantFactoryMethodLinear=void 0;Tn.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends di{constructor(e,t,i,n){super(e,t,i,n)}};Gn.prototype.ValueTypeName="vector";var _a=class{constructor(e="",t=-1,i=[],n=vp){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=Vi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,n=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(rb(i[a]).scale(n));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(di.toJSON(i[r]));return n}static CreateFromMorphTargetSequence(e,t,i,n){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=eb(l);l=Gf(l,1,h),c=Gf(c,1,h),!n&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Mn(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let n={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=n[u];d||(n[u]=d=[]),d.push(c)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,n=e.length;i!==n;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function sb(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Mn;case"vector":case"vector2":case"vector3":case"vector4":return Gn;case"color":return ya;case"quaternion":return Sn;case"bool":case"boolean":return wn;case"string":return Tn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function rb(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=sb(s.type);if(s.times===void 0){let i=[],n=[];tb(s.keys,i,n,"value"),s.times=i,s.values=n}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Wr(s.settings)&&(t.settings={inTangents:On(s.settings.inTangents,Float32Array),outTangents:On(s.settings.outTangents,Float32Array)}),t}var ji={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Wf(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Wf(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Wf(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var hl=class{constructor(e,t,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bp=new hl,sn=class{constructor(e){this.manager=e!==void 0?e:Bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sn.DEFAULT_MATERIAL_NAME="__DEFAULT";var xn={},kh=class extends Error{constructor(e,t){super(e),this.response=t}},ur=class extends sn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ji.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(xn[e]!==void 0){xn[e].push({onLoad:t,onProgress:i,onError:n});return}xn[e]=[],xn[e].push({onLoad:t,onProgress:i,onError:n});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&De("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=xn[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,b=0,m=new ReadableStream({start(g){v();function v(){u.read().then(({done:_,value:y})=>{if(_)g.close();else{b+=y.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:b,total:f});for(let M=0,x=h.length;M<x;M++){let w=h[M];w.onProgress&&w.onProgress(S)}g.enqueue(y),v()}},_=>{g.error(_)})}}});return new Response(m)}else throw new kh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{ji.add(`file:${e}`,c);let h=xn[e];delete xn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=xn[e];if(h===void 0)throw this.manager.itemError(e),c;delete xn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Gs=new WeakMap,ul=class extends sn{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ji.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Gs.get(a);u===void 0&&(u=[],Gs.set(a,u)),u.push({onLoad:t,onError:n})}return a}let o=Ks("img");function l(){h(),t&&t(this);let u=Gs.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Gs.delete(this),r.manager.itemEnd(e)}function c(u){h(),n&&n(u),ji.remove(`image:${e}`);let d=Gs.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Gs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ji.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var wa=class extends sn{constructor(e){super(e)}load(e,t,i,n){let r=new qt,a=new ul(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,n),r}},ps=class extends Tt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ma=class extends ps{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Sh=new Ve,qf=new L,Xf=new L,dr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bn,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;qf.setFromMatrixPosition(e.matrixWorld),t.position.copy(qf),Xf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){Sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Sh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;e.coordinateSystem===js||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},No=new L,ko=new gi,Xi=new L,Sa=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(No,ko,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,ko,Xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let n=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(No,ko,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,ko,Xi.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Un=new L,jf=new se,Kf=new se,Wt=class extends Sa{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return os*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Un.x,Un.y).multiplyScalar(-e/Un.z),Un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Un.x,Un.y).multiplyScalar(-e/Un.z)}getViewSize(e,t){return this.getViewBounds(e,jf,Kf),t.subVectors(Kf,jf)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qr*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fh=class extends dr{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=os*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||n!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=n,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ai=class extends ps{constructor(e,t,i=0,n=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Fh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Uh=class extends dr{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0}},ms=class extends ps{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Uh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},gs=class extends Sa{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Oh=class extends dr{constructor(){super(new gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ta=class extends ps{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Oh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var En=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Th=new WeakMap,Ea=class extends sn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&De("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&De("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ji.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Th.has(a)===!0?(n&&n(Th.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ji.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){n&&n(c),Th.set(l,c),ji.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ji.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Hs=-90,Vs=1,fr=class extends Tt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Wt(Hs,Vs,e,t);n.layers=this.layers,this.add(n);let r=new Wt(Hs,Vs,e,t);r.layers=this.layers,this.add(r);let a=new Wt(Hs,Vs,e,t);a.layers=this.layers,this.add(a);let o=new Wt(Hs,Vs,e,t);o.layers=this.layers,this.add(o);let l=new Wt(Hs,Vs,e,t);l.layers=this.layers,this.add(l);let c=new Wt(Hs,Vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Si)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===js)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},dl=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var gu="\\[\\]\\.:\\/",ab=new RegExp("["+gu+"]","g"),bu="[^"+gu+"]",ob="[^"+gu.replace("\\.","")+"]",lb=/((?:WC+[\/:])*)/.source.replace("WC",bu),cb=/(WCOD+)?/.source.replace("WCOD",ob),hb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bu),ub=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bu),db=new RegExp("^"+lb+cb+hb+ub+"$"),fb=["material","materials","bones","map"],Fo=["__proto__","constructor","prototype"],Bh=class{constructor(e,t,i){let n=i||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},yt=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ab,"")}static parseTrackName(e){let t=db.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);fb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){De("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fo.includes(i)||Fo.includes(t.objectIndex)||Fo.includes(n)||Fo.includes(r)){Ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=Bh;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cM=new Float32Array(1);var zh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=n,this}};function xu(s,e,t,i){let n=pb(i);switch(t){case nu:return s*e;case xr:return s*e/n.components*n.byteLength;case xl:return s*e/n.components*n.byteLength;case Vn:return s*e*2/n.components*n.byteLength;case vl:return s*e*2/n.components*n.byteLength;case su:return s*e*3/n.components*n.byteLength;case Ci:return s*e*4/n.components*n.byteLength;case yl:return s*e*4/n.components*n.byteLength;case La:case Da:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Na:case ka:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case wl:case Sl:return Math.max(s,16)*Math.max(e,8)/4;case _l:case Ml:return Math.max(s,8)*Math.max(e,8)/2;case Tl:case El:case Rl:case Cl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Al:case Fa:case Pl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case kl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Bl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case zl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ql:case Xl:case jl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Kl:case Yl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ua:case Jl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pb(s){switch(s){case fi:case Qh:return{byteLength:1,components:1};case br:case eu:case Hi:return{byteLength:2,components:1};case gl:case bl:return{byteLength:2,components:4};case Gi:case ml:case li:return{byteLength:4,components:1};case tu:case iu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function om(){let s=null,e=!1,t=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function gb(s){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(n);let f=0;for(let p=1;p<d.length;p++){let b=d[f],m=d[p];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,b=d.length;p<b;p++){let m=d[p];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var bb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xb=`#ifdef USE_ALPHAHASH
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
#endif`,vb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_b=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Sb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tb=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Eb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ab=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pb=`#ifdef USE_IRIDESCENCE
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
#endif`,Ib=`#ifdef USE_BUMPMAP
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
#endif`,Lb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Db=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ub=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ob=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,zb=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Gb=`vec3 transformedNormal = objectNormal;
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
#endif`,Hb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xb="gl_FragColor = linearToOutputTexel( gl_FragColor );",jb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Yb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jb=`#ifdef USE_ENVMAP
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
#endif`,$b=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ex=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,sx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ox=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,cx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,px=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,mx=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,gx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_x=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ex=`#if defined( USE_POINTS_UV )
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
#endif`,Ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Px=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lx=`#ifdef USE_MORPHTARGETS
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
#endif`,Dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,kx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ox=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bx=`#ifdef USE_NORMALMAP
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
#endif`,zx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Xx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Qx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,ev=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,tv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,iv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nv=`#ifdef USE_SKINNING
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
#endif`,sv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rv=`#ifdef USE_SKINNING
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
#endif`,av=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ov=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hv=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,uv=`#ifdef USE_TRANSMISSION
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
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,mv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bv=`uniform sampler2D t2D;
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
}`,xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_v=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`#include <common>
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
}`,Mv=`#if DEPTH_PACKING == 3200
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
}`,Sv=`#define DISTANCE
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
}`,Tv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Av=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rv=`uniform float scale;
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
}`,Cv=`uniform vec3 diffuse;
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
}`,Pv=`#include <common>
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Lv=`#define LAMBERT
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
}`,Dv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Nv=`#define MATCAP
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
}`,kv=`#define MATCAP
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
}`,Fv=`#define NORMAL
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
}`,Uv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ov=`#define PHONG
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
}`,Bv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,zv=`#define STANDARD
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
}`,Gv=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Hv=`#define TOON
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
}`,Vv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Wv=`uniform float size;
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
}`,qv=`uniform vec3 diffuse;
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
}`,Xv=`#include <common>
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
}`,jv=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Kv=`uniform float rotation;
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
}`,Yv=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:bb,alphahash_pars_fragment:xb,alphamap_fragment:vb,alphamap_pars_fragment:yb,alphatest_fragment:_b,alphatest_pars_fragment:wb,aomap_fragment:Mb,aomap_pars_fragment:Sb,batching_pars_vertex:Tb,batching_vertex:Eb,begin_vertex:Ab,beginnormal_vertex:Rb,bsdfs:Cb,iridescence_fragment:Pb,bumpmap_pars_fragment:Ib,clipping_planes_fragment:Lb,clipping_planes_pars_fragment:Db,clipping_planes_pars_vertex:Nb,clipping_planes_vertex:kb,color_fragment:Fb,color_pars_fragment:Ub,color_pars_vertex:Ob,color_vertex:Bb,common:zb,defaultnormal_vertex:Gb,displacementmap_pars_vertex:Hb,displacementmap_vertex:Vb,emissivemap_fragment:Wb,emissivemap_pars_fragment:qb,colorspace_fragment:Xb,colorspace_pars_fragment:jb,envmap_fragment:Kb,envmap_common_pars_fragment:Yb,envmap_pars_fragment:Jb,envmap_pars_vertex:$b,envmap_physical_pars_fragment:lx,envmap_vertex:Zb,fog_vertex:Qb,fog_pars_vertex:ex,fog_fragment:tx,fog_pars_fragment:ix,gradientmap_pars_fragment:nx,lightmap_pars_fragment:sx,lights_lambert_fragment:rx,lights_lambert_pars_fragment:ax,lights_pars_begin:ox,lights_toon_fragment:cx,lights_toon_pars_fragment:hx,lights_phong_fragment:ux,lights_phong_pars_fragment:dx,lights_physical_fragment:fx,lights_physical_pars_fragment:px,lights_fragment_begin:mx,lights_fragment_maps:gx,lights_fragment_end:bx,lightprobes_pars_fragment:xx,logdepthbuf_fragment:vx,logdepthbuf_pars_fragment:yx,logdepthbuf_pars_vertex:_x,logdepthbuf_vertex:wx,map_fragment:Mx,map_pars_fragment:Sx,map_particle_fragment:Tx,map_particle_pars_fragment:Ex,metalnessmap_fragment:Ax,metalnessmap_pars_fragment:Rx,morphinstance_vertex:Cx,morphcolor_vertex:Px,morphnormal_vertex:Ix,morphtarget_pars_vertex:Lx,morphtarget_vertex:Dx,normal_fragment_begin:Nx,normal_fragment_maps:kx,normal_pars_fragment:Fx,normal_pars_vertex:Ux,normal_vertex:Ox,normalmap_pars_fragment:Bx,clearcoat_normal_fragment_begin:zx,clearcoat_normal_fragment_maps:Gx,clearcoat_pars_fragment:Hx,iridescence_pars_fragment:Vx,opaque_fragment:Wx,packing:qx,premultiplied_alpha_fragment:Xx,project_vertex:jx,dithering_fragment:Kx,dithering_pars_fragment:Yx,roughnessmap_fragment:Jx,roughnessmap_pars_fragment:$x,shadowmap_pars_fragment:Zx,shadowmap_pars_vertex:Qx,shadowmap_vertex:ev,shadowmask_pars_fragment:tv,skinbase_vertex:iv,skinning_pars_vertex:nv,skinning_vertex:sv,skinnormal_vertex:rv,specularmap_fragment:av,specularmap_pars_fragment:ov,tonemapping_fragment:lv,tonemapping_pars_fragment:cv,transmission_fragment:hv,transmission_pars_fragment:uv,uv_pars_fragment:dv,uv_pars_vertex:fv,uv_vertex:pv,worldpos_vertex:mv,background_vert:gv,background_frag:bv,backgroundCube_vert:xv,backgroundCube_frag:vv,cube_vert:yv,cube_frag:_v,depth_vert:wv,depth_frag:Mv,distance_vert:Sv,distance_frag:Tv,equirect_vert:Ev,equirect_frag:Av,linedashed_vert:Rv,linedashed_frag:Cv,meshbasic_vert:Pv,meshbasic_frag:Iv,meshlambert_vert:Lv,meshlambert_frag:Dv,meshmatcap_vert:Nv,meshmatcap_frag:kv,meshnormal_vert:Fv,meshnormal_frag:Uv,meshphong_vert:Ov,meshphong_frag:Bv,meshphysical_vert:zv,meshphysical_frag:Gv,meshtoon_vert:Hv,meshtoon_frag:Vv,points_vert:Wv,points_frag:qv,shadow_vert:Xv,shadow_frag:jv,sprite_vert:Kv,sprite_frag:Yv},Va=class extends bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new ra(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Qi(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xt,blending:xs});r.uniforms.tEquirect.value=t;let a=new Se(n,r),o=t.minFilter;return t.minFilter===an&&(t.minFilter=kt),new fr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}},ec=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new fr(1,10,null),this._boxMesh=new Se(new Qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===An||e.mapping===Hn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tc(s,e,t){return new Va(s,{minFilter:an,generateMipmaps:e,type:Hi,colorSpace:ai,depthBuffer:t})}function wr(s,e,t){return new tn({name:s,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:Xt,blending:xs,depthTest:!1,depthWrite:!1})}function zp(s){return wr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Gp(s){return wr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Jv=256,Hp=256,$v=512,_u=class{constructor(e){this._cubeMapGenerator=new ec(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let n=t*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(za(6/r),16),Jv),o=Math.min(2*a,Hp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=tc(a,!1,!1),i.texture.minFilter=kt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Zv());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===An||e.mapping===Hn?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(za(n),Hp),$v);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Zv(){return wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var we={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},cn={basic:{uniforms:ti([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:ti([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:ti([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:ti([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:ti([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:ti([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:ti([we.points,we.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:ti([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:ti([we.common,we.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:ti([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:ti([we.sprite,we.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:ti([we.common,we.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:ti([we.lights,we.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};cn.physical={uniforms:ti([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var Zl={r:0,b:0,g:0},Qv=new Ve,lm=new Xe;lm.set(-1,0,0,0,1,0,0,0,1);function ey(s,e,t,i,n,r){let a=new Ie(0),o=n===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function b(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let x=M.mapping;(x===An||x===Hn||x===Ca||x===Pa)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(S):M=e.get(M)}return M}function m(S){let M=S.background,x=f.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(S,x));let w=S.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==w){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new _u(s)),x.renderTarget=p.fromTexture(M,w,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function g(S){let M=!1,x=b(S);x===null?_(a,o):x&&x.isColor&&(_(x,1),M=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(S,M){let x=b(M);x&&x.isCubeTexture?(c===void 0&&(c=new Se(new Qi(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:ws(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lm),c.material.toneMapped=tt.getTransfer(x.colorSpace)!==mt,(h!==x||u!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Se(new ui(2,2),new tn({name:"BackgroundMaterial",uniforms:ws(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=tt.getTransfer(x.colorSpace)!==mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function _(S,M){S.getRGB(Zl,mu(s)),t.buffers.color.setClear(Zl.r,Zl.g,Zl.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),o=M,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,_(a,o)},render:g,addToRenderList:v,dispose:y}}function ty(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(P,U,I,F,B){let X=!1,O=u(P,F,I,U);r!==O&&(r=O,c(r.object)),X=f(P,F,I,B),X&&p(P,F,I,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(P,U,I,F),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function u(P,U,I,F){let B=F.wireframe===!0,X=i[U.id];X===void 0&&(X={},i[U.id]=X);let O=P.isInstancedMesh===!0?P.id:0,q=X[O];q===void 0&&(q={},X[O]=q);let V=q[I.id];V===void 0&&(V={},q[I.id]=V);let $=V[B];return $===void 0&&($=d(l()),V[B]=$),$}function d(P){let U=[],I=[],F=[];for(let B=0;B<t;B++)U[B]=0,I[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:F,object:P,attributes:{},index:null}}function f(P,U,I,F){let B=r.attributes,X=U.attributes,O=0,q=I.getAttributes();for(let V in q)if(q[V].location>=0){let re=B[V],de=X[V];if(de===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(de=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(de=P.instanceColor)),re===void 0||re.attribute!==de||de&&re.data!==de.data)return!0;O++}return r.attributesNum!==O||r.index!==F}function p(P,U,I,F){let B={},X=U.attributes,O=0,q=I.getAttributes();for(let V in q)if(q[V].location>=0){let re=X[V];re===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(re=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(re=P.instanceColor));let de={};de.attribute=re,re&&re.data&&(de.data=re.data),B[V]=de,O++}r.attributes=B,r.attributesNum=O,r.index=F}function b(){let P=r.newAttributes;for(let U=0,I=P.length;U<I;U++)P[U]=0}function m(P){g(P,0)}function g(P,U){let I=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;I[P]=1,F[P]===0&&(s.enableVertexAttribArray(P),F[P]=1),B[P]!==U&&(s.vertexAttribDivisor(P,U),B[P]=U)}function v(){let P=r.newAttributes,U=r.enabledAttributes;for(let I=0,F=U.length;I<F;I++)U[I]!==P[I]&&(s.disableVertexAttribArray(I),U[I]=0)}function _(P,U,I,F,B,X,O){O===!0?s.vertexAttribIPointer(P,U,I,B,X):s.vertexAttribPointer(P,U,I,F,B,X)}function y(P,U,I,F){b();let B=F.attributes,X=I.getAttributes(),O=U.defaultAttributeValues;for(let q in X){let V=X[q];if(V.location>=0){let $=B[q];if($===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),$!==void 0){let re=$.normalized,de=$.itemSize,ze=e.get($);if(ze===void 0)continue;let K=ze.buffer,xe=ze.type,Ee=ze.bytesPerElement,Fe=xe===s.INT||xe===s.UNSIGNED_INT||$.gpuType===ml;if($.isInterleavedBufferAttribute){let ve=$.data,Ue=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Mt=$.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Oe=0;Oe<V.locationSize;Oe++)g(V.location+Oe,ve.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Oe=0;Oe<V.locationSize;Oe++)m(V.location+Oe);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Oe=0;Oe<V.locationSize;Oe++)_(V.location+Oe,de/V.locationSize,xe,re,Ue*Ee,(Mt+de/V.locationSize*Oe)*Ee,Fe)}else{if($.isInstancedBufferAttribute){for(let ve=0;ve<V.locationSize;ve++)g(V.location+ve,$.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ve=0;ve<V.locationSize;ve++)m(V.location+ve);s.bindBuffer(s.ARRAY_BUFFER,K);for(let ve=0;ve<V.locationSize;ve++)_(V.location+ve,de/V.locationSize,xe,re,de*Ee,de/V.locationSize*ve*Ee,Fe)}}else if(O!==void 0){let re=O[q];if(re!==void 0)switch(re.length){case 2:s.vertexAttrib2fv(V.location,re);break;case 3:s.vertexAttrib3fv(V.location,re);break;case 4:s.vertexAttrib4fv(V.location,re);break;default:s.vertexAttrib1fv(V.location,re)}}}}v()}function S(){C();for(let P in i){let U=i[P];for(let I in U){let F=U[I];for(let B in F){let X=F[B];for(let O in X)h(X[O].object),delete X[O];delete F[B]}}delete i[P]}}function M(P){if(i[P.id]===void 0)return;let U=i[P.id];for(let I in U){let F=U[I];for(let B in F){let X=F[B];for(let O in X)h(X[O].object),delete X[O];delete F[B]}}delete i[P.id]}function x(P){for(let U in i){let I=i[U];for(let F in I){let B=I[F];if(B[P.id]===void 0)continue;let X=B[P.id];for(let O in X)h(X[O].object),delete X[O];delete B[P.id]}}}function w(P){for(let U in i){let I=i[U],F=P.isInstancedMesh===!0?P.id:0,B=I[F];if(B!==void 0){for(let X in B){let O=B[X];for(let q in O)h(O[q].object),delete O[q];delete B[X]}delete I[F],Object.keys(I).length===0&&delete i[U]}}}function C(){A(),a=!0,r!==n&&(r=n,c(r.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:m,disableUnusedAttributes:v}}function iy(s,e,t){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ny(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==Ci&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==fi&&x!==li&&!w&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(De("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,maxSamples:S,samples:M}}function sy(s){let e=this,t=null,i=0,n=!1,r=!1,a=new Bi,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!n||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,_=v*4,y=g.clippingState||null;l.value=y,y=h(p,d,_,f);for(let S=0;S!==_;++S)y[S]=t[S];g.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=l.value,p!==!0||m===null){let g=f+b*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,y=f;_!==b;++_,y+=4)a.copy(u[_]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var Vp=256,ry=3,ay=20,cm=256,hm=16,oy=3,ly=new L,cy=new Ie,_r=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ec(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,r={}){let{size:a=256,position:o=ly}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(cy));let m=new fr(i,n,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vp,za(e))}_fromTexture(e,t){e.mapping===An||e.mapping===Hn?this._setSize(e.image.length===0?Vp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=tc(e,!1,!1),i=Math.log2(e)-ry;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=tc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hy(),this._integrationMaterial=uy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/hm);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-oy)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(cm*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dy());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),n.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function hy(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function uy(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function dy(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ay}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function fy(s){let e=new WeakMap,t=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ca||f===Pa)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let b=new Va(p.height);return b.fromEquirectangularTexture(s,d),e.set(d,b),d.addEventListener("dispose",c),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Ca||f===Pa,b=f===An||f===Hn;if(p||b){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new _r(s)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||b&&v&&l(v)?(i===null&&(i=new _r(s)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Ca?d.mapping=An:f===Pa&&(d.mapping=Hn),d}function l(d){let f=0,p=6;for(let b=0;b<p;b++)d[b]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function py(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=s.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Ti("WebGLRenderer: "+i+" extension not supported."),n}}}function my(s,e,t,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let b=r.get(p);b&&(e.remove(b),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,b){return n[b.id]!==void 0||(b.addEventListener("dispose",o),n[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(p){let b=p.attributes;for(let m in b)e.update(b[m],s.ARRAY_BUFFER)}function u(p){let b=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=b!==null?b.count:m.count-1,_=m.count>=65535?er:Qs,y=new _(Math.ceil(v/3)*6,1),S=y.array;if(b!==null){let x=b.array;g=b.version;for(let w=0,C=0;w<v;w+=3){let A=x[w+0],P=x[w+1],U=x[w+2];S[C++]=A,S[C++]=P,S[C++]=P,S[C++]=U,S[C++]=U,S[C++]=A}}else{g=m.version;for(let x=0,w=0;x<v;x+=3){let C=x+0,A=x+1,P=x+2;S[w++]=C,S[w++]=A,S[w++]=A,S[w++]=P,S[w++]=P,S[w++]=C}}y.version=g;let M=r.get(p);M&&e.remove(M),r.set(p,y)}function d(p){let b=r.get(p);if(b){let m=p.index;m!==null&&b.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in n){let b=n[p].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function gy(s,e,t){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let b=0;for(let m=0;m<f;m++)b+=d[m];t.update(b,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function by(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Ge("WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function xy(s,e,t){let i=new WeakMap,n=new lt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let C=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),b===!0&&(_=3);let y=o.attributes.position.count*_,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*S*4*u),x=new $r(M,y,S,u);x.type=li,x.needsUpdate=!0;let w=_*4;for(let A=0;A<u;A++){let P=m[A],U=g[A],I=v[A],F=y*S*4*A;for(let B=0;B<P.count;B++){let X=B*w;f===!0&&(n.fromBufferAttribute(P,B),M[F+X+0]=n.x,M[F+X+1]=n.y,M[F+X+2]=n.z,M[F+X+3]=0),p===!0&&(n.fromBufferAttribute(U,B),M[F+X+4]=n.x,M[F+X+5]=n.y,M[F+X+6]=n.z,M[F+X+7]=0),b===!0&&(n.fromBufferAttribute(I,B),M[F+X+8]=n.x,M[F+X+9]=n.y,M[F+X+10]=n.z,M[F+X+11]=I.itemSize===4?n.w:1)}}d={count:u,texture:x,size:new se(y,S)},i.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function vy(s,e,t,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var yy={[Xh]:"LINEAR_TONE_MAPPING",[jh]:"REINHARD_TONE_MAPPING",[Kh]:"CINEON_TONE_MAPPING",[Yh]:"ACES_FILMIC_TONE_MAPPING",[$h]:"AGX_TONE_MAPPING",[Ra]:"NEUTRAL_TONE_MAPPING",[Jh]:"CUSTOM_TONE_MAPPING"};function _y(s,e,t,i,n,r){let a=new bi(e,t,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Et;h.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new it([0,2,0,0,2,0],2));let u=new il({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Se(h,u),f=new gs(-1,1,1,-1,0,1),p=null,b=null,m=!1,g,v=null,_=[],y=!1,S=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let w=0;w<_.length;w++){let C=_[w];C.setSize&&C.setSize(M,x)}},this.setEffects=function(M){_=M,y=_.length>0&&_[0].isRenderPass===!0;let x=a.width,w=a.height;_.length>0&&o===null&&(o=new bi(x,w,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),l=new bi(x,w,{type:Hi,depthBuffer:!1,stencilBuffer:!1}));let C=n===!0&&_.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new _n(x,w),r===!0&&(c.format=on,c.type=ys)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<_.length;A++){let P=_[A];P.setSize&&P.setSize(x,w),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,x){if(m||M.toneMapping===rn&&_.length===0)return!1;if(v=x,x!==null){let w=x.width,C=x.height;(a.width!==w||a.height!==C)&&this.setSize(w,C)}return y===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=rn,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=g,m=!0;let x=performance.now(),w=(x-S)/1e3;S=x;let C=a,A=o;for(let P=0;P<_.length;P++){let U=_[P];U.enabled!==!1&&(U.render(M,A,C,w),U.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(p!==M.outputColorSpace||b!==M.toneMapping){p=M.outputColorSpace,b=M.toneMapping,u.defines={},tt.getTransfer(p)===mt&&(u.defines.SRGB_TRANSFER="");let P=yy[b];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(v),M.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var um=new qt,dm=new _n(1,1),fm=new aa(1),pm=new $r,mm=new $s,gm=new ra,Wp=[],qp=[],Xp=new Float32Array(16),jp=new Float32Array(9),Kp=new Float32Array(4);function Mr(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=Wp[n];if(r===void 0&&(r=new Float32Array(n),Wp[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function jt(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function Kt(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function nc(s,e){let t=qp[e];t===void 0&&(t=new Int32Array(e),qp[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function wy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function My(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2fv(this.addr,e),Kt(t,e)}}function Sy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;s.uniform3fv(this.addr,e),Kt(t,e)}}function Ty(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4fv(this.addr,e),Kt(t,e)}}function Ey(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,i))return;Kp.set(i),s.uniformMatrix2fv(this.addr,!1,Kp),Kt(t,i)}}function Ay(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,i))return;jp.set(i),s.uniformMatrix3fv(this.addr,!1,jp),Kt(t,i)}}function Ry(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,i))return;Xp.set(i),s.uniformMatrix4fv(this.addr,!1,Xp),Kt(t,i)}}function Cy(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Py(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2iv(this.addr,e),Kt(t,e)}}function Iy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;s.uniform3iv(this.addr,e),Kt(t,e)}}function Ly(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4iv(this.addr,e),Kt(t,e)}}function Dy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Ny(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2uiv(this.addr,e),Kt(t,e)}}function ky(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;s.uniform3uiv(this.addr,e),Kt(t,e)}}function Fy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4uiv(this.addr,e),Kt(t,e)}}function sc(s){return s.version===0&&(s.compareFunction=lu,s.needsUpdate=!0),s}function Uy(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=sc(dm):r=um,t.setTexture2D(e||r,n)}function Oy(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||mm,n)}function By(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=sc(fm):r=gm,t.setTextureCube(e||r,n)}function zy(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||pm,n)}function Gy(s){switch(s){case 5126:return wy;case 35664:return My;case 35665:return Sy;case 35666:return Ty;case 35674:return Ey;case 35675:return Ay;case 35676:return Ry;case 5124:case 35670:return Cy;case 35667:case 35671:return Py;case 35668:case 35672:return Iy;case 35669:case 35673:return Ly;case 5125:return Dy;case 36294:return Ny;case 36295:return ky;case 36296:return Fy;case 35678:case 36198:case 36298:case 36306:case 35682:return Uy;case 35679:case 36299:case 36307:return Oy;case 35680:case 36300:case 36308:case 36293:return By;case 36289:case 36303:case 36311:case 36292:return zy}}function Hy(s,e){s.uniform1fv(this.addr,e)}function Vy(s,e){let t=Mr(e,this.size,2);s.uniform2fv(this.addr,t)}function Wy(s,e){let t=Mr(e,this.size,3);s.uniform3fv(this.addr,t)}function qy(s,e){let t=Mr(e,this.size,4);s.uniform4fv(this.addr,t)}function Xy(s,e){let t=Mr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function jy(s,e){let t=Mr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Ky(s,e){let t=Mr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Yy(s,e){s.uniform1iv(this.addr,e)}function Jy(s,e){s.uniform2iv(this.addr,e)}function $y(s,e){s.uniform3iv(this.addr,e)}function Zy(s,e){s.uniform4iv(this.addr,e)}function Qy(s,e){s.uniform1uiv(this.addr,e)}function e_(s,e){s.uniform2uiv(this.addr,e)}function t_(s,e){s.uniform3uiv(this.addr,e)}function i_(s,e){s.uniform4uiv(this.addr,e)}function n_(s,e,t){let i=this.cache,n=e.length,r=nc(t,n);jt(i,r)||(s.uniform1iv(this.addr,r),Kt(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=sc(dm):a=um;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||a,r[o])}function s_(s,e,t){let i=this.cache,n=e.length,r=nc(t,n);jt(i,r)||(s.uniform1iv(this.addr,r),Kt(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||mm,r[a])}function r_(s,e,t){let i=this.cache,n=e.length,r=nc(t,n);jt(i,r)||(s.uniform1iv(this.addr,r),Kt(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=sc(fm):a=gm;for(let o=0;o!==n;++o)t.setTextureCube(e[o]||a,r[o])}function a_(s,e,t){let i=this.cache,n=e.length,r=nc(t,n);jt(i,r)||(s.uniform1iv(this.addr,r),Kt(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||pm,r[a])}function o_(s){switch(s){case 5126:return Hy;case 35664:return Vy;case 35665:return Wy;case 35666:return qy;case 35674:return Xy;case 35675:return jy;case 35676:return Ky;case 5124:case 35670:return Yy;case 35667:case 35671:return Jy;case 35668:case 35672:return $y;case 35669:case 35673:return Zy;case 5125:return Qy;case 36294:return e_;case 36295:return t_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return a_}}var wu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Gy(t.type)}},Mu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o_(t.type)}},Su=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(e,t[o.id],i)}}},vu=/(\w+)(\])?(\[|\.)?/g;function Yp(s,e){s.seq.push(e),s.map[e.id]=e}function l_(s,e,t){let i=s.name,n=i.length;for(vu.lastIndex=0;;){let r=vu.exec(i),a=vu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Yp(t,c===void 0?new wu(o,s,e):new Mu(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Su(o),Yp(t,u)),t=u}}}var yr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);l_(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function Jp(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var c_=37297,h_=0;function u_(s,e){let t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var $p=new Xe;function d_(s){tt._getMatrix($p,tt.workingColorSpace,s);let e=`mat3( ${$p.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(s)){case Yr:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Zp(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+u_(s.getShaderSource(e),o)}else return r}function f_(s,e){let t=d_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var p_={[Xh]:"Linear",[jh]:"Reinhard",[Kh]:"Cineon",[Yh]:"ACESFilmic",[$h]:"AgX",[Ra]:"Neutral",[Jh]:"Custom"};function m_(s,e){let t=p_[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ql=new L;function g_(){tt.getLuminanceCoefficients(Ql);let s=Ql.x.toFixed(4),e=Ql.y.toFixed(4),t=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)}function x_(s){let e=[];for(let t in s){let i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function v_(s,e){let t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(e,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Ha(s){return s!==""}function Qp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function em(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(s){return s.replace(y_,__)}function __(s,e){let t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Tu(t)}var w_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tm(s){return s.replace(w_,M_)}function M_(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function im(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var S_={[bs]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function T_(s){return S_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var E_={[Hn]:"ENVMAP_MODE_REFRACTION"};function A_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":E_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var R_={[fl]:"ENVMAP_BLENDING_MULTIPLY",[gp]:"ENVMAP_BLENDING_MIX",[bp]:"ENVMAP_BLENDING_ADD"};function C_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":R_[s.combine]||"ENVMAP_BLENDING_NONE"}function P_(s,e,t,i){let n=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=T_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=A_(t),u=C_(t),d=b_(t),f=x_(r),p=n.createProgram(),b,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ha).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ha).join(`
`),m.length>0&&(m+=`
`)):(b=[im(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),m=[im(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rn?"#define TONE_MAPPING":"",t.toneMapping!==rn?Qe.tonemapping_pars_fragment:"",t.toneMapping!==rn?m_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,f_("linearToOutputTexel",t.outputColorSpace),g_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ha).join(`
`)),a=Tu(a),a=Qp(a,t),a=em(a,t),o=Tu(o),o=Qp(o,t),o=em(o,t),a=tm(a),o=tm(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+b+a,_=g+m+o,y=Jp(n,n.VERTEX_SHADER,v),S=Jp(n,n.FRAGMENT_SHADER,_);n.attachShader(p,y),n.attachShader(p,S),t.index0AttributeName!==void 0?n.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function M(A){if(s.debug.checkShaderErrors){let P=n.getProgramInfoLog(p)||"",U=n.getShaderInfoLog(y)||"",I=n.getShaderInfoLog(S)||"",F=P.trim(),B=U.trim(),X=I.trim(),O=!0,q=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,y,S);else{let V=Zp(n,y,"vertex"),$=Zp(n,S,"fragment");Ge("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+V+`
`+$)}else F!==""?De("WebGLProgram: Program Info Log:",F):(B===""||X==="")&&(q=!1);q&&(A.diagnostics={runnable:O,programLog:F,vertexShader:{log:B,prefix:b},fragmentShader:{log:X,prefix:m}})}n.deleteShader(y),n.deleteShader(S),x=new yr(n,p),w=v_(n,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(p,c_)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=h_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=S,this}var I_=0,Eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Au(e),t.set(e,i)),i}},Au=class{constructor(e){this.id=I_++,this.code=e,this.usedTimes=0}};function L_(s){return s===Vn||s===Fa||s===Ua}function D_(s,e,t,i,n,r){let a=new Zr,o=new Eu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,w,C,A,P,U){let I=A.fog,F=P.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=e.get(x.envMap||B,X),q=d[x.type],V=i.precision;x.precision!==null&&(V=i.getMaxPrecision(x.precision),V!==x.precision&&De("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let $=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,re=$!==void 0?$.length:0,de=0;F.morphAttributes.position!==void 0&&(de=1),F.morphAttributes.normal!==void 0&&(de=2),F.morphAttributes.color!==void 0&&(de=3);let ze,K,xe,Ee;if(q){let _e=cn[q];ze=_e.vertexShader,K=_e.fragmentShader}else{ze=x.vertexShader,K=x.fragmentShader;let _e=o.getVertexShaderStage(x),Ze=o.getFragmentShaderStage(x);o.update(x,_e,Ze),xe=_e.id,Ee=Ze.id}let Fe=s.getRenderTarget(),ve=s.state.buffers.depth.getReversed(),Ue=P.isInstancedMesh===!0,Mt=P.isBatchedMesh===!0,Oe=!!x.map,et=!!x.matcap,ut=!!O,Q=ut&&O.isPMREMTexture===!0,he=!!x.aoMap,oe=!!x.lightMap,Te=!!x.bumpMap&&x.wireframe===!1,ge=!!x.normalMap,je=!!x.displacementMap,Ne=!!x.emissiveMap,rt=!!x.metalnessMap,ct=!!x.roughnessMap,ft=x.anisotropy>0,k=x.clearcoat>0,Ut=x.diffuseRoughness>0,at=x.dispersion>0,xt=x.retroreflectivity>0,le=x.iridescence>0,It=x.sheen>0,Be=x.transmission>0,qe=ft&&!!x.anisotropyMap,R=k&&!!x.clearcoatMap,T=k&&!!x.clearcoatNormalMap,z=k&&!!x.clearcoatRoughnessMap,te=Ut&&!!x.diffuseRoughnessMap,Z=le&&!!x.iridescenceMap,ce=le&&!!x.iridescenceThicknessMap,fe=It&&!!x.sheenColorMap,Y=It&&!!x.sheenRoughnessMap,J=!!x.specularMap,ue=!!x.specularColorMap,Ae=!!x.specularIntensityMap,D=Be&&!!x.transmissionMap,j=Be&&!!x.thicknessMap,ie=!!x.gradientMap,ae=!!x.alphaMap,be=x.alphaTest>0,ye=!!x.alphaHash,He=!!x.extensions,ne=rn;x.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(ne=s.toneMapping);let Je=Q?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Le={shaderID:q,shaderType:x.type,shaderName:x.name,vertexShader:ze,fragmentShader:K,defines:x.defines,customVertexShaderID:xe,customFragmentShaderID:Ee,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:Mt,batchingColor:Mt&&P._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&P.instanceColor!==null,instancingMorph:Ue&&P.morphTexture!==null,outputColorSpace:Fe===null?s.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Oe,matcap:et,envMap:ut,envMapMode:ut&&O.mapping,envMapPMREM:Q,envMapMaxLod:Q?Je.length-1:null,envMapSize:Q?Je[0].width:null,aoMap:he,lightMap:oe,bumpMap:Te,normalMap:ge,displacementMap:je,emissiveMap:Ne,normalMapObjectSpace:ge&&x.normalMapType===_p,normalMapTangentSpace:ge&&x.normalMapType===Ba,packedNormalMap:ge&&x.normalMapType===Ba&&L_(x.normalMap.format),metalnessMap:rt,roughnessMap:ct,anisotropy:ft,anisotropyMap:qe,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:z,diffuseRoughness:Ut,diffuseRoughnessMap:te,dispersion:at,retroreflection:xt,iridescence:le,iridescenceMap:Z,iridescenceThicknessMap:ce,sheen:It,sheenColorMap:fe,sheenRoughnessMap:Y,specularMap:J,specularColorMap:ue,specularIntensityMap:Ae,transmission:Be,transmissionMap:D,thicknessMap:j,gradientMap:ie,opaque:x.transparent===!1&&x.blending===mr&&x.alphaToCoverage===!1,alphaMap:ae,alphaTest:be,alphaHash:ye,combine:x.combine,mapUv:Oe&&f(x.map.channel),aoMapUv:he&&f(x.aoMap.channel),lightMapUv:oe&&f(x.lightMap.channel),bumpMapUv:Te&&f(x.bumpMap.channel),normalMapUv:ge&&f(x.normalMap.channel),displacementMapUv:je&&f(x.displacementMap.channel),emissiveMapUv:Ne&&f(x.emissiveMap.channel),metalnessMapUv:rt&&f(x.metalnessMap.channel),roughnessMapUv:ct&&f(x.roughnessMap.channel),anisotropyMapUv:qe&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(x.sheenRoughnessMap.channel),specularMapUv:J&&f(x.specularMap.channel),specularColorMapUv:ue&&f(x.specularColorMap.channel),specularIntensityMapUv:Ae&&f(x.specularIntensityMap.channel),transmissionMapUv:D&&f(x.transmissionMap.channel),thicknessMapUv:j&&f(x.thicknessMap.channel),alphaMapUv:ae&&f(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ge||ft),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(Oe||ae),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&ge===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:de,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:ne,decodeVideoTexture:Oe&&x.map.isVideoTexture===!0&&tt.getTransfer(x.map.colorSpace)===mt,decodeVideoTextureEmissive:Ne&&x.emissiveMap.isVideoTexture===!0&&tt.getTransfer(x.emissiveMap.colorSpace)===mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Gt,flipSided:x.side===Xt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:He&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&x.extensions.multiDraw===!0||Mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function b(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)w.push(C),w.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(w,x),g(w,x)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let w=d[x.type],C;if(w){let A=cn[w];C=Up.clone(A.uniforms)}else C=x.uniforms;return C}function _(x,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new P_(s,w,x,n),c.push(C),h.set(w,C)),C}function y(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:v,acquireProgram:_,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:M}}function N_(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function k_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function nm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function sm(){let s=[],e=0,t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,b,m,g){let v=s[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:m,group:g},s[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=b,v.renderOrder=d.renderOrder,v.z=m,v.group=g),e++,v}function l(d,f,p,b,m,g,v){v.reversedDepth===!0&&(m=-m);let _=o(d,f,p,b,m,g);p.transmission>0?i.push(_):p.transparent===!0?n.push(_):t.push(_)}function c(d,f,p,b,m,g){let v=o(d,f,p,b,m,g);p.transmission>0?i.unshift(v):p.transparent===!0?n.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||k_),i.length>1&&i.sort(f||nm),n.length>1&&n.sort(f||nm)}function u(){for(let d=e,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function F_(){let s=new WeakMap;function e(i,n){let r=s.get(i),a;return r===void 0?(a=new sm,s.set(i,[a])):n>=r.length?(a=new sm,r.push(a)):a=r[n],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function U_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ie};break;case"SpotLight":t={position:new L,direction:new L,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function O_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var B_=0;function z_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function G_(s){let e=new U_,t=O_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new L,r=new Ve,a=new Ve;function o(c){let h=0,u=0,d=0,f=0,p=0,b=0,m=0,g=0,v=0,_=0,y=0,S=0,M=0,x=0,w=0,C=0;c.sort(z_);for(let P=0,U=c.length;P<U;P++){let I=c[P],F=I.color,B=I.intensity,X=I.distance,O=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Vn?O=I.shadow.map.texture:O=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=F.r*B,u+=F.g*B,d+=F.b*B;else if(I.isSunLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,$=t.get(I);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[p]=$,i.sunShadowMap[p]=O;let re=V.getViewportCount();for(let de=0;de<re;de++)i.sunShadowMatrix[b+de]=V.getMatrix(de),i.sunShadowCascade[b+de]=V._cascadeData[de];b+=re,p++}i.sun[f]=q,f++}else if(I.isDirectionalLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,$=t.get(I);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,i.directionalShadow[m]=$,i.directionalShadowMap[m]=O,i.directionalShadowMatrix[m]=I.shadow.matrix,S++}i.directional[m]=q,m++}else if(I.isSpotLight){let q=e.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(F).multiplyScalar(B),q.distance=X,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,i.spot[v]=q;let V=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,V.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[v]=V.matrix,I.castShadow){let $=t.get(I);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,i.spotShadow[v]=$,i.spotShadowMap[v]=O,x++}v++}else if(I.isRectAreaLight){let q=e.get(I);q.color.copy(F).multiplyScalar(B),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),i.rectArea[_]=q,_++}else if(I.isPointLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let V=I.shadow,$=t.get(I);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,$.shadowCameraNear=V.camera.near,$.shadowCameraFar=V.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=I.shadow.matrix,M++}i.point[g]=q,g++}else if(I.isHemisphereLight){let q=e.get(I);q.skyColor.copy(I.color).multiplyScalar(B),q.groundColor.copy(I.groundColor).multiplyScalar(B),i.hemi[y]=q,y++}}_>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==_||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==S||A.numPointShadows!==M||A.numSpotShadows!==x||A.numSpotMaps!==w)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=_,i.point.length=g,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-C,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=C,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=v,A.rectAreaLength=_,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=S,A.numPointShadows=M,A.numSpotShadows=x,A.numSpotMaps=w,i.version=B_++)}function l(c,h){let u=0,d=0,f=0,p=0,b=0,m=0,g=h.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){let y=c[v];if(y.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(g),d++}else if(y.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let S=i.rectArea[b];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),b++}else if(y.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function rm(s){let e=new G_(s),t=[],i=[],n=[];function r(u){h.camera=u,t.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function H_(s){let e=new WeakMap;function t(n,r=0){let a=e.get(n),o;return a===void 0?(o=new rm(s),e.set(n,[o])):r>=a.length?(o=new rm(s),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var V_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,q_=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],X_=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],am=new Ve,Ga=new L,yu=new L;function j_(s,e,t){let i=new Bn,n=new se,r=new se,a=new lt,o=new nl,l=new sl,c={},h=t.maxTextureSize,u={[Ri]:Xt,[Xt]:Ri,[Gt]:Gt},d=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:V_,fragmentShader:W_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Et;p.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Se(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bs;let g=this.type;this.render=function(M,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===$f&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bs);let C=s.getRenderTarget(),A=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),U=s.state;U.setBlending(xs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=g!==this.type;I&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(B=>B.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,B=M.length;F<B;F++){let X=M[F],O=X.shadow;if(O===void 0){De("WebGLShadowMap:",X,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);let q=O.getFrameExtents();n.multiply(q),r.copy(O.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/q.x),n.x=r.x*q.x,O.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/q.y),n.y=r.y*q.y,O.mapSize.y=r.y));let V=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=V,O.map===null||I===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===pr){if(X.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new bi(n.x,n.y,{format:Vn,type:Hi,minFilter:kt,magFilter:kt,generateMipmaps:!1}),O.map.texture.name=X.name+".shadowMap",O.map.depthTexture=new _n(n.x,n.y,li),O.map.depthTexture.name=X.name+".shadowMapDepth",O.map.depthTexture.format=Yi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=wt,O.map.depthTexture.magFilter=wt}else X.isPointLight?(O.map=new Va(n.x),O.map.depthTexture=new aa(n.x,Gi)):(O.map=new bi(n.x,n.y),O.map.depthTexture=new _n(n.x,n.y,Gi)),O.map.depthTexture.name=X.name+".shadowMap",O.map.depthTexture.format=Yi,this.type===bs?(O.map.depthTexture.compareFunction=V?ou:au,O.map.depthTexture.minFilter=kt,O.map.depthTexture.magFilter=kt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=wt,O.map.depthTexture.magFilter=wt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==n.x||O.map.height!==n.y)&&O.map.setSize(n.x,n.y);let $=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();X.isPointLight!==!0&&O.updateMatrices(X,w);let re=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:w.layers;for(let de=0;de<$;de++){let ze=O.getCamera(de);if(X.isPointLight){let K=O.camera,xe=O.matrix,Ee=X.distance||K.far;Ee!==K.far&&(K.far=Ee,K.updateProjectionMatrix()),Ga.setFromMatrixPosition(X.matrixWorld),K.position.copy(Ga),yu.copy(K.position),yu.add(q_[de]),K.up.copy(X_[de]),K.lookAt(yu),K.updateMatrixWorld(),xe.makeTranslation(-Ga.x,-Ga.y,-Ga.z),am.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O._frustum.setFromProjectionMatrix(am,K.coordinateSystem,K.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,de),s.clear();else{de===0&&(s.setRenderTarget(O.map),s.clear());let K=O.getViewport(de);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),U.viewport(a)}i=O.getFrustum(de),y(x,w,ze,X,re,this.type)}O.isPointLightShadow!==!0&&this.type===pr&&v(O,w),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(C,A,P)};function v(M,x){let w=e.update(b);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new bi(n.x,n.y,{format:Vn,type:Hi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(x,null,w,d,b,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(x,null,w,f,b,null)}function _(M,x,w,C){let A=null,P=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)A=P;else if(A=w.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=A.uuid,I=x.uuid,F=c[U];F===void 0&&(F={},c[U]=F);let B=F[I];B===void 0&&(B=A.clone(),F[I]=B,x.addEventListener("dispose",S)),A=B}if(A.visible=x.visible,A.wireframe=x.wireframe,C===pr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=s.properties.get(A);U.light=w}return A}function y(M,x,w,C,A,P){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===pr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let F=e.update(M),B=M.material;if(Array.isArray(B)){let X=F.groups;for(let O=0,q=X.length;O<q;O++){let V=X[O],$=B[V.materialIndex];if($&&$.visible){let re=_(M,$,C,P);M.onBeforeShadow(s,M,x,w,F,re,V),s.renderBufferDirect(w,null,F,re,M,V),M.onAfterShadow(s,M,x,w,F,re,V)}}}else if(B.visible){let X=_(M,B,C,P);M.onBeforeShadow(s,M,x,w,F,X,null),s.renderBufferDirect(w,null,F,X,M,null),M.onAfterShadow(s,M,x,w,F,X,null)}}let I=M.children;for(let F=0,B=I.length;F<B;F++)y(I[F],x,w,C,A,P)}function S(M){M.target.removeEventListener("dispose",S);for(let w in c){let C=c[w],A=M.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function K_(s,e){function t(){let D=!1,j=new lt,ie=null,ae=new lt(0,0,0,0);return{setMask:function(be){ie!==be&&!D&&(s.colorMask(be,be,be,be),ie=be)},setLocked:function(be){D=be},setClear:function(be,ye,He,ne,Je){Je===!0&&(be*=ne,ye*=ne,He*=ne),j.set(be,ye,He,ne),ae.equals(j)===!1&&(s.clearColor(be,ye,He,ne),ae.copy(j))},reset:function(){D=!1,ie=null,ae.set(-1,0,0,0)}}}function i(){let D=!1,j=!1,ie=null,ae=null,be=null;return{setReversed:function(ye){if(j!==ye){let He=e.get("EXT_clip_control");ye?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),j=ye;let ne=be;be=null,this.setClear(ne)}},getReversed:function(){return j},setTest:function(ye){ye?ve(s.DEPTH_TEST):Ue(s.DEPTH_TEST)},setMask:function(ye){ie!==ye&&!D&&(s.depthMask(ye),ie=ye)},setFunc:function(ye){if(j&&(ye=Ip[ye]),ae!==ye){switch(ye){case Bo:s.depthFunc(s.NEVER);break;case zo:s.depthFunc(s.ALWAYS);break;case Go:s.depthFunc(s.LESS);break;case qs:s.depthFunc(s.LEQUAL);break;case Ho:s.depthFunc(s.EQUAL);break;case Vo:s.depthFunc(s.GEQUAL);break;case Wo:s.depthFunc(s.GREATER);break;case qo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ae=ye}},setLocked:function(ye){D=ye},setClear:function(ye){be!==ye&&(be=ye,j&&(ye=1-ye),s.clearDepth(ye))},reset:function(){D=!1,ie=null,ae=null,be=null,j=!1}}}function n(){let D=!1,j=null,ie=null,ae=null,be=null,ye=null,He=null,ne=null,Je=null;return{setTest:function(Le){D||(Le?ve(s.STENCIL_TEST):Ue(s.STENCIL_TEST))},setMask:function(Le){j!==Le&&!D&&(s.stencilMask(Le),j=Le)},setFunc:function(Le,_e,Ze){(ie!==Le||ae!==_e||be!==Ze)&&(s.stencilFunc(Le,_e,Ze),ie=Le,ae=_e,be=Ze)},setOp:function(Le,_e,Ze){(ye!==Le||He!==_e||ne!==Ze)&&(s.stencilOp(Le,_e,Ze),ye=Le,He=_e,ne=Ze)},setLocked:function(Le){D=Le},setClear:function(Le){Je!==Le&&(s.clearStencil(Le),Je=Le)},reset:function(){D=!1,j=null,ie=null,ae=null,be=null,ye=null,He=null,ne=null,Je=null}}}let r=new t,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],b=null,m=!1,g=null,v=null,_=null,y=null,S=null,M=null,x=null,w=new Ie(0,0,0),C=0,A=!1,P=null,U=null,I=null,F=null,B=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,q=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=q>=1):V.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=q>=2);let $=null,re={},de=s.getParameter(s.SCISSOR_BOX),ze=s.getParameter(s.VIEWPORT),K=new lt().fromArray(de),xe=new lt().fromArray(ze);function Ee(D,j,ie,ae){let be=new Uint8Array(4),ye=s.createTexture();s.bindTexture(D,ye),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let He=0;He<ie;He++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(j,0,s.RGBA,1,1,ae,0,s.RGBA,s.UNSIGNED_BYTE,be):s.texImage2D(j+He,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,be);return ye}let Fe={};Fe[s.TEXTURE_2D]=Ee(s.TEXTURE_2D,s.TEXTURE_2D,1),Fe[s.TEXTURE_CUBE_MAP]=Ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[s.TEXTURE_2D_ARRAY]=Ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Fe[s.TEXTURE_3D]=Ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(s.DEPTH_TEST),a.setFunc(qs),ge(!1),je(Gh),ve(s.CULL_FACE),oe(xs);function ve(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Ue(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Mt(D,j){return D===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===j&&d[s.READ_FRAMEBUFFER]===j?!1:(s.bindFramebuffer(s.FRAMEBUFFER,j),d[s.DRAW_FRAMEBUFFER]=j,d[s.READ_FRAMEBUFFER]=j,!0):d[D]===j?!1:(s.bindFramebuffer(D,j),d[D]=j,!0)}function Oe(D){return D===s.FRAMEBUFFER&&(D=s.DRAW_FRAMEBUFFER),d[D]||null}function et(D,j){let ie=p,ae=!1;if(D){ie=f.get(j),ie===void 0&&(ie=[],f.set(j,ie));let be=D.textures;if(ie.length!==be.length||ie[0]!==s.COLOR_ATTACHMENT0){for(let ye=0,He=be.length;ye<He;ye++)ie[ye]=s.COLOR_ATTACHMENT0+ye;ie.length=be.length,ae=!0}}else ie[0]!==s.BACK&&(ie[0]=s.BACK,ae=!0);ae&&s.drawBuffers(ie)}function ut(D){return b!==D?(s.useProgram(D),b=D,!0):!1}let Q={[vs]:s.FUNC_ADD,[Qf]:s.FUNC_SUBTRACT,[ep]:s.FUNC_REVERSE_SUBTRACT};Q[tp]=s.MIN,Q[ip]=s.MAX;let he={[np]:s.ZERO,[sp]:s.ONE,[rp]:s.SRC_COLOR,[Wh]:s.SRC_ALPHA,[up]:s.SRC_ALPHA_SATURATE,[cp]:s.DST_COLOR,[op]:s.DST_ALPHA,[ap]:s.ONE_MINUS_SRC_COLOR,[qh]:s.ONE_MINUS_SRC_ALPHA,[hp]:s.ONE_MINUS_DST_COLOR,[lp]:s.ONE_MINUS_DST_ALPHA,[dp]:s.CONSTANT_COLOR,[fp]:s.ONE_MINUS_CONSTANT_COLOR,[pp]:s.CONSTANT_ALPHA,[mp]:s.ONE_MINUS_CONSTANT_ALPHA};function oe(D,j,ie,ae,be,ye,He,ne,Je,Le){if(D===xs){m===!0&&(Ue(s.BLEND),m=!1);return}if(m===!1&&(ve(s.BLEND),m=!0),D!==Zf){if(D!==g||Le!==A){if((v!==vs||S!==vs)&&(s.blendEquation(s.FUNC_ADD),v=vs,S=vs),Le)switch(D){case mr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Aa:s.blendFunc(s.ONE,s.ONE);break;case Hh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Vh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ge("WebGLState: Invalid blending: ",D);break}else switch(D){case mr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Aa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Hh:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vh:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",D);break}_=null,y=null,M=null,x=null,w.set(0,0,0),C=0,g=D,A=Le}return}be=be||j,ye=ye||ie,He=He||ae,(j!==v||be!==S)&&(s.blendEquationSeparate(Q[j],Q[be]),v=j,S=be),(ie!==_||ae!==y||ye!==M||He!==x)&&(s.blendFuncSeparate(he[ie],he[ae],he[ye],he[He]),_=ie,y=ae,M=ye,x=He),(ne.equals(w)===!1||Je!==C)&&(s.blendColor(ne.r,ne.g,ne.b,Je),w.copy(ne),C=Je),g=D,A=!1}function Te(D,j){D.side===Gt?Ue(s.CULL_FACE):ve(s.CULL_FACE);let ie=D.side===Xt;j&&(ie=!ie),ge(ie),D.blending===mr&&D.transparent===!1?oe(xs):oe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ae=D.stencilWrite;o.setTest(ae),ae&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),rt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ve(s.SAMPLE_ALPHA_TO_COVERAGE):Ue(s.SAMPLE_ALPHA_TO_COVERAGE)}function ge(D){P!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),P=D)}function je(D){D!==Yf?(ve(s.CULL_FACE),D!==U&&(D===Gh?s.cullFace(s.BACK):D===Jf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ue(s.CULL_FACE),U=D}function Ne(D){D!==I&&(O&&s.lineWidth(D),I=D)}function rt(D,j,ie){D?(ve(s.POLYGON_OFFSET_FILL),(F!==j||B!==ie)&&(F=j,B=ie,a.getReversed()&&(j=-j,ie=-ie),s.polygonOffset(j,ie))):Ue(s.POLYGON_OFFSET_FILL)}function ct(D){D?ve(s.SCISSOR_TEST):Ue(s.SCISSOR_TEST)}function ft(D){D===void 0&&(D=s.TEXTURE0+X-1),$!==D&&(s.activeTexture(D),$=D)}function k(D,j,ie){ie===void 0&&($===null?ie=s.TEXTURE0+X-1:ie=$);let ae=re[ie];ae===void 0&&(ae={type:void 0,texture:void 0},re[ie]=ae),(ae.type!==D||ae.texture!==j)&&($!==ie&&(s.activeTexture(ie),$=ie),s.bindTexture(D,j||Fe[D]),ae.type=D,ae.texture=j)}function Ut(){let D=re[$];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function at(){try{s.compressedTexImage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function xt(){try{s.compressedTexImage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function le(){try{s.texSubImage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function It(){try{s.texSubImage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function Be(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function qe(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function R(){try{s.texStorage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function T(){try{s.texStorage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function z(){try{s.texImage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function te(){try{s.texImage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function Z(D){return u[D]!==void 0?u[D]:s.getParameter(D)}function ce(D,j){u[D]!==j&&(s.pixelStorei(D,j),u[D]=j)}function fe(D){K.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function Y(D){xe.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),xe.copy(D))}function J(D,j){let ie=c.get(j);ie===void 0&&(ie=new WeakMap,c.set(j,ie));let ae=ie.get(D);ae===void 0&&(ae=s.getUniformBlockIndex(j,D.name),s.uniformBlockBinding(j,ae,ae),ie.set(D,ae))}function ue(D,j,ie){let be=c.get(j).get(D);l[be]!==ie&&(s.bindBufferBase(s.UNIFORM_BUFFER,be,ie),l[be]=ie)}function Ae(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,re={},d={},l={},f=new WeakMap,p=[],b=null,m=!1,g=null,v=null,_=null,y=null,S=null,M=null,x=null,w=new Ie(0,0,0),C=0,A=!1,P=null,U=null,I=null,F=null,B=null,K.set(0,0,s.canvas.width,s.canvas.height),xe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:Ue,bindFramebuffer:Mt,getBoundFramebuffer:Oe,drawBuffers:et,useProgram:ut,setBlending:oe,setMaterial:Te,setFlipSided:ge,setCullFace:je,setLineWidth:Ne,setPolygonOffset:rt,setScissorTest:ct,activeTexture:ft,bindTexture:k,unbindTexture:Ut,compressedTexImage2D:at,compressedTexImage3D:xt,texImage2D:z,texImage3D:te,pixelStorei:ce,getParameter:Z,updateUBOMapping:J,uniformBlockBinding:ue,texStorage2D:R,texStorage3D:T,texSubImage2D:le,texSubImage3D:It,compressedTexSubImage2D:Be,compressedTexSubImage3D:qe,scissor:fe,viewport:Y,reset:Ae}}function Y_(s,e,t,i,n,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,b=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return m?new OffscreenCanvas(R,T):Ks("canvas")}function v(R,T,z){let te=1,Z=qe(R);if((Z.width>z||Z.height>z)&&(te=z/Math.max(Z.width,Z.height)),te<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ce=Math.floor(te*Z.width),fe=Math.floor(te*Z.height);d===void 0&&(d=g(ce,fe));let Y=T?g(ce,fe):d;return Y.width=ce,Y.height=fe,Y.getContext("2d").drawImage(R,0,0,ce,fe),De("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+ce+"x"+fe+")."),Y}else return"data"in R&&De("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),R;return R}function _(R){return R.type===li&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){s.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(R,T,z,te,Z,ce=!1){if(R!==null){if(s[R]!==void 0)return s[R];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let fe;te&&(fe=e.get("EXT_texture_norm16"),fe||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=T;if(T===s.RED&&(z===s.FLOAT&&(Y=s.R32F),z===s.HALF_FLOAT&&(Y=s.R16F),z===s.UNSIGNED_BYTE&&(Y=s.R8),z===s.UNSIGNED_SHORT&&fe&&(Y=fe.R16_EXT),z===s.SHORT&&fe&&(Y=fe.R16_SNORM_EXT)),T===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(Y=s.R8UI),z===s.UNSIGNED_SHORT&&(Y=s.R16UI),z===s.UNSIGNED_INT&&(Y=s.R32UI),z===s.BYTE&&(Y=s.R8I),z===s.SHORT&&(Y=s.R16I),z===s.INT&&(Y=s.R32I)),T===s.RG&&(z===s.FLOAT&&(Y=s.RG32F),z===s.HALF_FLOAT&&(Y=s.RG16F),z===s.UNSIGNED_BYTE&&(Y=s.RG8),z===s.UNSIGNED_SHORT&&fe&&(Y=fe.RG16_EXT),z===s.SHORT&&fe&&(Y=fe.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(Y=s.RG8UI),z===s.UNSIGNED_SHORT&&(Y=s.RG16UI),z===s.UNSIGNED_INT&&(Y=s.RG32UI),z===s.BYTE&&(Y=s.RG8I),z===s.SHORT&&(Y=s.RG16I),z===s.INT&&(Y=s.RG32I)),T===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),z===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),z===s.UNSIGNED_INT&&(Y=s.RGB32UI),z===s.BYTE&&(Y=s.RGB8I),z===s.SHORT&&(Y=s.RGB16I),z===s.INT&&(Y=s.RGB32I)),T===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),z===s.UNSIGNED_INT&&(Y=s.RGBA32UI),z===s.BYTE&&(Y=s.RGBA8I),z===s.SHORT&&(Y=s.RGBA16I),z===s.INT&&(Y=s.RGBA32I)),T===s.RGB&&(z===s.UNSIGNED_SHORT&&fe&&(Y=fe.RGB16_EXT),z===s.SHORT&&fe&&(Y=fe.RGB16_SNORM_EXT),z===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),T===s.RGBA){let J=ce?Yr:tt.getTransfer(Z);z===s.FLOAT&&(Y=s.RGBA32F),z===s.HALF_FLOAT&&(Y=s.RGBA16F),z===s.UNSIGNED_BYTE&&(Y=J===mt?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT&&fe&&(Y=fe.RGBA16_EXT),z===s.SHORT&&fe&&(Y=fe.RGBA16_SNORM_EXT),z===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(R,T){let z;return R?T===null||T===Gi||T===ys?z=s.DEPTH24_STENCIL8:T===li?z=s.DEPTH32F_STENCIL8:T===br&&(z=s.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Gi||T===ys?z=s.DEPTH_COMPONENT24:T===li?z=s.DEPTH_COMPONENT32F:T===br&&(z=s.DEPTH_COMPONENT16),z}function w(R,T){return _(R)===!0||R.isFramebufferTexture&&R.minFilter!==wt&&R.minFilter!==kt?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function C(R){let T=new WeakRef(R);i.get(R).__ref=T,p.add(T),b.register(R,T,T)}function A(R){let T=i.get(R).__ref;T!==void 0&&(p.delete(T),b.unregister(T))}function P(R){I(R.target)}function U(R){F(R.target)}function I(R){R.removeEventListener("dispose",P),A(R),X(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function F(R){R.removeEventListener("dispose",U),A(R),q(R)}function B(){for(let R of p){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):I(T))}p.clear(),u.clear()}function X(R){let T=i.get(R);if(T.__webglInit===void 0)return;let z=R.source,te=f.get(z);if(te){let Z=te[T.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&O(R),Object.keys(te).length===0&&f.delete(z)}i.remove(R)}function O(R){let T=i.get(R);s.deleteTexture(T.__webglTexture);let z=R.source,te=f.get(z);delete te[T.__cacheKey],a.memory.textures--}function q(R){let T=i.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&I(z),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(T.__webglFramebuffer[Z]))for(let ce=0;ce<T.__webglFramebuffer[Z].length;ce++)s.deleteFramebuffer(T.__webglFramebuffer[Z][ce]);else s.deleteFramebuffer(T.__webglFramebuffer[Z]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[Z])}else{if(Array.isArray(T.__webglFramebuffer))for(let Z=0;Z<T.__webglFramebuffer.length;Z++)s.deleteFramebuffer(T.__webglFramebuffer[Z]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Z=0;Z<T.__webglColorRenderbuffer.length;Z++)T.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[Z]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let te=R.textures;for(let Z=0,ce=te.length;Z<ce;Z++){let fe=i.get(te[Z]);fe.__webglTexture&&(s.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove(te[Z])}i.remove(R)}let V=0;function $(){V=0}function re(){return V}function de(R){V=R}function ze(){let R=V;return R>=n.maxTextures&&De("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+n.maxTextures),V+=1,R}function K(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function xe(R,T){let z=i.get(R);if(R.isVideoTexture&&It(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let te=R.image;if(te===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(z,R,T);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+T)}function Ee(R,T){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){oe(z,R,T);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+T)}function Fe(R,T){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){oe(z,R,T);return}t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+T)}function ve(R,T){let z=i.get(R);if(R.version>0&&z.__version!==R.version){Te(z,R,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+T)}let Ue={[Ki]:s.REPEAT,[Mi]:s.CLAMP_TO_EDGE,[Xs]:s.MIRRORED_REPEAT},Mt={[wt]:s.NEAREST,[gr]:s.NEAREST_MIPMAP_NEAREST,[Ia]:s.NEAREST_MIPMAP_LINEAR,[kt]:s.LINEAR,[pl]:s.LINEAR_MIPMAP_NEAREST,[an]:s.LINEAR_MIPMAP_LINEAR},Oe={[Mp]:s.NEVER,[lu]:s.ALWAYS,[Sp]:s.LESS,[au]:s.LEQUAL,[Tp]:s.EQUAL,[ou]:s.GEQUAL,[Ep]:s.GREATER,[Ap]:s.NOTEQUAL};function et(R,T){let z=T.magFilter,te=T.minFilter;if(T.type===li&&T.format!==Yi&&T.format!==on&&e.has("OES_texture_float_linear")===!1&&((z!==wt||te!==wt&&te!==gr)&&Ti("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=wt,te=te!==wt&&te!==kt&&T.mipmaps.length>0?gr:wt),s.texParameteri(R,s.TEXTURE_WRAP_S,Ue[T.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Ue[T.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Ue[T.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Mt[z]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Mt[te]),T.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Oe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===wt||T.minFilter!==Ia&&T.minFilter!==an||T.type===li&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ut(R,T){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",P),C(T));let te=T.source,Z=f.get(te);Z===void 0&&(Z={},f.set(te,Z));let ce=K(T);if(ce!==R.__cacheKey){Z[ce]===void 0&&(Z[ce]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Z[ce].usedTimes++;let fe=Z[R.__cacheKey];fe!==void 0&&(Z[R.__cacheKey].usedTimes--,fe.usedTimes===0&&O(T)),R.__cacheKey=ce,R.__webglTexture=Z[ce].texture}return z}function Q(R,T,z){return Math.floor(Math.floor(R/z)/T)}function he(R,T,z,te){let ce=R.updateRanges;if(ce.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,z,te,T.data);else{ce.sort((Ae,D)=>Ae.start-D.start);let fe=0;for(let Ae=1;Ae<ce.length;Ae++){let D=ce[fe],j=ce[Ae],ie=D.start+D.count,ae=Q(j.start,T.width,4),be=Q(D.start,T.width,4);j.start<=ie+1&&ae===be&&Q(j.start+j.count-1,T.width,4)===ae?D.count=Math.max(D.count,j.start+j.count-D.start):(++fe,ce[fe]=j)}ce.length=fe+1;let Y=t.getParameter(s.UNPACK_ROW_LENGTH),J=t.getParameter(s.UNPACK_SKIP_PIXELS),ue=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Ae=0,D=ce.length;Ae<D;Ae++){let j=ce[Ae],ie=Math.floor(j.start/4),ae=Math.ceil(j.count/4),be=ie%T.width,ye=Math.floor(ie/T.width),He=ae,ne=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,be),t.pixelStorei(s.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(s.TEXTURE_2D,0,be,ye,He,ne,z,te,T.data)}R.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Y),t.pixelStorei(s.UNPACK_SKIP_PIXELS,J),t.pixelStorei(s.UNPACK_SKIP_ROWS,ue)}}function oe(R,T,z){let te=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(te=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(te=s.TEXTURE_3D);let Z=ut(R,T),ce=T.source;t.bindTexture(te,R.__webglTexture,s.TEXTURE0+z);let fe=i.get(ce);if(ce.version!==fe.__version||Z===!0){if(t.activeTexture(s.TEXTURE0+z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ne=tt.getPrimaries(tt.workingColorSpace),Je=T.colorSpace===Rn?null:tt.getPrimaries(T.colorSpace),Le=T.colorSpace===Rn||ne===Je?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let J=v(T.image,!1,n.maxTextureSize);J=Be(T,J);let ue=r.convert(T.format,T.colorSpace),Ae=r.convert(T.type),D=M(T.internalFormat,ue,Ae,T.normalized,T.colorSpace,T.isVideoTexture);et(te,T);let j,ie=T.mipmaps,ae=T.isVideoTexture!==!0,be=fe.__version===void 0||Z===!0,ye=ce.dataReady,He=w(T,J);if(T.isDepthTexture)D=x(T.format===on,T.type),be&&(ae?t.texStorage2D(s.TEXTURE_2D,1,D,J.width,J.height):t.texImage2D(s.TEXTURE_2D,0,D,J.width,J.height,0,ue,Ae,null));else if(T.isDataTexture)if(ie.length>0){ae&&be&&t.texStorage2D(s.TEXTURE_2D,He,D,ie[0].width,ie[0].height);for(let ne=0,Je=ie.length;ne<Je;ne++)j=ie[ne],ae?ye&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,j.width,j.height,ue,Ae,j.data):t.texImage2D(s.TEXTURE_2D,ne,D,j.width,j.height,0,ue,Ae,j.data);T.generateMipmaps=!1}else ae?(be&&t.texStorage2D(s.TEXTURE_2D,He,D,J.width,J.height),ye&&he(T,J,ue,Ae)):t.texImage2D(s.TEXTURE_2D,0,D,J.width,J.height,0,ue,Ae,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ae&&be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,He,D,ie[0].width,ie[0].height,J.depth);for(let ne=0,Je=ie.length;ne<Je;ne++)if(j=ie[ne],T.format!==Ci)if(ue!==null)if(ae){if(ye)if(T.layerUpdates.size>0){let Le=xu(j.width,j.height,T.format,T.type);for(let _e of T.layerUpdates){let Ze=j.data.subarray(_e*Le/j.data.BYTES_PER_ELEMENT,(_e+1)*Le/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,_e,j.width,j.height,1,ue,Ze)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,0,j.width,j.height,J.depth,ue,j.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ne,D,j.width,j.height,J.depth,0,j.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?ye&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,0,j.width,j.height,J.depth,ue,Ae,j.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ne,D,j.width,j.height,J.depth,0,ue,Ae,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ae&&be&&t.texStorage2D(s.TEXTURE_2D,He,D,ie[0].width,ie[0].height);for(let ne=0,Je=ie.length;ne<Je;ne++)j=ie[ne],T.format!==Ci?ue!==null?ae?ye&&t.compressedTexSubImage2D(s.TEXTURE_2D,ne,0,0,j.width,j.height,ue,j.data):t.compressedTexImage2D(s.TEXTURE_2D,ne,D,j.width,j.height,0,j.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?ye&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,j.width,j.height,ue,Ae,j.data):t.texImage2D(s.TEXTURE_2D,ne,D,j.width,j.height,0,ue,Ae,j.data)}else if(T.isDataArrayTexture)if(ae){if(be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,He,D,J.width,J.height,J.depth),ye)if(T.layerUpdates.size>0){let ne=xu(J.width,J.height,T.format,T.type);for(let Je of T.layerUpdates){let Le=J.data.subarray(Je*ne/J.data.BYTES_PER_ELEMENT,(Je+1)*ne/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Je,J.width,J.height,1,ue,Ae,Le)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ue,Ae,J.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,D,J.width,J.height,J.depth,0,ue,Ae,J.data);else if(T.isData3DTexture)ae?(be&&t.texStorage3D(s.TEXTURE_3D,He,D,J.width,J.height,J.depth),ye&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ue,Ae,J.data)):t.texImage3D(s.TEXTURE_3D,0,D,J.width,J.height,J.depth,0,ue,Ae,J.data);else if(T.isFramebufferTexture){if(be)if(ae)t.texStorage2D(s.TEXTURE_2D,He,D,J.width,J.height);else{let ne=J.width,Je=J.height;for(let Le=0;Le<He;Le++)t.texImage2D(s.TEXTURE_2D,Le,D,ne,Je,0,ue,Ae,null),ne>>=1,Je>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ne=s.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==ne){ne.appendChild(J),u.add(T),ne.onpaint=Ze=>{let Ot=Ze.changedElements;for(let Di of u)Ot.includes(Di.image)&&(Di.needsUpdate=!0)},ne.requestPaint();return}let Je;try{Je=ne.getElementImageDefaultSize(J)}catch(Ze){if(Ze.name!=="InvalidStateError")throw Ze;ne.requestPaint();return}let Le=Math.ceil(Je.width),_e=Math.ceil(Je.height);if(Le===0||_e===0)return;(be||R.__width!==Le||R.__height!==_e)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Le,_e,0,s.RGBA,s.UNSIGNED_BYTE,null),R.__width=Le,R.__height=_e),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,J,{width:Le,height:_e}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ie.length>0){if(ae&&be){let ne=qe(ie[0]);t.texStorage2D(s.TEXTURE_2D,He,D,ne.width,ne.height)}for(let ne=0,Je=ie.length;ne<Je;ne++)j=ie[ne],ae?ye&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,ue,Ae,j):t.texImage2D(s.TEXTURE_2D,ne,D,ue,Ae,j);T.generateMipmaps=!1}else if(ae){if(be){let ne=qe(J);t.texStorage2D(s.TEXTURE_2D,He,D,ne.width,ne.height)}ye&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ue,Ae,J)}else t.texImage2D(s.TEXTURE_2D,0,D,ue,Ae,J);_(T)&&T.mipmapsAutoUpdate===!0&&y(te),fe.__version=ce.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Te(R,T,z){if(T.image.length!==6)return;let te=ut(R,T),Z=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+z);let ce=i.get(Z);if(Z.version!==ce.__version||te===!0){t.activeTexture(s.TEXTURE0+z);let fe=tt.getPrimaries(tt.workingColorSpace),Y=T.colorSpace===Rn?null:tt.getPrimaries(T.colorSpace),J=T.colorSpace===Rn||fe===Y?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ue=T.isCompressedTexture||T.image[0].isCompressedTexture,Ae=T.image[0]&&T.image[0].isDataTexture,D=[];for(let _e=0;_e<6;_e++)!ue&&!Ae?D[_e]=v(T.image[_e],!0,n.maxCubemapSize):D[_e]=Ae?T.image[_e].image:T.image[_e],D[_e]=Be(T,D[_e]);let j=D[0],ie=r.convert(T.format,T.colorSpace),ae=r.convert(T.type),be=M(T.internalFormat,ie,ae,T.normalized,T.colorSpace),ye=T.isVideoTexture!==!0,He=ce.__version===void 0||te===!0,ne=Z.dataReady,Je=w(T,j);et(s.TEXTURE_CUBE_MAP,T);let Le;if(T.isDepthTexture){if(be=x(T.format===on,T.type),He)if(ye)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,be,j.width,j.height);else for(let _e=0;_e<6;_e++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,be,j.width,j.height,0,ie,ae,null)}else if(ue){ye&&He&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Je,be,j.width,j.height);for(let _e=0;_e<6;_e++){Le=D[_e].mipmaps;for(let Ze=0;Ze<Le.length;Ze++){let Ot=Le[Ze];T.format!==Ci?ie!==null?ye?ne&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ze,0,0,Ot.width,Ot.height,ie,Ot.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ze,be,Ot.width,Ot.height,0,Ot.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ze,0,0,Ot.width,Ot.height,ie,ae,Ot.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ze,be,Ot.width,Ot.height,0,ie,ae,Ot.data)}}}else{if(Le=T.mipmaps,ye&&He){Le.length>0&&Je++;let _e=qe(D[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Je,be,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Ae){ye?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,D[_e].width,D[_e].height,ie,ae,D[_e].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,be,D[_e].width,D[_e].height,0,ie,ae,D[_e].data);for(let Ze=0;Ze<Le.length;Ze++){let Di=Le[Ze].image[_e].image;ye?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ze+1,0,0,Di.width,Di.height,ie,ae,Di.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ze+1,be,Di.width,Di.height,0,ie,ae,Di.data)}}else{ye?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ie,ae,D[_e]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,be,ie,ae,D[_e]);for(let Ze=0;Ze<Le.length;Ze++){let Ot=Le[Ze];ye?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ze+1,0,0,ie,ae,Ot.image[_e]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ze+1,be,ie,ae,Ot.image[_e])}}}_(T)&&T.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),ce.__version=Z.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ge(R,T,z,te,Z,ce){let fe=r.convert(z.format,z.colorSpace),Y=r.convert(z.type),J=M(z.internalFormat,fe,Y,z.normalized,z.colorSpace),ue=i.get(T),Ae=i.get(z);if(Ae.__renderTarget=T,!ue.__hasExternalTextures){let D=Math.max(1,T.width>>ce),j=Math.max(1,T.height>>ce);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?t.texImage3D(Z,ce,J,D,j,T.depth,0,fe,Y,null):t.texImage2D(Z,ce,J,D,j,0,fe,Y,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),le(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,te,Z,Ae.__webglTexture,0,xt(T)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,te,Z,Ae.__webglTexture,ce),t.bindFramebuffer(s.FRAMEBUFFER,null)}function je(R,T,z){if(s.bindRenderbuffer(s.RENDERBUFFER,R),T.depthBuffer){let te=T.depthTexture,Z=te&&te.isDepthTexture?te.type:null,ce=x(T.stencilBuffer,Z),fe=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;le(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt(T),ce,T.width,T.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt(T),ce,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ce,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,fe,s.RENDERBUFFER,R)}else{let te=T.textures;for(let Z=0;Z<te.length;Z++){let ce=te[Z],fe=r.convert(ce.format,ce.colorSpace),Y=r.convert(ce.type),J=M(ce.internalFormat,fe,Y,ce.normalized,ce.colorSpace);le(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt(T),J,T.width,T.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt(T),J,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,J,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ne(R,T,z){let te=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=i.get(T.depthTexture);Z.__renderTarget=T;let ce=te?T.depthTexture.image[0]:T.depthTexture.image;(!Z.__webglTexture||ce.width!==T.width||ce.height!==T.height)&&(ce.width=T.width,ce.height=T.height,T.depthTexture.needsUpdate=!0),te?ve(T.depthTexture,0):xe(T.depthTexture,0);let fe=Z.__webglTexture,Y=xt(T),J=te?s.TEXTURE_CUBE_MAP_POSITIVE_X+z:s.TEXTURE_2D,ue=T.depthTexture.format===on?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Yi)le(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ue,J,fe,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,ue,J,fe,0);else if(T.depthTexture.format===on)le(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ue,J,fe,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,ue,J,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(R){let T=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let te=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),te){let Z=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,te.removeEventListener("dispose",Z)};te.addEventListener("dispose",Z),T.__depthDisposeCallback=Z}T.__boundDepthTexture=te}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(z)for(let te=0;te<6;te++)Ne(T.__webglFramebuffer[te],R,te);else R.texture.mipmaps.length>0?Ne(T.__webglFramebuffer[0],R,0):Ne(T.__webglFramebuffer,R,0);else if(z){T.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[te]),T.__webglDepthbuffer[te]===void 0)T.__webglDepthbuffer[te]=s.createRenderbuffer(),je(T.__webglDepthbuffer[te],R,!1);else{let Z=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=T.__webglDepthbuffer[te];s.bindRenderbuffer(s.RENDERBUFFER,ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,ce)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),je(T.__webglDepthbuffer,R,!1);else{let Z=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,ce)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ct(R,T,z){let te=i.get(R);T!==void 0&&ge(te.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&rt(R)}function ft(R){let T=R.texture,z=i.get(R),te=i.get(T);R.addEventListener("dispose",U),C(R);let Z=R.textures,ce=R.isWebGLCubeRenderTarget===!0,fe=Z.length>1;if(fe||(te.__webglTexture===void 0&&(te.__webglTexture=s.createTexture()),te.__version=T.version,a.memory.textures++),ce){z.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0){z.__webglFramebuffer[Y]=[];for(let J=0;J<T.mipmaps.length;J++)z.__webglFramebuffer[Y][J]=s.createFramebuffer()}else z.__webglFramebuffer[Y]=s.createFramebuffer()}else{if(T.mipmaps.length>0){z.__webglFramebuffer=[];for(let Y=0;Y<T.mipmaps.length;Y++)z.__webglFramebuffer[Y]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(fe)for(let Y=0,J=Z.length;Y<J;Y++){let ue=i.get(Z[Y]);ue.__webglTexture===void 0&&(ue.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&le(R)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Y=0;Y<Z.length;Y++){let J=Z[Y];z.__webglColorRenderbuffer[Y]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[Y]);let ue=r.convert(J.format,J.colorSpace),Ae=r.convert(J.type),D=M(J.internalFormat,ue,Ae,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),j=xt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,D,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,z.__webglColorRenderbuffer[Y])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),je(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ce){t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture),et(s.TEXTURE_CUBE_MAP,T);for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)ge(z.__webglFramebuffer[Y][J],R,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else ge(z.__webglFramebuffer[Y],R,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);_(T)?y(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let Y=0,J=Z.length;Y<J;Y++){let ue=Z[Y],Ae=i.get(ue),D=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(D=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(D,Ae.__webglTexture),et(D,ue),ge(z.__webglFramebuffer,R,ue,s.COLOR_ATTACHMENT0+Y,D,0),_(ue)&&y(D)}t.unbindTexture()}else{let Y=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Y=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Y,te.__webglTexture),et(Y,T),T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)ge(z.__webglFramebuffer[J],R,T,s.COLOR_ATTACHMENT0,Y,J);else ge(z.__webglFramebuffer,R,T,s.COLOR_ATTACHMENT0,Y,0);_(T)?y(Y):T.mipmaps.length>0&&s.texParameteri(Y,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&rt(R)}function k(R){let T=R.textures;for(let z=0,te=T.length;z<te;z++){let Z=T[z];if(_(Z)&&Z.mipmapsAutoUpdate===!0){let ce=S(R),fe=i.get(Z).__webglTexture;t.bindTexture(ce,fe),y(ce),t.unbindTexture()}}}let Ut=[];function at(R){if(R.samples>0){if(le(R)===!1){let T=R.textures,z=R.width,te=R.height,Z=s.COLOR_BUFFER_BIT,ce=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=i.get(R),Y=T.length>1;if(Y)for(let ue=0;ue<T.length;ue++)t.bindFramebuffer(s.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ue=0;ue<T.length;ue++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),Y){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let Ae=i.get(T[ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ae,0)}s.blitFramebuffer(0,0,z,te,0,0,z,te,Z,s.NEAREST),l===!0&&(Ut.length=0,Ut.push(s.COLOR_ATTACHMENT0+ue),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ut.push(ce),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Y)for(let ue=0;ue<T.length;ue++){t.bindFramebuffer(s.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let Ae=i.get(T[ue]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,Ae,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let T=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function xt(R){return Math.min(n.maxSamples,R.samples)}function le(R){let T=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function It(R){let T=a.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Be(R,T){let z=R.colorSpace,te=R.format,Z=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==ai&&z!==Rn&&(tt.getTransfer(z)===mt?(te!==Ci||Z!==fi)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",z)),T}function qe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=ze,this.resetTextureUnits=$,this.getTextureUnits=re,this.setTextureUnits=de,this.setTexture2D=xe,this.setTexture2DArray=Ee,this.setTexture3D=Fe,this.setTextureCube=ve,this.rebindTextures=ct,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=le,this.dispose=B}function J_(s,e){function t(i,n=Rn){let r,a=tt.getTransfer(n);if(i===fi)return s.UNSIGNED_BYTE;if(i===gl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===bl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===tu)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===iu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qh)return s.BYTE;if(i===eu)return s.SHORT;if(i===br)return s.UNSIGNED_SHORT;if(i===ml)return s.INT;if(i===Gi)return s.UNSIGNED_INT;if(i===li)return s.FLOAT;if(i===Hi)return s.HALF_FLOAT;if(i===nu)return s.ALPHA;if(i===su)return s.RGB;if(i===Ci)return s.RGBA;if(i===Yi)return s.DEPTH_COMPONENT;if(i===on)return s.DEPTH_STENCIL;if(i===xr)return s.RED;if(i===xl)return s.RED_INTEGER;if(i===Vn)return s.RG;if(i===vl)return s.RG_INTEGER;if(i===yl)return s.RGBA_INTEGER;if(i===La||i===Da||i===Na||i===ka)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===La)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===La)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_l||i===wl||i===Ml||i===Sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tl||i===El||i===Al||i===Rl||i===Cl||i===Fa||i===Pl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Tl||i===El)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Al)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Rl)return r.COMPRESSED_R11_EAC;if(i===Cl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Fa)return r.COMPRESSED_RG11_EAC;if(i===Pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Il||i===Ll||i===Dl||i===Nl||i===kl||i===Fl||i===Ul||i===Ol||i===Bl||i===zl||i===Gl||i===Hl||i===Vl||i===Wl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Il)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ll)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ul)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ol)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ql||i===Xl||i===jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ql)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kl||i===Yl||i===Ua||i===Jl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Kl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ys?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}var $_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z_=`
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

}`,Ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new oa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new tn({vertexShader:$_,fragmentShader:Z_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Se(new ui(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cu=class extends Ji{constructor(e,t){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,b=typeof XRWebGLBinding<"u",m=new Ru,g={},v=t.getContextAttributes(),_=null,y=null,S=[],M=[],x=new se,w=null,C=null,A=new Wt;A.viewport=new lt;let P=new Wt;P.viewport=new lt;let U=[A,P],I=new dl,F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let xe=S[K];return xe===void 0&&(xe=new Zs,S[K]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(K){let xe=S[K];return xe===void 0&&(xe=new Zs,S[K]=xe),xe.getGripSpace()},this.getHand=function(K){let xe=S[K];return xe===void 0&&(xe=new Zs,S[K]=xe),xe.getHandSpace()};function X(K){let xe=M.indexOf(K.inputSource);if(xe===-1)return;let Ee=S[xe];Ee!==void 0&&(Ee.update(K.inputSource,K.frame,c||a),Ee.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){n.removeEventListener("select",X),n.removeEventListener("selectstart",X),n.removeEventListener("selectend",X),n.removeEventListener("squeeze",X),n.removeEventListener("squeezestart",X),n.removeEventListener("squeezeend",X),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",q);for(let K=0;K<S.length;K++){let xe=M[K];xe!==null&&(M[K]=null,S[K].disconnect(xe))}F=null,B=null,m.reset();for(let K in g)delete g[K];if(e.setRenderTarget(_),f=null,d=null,u=null,n=null,y=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),C!==null){let K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(K){if(n=K,n!==null){if(_=e.getRenderTarget(),n.addEventListener("select",X),n.addEventListener("selectstart",X),n.addEventListener("selectend",X),n.addEventListener("squeeze",X),n.addEventListener("squeezestart",X),n.addEventListener("squeezeend",X),n.addEventListener("end",O),n.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Fe=null,ve=null;v.depth&&(ve=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=v.stencil?on:Yi,Fe=v.stencil?ys:Gi);let Ue={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ue),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new bi(d.textureWidth,d.textureHeight,{format:Ci,type:fi,depthTexture:new _n(d.textureWidth,d.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,t,Ee),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new bi(f.framebufferWidth,f.framebufferHeight,{format:Ci,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),ze.setContext(n),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(K){for(let xe=0;xe<K.removed.length;xe++){let Ee=K.removed[xe],Fe=M.indexOf(Ee);Fe>=0&&(M[Fe]=null,S[Fe].disconnect(Ee))}for(let xe=0;xe<K.added.length;xe++){let Ee=K.added[xe],Fe=M.indexOf(Ee);if(Fe===-1){for(let Ue=0;Ue<S.length;Ue++)if(Ue>=M.length){M.push(Ee),Fe=Ue;break}else if(M[Ue]===null){M[Ue]=Ee,Fe=Ue;break}if(Fe===-1)break}let ve=S[Fe];ve&&ve.connect(Ee)}}function V(K,xe){xe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(xe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(n===null)return;let xe=K.near,Ee=K.far;m.texture!==null&&(m.depthNear>0&&(xe=m.depthNear),m.depthFar>0&&(Ee=m.depthFar)),I.near=P.near=A.near=xe,I.far=P.far=A.far=Ee,(F!==I.near||B!==I.far)&&(n.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,B=I.far),I.layers.mask=K.layers.mask|6,A.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let Fe=K.parent,ve=I.cameras;V(I,Fe);for(let Ue=0;Ue<ve.length;Ue++)V(ve[Ue],Fe);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),$(K,I,Fe)};function $(K,xe,Ee){Ee===null?K.matrix.copy(xe.matrixWorld):(K.matrix.copy(Ee.matrixWorld),K.matrix.invert(),K.matrix.multiply(xe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(xe.projectionMatrix),K.projectionMatrixInverse.copy(xe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=os*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(K){return g[K]};let re=null;function de(K,xe){if(h=xe.getViewerPose(c||a),p=xe,h!==null){let Ee=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Fe=!1;Ee.length!==I.cameras.length&&(I.cameras.length=0,Fe=!0);for(let Oe=0;Oe<Ee.length;Oe++){let et=Ee[Oe],ut=null;if(f!==null)ut=f.getViewport(et);else{let he=u.getViewSubImage(d,et);ut=he.viewport,Oe===0&&(e.setRenderTargetTextures(y,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(y))}let Q=U[Oe];Q===void 0&&(Q=new Wt,Q.layers.enable(Oe),Q.viewport=new lt,U[Oe]=Q),Q.matrix.fromArray(et.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(et.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ut.x,ut.y,ut.width,ut.height),Oe===0&&(I.matrix.copy(Q.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Fe===!0&&I.cameras.push(Q)}let ve=n.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&b){u=i.getBinding();let Oe=u.getDepthInformation(Ee[0]);Oe&&Oe.isValid&&Oe.texture&&m.init(Oe,n.renderState)}if(ve&&ve.includes("camera-access")&&b){e.state.unbindTexture(),u=i.getBinding();for(let Oe=0;Oe<Ee.length;Oe++){let et=Ee[Oe].camera;if(et){let ut=g[et];ut||(ut=new oa,g[et]=ut);let Q=u.getCameraImage(et);ut.sourceTexture=Q}}}}for(let Ee=0;Ee<S.length;Ee++){let Fe=M[Ee],ve=S[Ee];Fe!==null&&ve!==void 0&&ve.update(Fe,xe,c||a)}re&&re(K,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),p=null}let ze=new om;ze.setAnimationLoop(de),this.setAnimationLoop=function(K){re=K},this.dispose=function(){}}},Q_=new Ve,bm=new Xe;bm.set(-1,0,0,0,1,0,0,0,1);function ew(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,mu(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,v,_,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),b(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Xt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Xt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),_=v.envMap,y=v.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(bm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=_*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function b(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function tw(s,e,t,i){let n={},r={};function a(v,_){let y=_.program;i.uniformBlockBinding(v,y,n[v.id])}function o(v,_){let y=n[v.id];y===void 0&&(p(v),y=l(v),n[v.id]=y,v.addEventListener("dispose",m));let S=_.program;i.updateUBOMapping(v,S);let M=e.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let _=s.createBuffer(),y=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,y,S),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function c(v){let _=n[v.id],y=v.uniforms,S=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let M=0,x=y.length;M<x;M++){let w=y[M];if(Array.isArray(w))for(let C=0,A=w.length;C<A;C++)h(w[C],M,C,S);else h(w,M,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,_,y,S){if(d(v,_,y,S)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let w=0;for(let C=0;C<x.length;C++){let A=x[C],P=b(A,!0);u(A,v.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,v.__data)}}function u(v,_,y){typeof v=="number"||typeof v=="boolean"?_[y]=v:v.isMatrix3?(_[y]=v.elements[0],_[y+1]=v.elements[1],_[y+2]=v.elements[2],_[y+3]=0,_[y+4]=v.elements[3],_[y+5]=v.elements[4],_[y+6]=v.elements[5],_[y+7]=0,_[y+8]=v.elements[6],_[y+9]=v.elements[7],_[y+10]=v.elements[8],_[y+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-y),y):v.toArray(_,y)}function d(v,_,y,S){let M=v.value,x=_+"_"+y;if(Array.isArray(M)){S[x]===void 0&&(S[x]=[]);let w=S[x],C=!1;for(let A=0;A<M.length;A++)f(M[A],w,A)===!0&&(C=!0);return C}return f(M,S,x)}function f(v,_,y){if(_[y]===void 0)return typeof v=="number"||typeof v=="boolean"?_[y]=v:ArrayBuffer.isView(v)?_[y]=v.slice():_[y]=v.clone(),!0;{let S=_[y];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return _[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function p(v){let _=v.uniforms,y=0,S=16;for(let x=0,w=_.length;x<w;x++){let C=Array.isArray(_[x])?_[x]:[_[x]];for(let A=0,P=C.length;A<P;A++){let U=C[A],I=Array.isArray(U.value)?U.value:[U.value],F=Array.isArray(_[x])||Array.isArray(U.value),B=y;for(let O=0,q=I.length;O<q;O++){let V=I[O],$=b(V,F),re=y%S,de=re%$.boundary,ze=re+de;y+=de,ze!==0&&S-ze<$.storage&&(y+=S-ze),O===0&&(B=y),y+=$.storage}let X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((y-B)/Float32Array.BYTES_PER_ELEMENT),U.__offset=B}}let M=y%S;return M>0&&(y+=S-M),v.__size=y,v.__cache={},this}function b(v,_){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):De("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let _=v.target;_.removeEventListener("dispose",m),s.deleteBuffer(n[_.id]),delete n[_.id],delete r[_.id]}function g(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:a,update:o,dispose:g}}var iw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ln=null;function nw(){return ln===null&&(ln=new sr(iw,16,16,Vn,Hi),ln.name="DFG_LUT",ln.minFilter=kt,ln.magFilter=kt,ln.wrapS=Mi,ln.wrapT=Mi,ln.generateMipmaps=!1,ln.needsUpdate=!0),ln}var ic=class{constructor(e={}){let{canvas:t=Rp(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=fi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let b=f,m=new Set([yl,vl,xl]),g=new Set([fi,Gi,br,ys,gl,bl]),v=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,x=[],w=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,U=null,I=null,F=null,B=null;this._outputColorSpace=At;let X=0,O=0,q=null,V=-1,$=null,re=new lt,de=new lt,ze=null,K=new Ie(0),xe=0,Ee=t.width,Fe=t.height,ve=1,Ue=null,Mt=null,Oe=new lt(0,0,Ee,Fe),et=new lt(0,0,Ee,Fe),ut=!1,Q=new Bn,he=new Ko,oe=!1,Te=!1,ge=new Ve,je=new L,Ne=new lt,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function ft(){return q===null?ve:1}let k=i;function Ut(E,N){return t.getContext(E,N)}let at,xt,le,It,Be,qe,R,T,z,te,Z,ce,fe,Y,J,ue,Ae,D,j,ie,ae,be,ye;try{let E={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",_e,!1),k===null){let N="webgl2";if(k=Ut(N,E),k===null)throw Ut(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(E){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Ge("WebGLRenderer: "+E.message),E}function He(){at=new py(k),at.init(),ae=new J_(k,at),xt=new ny(k,at,e,ae),le=new K_(k,at),xt.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),I=k.createFramebuffer(),F=k.createFramebuffer(),B=k.createFramebuffer(),It=new by(k),Be=new N_,qe=new Y_(k,at,le,Be,xt,ae,It),R=new fy(A),T=new gb(k),be=new ty(k,T),z=new my(k,T,It,be),te=new vy(k,z,T,be,It),D=new xy(k,xt,qe),J=new sy(Be),Z=new D_(A,R,at,xt,be,J),ce=new ew(A,Be),fe=new F_,Y=new H_(at),Ae=new ey(A,R,le,te,p,l),ue=new j_(A,te,xt),ye=new tw(k,It,xt,le),j=new iy(k,at,It),ie=new gy(k,at,It),It.programs=Z.programs,A.capabilities=xt,A.extensions=at,A.properties=Be,A.renderLists=fe,A.shadowMap=ue,A.state=le,A.info=It}b!==fi&&(C=new _y(b,t.width,t.height,o,n,r));let ne=new Cu(A,k);this.xr=ne,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=at.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=at.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(E){E===void 0||E===ve||(ve=E,this.setSize(Ee,Fe,!1))},this.getSize=function(E){return E.set(Ee,Fe)},this.setSize=function(E,N,W=!0){if(ne.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=E,Fe=N,t.width=Math.floor(E*ve),t.height=Math.floor(N*ve),W===!0&&(t.style.width=E+"px",t.style.height=N+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(Ee*ve,Fe*ve).floor()},this.setDrawingBufferSize=function(E,N,W){Ee=E,Fe=N,ve=W,t.width=Math.floor(E*W),t.height=Math.floor(N*W),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,N)},this.setEffects=function(E){if(b===fi){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let N=0;N<E.length;N++)if(E[N].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(re)},this.getViewport=function(E){return E.copy(Oe)},this.setViewport=function(E,N,W,G){E.isVector4?Oe.set(E.x,E.y,E.z,E.w):Oe.set(E,N,W,G),le.viewport(re.copy(Oe).multiplyScalar(ft()).round())},this.getScissor=function(E){return E.copy(et)},this.setScissor=function(E,N,W,G){E.isVector4?et.set(E.x,E.y,E.z,E.w):et.set(E,N,W,G),le.scissor(de.copy(et).multiplyScalar(ft()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(E){le.setScissorTest(ut=E)},this.setOpaqueSort=function(E){Ue=E},this.setTransparentSort=function(E){Mt=E},this.getClearColor=function(E){return E.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,W=!0){let G=0;if(E){let H=!1;if(q!==null){let pe=q.texture.format;H=m.has(pe)}if(H){let pe=q.texture.type,Re=g.has(pe),me=Ae.getClearColor(),Me=Ae.getClearAlpha(),ke=me.r,We=me.g,ht=me.b;Re?(v[0]=ke,v[1]=We,v[2]=ht,v[3]=Me,k.clearBufferuiv(k.COLOR,0,v)):(_[0]=ke,_[1]=We,_[2]=ht,_[3]=Me,k.clearBufferiv(k.COLOR,0,_))}else G|=k.COLOR_BUFFER_BIT}N&&(G|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(G|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&k.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),C!==null&&C.dispose(),Ae.dispose(),fe.dispose(),Y.dispose(),qe.dispose(),Be.dispose(),R.dispose(),te.dispose(),z.dispose(),be.dispose(),ye.dispose(),Z.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Vd),ne.removeEventListener("sessionend",Wd),Jn.stop()};function Je(E){E.preventDefault(),Jr("WebGLRenderer: Context Lost."),P=!0}function Le(){Jr("WebGLRenderer: Context Restored."),P=!1;let E=It.autoReset,N=ue.enabled,W=ue.autoUpdate,G=ue.needsUpdate,H=ue.type;He(),It.autoReset=E,ue.enabled=N,ue.autoUpdate=W,ue.needsUpdate=G,ue.type=H}function _e(E){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ze(E){let N=E.target;N.removeEventListener("dispose",Ze),Ot(N)}function Ot(E){Di(E),Be.remove(E)}function Di(E){let N=Be.get(E).programs;N!==void 0&&(N.forEach(function(W){Z.releaseProgram(W)}),(E.isShaderMaterial||E.isNodeMaterial)&&Z.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,W,G,H,pe){N===null&&(N=rt);let Re=H.isMesh&&H.matrixWorld.determinantAffine()<0,me=Ug(E,N,W,G,H);le.setMaterial(G,Re);let Me=W.index,ke=1;if(G.wireframe===!0){if(Me=z.getWireframeAttribute(W),Me===void 0)return;ke=2}let We=W.drawRange,ht=W.attributes.position,Pe=We.start*ke,ot=(We.start+We.count)*ke;pe!==null&&(Pe=Math.max(Pe,pe.start*ke),ot=Math.min(ot,(pe.start+pe.count)*ke)),Me!==null?(Pe=Math.max(Pe,0),ot=Math.min(ot,Me.count)):ht!=null&&(Pe=Math.max(Pe,0),ot=Math.min(ot,ht.count));let Lt=ot-Pe;if(Lt<0||Lt===1/0)return;be.setup(H,G,me,W,Me);let _t,vt=j;if(Me!==null&&(_t=T.get(Me),vt=ie,vt.setIndex(_t)),H.isMesh)G.wireframe===!0?(le.setLineWidth(G.wireframeLinewidth*ft()),vt.setMode(k.LINES)):vt.setMode(k.TRIANGLES);else if(H.isLine){let Jt=G.linewidth;Jt===void 0&&(Jt=1),le.setLineWidth(Jt*ft()),H.isLineSegments?vt.setMode(k.LINES):H.isLineLoop?vt.setMode(k.LINE_LOOP):vt.setMode(k.LINE_STRIP)}else H.isPoints?vt.setMode(k.POINTS):H.isSprite&&vt.setMode(k.TRIANGLES);if(H.isBatchedMesh)if(at.get("WEBGL_multi_draw"))vt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Jt=H._multiDrawStarts,Ce=H._multiDrawCounts,si=H._multiDrawCount,pt=Me?T.get(Me).bytesPerElement:1,$n=Be.get(G).currentProgram.getUniforms();for(let $t=0;$t<si;$t++)$n.setValue(k,"_gl_DrawID",$t),vt.render(Jt[$t]/pt,Ce[$t])}else if(H.isInstancedMesh)vt.renderInstances(Pe,Lt,H.count);else if(W.isInstancedBufferGeometry){let Jt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ce=Math.min(W.instanceCount,Jt);vt.renderInstances(Pe,Lt,Ce)}else vt.render(Pe,Lt)};function Hd(E,N,W,G){U!==null&&E.isNodeMaterial&&U.setObject(G,E),oe===!0&&J.setState(E,W,!1),E.transparent===!0&&E.side===Gt&&E.forceSinglePass===!1?(E.side=Xt,E.needsUpdate=!0,Dr(E,N,G),E.side=Ri,E.needsUpdate=!0,Dr(E,N,G),E.side=Gt):Dr(E,N,G)}this.compile=function(E,N,W=null){W===null&&(W=E),U!==null&&U.renderStart(E,N,W),M=Y.get(W),M.init(N),w.push(M),W.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),E!==W&&E.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),Te=this.localClippingEnabled,oe=J.init(this.clippingPlanes,Te),oe===!0&&J.setGlobalState(this.clippingPlanes,N),U!==null&&ue.render(M.state.shadowsArray,W,N);let G=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let pe=H.material;if(pe)if(Array.isArray(pe))for(let Re=0;Re<pe.length;Re++){let me=pe[Re];Hd(me,W,N,H),G.add(me)}else Hd(pe,W,N,H),G.add(pe)}),M=w.pop(),U!==null&&U.renderEnd(),G},this.compileAsync=function(E,N,W=null){let G=this.compile(E,N,W);return new Promise(H=>{function pe(){if(G.forEach(function(Re){let Me=Be.get(Re).currentProgram;(Me===void 0||Me.isReady())&&G.delete(Re)}),G.size===0){H(E);return}setTimeout(pe,10)}at.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Yc=null;function kg(E){Yc&&Yc(E)}function Vd(){Jn.stop()}function Wd(){Jn.start()}let Jn=new om;Jn.setAnimationLoop(kg),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(E){Yc=E,ne.setAnimationLoop(E),E===null?Jn.stop():Jn.start()},ne.addEventListener("sessionstart",Vd),ne.addEventListener("sessionend",Wd),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(E,N);let W=ne.enabled===!0&&ne.isPresenting===!0,G=C!==null&&(q===null||W)&&C.begin(A,q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(N),N=ne.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,N,q),M=Y.get(E,w.length),M.init(N),M.state.textureUnits=qe.getTextureUnits(),w.push(M),ge.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?he.setFromArrayCamera(N):Q.setFromProjectionMatrix(ge,Si,N.reversedDepth),Te=this.localClippingEnabled,oe=J.init(this.clippingPlanes,Te),S=fe.get(E,x.length),S.init(),x.push(S),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Re=A.xr.getDepthSensingMesh();Re!==null&&Jc(Re,N,-1/0,A.sortObjects)}Jc(E,N,0,A.sortObjects),S.finish(),U!==null&&U.updateLights(M.state.lightsArray),A.sortObjects===!0&&S.sort(Ue,Mt),ct=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,ct&&Ae.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),oe===!0&&J.beginShadows();let H=M.state.shadowsArray;if(ue.render(H,E,N),oe===!0&&J.endShadows(),(G&&C.hasRenderPass())===!1){let Re=S.opaque,me=S.transmissive;if(M.setupLights(),N.isArrayCamera){let Me=N.cameras;if(me.length>0)for(let ke=0,We=Me.length;ke<We;ke++){let ht=Me[ke];Xd(Re,me,E,ht)}ct&&Ae.render(E);for(let ke=0,We=Me.length;ke<We;ke++){let ht=Me[ke];qd(S,E,ht,ht.viewport)}}else me.length>0&&Xd(Re,me,E,N),ct&&Ae.render(E),qd(S,E,N)}q!==null&&O===0&&(qe.updateMultisampleRenderTarget(q),qe.updateRenderTargetMipmap(q)),G&&C.end(A),E.isScene===!0&&E.onAfterRender(A,E,N),be.resetDefaultState(),V=-1,$=null,w.pop(),w.length>0?(M=w[w.length-1],qe.setTextureUnits(M.state.textureUnits),oe===!0&&J.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,U!==null&&U.renderEnd()};function Jc(E,N,W,G){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Re=N.isArrayCamera?he:Q;if(!E.frustumCulled||E.intersectsFrustum(Re)){G&&Ne.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ge);let me=te.update(E),Me=E.material;Me.visible&&S.push(E,me,Me,W,Ne.z,null,N)}}else if(E.isMesh||E.isLine||E.isPoints){let Re=N.isArrayCamera?he:Q;if(!E.frustumCulled||E.intersectsFrustum(Re)){let me=te.update(E),Me=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ne.copy(E.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Ne.copy(me.boundingSphere.center)),Ne.applyMatrix4(E.matrixWorld).applyMatrix4(ge)),Array.isArray(Me)){let ke=me.groups;for(let We=0,ht=ke.length;We<ht;We++){let Pe=ke[We],ot=Me[Pe.materialIndex];ot&&ot.visible&&S.push(E,me,ot,W,Ne.z,Pe,N)}}else Me.visible&&S.push(E,me,Me,W,Ne.z,null,N)}}}let pe=E.children;for(let Re=0,me=pe.length;Re<me;Re++)Jc(pe[Re],N,W,G)}function qd(E,N,W,G){let{opaque:H,transmissive:pe,transparent:Re}=E;M.setupLightsView(W),oe===!0&&J.setGlobalState(A.clippingPlanes,W),G&&le.viewport(re.copy(G)),H.length>0&&io(H,N,W),pe.length>0&&io(pe,N,W),Re.length>0&&io(Re,N,W),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Xd(E,N,W,G){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[G.id]===void 0){let Pe=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[G.id]=new bi(1,1,{generateMipmaps:!0,type:Pe?Hi:fi,minFilter:an,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let pe=M.state.transmissionRenderTarget[G.id],Re=G.viewport||re;pe.setSize(Re.z*A.transmissionResolutionScale,Re.w*A.transmissionResolutionScale);let me=A.getRenderTarget(),Me=A.getActiveCubeFace(),ke=A.getActiveMipmapLevel();A.setRenderTarget(pe),A.getClearColor(K),xe=A.getClearAlpha(),xe<1&&A.setClearColor(16777215,.5),A.clear(),ct&&Ae.render(W);let We=A.toneMapping;A.toneMapping=rn;let ht=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),M.setupLightsView(G),oe===!0&&J.setGlobalState(A.clippingPlanes,G),io(E,W,G),qe.updateMultisampleRenderTarget(pe),qe.updateRenderTargetMipmap(pe),at.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let ot=0,Lt=N.length;ot<Lt;ot++){let _t=N[ot],{object:vt,geometry:Jt,material:Ce,group:si}=_t;if(Ce.side===Gt&&vt.layers.test(G.layers)){let pt=Ce.side;Ce.side=Xt,Ce.needsUpdate=!0,jd(vt,W,G,Jt,Ce,si),Ce.side=pt,Ce.needsUpdate=!0,Pe=!0}}Pe===!0&&(qe.updateMultisampleRenderTarget(pe),qe.updateRenderTargetMipmap(pe))}A.setRenderTarget(me,Me,ke),A.setClearColor(K,xe),ht!==void 0&&(G.viewport=ht),A.toneMapping=We}function io(E,N,W){let G=N.isScene===!0?N.overrideMaterial:null;for(let H=0,pe=E.length;H<pe;H++){let Re=E[H],{object:me,geometry:Me,group:ke}=Re,We=Re.material;We.allowOverride===!0&&G!==null&&(We=G),me.layers.test(W.layers)&&jd(me,N,W,Me,We,ke)}}function jd(E,N,W,G,H,pe){U!==null&&H.isNodeMaterial&&U.setObject(E,H),E.onBeforeRender(A,N,W,G,H,pe),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(A,N,W,G,E,pe),H.transparent===!0&&H.side===Gt&&H.forceSinglePass===!1?(H.side=Xt,H.needsUpdate=!0,A.renderBufferDirect(W,N,G,H,E,pe),H.side=Ri,H.needsUpdate=!0,A.renderBufferDirect(W,N,G,H,E,pe),H.side=Gt):A.renderBufferDirect(W,N,G,H,E,pe),E.onAfterRender(A,N,W,G,H,pe)}function Kd(E){let N=0;for(let W of E)W.texture!==null&&N++;return N}function Dr(E,N,W){N.isScene!==!0&&(N=rt);let G=Be.get(E),H=M.state.lights,pe=M.state.shadowsArray,Re=H.state.version,me=Z.getParameters(E,H.state,pe,N,W,M.state.lightProbeGridArray),Me=Z.getProgramCacheKey(me),ke=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let We=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;G.envMap=R.get(E.envMap||G.environment,We),G.envMapRotation=G.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,ke===void 0&&(E.addEventListener("dispose",Ze),ke=new Map,G.programs=ke,G.programVariants=new Map);let ht=ke.get(Me);if(ht!==void 0){if(G.currentProgram===ht&&G.lightsStateVersion===Re)return Jd(E,me),ht}else me.uniforms=Z.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,W,me),E.onBeforeCompile(me,A),ht=Z.acquireProgram(me,Me),ke.set(Me,ht),G.uniforms=me.uniforms;let Pe=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pe.clippingPlanes=J.uniform),Jd(E,me),G.needsLights=Bg(E),G.lightsStateVersion=Re,G.needsLights&&(Pe.ambientLightColor.value=H.state.ambient,Pe.sunLights.value=H.state.sun,Pe.sunLightShadows.value=H.state.sunShadow,Pe.directionalLights.value=H.state.directional,Pe.directionalLightShadows.value=H.state.directionalShadow,Pe.spotLights.value=H.state.spot,Pe.spotLightShadows.value=H.state.spotShadow,Pe.rectAreaLights.value=H.state.rectArea,Pe.ltc_1.value=H.state.rectAreaLTC1,Pe.ltc_2.value=H.state.rectAreaLTC2,Pe.pointLights.value=H.state.point,Pe.pointLightShadows.value=H.state.pointShadow,Pe.hemisphereLights.value=H.state.hemi,Pe.sunShadowMatrix.value=H.state.sunShadowMatrix,Pe.sunShadowCascade.value=H.state.sunShadowCascade,Pe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Pe.spotLightMatrix.value=H.state.spotLightMatrix,Pe.spotLightMap.value=H.state.spotLightMap,Pe.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=Kd(M.state.lightProbeGridArray),G.currentProgram=ht,G.uniformsList=null,ht}function Fg(E,N,W,G,H){let pe=Be.get(E),Re=pe.currentProgram.id+","+G+","+H,me=pe.programVariants.get(Re);return me===void 0?(me=Dr(E,N,W),pe.programVariants.set(Re,me)):(pe.currentProgram=me,pe.uniformsList=null,pe.outputColorSpace=G,pe.toneMapping=H),me}function Yd(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=yr.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function Jd(E,N){let W=Be.get(E);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Ug(E,N,W,G,H){N.isScene!==!0&&(N=rt),qe.resetTextureUnits();let pe=N.fog,Re=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,me=q===null?A.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:tt.workingColorSpace,Me=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,ke=R.get(G.envMap||Re,Me),We=G.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ht=!!W.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Pe=!!W.morphAttributes.position,ot=!!W.morphAttributes.normal,Lt=!!W.morphAttributes.color,_t=rn;G.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(_t=A.toneMapping);let vt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Jt=vt!==void 0?vt.length:0,Ce=Be.get(G),si=M.state.lights;if(oe===!0&&(Te===!0||E!==$)){let St=E===$&&G.id===V;J.setState(G,E,St)}let pt=!1,$n=!1;G.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==si.state.version||H.isBatchedMesh&&Ce.batching===!1||!H.isBatchedMesh&&Ce.batching===!0||H.isBatchedMesh&&Ce.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ce.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ce.instancing===!1||!H.isInstancedMesh&&Ce.instancing===!0||H.isSkinnedMesh&&Ce.skinning===!1||!H.isSkinnedMesh&&Ce.skinning===!0||H.isInstancedMesh&&Ce.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ce.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ce.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ce.instancingMorph===!1&&H.morphTexture!==null||Ce.envMap!==ke||G.fog===!0&&Ce.fog!==pe||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==J.numPlanes||Ce.numIntersection!==J.numIntersection)||Ce.vertexAlphas!==We||Ce.vertexTangents!==ht||Ce.morphTargets!==Pe||Ce.morphNormals!==ot||Ce.morphColors!==Lt||Ce.morphTargetsCount!==Jt||Ce.numLightProbeGrids!==Kd(M.state.lightProbeGridArray)?pt=!0:(Ce.outputColorSpace!==me||Ce.toneMapping!==_t)&&($n=!0):(pt=!0,Ce.__version=G.version);let $t=Ce.currentProgram;(pt===!0||$n===!0)&&($t=$n===!0?Fg(G,N,H,me,_t):Dr(G,N,H),U&&G.isNodeMaterial&&U.onUpdateProgram(G,$t,Ce));let no=!1,Dn=!1,Zn=!1,dt=$t.getUniforms(),Yt=Ce.uniforms;if(le.useProgram($t.program)&&(no=!0,Dn=!0,Zn=!0),G.id!==V&&(V=G.id,Dn=!0),no||$!==E){le.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),dt.setValue(k,"projectionMatrix",E.projectionMatrix),dt.setValue(k,"viewMatrix",E.matrixWorldInverse);let Vt=dt.map.cameraPosition;Vt!==void 0&&Vt.setValue(k,je.setFromMatrixPosition(E.matrixWorld)),xt.logarithmicDepthBuffer&&dt.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&dt.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),$!==E&&($=E,Dn=!0,Zn=!0)}if(Ce.needsLights&&(si.state.sunShadowMap.length>0&&dt.setValue(k,"sunShadowMap",si.state.sunShadowMap,qe),si.state.directionalShadowMap.length>0&&dt.setValue(k,"directionalShadowMap",si.state.directionalShadowMap,qe),si.state.spotShadowMap.length>0&&dt.setValue(k,"spotShadowMap",si.state.spotShadowMap,qe),si.state.pointShadowMap.length>0&&dt.setValue(k,"pointShadowMap",si.state.pointShadowMap,qe)),H.isSkinnedMesh){dt.setOptional(k,H,"bindMatrix"),dt.setOptional(k,H,"bindMatrixInverse");let St=H.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),dt.setValue(k,"boneTexture",St.boneTexture,qe))}H.isBatchedMesh&&(dt.setOptional(k,H,"batchingTexture"),dt.setValue(k,"batchingTexture",H._matricesTexture,qe),dt.setOptional(k,H,"batchingIdTexture"),dt.setValue(k,"batchingIdTexture",H._indirectTexture,qe),dt.setOptional(k,H,"batchingColorTexture"),H._colorsTexture!==null&&dt.setValue(k,"batchingColorTexture",H._colorsTexture,qe));let Ni=W.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&D.update(H,W,$t),(Dn||Ce.receiveShadow!==H.receiveShadow)&&(Ce.receiveShadow=H.receiveShadow,dt.setValue(k,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(Yt.envMapIntensity.value=N.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=nw()),Dn){if(dt.setValue(k,"toneMappingExposure",A.toneMappingExposure),Ce.needsLights&&Og(Yt,Zn),pe&&G.fog===!0&&ce.refreshFogUniforms(Yt,pe),ce.refreshMaterialUniforms(Yt,G,ve,Fe,M.state.transmissionRenderTarget[E.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let St=y,Vt=0;for(let Wi of M.state.lightProbeGridArray)Wi.texture!==null&&(St.textures[Vt]=Wi.texture,St.min[Vt]=Wi.boundingBox.min,St.max[Vt]=Wi.boundingBox.max,St.resolution[Vt]=Wi.resolution,St.intensity[Vt]=Wi.intensity,Vt++);for(let Wi in St)St[Wi].length=Vt;Yt.probesSH.value=St.textures,Yt.probesMin.value=St.min,Yt.probesMax.value=St.max,Yt.probesResolution.value=St.resolution,Yt.probesIntensity.value=St.intensity}yr.upload(k,Yd(Ce),Yt,qe)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(yr.upload(k,Yd(Ce),Yt,qe),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&dt.setValue(k,"center",H.center),dt.setValue(k,"modelViewMatrix",H.modelViewMatrix),dt.setValue(k,"normalMatrix",H.normalMatrix),dt.setValue(k,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let St=G.uniformsGroups;for(let Vt=0,Wi=St.length;Vt<Wi;Vt++){let Zd=St[Vt];ye.update(Zd,$t),ye.bind(Zd,$t)}}return $t}function Og(E,N){E.ambientLightColor.needsUpdate=N,E.sunLights.needsUpdate=N,E.sunLightShadows.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Bg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(E,N,W){let G=Be.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Be.get(E.texture).__webglTexture=N,Be.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:W,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){let W=Be.get(E);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,W=0){q=E,X=N,O=W;let G=null,H=!1,pe=!1;if(E){let me=Be.get(E);if(me.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(k.FRAMEBUFFER,me.__webglFramebuffer),re.copy(E.viewport),de.copy(E.scissor),ze=E.scissorTest,le.viewport(re),le.scissor(de),le.setScissorTest(ze),V=-1;return}else if(me.__webglFramebuffer===void 0)qe.setupRenderTarget(E);else if(me.__hasExternalTextures)qe.rebindTextures(E,Be.get(E.texture).__webglTexture,Be.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let We=E.depthTexture;if(me.__boundDepthTexture!==We){if(We!==null&&Be.has(We)&&(E.width!==We.image.width||E.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(E)}}let Me=E.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(pe=!0);let ke=Be.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ke[N])?G=ke[N][W]:G=ke[N],H=!0):E.samples>0&&qe.useMultisampledRTT(E)===!1?G=Be.get(E).__webglMultisampledFramebuffer:Array.isArray(ke)?G=ke[W]:G=ke,re.copy(E.viewport),de.copy(E.scissor),ze=E.scissorTest}else re.copy(Oe).multiplyScalar(ve).round(),de.copy(et).multiplyScalar(ve).round(),ze=ut;if(W!==0&&(G=I),le.bindFramebuffer(k.FRAMEBUFFER,G)&&le.drawBuffers(E,G),le.viewport(re),le.scissor(de),le.setScissorTest(ze),H){let me=Be.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+N,me.__webglTexture,W)}else if(pe){let me=N;for(let Me=0;Me<E.textures.length;Me++){let ke=Be.get(E.textures[Me]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Me,ke.__webglTexture,W,me)}}else if(E!==null&&W!==0){let me=Be.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,me.__webglTexture,W)}V=-1};function $d(E){let N=Be.get(E);return(N.__readFormat!==E.format||N.__readType!==E.type)&&(N.__readFormat=E.format,N.__readType=E.type,N.__formatReadable=xt.textureFormatReadable(E.format),N.__typeReadable=xt.textureTypeReadable(E.type)),N}this.readRenderTargetPixels=function(E,N,W,G,H,pe,Re,me=0){if(!(E&&E.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Be.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Re!==void 0&&(Me=Me[Re]),Array.isArray(Me)&&(Me=Me[0]),Me){let ke=le.getBoundFramebuffer(k.READ_FRAMEBUFFER);le.bindFramebuffer(k.READ_FRAMEBUFFER,Me);try{let We=E.textures[me],ht=We.format,Pe=We.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+me);let ot=$d(We);if(ot.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-G&&W>=0&&W<=E.height-H&&k.readPixels(N,W,G,H,ae.convert(ht),ae.convert(Pe),pe)}finally{le.bindFramebuffer(k.READ_FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(E,N,W,G,H,pe,Re,me=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Be.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Re!==void 0&&(Me=Me[Re]),Array.isArray(Me)&&(Me=Me[0]),Me)if(N>=0&&N<=E.width-G&&W>=0&&W<=E.height-H){let ke=le.getBoundFramebuffer(k.READ_FRAMEBUFFER);le.bindFramebuffer(k.READ_FRAMEBUFFER,Me);let We=E.textures[me],ht=We.format,Pe=We.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+me);let ot=$d(We);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Lt),k.bufferData(k.PIXEL_PACK_BUFFER,pe.byteLength,k.STREAM_READ),k.readPixels(N,W,G,H,ae.convert(ht),ae.convert(Pe),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(k.READ_FRAMEBUFFER,ke);let _t=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Pp(k,_t,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Lt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,pe),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Lt),k.deleteSync(_t),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,W=0){let G=Math.pow(2,-W),H=Math.floor(E.image.width*G),pe=Math.floor(E.image.height*G),Re=N!==null?N.x:0,me=N!==null?N.y:0;qe.setTexture2D(E,0),le.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,W,0,0,Re,me,H,pe),le.unbindTexture()},this.copyTextureToTexture=function(E,N,W=null,G=null,H=0,pe=0){let Re,me,Me,ke,We,ht,Pe,ot,Lt,_t=E.isCompressedTexture?E.mipmaps[pe]:E.image;if(W!==null)Re=W.max.x-W.min.x,me=W.max.y-W.min.y,Me=W.isBox3?W.max.z-W.min.z:1,ke=W.min.x,We=W.min.y,ht=W.isBox3?W.min.z:0;else{let dt=Math.pow(2,-H);Re=Math.floor(E.width*dt),me=Math.floor(E.height*dt),E.isDataArrayTexture?Me=_t.depth:E.isData3DTexture?Me=Math.floor(_t.depth*dt):Me=1,ke=0,We=0,ht=0}G!==null?(Pe=G.x,ot=G.y,Lt=G.z):(Pe=0,ot=0,Lt=0);let vt=ae.convert(N.format),Jt=ae.convert(N.type),Ce;N.isData3DTexture?(qe.setTexture3D(N,0),Ce=k.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(qe.setTexture2DArray(N,0),Ce=k.TEXTURE_2D_ARRAY):(qe.setTexture2D(N,0),Ce=k.TEXTURE_2D),le.activeTexture(k.TEXTURE0),le.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,N.flipY),le.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),le.pixelStorei(k.UNPACK_ALIGNMENT,N.unpackAlignment);let si=le.getParameter(k.UNPACK_ROW_LENGTH),pt=le.getParameter(k.UNPACK_IMAGE_HEIGHT),$n=le.getParameter(k.UNPACK_SKIP_PIXELS),$t=le.getParameter(k.UNPACK_SKIP_ROWS),no=le.getParameter(k.UNPACK_SKIP_IMAGES);le.pixelStorei(k.UNPACK_ROW_LENGTH,_t.width),le.pixelStorei(k.UNPACK_IMAGE_HEIGHT,_t.height),le.pixelStorei(k.UNPACK_SKIP_PIXELS,ke),le.pixelStorei(k.UNPACK_SKIP_ROWS,We),le.pixelStorei(k.UNPACK_SKIP_IMAGES,ht);let Dn=E.isDataArrayTexture||E.isData3DTexture,Zn=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){let dt=Be.get(E),Yt=Be.get(N),Ni=Be.get(dt.__renderTarget),St=Be.get(Yt.__renderTarget);le.bindFramebuffer(k.READ_FRAMEBUFFER,Ni.__webglFramebuffer),le.bindFramebuffer(k.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Vt=0;Vt<Me;Vt++)Dn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Be.get(E).__webglTexture,H,ht+Vt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Be.get(N).__webglTexture,pe,Lt+Vt)),k.blitFramebuffer(ke,We,ke+Re,We+me,Pe,ot,Pe+Re,ot+me,k.DEPTH_BUFFER_BIT,k.NEAREST);le.bindFramebuffer(k.READ_FRAMEBUFFER,null),le.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||Be.has(E)){let dt=Be.get(E),Yt=Be.get(N);le.bindFramebuffer(k.READ_FRAMEBUFFER,F),le.bindFramebuffer(k.DRAW_FRAMEBUFFER,B);for(let Ni=0;Ni<Me;Ni++)Dn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,dt.__webglTexture,H,ht+Ni):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,dt.__webglTexture,H),Zn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Yt.__webglTexture,pe,Lt+Ni):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Yt.__webglTexture,pe),H!==0?k.blitFramebuffer(ke,We,ke+Re,We+me,Pe,ot,Pe+Re,ot+me,k.COLOR_BUFFER_BIT,k.NEAREST):Zn?k.copyTexSubImage3D(Ce,pe,Pe,ot,Lt+Ni,ke,We,Re,me):k.copyTexSubImage2D(Ce,pe,Pe,ot,ke,We,Re,me);le.bindFramebuffer(k.READ_FRAMEBUFFER,null),le.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Zn?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Ce,pe,Pe,ot,Lt,Re,me,Me,vt,Jt,_t.data):N.isCompressedArrayTexture?k.compressedTexSubImage3D(Ce,pe,Pe,ot,Lt,_t.width,_t.height,Me,vt,_t.data):k.texSubImage3D(Ce,pe,Pe,ot,Lt,Re,me,Me,vt,Jt,_t):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,pe,Pe,ot,Re,me,vt,Jt,_t.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,pe,Pe,ot,_t.width,_t.height,vt,_t.data):k.texSubImage2D(k.TEXTURE_2D,pe,Pe,ot,Re,me,vt,Jt,_t);le.pixelStorei(k.UNPACK_ROW_LENGTH,si),le.pixelStorei(k.UNPACK_IMAGE_HEIGHT,pt),le.pixelStorei(k.UNPACK_SKIP_PIXELS,$n),le.pixelStorei(k.UNPACK_SKIP_ROWS,$t),le.pixelStorei(k.UNPACK_SKIP_IMAGES,no),pe===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&k.generateMipmap(Ce),le.unbindTexture()},this.initRenderTarget=function(E){Be.get(E).__webglFramebuffer===void 0&&qe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?qe.setTextureCube(E,0):E.isData3DTexture?qe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?qe.setTexture2DArray(E,0):qe.setTexture2D(E,0),le.unbindTexture()},this.resetState=function(){X=0,O=0,q=null,le.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var rc=class extends ls{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Qi;e.deleteAttribute("uv");let t=new Dt({side:Xt}),i=new Dt,n=new ms(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);let r=new Se(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new zi(e,i,6),o=new Tt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Se(e,Tr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Se(e,Tr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Se(e,Tr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Se(e,Tr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Se(e,Tr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Se(e,Tr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Tr(s){return new va({color:0,emissive:16777215,emissiveIntensity:s})}var Wa=new L;function Pi(s,e,t,i,n,r){let a=2*Math.PI*n/4,o=Math.max(r-2*n,0),l=Math.PI/4;Wa.copy(e),Wa[i]=0,Wa.normalize();let c=.5*a/(a+o),h=1-Wa.angleTo(s)/l;return Math.sign(Wa[t])===1?h*c:o/(a+o)+c+c*(1-h)}var ii=class s extends Qi{constructor(e=1,t=1,i=1,n=2,r=.1){let a=n*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:n,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new L,c=new L,h=new L(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,b=new L,m=.5/a;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/p)){case 0:b.set(1,0,0),f[v+0]=Pi(b,c,"z","y",r,i),f[v+1]=1-Pi(b,c,"y","z",r,t);break;case 1:b.set(-1,0,0),f[v+0]=1-Pi(b,c,"z","y",r,i),f[v+1]=1-Pi(b,c,"y","z",r,t);break;case 2:b.set(0,1,0),f[v+0]=1-Pi(b,c,"x","z",r,e),f[v+1]=Pi(b,c,"z","x",r,i);break;case 3:b.set(0,-1,0),f[v+0]=1-Pi(b,c,"x","z",r,e),f[v+1]=1-Pi(b,c,"z","x",r,i);break;case 4:b.set(0,0,1),f[v+0]=1-Pi(b,c,"x","y",r,e),f[v+1]=1-Pi(b,c,"y","x",r,t);break;case 5:b.set(0,0,-1),f[v+0]=Pi(b,c,"x","y",r,e),f[v+1]=1-Pi(b,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var gt={felt:"#2fb3a6",feltDark:"#1b8a86",coral:"#f0603f",yarn:"#f2ae24",mouth:"#7c1a2b",tongue:"#ee8279",heart:"#e0242f",skin:"#f4c79a",wood:"#c8894c",woodDark:"#8d5528",hair:"#5a2a17",lip:"#b8433a",suit:"#24346b",satin:"#10163a",shirt:"#f8efdd",bow:"#e0242f",velvet:"#7d0f20",gold:"#d9a03a",mustard:"#eba92f",mustardLight:"#f6cc62",cream:"#fff1d2",ink:"#1a100c"},sw=`
float h31(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
vec3 h33(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
uniform highp sampler3D uNoise;
float vnoise(vec3 p){ vec3 i = floor(p), f = p - i; return textureLod(uNoise, (i + f*f*(3.-2.*f) + .5) / 64., 0.).r; }
float fbm(vec3 p){ float a = .5, s = 0.; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 11.7; a *= .5; } return s; }`,Ii=null;function rw(){if(Ii)return Ii;let s=64,e=Math.fround,t=a=>e(a-Math.floor(a)),i=Array.from({length:s},(a,o)=>t(e((o<50?o:o-s)*e(.1031)))),n=new Uint8Array(s**3),r=0;for(let a of i)for(let o of i)for(let l of i){let c=e(e(e(l*e(a+e(31.32)))+e(o*e(o+e(31.32))))+e(a*e(l+e(31.32))));n[r++]=255*t(e(e(e(l+c)+e(o+c))*e(a+c)))+.5}return Ii=new $s(n,s,s,s),Ii.format=xr,Ii.minFilter=Ii.magFilter=kt,Ii.wrapS=Ii.wrapT=Ii.wrapR=Ki,Ii.unpackAlignment=1,Ii.needsUpdate=!0,Ii}var aw=`
uniform vec4 uBend; // sideways, forwards, length, curl
vec3 bendAt(vec3 p){ if (uBend.z <= 0.) return p; float k = clamp(length(p) / uBend.z, 0., 1.); k *= k;
  float a = uBend.x * k, b = uBend.y * k; float ca = cos(a), sa = sin(a), cb = cos(b), sb = sin(b);
  p = vec3(ca*p.x - sa*p.y, sa*p.x + ca*p.y, p.z); return vec3(p.x, cb*p.y - sb*p.z, sb*p.y + cb*p.z); }`;function Ms(s,{uniforms:e={},vertHead:t="",vert:i="",fragHead:n="",color:r="",rough:a="",normal:o=""}){return s.userData.uniforms={uBend:{value:new lt(0,0,0,0)},uNoise:{value:rw()},...e},s.onBeforeCompile=l=>{Object.assign(l.uniforms,s.userData.uniforms),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBase; varying vec3 vBaseN;
${aw}
${t}`).replace("#include <begin_vertex>",`vBase = position; vBaseN = normal; vec3 transformed = bendAt(vec3(position));
${i}`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBase; varying vec3 vBaseN;
${sw}
${n}`).replace("#include <color_fragment>",`#include <color_fragment>
${r}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${a}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${o}`)},s.customProgramCacheKey=()=>[t,i,n,r,a,o].join("|").length+":"+(i+r+a+o),s}var yi=s=>new Ie(s),ac=10,Pu={value:ac},xm=[];function vm(s){Pu.value=Math.min(ac,s);for(let e of xm)e.count=Pu.value}function Ss(s,{fuzz:e=.075,density:t=30}={}){let i=Ms(new Dt({color:yi(s),roughness:1}),{color:"diffuseColor.rgb *= .50 + .22 * vnoise(vBase * 38.) + .12 * fbm(vBase * 3.);"}),n=Ms(new Dt({color:yi(s),roughness:1,alphaToCoverage:!0}),{uniforms:{uFuzz:{value:e},uDens:{value:t},uFur:Pu},vertHead:"uniform float uFuzz, uFur; varying float vS;",vert:"vS = (float(gl_InstanceID) + 1.) / uFur; { vec3 comb = vec3(0., -.55, .15) * vS * vS; transformed += (normal + comb) * uFuzz * vS; }",fragHead:"uniform float uDens; varying float vS;",color:`
      vec3 q = vBase * uDens; q += (fbm(vBase * 9.) - .5) * 1.6; vec3 c = floor(q), j = h33(c), f = fract(q) - .5 - (j - .5) * .55;
      float len = .30 + .70 * h31(c + 7.7) * (.72 + .56 * vnoise(vBase * 5.)); float r = length(f);
      if (vS > len || r > mix(.66, .13, vS / len)) discard;
      float tip = vS / len; diffuseColor.rgb *= mix(.58, 1.22, tip) * (.88 + .24 * j.x);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.10, 1.06, .92), tip * tip * .7);`});return{base:i,shell:n}}function Iu(s,e){let t=new zi(s.geometry,e,ac),i=new Ve;for(let n=0;n<ac;n++)t.setMatrixAt(n,i);return t.frustumCulled=!1,t.receiveShadow=!0,t.castShadow=!1,t.name=s.name+"_fuzz",s.add(t),xm.push(t),t}var ym=`
float grain(vec3 p){ vec3 w = p + .22 * vec3(fbm(p * 1.3), fbm(p * 1.1 + 4.), fbm(p * 1.2 + 9.)); float ring = sin(length(w.xz * vec2(1., 1.25) + vec2(.7, .3)) * 26. + fbm(p * vec3(2., .5, 2.)) * 5.);
  float fibre = vnoise(vec3(p.x * 34., p.y * 2.1, p.z * 34.)); return clamp(.5 + .32 * ring * (.5 + .5 * fibre) + .34 * (fibre - .5), 0., 1.); }`;function Cn(s=gt.wood,e=gt.woodDark,{rough:t=.55,scale:i=1}={}){return Ms(new Ct({color:16777215,roughness:t,clearcoat:.25,clearcoatRoughness:.45}),{uniforms:{uLight:{value:yi(s)},uDark:{value:yi(e)},uScale:{value:i}},fragHead:`uniform vec3 uLight, uDark; uniform float uScale;
${ym}`,color:"float gr = grain(vBase * uScale); diffuseColor.rgb = mix(uDark, uLight, smoothstep(.05, .85, gr));",rough:"roughnessFactor += .18 * (1. - gr);"})}function oc(s,{jaw:e=!1,skin:t=gt.skin,blushColor:i=[.8,.2,.12],blushSize:n=.6,freckles:r=.7,wear:a=1,cracks:o=.55}={}){let l=h=>({value:new L(...h)}),c=new Ct({color:16777215,roughness:.5,clearcoat:.28,clearcoatRoughness:.42});return Ms(c,{uniforms:{uSkin:{value:yi(t)},uLight:{value:yi("#d2965a")},uDark:{value:yi("#6f3d1b")},uBlush:{value:1},uAt:l(s.offset||[0,0,0]),uCheekL:l(s.cheekL),uCheekR:l(s.cheekR),uRouge:{value:new lt(...i,n)},uMouth:{value:new L(s.w,s.top,e?1:0)},uAge:{value:new lt(s.freckleY,r,a,o)}},fragHead:`uniform vec3 uSkin, uLight, uDark, uAt, uCheekL, uCheekR, uMouth; uniform vec4 uRouge, uAge; uniform float uBlush; float worn = 0.; float gr = 0.; float edge(float a, float b, float n){ float w = fwidth(n) * .9; return smoothstep(a - w, b + w, n); }
${ym}`,color:`
      vec3 P = vBase + uAt; vec3 Pg = P.yxz * vec3(.55, .9, .9) + vec3(3., 0., 0.); gr = grain(Pg);
      vec3 bare = mix(uDark, uLight, smoothstep(.05, .85, gr)); vec3 skin = uSkin * (.80 + .24 * smoothstep(.1, .8, gr) + .06 * fbm(P * 7.)); // thin paint, the grain shows through
      float c1 = distance(P, uCheekL), c2 = distance(P, uCheekR); float blush = smoothstep(uRouge.w, uRouge.w * .5, min(c1, c2)) * uBlush;
      blush *= .75 + .25 * vnoise(P * 26.); skin = mix(skin, uRouge.rgb, blush * .52); // round painted cheeks
      vec2 fr = P.xy * 9.5; vec2 fc = floor(fr); float fh = h31(vec3(fc, 3.)); vec2 fo = vec2(h31(vec3(fc, 5.)), h31(vec3(fc, 8.))) * .5 + .25;
      float dot1 = smoothstep(.15, .08, distance(fract(fr), fo)) * step(.4, fh) * smoothstep(.55, .2, abs(abs(P.x) - .5)) * smoothstep(.26, .05, abs(P.y - uAge.x)) * step(0., vBaseN.z);
      skin = mix(skin, vec3(.45, .17, .07), dot1 * uAge.y);
      float side = abs(P.x), jaw = max(smoothstep(.10, .0, abs(side - uMouth.x + .05)), smoothstep(.07, .0, abs(P.y - uMouth.y + .03)));
      float slot = max(smoothstep(.12, .0, abs(side - uMouth.x)) * step(P.y, uMouth.y), smoothstep(.07, .0, abs(P.y - uMouth.y)) * step(side, uMouth.x));
      float cut = mix(slot, jaw, uMouth.z) * step(-.2, vBaseN.z); // paint comes off first where wood rubs on wood
      worn = edge(.46, .60, fbm(P * 13.) * .60 + cut * .46) + edge(.70, .735, fbm(P * vec3(3.4, 15., 3.4) + 5.)) * .9 + edge(.69, .72, fbm(P * 6.5 + 21.)) * .9; worn = clamp(worn * uAge.z, 0., 1.);
      float crack = smoothstep(.022, .0, abs(fbm(P * vec3(1.5, .5, 1.5) + 2.3) - .47)) * smoothstep(.45, .62, vnoise(P * 1.7 + 6.)); // hairline cracks along the grain
      diffuseColor.rgb = mix(mix(skin, bare, worn * .92), vec3(.13, .06, .03), crack * uAge.w);`,rough:"roughnessFactor = mix(.44, .78, worn);",normal:"{ float hgt = gr * .35 - worn * .22; vec3 dx = dFdx(vViewPosition), dy = dFdy(vViewPosition); float hx = dFdx(hgt), hy = dFdy(hgt); vec3 r1 = cross(dy, normal), r2 = cross(normal, dx); float det = dot(dx, r1); normal = normalize(abs(det) * normal - .010 * sign(det) * (hx * r1 + hy * r2)); }"})}function Ye(s,{rough:e=.6,metal:t=0,coat:i=0,grainy:n=.06,sheen:r=0}={}){let a=new Ct({color:yi(s),roughness:e,metalness:t,clearcoat:i,clearcoatRoughness:.25});return r&&(a.sheen=r,a.sheenColor=yi(s).lerp(yi("#ffffff"),.35),a.sheenRoughness=.5),Ms(a,{uniforms:{uGrain:{value:n}},fragHead:"uniform float uGrain;",color:"diffuseColor.rgb *= 1. - uGrain + 2. * uGrain * fbm(vBase * 6.);"})}function _m(s){return Ms(new Dt({color:yi(s),roughness:.95}),{color:"{ vec2 w = vec2(vBase.x + vBase.z * .6, vBase.y) * 42.; float a = sin(w.x + w.y) * sin(w.x - w.y); diffuseColor.rgb *= .86 + .16 * a + .16 * (vnoise(vBase * 60.) - .5) + .12 * (fbm(vBase * 4.) - .5); }"})}function wm(s){let e=new Ct({color:yi(s),roughness:.92,side:Gt,sheen:.55,sheenColor:yi("#e0383c"),sheenRoughness:.42});return Ms(e,{uniforms:{uOpen:{value:0},uTime:{value:0},uSide:{value:1},uW:{value:10},uH:{value:12}},vertHead:`
      uniform float uOpen, uTime, uSide, uW, uH;
      vec3 drape(vec2 u){ // u.x 0 at the wall, 1 at the middle. u.y 0 bottom, 1 top
        float w = mix(1.04, .17, uOpen); float gather = 1. - .30 * uOpen * smoothstep(1., .25, u.y) * smoothstep(0., .5, u.y) * u.x;
        float x = u.x * uW * w * gather; float k = 6.2831 * (6.5 * u.x + .22 * sin(u.x * 9.)); float deep = mix(.30, .62, uOpen) * (.55 + .45 * smoothstep(1., .3, u.y));
        float sway = .05 * sin(uTime * .9 + u.x * 7. + u.y * 2.) * (1. - u.y);
        return vec3(-uSide * (uW - x) + sway * uSide, u.y * uH, deep * (sin(k + .25 * sin(u.y * 3. + u.x * 11.)) + .22 * sin(2.3 * k + 1.)) + .12 * sin(u.y * 5. + u.x * 20.)); }`,vert:"vBase = vec3(uv * vec2(uW, uH), 0.); transformed = drape(uv); { vec3 a = drape(uv + vec2(.002, 0.)) - transformed, b = drape(uv + vec2(0., .004)) - transformed; vec3 n = normalize(cross(a, b)) * uSide; vNormal = normalize(normalMatrix * n); }",color:"diffuseColor.rgb *= .84 + .3 * fbm(vec3(vBase.xy * vec2(14., 2.2), 1.));"})}var ow=new Float64Array(1),Q1=new Int32Array(ow.buffer);function Lu(s,e){if(e===ru)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===vr||e===Oa){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let i=t.count-2,n=[];if(e===vr)for(let r=1;r<=i;r++)n.push(t.getX(0)),n.push(t.getX(r)),n.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(n.push(t.getX(r)),n.push(t.getX(r+1)),n.push(t.getX(r+2))):(n.push(t.getX(r+2)),n.push(t.getX(r+1)),n.push(t.getX(r)));return n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(n),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Mm(s){let e=new Map,t=new Map,i=s.clone();return Sm(s,i,function(n,r){e.set(r,n),t.set(n,r)}),i.traverse(function(n){if(!n.isSkinnedMesh)return;let r=n,a=e.get(n),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Sm(s,e,t){t(s,e);for(let i=0;i<s.children.length;i++)Sm(s.children[i],e.children[i],t)}var lc=class extends sn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Bu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new cc(t,nt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new cc(t,nt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Qu(t)})}load(e,t,i,n){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=En.extractUrlBase(e);a=En.resolveURL(c,this.path)}else a=En.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){n?n(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ur(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,n){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Cm){try{a[nt.KHR_BINARY_GLTF]=new ed(e)}catch(u){n&&n(u);return}r=JSON.parse(a[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new od(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case nt.KHR_MATERIALS_UNLIT:a[u]=new Uu;break;case nt.KHR_DRACO_MESH_COMPRESSION:a[u]=new td(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:a[u]=new id;break;case nt.KHR_MESH_QUANTIZATION:a[u]=new nd;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,n)}parseAsync(e,t){let i=this;return new Promise(function(n,r){i.parse(e,t,n,r)})}};function lw(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Pt(s,e,t){let i=s.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Fu=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,n=t.length;i<n;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,n=t.cache.get(i);if(n)return n;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ie(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],ai);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ta(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ms(h),c.distance=u;break;case"spot":c=new Ai(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),hn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),n=Promise.resolve(c),t.cache.add(i,n),n}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},Uu=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return ei}extendParams(e,t,i){let n=[];e.color=new Ie(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],ai),e.opacity=a[3]}r.baseColorTexture!==void 0&&n.push(i.assignTexture(e,"map",r.baseColorTexture,At))}return Promise.all(n)}},Ou=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Bu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Ct:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(n.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new se(r,r)}return Promise.all(n)}},zu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Ct:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(n)}},Gu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Ct:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Hu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Ct:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(n)}},Vu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Ct:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];if(t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],ai)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,At)),i.sheenRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(n)}},Wu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Ct:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&n.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(n)}},qu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Ct:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(r[0],r[1],r[2],ai),Promise.all(n)}},Xu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Ct:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},ju=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Ct:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(r[0],r[1],r[2],ai),i.specularColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,At)),Promise.all(n)}},Ku=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Ct:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&n.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(n)}},Yu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Ct:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&n.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(n)}},Ju=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,n=i.textures[e];if(!n.extensions||!n.extensions[this.name])return null;let r=n.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},$u=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,n=i.json,r=n.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=n.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},Zu=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,n=i.json,r=n.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=n.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},cc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let n=i.extensions[this.name],r=this.parser.getDependency("buffer",n.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=n.byteOffset||0,c=n.byteLength||0,h=n.count,u=n.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,n.mode,n.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,n.mode,n.filter),f})})}else return null}},Qu=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let n=t.meshes[i.mesh];for(let c of n.primitives)if(c.mode!==Li.TRIANGLES&&c.mode!==Li.TRIANGLE_STRIP&&c.mode!==Li.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let b=new Ve,m=new L,g=new gi,v=new L(1,1,1),_=new zi(p.geometry,p.material,d);for(let S=0;S<d;S++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,S),l.SCALE&&v.fromBufferAttribute(l.SCALE,S),_.setMatrixAt(S,b.compose(m,g,v));let y=null;for(let S in l)if(S==="_COLOR_0"){let M=l[S];_.instanceColor=new yn(M.array,M.itemSize,M.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(y===null){let x=_.geometry;y=new Et,y.name=x.name;for(let w in x.attributes)y.setAttribute(w,x.attributes[w]);for(let w in x.morphAttributes)y.morphAttributes[w]=x.morphAttributes[w];x.index!==null&&y.setIndex(x.index),y.morphTargetsRelative=x.morphTargetsRelative;for(let w of x.groups)y.addGroup(w.start,w.count,w.materialIndex);x.boundingBox!==null&&(y.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(y.boundingSphere=x.boundingSphere.clone()),y.drawRange.start=x.drawRange.start,y.drawRange.count=x.drawRange.count,y.userData=Object.assign({},x.userData),_.geometry=y}let M=l[S];y.setAttribute(S,new yn(M.array,M.itemSize,M.normalized))}Tt.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Cm="glTF",qa=12,Tm={JSON:1313821514,BIN:5130562},ed=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,qa),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Cm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let n=this.header.length-qa,r=new DataView(e,qa),a=0;for(;a<n;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Tm.JSON){let c=new Uint8Array(e,qa+a,o);this.content=i.decode(c)}else if(l===Tm.BIN){let c=qa+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},td=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,n=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=rd[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=rd[h]||h.toLowerCase();if(a[h]!==void 0){let d=i.accessors[e.attributes[h]],f=Er[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){n.decodeDracoFile(h,function(f){for(let p in f.attributes){let b=f.attributes[p],m=l[p];m!==void 0&&(b.normalized=m)}u(f)},o,c,ai,d)})})}},id=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},nd=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},hc=class extends nn{constructor(e,t,i,n){super(e,t,i,n)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n*3+n;for(let a=0;a!==n;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=n-t,u=(i-t)/h,d=u*u,f=d*u,p=e*c,b=p-c,m=-2*f+3*d,g=f-d,v=1-m,_=g-d+u;for(let y=0;y!==o;y++){let S=a[b+y+o],M=a[b+y+l]*h,x=a[p+y+o],w=a[p+y]*h;r[y]=v*S+_*M+m*x+g*w}return r}},cw=new gi,sd=class extends hc{interpolate_(e,t,i,n){let r=super.interpolate_(e,t,i,n);return cw.fromArray(r).normalize().toArray(r),r}},Li={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Er={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Em={9728:wt,9729:kt,9984:gr,9985:pl,9986:Ia,9987:an},Am={33071:Mi,33648:Xs,10497:Ki},Du={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},rd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Wn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},hw={CUBICSPLINE:void 0,LINEAR:as,STEP:rs},Nu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function uw(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Dt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ri})),s.DefaultMaterial}function Ts(s,e,t){for(let i in t.extensions)s[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function hn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function dw(s,e,t){let i=!1,n=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(n=!0),u.COLOR_0!==void 0&&(r=!0),i&&n&&r)break}if(!i&&!n&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(n){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return i&&(s.morphAttributes.position=h),n&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function fw(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let i=0,n=t.length;i<n;i++)s.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function pw(s){let e,t=s.extensions&&s.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ku(t.attributes):e=s.indices+":"+ku(s.attributes)+":"+s.mode,s.targets!==void 0)for(let i=0,n=s.targets.length;i<n;i++)e+=":"+ku(s.targets[i]);return e}function ku(s){let e="",t=Object.keys(s).sort();for(let i=0,n=t.length;i<n;i++)e+=t[i]+":"+s[t[i]]+";";return e}function ad(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function mw(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var gw=new Ve,od=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new lw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,n=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);n=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&n<17||r&&a<98?(this.textureLoader=new wa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ea(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ur(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,n=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][n.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:n.asset,parser:i,userData:{}};return Ts(r,o,n),hn(o,n),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let a=t[n].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let n=0,r=e.length;n<r;n++){let a=e[n];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let n=i.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(i,n),n.name+="_instance_"+e.uses[t]++,n}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let n=e(t[i]);if(n)return n}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let n=0;n<t.length;n++){let r=e(t[n]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,n=this.cache.get(i);if(!n){switch(e){case"scene":n=this.loadScene(t);break;case"node":n=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":n=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":n=this.loadAccessor(t);break;case"bufferView":n=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":n=this.loadBuffer(t);break;case"material":n=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":n=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":n=this.loadSkin(t);break;case"animation":n=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":n=this.loadCamera(t);break;default:if(n=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!n)throw new Error("Unknown type: "+e);break}this.cache.add(i,n)}return n}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,n=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(n.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let n=this.options;return new Promise(function(r,a){i.load(En.resolveURL(t.uri,n.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let n=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+n)})}loadAccessor(e){let t=this,i=this.json,n=this.json.accessors[e];if(n.bufferView===void 0&&n.sparse===void 0){let a=Du[n.type],o=Er[n.componentType],l=n.normalized===!0,c=new o(n.count*a);return Promise.resolve(new zt(c,a,l))}let r=[];return n.bufferView!==void 0?r.push(this.getDependency("bufferView",n.bufferView)):r.push(null),n.sparse!==void 0&&(r.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Du[n.type],c=Er[n.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=n.byteOffset||0,f=n.bufferView!==void 0?i.bufferViews[n.bufferView].byteStride:void 0,p=n.normalized===!0,b,m;if(f&&f!==u){let g=Math.floor(d/f),v="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+g+":"+n.count,_=t.cache.get(v);_||(b=new c(o,g*f,n.count*f/h),_=new tr(b,f/h),t.cache.add(v,_)),m=new ir(_,l,d%f/h,p)}else o===null?b=new c(n.count*l):b=new c(o,d,n.count*l),m=new zt(b,l,p);if(n.sparse!==void 0){let g=Du.SCALAR,v=Er[n.sparse.indices.componentType],_=n.sparse.indices.byteOffset||0,y=n.sparse.values.byteOffset||0,S=new v(a[1],_,n.sparse.count*g),M=new c(a[2],y,n.sparse.count*l);o!==null&&(m=new zt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,w=S.length;x<w;x++){let C=S[x];if(m.setX(C,M[x*l]),l>=2&&m.setY(C,M[x*l+1]),l>=3&&m.setZ(C,M[x*l+2]),l>=4&&m.setW(C,M[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let n=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Em[d.magFilter]||kt,h.minFilter=Em[d.minFilter]||an,h.wrapS=Am[d.wrapS]||Ki,h.wrapT=Am[d.wrapT]||Ki,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==wt&&h.minFilter!==kt,n.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,n=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=n.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=i.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let b=f;t.isImageBitmapLoader===!0&&(b=function(m){let g=new qt(m);g.needsUpdate=!0,f(g)}),t.load(En.resolveURL(d,r.path),b,void 0,p)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),hn(d,a),d.userData.mimeType=a.mimeType||mw(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,i,n){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return n!==void 0&&(a.colorSpace=n),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,n=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new ar,oi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new rr,oi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(n||r||a){let o="ClonedMaterial:"+i.uuid+":";n&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),n&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Dt}loadMaterial(e){let t=this,i=this.json,n=this.extensions,r=i.materials[e],a,o={},l=r.extensions||{},c=[];if(l[nt.KHR_MATERIALS_UNLIT]){let u=n[nt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ie(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],ai),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,At)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Gt);let h=r.alphaMode||Nu.OPAQUE;if(h===Nu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Nu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==ei&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new se(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==ei&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==ei){let u=r.emissiveFactor;o.emissive=new Ie().setRGB(u[0],u[1],u[2],ai)}return r.emissiveTexture!==void 0&&a!==ei&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,At)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),hn(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ts(n,u,r),u})}createUniqueName(e){let t=yt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,i=this.extensions,n=this.primitiveCache;function r(o){return i[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Rm(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=pw(c),u=n[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Rm(new Et,c,t),c.mode===Li.TRIANGLE_STRIP?d=d.then(f=>Lu(f,Oa)):c.mode===Li.TRIANGLE_FAN&&(d=d.then(f=>Lu(f,vr))),n[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,n=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?uw(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let b=h[f],m=a[f],g,v=c[f];if(m.mode===Li.TRIANGLES||m.mode===Li.TRIANGLE_STRIP||m.mode===Li.TRIANGLE_FAN||m.mode===void 0){let _=r.isSkinnedMesh===!0,y=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");_&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=_&&y?new ea(b,v):new Se(b,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Li.LINES)g=new ia(b,v);else if(m.mode===Li.LINE_STRIP)g=new hs(b,v);else if(m.mode===Li.LINE_LOOP)g=new na(b,v);else if(m.mode===Li.POINTS)g=new sa(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&fw(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),hn(g,r),m.extensions&&Ts(n,g,m),t.assignFinalMaterial(g),u.push(g)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ts(n,u[0],r),u[0];let d=new bt;r.extensions&&Ts(n,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],n=i[i.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Wt(_s.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):i.type==="orthographic"&&(t=new gs(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),hn(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let n=0,r=t.joints.length;n<r;n++)i.push(this._loadNodeShallow(t.joints[n]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(n){let r=n.pop(),a=n,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Ve;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ta(o,l)})}loadAnimation(e){let t=this.json,i=this,n=t.animations[e],r=n.name?n.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=n.channels.length;u<d;u++){let f=n.channels[u],p=n.samplers[f.sampler],b=f.target,m=b.node,g=n.parameters!==void 0?n.parameters[p.input]:p.input,v=n.parameters!==void 0?n.parameters[p.output]:p.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],b=u[3],m=u[4],g=[];for(let _=0,y=d.length;_<y;_++){let S=d[_],M=f[_],x=p[_],w=b[_],C=m[_];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let A=i._createAnimationTracks(S,M,x,w,C);if(A)for(let P=0;P<A.length;P++)g.push(A[P])}let v=new _a(r,void 0,g);return hn(v,n),v})}createNodeMesh(e){let t=this.json,i=this,n=t.nodes[e];return n.mesh===void 0?null:i.getDependency("mesh",n.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,n.mesh,r);return n.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=n.weights.length;l<c;l++)o.morphTargetInfluences[l]=n.weights[l]}),a})}loadNode(e){let t=this.json,i=this,n=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=n.children||[];for(let c=0,h=o.length;c<h;c++)a.push(i.getDependency("node",o[c]));let l=n.skin===void 0?Promise.resolve(null):i.getDependency("skin",n.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,gw)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new L().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,n=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?n.createUniqueName(r.name):"",o=[],l=n._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(n.getDependency("camera",r.camera).then(function(c){return n._getNodeRef(n.cameraCache,r.camera,c)})),n._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new nr:c.length>1?h=new bt:c.length===1?h=c[0]:h=new Tt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),hn(h,r),r.extensions&&Ts(i,h,r),r.matrix!==void 0){let u=new Ve;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!n.associations.has(h))n.associations.set(h,{});else if(r.mesh!==void 0&&n.meshCache.refs[r.mesh]>1){let u=n.associations.get(h);n.associations.set(h,{...u})}return n.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],n=this,r=new bt;i.name&&(r.name=n.createUniqueName(i.name)),hn(r,i),i.extensions&&Ts(t,r,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(n.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(Mm(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of n.associations)(d instanceof oi||d instanceof qt)&&u.set(d,f);return h.traverse(d=>{let f=n.associations.get(d);f!=null&&u.set(d,f)}),u};return n.associations=c(r),r})}_createAnimationTracks(e,t,i,n,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Wn[r.path]===Wn.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Wn[r.path]){case Wn.weights:h=Mn;break;case Wn.rotation:h=Sn;break;case Wn.translation:case Wn.scale:h=Gn;break;default:switch(i.itemSize){case 1:h=Mn;break;case 2:case 3:default:h=Gn;break}break}let u=n.interpolation!==void 0?hw[n.interpolation]:as,d=this._getArrayFromAccessor(i);for(let f=0,p=l.length;f<p;f++){let b=new h(l[f]+"."+Wn[r.path],t.array,d,u);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=ad(t.constructor),n=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)n[r]=t[r]*i;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let n=this instanceof Sn?sd:hc;return new n(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function bw(s,e,t){let i=e.attributes,n=new xi;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(n.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),o.normalized){let h=ad(Er[o.componentType]);n.min.multiplyScalar(h),n.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new L,l=new L;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let b=ad(Er[d.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(o)}s.boundingBox=n;let a=new hi;n.getCenter(a.center),a.radius=n.min.distanceTo(n.max)/2,s.boundingSphere=a}function Rm(s,e,t){let i=e.attributes,n=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in i){let o=rd[a]||a.toLowerCase();o in s.attributes||n.push(r(i[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});n.push(a)}return tt.workingColorSpace!==ai&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),hn(s,e),bw(s,e,t),Promise.all(n).then(function(){return e.targets!==void 0?dw(s,e.targets,t):s})}var Pm=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(n,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var v=new Uint8Array(g.length),_=0;_<g.length;++_){var y=g.charCodeAt(_);v[_]=y>96?y-97:y>64?y-39:y+4}for(var S=0,_=0;_<g.length;++_)v[S++]=v[_]<60?i[v[_]]:(v[_]-60)*64+v[++_];return v.buffer.slice(0,S)}function l(g,v,_,y,S,M,x){var w=g.exports.sbrk,C=y+3&-4,A=w(C*S),P=w(M.length),U=new Uint8Array(g.exports.memory.buffer);U.set(M,P);var I=v(A,y,S,P,M.length);if(I==0&&x&&x(A,C,S),_.set(U.subarray(A,A+y*S)),w(A-w(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(g){var v={object:new Worker(g),pending:0,requests:{}};return v.object.onmessage=function(_){var y=_.data;v.pending-=y.count,v.requests[y.id][y.action](y.value),delete v.requests[y.id]},v}function p(g){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(n)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),_=new Blob([v],{type:"text/javascript"}),y=URL.createObjectURL(_),S=u.length;S<g;++S)u[S]=f(y);for(var S=g;S<u.length;++S)u[S].object.postMessage({});u.length=g,URL.revokeObjectURL(y)}function b(g,v,_,y,S){for(var M=u[0],x=1;x<u.length;++x)u[x].pending<M.pending&&(M=u[x]);return new Promise(function(w,C){var A=new Uint8Array(_),P=++d;M.pending+=g,M.requests[P]={resolve:w,reject:C},M.object.postMessage({id:P,count:g,size:v,source:A,mode:y,filter:S},[A.buffer])})}function m(g){var v=g.data;self.ready.then(function(_){if(!v.id)return self.close();try{var y=new Uint8Array(v.count*v.size);l(_,_.exports[v.mode],y,v.count,v.size,v.source,_.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:y},[y.buffer])}catch(S){self.postMessage({id:v.id,count:v.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(g){p(g)},decodeVertexBuffer:function(g,v,_,y,S){l(r,r.exports.meshopt_decodeVertexBuffer,g,v,_,y,r.exports[c[S]])},decodeIndexBuffer:function(g,v,_,y){l(r,r.exports.meshopt_decodeIndexBuffer,g,v,_,y)},decodeIndexSequence:function(g,v,_,y){l(r,r.exports.meshopt_decodeIndexSequence,g,v,_,y)},decodeGltfBuffer:function(g,v,_,y,S,M){l(r,r.exports[h[S]],g,v,_,y,r.exports[c[M]])},decodeGltfBufferAsync:function(g,v,_,y,S){return u.length>0?b(g,v,_,h[y],c[S]):a.then(function(){var M=new Uint8Array(g*v);return l(r,r.exports[h[y]],M,g,v,_,r.exports[c[S]]),M})}}})();var Im={w:.5,top:.97,cheekL:[-.76,1.2,1.2],cheekR:[.76,1.2,1.2],freckleY:1.42},uc=_s.lerp,Xa=_s.clamp,Ke=class{constructor(e=0,t=120,i=12){this.v=e,this.d=0,this.stiff=t,this.damp=i}to(e,t){let i=Math.max(1,Math.ceil(t/.008)),n=t/i;for(let r=0;r<i;r++)this.d+=((e-this.v)*this.stiff-this.d*this.damp)*n,this.v+=this.d*n;return this.v}},ld=async s=>{let e=await globalThis.early?.[s]?.catch(()=>null);return e?.ok?e:fetch(s)};async function cd(s){let e=await(await ld(s)).arrayBuffer(),{scene:t}=await new lc().setMeshoptDecoder(Pm).parseAsync(e,""),i={};return t.traverse(n=>{n.name&&(i[n.name]=n)}),{scene:t,parts:i}}async function Lm(s="assets/"){let{scene:e,parts:t}=await cd(s+"viv.glb"),i={mouth:()=>Ss(gt.mouth,{fuzz:.03,density:34}).base,tongue:()=>Ye(gt.tongue,{rough:.7}),coral:()=>Ss(gt.coral,{fuzz:.05,density:34}),yarn:()=>Ye(gt.yarn,{rough:.95,grainy:.25}),eye_white:()=>Ye("#fffaf0",{rough:.3,coat:.8,grainy:.01}),black:()=>Ye("#0e0b0a",{rough:.25,coat:1,grainy:0}),heart:()=>Ss(gt.heart,{fuzz:.035,density:44}),thread:()=>Ye("#fff3dc",{rough:.9}),felt:()=>Ss(gt.felt),felt_dark:()=>Ss(gt.feltDark,{fuzz:.07})},n={};e.traverse(d=>{if(!d.isMesh||d.isInstancedMesh)return;d.castShadow=d.receiveShadow=!0;let f=d.material.name,p=(i[f]||i.felt)();if(p.shell){d.material=p.base;let b=Iu(d,p.shell);n[d.name]=[p.base.userData.uniforms.uBend.value,b.material.userData.uniforms.uBend.value]}else d.material=p,n[d.name]=[p.userData.uniforms.uBend.value]});let r=new L,a={};for(let[d,f]of Object.entries(t))a[d]={r:f.rotation.clone(),y:f.position.y};let o=(d,f,p,b)=>{f=u(f,1.1),p=u(p,.9);for(let[m,g]of Object.entries(n))if(m===d||m.startsWith(d+"_"))for(let v of g)v.set(f,p,b,0)},l={ear:[new Ke(0,60,5),new Ke(0,60,5)],earF:[new Ke(0,55,5),new Ke(0,55,5)],hair:new Ke(0,90,6),headX:new Ke(0,90,11),headZ:new Ke(0,70,10),headY:new Ke(0,60,11),body:new Ke(0,50,9),mouth:new Ke(0,900,42),lid:new Ke(.25,260,22),arm:[new Ke(0,50,8),new Ke(0,50,8)],heart:new Ke(0,240,17)},c=null,h=new L,u=(d,f)=>Math.max(-f,Math.min(f,d));return{scene:e,parts:t,pose(d,f){let p=1-d.alive,b=d.t||0,m=d.flop??1,g=1-Math.abs(m);t.viv_head.rotation.set(a.viv_head.r.x+l.headX.to(p*(.62+.34*g)-d.alive*(.03+.05*Math.sin(b*1.7)+(d.look?.y||0)*.35)-d.mouth*.1+(d.nod||0),f),l.headY.to((d.look?.x||0)*.6*d.alive,f),l.headZ.to(p*(m<0?.52:.34)*m+d.alive*(.06*Math.sin(b*1.1)+.05*Math.sin(b*2.7)*(d.energy||0)),f)),t.viv_jaw.rotation.x=a.viv_jaw.r.x+l.mouth.to(Math.max(d.mouth,p*.62),f)*.62;let v=l.lid.to(p>.5?.8:d.lid??.22,f);for(let M of["l","r"])t["viv_lid_"+M].rotation.x=uc(-.62,.95,Xa(v,0,1));for(let M of["l","r"])t["viv_eye_"+M].rotation.set((d.look?.y||0)*-.35+p*.5,(d.look?.x||0)*.5,0);t.viv_body.rotation.z=l.body.to(p*(m<0?.13:-.07*m)+d.alive*.025*Math.sin(b*1.3),f),t.viv_body.scale.y=1+.012*Math.sin(b*1.9)*d.alive-p*.03,t.viv_head.getWorldPosition(r),(!c||r.distanceTo(c)>1.5)&&(c=r.clone()),h.lerp(r.clone().sub(c).divideScalar(Math.max(f,.001)).clampLength(0,6),.35),c.copy(r);let _=u((l.headY.d||0)*.1+(l.headZ.d||0)*.14,.7),y=u((l.headX.d||0)*.16,.6);o("viv_ear_l",l.ear[0].to(-_-h.x*.05-p*.12-(d.perk||0)*.55,f),l.earF[0].to(-y-h.z*.05+p*.3,f),2.9),o("viv_ear_r",l.ear[1].to(-_-h.x*.05+p*.12+(d.perk||0)*.55,f),l.earF[1].to(-y+p*.3,f),2.9),o("viv_hair",l.hair.to(-_*1.4+.05*Math.sin(b*2.3)+p*.4,f),p*.3,1.1),t.viv_arm_l.rotation.z=a.viv_arm_l.r.z+l.arm[0].to(p*.32-d.alive*(.12+.1*Math.sin(b*2.1))-(d.wave||0)*(1.9+.35*Math.sin(b*11)),f),t.viv_arm_r.rotation.z=a.viv_arm_r.r.z+l.arm[1].to(-p*.32+d.alive*(.12+.1*Math.sin(b*2.4+1)),f);let S=l.heart.to(d.beat||0,f);t.viv_heart.scale.setScalar(1+.34*S);for(let M of[n.viv_heart]);return S}}}async function Dm(s="assets/"){let{scene:e,parts:t}=await cd(s+"you.glb"),i=oc(Im),n=oc({...Im,offset:[0,1.1,.12]},{jaw:!0}),r={wood_face:Ye(gt.skin,{rough:.4,coat:.5,grainy:.05}),wood:Cn(),paint_hair:Cn("#7a3416","#3a1409",{rough:.42,scale:.9}),paint_lip:Ye(gt.lip,{rough:.4,coat:.4}),slot:Ye("#160a08",{rough:.95}),eye_white:Ye("#fffaf0",{rough:.22,coat:1,grainy:.01}),iris:Ye("#2b7f9e",{rough:.2,coat:1,grainy:.12}),black:Ye("#0c0908",{rough:.2,coat:1,grainy:0}),suit:_m(gt.suit),satin:Ye(gt.satin,{rough:.32,sheen:.6}),shirt:Ye(gt.shirt,{rough:.85}),bow:Ye(gt.bow,{rough:.45,sheen:.8}),shoe:Ye("#14100e",{rough:.2,coat:1}),brass:Ye(gt.gold,{rough:.28,metal:.95,grainy:.1})};e.traverse(l=>{if(!l.isMesh)return;l.castShadow=l.receiveShadow=!0;let c=l.material.name;l.material=c==="wood_face"&&/skull/.test(l.name)?i:c==="wood_face"&&/jaw/.test(l.name)?n:c==="wood_face"&&/nose/.test(l.name)?Ye("#ee9a72",{rough:.35,coat:.6}):r[c]||r.wood}),t.you_head.scale.setScalar(1.17);let a={};for(let[l,c]of Object.entries(t))a[l]={r:c.rotation.clone(),y:c.position.y,z:c.position.z};let o={yaw:new Ke(0,190,18),pitch:new Ke(0,190,18),roll:new Ke(0,190,18),jaw:new Ke(0,1400,46),lid:new Ke(0,900,44),lid2:new Ke(0,900,44),brow:[new Ke(0,240,16),new Ke(0,240,16)],gx:new Ke(0,220,22),gy:new Ke(0,220,22),breath:new Ke(0,30,9)};return{scene:e,parts:t,blush:i.userData.uniforms.uBlush,pose(l,c){t.you_head.rotation.set(o.pitch.to(l.pitch||0,c),o.yaw.to(l.yaw||0,c),o.roll.to(l.roll||0,c));let h=o.jaw.to(Xa(l.jaw||0,0,1),c);t.you_jaw.position.y=a.you_jaw.y-.3*h,t.you_jaw.rotation.x=a.you_jaw.r.x+.1*h;let u=[o.lid.to(l.lidL??l.lid??0,c),o.lid2.to(l.lidR??l.lid??0,c)];["l","r"].forEach((b,m)=>{t["you_lid_"+b].rotation.x=uc(-.72,1.32,Xa(u[m],-.12,1))}),["l","r"].forEach((b,m)=>{let g=o.brow[m].to(b==="l"?l.browL||0:l.browR||0,c);t["you_brow_"+b].position.y=a["you_brow_"+b].y+.17*g,t["you_brow_"+b].rotation.z=(b==="l"?1:-1)*.22*(l.worry||0)});let d=o.gx.to(l.gaze?.x||0,c),f=o.gy.to(l.gaze?.y||0,c);for(let b of["l","r"])t["you_eye_"+b].rotation.set(-f*.4,d*.55,0);let p=o.breath.to(l.chest||0,c);t.you_torso.scale.set(1+.028*p,1+.032*p,1+.07*p),t.you_head.position.y=a.you_head.y+.085*p+(l.pop||0)}}}async function Nm(s="assets/"){let{scene:e,parts:t}=await cd(s+"pike.glb"),i={plum:()=>Ye("#7a2f66",{rough:.9,sheen:1}),fur:()=>Ss("#fff1dd",{fuzz:.13,density:22}),lilac_hair:()=>Cn("#d9cdf0","#a99ccb",{rough:.6,scale:.8}),powder:()=>oc({w:9,top:-9,cheekL:[-.72,.74,1.06],cheekR:[.72,.74,1.06],freckleY:9},{skin:"#f7dcc6",blushColor:[.86,.16,.24],blushSize:.44,freckles:0,wear:.18,cracks:.07}),eye_white:()=>Ye("#fffaf0",{rough:.2,coat:1,grainy:.01}),black:()=>Ye("#0c0908",{rough:.15,coat:1,grainy:0}),brass:()=>Ye(gt.gold,{rough:.25,metal:.95,grainy:.1}),paint_lip:()=>Ye("#c4263a",{rough:.35,coat:.6}),slot:()=>Ye("#2a0a0e",{rough:.9})};e.traverse(a=>{if(!a.isMesh||a.isInstancedMesh)return;a.castShadow=a.receiveShadow=!0;let o=(i[a.material.name]||i.powder)();o.shell?(a.material=o.base,Iu(a,o.shell)):a.material=o});let n={};for(let[a,o]of Object.entries(t))n[a]={y:o.position.y,z:o.position.z,wide:o.scale.x};let r={gums:new Ke(0,320,17),glass:new Ke(1,95,13),yaw:new Ke(0,70,12),pitch:new Ke(0,80,12),lid:new Ke(.3,300,24),big:new Ke(.1,380,26),mouth:new Ke(0,700,36),brow:new Ke(0,200,14),lean:new Ke(0,60,11)};return{scene:e,parts:t,pose(a,o){let l=r.glass.to(a.glasses??1,o),c=a.t||0;t.pike_arm.rotation.set((1-l)*.62,0,(1-l)*.55),t.pike_arm.position.y=n.pike_arm.y-(1-l)*.35,t.pike_head.rotation.set(r.pitch.to((a.pitch||0)+.02*Math.sin(c*1.3),o),r.yaw.to((a.yaw||0)+.03*Math.sin(c*.8),o),.02*Math.sin(c*.9));let h=r.lid.to(a.lid??.35,o),u=r.big.to(a.blink??.12,o);for(let m of["l","r"]){t["pike_lid_"+m].rotation.x=uc(-.6,1.2,Xa(h,0,1)),t["pike_biglid_"+m].rotation.x=uc(-.75,1.3,Xa(u,0,1));for(let g of["pike_eye_","pike_big_"])t[g+m].rotation.set(-(a.look?.y||0)*.5,(a.look?.x||0)*.6,0);t["pike_brow_"+m].position.y=n["pike_brow_"+m].y+.13*r.brow.to(a.brow||0,o/2)}for(let m of["l","r"])t["pike_big_"+m].visible=t["pike_biglid_"+m].visible=l>.8;let d=r.mouth.to(a.mouth||0,o),f=r.gums.to(a.gums||0,o);t.pike_lip_low.position.y=n.pike_lip_low.y-.13*d+.03*f,t.pike_lip_up.position.y=n.pike_lip_up.y+.035*d;for(let m of["pike_lip_low","pike_lip_up"])t[m].scale.x=n[m].wide*(1-.36*f),t[m].position.z=n[m].z-.1*f;t.pike_gap.scale.set(1,.25+1.1*d,1);let p=t.pike_glasses.material,b=a.glow||0;p.emissive.setRGB(1,.09,.02),p.emissiveIntensity=b*b*1.6,e.rotation.x=.1*r.lean.to(a.lean||0,o),e.position.z=.25+.35*r.lean.v}}}var ja={b:"d",p:"t",m:"n",f:"th",v:"th",w:"oo"};function Ka(s,e){let t=s[e].toLowerCase(),i=(s[e+1]||"").toLowerCase(),n=(s[e-1]||"").toLowerCase();return t in ja?t==="p"&&i==="h"?!0:t==="w"&&(i==="r"||"oea".includes(n||"-"))||t==="b"&&n==="m"&&!/[a-z]/.test(i)?!1:t!==n:!1}var hd=s=>s.length+4*(s.match(/\d/g)||[]).length+(/[.!?]$/.test(s)?5:/,$/.test(s)?2:0)+1,km=s=>s.split(/\s+/).reduce((e,t)=>e+hd(t),0)-6,Ya=(s,e)=>Math.min(26,Math.max(7,km(s)/Math.max(.5,e))),ud=.35,qn=(s,e=1/0)=>(s.rests||[]).reduce((t,[i,n])=>t+(i<=e?n:0),0);function Fm(s,{spoken:e,quiet:t,breaths:i=0,pace:n=15,understood:r=!1}){if(r)return t>.45;if(!s)return t>.75;let a=(s.match(/[.!?](?=\s)/g)||[]).length,o=e*n/km(s);return t>Math.min(1.6,.75+3*Math.max(0,(i<a?1.1:.85)-o))}function Um(s,e,t=15,i=-1){let n=s.split(/\s+/),r=c=>n[c]&&[...n[c]].some((h,u)=>Ka(n[c],u)),a=Math.max(0,e*t),o=0;for(;o<n.length-1&&a>=hd(n[o]);)a-=hd(n[o++]);i>=0&&Math.abs(i-o)<=3&&(o=Math.min(n.length-1,Math.max(i-1,Math.min(i+1,o))));let l=[o,o-1,o+1,o-2,o+2,o-3,o+3].find(r)??o;return n[l].replace(/[^\p{L}\p{N}']/gu,"")}function dc(s,e,{left:t,right:i,top:n,bottom:r,ink:a="#3a1410"}){let o=e.from-.15,l=Math.max(e.to+.1,o+.8),c=f=>t+(f-o)/(l-o)*(i-t),h=f=>r-Math.min(2.6,f)/2.6*(r-n),u=e.trace.filter(f=>f[0]>=o&&f[0]<=l);if(u.length<4)return null;let d=(f,p,b)=>{s.save(),s.beginPath(),s.rect(t,f,i-t,p-f),s.clip(),s.beginPath(),s.moveTo(c(u[0][0]),r);for(let[m,g]of u)s.lineTo(c(m),h(g));s.lineTo(c(u.at(-1)[0]),r),s.closePath(),s.fillStyle=b,s.fill(),s.restore()};return d(h(1),r,"#3aa79b"),d(n-4,h(1),"#e8402a"),s.fillStyle="rgba(58,20,16,.25)",s.fillRect(t,r,i-t,2),s.setLineDash([12,9]),s.strokeStyle=a,s.lineWidth=3,s.beginPath(),s.moveTo(t,h(1)),s.lineTo(i,h(1)),s.stroke(),s.setLineDash([]),s.font='600 22px "Instrument Sans"',s.textBaseline="middle",s.textAlign="right",s.fillStyle=a,s.fillText("limit",t-14,h(1)),u.some(f=>f[1]>1)}var ni=1536,un=384,dd={viv:{paper:"#c8f0e0",edge:"#1b8a86",ink:"#0d3532",hard:"#e8402a",tag:"VIV SAYS",hint:"LIPS STILL"},you:{paper:"#f7dcae",edge:"#8d5528",ink:"#3a1d0c",hard:"#3a1d0c",tag:"CHIP SAYS (YOU)",hint:"LIPS FREE"},back:{paper:"#fff4dc",edge:"#7d0f20",ink:"#3b0a12"}},fd="#14706c",xw="#b86a00",fc="#c8301c",pc='"Caprasimo Letters", "Instrument Sans"',Ja=540,Om=58,mc=class{constructor(){this.canvas=document.createElement("canvas"),this.canvas.width=ni,this.canvas.height=un,this.map=new Zi(this.canvas),this.map.colorSpace=At,this.map.anisotropy=8,this.group=new bt,this.panel=new bt,this.face=new Se(new ui(6.5,1.625),new ei({map:this.map,transparent:!0,toneMapped:!1})),this.face.position.z=.07,this.board=new Se(new ii(6.5,1.625,.12,4,.05),new Dt({color:"#c79a5e",roughness:.8}));let e=new Se(new ii(.3,2.6,.12,3,.05),Cn("#c8894c","#8d5528",{scale:1.2}));e.position.set(0,-1.9,-.06),this.panel.add(this.board,this.face),this.group.add(this.panel,e),this.lamp(),this.meter(),this.y=new Ke(-3.4,95,13),this.rise=new Ke(0,420,24),this.tilt=new Ke(0,60,6),this.up=!1,this.shown=null}lamp(){let e=document.createElement("canvas");e.width=512,e.height=128;let t=e.getContext("2d");t.fillStyle="#fff",t.font=`92px ${pc}`,t.textAlign="center",t.textBaseline="middle",t.fillText("SPEAK NOW",256,66,470);let i=new Zi(e),n=new bt;this.lampText=new ei({map:i,transparent:!0,color:"#8a4a40",toneMapped:!1}),this.lampBox=new Dt({color:"#5a0f16",roughness:.4,emissive:"#ff2a12",emissiveIntensity:0});let r=new Se(new ii(1.9,.46,.3,4,.12),this.lampBox),a=new Se(new ii(2.04,.58,.22,4,.14),new Dt({color:"#d9a03a",metalness:.9,roughness:.35})),o=new Se(new ui(1.7,.425),this.lampText);a.position.z=-.05,o.position.z=.16,n.add(a,r,o),n.position.z=.02,this.panel.add(n),this.lampGroup=n;let l=document.createElement("canvas");l.width=512,l.height=192;let c=l.getContext("2d");c.filter="blur(16px)",c.strokeStyle="#fff",c.lineWidth=26,c.beginPath(),c.roundRect(46,46,420,100,22),c.stroke(),this.halo=new ei({map:new Zi(l),transparent:!0,opacity:0,color:"#ffb35a",blending:Aa,depthWrite:!1,toneMapped:!1});let h=new Se(new ui(6.5*512/420,1.625*192/100),this.halo);h.position.z=-.12,this.panel.add(h),this.lit=0,this.on=!1}meter(){let e=document.createElement("canvas");e.width=1024,e.height=256;let t=e.getContext("2d");t.strokeStyle="#fff",t.lineWidth=12,t.beginPath(),t.roundRect(14.7,14.7,994.6,226.6,17),t.stroke();let i=new Zi(e);i.anisotropy=8;let n=6.5/ni;this.tone={still:new Ie("#1b8a86"),near:new Ie("#f0a51e"),over:new Ie("#f03a22")},this.rimM=new ei({map:i,transparent:!0,toneMapped:!1}),this.rim=new Se(new ui(6.5,1.625),this.rimM),this.rim.position.z=.08,this.rimC=e,this.barM=new ei({toneMapped:!1}),this.bar=new Se(new ui(2*Ja*n,24*n),this.barM),this.bar.position.set(0,(Om-un/2)*n,.082),this.panel.add(this.rim,this.bar),this.strain=0,this.seen=0}live(e){this.on=e}show(e){this.flat(),this.next=e,this.up||this.y.v>-2.6?(this.up=!1,this.wait=!0):this.paint(e)}hide(){this.flat(),this.up=!1,this.wait=!1}flat(){this.over=null,this.panel.rotation.x=0}flip(e){if(!this.up||this.wait)return this.show(e);this.over={line:e,k:0}}paint(e){this.shown=e,this.rim.visible=this.bar.visible=!this.watching&&e.who==="viv",this.draw(e),this.rim.visible&&this.rimC&&(this.rimC.getContext("2d").clearRect(33,0,this.tag*(2/3)+2,40),this.rimM.map.needsUpdate=!0,this.rimC=null),this.up=!0,this.wait=!1,this.tilt.d=.9}blank(e,t){let i=this.canvas.getContext("2d");i.clearRect(0,0,ni,un),i.fillStyle=e.paper,i.beginPath(),i.roundRect(6,6,ni-12,un-12,34),i.fill(),i.lineWidth=9,i.strokeStyle=e.edge,i.beginPath(),i.roundRect(22,22,ni-44,un-44,24),i.stroke();let n=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<420;r++)i.fillStyle=`rgba(70,40,10,${n()*.05})`,i.fillRect(n()*ni,n()*un,1+n()*3,1+n()*3);return i}label(e,t,i,n){e.font='700 30px "Instrument Sans"',e.textAlign="left",e.textBaseline="middle";let r=e.measureText(i).width+44;return e.fillStyle=t.edge,e.beginPath(),e.roundRect(n,6,r,48,[0,0,16,16]),e.fill(),e.fillStyle=t.paper,e.fillText(i,n+22,31),r}draw(e){if(e.who==="verdict")return this.verdict(e);let{who:t="viv",text:i=""}=e,n=this.watching?{...dd[t],hint:"",...t==="you"&&{tag:"CHIP SAYS"}}:dd[t],r=this.blank(n,i.length+7);this.tag=this.label(r,n,n.tag,52),r.fillStyle=n.edge,r.textAlign="right",r.font='700 34px "Instrument Sans"',r.fillText(n.hint,ni-58,54);let a=118,o,l=t==="viv"&&!this.watching,c=l?1.3:1.06;for(;a>46;a-=4){r.font=`700 ${a}px ${pc}`,o=[];let d="";for(let f of i.split(" ")){let p=d?d+" "+f:f;r.measureText(p).width>ni-150&&d?(o.push(d),d=f):d=p}if(o.push(d),o.length*a*c<un-(l?140:104)&&Math.max(...o.map(f=>r.measureText(f).width))<=ni-150)break}for(let d=ni-170;o.length>1&&d>500;d-=20){let f=[],p="";for(let b of i.split(" ")){let m=p?p+" "+b:b;r.measureText(m).width>d&&p?(f.push(p),p=b):p=m}if(f.push(p),f.length!==o.length||Math.max(...f.map(b=>r.measureText(b).width))>d)break;o=f}let h=a*c,u=(un+34)/2-(l?22-a*.15:0)-(o.length-1)*h/2;if(r.textBaseline="middle",r.textAlign="left",o.forEach((d,f)=>{let p=(ni-r.measureText(d).width)/2,b=u+f*h;for(let m=0;m<d.length;m++){let g=r.measureText(d.slice(0,m+1)).width-r.measureText(d.slice(0,m)).width,v=t==="viv"&&Ka(d,m);r.fillStyle=v?n.hard:n.ink,r.fillText(d[m],p,b),v&&l&&(r.save(),r.font=`700 ${a*.44}px "Instrument Sans"`,r.textAlign="center",r.fillStyle="#14706c",r.fillText(ja[d[m].toLowerCase()],p+g/2,b-a*.66),r.restore()),p+=g}}),l){let d=un-Om;r.fillStyle="rgba(13,53,50,.2)",r.beginPath(),r.roundRect(ni/2-Ja-7,d-19,2*Ja+14,38,19),r.fill(),r.fillStyle="rgba(232,64,42,.62)";for(let f of[ni/2-Ja-7,ni/2+Ja-53])r.beginPath(),r.roundRect(f,d-19,60,38,f<ni/2?[19,0,0,19]:[0,19,19,0]),r.fill()}this.map.needsUpdate=!0}verdict({graph:e,seen:t,heard:i,got:n,of:r}){let a=dd.back,o=this.blank(a,i.length+11),l=756;this.label(o,a,"THE WEBCAM SAW",52),this.label(o,a,"THE CROWD HEARD",l+40),o.strokeStyle="rgba(125,15,32,.35)",o.lineWidth=4,o.setLineDash([4,14]),o.lineCap="round",o.beginPath(),o.moveTo(l,78),o.lineTo(l,un-50),o.stroke(),o.setLineDash([]),o.lineCap="butt",dc(o,e,{left:128,right:l-44,top:76,bottom:258,ink:a.ink});let[c,h]=e.slip?[e.word?`lips moved: \u201C${e.word}\u201D`:"lips moving",fc]:t==null?["still lips",fd]:t<=.15?["nobody talking",fd]:t<=.5?["hardly any talking",xw]:["somebody talking",fc];o.textBaseline="middle";let u=(m,g,v)=>{for(let _=54;_>30&&(o.font=`700 ${_}px ${pc}`,!(o.measureText(m).width<l-102));_-=2);o.textAlign="left",o.fillStyle=v,o.fillText(m,g,313)};u(c,58,h),u(n>=r?"every word":n?`${n} of ${r} words`:"not one word",l+46,n>=r*.68?fd:fc);let d=i.length?i:[{word:"nothing",ok:!1}],f=ni-l-104,p=88,b;for(;p>34;p-=3){o.font=`700 ${p}px ${pc}`;let m=o.measureText(" ").width;b=[[]];let g=0;for(let v of d){let _=o.measureText(v.word).width;g&&g+_>f&&(b.push([]),g=0),b.at(-1).push({...v,x:g,long:_}),g+=_+m}if(b.length*p*1.08<196&&b.every(v=>v.at(-1).x+v.at(-1).long<=f))break}b.forEach((m,g)=>{let v=170+(g-(b.length-1)/2)*p*1.08;for(let _ of m)o.fillStyle=_.ok?a.ink:fc,o.fillText(_.word,l+46+_.x,v)}),this.map.needsUpdate=!0}update(e,t){let i=this.over;if(i){let c=i.k;i.k=Math.min(1,i.k+e/.36),c<.5&&i.k>=.5&&this.paint(i.line);let h=i.k*i.k*(3-2*i.k);this.panel.rotation.x=Math.PI*(i.k<.5?h:h-1),i.k>=1&&(this.over=null)}this.lit+=((this.on?1:0)-this.lit)*Math.min(1,e*18);let n=this.lit*(.88+.12*Math.sin(t*9)),r=this.rise.to(this.on&&this.up&&!this.watching?1:0,e);this.lampGroup.visible=r>.03,this.lampGroup.scale.y=Math.max(.03,r),this.lampGroup.position.y=.79+.23*r,this.halo.visible=this.lampGroup.visible,this.lampBox.emissiveIntensity=2.6*n,this.lampText.color.setRGB(.36+.64*n,.13+.85*n,.11+.75*n),this.halo.opacity=.95*n;let a=this.seen+=(this.strain-this.seen)*Math.min(1,e*(this.strain>this.seen?26:8)),o=this.tone;this.bar.scale.x=Math.max(.018,a),this.barM.color.copy(o.still),a>.45&&this.barM.color.lerp(o.near,Math.min(1,(a-.45)/.3)),a>.8&&this.barM.color.lerp(o.over,Math.min(1,(a-.8)/.15)),this.rimM.color.copy(this.barM.color),this.wait&&this.y.v<-2.6&&this.paint(this.next);let l=this.y.to(this.up?0:-3.4,e);this.group.position.y=this.base+l,this.group.rotation.z=this.tilt.to(0,e)*.12+.012*Math.sin(t*1.3),this.group.visible=l>-3.2}};var pd={radius:2.4,top:1.59},gd=.2,$a=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),vw=s=>s*s*(3-2*s);function md(s,e,t){let i=Math.PI/2*((e+t)/2),n=Math.abs(s)*(i+gd),r=Math.sign(s)||1;if(n>i)return{x:r*e,z:i-n,turn:r*Math.PI/2};let a=n/((e+t)/2);return{x:r*e*Math.sin(a),z:t*Math.cos(a),turn:r*Math.atan2(t*Math.sin(a),e*Math.cos(a))}}var gc=class{constructor(){let e=Ye("#f2a2b4",{rough:.32,coat:.6,grainy:.12}),t=Ye("#fff2d6",{rough:.22,coat:.9,grainy:.06}),i=Ye(gt.gold,{rough:.22,metal:.95,grainy:.05});this.group=new bt,this.upper=this.jaw(1,.44,.47,{gum:e,ivory:t,gold:i}),this.lower=this.jaw(-1,.41,.44,{gum:e,ivory:t,gold:i}),this.group.add(this.upper,this.lower),this.group.traverse(n=>{n.isMesh&&(n.castShadow=n.receiveShadow=!0)}),this.group.visible=!1,this.from=new L,this.eye=new L,this.open=0}jaw(e,t,i,{gum:n,ivory:r,gold:a}){let o=new bt,l=-gd-.04,c=(p,b,m,g)=>(p.position.set(b,e*m,g-l),o.add(p),p);o.position.z=l;let h=new zn(Array.from({length:25},(p,b)=>{let m=md(b/12-1,t,i);return new L(m.x,0,m.z)}));c(new Se(new fs(h,60,.082,14),n),0,.275,0).scale.y=1.25;for(let p of[-1,1]){let b=md(p,t,i);c(new Se(new Ft(.082,16,12),n),b.x,.275,b.z).scale.y=1.25;let m=c(new Se(new en(.06,.022,8,20),a),p*(t+.02),.05,l+.03);m.rotation.y=Math.PI/2}let u=new Se(new Ft(1,36,14,0,7,0,Math.PI/2),n);c(u,0,.27,0).scale.set(t+.03,e*(e>0?.2:.11),i+.03);let d=6,f=0;for(let p=0;p<d;p++){let b=[.128,.106,.112,.118,.15,.16][p]*(e>0?1:.92),m=[.27,.245,.26,.22,.2,.19][p],g=f+b/2;f+=b+.004;for(let v of[-1,1]){let _=md(v*g/(Math.PI/2*((t+i)/2)+gd),t,i),y=e>0&&p===2&&v>0,S=new Se(new ii(b,m,p>3?.15:.085,3,.034),y?a:r);c(S,_.x,m/2+(e>0?-.012:.004),_.z),S.rotation.set(0,_.turn,v*e*(p===1?.05:p===2?-.04:.01));let M=new Se(new Ft(1,16,12),n);c(M,_.x,m+.02,_.z),M.scale.set(b*.66,.092,p>3?.116:.088),M.rotation.y=_.turn}}return o}pose(e,t,i,n){let r=this.group;if(r.visible=!!e&&e.fly>0,!r.visible)return;this.open+=($a(e.open||0)-this.open)*Math.min(1,t*34);let a=r.parent.worldToLocal(i.getWorldPosition(this.from)).toArray(),o=e.along||0,l=$a(e.fly),c=vw(l),h=[pd.radius*Math.sin(o),pd.top+.36,pd.radius*Math.cos(o)];if(r.position.set(...h.map((u,d)=>a[d]+(u-a[d])*c)),r.position.y+=.9*Math.sin(Math.PI*l)+.3*Math.sin(Math.PI*$a(e.hop||0)),r.rotation.set((1-l)*-5.2-.16*Math.sin(Math.PI*2*$a(e.hop||0)),o,0),r.scale.setScalar(.3+.7*Math.min(1,l*1.6)),e.near){let u=$a(e.near),d=r.parent.worldToLocal(this.eye.copy(n.position)).sub(r.position);r.position.addScaledVector(d,.36*u),r.rotation.y+=(Math.atan2(d.x,d.z)-o)*u,r.rotation.x-=.1*u}this.upper.rotation.x=-.62*this.open,this.lower.rotation.x=.1*this.open}};var yw=21,Za=-.86;function _w(){let s=document.createElement("canvas");s.width=2048,s.height=1280;let e=s.getContext("2d"),t=5,i=()=>(t=t*16807%2147483647)/2147483647;e.fillStyle=gt.mustard,e.fillRect(0,0,2048,1280);let n=1024,r=820,a=26;for(let c=0;c<a;c+=2){let h=c/a*Math.PI*2+.03,u=(c+1)/a*Math.PI*2+.03;e.fillStyle=gt.mustardLight,e.beginPath(),e.moveTo(n,r),e.lineTo(n+2600*Math.cos(h+(i()-.5)*.012),r+2600*Math.sin(h)),e.lineTo(n+2600*Math.cos(u+(i()-.5)*.012),r+2600*Math.sin(u)),e.fill()}for(let c=0;c<5200;c++){let h=i()*Math.PI*2,u=80+i()*1500,d=30+i()*160;e.strokeStyle=i()>.5?`rgba(255,236,170,${.02+i()*.05})`:`rgba(140,72,8,${.02+i()*.05})`,e.lineWidth=1+i()*5,e.beginPath(),e.moveTo(n+u*Math.cos(h),r+u*Math.sin(h)),e.lineTo(n+(u+d)*Math.cos(h+.004),r+(u+d)*Math.sin(h+.004)),e.stroke()}let o=(c,h,u,d,f)=>{e.save(),e.translate(c,h),e.rotate(d),e.beginPath();for(let p=0;p<10;p++){let b=p%2?u*.45:u,m=-Math.PI/2+p*Math.PI/5;e.lineTo(b*Math.cos(m),b*Math.sin(m))}e.closePath(),e.fillStyle=f,e.fill(),e.restore()};for(let[c,h,u]of[[250,300,54],[520,180,34],[1530,170,40],[1810,330,58],[170,640,36],[1890,700,38],[780,110,26],[1270,95,28]])o(c,h,u,i()-.5,gt.cream);for(let c of[330,690,1040,1395,1745]){e.fillStyle="rgba(70,30,0,.38)",e.fillRect(c,0,3,1280),e.fillStyle="rgba(255,240,190,.22)",e.fillRect(c+3,0,2,1280);for(let h=60;h<1280;h+=210)for(let u of[-14,17])e.fillStyle="rgba(60,25,0,.5)",e.beginPath(),e.arc(c+u,h+i()*8,3.2,0,7),e.fill()}let l=new Zi(s);return l.colorSpace=At,l.anisotropy=8,l}var bc=class{constructor(e,{shadows:t=2048}={}){let i=this.renderer=new ic({canvas:e,antialias:!0,powerPreference:"high-performance"});i.shadowMap.enabled=!0,i.shadowMap.type=bs,i.toneMapping=Ra,i.toneMappingExposure=.92;let n=this.scene=new ls;n.background=new Ie("#120709"),this.camera=new Wt(27,16/9,.1,120);let r=new _r(i);n.environment=r.fromScene(new rc,.05).texture,n.environmentIntensity=.16;let a=this.key=new Ai("#ffdcaa",820,60,.3,.45,1.75);a.position.set(-7.5,15.5,17),a.target.position.set(.8,3.6,0),a.castShadow=!0,a.shadow.mapSize.set(t,t),a.shadow.bias=-4e-4,a.shadow.normalBias=.03,a.shadow.radius=5,a.shadow.camera.near=8,a.shadow.camera.far=40;let o=new Ai("#ff9f5a",120,50,.5,.9,1.75);o.position.set(11,8,15),o.target.position.set(.5,4,0);let l=new Ai("#8fdcff",420,40,.6,.8,1.7);l.position.set(6.5,12,-6.5),l.target.position.set(.5,5,.5);let c=new Ai("#ff8a5c",300,40,.6,.8,1.7);c.position.set(-8,9.5,-5.5),c.target.position.set(0,5,.5);let h=new Ai("#ffc063",95,40,.85,1,1.5);h.position.set(0,-.4,-2),h.target.position.set(0,7.5,-6.4),n.add(a,a.target,o,o.target,l,l.target,c,c.target,h,h.target,this.hemi=new Ma("#ffd9a0","#6a1f18",.3));let u=new bt;for(let g=0;g<15;g++){let v=new Se(new ii(2.02,.4,12,2,.035),Cn(g%3?"#a8693a":"#98592e","#5b2f15",{rough:.5,scale:.55}));v.geometry.translate(0,0,g*7.7),v.position.set((g-7)*2.05,Za-.2,-1.2-g*7.7),v.receiveShadow=!0,u.add(v)}n.add(u);let d=new Se(new ii(32,1.7,.5,3,.08),Ye("#5e0b18",{rough:.5,coat:.3}));d.position.set(0,Za-1,5.05),n.add(d);let f=new Se(new ii(32,.16,.62,3,.06),Ye(gt.gold,{rough:.35,metal:.7}));f.position.set(0,Za-.08,5.06),n.add(f);let p=new Se(new ui(30,18.75),new Dt({map:_w(),roughness:.9}));p.position.set(.2,6.6,-5.4),p.receiveShadow=!0,n.add(p);let b=new bt,m=new Se(new ii(6.2,1.95,2.3,5,.16),Ye("#8c3f22",{rough:.6,coat:.2,grainy:.2}));b.add(m);for(let g of[-2.1,2.1]){let v=new Se(new ii(.34,2.02,2.38,3,.06),Cn("#b67a43","#7a4722",{scale:1.4}));v.position.x=g,b.add(v)}for(let g of[-3,3])for(let v of[-.86,.86]){let _=new Se(new ii(.42,.42,2.42,3,.1),Ye(gt.gold,{rough:.35,metal:.85}));_.position.set(g,v,0),b.add(_)}b.traverse(g=>{g.isMesh&&(g.castShadow=g.receiveShadow=!0)}),b.position.set(.1,Za+.98,-.85),n.add(b),this.curtains=[1,-1].map(g=>{let v=wm(gt.velvet);v.side=g>0?Ri:Xt,v.shadowSide=Gt,v.userData.uniforms.uSide.value=g,v.userData.uniforms.uW.value=yw/2+.6,v.userData.uniforms.uH.value=13.2;let _=new Se(new ui(1,1,260,40),v);return _.position.set(0,Za+.03,2.9),_.frustumCulled=!1,_.castShadow=!0,_.receiveShadow=!0,_.customDepthMaterial=void 0,n.add(_),_}),this.time=0,this.card=new mc,this.card.group.position.set(.95,0,9.7),this.card.group.scale.setScalar(.84),this.card.base=3.36,n.add(this.card.group),this.mood=new Ke(0,70,14),this.out=new Ke(0,130,15),this.keyPower=a.intensity,this.backPower=h.intensity,this.back=h,this.fill=o,this.fillPower=o.intensity}async load(e){let[t,i,n]=await Promise.all([Lm(e),Dm(e),Nm(e)]);return this.viv=t,this.you=i,this.pike=n,this.box(n),this.teeth=new gc,this.boxGroup.add(this.teeth.group),this.crowd(),i.scene.position.set(-1.55,0,0),i.scene.rotation.y=this.turn=.42,t.scene.position.set(1.22,2.02,.95),t.scene.rotation.y=-.2,t.scene.scale.setScalar(.88),this.pair=new bt,this.pair.add(i.scene,t.scene),this.pair.position.set(.2,0,-.75),this.scene.add(this.pair),this}box(e){let t=this.boxGroup=new bt,i=Ye(gt.gold,{rough:.3,metal:.9,grainy:.12}),n=Ye("#7a1022",{rough:.7,sheen:1}),r=Ye("#f3dfb6",{rough:.6,grainy:.1});((f,p,b,m,g=0)=>{let v=[];for(let y=0;y<=14;y++){let S=y/14;v.push(new se(f+g*Math.sin(S*Math.PI),p*S))}let _=new Se(new ds(v,56,-Math.PI*.62,Math.PI*1.24),b);return _.position.y=m,b.side=Gt,t.add(_),_})(2.35,1.75,r,-.35,.16);let o=new Se(new en(2.4,.15,14,60,Math.PI*1.24),n);o.rotation.set(-Math.PI/2,0,Math.PI*.88),o.position.y=1.44,t.add(o);for(let[f,p]of[[1.26,.06],[-.35,.1],[-.14,.05]]){let b=new Se(new en(2.37,p,10,60,Math.PI*1.24),i);b.rotation.copy(o.rotation),b.position.y=f,t.add(b)}for(let f=-3;f<=3;f++){let p=f*.42,b=new Se(new Ft(.15,20,14),i);b.scale.set(1,1,.45),b.position.set(2.5*Math.sin(p),.52,2.5*Math.cos(p)),b.rotation.y=p,t.add(b)}let l=new Se(new Ei(2.3,2.3,7.6,40,1,!0,Math.PI*.5,Math.PI),Ye("#4a0c18",{rough:.95,sheen:.6}));l.material.side=Gt,l.position.y=3.4,t.add(l);let c=new ds([new se(2.5,0),new se(2.46,.5),new se(2.36,1),new se(2.42,1.35)],168,-Math.PI*.62,Math.PI*1.24),h=c.attributes.position;for(let f=0;f<h.count;f++){let p=Math.atan2(h.getX(f),h.getZ(f));h.getY(f)<.01&&h.setY(f,-.34*Math.abs(Math.sin(p*6)));let b=1+.018*Math.sin(p*60);h.setX(f,h.getX(f)*b),h.setZ(f,h.getZ(f)*b)}c.computeVertexNormals();let u=new Se(c,n);u.position.y=5.75,t.add(u);for(let[f,p]of[[7.1,.11],[6.75,.05]]){let b=new Se(new en(2.43,p,10,60,Math.PI*1.24),i);b.rotation.copy(o.rotation),b.position.y=f,t.add(b)}for(let f of[-1,1]){let p=[];for(let _=0;_<=24;_++){let y=_/24;p.push(new se(.2+.26*Math.pow(Math.abs(y-.36)*1.55,1.3),y*4.6))}let b=new ds(p,40),m=b.attributes.position;for(let _=0;_<m.count;_++){let y=Math.atan2(m.getX(_),m.getZ(_)),S=1+.16*Math.sin(y*9);m.setX(_,m.getX(_)*S),m.setZ(_,m.getZ(_)*S)}b.computeVertexNormals();let g=new Se(b,n);g.position.set(f*2.12,1.5,.75),t.add(g);let v=new Se(new en(.24,.06,10,24),i);v.rotation.x=Math.PI/2,v.position.set(f*2.12,1.5+4.6*.36,.75),t.add(v)}t.traverse(f=>{f.isMesh&&(f.castShadow=f.receiveShadow=!0)}),e.scene.position.set(0,-.35,.25),t.add(e.scene);let d=this.boxLamp=new Ai("#ffe0b0",46,12,.62,.7,1.6);d.position.set(-1.6,6.4,5.6),d.target=e.parts.pike_head,t.position.set(6.35,2.3,3.4),t.rotation.y=-.62,t.scale.setScalar(.86),this.scene.add(t),t.updateMatrixWorld(!0),d.position.applyMatrix4(t.matrixWorld),this.scene.add(d)}crowd(){let e=new Dt({color:"#2b0d12",roughness:1}),t=new Dt({color:"#1c0a10",roughness:.9});this.heads=[];let i=3,n=()=>(i=i*16807%2147483647)/2147483647,r=a=>{let o=new bt,l=(c,h,u,d,f=e)=>{let p=new Se(c,f);return p.position.set(h,u,d),o.add(p),p};l(new Ft(.62,28,20),0,0,0).scale.set(.92,1.08,.95),l(new or(.62,.8,8,20),0,-1.55,0).rotation.z=Math.PI/2,l(new Ei(.24,.28,.6,16),0,-.75,0);for(let c of[-1,1])l(new Ft(.15,12,10),c*.58,-.05,0);if(a===1&&(l(new Ei(.5,.46,.75,28),0,.92,0,t),l(new Ei(.78,.78,.06,32),0,.55,0,t)),a===2&&(l(new Ft(.34,20,14),0,.82,.1),l(new Ft(.66,24,16),0,.12,.08)),a===3)for(let c of[-1,1]){let h=l(new or(.13,.75,6,12),c*.26,1,0);h.rotation.z=-c*.22}if(a===4&&(l(new Ft(.66,24,12,0,7,0,Math.PI/2),0,.2,0,t),l(new Ei(.5,.5,.05,24),0,.22,-.5,t)),a===5)for(let c of[-1,1])l(new Ft(.33,18,14),c*.62,.5,0);return o};[[-7.6,1],[-6,0],[-4.5,3],[-2.9,2],[2.6,4],[4.2,0],[5.8,5],[7.4,1],[9,2]].forEach(([a,o],l)=>{let c=r(o);c.position.set(a*.86,2.15+n()*.35,8.4+n()*.5),c.userData={y:c.position.y,p:n()*6,s:.8+n()*.5,d:0,v:0},this.heads.push(c),this.scene.add(c)})}stand(e){this.standing=e}solo(e){this.alone=e,this.viv.scene.visible=!e,this.boxGroup.visible=!e;for(let t of this.heads)t.visible=!e}size(e,t,i=1){this.renderer.setPixelRatio(i),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.placed&&this.shift(...this.placed),this.camera.updateProjectionMatrix()}shift(e,t=0,i=1){this.placed=e?[e,t,i]:null;let n=this.camera,r=n.aspect*1e3;e?n.setViewOffset(r,1e3,(r-r*i)/2-e*r*i,(1e3-1e3*i)/2+t*1e3*i,r*i,1e3*i):n.clearViewOffset()}look(e,t,i=27){let n=Math.min(1.6,Math.max(1,1.72/this.camera.aspect));n>1&&(i=360/Math.PI*Math.atan(Math.tan(i*Math.PI/360)*n)),this.camera.position.set(...e),this.camera.lookAt(...t),this.camera.fov!==i&&(this.camera.fov=i,this.camera.updateProjectionMatrix())}update(e,t){this.time+=e;for(let l of this.curtains)l.material.userData.uniforms.uOpen.value=t.open??1,l.material.userData.uniforms.uTime.value=this.time;this.card.update(e,this.time);let i=this.mood.to(t.mood||0,e);this.key.intensity=this.keyPower*(1-.8*i),this.hemi.intensity=.3*(1-.6*i),this.scene.environmentIntensity=.16*(1-.6*i),this.back.intensity=this.backPower*(1-.9*i),this.fill.intensity=this.fillPower*(1-.6*i),this.boxLamp&&(this.boxLamp.intensity=this.alone?0:46*(1+2.2*i));let n=t.laugh||0,r=t.scare||0;for(let l of this.heads||[]){let c=l.userData,h=n*(.16+.12*Math.sin(this.time*13*c.s+c.p))+.02*Math.sin(this.time*.9+c.p)-r*.12;c.v+=((h-c.d)*160-c.v*14)*Math.min(e,.02),c.d+=c.v*Math.min(e,.02),this.rise=(this.rise||0)+((this.standing||0)-(this.rise||0))*Math.min(1,e*.45),l.position.y=c.y+c.d+this.rise*(.55+.25*c.s),l.rotation.z=n*.07*Math.sin(this.time*9*c.s+c.p)}this.away||(this.pair.visible=(t.open??1)>.015);let a=this.out.to(t.peek?1:0,e),o=!!t.peek||a>.02;if((o||this.peeking)&&this.through(o,a),this.you){let l=t.you||{};this.you.pose({...l,yaw:(l.yaw||0)-this.turn*.9},e)}this.pike&&(this.pike.pose({t:this.time,...t.pike||{}},e),this.teeth.pose(t.teeth,e,this.pike.parts.pike_gap,this.camera)),this.viv&&this.viv.pose({t:this.time,alive:1,mouth:0,...t.viv||{},nod:o?-.62:0},e)}through(e,t){let i=this.viv.scene;if(e&&!this.peeking&&(this.seat=[i.position.clone(),i.rotation.clone()]),this.you.scene.visible=!e,!this.below){let n=new Set;this.viv.parts.viv_head.traverse(r=>n.add(r)),this.below=[],i.traverse(r=>{r.isMesh&&!n.has(r)&&this.below.push(r)})}if(e!==!!this.peeking)for(let n of this.below)n.layers.set(e?9:0);e?(this.pair.visible=!0,i.position.set(-.2,1.75,.7+2.1*t),i.rotation.set(.62,0,0)):(i.position.copy(this.seat[0]),i.rotation.copy(this.seat[1])),this.peeking=e}ease(e){this.level=e,vm([10,6,6,4,4][e]),this.renderer.shadowMap.autoUpdate=e===0,this.shadowStep=[1,2,2,3,3][e]}get sharp(){return[1,1,.84,.72,.6][this.level||0]}get weak(){let e=this.renderer.getContext(),t=e.getExtension("WEBGL_debug_renderer_info"),i=t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):"";return/Intel(?!.*Arc)|Radeon.*(Graphics|Vega|\b\d{3}M)|Adreno|Mali|PowerVR|SwiftShader|Basic Render/i.test(i)}render(){this.level&&(this.tickShadow=(this.tickShadow||0)+1,this.tickShadow%this.shadowStep===0&&(this.renderer.shadowMap.needsUpdate=!0)),this.renderer.render(this.scene,this.camera)}};var st=(s,e)=>s+Math.random()*(e-s),xc=class{constructor(e){this.stage=e,this.scene=e.scene,this.live=[],this.splats=[],this.wet=new Ct({vertexColors:!0,roughness:.22,clearcoat:1,clearcoatRoughness:.12,side:Gt}),this.pip=new Ft(1,10,8).scale(.027,.044,.018),this.pipSkin=new Ct({color:"#ffd873",roughness:.3,clearcoat:1}),this.dot=new Ft(1,14,10),this.dot.setAttribute("color",new it(new Float32Array(this.dot.attributes.position.count*3).map((l,c)=>[.82,.1,.035][c%3]),3));let t=Ye("#d92a1c",{rough:.25,coat:.8,grainy:.1}),i=Ye("#3f7d2c",{rough:.7});this.red=t,this.green=i;{let l=new cr;l.moveTo(0,.02),l.quadraticCurveTo(.085,.1,0,.42),l.quadraticCurveTo(-.085,.1,0,.02),this.leaf=new xa(l,{depth:.02,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:6});let c=this.leaf.attributes.position;for(let h=0;h<c.count;h++)c.setZ(h,c.getZ(h)+.55*c.getY(h)**2);this.leaf.computeVertexNormals()}this.tomato=()=>{let l=new bt,c=new Se(new Ft(.42,28,20),t);c.scale.y=.86,l.add(c);for(let h=0;h<5;h++){let u=new Se(new la(.07,.3,6),i);u.position.set(.12*Math.sin(h*1.26),.36,.12*Math.cos(h*1.26)),u.rotation.set(1.2*Math.cos(h*1.26),0,-1.2*Math.sin(h*1.26)),l.add(u)}return l.traverse(h=>{h.castShadow=!0}),l};let n=Ye("#c81633",{rough:.6,sheen:1});this.rose=()=>{let l=new bt,c=new Se(new Ei(.03,.03,1.1,6),i);c.position.y=-.55,l.add(c);for(let h=0;h<7;h++){let u=new Se(new Ft(.13,10,8),n);u.scale.set(1,1.1,.5),u.position.set(.1*Math.sin(h*.9)*(h/7+.3),.06,.1*Math.cos(h*.9)*(h/7+.3)),u.rotation.y=h*.9,l.add(u)}return l.traverse(h=>{h.castShadow=!0}),l},this.drops=new zi(new Ft(.09,8,6),t,40),this.drops.count=0,this.drops.frustumCulled=!1,this.bits=[],this.scene.add(this.drops);let r=new zn([[-16,0,0],[-6,0,0],[0,0,0],[.9,.05,0],[1.75,.45,0],[2,1.25,0],[1.55,1.95,0],[.75,2.05,0],[.25,1.7,0]].map(l=>new L(...l)),!1,"catmullrom",.4),a=new fs(r,160,.15,14),o=Ye("#f5ead2",{rough:.35,coat:.6});o.onBeforeCompile=(l=>(c,h)=>{l(c,h),c.fragmentShader=c.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.55,.02,.04), step(.5, fract(vBase.x * .9 + vBase.y * .9)));`)})(o.onBeforeCompile),o.customProgramCacheKey=()=>"hook",this.hook=new Se(a,o),this.hook.castShadow=!0,this.hook.visible=!1,this.scene.add(this.hook)}async warm(){let e=this.stage.you.parts.you_head,t=this.tomato(),i=this.rose();this.splat(e,new L(.42,2.28,1.2)),this.scene.add(t,i),this.hook.visible=this.stage.teeth.group.visible=!0,this.drops.count=1,await this.stage.renderer.compileAsync(this.scene,this.stage.camera),this.stage.render(),this.scene.remove(t,i),this.hook.visible=this.stage.teeth.group.visible=!1,this.drops.count=0,this.bits=[],this.clean()}throwTomato(){let e=this.stage.you.parts.you_head,t=this.tomato(),i=new L(st(-7,5),1.6,9.2),n=this.splats.length,r=new L(...(this.spots||[[.42,2.28,1.2],[-.72,1.12,1.2],[.1,1.62,1.5]])[n%3]);return this.scene.add(t),new Promise(a=>this.live.push({g:t,t:0,T:.62,from:i,to:()=>e.localToWorld(r.clone()),high:2.6,spin:[9,5,3],land:()=>{this.scene.remove(t),this.splat(e,r,[.6,.56,.8][n%3]),a(r)}}))}relief(e){if(this.map)return this.map;let t=150,i=190,n=-1.75,r=-.7,a=.0235,o=new Float32Array(t*i).fill(-9),l=new Ve,c=[new L,new L,new L],h=new Ve;e.updateWorldMatrix(!0,!0),l.copy(e.matrixWorld).invert(),e.traverse(d=>{if(!d.isMesh||d.isInstancedMesh||d.userData.wet)return;let f=d.geometry,p=f.attributes.position,b=f.index,m=b?b.count:p.count;h.multiplyMatrices(l,d.matrixWorld);for(let g=0;g<m;g+=3){for(let w=0;w<3;w++)c[w].fromBufferAttribute(p,b?b.getX(g+w):g+w).applyMatrix4(h);if(Math.max(c[0].z,c[1].z,c[2].z)<0)continue;let v=c.map(w=>[(w.x-n)/a,(w.y-r)/a]),_=Math.max(0,Math.floor(Math.min(v[0][0],v[1][0],v[2][0]))),y=Math.min(t-1,Math.ceil(Math.max(v[0][0],v[1][0],v[2][0]))),S=Math.max(0,Math.floor(Math.min(v[0][1],v[1][1],v[2][1]))),M=Math.min(i-1,Math.ceil(Math.max(v[0][1],v[1][1],v[2][1]))),x=(v[1][0]-v[0][0])*(v[2][1]-v[0][1])-(v[2][0]-v[0][0])*(v[1][1]-v[0][1]);if(!(Math.abs(x)<1e-9))for(let w=S;w<=M;w++)for(let C=_;C<=y;C++){let A=((v[1][0]-C)*(v[2][1]-w)-(v[2][0]-C)*(v[1][1]-w))/x,P=((v[2][0]-C)*(v[0][1]-w)-(v[0][0]-C)*(v[2][1]-w))/x,U=1-A-P;if(A<-.3||P<-.3||U<-.3)continue;let I=A*c[0].z+P*c[1].z+U*c[2].z;I>o[w*t+C]&&(o[w*t+C]=I)}}});let u=d=>{let f=new Float32Array(o);for(let p=1;p<i-1;p++)for(let b=1;b<t-1;b++)f[p*t+b]=d(o,p*t+b);o.set(f)};u((d,f)=>Math.max(d[f],d[f-1],d[f+1],d[f-t],d[f+t]));for(let d=0;d<5;d++)u((f,p)=>{if(f[p]<-5)return f[p];let b=0,m=0;for(let g of[0,1,-1,t,-t,t+1,t-1,-t+1,-t-1])f[p+g]>-5&&(b+=f[p+g],m++);return b/m});return this.map=(d,f)=>{let p=Math.min(t-2,Math.max(0,(d-n)/a)),b=Math.min(i-2,Math.max(0,(f-r)/a)),m=Math.floor(p),g=Math.floor(b),v=p-m,_=b-g,y=[o[g*t+m],o[g*t+m+1],o[(g+1)*t+m],o[(g+1)*t+m+1]],S=Math.max(...y);if(S<-5)return null;let M=y.map(x=>x<-5?S:x);return(M[0]*(1-v)+M[1]*v)*(1-_)+(M[2]*(1-v)+M[3]*v)*_}}splat(e,t,i=.62){let n=this.relief(e),r=new bt,a=(w,C=this.wet)=>{let A=new Se(w,C);return A.userData.wet=!0,A.castShadow=A.receiveShadow=!0,r.add(A),A},o=16,l=132,c=[st(0,6),st(0,6),st(0,6),st(0,6)],h=Array.from({length:13},(w,C)=>({a:C/13*6.283+st(-.2,.2),h:st(.1,.62)*(C%2?1:.5),w:st(.06,.13)})),u=w=>{let C=.62+.07*Math.sin(2*w+c[0])+.06*Math.sin(3*w+c[1])+.04*Math.sin(7*w+c[2]);for(let A of h){let P=Math.abs(w-A.a)%6.283;P>3.1416&&(P=6.283-P),C+=A.h*Math.exp(-(P*P)/(2*A.w*A.w))*.55}return C*i},d=(w,C)=>Math.sin(w*13+c[0])*Math.sin(C*11+c[1])+.6*Math.sin(w*27+C*19+c[2])+.4*Math.sin(C*41-w*23+c[3]),f=[],p=[],b=[];for(let w=0;w<=o;w++)for(let C=0;C<l;C++){let A=C/l*6.2832,P=w/o,U=u(A)*P,I=t.x+U*Math.cos(A),F=t.y+U*Math.sin(A)*.96,B=Math.hypot(U/i,0),X=Math.sqrt(Math.max(0,1-P**5)),O=d(I*1,F*1),q=.012+X*(.065*Math.exp(-B*1.3)+.045)+X*.016*O*(1-.5*B),V=n(I,F);for(let de=.95;V==null&&de>0;de-=.05)V=n(t.x+(I-t.x)*de,t.y+(F-t.y)*de);f.push(I,F,(V??t.z)+(P>.995?-.02:q));let $=Math.min(1,Math.max(0,.45+.3*O-.25*P)),re=Math.max(0,Math.min(1,(.58-P)*2.6+.35*O));p.push(.74+.22*re,.055+.05*$+.2*re,.022+.055*re)}for(let w=0;w<o;w++)for(let C=0;C<l;C++){let A=w*l+C,P=w*l+(C+1)%l,U=A+l,I=P+l;b.push(A,U,P,P,U,I)}let m=new Et;m.setAttribute("position",new it(f,3)),m.setAttribute("color",new it(p,3)),m.setIndex(b),m.computeVertexNormals(),a(m);let g=(w,C,A)=>new L(w,C,(n(w,C)??t.z)+A);for(let w=0;w<30;w++){let C=st(0,6.28),A=st(.08,.66)*i,P=a(this.pip,this.pipSkin);P.position.copy(g(t.x+A*Math.cos(C),t.y+A*Math.sin(C),.085-.05*(A/i))),P.rotation.set(st(-.4,.4),st(-.4,.4),st(0,6))}for(let w=0;w<14;w++){let C=st(0,6.28),A=st(.95,1.75)*i,P=st(.018,.062),U=t.x+A*Math.cos(C),I=t.y+A*Math.sin(C);if(n(U,I)==null)continue;let F=a(this.dot);F.scale.set(P,P*st(1,1.6),P*.55),F.position.copy(g(U,I,0))}let v=new bt,_=t.x+.16*i,y=t.y+.22*i;for(let w=0;w<5;w++){let C=new Se(this.leaf,this.green);C.userData.wet=!0,C.rotation.z=w*1.2566+c[0],C.castShadow=!0,v.add(C)}v.position.copy(g(_,y,.105)),v.rotation.set(st(-.3,.1),st(-.3,.3),0),v.scale.setScalar(i*1.05),r.add(v);let S=[-.55,-.12,.34,.68].slice(0,2+Math.floor(st(1,3))).map(w=>({x:t.x+w*i*.8+st(-.04,.04),y:t.y-i*.28,long:st(.5,1.15)*i*1.25,w:st(.036,.062),sway:st(0,6),m:a(new Et)}));for(let w of S){let P=[];for(let U=0;U<22;U++)for(let I=0;I<6;I++){let F=U*7+I;P.push(F,F+6+1,F+1,F+1,F+6+1,F+6+2)}w.m.geometry.setAttribute("position",new zt(new Float32Array(483),3)),w.m.geometry.setAttribute("color",new zt(new Float32Array(483).map((U,I)=>[.8,.085,.03][I%3]),3)),w.m.geometry.setIndex(P),w.m.frustumCulled=!1}e.add(r);let M={g:r,age:0,runs:S,z:n,at:t};this.splats.push(M),this.creep(M),r.scale.setScalar(1);let x=e.localToWorld(new L(t.x,t.y,(n(t.x,t.y)??t.z)+.1));for(let w=0;w<26;w++)this.bits.push({p:x.clone(),v:new L(st(-5,5),st(0,6),st(2,7)),r:st(.35,1.4),age:0})}creep(e){let t=1-Math.exp(-e.age*.75),i=22,n=6;for(let r of e.runs){let a=r.m.geometry.attributes.position,o=r.long*t+.02;for(let l=0;l<=i;l++){let c=l/i,h=r.y-o*c,u=r.x+.03*Math.sin(c*4+r.sway)*c,d=r.w*(.75+.55*Math.exp(-(((c-.93)/.09)**2))+.5*Math.exp(-c*7))*Math.sqrt(Math.max(0,1-Math.max(0,(c-.93)/.07)**2));for(let f=0;f<=n;f++){let p=f/n*2-1,b=u+p*d,m=e.z(b,h)??e.z(u,h)??-.4;a.setXYZ(l*(n+1)+f,b,h,m+.006+Math.sqrt(Math.max(0,1-p*p))*d*.62)}}a.needsUpdate=!0,r.m.geometry.computeVertexNormals()}}roses(e=7){for(let t=0;t<e;t++){let i=this.rose();i.scale.setScalar(1.15),this.scene.add(i);let n=new L(st(-6,5),-.75,st(1.8,4.2));this.live.push({g:i,t:-t*.13-st(0,.12),T:st(.8,1.1),from:new L(n.x+st(-2,2),1.2,9.4),to:()=>n,high:st(2.5,4.2),spin:[st(3,8),st(-4,4),st(-5,5)],land:()=>{i.rotation.set(1.5,st(0,6),st(-.3,.3)),(this.floor||=[]).push(i)}})}}clean(){for(let e of this.splats)e.g.parent?.remove(e.g),e.g.traverse(t=>{t.isMesh&&t.geometry!==this.pip&&t.geometry!==this.dot&&t.geometry!==this.leaf&&t.geometry.dispose()});for(let e of this.floor||[])this.scene.remove(e);this.splats=[],this.floor=[]}async pull(e){let t=this.hook,i=this.stage.pair,n=i.position.x;t.visible=!0;let r=a=>a*a*(3-2*a);for(let a=0;a<1;a+=await e()/.75)t.position.set(-13+11.05*r(Math.min(1,a)),4.55,.9);for(let a=0;a<1;a+=await e()/.4)t.position.x=-1.95+.12*Math.sin(a*40)*(1-a);for(let a=0;a<1;a+=await e()/1){let o=-16*a*a;i.position.x=n+o,i.rotation.z=.25*Math.min(1,a*4),t.position.x=-1.95+o}t.visible=!1,this.stage.away=!0,i.visible=!1,i.position.x=n,i.rotation.z=0}update(e){for(let n of this.live){if(n.t+=e/n.T,n.t<0){n.g.visible=!1;continue}n.g.visible=!0;let r=Math.min(1,n.t),a=n.to();n.g.position.lerpVectors(n.from,a,r),n.g.position.y+=Math.sin(r*Math.PI)*n.high,n.g.rotation.x+=n.spin[0]*e,n.g.rotation.y+=n.spin[1]*e,n.g.rotation.z+=n.spin[2]*e,r>=1&&(n.gone=!0,n.land())}this.live=this.live.filter(n=>!n.gone);for(let n of this.splats)n.age+=e,n.age<5&&this.creep(n);let t=new Ve,i=0;for(let n of this.bits)n.age+=e,n.v.y-=16*e,n.p.addScaledVector(n.v,e),n.age<.9&&i<40&&this.drops.setMatrixAt(i++,t.makeScale(n.r,n.r,n.r).setPosition(n.p));this.bits=this.bits.filter(n=>n.age<.9),this.drops.count=i,this.drops.instanceMatrix.needsUpdate=!0}};function vc({chest:s,breaths:e=[],chestSeen:t=!0}){if(!t)return!1;let i=s.at(-1)?.[0],n=Math.max(0,...e.filter(([r])=>r>i-30).map(([,r])=>r));return n>0&&bd(s,5)<n*.25}function bd(s,e){let t=s.at(-1)?.[0],i=s.filter(([n])=>n>t-e).map(n=>n[1]).sort((n,r)=>n-r);return i.length<e*6?1/0:i[Math.floor(i.length*.9)]-i[Math.floor(i.length*.1)]}var Xn=class{constructor(){this._f={}}on(e,t){return(this._f[e]||=[]).push(t),()=>{this._f[e]=this._f[e].filter(i=>i!==t)}}emit(e,...t){for(let i of this._f[e]||[])i(...t)}};var Bm=[33,263],ww=168,Mw=10,Sw=1,Tw=152,zm=[[13,14],[82,87],[312,317]],jn=["gap","height","width","jaw"],Ar=(s,e)=>Math.hypot(s.x-e.x,s.y-e.y);function _d(s){let e=Math.sqrt(Math.max(1e-6,Ar(s[Bm[0]],s[Bm[1]])*Ar(s[Mw],s[ww]))),t=zm.reduce((i,[n,r])=>i+Ar(s[n],s[r]),0)/zm.length/e;return{size:e,gap:t,height:Ar(s[0],s[17])/e,width:Ar(s[61],s[291])/e,jaw:Ar(s[Sw],s[Tw])/e}}var Gm={gap:1,height:.8,width:.5,jaw:.35},Ew=.012,Hm=.4,vd={yaw:.012,nod:.01,roll:.01,size:.006,yaw2:.004,nod2:.004,both:.004},Pn=Object.keys(vd),xd=Pn.length,yd=class{constructor(){this.n=0,this.xx=Pn.map(()=>Pn.map(()=>0)),this.xy=Object.fromEntries(jn.map(e=>[e,Pn.map(()=>0)])),this.w=Object.fromEntries(jn.map(e=>[e,Pn.map(()=>0)]))}learn(e,t){this.n++;let i=Math.max(1/this.n,1/900),n=Pn.map(r=>e[r]/vd[r]);for(let r=0;r<xd;r++){for(let a=0;a<xd;a++)this.xx[r][a]+=i*(n[r]*n[a]-this.xx[r][a]);for(let a of jn)this.xy[a][r]+=i*(n[r]*t[a]-this.xy[a][r])}if(this.n>30&&this.n%10===0)for(let r of jn)this.w[r]=Aw(this.xx,this.xy[r],.6)}of(e,t){let i=0;for(let n=0;n<xd;n++)i+=this.w[t][n]*(e[Pn[n]]/vd[Pn[n]]);return i}};function Aw(s,e,t){let i=s.map((r,a)=>[...r.map((o,l)=>o+(a===l?t:0)),e[a]]),n=i.length;for(let r=0;r<n;r++){let a=r;for(let o=r+1;o<n;o++)Math.abs(i[o][r])>Math.abs(i[a][r])&&(a=o);[i[r],i[a]]=[i[a],i[r]];for(let o=0;o<n;o++)if(o!==r){let l=i[o][r]/i[r][r];for(let c=r;c<=n;c++)i[o][c]-=l*i[r][c]}}return i.map((r,a)=>r[n]/r[a])}var Vm={gap:.0022,height:.003,width:.0035,jaw:.0045},Wm=1.8,yc=class{constructor(e={}){this.fast=e.fast||.045,this.slow=e.slow||.45,this.hold=e.hold||.12,this.noise={...Vm},this.head=new yd,this.limit=e.limit||5,this.reset()}reset(){this.f=null,this.s=null,this.t=null,this.move=0,this.restSamples=[]}push(e,t,i,n){let r=_d(e),a=i&&{yaw:i.yaw,nod:i.nod,roll:i.roll,size:Math.log(r.size),yaw2:i.yaw**2,nod2:(i.nod-Hm)**2,both:i.yaw*(i.nod-Hm)};if(!this.f||t-this.t>.5||t<this.t)return this.f={...r},this.s={...r},this.hf=a&&{...a},this.hs=a&&{...a},this.t=t,this.move=0,{...r,move:0,raw:0};let o=Math.max(.001,t-this.t);this.t=t;let l=1-Math.exp(-o/this.fast),c=1-Math.exp(-o/this.slow),h=0,u=0,d={},f={};for(let b of jn)this.f[b]+=l*(r[b]-this.f[b]),this.s[b]+=c*(r[b]-this.s[b]),d[b]=this.f[b]-this.s[b];if(a&&this.hf){for(let b of Pn)this.hf[b]+=l*(a[b]-this.hf[b]),this.hs[b]+=c*(a[b]-this.hs[b]),f[b]=this.hf[b]-this.hs[b];Math.abs(d.gap)>Ew&&(this.opened=t),n&&!(t-this.opened<.5)&&this.head.learn(f,d);for(let b of jn)d[b]-=this.head.of(f,b)}for(let b of jn){let m=d[b]/this.noise[b];h+=Gm[b]*m*m,u+=Gm[b]}let p=Math.sqrt(h/u);return this.move=Math.max(p,this.move*Math.exp(-o/this.hold)),{...r,move:this.move,raw:p,band:d}}learnRest(e){if(e.length<20)return!1;for(let t of jn){let i=e.map(r=>Math.abs(r[t])).sort((r,a)=>r-a),n=i[Math.floor(i.length*.5)]*1.4826;this.noise[t]=Math.max(Vm[t],n)}return!0}setLimit(e,t){let i=(a,o)=>{let l=[...a].sort((c,h)=>c-h);return l[Math.min(l.length-1,Math.floor(o*l.length))]},n=i(e,.9),r=i(t,.6);return this.limit=r>n?Math.max(Math.min(Wm,r*.67),Math.sqrt(n*r)):Math.max(Wm,n*1.15),{still:n,normal:r,limit:this.limit,clear:r>n*1.6}}},Rr=class{constructor(e={}){this.need=e.need||.15,this.rest=e.rest||1,this.reset()}reset(){this.over=0,this.t=null,this.quietUntil=0}push(e,t,i,n){let r=this.t==null?0:Math.min(.1,Math.max(0,i-this.t));if(this.t=i,!n||i<this.quietUntil)return this.over=0,{caught:!1,strain:Math.min(1,e/t)};this.over=e>t?this.over+r:Math.max(0,this.over-r*2);let a=this.over>=this.need;return a&&(this.over=0,this.quietUntil=i+this.rest),{caught:a,strain:Math.min(1,e/t)}}};var dn=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),wd=(s,e)=>e*Math.tanh(s/e),Rw=(s,e=.5)=>{let t=[...s].sort((i,n)=>i-n);return t[Math.floor(t.length*e)]||0},_i={r:{out:33,in:133,top:159,low:145,brow:105,iris:468,side:234,corner:61},l:{out:263,in:362,top:386,low:374,brow:334,iris:473,side:454,corner:291},nose:1,chin:152,crown:10};function Cw(s,e){let t=_=>({x:e-s[_].x,y:s[_].y}),i=_d(s),n=t(_i.r.out),r=t(_i.l.out),a={x:(n.x+r.x)/2,y:(n.y+r.y)/2},o=Math.atan2(n.y-r.y,n.x-r.x),l=Math.cos(-o),c=Math.sin(-o),h=_=>{let y=t(_),S=y.x-a.x,M=y.y-a.y;return{x:(S*l-M*c)/i.size,y:(S*c+M*l)/i.size}},u=h(_i.nose),d=h(_i.crown),f={roll:o,gap:i.gap,height:i.height,width:i.width,size:i.size,cx:a.x,cy:a.y},p=h(_i.r.side),b=h(_i.l.side);f.yaw=(u.x-(p.x+b.x)/2)/Math.max(.2,(p.x-b.x)/2),f.nod=u.y/Math.max(.2,u.y-d.y);let m=0,g=0,v=0;for(let _ of["r","l"]){let y=h(_i[_].out),S=h(_i[_].in),M=h(_i[_].top),x=h(_i[_].low),w=Math.hypot(y.x-S.x,y.y-S.y);f["lid_"+_]=Math.hypot(M.x-x.x,M.y-x.y)/w,f["brow_"+_]=(y.y+S.y)/2-h(_i[_].brow).y,f["corner_"+_]=h(_i[_].corner).y;let C=h(_i[_].iris),A=(C.x-(y.x+S.x)/2)/w,P=(C.y-(y.y+S.y)/2)/w;Math.abs(A)<.5&&Math.abs(P)<.5&&(m+=A,g+=P,v++)}return f.gazeX=v?m/v:0,f.gazeY=v?g/v:0,f}var Pw=["yaw","nod","roll","gap","width","lid_r","lid_l","brow_r","brow_l","corner_r","corner_l","gazeX","gazeY","cx","cy","size"],_c=class{constructor(){this.rest=null,this.seen=[],this.n=0,this.dark=-99,this.wink=0,this.winkL=this.winkR=-99,this.word=!1,this.pose={yaw:0,pitch:0,roll:0,jaw:0,lidL:0,lidR:0,browL:0,browR:0,gaze:{x:0,y:0},smile:0,sway:0,near:0}}sit(){this.rest=null,this.seen=[],this.asked=!0}learn(e=this.seen){if(e.length<8)return!1;this.rest={};for(let t of Pw)this.rest[t]=Rw(e.map(i=>i[t]),/^lid/.test(t)?.7:.5);return!0}push(e,t,i=!1){let n=Cw(e,t);this.seen.length<60&&(this.asked||!this.seen.length||Math.abs(n.yaw)<.12&&Math.abs(n.roll)<.16)&&(this.seen.push(n),this.learn(this.seen));let r=this.rest||n,a=this.pose;this.last=n,a.yaw=wd((n.yaw-r.yaw)*1.1,.42),a.pitch=wd((n.nod-r.nod)*3.2,.36),a.roll=wd(-(n.roll-r.roll)*1.15,.4),a.jaw=dn((n.gap-Math.min(r.gap,.05)-.012)/.22);let o=n.yaw-r.yaw,l=dn((Math.abs(o)-.08)/.1),c=n.lid_l/Math.max(.05,r.lid_l),h=n.lid_r/Math.max(.05,r.lid_r),u=(c+h)/2+((o<0?h:c)-(c+h)/2)*l,d=++this.n,f=i&&!this.word;this.word=i,u<.42?this.dark=d+1:f&&d-this.dark>12&&(this.dark=d+4),this.wink=!l&&Math.min(c,h)<.4&&Math.max(c,h)>.75?this.wink+1:0,this.wink>5&&(this[c<h?"winkL":"winkR"]=d+3);let p=u>1?Math.max(-.25,(1-u)*1.6):dn((.85-u)/.6);return a.lidL=a.lidR=p,this.dark>=d?a.lidL=a.lidR=1:(this.winkL>=d&&(a.lidL=1,a.lidR=0),this.winkR>=d&&(a.lidR=1,a.lidL=0)),a.browL=dn((n.brow_l-r.brow_l)*7,-1,1),a.browR=dn((n.brow_r-r.brow_r)*7,-1,1),a.gaze.x=dn((n.gazeX-r.gazeX)*4.5,-1,1),a.gaze.y=dn(-(n.gazeY-r.gazeY)*5,-1,1),a.smile=dn((n.width-r.width)*3+(r.corner_l-n.corner_l+(r.corner_r-n.corner_r))*4),a.sway=dn((n.cx-r.cx)/Math.max(40,r.size)*.5,-1,1),a.near=dn(n.size/Math.max(1,r.size)-1,-.4,.6),a}};var Iw=s=>{let e=[...s].sort((t,i)=>t-i);return e[e.length>>1]},wc=class extends Xn{constructor(e){super(),this.driver=new _c,this.meter=new yc,this.heckler=new Rr({need:.16,rest:1.2}),this.pose=this.driver.pose,this.pulse=null,this.pulseAt=0,this.pulses=[],this.restPulse=null,this.blinks=0,this.blinkAt=0,this.strain=0,this.move=0,this.listening=!1,this.strict=1,this.face=!1,this.faceAt=0,this.t=0,this.trace=[],this.chest=[],this.breaths=[],this.take=null,this.delay=0,this.proof={still:[],moving:[]},this.mode="",e.on("face",(t,i,n,r)=>this.look(t,i,n,r)),e.on("asleep",()=>this.wait(1e4)),e.on("shut",t=>{this.closed=t}),this.advice="",this.calm=!1,this.calmAt=0,e.on("hint",(t,i="Ok")=>{this.advice=t;let n=i==="Ok"||i==="FrameRateTooLow";(!n||!this.calm)&&(this.calmAt=performance.now()),this.calm=n}),this.room=null,this.talks=[],this.sees=!1,e.on("talking",(t,i)=>{this.sees=t,this.talks.push([i,t]),this.talks.length>900&&this.talks.shift()}),e.on("pulse",t=>this.beat(t)),e.on("trace",(t,i)=>{this.trace.push([i,t]),this.trace.length>600&&this.trace.shift()}),e.on("chest",(t,i)=>{this.chest.push([i,t]),this.chest.length>600&&this.chest.shift()}),e.on("breath",t=>{if(!t.stable||!this.chestSeen)return;this.breathAt=performance.now(),this.lastBreath=t.value;let i=bd(this.chest,12);i<1/0&&this.breaths.push([this.chest.at(-1)[0],i]),this.breaths.length>60&&this.breaths.shift()}),e.on("mood",t=>{this.mood=t,this.moodAt=performance.now(),this.emit("mood",t)})}look(e,t,i,n){this.points=e,this.driver.push(e,i,this.closed),this.pose=this.driver.pose;let r=this.meter.push(e,t,this.driver.last,this.quiet?this.quiet():!1);this.t=t,this.face=!0,this.faceAt=performance.now(),this.sit(e[10].y,e[152].y,i*9/16),n&&(this.delay+=(n-this.delay)*.05),this.move=r.raw;let a=this.pose.lidL>=1&&this.pose.lidR>=1;a&&!this.shut&&t-this.blinkAt>.15&&(this.blinks++,this.blinkAt=t,this.emit("blink")),this.shut=a;let o=this.meter.limit*this.strict,l=this.heckler.push(r.move,o,t,typeof this.listening=="function"?this.listening(t):this.listening);this.strain=l.strain,this.take&&r.band&&this.take.push({raw:r.raw,band:r.band,gap:r.gap,t}),l.caught&&this.emit("caught",t),this.emit("frame",{t,move:r.raw,limit:o})}beat(e){e.confidence!=null&&this.mode&&(this.proof[this.mode]||=[]).push(e.confidence),!(!e.stable||!(e.value>35&&e.value<210))&&(this.pulse=e.value,this.pulseAt=performance.now(),this.pulses.push([this.t,e.value]),this.pulses.length>900&&this.pulses.shift(),this.emit("pulse",e.value))}get now(){return this.pulse&&performance.now()-this.pulseAt<6e3?this.pulse:null}get recent(){return this.pulse&&performance.now()-this.pulseAt<14e3?this.pulse:null}get hunt(){return this.now?1:this.calm?Math.min(1,(performance.now()-this.calmAt)/12400):0}sit(e,t,i){let n=(i-t)/Math.max(1,t-e);this.room=this.room==null?n:this.room+(n-this.room)*.05,this.above=e/i}get chestSeen(){return this.room!=null&&this.room>.85}get breath(){return this.chestSeen&&performance.now()-this.breathAt<1e4?this.lastBreath:null}get seat(){return this.chestSeen?"":this.above>.2?"Tilt the screen a little towards you. The camera would like to see your shoulders.":"Sit a little further back, until the camera sees your shoulders."}get grin(){return this.mood&&performance.now()-this.moodAt<2500?this.mood.happy||0:this.pose.smile}get lost(){return performance.now()-this.faceAt>900}wait(e){this.face&&(this.faceAt=Math.min(performance.now(),this.faceAt+e))}rest(){return this.pulses.length&&(this.restPulse=Iw(this.pulses.slice(-12).map(e=>e[1]))),this.restPulse}witness(e,t){let i=this.talks.filter(([n])=>n>=e+.1&&n<=t+.1);return i.length>8?i.filter(([,n])=>n).length/i.length:null}begin(){this.take=[]}end(){let e=this.take||[];return this.take=null,e}calibrate({rest:e,normal:t,still:i}){return e&&this.meter.learnRest(e.slice(10).map(n=>n.band)),t&&i&&(this.limits=this.meter.setLimit(i.map(n=>n.raw),t.map(n=>n.raw))),{limit:this.meter.limit,noise:this.meter.noise,...this.limits}}restore(e){e?.limit&&(this.meter.limit=e.limit,this.meter.noise={...e.noise})}};var Lw=/head ?(phone|set)|ear ?(phone|bud|pod|piece)|air ?pod|\bbuds?\b|hands-?free/i,qm=/bluetooth|hands-?free|air ?pod|\bbuds?\d*\b/i,Dw=/array|built-?in|internal|integrated|realtek|macbook/i,Xm=s=>{let e=s.filter(t=>t.kind==="audiooutput");return(e.find(t=>t.deviceId==="default")||e[0])?.label||""},jm=s=>Lw.test(s);function Km(s,e){if(!qm.test(e))return null;let t=s.find(i=>i.kind==="audioinput"&&!/^(default|communications)$/.test(i.deviceId)&&!qm.test(i.label)&&Dw.test(i.label));return t?t.deviceId:null}var Mc=class{constructor(e=48e3,{ratio:t=1.55,wobble:i=.012}={}){this.rate=e,this.ratio=t,this.wobble=i,this.n=1<<Math.ceil(Math.log2(e*.35)),this.mask=this.n-1,this.buf=new Float32Array(this.n),this.w=0,this.near=Math.round(e*.004),this.minLag=Math.round(e/420),this.maxLag=Math.round(e/68),this.fadeLen=Math.round(e*.006),this.r=-this.near-this.maxLag,this.old=0,this.fade=0,this.t=0,this.hp=[0,0],this.bp=[0,0,0,0];let n=1900,r=1.1,a=2*Math.PI*n/e,o=Math.sin(a)/(2*r),l=Math.pow(10,7/40),c=1+o/l;this.pk=[(1+o*l)/c,-2*Math.cos(a)/c,(1-o*l)/c,-2*Math.cos(a)/c,(1-o/l)/c],this.hpA=Math.exp(-2*Math.PI*190/e)}at(e){let t=Math.floor(e),i=e-t,n=this.buf,r=this.mask;return n[t&r]*(1-i)+n[t+1&r]*i}lag(){let e=this.buf,t=this.mask,i=Math.floor(this.r),n=this.maxLag,r=0,a=this.maxLag,o=i-n,l=1e-6;for(let h=0;h<n;h+=4){let u=e[o+h&t];l+=u*u}for(let h=this.minLag;h<=this.maxLag;h+=2){let u=0,d=1e-6;for(let p=0;p<n;p+=4){let b=e[o+p&t],m=e[o+p-h&t];u+=b*m,d+=m*m}let f=u/Math.sqrt(l*d)-h*2e-5;f>r&&(r=f,a=h)}if(r>.25){let h=0,u=a;for(let d=a-2;d<=a+2;d++){let f=0;for(let p=0;p<n;p+=2)f+=e[o+p&t]*e[o+p-d&t];f>h&&(h=f,u=d)}a=u}let c=this.maxLag*.8;return a*Math.max(1,Math.round(c/a))}process(e,t,i=1){for(let n=0;n<e.length;n++){this.buf[this.w&this.mask]=e[n],this.w++,this.t+=1/this.rate;let r=this.ratio*(1+this.wobble*Math.sin(this.t*34)*Math.sin(this.t*3.1));this.r+=r,this.w-this.r<this.near+2&&(this.old=this.r,this.r-=this.lag(),this.fade=this.fadeLen);let a=this.at(this.r);if(this.fade>0){this.old+=r;let u=this.fade/this.fadeLen,d=.5-.5*Math.cos(Math.PI*u);a=a*(1-d)+this.at(Math.min(this.old,this.w-2))*d,this.fade--}let o=this.hpA*(this.hp[1]+a-this.hp[0]);this.hp[0]=a,this.hp[1]=o;let l=this.pk,c=this.bp,h=l[0]*o+l[1]*c[0]+l[2]*c[1]-l[3]*c[2]-l[4]*c[3];c[1]=c[0],c[0]=o,c[3]=c[2],c[2]=h,t[n]=Math.tanh(h*1.6*i)*.8}}},Kn=class{constructor(){this.env=0,this.top=.05,this.floor=.004,this.v=0}push(e,t){let i=e>this.env?1-Math.exp(-t/.012):1-Math.exp(-t/.055);this.env+=(e-this.env)*i,this.top=Math.max(this.env,this.top*Math.exp(-t/6),.008),this.floor+=(Math.min(this.env,.03)-this.floor)*(this.env<this.floor?.1:t*.05);let n=(this.env-this.floor*1.8)/Math.max(.004,this.top*.72-this.floor);return this.v=Math.max(0,Math.min(1,n)),Math.pow(this.v,.75)}},Sc=class{constructor(e=48e3,t=.005){let i=n=>1-Math.exp(-1/(e*n));this.open=t,this.e=0,this.g=0,this.hold=0,this.up=i(.002),this.down=i(.018),this.rise=i(.004),this.fall=i(.05),this.keep=e*.11}step(e){let t=Math.abs(e);this.e+=(t-this.e)*(t>this.e?this.up:this.down),this.e>this.open?this.hold=this.keep:this.hold>0&&this.hold--;let i=this.hold>0?1:.03;return this.g+=(i-this.g)*(i>this.g?this.rise:this.fall)}};var Nt=48e3;function Ym(s,e,t){if(e===t)return s.slice();let i=Math.floor(s.length*t/e),n=new Float32Array(i),r=e/t,a=Math.max(1,Math.floor(r/2));for(let o=0;o<i;o++){let l=Math.floor(o*r),c=0,h=0;for(let u=-a;u<=a;u++)s[l+u]!==void 0&&(c+=s[l+u],h++);n[o]=h?c/h:0}return n}function Jm(s){let e=[];for(let t=0;t+960<s.length;t+=960){let i=0;for(let n=t;n<t+960;n++)i+=s[n]*s[n];e.push(Math.sqrt(i/960))}return e.sort((t,i)=>t-i)}function Md(s,e=.13){let t=Jm(s),i=Math.min(24,Math.max(.3,e/Math.max(.002,t[Math.floor(t.length*.7)]||.01)));return s.map(n=>Math.tanh(n*i*1.05)/1.05)}function Nw(s){let t=Nt/4,i=Math.floor(s.length/4),n=new Float32Array(i),r=0;for(let c=0;c<i;c++)n[c]=(s[c*4]+s[c*4+1]+s[c*4+2]+s[c*4+3])/4,r+=n[c]*n[c];if(r/i<2e-6)return 0;let a=0,o=0,l=Math.floor(i/2);for(let c=Math.floor(t/380);c<Math.min(l,t/70);c++){let h=0,u=1e-9,d=1e-9;for(let f=0;f<l;f++)h+=n[f]*n[f+c],u+=n[f]*n[f],d+=n[f+c]*n[f+c];h/=Math.sqrt(u*d),h>a+.03&&(a=h,o=c)}return a>.72?t/o:0}var kw=.8;async function Fw(){let s=navigator.mediaDevices,e={echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1},t=a=>s.getUserMedia({audio:{...e,...a}}),i=await t(),n=Km(await s.enumerateDevices().catch(()=>[]),i.getAudioTracks()[0]?.label||"");if(!n)return i;let r=await t({deviceId:{exact:n}}).catch(()=>null);if(!r)return i;for(let a of i.getTracks())a.stop();return r}var Cr=class extends Xn{constructor(){super(),this.level=0,this.db=-90,this.floor=.003,this.mouth=new Kn,this.open_=0,this.speaking=!1,this.pitches=[],this.louds=[],this.ratio=1.6,this.clip=null,this.last=new Float32Array(2048),this.live=!1,this.past=[],this.before=[],this.clock=()=>Date.now()/1e3-.03}async open({ctx:e,source:t}={}){if(this.ctx=e,!t){if(this.stream=await Fw(),this.closed)return this.close();t=e.createMediaStreamSource(this.stream)}await e.audioWorklet.addModule("dist/puppet.js"),!this.closed&&(this.node=new AudioWorkletNode(e,"puppet",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1],channelCount:1,channelCountMode:"explicit"}),this.source=t,t.connect(this.node),this.out=e.createGain(),this.node.connect(this.out),this.node.port.onmessage=({data:i})=>this.block(i))}block(e){let t=0;for(let o of e)t+=o*o;let i=Math.sqrt(t/e.length),n=e.length/Nt;this.level=i,this.db=20*Math.log10(i+1e-6),this.open_=this.mouth.push(i,n),this.house=Math.max(this.speakers?.()||0,(this.house||0)*.9),this.floor+=(i-this.floor)*(i<this.floor?.2:i<this.floor*2?.02:8e-4),this.floor=Math.max(6e-4,Math.min(.03,this.floor)),(this.told=(this.told||0)+1)%24===1&&this.node?.port.postMessage({gate:Math.max(.0015,this.floor*2.2)});let r=i>Math.max(.002,this.floor*3.2,this.house*1.5);this.run=r?Math.min(.5,(this.run||0)+n):Math.max(0,(this.run||0)-n*.6),this.speaking=r,r&&(this.spoke=performance.now(),this.louds.push(i),this.louds.length>600&&this.louds.shift());let a=this.clock()-n/2;if(this.past.push([a,r]),this.past.length>160&&this.past.shift(),this.clip?this.add(e,r,a):(this.before.push([e,r,a]),this.before.length>kw/n&&this.before.shift()),this.last.copyWithin(0,1024),this.last.set(e,1024),r&&(this.k=(this.k||0)+1)%2===0){let o=Nw(this.last);o&&(this.pitches.push(o),this.pitches.length>400&&this.pitches.shift())}this.emit("block",i)}add(e,t,i){let n=this.clip,r=e.length/Nt;if(n.parts.push(e),n.seconds+=r,t){let a=this.quiet-r;n.first!=null&&a>ud&&n.rests.push([n.seconds,a-ud]),n.from??=i-r/2,n.to=i+r/2,n.voiced+=r,n.lastLoud=n.seconds,n.first??=n.seconds-r}else n.first!=null&&n.pause!==n.lastLoud&&this.quiet>.4&&(n.pause=n.lastLoud,this.onpause?.())}tune(){let e=[...this.pitches].sort((t,i)=>t-i);if(e.length>12&&(this.own=e[e.length>>1],this.ratio=Math.max(1.32,Math.min(1.68,225/this.own)),this.node?.port.postMessage({ratio:this.ratio})),this.louds.length>12){let t=[...this.louds].sort((i,n)=>i-n);this.out&&(this.out.gain.value=Math.min(24,Math.max(.3,.13/Math.max(.002,t[Math.floor(t.length*.7)]))))}return this.ratio}at(e){let t=9;for(let i=this.past.length-1;i>=0;i--)this.past[i][1]&&(t=Math.min(t,e>=this.past[i][0]?(e-this.past[i][0])*.5:(this.past[i][0]-e)*1.6));return t<.09}get silent(){return performance.now()-(this.spoke||0)>400}setLive(e){this.live=e,this.node?.port.postMessage({live:e})}begin(e){this.clip={text:e,parts:[],rests:[],seconds:0,voiced:0,lastLoud:0};let t=this.before.splice(0),i=t.findLastIndex(([,r])=>r),n=i;for(let r=i;r>=0&&n-r<12;r--)t[r][1]&&(n=r);if(i>=0&&t.length-i<12)for(let r of t.slice(Math.max(0,n-12)))this.add(...r)}get quiet(){return this.clip.seconds-this.clip.lastLoud}get finished(){let e=this.clip;return!e||e.voiced<=.3?!1:Fm(e.text,{spoken:e.lastLoud-e.first-qn(e),quiet:this.quiet,breaths:e.rests.length,pace:this.pace,understood:e.known?.at===e.lastLoud&&e.known.got.at(-1)})}end(){let e=this.sofar();return this.clip=null,e}sofar(){let e=this.clip;if(!e)return null;let t=e.parts.reduce((o,l)=>o+l.length,0),i=new Float32Array(t),n=0;for(let o of e.parts)i.set(o,n),n+=o.length;this.whole=i;let r=Math.max(0,Math.floor(((e.first??0)-.28)*Nt)),a=Math.min(t,Math.ceil((e.lastLoud+.45)*Nt));return{x:i.slice(r,Math.max(r,a)),voiced:e.voiced,seconds:(a-r)/Nt,offset:r/Nt,from:e.from,to:e.to,first:e.first,rests:e.rests,known:e.known?.at===e.lastLoud?e.known:null}}changed(e,t=this.ratio){let i=new Float32Array(e.length),n=new Mc(Nt,{ratio:t});for(let l=0;l<e.length;l+=128)n.process(e.subarray(l,l+128),i.subarray(l,l+128));let r=Jm(e),a=l=>r[Math.floor(r.length*l)]||0,o=new Sc(Nt,Math.max(.0012,Math.min(a(.1)*2.5,a(.75)*.25)));for(let l=0;l<e.length;l++)i[l]*=o.step(e[l]);return Md(i)}close(){this.closed=!0,this.stream?.getTracks().forEach(e=>e.stop()),this.node&&(this.node.port.onmessage=null,this.node.port.close(),this.source?.disconnect(this.node)),this.node?.disconnect(),this.out?.disconnect(),this.source=this.stream=this.out=this.node=null,this.whole=this.clip=null,this.before.length=this.past.length=0,this.last.fill(0)}};var Tc=class{constructor({worker:e="dist/ears.js",wasm:t}={}){this.ready=!1,this.failed=!1,this.n=0,this.wait=new Map,this.url=e,this.wasm=t||new URL("node_modules/onnxruntime-web/dist/",location.href).href}open(){return this.w?this.opening:(this.w=new Worker(this.url,{type:"module"}),this.opening=new Promise(e=>{this.w.onmessage=({data:t})=>{t.ready?(this.ready=!0,e(!0)):t.progress!=null?this.progress=t.progress:t.error&&t.id==null?(this.failed=t.error,e(!1)):t.id!=null&&(this.wait.get(t.id)?.(t.error?null:t.text),this.wait.delete(t.id),this.ms=t.ms,this.onheard?.(t.ms))},this.w.onerror=t=>{this.failed=t.message||"worker",e(!1)}}),this.w.postMessage({load:!0,wasm:this.wasm,threads:navigator.hardwareConcurrency<12?2:3}),this.opening)}hear(e,t=4e3){if(!this.ready||e.length<4e3)return Promise.resolve(null);let i=++this.n;return new Promise(n=>{this.wait.set(i,n),setTimeout(()=>{this.wait.delete(i)&&n(null)},t),this.w.postMessage({id:i,pcm:e},[e.buffer])})}},Es={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90};function Ed(s){let e=String(s).toLowerCase().replace(/[’]/g,"'").replace(/\b(he|she|it|that|what|who|there|here|where)'s\b/g,"$1 is").replace(/\bi'm\b/g,"i am").replace(/\b(you|we|they)'re\b/g,"$1 are").replace(/\b(i|you|we|they)'ve\b/g,"$1 have").replace(/\bpe[ea]\b/g,"p").replace(/-/g," ").replace(/[^a-z0-9' ]+/g," ").split(/\s+/).filter(Boolean),t=[];for(let i=0;i<e.length;i++){let n=i,r=null;if(e[i]==="a"&&e[i+1]==="hundred"?(r=100,n=i+2):e[i]in Es&&(r=Es[e[i]],n=i+1,e[n]==="hundred"&&(r*=100,n++)),r!=null){for(;n<e.length;)if(e[n]==="and"&&e[n+1]in Es&&r%100===0&&r)n++;else if(e[n]in Es&&(r%100===0&&r>=100||r%10===0&&r%100>=20&&Es[e[n]]<10&&Es[e[n]]>0))r+=Es[e[n++]];else break;t.push(String(r)),i=n-1}else t.push(e[i].replace(/'/g,""))}return t}var Qa=(s,e)=>{if(s===e)return 1;let t=s.length,i=e.length;if(Math.max(t,i)<3)return 0;let n=Array.from({length:i+1},(r,a)=>a);for(let r=1;r<=t;r++){let a=[r];for(let o=1;o<=i;o++)a[o]=Math.min(n[o]+1,a[o-1]+1,n[o-1]+(s[r-1]===e[o-1]?0:1));n=a}return 1-n[i]/Math.max(t,i)},$m=s=>s.replace(/wh|th|ph|gh|[fw]/g,"v").replace(/[aeiouy]+/g,"a").replace(/(.)\1+/g,"$1"),Zm={Viv:s=>/^(v|wh?|f|th)(i|e|ea|ee|ie|y)(v|f+|ph|th)e?$/.test(s)?1:Qa(s,"viv"),Pumblewoof:s=>Math.max(Qa(s,"pumblewoof"),/^[pbtd].*v$/.test($m(s))?Qa($m(s),"pamblavav")+.1:0)},Uw=new RegExp("^(d(ic|i|y)ke?s?|dick\\w*|k[iy]kes?|pike?ys?|chinks?|pakis?|f[ao]g(s|gots?)?|fuck\\w*|shit\\w*|bitch\\w*|cunts?|cocks?|tits?|titty|twats?|pricks?|whores?|hookers?|sluts?|sluty|penis\\w*|vagina\\w*|puss(y|ies)|piss\\w*|arse\\w*|ass(es|holes?)?|nigg\\w*|negro\\w*|rap(e|ed|es|ing|ists?)|nazis?|anal|anus|porn\\w*|sex\\w*|boobs?|coons?|gooks?|spics?|homos?|retard\\w*|wank\\w*|bastards?|horny|turds?)$"),eg=s=>s.replace(/[\w']+/g,e=>Uw.test(e.toLowerCase().replace(/'s?$/,""))?"(cough)":e),Qm={eight:"ate",by:"buy",bye:"buy",bee:"b",be:"b",pea:"p",pee:"p",em:"m",mom:"mum"},Sd=s=>s.toLowerCase().replace(/[^a-z0-9]/g,""),Td=s=>/[^\w]*$/.exec(s)[0];function Ow(s,e){let t=s.split(/\s+/).map(Sd),i=new Set(t),n=(r,a)=>/^[A-Z]/.test(a)||r.length===1?r[0].toUpperCase()+r.slice(1):r;for(let r=0;r<e.length;r++){let a=Sd(e[r]),o=!i.has(a)&&i.has(Qm[a])&&Qm[a],l=t.findIndex((h,u)=>t[u+1]&&h+t[u+1]===a),c=a+Sd(e[r+1]||"");o?e[r]=n(o,e[r])+Td(e[r]):!i.has(a)&&l>=0?e.splice(r,1,n(t[l],e[r]),t[l+1]+Td(e[r])):e[r+1]&&!i.has(a)&&i.has(c)&&e.splice(r,2,n(c,e[r])+Td(e[r+1]))}return e}function tg(s,e){let t=Ow(s,String(e).trim().split(/\s+/).filter(Boolean));for(let i of Object.keys(Zm).filter(n=>s.includes(n))){let n={s:i.length<5?.66:.72};for(let r=0;r<t.length;r++)for(let a=1;a<=3&&r+a<=t.length;a++){let o=t.slice(r,r+a).join("").toLowerCase().replace(/[^a-z]/g,""),l=Zm[i](o);l>n.s&&(n={s:l,i:r,n:a})}n.n&&t.splice(n.i,n.n,i+(/[^\w]+$/.exec(t[n.i+n.n-1])?.[0]||""))}return t.join(" ")}function ig(s,e){let t=String(e).trim().split(/\s+/).filter(Boolean),{words:i,same:n}=Ad(e,s),r=n.some((o,l)=>o&&/^\d+$/.test(i[l])),a=0;return t.map(o=>{let l=Ed(o);if(!l.length)return{word:o,ok:!0};let c=i.indexOf(l[0],a);return c<0?{word:o,ok:r}:(a=c+l.length,{word:o,ok:l.every((h,u)=>n[c+u])})})}function Ad(s,e){let t=Ed(s),i=Ed(e||""),n=Array.from({length:t.length+1},()=>new Float32Array(i.length+1));for(let c=1;c<=t.length;c++)for(let h=1;h<=i.length;h++){let u=Qa(t[c-1],i[h-1]);n[c][h]=Math.max(n[c-1][h],n[c][h-1],n[c-1][h-1]+(u>=.6?u:0))}let r=new Array(t.length).fill(!1),a=r.slice();for(let c=t.length,h=i.length;c>0&&h>0;){let u=Qa(t[c-1],i[h-1]);u>=.6&&Math.abs(n[c][h]-n[c-1][h-1]-u)<1e-4?(r[c-1]=!0,a[c-1]=t[c-1]===i[h-1],c--,h--):n[c-1][h]>=n[c][h-1]?c--:h--}let o=t.map(c=>c.length<=2?.4:1),l=o.reduce((c,h)=>c+h,0)||1;return{share:r.reduce((c,h,u)=>c+(h?o[u]:0),0)/l,words:t,got:r,same:a}}var ng=null;var Bw=(s,e)=>{let t=s.filter(n=>!e.has(n)),i=ng&&t.find(n=>ng.test(n))||t[Math.floor(Math.random()*t.length)]||s[Math.floor(Math.random()*s.length)];return e.add(i),i},zw=5,Gw=-4,Rd=[{who:"you",id:"hello",say:()=>["Good evening! I am Chip, and my lips never move."]},{who:"viv",id:"open",say:()=>["Hello. I do all the talking.","Hello. He is the quiet one."]},{who:"viv",id:"pulse",from:"pulse",say:s=>{let e=Math.round(s.lately),t=s.rest?e-s.rest:0;return s.lately?t>=zw?[`Chip's heart is doing ${e}. He is scared of a sock.`,`Chip's heart is doing ${e}. That is a lot for a table.`]:t<=Gw?[`Chip's heart is doing ${e}. Somebody wake Chip up.`]:[`Chip's heart is doing ${e}. That is normal for a table.`,`Chip's heart is doing ${e}. I can hear it from here.`]:["I cannot find a pulse. Well, Chip is made of wood."]}},{who:"you",id:"claim",say:()=>["I am not nervous at all."]},{who:"viv",id:"lie",from:"pulse",say:s=>{let e=Math.round(s.pulse),t=s.before||s.rest,i=e-t;return!s.pulse||!t?["Chip is lying. I just cannot prove it."]:i>=2?[`Liar. Your heart just went up to ${e}.`]:i<=-3?[`True. Down to ${e}. Are you bored, Chip?`]:["True. Your heart did not move. Neither did your lips.",`Very well. Still ${e}. I am the nervous one.`]}},{who:"viv",id:"habit",from:"habit",say:s=>s.smile>.45?["Stop smiling. This is a serious theatre."]:s.wobble>.42?["Stop moving. You make me seasick."]:[...s.breath?[`Chip breathes ${Math.round(s.breath)} times a minute. I never do.`]:[],...s.blinks<=3?[`Chip blinked ${["zero times","once","twice","three times"][s.blinks]}. It is like sitting on an owl.`]:[`Chip blinked ${s.blinks} times. I was counting.`,`Chip blinked ${s.blinks} times. Are you winking at Mrs Pike?`]]},{who:"you",id:"ask",say:()=>["What would you like for dinner, Viv?"]},{who:"viv",id:"hard",say:()=>["Popcorn. Plum pie. Anything with a P.","Butter. Bubble gum. Anything with a B.","Muffins. Marmalade. Anything with an M."]},{who:"you",id:"name?",say:()=>["You did that on purpose. Tell them your full name."]},{who:"viv",id:"name",final:!0,say:()=>["My name is Viv Pumblewoof."]}],sg=["Bring me a bucket of bubbles.","My favourite puppet is me.","Chip has a wooden bottom.","Mrs Pike, I love your wig.","We both want a bigger box.","Five brave moths ate my jumper.","Move over, you big plank.","My mum was a very old sofa.","Put the lamp back, Barbara.","I would prefer a velvet pillow.","Baby beavers build better bridges.","Peter Piper picked a proper fight.","Whoever wove me was a bit bored.","Buy my book. Buy five.","Some of my best friends are mops."],Ht={caught:["I saw that.","Lips, dear.","Your mouth moved.","I am eighty one, not blind.","I paid for a ventriloquist.","Again with the lips."],nearly:["Careful.","I nearly saw that."],silent:["Speak up, dear."],yours:["That one was yours, dear. Move your mouth."],proud:["Not one lip. How annoying."],hook:["Take them away."],read:{nobody:"My webcam swears nobody spoke.",grin:"Do not grin at me.",brows:"Lips still. Eyebrows shouting.",breath:"You may breathe now, dear.",blinks:"All that blinking. Guilty.",heart:"That heart is telling on you, dear."},lesson:{start:"Watch and learn, dear.",teeth:"Look, dear. No lips.",laughed:"I thaw that.",serious:"Tho therious. How annoying."},away:["Where did you go?"]},Cd={open:"Ladies and gentlemen. Chip, Viv, and one pair of lips.",encore:"They want more. Heaven knows why."},rg=s=>[[/heart|pulse/i,"Pulse"],[/blinked/i,"Blinks"],[/breathes/i,"Breathing"],[/smiling/i,"Expression"]].find(([e])=>e.test(s))?.[1];function ag(s,e,t){return Bw(s.say(e),t)}var og=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48);var Hw=48e3,Ec=class{constructor(e="assets/"){this.base=e,this.bank=new Map,this.level={voice:1.15,crowd:.62,fx:.75,music:.4,heart:.55}}open(e){this.ctx=e;let t=this.master=e.createDynamicsCompressor();t.threshold.value=-9,t.ratio.value=5,t.attack.value=.004,t.release.value=.18,this.vol=e.createGain(),t.connect(this.vol).connect(e.destination),this.vol.connect(this.tap=e.createAnalyser()),this.tap.fftSize=1024,this.now=new Float32Array(1024),this.bus={};for(let a of Object.keys(this.level)){let o=e.createGain();o.gain.value=this.level[a];let l=e.createGain();o.connect(l).connect(t),this.bus[a]=o,(this.under||={})[a]=l}let i=Math.floor(e.sampleRate*1.3),n=e.createBuffer(2,i,e.sampleRate);for(let a=0;a<2;a++){let o=n.getChannelData(a),l=0;for(let c=0;c<i;c++){let h=c/e.sampleRate;l+=(Math.random()*2-1-l)*(.55*Math.exp(-h*2.2)+.08),o[c]=l*Math.exp(-h*5.2)*(c<380?c/380:1)}}this.room=e.createConvolver(),this.room.buffer=n;let r=e.createGain();r.gain.value=.5,this.room.connect(r).connect(t);for(let[a,o]of[["voice",.32],["crowd",.5],["fx",.35],["music",.3]]){let l=e.createGain();l.gain.value=o,this.under[a].connect(l).connect(this.room)}}async get(e){return this.bank.has(e)||this.bank.set(e,fetch(this.base+e).then(t=>t.ok?t.arrayBuffer():null).then(t=>t?this.ctx.decodeAudioData(t):null).catch(()=>null)),this.bank.get(e)}async preload(e){await Promise.all(e.map(t=>this.get(t)))}play(e,{bus:t="fx",gain:i=1,rate:n=1,pan:r=0,loop:a=!1,delay:o=0}={}){if(!this.ctx||!e||this.mute)return null;let l=e;e instanceof Float32Array&&(l=this.ctx.createBuffer(1,Math.max(1,e.length),Hw),l.copyToChannel(e,0));let c=this.ctx.createBufferSource(),h=this.ctx.createGain();c.buffer=l,c.loop=a,c.playbackRate.value=n,h.gain.value=i;let u=h;if(r){let d=this.ctx.createStereoPanner();d.pan.value=r,h.connect(d),u=d}return c.connect(h),u.connect(this.bus[t]),c.start(this.ctx.currentTime+o),{source:c,gain:h,length:l.duration/n,stop:(d=.12)=>{let f=this.ctx.currentTime;h.gain.cancelScheduledValues(f),h.gain.setValueAtTime(h.gain.value,f),h.gain.linearRampToValueAtTime(0,f+d),c.stop(f+d+.02)}}}duck(e,t=.2){let i=this.ctx.currentTime;for(let n of["music","crowd"]){let r=this.under[n].gain;r.cancelScheduledValues(i),r.setTargetAtTime(t,i,.06),r.setTargetAtTime(1,i+Math.max(.1,e-.1),.22)}}async fx(e,t){let i=await this.get(`sound/${e}.mp3`);return this.play(i,{bus:"fx",...t})}async crowd(e,t=1){let i={laugh:3,clap:2,gasp:2}[e]||1,n=(this.turn||={})[e]=((this.turn[e]??Math.floor(Math.random()*i))+1)%i,r=await this.get(`sound/${e}${n+1}.mp3`);return this.lastCrowd&&e!=="gasp"&&this.lastCrowd.stop(.35),this.lastCrowd=this.play(r,{bus:"crowd",gain:.45+.55*t,rate:.97+Math.random()*.06})}async say(e,t,i="voice"){let n=await this.get(`${i}/${e}-${og(t)}.mp3`);if(!n)return null;let r=n.getChannelData(0),a=1/60,o=Math.round(n.sampleRate*a),l=new Kn,c=[];for(let u=0;u<r.length;u+=o){let d=0;for(let f=u;f<Math.min(r.length,u+o);f++)d+=r[f]*r[f];c.push(l.push(Math.sqrt(d/o),a))}this.duck(n.duration);let h=this.play(n,{bus:"voice",gain:e==="pike"?1.1:.95});return{length:n.duration,open:c,step:a,stop:u=>h?.stop(u)}}async roll(e=1){this.stopRoll();let t=this.rollId=(this.rollId||0)+1,i=await this.get("sound/roll.mp3");t!==this.rollId||!i||(this.rolling=this.play(i,{bus:"music",gain:.75*e,loop:!0}))}stopRoll(){this.rollId=(this.rollId||0)+1,this.rolling?.stop(.06),this.rolling=null}async music(e,t=!1){this.tune?.stop(.9),this.tune=null;let i=this.tuneId=(this.tuneId||0)+1;if(!e)return;let n=await this.get(`sound/${e}.mp3`);i===this.tuneId&&n&&(this.tune=this.play(n,{bus:"music",loop:t}))}heart(e=.5){if(!this.ctx||e<=0||this.mute)return;let t=this.ctx,i=t.currentTime;for(let[n,r,a]of[[0,1,62],[.17,.55,74]]){let o=t.createOscillator(),l=t.createGain();o.frequency.setValueAtTime(a*1.6,i+n),o.frequency.exponentialRampToValueAtTime(a*.7,i+n+.12),l.gain.setValueAtTime(0,i+n),l.gain.linearRampToValueAtTime(e*r,i+n+.008),l.gain.exponentialRampToValueAtTime(.001,i+n+.2),o.connect(l).connect(this.bus.heart),o.start(i+n),o.stop(i+n+.22)}}get loudness(){return this.tap?(this.tap.getFloatTimeDomainData(this.now),Math.sqrt(this.now.reduce((e,t)=>e+t*t,0)/this.now.length)):0}hush(e,t=e?.05:.12){if(!this.ctx)return;let i=this.ctx.currentTime;for(let[n,r]of[["crowd",0],["music",0],["heart",this.headphones?1:0]]){let a=this.bus[n].gain;a.cancelScheduledValues(i),a.setTargetAtTime(this.level[n]*(e?r:1),i,t)}}};var Ac={wide:[[0,5.6,30],[0,5,0]],mid:[[1.1,5.5,21.3],[1.1,4.82,0]],pair:[[.4,5.9,15.5],[.35,5.3,0]],final:[[.9,5.5,20.4],[.9,4.62,0]],mirror:[[-1.35,6.9,14.2],[-1.35,6.35,0]],slip:[[-.3,6.45,12.2],[-.22,6.02,0]],pike:[[4.7,6.1,13.4],[6,5.35,3.4]],pikeLow:[[3.3,4.2,11.4],[5.75,5.75,3.4]],pikeNear:[[5.35,5.95,8.9],[6.02,5.72,3.4]],pikeTalk:[[5.4,5.2,9.8],[6.05,5.12,3.4]],rail:[[5.1,4.8,10.9],[5.85,4.4,4.4]],stare:[[5.4,4.55,9.5],[5.88,4.3,5]],peek:[[.5,4.7,15.6],[.5,4.05,2.5]],lens:[[-.05,6.35,13.6],[.02,5.72,0]],lensNear:[[-.24,6.2,11.9],[-.1,5.74,0]]};var Rc=class{constructor(e,t,i=1){this.trace=[],this.strain=0,this.slips=[],this.first=null,this.moved=this.calm=0,this.low=1,this.high=-1,this.grin=0,this.stop=e.on("frame",({t:n,move:r,limit:a})=>{if(this.trace.push([n,r/a]),!t(n))return;this.strain=Math.max(this.strain,r/a),r>a*i?this.moved++:this.calm++;let o=(e.pose.browL+e.pose.browR)/2;this.low=Math.min(this.low,o),this.high=Math.max(this.high,o),this.grin+=e.grin||0})}get stiff(){return this.calm>8&&this.moved<this.calm*.12}get face(){let e=this.moved+this.calm;return{brows:e?this.high-this.low:0,grin:e?this.grin/e:0}}};function lg(s,e){let{grin:t=0,brows:i=0,blinks:n=0}=s.face||{},r=e.now&&e.restPulse?e.now-e.restPulse:0;return[t>.5&&["grin","Expression",`happy ${Math.round(t*100)}%`],i>.7&&["brows","Eyebrows","up and down"],vc(e)&&["breath","Breathing","none for 5 s"],n>=4&&["blinks","Blinks",`${n} in one line`],r>=14&&["heart","Pulse",`up ${Math.round(r)}`],s.seen!=null&&s.seen<.08&&s.strain<.8&&["nobody","Webcam","saw nobody talk"]].filter(Boolean).map(([a,o,l])=>({line:Ht.read[a],row:o,shows:l}))}var Pd=-.5,Vw=.38,cg=5,Ww=.55,hg=2.7,ug=(s,e,t)=>Math.min(t,Math.max(e,s)),Id=s=>Math.sin(Math.PI*s),Ld=class{constructor(e){this.show=e,this.known=e.performer.tape?.lesson,this.before=[],this.now=0,this.from=null,this.after=null,this.over=0,this.stop=e.performer.on("frame",()=>{let t=e.performer;this.now=Math.max(t.grin||0,t.pose.smile||0),this.from==null&&this.before.push(this.now)})}start(){let e=this.before.slice(-45).sort((t,i)=>t-i);this.limit=ug((e[e.length>>1]||0)+.3,.45,.85),this.from=this.show.t}tick(e){if(this.from==null||this.after!=null)return;let t=this.show.t-this.from;if(this.known){this.known.after!=null&&t>=this.known.after&&(this.after=this.known.after);return}this.over=this.now>this.limit?this.over+e:0,this.over>.12&&(this.after=+t.toFixed(2))}get share(){return this.after!=null?1:ug(this.now/(this.limit||.6),0,.98)}},Cc=class{constructor(e){this.show=e,this.face=new Ld(e),this.teeth={fly:0,along:Pd,hop:0,open:0,near:0}}async run(){let{show:e,face:t}=this,{view:i,ui:n,recorder:r}=e;this.sync("lesson");try{await this.start(),await this.walk(),await this.say(),await this.stare(),await this.verdict(),await this.home()}finally{t.stop(),n.face(null),e.reading=i.teeth=null,i.pike.gums=i.pike.up=i.pike.mouth=0,i.pike.glasses=1}let a={after:t.after};return r?.keep("lesson",a),a}sync(e){let{performer:t,recorder:i}=this.show;i?.mark(e);let n=t.tape?.marks?.[e];Number.isFinite(n)&&t.cue(n,0)}async play(e,t){let{show:i,face:n}=this;for(let r=0;r<1;){let a=await i.tick();n.tick(a),this.watching&&(i.ui.face(n.share,n.after),i.reading={row:"Expression",live:`smile ${Math.round(n.now*100)}%`},n.after!=null&&!this.rung&&(this.rung=!0,i.sound?.fx("ding"))),r=Math.min(1,r+a/e),t?.(r)}}clack(e=.8){this.show.sound?.fx("clack",{gain:e,rate:.92+.16*Math.random()})}async bite(e,t=.13){let{teeth:i}=this;await this.play(t,n=>{i.open=.5*Id(n),i.hop=.25*n}),i.hop=0,this.clack(e)}async start(){let{show:e}=this;e.stage.card.hide(),e.go("pikeTalk",.55),e.view.pike.glasses=0,e.sound?.fx("clink"),await this.play(.35),await e.pike(Ht.lesson.start),await e.drop?.()}async walk(){let{show:e,teeth:t}=this;this.sync("teeth"),this.face.start(),this.watching=!0,e.view.teeth=t,e.view.pike.gums=1,e.sound?.fx("pop"),e.go("rail",.45),await this.play(.42,i=>{t.fly=i,t.open=.6*Id(i)}),this.clack(1);for(let i=0;i<cg;i++)await this.play(.15,n=>{t.hop=n,t.along=Pd+(Vw-Pd)*(i+n)/cg,t.open=.7*Id(n)}),this.clack();t.hop=0,await this.play(.15)}async say(){let{show:e,teeth:t}=this,i=Ht.lesson.teeth,n=await e.sound?.say("teeth",i),r=(n?.length||1.4)+.05,a=0;e.ui.caption("Her teeth",i),await this.play(r,o=>{let l=n?.open[Math.floor(o*r/n.step)]||0;t.open=.85*l,a=Math.max(a,l),a>.35&&l<a*.45&&(a=0,this.clack(.6))}),t.open=0,e.ui.caption()}async stare(){let{show:e,face:t,teeth:i}=this,n=e.t,r=()=>e.t-n,a=!1;for(e.go("stare",hg+1);r()<hg&&t.after==null;)await this.play(.05),!a&&r()>Ww&&(a=!0,e.sound?.fx("throw",{gain:.8,rate:1.5}),await this.play(.13,o=>{i.near=o,i.open=.9*o}),e.shake=.45,i.open=0,this.clack(1.25),await this.play(.07),await this.bite(1.25,.16));this.watching=!1,e.ui.face(t.share,t.after,!0),e.reading=null}async verdict(){let{show:e,face:t,teeth:i}=this,{pike:n}=e.view,r=t.after!=null;if(r){e.laugh(1);for(let a=0;a<6;a++)await this.bite(.6,.1)}else await this.play(.3),e.clap(.7),await this.play(.4);e.go("pikeTalk",.4),n.up=1,this.play(.3,a=>{i.near=1-a}).catch(()=>{}),await e.pike(r?Ht.lesson.laughed:Ht.lesson.serious),await this.play(.3),n.up=0}async home(){let{show:e,teeth:t}=this,{pike:i}=e.view;e.sound?.fx("gulp"),await this.play(.3,n=>{t.fly=1-n,t.open=.5*(1-n)}),e.sound?.fx("pop",{gain:.9,rate:.8}),e.view.teeth=null,i.gums=0,await this.play(.4,n=>{i.mouth=.45*Math.abs(Math.sin(n*9))*(1-n)}),e.ui.face(null),e.go("mid",.7),await this.play(.6)}};var Pc=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),dg=s=>s*s*(3-2*s),fg=new WeakMap,Dd=s=>{let e;do e=Math.floor(Math.random()*s.length);while(s.length>1&&e===fg.get(s));return fg.set(s,e),s[e]},pg=s=>s.length?s.reduce((e,t)=>e+t,0)/s.length:null,mg=s=>s.length?[...s].sort((e,t)=>e-t)[s.length>>1]:null,ci=class extends Error{},Nd=.82,Pr=class{constructor({stage:e,props:t,performer:i,voice:n,ears:r,sound:a,ui:o,desk:l}){Object.assign(this,{stage:e,props:t,performer:i,voice:n,ears:r,sound:a,ui:o,desk:l}),this.t=0,this.waiters=[],this.view={open:0,viv:{alive:0,mouth:0,lid:.2,look:{x:0,y:0},beat:0,energy:0,perk:0},pike:{glasses:1,lid:.4,blink:.1,brow:0,mouth:0,yaw:0,look:{x:-.4,y:-.1},lean:0,glow:0,gums:0},teeth:null,laugh:0,scare:0,mood:0},this.shot={eye:[...Ac.wide[0]],at:[...Ac.wide[1]]},this.cut=null,this.phase=0,this.shake=0,this.echo=null,this.saying=null,this.tomatoes=0,this.applause=2.2,i.on("caught",c=>this.catching?.(c))}tick(){return this.stopped?Promise.reject(new ci):new Promise((e,t)=>this.waiters.push({until:0,ok:e,no:t}))}sleep(e){return this.stopped?Promise.reject(new ci):new Promise((t,i)=>this.waiters.push({until:this.t+e,ok:t,no:i}))}async until(e,t=1e9){let i=this.t+t;for(;!e();){if(this.t>i)return!1;await this.tick()}return!0}stop(){this.stopped=!0;let e=this.waiters;this.waiters=[];for(let t of e)t.no(new ci)}update(e){this.t+=e,this.voice.tick?.(e),this.performer.tick?.(e);let t=this.waiters.filter(n=>n.until<=this.t);this.waiters=this.waiters.filter(n=>n.until>this.t);for(let n of t)n.ok(e);this.camera(e);let i=this.beat=this.heart(e);this.mouths(e),this.eyes(i,e),this.stage.update(e,this.picture()),this.stage.card.strain=this.catching?this.performer.strain:0,this.props.update(e),this.view.laugh*=Math.exp(-e*.9),this.view.scare*=Math.exp(-e*1.4)}go(e,t=.9){let[i,n]=Ac[e];this.cut={from:{eye:[...this.shot.eye],at:[...this.shot.at]},eye:i,at:n,t:0,s:t},this.shotName=e}camera(e){let t=this.cut,i=this.t;if(t){t.t=Math.min(1,t.t+e/Math.max(.001,t.s));let r=dg(t.t);for(let a of["eye","at"])this.shot[a]=t.from[a].map((o,l)=>o+(t[a][l]-o)*r);t.t>=1&&(this.cut=null)}let n=this.shake*=Math.exp(-e*7);this.stage.look(this.shot.eye.map((r,a)=>r+(a<2?n*Math.sin(i*(61+a*17))*.35:0)),this.shot.at.map((r,a)=>r+(a===0?.05*Math.sin(i*.4):0)))}heart(e){let{recent:t,now:i,hunt:n}=this.performer,r=t||i||0;r&&(this.phase+=e*r/60,this.phase>=1&&(this.phase%=1,this.sound?.heart(.5)));let a=this.phase,o=r?Math.exp(-7*a)+(a>.28?.55*Math.exp(-9*(a-.28)):0):0;return this.ui?.pulse(r?Math.round(r):null,o,this.performer.trace,n),o}mouths(e){let{viv:t,pike:i}=this.view,n=a=>(a.t+=e,a.t>a.length?null:a.open[Math.floor(a.t/a.step)]||0),r=0;if(this.echo?(r=n(this.echo),r==null&&(this.echo=null)):this.vivTalks&&(r=this.voice.open_),t.mouth=t.alive>.5&&r||0,t.energy=r||0,t.perk=t.energy*.3+(t.happy||0)*.6,this.saying){let a=n(this.saying);a==null&&(this.saying=null),i.mouth=a||0}}eyes(e,t){let i=this.performer,{viv:n,pike:r}=this.view,a=this.t,o=i.pose.lidL>=1&&i.pose.lidR>=1,l=this.vivTalks&&i.listening?i.strain:0;o&&!this.shut&&this.sound?.fx("lid",{gain:.13}),this.shut=o,n.lid=o?1:.18,n.beat=e*(n.alive?1:.35),n.look=n.glance||{x:.22*Math.sin(a*.7)-.7*(n.toChip||0),y:.06*Math.sin(a*1.3)},r.blink=Math.sin(a*1.93)>.988?1:.1,r.glow+=(l-r.glow)*Math.min(1,t*14),r.lean=Pc(((i.now||0)-(i.restPulse||999))/25)*.8+l*.5+(r.reach||0)*1.2,r.brow=Math.max(r.up||0,l*.7)}picture(){let e=this.view,{pose:t}=this.performer,i=e.guilt||0,n=(e.slip||0)>.2;return{open:e.open,peek:e.peek,mood:e.mood,laugh:e.laugh,scare:e.scare,viv:e.viv,pike:e.pike,teeth:e.teeth,you:{yaw:t.yaw*1.35+i*.28,pitch:t.pitch,roll:t.roll,jaw:Math.max(t.jaw,e.slip||0,this.tell?.()||0),lidL:n?-.12:t.lidL,lidR:n?-.12:t.lidR,browL:Pc(t.browL+.12+i*.8,-1,1),browR:Pc(t.browR+.12+i*.8,-1,1),gaze:{x:n?.12:i?.95:t.gaze.x,y:n?0:t.gaze.y},worry:i,chest:this.chest()}}}chest(){let e=this.performer.chest;if(this.performer.chestSeen===!1||e.length<20)return .3*Math.sin(this.t*1.5);let t=1e9,i=-1e9;for(let[,n]of e.slice(-240))t=Math.min(t,n),i=Math.max(i,n);return Pc((e[e.length-1][1]-t)/Math.max(1e-6,i-t))*2-1}async pike(e,t=null){this.desk?.note?.({pike:e,from:t?.shows});let i=await this.sound?.say("pike",e);i&&(this.saying={t:0,...i}),this.reading=t,this.ui.caption("Mrs Pike",e,t?.shows),await this.sleep(i?i.length+.15:1.4),t&&await this.sleep(.5),this.reading=null,this.ui.caption()}laugh(e=1){this.view.laugh=Math.max(this.view.laugh,e),this.sound?.crowd("laugh",e)}clap(e=1){this.view.laugh=Math.max(this.view.laugh,e*.5),this.sound?.crowd("clap",e)}body(){let e=this.performer;return{pulse:e.now,lately:e.now,rest:e.restPulse,before:this.before,blinks:e.blinks,breath:e.breath,smile:this.smiled||0,wobble:this.wobbled||0}}async line(e,t){let{performer:i,ui:n}=this,r=e.text||ag(e,this.body(),this.told||=new Set);(e.id==="pulse"||e.id==="claim")&&(this.before=i.now);let a={n:t,who:e.who,id:e.id,text:r,from:e.from,at:this.t,pulse:i.now,caught:!1,heard:null,share:null,strain:0,tries:1};for(i.strict=e.strict||(e.who==="you"?1:t<=3?1.25:e.final?.95:1.05),await this.cue(e,r);await this.attempt(a,e););return n.turn(null),this.reading=null,this.desk?.note?.({line:t,who:a.who,text:r,caught:a.caught,strain:+a.strain.toFixed(2),seen:a.seen,heard:a.heard,share:a.share,pulse:a.pulse&&Math.round(a.pulse),tries:a.tries}),a.endedAt=a.take?.at(-1)?.t??(this.voice.tape?i.at:null),delete a.take,delete a.clip,a}async cue({who:e,from:t,final:i},n){let{sound:r}=this,a=t&&rg(n);if(this.stage.card.show({who:e,text:n}),this.ui.turn(e,t),this.reading=a?{row:a}:null,this.view.viv.toChip=e==="viv"?0:1,r?.fx(e==="viv"?"ready":"card"),!i)return this.headphones||r?.hush(!0,.12),this.sleep(.62);await this.sleep(.5),r?.roll(1),this.go("final",2.2),await this.sleep(1.9),r?.stopRoll(),await this.sleep(.12)}async attempt(e,t){let{performer:i,voice:n,ui:r}=this,a=e.who==="viv",o=this.t;this.broken=!1;let l=await this.listen(e,t),c=!l||l.voiced<.25;if(!e.caught&&(i.lost||c)&&this.desk?.note?.({again:e.n,lost:i.lost,voiced:l?+l.voiced.toFixed(2):null,seconds:+(this.t-o).toFixed(1)}),this.broken)return this.broken=!1,n.setLive(!1),!0;if(!e.caught&&i.lost&&(n.setLive(!1),await this.away(),++e.tries<4))return!0;if(e.slips.length&&this.culprit(e),e.caught)return await this.caught(e),!1;if(c)return n.setLive(!1),e.silent=++e.tries>3,e.silent?!1:(await this.pike(Dd(Ht.silent)),!0);let h=l.to-l.from-qn(l);return h>.8&&(n.pace=(n.pace||15)*.5+Ya(e.text,h)*.5),a?await this.clean(e,l,t):await this.mine(e,l),!1}async listen(e,t){let{performer:i,voice:n,sound:r}=this,{card:a}=this.stage,o=e.who==="viv",l=this.t,c=i.blinks,h=b=>!!n.clip?.from&&b>n.clip.from-.02&&n.at(b);r?.hush(!0),this.record(e.text),this.recorder?.begin({n:e.n,who:e.who,id:e.id,text:e.text,final:!!t.final}),this.vivTalks=o,o&&this.headphones&&n.setLive(!0),i.mode=o?"still":"moving",i.listening=o&&h,i.begin(),a.live(!0);let u=new Rc(i,h,o?1:.7),d=!1;this.graph=null,this.catching=o&&(b=>{u.first??=b,u.slips.push(+(this.t-l).toFixed(2)),this.rehearsal||(d=!0)}),this.accuse=o&&(()=>{d=!0}),await this.until(()=>{let b=this.t-l;return d||this.spoken()||i.lost||this.broken||b>13||b>7&&n.clip.voiced<.15}),u.stop(),this.catching=this.accuse=null,i.listening=!1,i.mode="",a.live(!1);let f=n.end();this.vivTalks=!1,r?.hush(!1);let p=n.tape?n.now?.seen:f?.from?i.witness(f.from,f.to):null;return this.breathless=vc(i),Object.assign(e,{caught:d,clip:f,take:i.end(),seen:p==null?null:+p.toFixed(2),slips:u.slips,strain:n.tape?n.now?.strain??u.strain:u.strain,face:{...u.face,blinks:i.blinks-c},stiff:!o&&u.stiff}),this.recorder?.end({seen:e.seen,caught:d,silent:!d&&(!f||f.voiced<.25),again:(i.lost||this.broken)&&!d,strain:+e.strain.toFixed(2),slips:e.slips}),o&&f?.from&&(this.graph={trace:u.trace,from:f.from,to:d?u.trace.at(-1)?.[0]??f.to:f.to,at:u.first,slip:u.first!=null}),f}spoken(){return this.voice.finished}record(e){let{voice:t}=this;t.begin(e),!t.tape&&(t.onpause=async()=>{if(this.thrifty?.())return;let i=t.clip,n=i.lastLoud,r=await this.heardAs(t.sofar(),e);r&&(i.known={...r,at:n})})}async heardAs(e,t){if(e.known)return e.known;let i=this.ears?.ready?await this.ears.hear(Ym(Md(e.x),Nt,16e3),2600):null;if(i==null)return null;let n=tg(t,i);return{text:eg(n),...Ad(t,n)}}async crowdHeard(e,t){let i=await t;return i&&(e.heard=i.text,e.share=+i.share.toFixed(2),this.recorder?.heard(i.text,e.share)),i}async culprit(e){let t=e.clip,i=this.graph,n=this.voice.now?.word;if(n)return this.guilty(e,n);if(this.voice.tape||!t?.from||!i?.at)return;let r=Math.max(0,i.at-.15-t.from),a=r-qn(t,t.first+r),o=r>.3?await this.heardAs({x:t.x.slice(0,Math.floor((r+.63)*Nt))},e.text):null,l=e.caught?this.voice.pace:Ya(e.text,t.to-t.from-qn(t)),c=o?.got.length===e.text.split(/\s+/).length?o.got.lastIndexOf(!0):-1;this.guilty(e,Um(e.text,a,l,c)),this.recorder?.blame(e.word,e.n),this.desk?.note?.({culprit:e.word,heard:o?.text,seconds:+r.toFixed(2),pace:+(l||0).toFixed(1)})}guilty(e,t){e.word=t,this.graph={...this.graph,word:t},e.caught&&!this.holding&&this.ui.strip(this.graph)}remark(e){let t=this.performer.tape?.remarks;if(t)return t.find(({n})=>n===e.n);if(e.n<3||e.n-this.lastRemark<2)return null;let i=lg(e,this.performer).find(({line:n})=>!this.said.has(n));return i&&(this.lastRemark=e.n,this.said.add(i.line),this.recorder?.said({n:e.n,...i})),i}async repeat(e){let{voice:t,sound:i}=this,n=t.changed(e.x),r=1/60,a=Math.round(Nt*r),o=new Kn,l=[];for(let c=0;c<n.length;c+=a){let h=0;for(let u=c;u<Math.min(n.length,c+a);u++)h+=n[u]*n[u];l.push(o.push(Math.sqrt(h/a),r))}i?.play(n,{bus:"voice"}),i?.duck(n.length/Nt),this.echo={t:-.03,open:l,step:r,length:n.length/Nt},await this.sleep(n.length/Nt+.1)}async clean(e,t,i){let{voice:n,view:r}=this,{card:a}=this.stage,o=this.heardAs(t,e.text);n.setLive(!1),this.headphones||await this.repeat(t);let l=await this.crowdHeard(e,o),c=e.strain>Nd;if(r.viv.happy=1,await this.verdict(e,l,c?"That was close":null),i.final)return await this.sleep(.9),a.hide();let h=c?{line:Dd(Ht.nearly)}:this.remark(e);h&&(a.hide(),r.pike.up=1,await this.pike(h.line,h.row&&h),r.pike.up=0),r.viv.happy=0}async verdict(e,t,i){let{ui:n,sound:r}=this,a=t&&t.share<.68,o=t?.same.filter(Boolean).length,l=t&&o===t.same.length;t?(this.stage.card.flip({who:"verdict",graph:this.graph,seen:e.seen,heard:ig(e.text,t.text),got:o,of:t.same.length}),r?.fx("card"),await this.sleep(.36)):n.strip(this.graph),a?this.laugh(1):this.clap(e.strain<.7?1:.7),n.score(i||(l?"Every word, and not a lip moved":a?`Not a lip, and ${o?"hardly":"not"} a word`:"Not a lip moved")),l&&this.props.roses(3),await this.sleep(t?Math.max(1.6,.7+t.text.split(" ").length*.17):1.15)}async mine(e,t){let i=this.heardAs(t,e.text);e.stiff?(await this.pike(Ht.yours[0]),this.laugh(.6)):(this.laugh(.25),await this.sleep(.35)),await this.crowdHeard(e,i)}async caught(){let{voice:e,sound:t,view:i,stage:n,ui:r}=this,{pike:a}=i,o=this.tomatoes++%3;e.setLive(!1),i.viv.alive=0,i.viv.flop=[1,-1,0][o],i.scare=i.mood=i.guilt=1,i.slip=.9,this.shake=.5,t?.fx("thud"),t?.crowd("gasp",1),n.card.hide(),r.score(null),this.holding=!0,this.go("slip",.15),await this.sleep(.66),this.holding=!1,r.strip(this.graph),this.go(["pike","pikeLow","pikeNear"][o],.5),o!==2&&(a.glasses=0,t?.fx("clink")),a.reach=o===1?1:0,await this.sleep(.7),i.slip=0,a.up=1;let l=Ht.caught.filter(u=>!this.said.has(u)),c=this.tomatoes===1?Ht.caught[0]:Dd(l.length?l:Ht.caught);this.said.add(c),await this.pike(c),a.reach=0,this.go("mid",.6),await this.sleep(.35);let h=this.props.throwTomato();t?.fx("throw"),await Promise.race([h,this.sleep(1.2)]),t?.fx("splat"),this.shake=.7,r.tomatoes(this.tomatoes),this.laugh(1),await this.sleep(.8),i.mood=i.guilt=a.up=0,a.glasses=1,await this.sleep(.5),!this.over&&(i.viv.alive=1,i.viv.happy=0,t?.fx("wake"),await this.sleep(.5))}get over(){return this.tomatoes>=3&&!this.keepGoing}async away(){this.awayOnce||(this.awayOnce=!0,await this.pike(Ht.away[0])),await this.until(()=>!this.performer.lost,25),await this.sleep(.6)}watch(){let e=this.performer,t=null,i=0,n=0;return this.smiled=0,this.wobbled=0,e.on("frame",()=>{let r=e.pose;t&&(i+=Math.abs(r.yaw-t.yaw)+Math.abs(r.pitch-t.pitch)+Math.abs(r.roll-t.roll)),t={...r},this.wobbled=i/++n*30,e.grin>.5?this.smiled+=(1-this.smiled)*.03:this.smiled*=.999})}async run({encore:e=!1,from:t=1,to:i=Rd.length,script:n,bare:r}={}){this.reset();let a=this.watch();try{if(r?(this.view.open=this.view.viv.alive=1,this.go("mid",.01),await this.sleep(.35)):await this.opening(e),e?await this.encore():await this.program(n||Rd.map((o,l)=>({...o,n:l+1})).slice(t-1,i),r),r)return null;this.over?await this.hooked():await this.finale()}finally{a(),this.ui.strip(null),this.stage.card.live(!1),this.sound?.hush(!1),this.sound?.stopRoll(),this.vivTalks=!1,this.performer.listening=!1}return this.report(e)}reset(){let{view:e,ui:t,props:i,stage:n}=this;this.results=[],this.tomatoes=this.lastRemark=0,this.lesson=this.before=null,this.said=new Set,i.clean(),n.away=!1,t.tomatoes(0),e.open=e.peek=e.mood=e.guilt=e.viv.alive=0,e.viv.glance=e.teeth=null,e.pike.glasses=1}async opening(e){let{view:t,sound:i,ui:n}=this,r=e?Cd.encore:Cd.open;this.go("wide",.01),i?.music("overture"),await this.sleep(.6);let a=await i?.say("caller",r);a&&(n.caption("",r),this.sleep(a.length+.2).then(()=>n.caption(),()=>{}),await this.sleep(1.15)),await this.curtain(!0,1.9),this.clap(.8),await this.sleep(.25),this.go("mid",1.3),t.viv.alive=1,i?.fx("wake"),await this.sleep(1.1),i?.music(null),this.performer.blinks=0}async curtain(e,t){e&&this.sound?.fx("curtain");for(let i=0;i<1;i+=await this.tick()/t)this.view.open=dg(e?i:1-i);this.view.open=e?1:0}async program(e,t){for(let i of e){if(this.over)break;i.final&&!t&&this.teaches&&(this.lesson=await new Cc(this).run()),this.results.push(await this.line(i,i.n))}}get teaches(){let{tape:e}=this.performer;return!e||!!e.lesson}async encore(){let e=[...sg].sort(()=>Math.random()-.5);for(let t=0;!this.over;t++)this.results.push(await this.line({who:"viv",id:"encore",text:e[t%e.length],strict:Math.max(.6,1.1-t*.045)},t+1))}async hooked(){let{sound:e,view:t}=this;this.stage.card.hide(),await this.pike(Ht.hook[0]),e?.fx("hook"),this.go("wide",.7);let i=this.props.pull(()=>this.tick());await this.sleep(.75),t.viv.alive=0,t.guilt=1,await i,this.laugh(1),e?.music("sad"),await this.curtain(!1,1.4),await this.sleep(.8)}async finale(){let{sound:e,view:t}=this,i=this.results.at(-1),n=i&&!i.caught&&!i.silent;this.stage.card.hide(),this.ui.strip(null),n&&(this.go("pike",.6),t.pike.glasses=0,t.pike.up=1,await this.sleep(.7),this.breathless?await this.pike(Ht.read.breath,{row:"Breathing",shows:"none for 5 s"}):await this.pike(Ht.proud[0])),this.go("wide",1),e?.music("finale"),this.stage.stand(n?1:.4),this.clap(1),this.props.roses(n?16:6),t.viv.happy=1,await this.sleep(this.applause),await this.curtain(!1,1.3),this.stage.stand(0),t.pike.glasses=1,t.pike.up=0,await this.peek()}async peek(){let{voice:e,sound:t,view:i,ui:n}=this,r=!e.tape;this.go("peek",.7),await this.sleep(.4),i.viv.alive=1,i.viv.glance={x:0,y:0},i.pike.yaw=-.45,i.peek=1,t?.fx("wake"),this.vivTalks=r,r&&this.headphones&&e.setLive(!0);try{for(let[o,l]of[[0,.4],[-.95,.55],[.95,.5]])i.viv.glance={x:o,y:0},await this.sleep(l);let a=await t?.say("pike",Ht.caught[0]);a&&(this.saying={t:0,...a}),n.caption("Mrs Pike",Ht.caught[0]),await this.sleep(.75),i.viv.glance={x:0,y:0},await this.sleep(.4)}finally{this.vivTalks=!1,r&&e.setLive(!1),n.caption()}i.peek=0,t?.fx("throw",{gain:.7,rate:1.4}),this.laugh(.7),await this.sleep(.45),i.viv.glance=null,i.pike.yaw=0}report(e){let t=this.performer,i=this.results.filter(h=>h.who==="viv"),n=i.filter(h=>!h.caught&&!h.silent),r=n.filter(h=>h.heard&&h.share<.68).sort((h,u)=>h.share-u.share)[0],a=t.pulses.map(h=>h[1]),{still:o=[],moving:l=[]}=t.proof,c=h=>{let u=this.results.filter(d=>d.who===h&&d.seen!=null).map(d=>d.seen);return u.length>1?pg(u):null};return{encore:e,lines:this.results,clean:n.length,viv:i.length,tomatoes:this.tomatoes,finished:this.tomatoes<3,name:!e&&i.at(-1)?.id==="name"&&!i.at(-1).caught,strange:r&&{said:r.text,heard:r.heard},words:this.results.filter(h=>h.word).map(h=>h.word),understood:pg(n.filter(h=>h.share!=null).map(h=>h.share)),seen:{viv:c("viv"),you:c("you")},lesson:this.lesson,pulse:{rest:t.restPulse,top:a.length?Math.max(...a):null,low:a.length?Math.min(...a):null,list:t.pulses.slice()},blinks:t.blinks,breath:t.breath||null,proof:{still:mg(o),moving:mg(l),n:[o.length,l.length]},limit:t.meter.limit,delay:Math.round(t.delay||0),credits:null}}};var kd=(s,e,t)=>Math.min(1,Math.max(0,(s-e)/(t-e))),bg={width:900,height:400},gg=(s,e)=>{let t=s.map(i=>i[1]).sort((i,n)=>i-n);return t[Math.min(t.length-1,Math.floor(e*t.length))]||0},qw={h:400,side:36,size:25,sheet:"#fbeccb",title:"#7d0f20",usual:["#f0906c","#c8301c"],still:["#3aa79b","#14706c"],base:"rgba(58,20,16,.3)",limit:"#3a1410",tag:"#fbeccb",quiet:"#8a6a50"},xg={h:570,side:0,size:34,title:"#f4efe2",usual:["rgba(255,110,80,.66)","#ffb3a4"],still:["rgba(140,240,212,.85)","#c9fff0"],base:"rgba(244,239,226,.4)",limit:"#ffd98a",tag:"#23332e",quiet:"#aeb8aa"};function Ic(s,{normal:e,still:t,limit:i},n=1,r=qw){let a=r.side,o=900-a,l=r.size*4.2,c=r.h-34,h=r.size/25,u=[...e].map(M=>M[1]).sort((M,x)=>M-x)[Math.floor(e.length*.97)]||1,d=M=>M<=i?M/i:1+Math.log2(M/i),f=Math.max(1.9,d(u))*1.06,p=M=>c-Math.min(1,d(M)/f)*(c-l);r.sheet&&(s.clearRect(0,0,900,400),s.fillStyle=r.sheet,s.beginPath(),s.roundRect(0,0,900,400,24),s.fill()),s.textBaseline="middle";let b=(M,x,w,C,A="left",P=25)=>(s.font=`700 ${P}px "Instrument Sans"`,s.textAlign=A,s.fillStyle=C,s.fillText(M,x,w),s.measureText(M).width),m=gg(e,.6),g=gg(t,.9),v=M=>M<10?M.toFixed(1):Math.round(M);b("HOW MUCH YOUR LIPS MOVED",a,38*h,r.title,"left",r.size),b("a resting face is 1",o,38*h,r.quiet,"right",21*h);let _=a+34*h+b(`the usual way: ${v(m)}`,a,74*h,r.usual[1],"left",25*h);n>.36&&b(`with still lips: ${v(g)}`,_,74*h,r.still[1],"left",25*h);let y=(M,x,w,C)=>{if(x<=0||M.length<4)return;let A=M[0][0],P=M.at(-1)[0],U=F=>a+(F-A)/(P-A)*(o-a),I=M.map((F,B)=>[U(F[0]),p((Math.max(F[1],M[B-1]?.[1]||0)+F[1]+(M[B+1]?.[1]??F[1]))/3)]);s.save(),s.beginPath(),s.rect(a,0,(o-a)*x,r.h),s.clip(),s.beginPath(),s.moveTo(I[0][0],c);for(let[F,B]of I)s.lineTo(F,B);s.lineTo(I.at(-1)[0],c),s.closePath(),s.fillStyle=w,s.fill(),s.beginPath(),I.forEach(([F,B],X)=>X?s.lineTo(F,B):s.moveTo(F,B)),s.strokeStyle=C,s.lineWidth=4,s.lineJoin="round",s.stroke(),s.restore()};y(e,kd(n,0,.42),...r.usual),y(t,kd(n,.36,.78),...r.still),s.fillStyle=r.base,s.fillRect(a,c,o-a,2);let S=kd(n,.78,1);S>0&&(s.setLineDash([14,10]),s.strokeStyle=r.limit,s.lineWidth=4*h,s.beginPath(),s.moveTo(a,p(i)),s.lineTo(a+(o-a)*S,p(i)),s.stroke(),s.setLineDash([])),S>=1&&(s.fillStyle=r.limit,s.beginPath(),s.roundRect(o-178*h,p(i)-44*h,178*h,36*h,9),s.fill(),b(`your limit: ${v(i)}`,o-89*h,p(i)-25*h,r.tag,"center",24*h))}var vg="M21 37C9 28 4 21 4 13.5 4 8 8 4 13 4c3.4 0 6.4 1.9 8 5 1.6-3.1 4.6-5 8-5 5 0 9 4 9 9.5C38 21 33 28 21 37Z",Fd=s=>[...s].map((e,t)=>Ka(s,t)?`<span class="hard" data-t="${ja[e.toLowerCase()]}">${e}</span>`:e).join(""),ee=(s,e={},...t)=>{let i=document.createElement(s);for(let[n,r]of Object.entries(e))n==="class"?i.className=r:n.startsWith("on")?i.addEventListener(n.slice(2),r):n==="html"?i.innerHTML=r:r!==!1&&r!=null&&i.setAttribute(n,r===!0?"":r);for(let n of t.flat())n!=null&&n!==!1&&i.append(n);return i};var Lc=class{constructor(e,{whose:t="your"}={}){this.root=e,this.whose=t,this.hud=ee("div",{id:"hud"},ee("div",{id:"pulse",class:"board",html:`<svg viewBox="0 0 42 42"><path d="${vg}" fill="#5d0f1b" stroke="#fff1d2" stroke-width="2.4"/><path class="full" d="${vg}" fill="#ff4a3a" stroke="#fff1d2" stroke-width="2.4"/></svg><b>--</b><span>${t}<br>pulse</span><canvas width="208" height="76"></canvas>`}),ee("div",{id:"toms",role:"status"},ee("i"),ee("i"),ee("i")),ee("div",{id:"score",role:"status"}),ee("button",{id:"menu",onclick:()=>this.onMenu?.()},"Pause")),this.privacy=ee("button",{id:"privacy",onclick:()=>this.onPrivacy?.()},ee("i"),ee("span",{},"Camera off")),e.append(this.hud,ee("div",{id:"hint",class:"board hide",role:"alert"}),ee("div",{id:"caption",class:"hide",role:"status"}),this.privacy);let i=n=>e.querySelector(n);this.heart=i("#pulse svg"),this.num=i("#pulse b"),this.toms=[...e.querySelectorAll("#toms i")],this.cap=i("#caption"),this.scoreEl=i("#score"),this.hintEl=i("#hint")}show(e){this.hud.classList.toggle("on",e),e||(this.num.parentElement.classList.remove("counter"),this.looking=this.countText=this.shown=null)}counter(e,t){let i=e+" "+t;this.countText!==i&&(this.countText=i,this.num.parentElement.classList.add("counter"),this.num.textContent=e,this.num.parentElement.querySelector("span").textContent=t)}pulse(e,t,i,n){let r=e==null&&n!=null;r!==this.looking&&(this.looking=r,this.root.querySelector("#pulse span").innerHTML=r?this.whose==="your"?"sit still,<br>listening":"still<br>listening":`${this.whose}<br>pulse`),this.heart.style.setProperty("--empty",`${r?Math.round(92-84*n):0}%`);let a=this.waveC||=this.root.querySelector("#pulse canvas"),o=i?.at?.(-1)?.[0];if(o==null||i.length<20)this.waving!==!1&&(this.waving=!1,a.style.display="none");else if(o!==this.waving){this.waving=o,a.style.display="";let c=a.getContext("2d"),h=a.width,u=a.height,d=i.filter(b=>b[0]>o-4),f=1e9,p=-1e9;for(let b of d)f=Math.min(f,b[1]),p=Math.max(p,b[1]);c.clearRect(0,0,h,u),c.beginPath(),d.forEach((b,m)=>{let g=h-5-(o-b[0])/4*(h-8),v=u-7-(b[1]-f)/Math.max(1e-9,p-f)*(u-14);m?c.lineTo(g,v):c.moveTo(g,v)}),c.strokeStyle="#ffb3a3",c.lineWidth=5,c.lineJoin=c.lineCap="round",c.stroke()}let l=e==null?"--":String(e);l!==this.shown&&(this.shown=l,this.num.textContent=l),this.heart.style.transform=`scale(${(1+.26*t).toFixed(3)})`}tomatoes(e){this.toms.forEach((t,i)=>t.classList.toggle("on",i<e)),this.toms[0].parentNode.setAttribute("aria-label",`${e} of 3 tomatoes`)}turn(e,t){this.root.querySelector("#pulse").classList.toggle("hot",!this.countText&&t==="pulse")}score(e){let t=this.scoreEl;t.classList.remove("on"),e&&(t.textContent=e,t.offsetWidth,t.classList.add("on"))}caption(e,t,i){this.cap.classList.toggle("hide",!t),this.cap.classList.toggle("corner",!!this.cardUp?.()),t&&this.cap.replaceChildren(...e?[ee("b",{},e)]:[],t,...i?[ee("span",{class:"reading"},i)]:[])}face(e,t,i){if(e==null)return this.faceEl?.classList.remove("on");this.faceEl||(this.faceEl=ee("div",{id:"face",class:"board",role:"status",html:'<svg viewBox="0 0 72 48"><path fill="none" stroke-width="9" stroke-linecap="round"/></svg><span></span>'}),this.root.append(this.faceEl));let n=this.whose==="his",[r,a]=[this.faceEl.querySelector("path"),this.faceEl.querySelector("span")],o=t!=null?`${n?"He":"You"} smiled after ${t.toFixed(1)} s`:i?"Not a twitch":n?"Will he smile?":"Keep a straight face";r.setAttribute("d",`M8 ${20-8*e} Q36 ${20+46*e} 64 ${20-8*e}`),r.setAttribute("stroke",e>=1?"#ff7a5c":e>.6?"#ffc24a":"#9fe8d2"),a.textContent!==o&&(a.textContent=o),this.faceEl.classList.add("on")}belongs(e){this.whose=e,this.looking=null}ask(e,t){this.askEl?.remove(),this.askEl=null,e&&(this.askEl=ee("button",{id:"ask",class:"btn",onclick:i=>{i.detail||t()},onpointerdown:i=>{i.preventDefault(),t()}},e,ee("kbd",{},"space")),this.root.append(this.askEl))}strip(e){if(clearTimeout(this.stripOff),!e||e.trace.length<6){this.stripEl?.classList.remove("on");return}let t=this.stripC||=ee("canvas",{width:760,height:236}),i=t.getContext("2d"),n=t.width,r=t.height;this.stripEl||=this.root.appendChild(ee("div",{id:"strip"},t)),i.clearRect(0,0,n,r),i.fillStyle="#fbeccb",i.beginPath(),i.roundRect(0,0,n,r,22),i.fill();let a=dc(i,e,{left:104,right:n-26,top:62,bottom:r-26});a!=null&&(i.font='700 25px "Instrument Sans"',i.textAlign="left",i.fillStyle="#7d0f20",i.fillText("WHAT THE WEBCAM MEASURED",26,34),i.textAlign="right",i.fillStyle=e.slip?"#c8301c":a?"#b86a00":"#14706c",i.fillText(e.word?`\u201C${e.word}\u201D`:e.slip?"lips moved":a?"nearly":"lips still",n-26,34),this.stripEl.classList.add("on"),this.stripOff=setTimeout(()=>this.stripEl.classList.remove("on"),5200))}lens(e,t){if(!this.lensEl){let i=ee("canvas"),n=ee("div",{class:"say viv"}),r=ee("button",{id:"saw",class:"btn",onclick:a=>{a.detail||this.onSaw?.()},onpointerdown:a=>{a.preventDefault(),this.onSaw?.()}},"I saw that!",ee("kbd",{},"space"));this.lensEl=ee("div",{id:"lens"},i,ee("div",{class:"fog"}),ee("div",{class:"low"},n,r)),this.root.append(this.lensEl),this.lensC=i,this.lensSay=n,addEventListener("resize",()=>this.lensDraw())}e&&(this.score(""),this.lensDraw(),this.lensSay.innerHTML=Fd(t||"")),this.lensEl.classList.toggle("on",!!e),this.lensEl.inert=!e}lensDraw(){let e=this.lensC,t=Math.min(devicePixelRatio||1,1.5),i=innerWidth,n=innerHeight,r=`${i}x${n}`;if(e.dataset.k===r)return;e.dataset.k=r,e.width=i*t,e.height=n*t;let a=e.getContext("2d");a.scale(t,t);let o=Math.min(n*.405,i*.285),l=n*.425,c=[i/2-o*.74,i/2+o*.74];a.fillStyle="#0b0305",a.fillRect(0,0,i,n),a.lineWidth=o*.075;for(let u of c){let d=a.createLinearGradient(u-o,l-o,u+o,l+o);d.addColorStop(0,"#fbe3a0"),d.addColorStop(.35,"#a56d1d"),d.addColorStop(.6,"#f0c25a"),d.addColorStop(1,"#5f3a0c"),a.strokeStyle=d,a.beginPath(),a.arc(u,l,o*1.03,0,7),a.stroke()}a.globalCompositeOperation="destination-out",a.fillStyle="#000";for(let u of c)a.beginPath(),a.arc(u,l,o,0,7),a.fill();a.globalCompositeOperation="source-over",a.save(),a.beginPath();for(let u of c)a.moveTo(u+o,l),a.arc(u,l,o,0,7);a.clip();let h=a.createRadialGradient(i/2,l,o*1,i/2,l,o*1.78);h.addColorStop(0,"rgba(11,3,5,0)"),h.addColorStop(1,"rgba(11,3,5,.85)"),a.fillStyle=h,a.fillRect(0,0,i,n),a.restore()}pressed(){let e=this.lensEl?.querySelector("#saw");e?.classList.add("down"),setTimeout(()=>e?.classList.remove("down"),260)}fog(){let e=this.lensEl?.querySelector(".fog");e&&(e.classList.remove("on"),e.offsetWidth,e.classList.add("on"))}hint(e){this.hintEl.classList.toggle("hide",!e),this.hintEl.textContent=e||""}camera(e,t){this.privacy.classList.toggle("live",!!e),this.privacy.lastChild.replaceChildren(t||(e?`Camera on. The picture is
never shown, saved or sent.`:"Camera off"))}title({best:e,sub:t,buttons:i,canPlay:n=!0,onPlay:r,onEncore:a,onOptions:o,encore:l}){this.clear();let c=ee("section",{id:"title"},ee("div",{class:"sign board"},ee("h1",{html:"Don't Read<br>My <b>Lips</b>"}),ee("p",{class:"sub"},t||"Make the puppet talk without moving your lips. Your webcam is the one person in the audience you cannot fool.")),ee("div",{class:"row"},i?i.map(h=>h.href?ee("a",{class:"btn "+(h.quiet?"quiet small":""),href:h.href,target:"_blank",rel:"noopener"},h.text):ee("button",{class:"btn "+(h.quiet?"quiet small":""),onclick:h.on,id:h.id},h.text)):n&&ee("button",{class:"btn",onclick:r,id:"play"},"Take the stage"),l&&ee("button",{class:"btn quiet",onclick:a},"Encore"),o&&ee("button",{class:"link",onclick:o},"Settings")),e&&ee("p",{class:"best"},e));this.board=c,this.root.append(c),c.querySelector(".btn")?.focus({preventScroll:!0})}card(e,t,i=[],n=""){this.clear();let r=ee("section",{class:"card board "+n},e&&ee("h2",{},e),...[t].flat(),ee("div",{class:"row"},i.map(a=>ee("button",{class:"btn "+(a.quiet?"quiet small":"small"),onclick:a.on,id:a.id},a.text))));return this.board=r,this.root.append(r),r.querySelector("input,.btn")?.focus({preventScroll:!0}),r}mirror(){this.clear();let e=ee("div",{id:"mirror"},ee("div",{class:"frame"})),t=e.firstChild,i=[],n=(u,d)=>{let f=ee("div",{class:"bulb",style:`left:${u};top:${d}`});t.append(f),i.push(f)};for(let u=5;u>=1;u--)n("-12px",u*16.6+"%");for(let u=1;u<=5;u++)n(u*16.6+"%","-12px");for(let u=1;u<=5;u++)n("calc(100% + 12px)",u*16.6+"%");let r=ee("div",{class:"say"}),a=ee("div",{class:"small"}),o=ee("div",{class:"meter"},ee("i")),l=ee("canvas",{...bg,class:"proof"}),c=ee("div",{class:"row",style:"justify-content:center;display:flex;gap:12px;margin-top:12px"}),h=ee("section",{id:"dress"},r,a,o,c);return e.append(h),this.root.append(e),this.board=e,{bulbs:u=>i.forEach((d,f)=>d.classList.toggle("on",f<Math.round(u*i.length))),say:(u,d="")=>{r.className="say "+d,r.innerHTML=u,r.style.display=u?"":"none"},small:u=>{a.textContent=u||""},chart:(u,d)=>{if(!u)return l.remove();l.isConnected||h.prepend(l),Ic(l.getContext("2d"),u,d)},beat:u=>{r.style.transform=u?`scale(${(1+.1*u).toFixed(3)})`:""},meter:u=>{o.style.visibility=u==null?"hidden":"visible",o.firstChild.style.width=Math.round(Math.max(0,Math.min(1,u||0))*100)+"%"},buttons:(u=[])=>c.replaceChildren(...u.map(d=>ee("button",{class:"btn small "+(d.quiet?"quiet":""),onclick:d.on},d.text)))}}paper(e,t,i){this.clear();let n=ee("section",{id:"paper"},ee("div",{class:"sheet"},e),ee("div",{class:"side"},t.map(r=>r.href?ee("a",{class:"btn quiet small",href:r.href,target:"_blank",rel:"noopener"},r.text):ee("button",{class:"btn "+(r.quiet?"quiet small":""),onclick:r.on},r.text)),i&&ee("p",{},i)));this.board=n,this.root.append(n),n.querySelector(".btn")?.focus({preventScroll:!0})}clear(){this.board?.remove(),this.board=null}};var Dc=class{constructor(e){Object.assign(this,e)}async run({saved:e,skip:t}={}){let{show:i,performer:n,voice:r,ui:a,sound:o}=this,l=this.mirror=a.mirror();a.caption(),i.go("mirror",.01),i.view.open=1,i.view.viv.alive=0,i.stage.solo(!0);let c=0,h=d=>{c=Math.max(c,d),l.bulbs(c)};l.meter(null),i.recorder?.mark("mirror"),l.say("This is you, in wood"),l.small("Turn your head, blink, raise an eyebrow."),h(.07),await i.until(()=>n.face&&!n.lost);for(let d=0;d<1;d+=await i.tick()/7)h(.07+.13*d),n.lost&&await i.until(()=>!n.lost),d>.3&&!this.shown&&(this.shown=!0,this.board&&(this.board.fitted=!1,this.board.toggle(innerWidth/innerHeight>1.5,!0)),l.small("SmartSpectra tracks 478 dots. No camera picture is shown.")),d>.75&&l.small("Turn your head, blink, raise an eyebrow.");l.say("Now sit <em>still</em> for a moment"),l.small("Breathe normally. Your pulse is on its way."),await i.sleep(.9),n.begin(),n.driver.sit();for(let d=0;d<1;d+=await i.tick()/5)l.meter(d),h(.2+d*.2),n.lost&&(d=0);let u=n.end();if(n.driver.learn(),l.meter(null),n.calibrate({rest:u}),this.board&&(this.board.fitted=!0),t&&e?.limit)n.restore({limit:e.limit,noise:n.meter.noise}),r.ratio=e.ratio||r.ratio,r.node?.port.postMessage({ratio:r.ratio}),h(1);else{let d="Good evening. My name is Chip.",f=await this.take(d,"Say it out loud, the way you always talk.","you",h,.6);r.tune();let p=null;for(let b=0;b<2;b++){let m=await this.take(d,b?"Once more. This time only your tongue does the work, the lips are painted on.":"Again, but <b>keep your lips still</b>: teeth nearly together, mouth a little open.<br>Red letters need lips, so say the small letter instead.","viv",h,.85),g=n.calibrate({rest:u,normal:f,still:m});if((!p||g.still<this.result.still)&&(p=m,this.result=g),this.desk?.note?.({limits:{still:g.still,normal:g.normal,limit:g.limit,clear:g.clear,rest:n.meter.noise},ratio:r.ratio,own:r.own}),g.clear)break;b||(l.say("Your lips moved too"),l.small("Everybody does that the first time."),await i.sleep(2.2))}this.result=n.calibrate({rest:u,normal:f,still:p}),h(1),this.fooled!=null&&this.fooled<.25&&(this.board&&(this.board.held={mic:!0,cam:!1}),l.say(""),l.small("The microphone heard a voice. The webcam saw nobody talking. That is the whole trick."),await i.sleep(3.2),this.board&&(this.board.held=null)),await this.explain(f,p)}if(l.say(""),l.small(""),!n.now){l.say("Now your <em>heart</em>"),l.small("Sit still. The webcam is looking for your heartbeat in the colour of your skin.");let d=0;await i.until(()=>{let f=n.hunt||0;return f<.05&&d>.2&&l.small("Try sitting still for twelve more seconds. Face the light."),d=f,l.meter(f),n.now},28),l.meter(null)}return n.rest(),i.recorder?.mark("heart"),l.small(""),l.say(n.now?`Your heart: ${Math.round(n.now)}`:"Places, please"),l.small(n.now?"Viv has it now. Places, please.":"No steady reading yet. Your lips are enough to play."),o?.fx("clink"),await i.until(()=>l.beat(n.now?i.beat:0),2.4),i.stage.solo(!1),this.board?.wide&&this.board.toggle(!1),a.clear(),{limit:n.meter.limit,noise:n.meter.noise,ratio:r.ratio,result:this.result}}async explain(e,t){let{show:i,mirror:n,performer:r,sound:a}=this,o=h=>h.map(u=>[+u.t.toFixed(3),+u.raw.toFixed(2)]),l={normal:o(e),still:o(t),limit:r.meter.limit};i.recorder?.keep("fit",l),n.say(""),n.small(this.result.clear?"The dotted line is your own limit. Cross it while Viv talks, and you will need a napkin.":"Hard to tell apart tonight. More light on your face helps.");let c=(h,u)=>{let d=this.board?.on&&this.board.wide;this.board?.chart(d?h:null,u),n.chart(d?null:h,u)};a?.fx("card");for(let h=0;h<1;h+=await i.tick()/1.6)c(l,h);c(l,1),await i.sleep(2.4),c(null)}async take(e,t,i,n,r){let{show:a,performer:o,voice:l,mirror:c}=this;for(let h=0;;h++){c.say(i==="viv"?Fd(e):e,i),c.small(""),this.ui.board.querySelector(".small").innerHTML=t,await a.sleep(i==="viv"?1.3:.7),a.record(e),o.begin(),a.recorder?.begin({n:0,who:i,room:i==="viv"?"still":"normal",text:e}),a.broken=!1;let u=await a.until(()=>l.finished||a.broken,12),d=l.end(),f=o.end(),p=u&&f.length>15&&d.voiced>.6&&!a.broken;if(a.recorder?.end({again:!p}),p){this.fooled=o.witness(d.from,d.to),n(r),l.pace=Ya(e,d.to-d.from-qn(d));let b=f.filter(m=>m.t>=d.from&&m.t<=d.to);return b.length>12?b:f}if(a.broken){h--;continue}c.small(h?"I could not hear you. Is the right microphone on?":"A little louder, please."),await a.sleep(1.6)}}};var As="#231512",Ir="#b8231a";function eo(s,e,t){let i=[],n="";for(let r of String(e).split(" ")){let a=n?n+" "+r:r;s.measureText(a).width>t&&n?(i.push(n),n=r):n=a}return n&&i.push(n),i}var yg=(s,e,t,i,n,r="Caprasimo")=>{for(;n>18;n-=2){s.font=`${n}px ${r}`;let a=eo(s,e,t);if(a.length<=i&&a.every(o=>s.measureText(o).width<=t))return[Xw(s,e,t,a),n]}return[eo(s,e,t),n]};function Xw(s,e,t,i){for(let n=t-20;i.length>1&&n>t*.45;n-=20){let r=eo(s,e,n);if(r.length!==i.length||r.some(a=>s.measureText(a).width>n))break;i=r}return i}var Nc=["No","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten"],Yn=(s,e,t=e+"s")=>`${Nc[s]||s} ${s===1?e:t}`;function jw(s){if(s.seat){let{slips:i,seen:n,wrong:r}=s.seat;return i?n===i?r?["Mrs Pike sees everything",`And ${Yn(r,"thing").toLowerCase()} that never happened`]:["Nothing gets past row one",`${Yn(i,"slip")}, ${Yn(n,"tomato","tomatoes").toLowerCase()}, no mistakes`]:n?[i-n===1?"Mrs Pike misses one":`Mrs Pike misses ${Nc[i-n].toLowerCase()}`,`She saw ${Nc[n].toLowerCase()} of ${Yn(i,"slip").toLowerCase()}, the webcam saw them all`]:["Mrs Pike needs new glasses",`The webcam saw ${Yn(i,"slip").toLowerCase()}, she saw none`]:["Nothing moved all evening","Row one goes home with a full bag of tomatoes"]}if(s.encore)return s.clean>=10?[`${s.clean} in a row, and nobody saw a lip`,"Theatre closes at dawn to make them stop"]:[`Encore lasts ${Yn(s.clean,"line").toLowerCase()}`,"Audience asked for more, then asked for less"];let e=s.words?.at(-1),t=e&&e[0].toUpperCase()+e.slice(1);if(!s.finished){let i=s.lines.length;return t?[`\u201C${t}\u201D was the last word`,`Third tomato lands during line ${i} of 10`]:[i<=3?"It was over very quickly":"Dragged off by the neck",`Third tomato lands during line ${i} of 10`]}return s.clean===s.viv?["Not a lip moved",s.understood!=null&&s.understood<.68?"Nobody understood a word either":"Woman with opera glasses goes home disappointed"]:s.tomatoes===1&&t?[`Undone by \u201C${t}\u201D`,s.name?"One tomato, and then the full name with still lips":"One tomato, and Mrs Pike never blinked"]:s.name?["The full name, with still lips",`${Yn(s.tomatoes,"tomato","tomatoes")} thrown, all forgiven`]:["They nearly got away with it",`${Yn(s.tomatoes,"tomato","tomatoes")}, and Mrs Pike never blinked`]}function Kw(s,e,t,i){let n=document.createElement("canvas"),r=n.width=e*i+i,a=n.height=t*i,o=n.getContext("2d"),l=o.createImageData(r,a),c=l.data;for(let h=0;h<t;h++)for(let u=0;u<e;u++){let d=(h*e+u)*4,f=Math.pow(1-(.3*s[d]+.59*s[d+1]+.11*s[d+2])/255,.9)*i*.66;if(f<.5)continue;let p=(u+.5+h%2*.5)*i,b=(h+.5)*i;for(let m=Math.max(0,Math.floor(b-f-1));m<=Math.min(a-1,b+f+1);m++)for(let g=Math.max(0,Math.floor(p-f-1));g<=Math.min(r-1,p+f+1);g++){let v=f+.5-Math.hypot(g+.5-p,m+.5-b);if(v<=0)continue;let _=(m*r+g)*4;c[_]=35,c[_+1]=21,c[_+2]=18,c[_+3]=Math.max(c[_+3],Math.min(1,v)*255)}}return o.putImageData(l,0,0),n}function Yw(s){let e=s.pulse,t=e.top&&e.rest?Math.round(e.top-e.rest):null,i=[];return t!=null&&i.push(t>=6?`Row two could hear his heart climb from ${Math.round(e.rest)} to ${Math.round(e.top)}.`:`His heart stayed near ${Math.round(e.rest)}, which is normal for furniture.`),i.push("Viv, who is made of felt, spoke to a full house last night. Chip, who is made of wood, says he only held her."),s.seen?.viv!=null&&s.seen.viv<.15&&i.push("The webcam was called as a witness. It saw nobody talking."),s.seat?.wrong&&i.push(s.seat.wrong===1?"Mrs Pike was shushed once, by everybody.":`Mrs Pike was shushed ${s.seat.wrong} times, the last time by a dog.`),s.lesson&&i.push(s.lesson.after!=null?`It took Mrs Pike\u2019s false teeth ${s.lesson.after.toFixed(1)} seconds to make him smile.`:"Mrs Pike\u2019s false teeth walked past him. He did not smile."),s.tomatoes===0?i.push("The greengrocer next door reports a very slow evening."):s.tomatoes===1?i.push("One tomato was thrown. It did not miss."):i.push(`${Nc[s.tomatoes]} tomatoes were thrown. The aim got better.`),s.name?i.push("Her full name, Viv Pumblewoof, was said without a single lip."):s.blinks>12&&i.push(`He blinked ${s.blinks} times. We suspect a code.`),i}function kc(s,e){let t=document.createElement("canvas");t.width=1240,t.height=1660;let i=t.getContext("2d");i.fillStyle="#f3e7cd",i.fillRect(0,0,1240,1660);let n=9,r=()=>(n=n*16807%2147483647)/2147483647;for(let O=0;O<5200;O++)i.fillStyle=`rgba(90,60,30,${r()*.055})`,i.fillRect(r()*1240,r()*1660,1+r()*2.4,1+r()*2.4);i.fillStyle="rgba(120,80,30,.06)",i.fillRect(0,1660/2-2,1240,4);let a=64,o=1176,l=(O,q=2)=>{i.fillStyle=As,i.fillRect(a,O,o-a,q)},c=(O,q,V,$,re="left",de=As)=>{i.font=$,i.textAlign=re,i.textBaseline="alphabetic",i.fillStyle=de,i.fillText(O,q,V)};c("The Evening Lip",1240/2,136,"104px Caprasimo","center"),l(166,5),l(176,1.5),c("LATE EDITION",a,206,'700 22px "Instrument Sans"'),c(new Date(s.recordedOn??Date.now()).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"}),1240/2,206,'500 22px "Instrument Sans"',"center"),c("PRICE: ONE TOMATO",o,206,'700 22px "Instrument Sans"',"right"),l(222,1.5);let[h,u]=jw(s),[d,f]=yg(i,h,o-a,2,116),p=222+f*1;i.font=`${f}px Caprasimo`;for(let O of d)c(O,1240/2,p,`${f}px Caprasimo`,"center"),p+=f*1;p-=f*1,p+=60,c(u,1240/2,p,'600 38px "Instrument Sans"',"center",Ir),p+=30;let b=o-a,m=390;if(e){let O=document.createElement("canvas"),q=6;O.width=Math.round(b/q),O.height=Math.round(m/q);let V=O.getContext("2d"),$=e.width/e.height,re=b/m,de=$>re?e.height*re:e.width,ze=$>re?e.height:e.width/re;V.drawImage(e,(e.width-de)/2,(e.height-ze)*.28,de,ze,0,0,O.width,O.height);let K=V.getImageData(0,0,O.width,O.height).data;i.save(),i.beginPath(),i.rect(a,p,b,m),i.clip(),i.globalAlpha=.5,i.filter="grayscale(1) contrast(1.15) sepia(.25)",i.drawImage(e,(e.width-de)/2,(e.height-ze)*.28,de,ze,a,p,b,m),i.filter="none",i.globalAlpha=1,i.drawImage(Kw(K,O.width,O.height,q),a,p),i.restore(),i.strokeStyle=As,i.lineWidth=2,i.strokeRect(a,p,b,m)}p+=m+30,c(s.finished?"Chip (left) and Viv, a moment before the truth came out.":"Chip (left), Viv, and a hook that knew what it wanted.",a,p,'500 25px "Instrument Sans"'),p+=20,l(p,1.5),p+=14;let g=a+(o-a)*.47,v=g-a-26,_=p,y=_+38;i.fillStyle=Ir,c(s.strange?"WHAT THE CROWD HEARD":"WHAT MRS PIKE SAID",a,y,'700 25px "Instrument Sans"',"left",Ir),y+=16;let S=s.strange?`\u201C${s.strange.heard.replace(/[.\s]+$/,"")}\u201D`:s.finished?"\u201CI saw a table with ambitions.\u201D":"\u201CI saw that.\u201D",[M,x]=yg(i,S,v,4,s.strange?54:60);for(let O of M)y+=x*1.03,c(O,a,y,`${x}px Caprasimo`);if(y+=44,s.strange){i.font='500 27px "Instrument Sans"';for(let O of eo(i,`What Viv says she said: \u201C${s.strange.said}\u201D`,v))c(O,a,y,'500 27px "Instrument Sans"'),y+=34}y+=8;let w=y+10,C=0;y+=14;let A=1564-(s.proof.still!=null&&s.proof.moving!=null&&s.proof.n[0]>3&&s.proof.n[1]>3?168:0);i.font='500 27px "Instrument Sans"';for(let O of Yw(s)){let q=eo(i,O,v);if(!(y+q.length*34>A)){C++||(c("BY OUR CRITIC IN ROW THREE",a,w,'700 20px "Instrument Sans"'),y+=6);for(let V of q)y+=34,c(V,a,y,'500 27px "Instrument Sans"')}}y+=26,i.fillStyle=As,i.fillRect(g-2,_+10,1.5,1660-_-78);let P=g+26,U=o-P,I=_+38;c("THE EXAMINATION OF CHIP",P,I,'700 25px "Instrument Sans"',"left",Ir),I+=14;let F=(O,q="")=>O==null?"no reading":Math.round(O)+q,B=[...s.seat?[["Slips the webcam saw",String(s.seat.slips)],["Slips Mrs Pike saw",String(s.seat.seen)],["False alarms",String(s.seat.wrong)],...s.seat.quick?[["Quickest catch",s.seat.quick.toFixed(1)+" s"]]:[]]:[["Lines with still lips",`${s.clean} of ${s.viv}`],["Tomatoes",String(s.tomatoes)]],["Pulse at rest",F(s.pulse.rest)],["Highest pulse on stage",F(s.pulse.top)],["Blinks",String(s.blinks)]];s.breath&&B.push(["Breaths a minute",F(s.breath)]),s.understood!=null&&!s.seat&&B.push(["Words the crowd understood",Math.round(s.understood*100)+"%"]),s.seen?.viv!=null&&s.seen.you!=null&&B.push(["Seen talking, own lines and Viv\u2019s",`${Math.round(s.seen.you*100)}%, ${Math.round(s.seen.viv*100)}%`]),s.lesson&&B.push(["Straight face",s.lesson.after!=null?`lost in ${s.lesson.after.toFixed(1)} s`:"kept"]);for(let[O,q]of B)I+=40,c(O,P,I,'500 27px "Instrument Sans"'),c(q,o,I,'700 29px "Instrument Sans"',"right"),i.fillStyle="rgba(35,21,18,.22)",i.fillRect(P,I+9,U,1.2);I+=28,Jw(i,s,P,I+22,U,1568-(I+22));let X=Math.max(y,1398);if(s.proof.still!=null&&s.proof.moving!=null&&s.proof.n[0]>3&&s.proof.n[1]>3&&1568-X>130){c("PULSE CONFIDENCE",a,X+24,'700 22px "Instrument Sans"',"left",Ir);let q=X+40;for(let[V,$,re]of[["During Viv\u2019s lines",s.proof.still,"#1b8a86"],["During Chip\u2019s lines",s.proof.moving,"#a8693a"]])q+=28,c(V,a,q,'500 21px "Instrument Sans"'),c(Math.round($)+"%",a+v,q,'700 21px "Instrument Sans"',"right"),i.fillStyle="rgba(35,21,18,.15)",i.fillRect(a,q+9,v,13),i.fillStyle=re,i.fillRect(a,q+9,v*Math.min(100,$)/100,13),q+=30}return l(1588,1.5),c("For fun only. Not a medical device, and no doctor was consulted.",1240/2,1620,'500 21px "Instrument Sans"',"center"),t}function Jw(s,e,t,i,n,r){let a=e.pulse.list||[];if(s.font='700 25px "Instrument Sans"',s.textAlign="left",s.fillStyle=Ir,s.fillText("PULSE DURING THE SHOW",t,i),i+=16,r-=16,a.length<4||r<90){s.fillStyle=As,s.font='500 23px "Instrument Sans"',s.fillText("No steady reading tonight.",t,i+34);return}let o=a[0][0],l=a[a.length-1][0],c=Math.floor((Math.min(...a.map(f=>f[1]))-4)/10)*10,h=Math.ceil((Math.max(...a.map(f=>f[1]))+4)/10)*10,u=f=>t+44+(f-o)/Math.max(1,l-o)*(n-52),d=f=>i+r-14-(f-c)/(h-c)*(r-40);s.font='500 20px "Instrument Sans"',s.textAlign="right";for(let f of[c,h])s.fillStyle="rgba(35,21,18,.3)",s.fillRect(t+44,d(f),n-52,1.2),s.fillStyle=As,s.fillText(f,t+36,d(f)+7);s.beginPath(),a.forEach(([f,p],b)=>b&&f-a[b-1][0]<6?s.lineTo(u(f),d(p)):s.moveTo(u(f),d(p))),s.lineWidth=4,s.lineJoin="round",s.strokeStyle=As,s.stroke();for(let f of e.lines)if(f.caught&&f.endedAt!=null){let p=f.endedAt;if(p<o||p>l)continue;let b=a[0];for(let m of a)Math.abs(m[0]-p)<Math.abs(b[0]-p)&&(b=m);if(Math.abs(b[0]-p)>=6)continue;s.beginPath(),s.arc(u(p),d(b[1]),11,0,7),s.fillStyle="#d92a1c",s.fill(),s.lineWidth=2.5,s.strokeStyle="#f3e7cd",s.stroke()}}var Rs=s=>ee("p",{},s);function Ud(s){let e=!!s.keepTape;return[Rs("The camera reads face movement, pulse and breathing. The microphone gives Viv your voice. The picture is never shown, saved or uploaded. Face points and audio stay on this computer."),Rs("SmartSpectra automatically sends measurements such as pulse and breathing rate with a built-in prompt to Presage in the US and its AI provider for Insights. This cannot be switched off. The game adds no prompts and ignores the replies. Optional SDK telemetry is off."),e?ee("p",{class:"recording"},"Recording is on. This saves face points, readings, notes and your original voice clips"+(s.keepScreen?", plus the game window and its sound":"")+" locally until you delete the show folder. Nothing is published automatically."):Rs("Recording is off. Scores, preferences and any saved key stay here until you clear them. The game also caches the speech model."),ee("details",{},ee("summary",{},"Game terms, storage and deletion"),Rs("Only play by yourself, aged 18 or over. Stay alone in view and within earshot. The readings drive the puppets and decide the game. Leave the stage or close the window to stop. A pause alone does not stop sensing."),Rs("The SDK also sends credentials, device and session details, IP address and usage to Presage. Presage keeps Insights during the account lifetime and deletes them within 60 days of closure, subject to exceptions. Usage and logs can last a year, security records seven years and backups 90 days. For deletion contact support@presagetech.com."),Rs("The crowd uses a downloaded speech model locally. Settings can clear your saved key, options, calibration, credit count and scores. Your results stay visible until dismissed. Delete saved newspapers, recordings and cached files separately. This does not delete data at Presage."),Rs("These game terms govern this game. No medical use, diagnosis or treatment. Do not reverse engineer Presage technology. To the extent permitted by law, Presage disclaims all warranties and liability for its technology. For game questions and requests contact the author at dev.to/reconscribe."),ee("button",{class:"link",onclick:()=>s.desk.openPrivacy()},"Read the SmartSpectra SDK privacy policy"))]}function _g(s,e){let t=!!s.keepTape,i=ee("input",{type:"checkbox",id:"adult"}),n=s.ui.card(t?"Record this show?":"Before the curtain rises",[...Ud(s),ee("p",{},ee("label",{},i,"I am 18 or older and agree to these terms and data uses."))],[{id:"allow",text:t?"Allow camera, mic and recording":"Allow camera and mic",on:()=>{i.checked&&n.isConnected&&e()}},{text:"Back",quiet:!0,id:"decline",on:()=>s.title()}],"notice"),r=n.querySelector("#allow");r.disabled=!0,i.onchange=()=>{r.disabled=!i.checked},n.scrollTop=0}function Od({busy:s,slow:e,ready:t,white:i,light:n,fps:r}){return t?"Good light. Hold still for a moment.":i?"It is too bright. Move into the shade or turn away from direct sun.":r?s?"Your computer is busy. Pause other heavy apps while the camera catches up.":e&&n>=50?"The camera is slow. Try more light or pause other heavy apps.":"It is too dark. Put a lamp in front of you, facing you. Keep your shoulders in view.":"Waiting for a steady picture. Check that the camera is uncovered."}function wg(s,e){let t=ee("div",{class:"tip"}),i=ee("p",{id:"wait",role:"status"},"Opening the camera. Face a lamp and keep your shoulders in view."),n=ee("b",{id:"brightness"},"Looking\u2026"),r=ee("div",{class:"light-track",role:"meter","aria-label":"Light at the centre of the camera","aria-valuemin":"0","aria-valuemax":"255"},ee("span",{class:"light-good"}),ee("i",{class:"light-pin"})),a=f=>(f/255*100).toFixed(2)+"%";r.style.setProperty("--goal",a(50)),r.style.setProperty("--white",a(225));let o=ee("div",{id:"light-meter"},ee("div",{class:"light-row"},ee("span",{},"Camera light"),n),r,ee("div",{class:"light-row scale"},ee("span",{},"Dark"),ee("strong",{},"Aim for "+50+" to "+225),ee("span",{},"Too bright"))),l=s.card("Check the light",[i,o,t],[{id:"light-back",text:"Back",quiet:!0,on:e}],"check"),c=l.querySelector(".row"),h=!1,u=ee("button",{id:"anyway",class:"btn small quiet",onclick:()=>{u.isConnected&&(h=!0)}},"Go on anyway");function d(f){if(!Number.isFinite(f))return;let p=Math.round(f);n.textContent=p+" / 255",r.setAttribute("aria-valuenow",String(p)),r.style.setProperty("--level",a(f));let b=f>=50&&f<=225;n.classList.toggle("good",b),(f<20||f>225)&&(u.remove(),h=!1)}return{tip:t,meter:o,wait:f=>{i.textContent=f},checking:{brighten:()=>document.body.classList.add("lamp"),sample:d,settling:()=>{u.remove(),i.textContent="Good light. Hold still for a moment."},ask:f=>{if(!l.isConnected)return;d(f.light);let p=Od(f);i.textContent!==p&&(i.textContent=p),f.waited>10&&f.canOverride&&!f.ready&&!f.busy?u.isConnected||c.append(u):u.remove()},forced:()=>{let f=h;return h=!1,f}},ready:()=>{l.querySelector("h2").textContent="Finding your face",i.textContent="Look straight ahead with your shoulders in view. This takes about ten seconds.",u.remove(),o.remove()}}}var Zw=["yaw","pitch","roll","jaw","lidL","lidR","browL","browR","gazeX","gazeY","smile"],Qw=(s,e)=>[s.yaw,s.pitch,s.roll,s.jaw,s.lidL,s.lidR,s.browL,s.browR,s.gaze.x,s.gaze.y,e];function eM(s,e=Nt){let t=new DataView(new ArrayBuffer(44+s.length*2)),i=(n,r)=>[...r].forEach((a,o)=>t.setUint8(n+o,a.charCodeAt(0)));i(0,"RIFF"),t.setUint32(4,36+s.length*2,!0),i(8,"WAVEfmt "),t.setUint32(16,16,!0),t.setUint16(20,1,!0),t.setUint16(22,1,!0),t.setUint32(24,e,!0),t.setUint32(28,e*2,!0),t.setUint16(32,2,!0),t.setUint16(34,16,!0),i(36,"data"),t.setUint32(40,s.length*2,!0);for(let n=0;n<s.length;n++)t.setInt16(44+n*2,Math.max(-1,Math.min(1,s[n]))*32767,!0);return new Uint8Array(t.buffer)}var Oc=16,tM=s=>{let e=new Int16Array(s.length*2);for(let t=0;t<s.length;t++)e[2*t]=Math.round(s[t].x*Oc),e[2*t+1]=Math.round(s[t].y*Oc);return e},Bc=class{constructor({show:e,performer:t,voice:i,save:n}){Object.assign(this,{show:e,performer:t,voice:i,save:n,reel:[],wave:[]});let r=this.tape={version:3,tracks:Zw,delay:0,rest:null,ratio:1.6,frames:[],when:[],pulse:[],chest:[],respiration:[],takes:[],mood:[],hunt:[],remarks:[]},a=c=>e.view.teeth?Math.max(c.grin||0,c.pose.smile||0):c.grin,o=0,l=null;this.off=[t.on("frame",({t:c,move:h,limit:u})=>{r.when.push(Math.round(c*1e3)),r.frames.push([+e.t.toFixed(3),...Qw(t.pose,a(t)).map(m=>Math.round((m||0)*1e3)),Math.round(h/u*100),t.sees?1:0]),t.points&&this.reel.push(tM(t.points));let d=this.wave.at(-1)?.[1]||0;for(let m of t.trace)m[0]>d&&this.wave.push([+e.t.toFixed(3),m[0],+m[1].toFixed(4)]);let f=t.chest.at(-1);f&&t.chestSeen&&++o%3===0&&r.chest.push([+e.t.toFixed(2),+f[1].toFixed(4)]);let p=t.breath;(p!==(r.respiration.at(-1)?.[1]??null)||t.chestSeen!==r.respiration.at(-1)?.[2])&&r.respiration.push([+e.t.toFixed(3),p,t.chestSeen]);let b=t.hunt;b!=null&&(l==null||Math.abs(b-l)>.03||b===1&&l<1)&&r.hunt.push([+e.t.toFixed(2),+(l=b).toFixed(2)])}),t.on("pulse",c=>r.pulse.push([+e.t.toFixed(2),+c.toFixed(1)])),t.on("mood",c=>{e.t-(r.mood.at(-1)?.[0]??-9)>.4&&r.mood.push([+e.t.toFixed(2),Object.fromEntries(Object.entries(c).map(([h,u])=>[h,+u.toFixed(2)]))])})]}keep(e,t){this.tape[e]=t}mark(e){(this.tape.marks||={})[e]=+this.show.t.toFixed(2)}begin(e){this.early=this.voice.clip?.seconds||0,this.take={...e,start:+(this.show.t-this.early).toFixed(3)}}end(e){let t=this.take;if(!t)return;this.take=null;let i=this.voice.whole;t.seconds=i?+(i.length/Nt).toFixed(3):0,t.clip=`take-${String(this.tape.takes.length+1).padStart(2,"0")}`,Object.assign(t,e),t.slips&&(t.slips=t.slips.map(n=>+(n+this.early).toFixed(2))),i?.length&&this.save(t.clip+".wav",eM(i)),this.tape.takes.push(t)}said(e){this.tape.remarks.push(e)}heard(e,t){let i=this.tape.takes.at(-1);i&&(i.heard=e,i.share=t)}blame(e,t){let i=this.tape.takes.findLast(n=>n.n===t);i&&(i.word=e)}done(){for(let i of this.off)i();if(this.reel.length===this.tape.frames.length&&this.reel.length){let i=this.reel[0].length,n=new Int16Array(i*this.reel.length);this.reel.forEach((r,a)=>n.set(r,a*i)),this.save("points.bin",new Uint8Array(n.buffer)),this.tape.points=i/2,this.tape.wave=this.wave}let e=this.performer,t=this.tape;return t.delay=Math.round(e.delay||0),t.rest=e.restPulse,t.ratio=this.voice.ratio,t.limit=e.meter.limit,t.proof=e.proof,t}},Mg=s=>({...s,takes:s.takes.filter(e=>!e.room&&!e.again&&!e.silent&&e.seconds>.6)});var Sg=s=>s.takes.map(({who:e,id:t,text:i,final:n,n:r})=>({who:e,id:t,text:i,final:n,n:r,from:t==="pulse"||t==="lie"?"pulse":t==="habit"?"habit":void 0})),zc=class extends Xn{constructor(e,t){super(),this.tape=e,this.reel=t,this.trace=[],this.lead=(e.delay||0)/1e3,this.pose={yaw:0,pitch:0,roll:0,jaw:0,lidL:0,lidR:0,browL:0,browR:0,gaze:{x:0,y:0},smile:0},this.driver={pose:this.pose},this.heckler=new Rr({need:.16,rest:1.2}),this.meter={limit:e.limit||1},this.restPulse=e.rest,this.breath=null,this.chestSeen=!1,this.delay=e.delay,this.pulses=[],this.chest=[],this.blinks=0,this.strain=0,this.strict=1,this.listening=!1,this.mode="",this.proof={still:[],moving:[]},this.now=null,this.lost=!1,this.face=!0,this.slips=e.takes.flatMap(i=>(i.slips||[]).map(n=>i.start+n)).sort((i,n)=>i-n),this.known=e.takes.some(i=>i.slips),this.from(e.marks?.show??e.frames[0]?.[0]??0)}from(e){let t=(h,u=d=>d[0])=>{let d=(h||[]).findIndex(f=>u(f)>=e);return d<0?h?.length||0:d},{frames:i,pulse:n,chest:r,mood:a,wave:o,hunt:l}=this.tape;this.at=e,this.i=t(i),this.pi=t(n),this.ci=t(r),this.ri=t(this.tape.respiration),this.mi=t(a),this.wi=t(o),this.hi=t(l),this.hunt=l?.[this.hi-1]?.[1],this.si=t(this.slips,h=>h),this.last=n[this.pi-1],this.stopAt=this.next(e);let c=(h,u)=>(h||[]).slice(t(h,d=>d[0]+u),t(h));this.trace=c(o,5).map(h=>[h[1],h[2]]),this.chest=c(r,25)}next(e){let t=this.tape.takes.find(i=>i.start>e+.01);return t?t.start+this.lead-.05:1/0}cue(e,t=this.lead){if(!Number.isFinite(e))throw new Error("Missing time on recording");this.at=e+t,this.stopAt=this.next(e);let i=this.tape.frames;this.i=i.findIndex(n=>n[0]>=this.at),this.i<0&&(this.i=i.length),this.si=this.slips.findIndex(n=>n>e),this.si<0&&(this.si=this.slips.length)}tick(e){this.at=Math.min(this.at+e,this.stopAt);let t=this.tape.frames,i=this.pose;for(;this.i<t.length&&t[this.i][0]<=this.at;){let p=t[this.i++],b=p[5]>=1e3&&p[6]>=1e3,m=p[12]/100,g=p[0]-this.lead;b&&!this.shut&&(this.blinks++,this.emit("blink")),this.shut=b;let v=this.heckler.push(m,1,g,typeof this.listening=="function"?this.listening(g):this.listening);this.strain=v.strain,this.move=m*this.meter.limit,this.sees=!!p[13];let _=!this.known&&v.caught;for(;this.slips[this.si]<=p[0];)this.si++,_=!0;_&&this.emit("caught",g),this.emit("frame",{t:g,move:m,limit:1})}let n=t[Math.max(0,this.i-1)],r=t[Math.min(t.length-1,this.i)],a=r[0]>n[0]?Math.min(1,Math.max(0,(this.at-n[0])/(r[0]-n[0]))):0,o=p=>(n[p]+(r[p]-n[p])*a)/1e3;if(i.yaw=o(1),i.pitch=o(2),i.roll=o(3),i.jaw=o(4),i.lidL=n[5]/1e3,i.lidR=n[6]/1e3,i.browL=o(7),i.browR=o(8),i.gaze.x=o(9),i.gaze.y=o(10),i.smile=o(11),this.reel&&this.i!==this.shown){this.shown=this.i;let p=this.tape.points,b=Math.max(0,this.i-1)*p*2;this.points=Array.from({length:p},(g,v)=>({x:this.reel[b+2*v]/Oc,y:this.reel[b+2*v+1]/Oc}));let m=this.tape.wave||[];for(;this.wi<m.length&&m[this.wi][0]<=this.at;)this.trace.push([m[this.wi][1],m[this.wi++][2]]);this.trace.length>600&&this.trace.splice(0,200)}let l=this.tape.mood||[];for(;l[this.mi]?.[0]<=this.at;)this.mood=l[this.mi++][1];let c=this.tape.pulse,h=this.tape.chest;for(;this.pi<c.length&&c[this.pi][0]<=this.at;){let p=c[this.pi++];this.last=p,this.pulses.push([p[0],p[1]]),this.emit("pulse",p[1])}let u=this.last&&this.last[0]<=this.at?this.at-this.last[0]:1/0;this.now=u<6?this.last[1]:null,this.recent=u<14?this.last[1]:null;let d=this.tape.hunt||[];for(;d[this.hi]?.[0]<=this.at;)this.hunt=d[this.hi++][1];for(;this.ci<(h?.length||0)&&h[this.ci][0]<=this.at;)this.chest.push(h[this.ci++]);let f=this.tape.respiration;for(;f?.[this.ri]?.[0]<=this.at;)this.ri++;this.chestSeen=f?.[this.ri-1]?.[2]??!1,this.breath=this.chestSeen?f[this.ri-1][1]:null}get grin(){return this.pose.smile}rest(){return this.restPulse}begin(){}end(){return[]}},Gc=class extends Cr{constructor(e,t,i="tape/"){super(),this.tape=e,this.sound=t,this.base=i,this.turn=-1,this.ratio=e.ratio||1.6,this.clips=new Map,this.clock=()=>this.now?this.now.start+((this.fed||0)+1024)/Nt:0}async ready(){return await Promise.all(this.tape.takes.map(async e=>{let t=await this.sound.get(this.base+e.clip+".mp3");t&&this.clips.set(e.clip,t)})),this.clips.size===this.tape.takes.length}begin(){super.begin(),this.floor=.003,this.past=[],this.fed=0,this.pos=0,this.over=!1,this.now=this.tape.takes[++this.turn],this.src=this.clips.get(this.now?.clip)||null,this.onTake?.(this.now),this.src&&(this.x=this.src.getChannelData(0),this.playing=this.sound.play(this.src,{bus:"voice"}))}setLive(e){this.live=e,e||(this.playing?.stop(.03),this.playing=null)}tick(e){if(!this.clip||!this.src)return;this.pos+=e;let t=this.x,i=Math.min(t.length,this.pos*Nt);for(;this.fed+1024<=i;)this.block(t.subarray(this.fed,this.fed+1024)),this.fed+=1024;this.pos*Nt>t.length+2048&&(this.over=!0)}end(){let e=super.end();return this.src=null,e}get finished(){return!!this.over}close(){this.playing?.stop(.05),this.playing=null}},Hc=class{constructor(e){this.voice=e,this.ready=!0}async hear(){return this.voice.now?.heard??null}};var iM=["video/webm;codecs=h264,opus","video/webm;codecs=vp9,opus","video/webm"],Vc=class s{static async film({sound:e,more:t}){let i=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:{ideal:60,max:60},cursor:"never"},audio:!1}),n=e.ctx.createMediaStreamDestination();e.vol.connect(n);let r=new s;return r.rec=new MediaRecorder(new MediaStream([...i.getVideoTracks(),...n.stream.getAudioTracks()]),{mimeType:iM.find(a=>MediaRecorder.isTypeSupported(a)),videoBitsPerSecond:12e6,audioBitsPerSecond:192e3}),r.saved=Promise.resolve(),r.rec.ondataavailable=({data:a})=>{r.saved=r.saved.then(async()=>a.size&&t("screen.webm",new Uint8Array(await a.arrayBuffer())))},r.close=()=>{e.vol.disconnect(n);for(let a of i.getTracks())a.stop()},r.rec.onstart=()=>{r.began=performance.now()},r.rec.start(1e3),r}get seconds(){return this.began?(performance.now()-this.began)/1e3:0}async stop(){return this.rec.state==="inactive"?this.saved:(await new Promise(e=>{this.rec.onstop=e,this.rec.stop()}),this.close(),this.saved)}};var nM=[61,146,91,181,84,17,314,405,321,375,291,409,270,269,267,0,37,39,40,185],sM=[78,95,88,178,87,14,317,402,318,324,308,415,310,311,312,13,82,81,80,191],Tg=[[33,246,161,160,159,158,157,173,133,155,154,153,145,144,163,7],[263,466,388,387,386,385,384,398,362,382,381,380,374,373,390,249]],rM=[[70,63,105,66,107],[300,293,334,296,336]],aM=[468,473],Cs=[640,1120],Eg=[1e3,920],Lr="#f4efe2",In="#cfd8cb",Wc="#9fe8d2",Bd="#ff7a5c",qc="#ff9c8a",Ag="#a9d4ff",Ln="#ffd98a",Rg="#7f8f86",zd="#23332e",Xc=class{constructor(e){this.c=ee("canvas",{width:Cs[0],height:Cs[1]}),this.g=this.c.getContext("2d"),this.box=ee("div",{id:"backstage","aria-label":"What the webcam engine sends"},this.c),e.append(this.box),this.root=e,this.on=!1,this.wide=!1,this.fitted=!0,this.rate=[],this.slide=0,this.limits=this.held=null,this.spoken=-9999}toggle(e=!this.on,t=this.wide){e&&t!==this.wide&&(this.wide=t,[this.c.width,this.c.height]=t?Eg:Cs,this.box.classList.toggle("wide",t),this.cx=null),this.on=e,this.box.classList.toggle("on",e),e||(this.limits=this.held=null)}chart(e,t){this.limits=e&&{limits:e,k:t}}move(e,t,i){let n=this.on?1:0;this.slide!==n&&(this.slide=Math.abs(n-this.slide)<.004||!n&&this.wide?n:this.slide+(n-this.slide)*Math.min(1,e*7),this.root.style.setProperty("--k",this.slide.toFixed(4)),this.root.classList.toggle("pair",this.wide&&this.slide>0),this.wide?t.shift(this.slide*.215,this.slide*.06,1+this.slide*.12):t.shift(this.slide*(i?.11:.052)))}draw(e,t,i){if(!this.on||!e)return;this.reading=i,t?.speaking&&(this.spoken=performance.now());let{g:n}=this,[r,a]=this.wide?Eg:Cs;n.fillStyle=zd,n.fillRect(0,0,r,a),n.textBaseline="alphabetic",n.lineJoin="round",n.lineCap="round",this.count(e),this.wide?this.next(e,t):this.tall(e,t)}next(e,t){let{g:i}=this;this.fitted&&!this.limits?this.witness(this.held||{mic:t?.speaking,cam:e.sees}):(this.title("SmartSpectra SDK",44,82,46),this.text(this.fresh?`${this.fresh} times a second`:"",956,80,30,In,"right")),this.limits?(i.save(),i.translate(50,130),Ic(i,this.limits.limits,this.limits.k,xg),i.restore()):e.points&&!e.lost?(i.save(),i.beginPath(),i.rect(0,118,1e3,634),i.clip(),this.face(e.points,500,436,590,this.fitted?this.colour(e):Wc,3.9),i.restore()):this.text("Looking for your face",500,430,36,In,"center"),this.fitted&&(this.text("Lips",44,796,36,In),this.meter(e,176,768,590,30),this.text(this.lips(e),956,796,36,this.quiet?In:this.colour(e),"right",700)),this.text("Pulse",44,872,36,In),this.wave(e.trace,176,824,590,60,6,qc),this.text(e.now?Math.round(e.now):e.tape?"no steady reading":"listening",956,872,36,qc,"right",700)}witness({mic:e,cam:t}){let i=(n,r,a,o,l)=>{this.text(a,n,50,28,In,r),this.text(o,n,98,44,l,r,700)};i(44,"left","The microphone hears",e?"a voice":"nothing",e?Ln:Rg),i(956,"right","The webcam sees",t?"somebody talking":"nobody talking",t?Bd:e?Wc:Rg)}tall(e,t){let{g:i,reading:n}=this,r=30,a=Cs[0]-30,o=a-r,l=e.mood&&Object.entries(e.mood).sort((u,d)=>d[1]-u[1])[0],c=u=>n?.row===u,h=(u,d,f,p=Lr)=>{c(u)&&(i.fillStyle=Ln,i.fillRect(8,f-37,Cs[0]-16,50)),this.text(u,r,f,34,c(u)?zd:In),this.text(d,a,f,34,c(u)?zd:p,"right",700)};this.title("SmartSpectra SDK",r,58,46),e.points&&this.face(e.points,320,266,366,this.colour(e),2.6),h("Lips",this.lips(e),508,this.quiet?In:this.colour(e)),this.meter(e,r,526,o,28),this.text("limit",Cs[0]/2,588,28,Ln,"center"),h("Pulse",e.now?`${Math.round(e.now)} a minute`:e.tape?"no steady reading":"listening",640,qc),this.wave(e.trace,r,658,o,62,5,qc),h("Breathing",e.chestSeen===!1?e.tape&&!e.tape.respiration?"unavailable":"out of the picture":e.breath?`${Math.round(e.breath)} a minute`:e.tape?"unavailable":"listening",774,Ag),e.chestSeen!==!1&&this.wave(e.chest,r,792,o,40,12,Ag),h("Expression",n?.live||(l?`${l[0]} ${Math.round(l[1]*100)}%`:""),886),h("Blinks",`${e.blinks||0} so far`,936),h("Microphone",t?.speaking?"hears a voice":"quiet",986,t?.speaking?Ln:Lr),h("Webcam",e.sees?"sees you talk":"sees nobody talk",1036,e.sees?Bd:Wc),h(`${e.points?.length||478} points`,`${Math.round(e.delay)} ms behind you`,1088,In)}colour(e){return e.strain>=1&&!this.quiet?Bd:Wc}get quiet(){return performance.now()-this.spoken>300}lips(e){return e.strain>=1?"moving":"still"}title(e,t,i,n){let{g:r}=this;r.font=`400 ${n}px Caprasimo`,r.textAlign="left",r.fillStyle=Lr,r.fillText(e,t,i)}text(e,t,i,n,r=Lr,a="left",o=600){let{g:l}=this;l.font=`${o} ${n}px "Instrument Sans"`,l.fillStyle=r,l.textAlign=a,l.fillText(e,t,i)}count(e){let t=performance.now();for(e.points!==this.old&&(this.old=e.points,this.rate.push(t));this.rate[0]<t-2e3;)this.rate.shift();let i=this.rate.length-1;this.fresh=i>4?Math.round(1e3*i/(this.rate[i]-this.rate[0])):0}face(e,t,i,n,r,a){let{g:o}=this,l=1e9,c=-1e9,h=1e9,u=-1e9;for(let S of e)l=Math.min(l,S.x),c=Math.max(c,S.x),h=Math.min(h,S.y),u=Math.max(u,S.y);let d=(l+c)/2,f=(h+u)/2,p=n/Math.max(40,u-h);(this.cx==null||Math.abs(d-this.last)>.12*(c-l))&&Object.assign(this,{cx:d,cy:f,size:p}),this.last=d,this.size+=(p-this.size)*.05;let b=.07*n/this.size,m=(S,M)=>Math.min(M+b,Math.max(M-b,S+(M-S)*.08));this.cx=m(this.cx,d),this.cy=m(this.cy,f);let g=S=>t-(S.x-this.cx)*this.size,v=S=>i+(S.y-this.cy)*this.size,_=(S,M)=>{o.beginPath(),S.forEach((x,w)=>w?o.lineTo(g(e[x]),v(e[x])):o.moveTo(g(e[x]),v(e[x]))),M&&o.closePath(),o.stroke()};o.fillStyle="rgba(244, 239, 226, .72)",o.beginPath();for(let S of e)o.moveTo(g(S)+a,v(S)),o.arc(g(S),v(S),a,0,7);o.fill();let y={Blinks:1,Eyebrows:2,Expression:3}[this.reading?.row];o.strokeStyle=y===1?Ln:Lr,o.lineWidth=a*(y===1?2.2:1.1);for(let S of Tg)_(S,!0);o.strokeStyle=y===2?Ln:Lr,o.lineWidth=a*(y===2?3.4:1.9);for(let S of rM)_(S);o.strokeStyle=y===3?Ln:r,o.lineWidth=a*(y===3?2.6:1.8),_(nM,!0),_(sM,!0),Tg.forEach((S,M)=>{let x=e[S[4]],w=e[S[12]],C=e[S[0]],A=e[S[8]],P=e[aM[M]];!P||Math.hypot(x.x-w.x,x.y-w.y)<.13*Math.hypot(C.x-A.x,C.y-A.y)||(o.strokeStyle=Ln,o.lineWidth=a*1.6,o.beginPath(),o.arc(g(P),v(P),a*3.4,0,7),o.stroke())})}meter(e,t,i,n,r){let{g:a}=this,o=Math.min(1,e.move/Math.max(.01,e.meter.limit*e.strict)/2);a.fillStyle="rgba(244, 239, 226, .16)",a.fillRect(t,i,n,r),a.fillStyle=this.quiet?"rgba(159, 232, 210, .45)":this.colour(e),a.fillRect(t,i,n*o,r),a.fillStyle=Ln,a.fillRect(t+n/2-2,i-7,4,r+14)}wave(e,t,i,n,r,a,o){let{g:l}=this,c=e.at(-1)?.[0];if(c==null)return;let h=e.filter(f=>f[0]>c-a);if(h.length<8)return;let u=1e9,d=-1e9;for(let f of h)u=Math.min(u,f[1]),d=Math.max(d,f[1]);d-u<1e-9||(l.beginPath(),h.forEach((f,p)=>{let b=t+n*(1-(c-f[0])/a),m=i+r-(f[1]-u)/(d-u)*r;p?l.lineTo(b,m):l.moveTo(b,m)}),l.strokeStyle=o,l.lineWidth=5,l.stroke())}};var oM=new Set([5,7,14,"busy","silent"]),jc=class{constructor({desk:e,makeBody:t,makeSource:i,whose:n}){Object.assign(this,{desk:e,makeBody:t,makeSource:i,whose:n}),this.canvas=document.getElementById("stage"),this.scale=1,this.slow=0}async load(){for(let[e,t,i]of[["Caprasimo","caprasimo",{}],["Caprasimo Letters","caprasimo",{weight:"400 700",unicodeRange:"U+0-2F, U+3A-FFFF"}],["Instrument Sans","instrument",{weight:"400 700"}]]){let n=await new FontFace(e,`url(assets/fonts/${t}.woff2)`,i).load();document.fonts.add(n)}this.ui=new Lc(document.getElementById("ui"),{whose:this.whose}),this.board=new Xc(document.getElementById("ui")),this.stage=new bc(this.canvas),await this.stage.load("assets/"),this.ui.cardUp=()=>this.stage.card.up,this.props=new xc(this.stage),await this.props.warm(),this.memory=await this.desk.remember()||{},this.sound=new Ec("assets/"),this.ears=new Tc,this.stage.ease(this.stage.weak?1:0),this.fit(),this.stage.solo(!0),this.stage.look([-1.35,6.9,14.2],[-1.35,6.35,0]),this.stage.update(.016,{open:1}),this.stage.render(),this.stage.solo(!1),addEventListener("resize",()=>this.fit()),this.idle(),this.last=performance.now(),requestAnimationFrame(e=>this.frame(e)),addEventListener("pointermove",e=>{this.mouse={x:e.clientX/innerWidth*2-1,y:e.clientY/innerHeight*2-1}}),addEventListener("keydown",e=>{if(e.key==="Escape"){let t=document.querySelector("#light-back, #decline");t?t.click():this.pause()}(e.key==="b"||e.key==="B")&&this.show&&this.performer?.points&&this.board.toggle(!this.board.on,this.ui.board?.id==="mirror"&&innerWidth/innerHeight>1.5)}),this.ui.onMenu=()=>this.pause(),this.ui.onPrivacy=()=>{this.show?this.pause():this.busy?document.getElementById("light-back")?.click():this.privacy()}}fit(){let e=Math.min(devicePixelRatio||1,1.5)*this.scale*this.stage.sharp;this.stage.size(innerWidth,innerHeight,e)}frame(e){requestAnimationFrame(a=>this.frame(a));let t=performance.now(),i=t-(this.awake||t);this.awake=t,i>300&&this.performer?.wait?.(i);let n=Math.min(.05,Math.max(.001,(e-this.last)/1e3))*(this.speed||1),r=e-this.last;this.easy&&r<28||(this.last=e,!this.paused&&(this.count=(this.count||0)+1,(this.gaps||=[]).push(r),this.gaps.length>7200&&this.gaps.splice(0,3600),this.slow+=((r>(this.easy?45:24)?1:0)-this.slow)*.02,this.slow>.45&&(this.stage.level||0)<4&&this.count>120&&!document.hidden&&(this.stage.ease((this.stage.level||0)+1),this.slow=0,this.count=0,this.fit()),this.show?this.show.update(n):this.lobby(n),this.advise(n),this.show&&this.board.on&&this.board.draw(this.performer,this.voice,this.show.reading),this.board.move(n,this.stage,this.ui.board?.id==="mirror"),this.stage.render()))}advise(e){let t=this.show&&this.performer,i=this.ui.board?.id,n=t?.advice||(t?.face&&t.lost?"Come back into the picture.":t?.seat||""),r=this.votes||={};r[n]||=0;for(let c in r)r[c]+=((c===n)-r[c])*Math.min(1,e/.8);let a=Object.keys(r).find(c=>r[c]>.55)??this.advice?.text??"";a!==this.advice?.text&&(this.advice={text:a,for:0}),this.advice.for+=e;let o=i==="mirror"?t?.lost||this.advice.for<7:!this.ui.board&&t?.lost,l=o?a:"";l!==this.advised&&(this.advised=l,this.ui.hint(l))}relieve(e){clearTimeout(this.relief),e?(this.easy||(this.eased=(this.eased||0)+1),this.easy=!0,this.screen?.stop(),this.desk.note({easy:this.eased})):this.easy&&this.eased<2&&(this.relief=setTimeout(async()=>{await this.busyness()<.5?this.easy=!1:this.relieve(!1)},12e3))}async busyness(){return await this.desk.load?.()||0}idle(){this.lob&&(this.lob.gone=!0),this.show=null,this.lob={t:0,wait:[],alive:1,glasses:1,jaw:0,mood:0,laugh:0,scare:0,up:0},this.stage.solo(!1),this.stage.away=!1,this.stage.card.hide()}lobby(e){let t=this.lob,i=t.t+=e,n=this.mouse||{x:0,y:0};for(let h of t.wait.filter(u=>u.at<=i))h.go();t.wait=t.wait.filter(h=>h.at>i);let r=h=>h?(h.t+=e,h.t>h.length?0:h.open[Math.floor(h.t/h.step)]||0):0,a=t.alive?r(t.viv):0,o=r(t.pike),l=t.front??1;t.laugh*=Math.exp(-e*.9),t.scare*=Math.exp(-e*1.4);let c=innerHeight<=480?-3:-1.75;this.stage.look([c,5.6,26.4],[c,5.05,0]),this.stage.update(e,{open:1,mood:t.mood,laugh:t.laugh,scare:t.scare,you:{yaw:.1*Math.sin(i*.5)*l+n.x*.2*l-.06*(1-l),pitch:.04*Math.sin(i*.8)*l+n.y*.1*l,lid:Math.sin(i*1.37)>.985&&l?1:.02,browL:.2+(1-l)*.6,browR:.2+(1-l)*.6,jaw:t.jaw,gaze:{x:l?n.x*.7+.1:.9,y:-n.y*.4*l},worry:1-l,chest:Math.sin(i*1.5)},viv:{alive:t.alive,mouth:a,energy:a,lid:Math.sin(i*1.11+2)>.985?1:.18,look:{x:-.1+.2*Math.sin(i*.6),y:0},beat:Math.exp(-6*(i*1.2%1))*t.alive,perk:a*.3},pike:{glasses:t.glasses,mouth:o,blink:Math.sin(i*1.93)>.988?1:.1,look:{x:n.x*.9-.1,y:-n.y*.6},yaw:n.x*.12,brow:t.up}}),this.props.update(e)}async attract(){let e=this.lob,t=a=>new Promise(o=>e.wait.push({at:e.t+a,go:o})),i=this.sound;try{this.mute?(i.mute=!0,this.ctx||=new AudioContext({sampleRate:48e3,latencyHint:"interactive"}),i.ctx||i.open(this.ctx)):await this.audio()}catch{return}if(await t(1.2),e.gone)return;let n=await i.say("viv","hello");if(!n||e.gone)return;if(e.viv={t:0,...n},this.mute&&this.ui.caption("Viv","Hello! I do all the talking. Chip never moves his lips."),e.front=0,await t(n.length-.36),e.gone)return n.stop();if(e.jaw=1,await t(.16),n.stop(.03),e.alive=0,e.mood=1,e.scare=1,this.ui.caption(),i.fx("thud"),i.crowd("gasp",.8),await t(.75),e.jaw=0,e.glasses=0,i.fx("clink"),await t(.75),e.gone)return;e.up=1;let r=await i.say("pike","I saw that.");r&&(e.pike={t:0,...r}),this.ui.caption("Mrs Pike","I saw that."),await t(1.35),this.ui.caption(),!e.gone&&(e.laugh=1,i.crowd("laugh",.7),await t(1),e.mood=0,e.up=0,e.glasses=1,e.front=1,await t(.7),e.alive=1,e.gone||i.fx("wake",{gain:.5}))}curtainUp(){let e=document.getElementById("loading");e&&(e.classList.add("gone"),setTimeout(()=>e.remove(),800))}title(){this.paper=null,this.curtainUp(),this.idle(),this.ui.show(!1);let e=this.memory.best;this.ui.title({best:e&&`Best so far: ${e.text}`,onPlay:()=>this.play({}),encore:!!this.memory.finished,onEncore:()=>this.play({encore:!0}),onOptions:()=>this.settings()}),this.greeted||(this.greeted=!0,this.attract(),setTimeout(()=>this.ears.open(),2500))}async audio(){return this.ctx||(this.ctx=new AudioContext({sampleRate:48e3,latencyHint:"interactive"}),this.sound.open(this.ctx)),this.ctx.state!=="running"&&await this.ctx.resume(),this.ctx}async headphones(){this.speaker=Xm(await navigator.mediaDevices?.enumerateDevices().catch(()=>null)||[]);let e=this.memory.headphones;return e?.speaker===this.speaker?e.worn:jm(this.speaker)}tick(e,t,i){return ee("p",{},ee("label",{},ee("input",{type:"checkbox",checked:!!t,onchange:a=>{i(a.target.checked),this.desk.store(this.memory)}})," ",e))}wearing(e,t){return this.tick("I am wearing headphones. Viv then speaks while you do.",e,i=>{this.memory.headphones={speaker:this.speaker,worn:i},t?.(i)})}async settings(){let{memory:e}=this,t=await this.headphones();this.ui.card("Settings",[this.wearing(t),this.tick("Remember my lip limits for next time",e.keepLimits,i=>{e.keepLimits=i,i||(delete e.limit,delete e.ratio)}),ee("p",{},"Press B during a show to see what the webcam measures."),ee("p",{},`This game has used about ${this.memory.credits||0} Presage credits on this computer.`)],[{text:"Done",on:()=>this.title()},{text:"Change the key",quiet:!0,on:()=>this.askKey("",()=>this.title())},{text:"Wipe saved settings",quiet:!0,on:async()=>{await this.desk.wipe(),this.memory={},this.ui.card("Gone",ee("p",{},"Saved key, settings, limits and scores cleared. Delete exports and recording folders separately. Presage records are separate too."),[{text:"Back",on:()=>this.title()}])}}])}privacy(){this.show||this.busy||this.ui.card("What happens to your face",Ud(this),[{text:"Good",on:()=>this.title()}],"notice")}askKey(e,t){let i=ee("input",{type:"password",placeholder:"Paste your key here",autocomplete:"off",spellcheck:"false","aria-label":"Presage key"});this.ui.card("The theatre needs your free key",[ee("p",{},"Viv needs your own SmartSpectra key. The game saves it with system encryption when available. You can remove it in Settings. Your camera and microphone are still off."),i,ee("p",{class:"err",role:"alert"},e||"")],[{text:"Save the key",on:async()=>{await this.desk.saveKey(i.value)?t():this.askKey("That does not look like a key.",t)}},{text:"Get a free key",quiet:!0,on:()=>this.desk.openKeys()},{text:"Back",quiet:!0,on:()=>this.title()}])}async play({encore:e=!1,part:t,agreed:i=!1}={}){if(this.busy)return;this.busy=!0;let{desk:n,ui:r,stage:a,sound:o}=this,l=await n.key();if(!l){this.busy=!1,this.askKey("",()=>this.play({encore:e}));return}if(!this.scripted&&!i)return this.busy=!1,_g(this,()=>this.play({encore:e,part:t,agreed:!0}));this.paper=null;let c=await this.audio();if(await this.screen?.stop(),this.keepTape&&await n.keepStart?.()===!1)return this.busy=!1,r.card("No room in the projection booth",ee("p",{},"The recording folder could not be created. Check the free space and write permissions, then try again."),[{text:"Back",on:()=>this.title()}]);this.screen=this.keepScreen?await Vc.film({sound:o,more:this.keepScreen}).catch(b=>n.note({screen:String(b)})):null,this.ears.open();let h=this.body=this.makeBody(n),u=this.performer=new wc(h),d=this.voice=new Cr,f=null;h.recording=!!this.keepTape,u.quiet=()=>d.silent&&!this.show?.saying;let p=new Pr({stage:a,props:this.props,performer:u,voice:d,ears:this.ears,sound:o,ui:r,desk:n});p.rehearsal=!!this.rehearsal,p.thrifty=()=>this.easy,this.eased=0,h.on("hint",(b,m)=>{this.relieve(m==="FrameRateTooLow");let g=!this.show&&document.getElementById("wait");g&&(g.textContent=b||"Waking the engine. This takes about ten seconds.")}),h.on("camera",b=>{b&&this.body!==h||r.camera(b,b?this.keepTape?`Camera and mic on
Recording locally`:`Camera and mic on
No picture saved`:this.voice?.stream?.active?"Camera off. Mic on.":"Camera off")}),h.on("problem",(b,m)=>{if(this.show===p&&oM.has(m)&&h.again)return(m==="busy"||m===14)&&(this.relieve(!0),this.eased=2),this.interval(b+" The microphone stays on. You can repeat the last line.",g=>h.again(l,{ask:v=>{g.textContent=Od(v)}}));f=b,p.stop()});try{let b=!1,m=Promise.withResolvers(),g=wg(r,()=>{b||(b=!0,m.resolve(!1),d.close(),h.close?.(),g.wait("Closing the camera and microphone."))});try{if(await d.open({ctx:c,source:await this.makeSource?.(c,d)}),b)throw new ci;d.out.connect(o.bus.voice),d.speakers=()=>o.headphones?0:o.loudness,d.stream?.active&&r.camera(!1,"Camera off. Mic on.")}catch(I){throw b?new ci:(n.note({mic:String(I.message||I)}),Object.assign(new Error("mic"),{text:"The microphone did not start. Viv needs your voice."}))}let v=I=>p.headphones=o.headphones=I;if(g.tip.append(this.wearing(v(await this.headphones()),v)),b)throw new ci;let _=await h.open(g.checking);if(b||_.problem==="closed")throw new ci;if(_.problem==="blocked"){let I=/Windows/.test(navigator.userAgent);this.busy=!1,await this.leave(),r.card(I?"Windows is blocking the camera":"The camera is blocked",ee("p",{},I?'Turn on "Camera access" and "Let desktop apps access your camera", then come back.':"Allow the camera for this app in the privacy settings, then come back."),[{text:"Open the settings",on:()=>n.cameraSettings()},{text:"Try again",quiet:!0,on:()=>this.play({encore:e})},{text:"Back",quiet:!0,on:()=>this.title()}]);return}if(_.problem)throw Object.assign(new Error("camera"),{text:"The camera did not start. Another app may be using it."});g.ready(),await this.busyness()>.55&&this.relieve(!0);let y=Promise.withResolvers(),S=u.on("frame",()=>y.resolve(!0)),M=h.on("problem",()=>y.resolve(!1)),x,w;try{let I=await Promise.race([h.start(l),m.promise]);if(b)throw new ci;if(!I)throw Object.assign(new Error("engine"),{text:f||"The engine did not start."});if(w=setTimeout(()=>y.resolve(!1),25e3),x=await Promise.race([y.promise,m.promise]),b)throw new ci}finally{clearTimeout(w),S(),M()}if(f)throw Object.assign(new Error("engine"),{text:f});if(!x)throw Object.assign(new Error("face"),{text:"The camera could not find your face. Sit in the middle, with light in front of you."});this.show=p,this.keepTape&&(p.recorder=new Bc({show:p,performer:u,voice:d,save:this.keepTape}),this.screen&&p.recorder.keep("screen",+(this.screen.seconds-p.t).toFixed(2)));let A=await new Dc({show:p,performer:u,voice:d,ui:r,sound:o,desk:n,board:this.board}).run({saved:this.memory,skip:this.memory.keepLimits});this.memory.keepLimits?Object.assign(this.memory,{limit:A.limit,ratio:A.ratio}):(delete this.memory.limit,delete this.memory.ratio),document.body.classList.remove("lamp"),r.show(!0),p.recorder?.mark("show");let P=await p.run({encore:e,...t});this.saveTape(p),P.credits=h.credits;let U=await this.photo();return await this.leave(),this.keepTape&&(P.saveError=await n.keepFlush?.()===!1),this.remember(P),this.after(P,U,e),P}catch(b){if(this.saveTape(p),await this.leave(),b instanceof ci&&!f)return this.title(),null;let m=f||b.text||"Something went wrong backstage.";return!b.text&&!f&&n.note({crash:String(b.stack||b).slice(0,500)}),r.card("The show has to stop",ee("p",{},m),[{text:"Try again",on:()=>this.play({encore:e})},{text:"Back",quiet:!0,on:()=>this.title()}]),null}finally{this.busy=!1,document.body.classList.remove("lamp");let b=this.screen;b&&setTimeout(()=>b.stop(),12e3)}}saveTape(e){let{recorder:t}=e;e.recorder=null,t&&this.keepTape("tape.json",new TextEncoder().encode(JSON.stringify(t.done())))}async leave(){this.board.toggle(!1);let e=this.body;this.body=null,this.show=null,this.idle(),this.ui.show(!1),this.ui.camera(!1),this.voice?.close(),this.scripted||(this.performer=this.voice=null),this.sound.stopRoll?.(),clearTimeout(this.relief),this.easy=!1,e&&(await(e.close||e.stop).call(e),this.memory.credits=(this.memory.credits||0)+(e.credits||0),await this.desk.store(this.memory))}async photo(){let e=this.stage,t=this.props,i=this.show?.tomatoes>=3&&!this.show.keepGoing;e.away=!1,e.card.hide();for(let a of e.heads)a.visible=!1;e.look([.2,6,17.6],[.35,5.45,0]);let n={open:1,you:{yaw:.06,lid:.1,browL:.6,browR:.2,jaw:i?.7:0,gaze:{x:.2,y:.1}},viv:{alive:i?0:1,mouth:.7,lid:.18,look:{x:0,y:0}},pike:{}};for(let a=0;a<30;a++)e.card.update(1/20,a/20),e.update(1/20,n);for(let a of t.floor||[])a.visible=!1;e.render();let r=await createImageBitmap(e.renderer.domElement);for(let a of t.floor||[])a.visible=!0;for(let a of e.heads)a.visible=!0;return r}remember(e){let t=this.memory,i=e.encore?e.clean:e.clean*10+(e.finished?5:0)-e.tomatoes;e.finished&&(t.finished=!0),(!t.best||(e.encore?e.clean>(t.encore||0):i>(t.best.value??-1)))&&(e.encore&&(t.encore=e.clean),t.best={value:e.encore?t.best?.value??-1:i,text:e.encore?`${e.clean} encore lines in a row`:`${e.clean} of ${e.viv} lines with still lips`}),this.desk.store(t)}after(e,t,i){let n=this.paper=kc(e,t);this.sound.fx("press"),this.ui.paper(n,[{text:"Once more",on:()=>this.play({encore:i})},...e.finished&&!i?[{text:"Encore",quiet:!0,on:()=>this.play({encore:!0})}]:[],{text:"Save the front page",quiet:!0,on:()=>n.toBlob(async r=>this.desk.saveFile("the-evening-lip.png",new Uint8Array(await r.arrayBuffer())))},{text:"Go home",quiet:!0,on:()=>this.title()}],e.saveError?"The camera is off. Part of this recording could not be saved. Check the disk space.":`This show used about ${e.credits||0} Presage credits. The camera is off.`)}pause(){this.interval("The camera and mic stay on and your session still uses credits. Leave the stage to switch them off.")}interval(e,t){let i=document.getElementById("interval");if(!this.show||this.paused&&!t)return;i?.remove(),this.paused=!0,this.ctx?.suspend();let n=()=>{o.remove(),this.paused=!1,this.last=performance.now(),this.ctx?.resume()},r=ee("p",{},e),a=ee("button",{class:"btn small",onclick:async()=>{if(!t)return n();a.disabled=!0,r.textContent="Waking the engine again. This takes about ten seconds.",this.show.broken=!0;let l=this.performer,c=l.faceAt,h=performance.now(),u=await t(r).catch(()=>!1);for(;u&&l.faceAt===c&&performance.now()-h<25e3;)await new Promise(d=>setTimeout(d,200)),l.advice&&(r.textContent=l.advice);if(u&&=l.faceAt!==c,!!o.isConnected){if(u)return n();a.disabled=!1,r.textContent="The engine did not start. Try again, or leave the stage."}}},t?"Go on":"Carry on"),o=ee("section",{class:"card board",id:"interval"},ee("h2",{},t?"A short break":"Interval"),r,ee("div",{class:"row"},a,ee("button",{class:"btn small quiet",onclick:()=>{n(),this.show?.stop()}},"Leave the stage")));document.getElementById("ui").append(o),a.focus()}};var Cg=.4,Pg=1.7,Kc=class extends Pr{constructor(e){super(e),this.headphones=!0,this.rehearsal=!0,this.seen=0,this.missed=0,this.wrong=0,this.quick=null,this.slipAt=[],this.press_=null,this.performer.on("caught",()=>{this.accuse&&this.slipAt.push(this.t)})}heart(e){return this.performer.tape.pulse.length?super.heart(e):(this.ui.counter(this.seen,this.seen===1?"slip caught":"slips caught"),0)}tell(){let e=this.performer;return this.accuse?Math.min(.9,Math.max(0,(e.move/e.meter.limit-.9)*.9)):0}spoken(){return super.spoken()&&!(this.t-this.slipAt.at(-1)<Pg-.2)}press(){if(this.dropping)return this.dropping();!this.accuse||this.press_||this.t<(this.fog||0)||(this.press_=this.t,this.ui.pressed(),this.sound?.fx("card",{gain:.6}))}async drop(){let e=!1;this.dropping=()=>{e=!0},this.ui.ask("Drop your teeth",this.dropping);try{await this.until(()=>e,5)}finally{this.dropping=null,this.ui.ask(null)}}update(e){super.update(e);let t=this.press_;if(t==null)return;let i=this.slipAt.find(n=>t-n<Pg&&n-t<Cg);i!=null?(this.press_=null,this.quick=Math.min(this.quick??9,Math.max(.1,t-i+.16)),this.accuse?.()):(this.t-t>Cg||!this.accuse)&&(this.press_=null,this.accuse&&this.shush())}shush(){this.wrong++,this.fog=this.t+1.5,this.ui.fog(),this.sound?.fx("shush"),this.ui.caption("The house","Shhh! Nothing moved."),this.sleep(1.4).then(()=>this.ui.caption(),()=>{})}async line(e,t){this.slipAt=[],this.press_=null;let i=e.who==="viv",n=!1;this.ui.strip(null),i?(async()=>{await this.sleep(e.final?2.5:.35),!n&&(this.go("lens",.35),this.ui.lens(!0,e.text),await this.sleep(.5),n||this.go("lensNear",7))})().catch(()=>{}):this.shotName!=="mid"&&this.go("mid",.6);try{return await super.line(e,t)}finally{n=!0,this.ui.lens(!1)}}down(){this.ui.lens(!1),this.shotName.startsWith("lens")&&this.go("mid",.4)}async caught(e){this.seen++,this.down(),this.props.splats.length>2&&this.props.clean(),await super.caught(e)}async clean(e,t,i){let{voice:n,view:r}=this;n.setLive(!1),this.down(),e.missed=e.slips.length>0,e.missed&&this.missed++;let a=await this.crowdHeard(e,this.heardAs(t,e.text));r.viv.happy=1,await this.verdict(e,a,e.missed?"His lips moved. You missed it.":e.strain>Nd?"That was close":null),i.final?await this.sleep(.9):r.viv.happy=0,this.stage.card.hide()}async run(e){let t=this.stage.card,i=this.props;this.keepGoing=t.watching=!0,i.spots=[[.42,2.28,1.2],[-.72,1.16,1.2],[-.42,2.62,1.1]];try{return await super.run(e)}finally{t.watching=!1,i.spots=null}}report(e){let t=super.report(e),i=this.results.filter(n=>n.who==="viv");return{...t,finished:!0,seat:{slips:i.filter(n=>n.slips?.length).length,seen:this.seen,wrong:this.wrong,quick:this.quick,lines:i.length}}}};var Ig=document.querySelector("meta[name=project]")?.content||"#",Lg=document.querySelector("meta[name=demo]")?.content,Dg="dont-read-my-lips",lM=matchMedia("(hover: none)").matches,to={remember:async()=>{try{return JSON.parse(localStorage.getItem(Dg))||{}}catch{return{}}},store:async s=>{try{localStorage.setItem(Dg,JSON.stringify(s))}catch{}return!0},note(){},saveFile:async(s,e)=>{let t=URL.createObjectURL(new Blob([e],{type:"image/png"}));ee("a",{href:t,download:s}).click(),setTimeout(()=>URL.revokeObjectURL(t),5e3)}},Gd=class extends jc{constructor(){super({desk:to,whose:"his"}),this.mute=!0;let e=matchMedia("(orientation: portrait) and (max-width: 700px)");this.adjustForPhone=()=>{let t=document.getElementById("ui");t&&(t.inert=e.matches,e.matches&&this.show&&!this.paused&&this.pause(),!e.matches&&this.paused&&document.querySelector("#interval button")?.focus())},e.addEventListener("change",this.adjustForPhone),this.adjustForPhone(),document.addEventListener("visibilitychange",()=>{if(!(!this.ctx||this.paused||this.mute)){if(document.hidden&&this.show)return this.pause();document.hidden?this.ctx.suspend():(this.last=performance.now(),this.ctx.resume())}}),addEventListener("keydown",t=>{t.target?.closest?.("a,button:not(#saw):not(#ask),input,select,textarea")||(t.code==="Space"||t.code==="Enter")&&this.show&&!this.paused&&!t.repeat&&!t.altKey&&!t.ctrlKey&&!t.metaKey&&(t.preventDefault(),this.show.press())})}async load(){this.tape=Mg(await(await ld("tape/tape.json")).json()),await super.load(),this.ui.onSaw=()=>!this.paused&&this.show?.press(),this.ui.camera(!1,`Replay only
Camera and mic off`)}title(){this.done=this.paper=null,this.curtainUp(),this.idle(),this.ui.show(!1);let e=this.memory.seat;this.ui.title({sub:"Chip makes Viv talk. If his own lips move, catch him in the act. You have the opera glasses.",best:e&&!/^0 /.test(e)&&`Your best evening: ${e}`,buttons:[{text:"Take your seat",on:()=>this.invite(),id:"play"},...Lg?[{text:"Watch the film",href:Lg,quiet:!0}]:[],{text:"Webcam game & code",href:Ig,quiet:!0}]}),this.greeted||(this.greeted=!0,this.attract())}invite(){this.ui.card("Row one, Mrs Pike",[ee("p",{},this.tape.label||"This is a recorded show."),ee("p",{},"When the glasses appear, watch the wooden mouth. ",ee("b",{},lM?"Tap \u201CI saw that!\u201D the moment it opens.":"Press SPACE or click \u201CI saw that!\u201D when it opens.")," A false alarm fogs the lenses.")],[{text:"Open the curtain",on:()=>this.watch(),id:"open"},{text:"Back",quiet:!0,on:()=>this.title()}])}async watch(){if(this.busy)return;this.busy=!0,this.done=this.paper=null;let{ui:e,sound:t,stage:i,tape:n}=this;try{e.card("One moment",ee("p",{},"The house is finding its seats."),[]),this.mute=t.mute=!1,await this.audio(),t.headphones=!0;let r=new zc(n),a=this.voice=new Gc(n,t,"../tape/");if(a.onTake=d=>d&&r.cue(d.start),!await a.ready())throw new Error("The recording did not load.");e.clear();let o=this.show=new Kc({stage:i,props:this.props,performer:r,voice:a,ears:new Hc(a),sound:t,ui:e,desk:to});e.show(!0),this.adjustForPhone();let l=await o.run({script:Sg(n)}),c=await this.photo();await this.leave(),this.after(l,c);let h=l.seat,u=h.seen*10-h.wrong*3;u>(this.memory.seatValue??-99)&&(this.memory.seatValue=u,this.memory.seat=`${h.seen} of ${h.slips} slips caught`,await to.store(this.memory)),this.done=l}catch(r){await this.leave(),r instanceof ci?this.title():e.card("The show has to stop",ee("p",{},String(r.message||r)),[{text:"Try again",on:()=>this.watch()},{text:"Back",quiet:!0,on:()=>this.title()}])}finally{this.busy=!1}}async leave(){this.show=null,this.idle(),this.ui.ask(null),this.ui.face(null),this.ui.caption(),this.ui.lens(!1),this.ui.strip(null),this.ui.show(!1),this.voice?.close(),this.voice=null,this.sound.stopRoll?.()}pause(){this.interval("The replay is paused. Your camera and microphone are off. Watch Chip through the glasses and catch him moving his lips.")}after(e,t){let i=this.paper=kc(e,t);this.sound.fx("press"),this.ui.paper(i,[{text:"Watch again",on:()=>this.watch()},{text:"Webcam game & code",href:Ig,quiet:!0},{text:"Save the front page",quiet:!0,on:()=>i.toBlob(async n=>to.saveFile("the-evening-lip.png",new Uint8Array(await n.arrayBuffer())))},{text:"Go home",quiet:!0,on:()=>this.title()}],"On stage it is much harder. You need a webcam and a free Presage key.")}privacy(){this.show||this.ui.card("What you are watching",[ee("p",{},this.tape.label||"You are watching a replay."),ee("p",{},"The browser game never asks for your camera, microphone or key. Your best score stays in this browser until you clear it. The host receives ordinary web requests. There are no game analytics.")],[{text:"Back",on:()=>this.title()},{text:"Clear my score",quiet:!0,on:async()=>{this.memory={},await to.store({}),this.title()}}])}},Ng=window.game=new Gd;Ng.load().then(()=>Ng.title()).catch(s=>{console.log("FAILED",s.stack||s),window.noStage()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
