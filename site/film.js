(()=>{var Mu=0,Uc=1,yu=2;var cs=1,Su=2,Ws=3,Wi=0,dn=1,oi=2,hs=0,Ys=1,Xs=2,Dc=3,Nc=4,Eu=5;var us=100,Au=101,wu=102,_u=103,bu=104,Tu=200,Ru=201,Cu=202,Iu=203,Lc=204,Oc=205,Pu=206,Fu=207,Uu=208,Du=209,Nu=210,Lu=211,Ou=212,Bu=213,Gu=214,la=0,ca=1,ha=2,Us=3,ua=4,fa=5,da=6,pa=7,Bc=0,zu=1,Hu=2,ai=0,Gc=1,zc=2,Hc=3,$r=4,kc=5,Vc=6,Wc=7;var Yc=300,_i=301,Yi=302,fs=303,to=304,is=1e3,Dn=1001,ma=1002,Be=1003,Ya=1004;var Xc=1005;var Oe=1006,ku=1007;var Xi=1008;var Mn=1009,qc=1010,Kc=1011,qs=1012,Xa=1013,qn=1014,Qe=1015,rn=1016,qa=1017,Ka=1018,ds=1020,Qc=35902,Zc=35899,jc=1021,Jc=1022,Ze=1023,ni=1026,li=1027,bi=1028,Qa=1029,yn=1030,Za=1031;var ja=1033,eo=33776,no=33777,io=33778,so=33779,Ja=35840,$a=35841,tl=35842,el=35843,nl=36196,il=37492,sl=37496,rl=37488,ol=37489,ro=37490,al=37491,ll=37808,cl=37809,hl=37810,ul=37811,fl=37812,dl=37813,pl=37814,ml=37815,gl=37816,xl=37817,vl=37818,Ml=37819,yl=37820,Sl=37821,El=36492,Al=36494,wl=36495,_l=36283,bl=36284,oo=36285,Tl=36286;var wr=2300,ga=2301,oa=2302,yc=2303,Sc=2400,Ec=2401,Ac=2402;var Vu=3200;var Rl=0,Wu=1,Ti="",Ke="srgb",Rn="srgb-linear",_r="linear",Ie="srgb";var aa=7680;var Yu=519,Xu=512,qu=513,Ku=514,$c=515,Qu=516,Zu=517,th=518,eh=519,ju=35044;var nh="300 es",Nn=2e3,Ds=2001;function Rd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Cd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cd.Float16Array=Float16Array);function Id(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ju(){let i=br("canvas");return i.style.display="block",i}var Bh={},Ns=null;function ih(...i){let t="THREE."+i.shift();Ns?Ns("log",t,...i):console.log(t,...i)}function $u(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function oe(...i){i=$u(i);let t="THREE."+i.shift();if(Ns)Ns("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function re(...i){i=$u(i);let t="THREE."+i.shift();if(Ns)Ns("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ln(...i){let t=i.join(" ");t in Bh||(Bh[t]=!0,oe(...i))}function tf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ef={[la]:la,[ha]:da,[ua]:ua,[Us]:fa,[ca]:ca,[da]:ha,[pa]:pa,[fa]:Us},ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ql=Math.PI/180,xa=180/Math.PI;function Ks(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function xe(i,t,e){return Math.max(t,Math.min(e,i))}function Pd(i,t){return(i%t+t)%t}function Kl(i,t,e){return(1-e)*i+e*t}function Cl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function sh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ud(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],p=r[o+0],m=r[o+1],y=r[o+2],A=r[o+3];if(d!==A||l!==p||c!==m||u!==y){let x=l*p+c*m+u*y+d*A;x<0&&(p=-p,m=-m,y=-y,A=-A,x=-x);let v=1-a;if(x<.9995){let w=Math.acos(x),I=Math.sin(w);v=Math.sin(v*w)/I,a=Math.sin(a*w)/I,l=l*v+p*a,c=c*v+m*a,u=u*v+y*a,d=d*v+A*a}else{l=l*v+p*a,c=c*v+m*a,u=u*v+y*a,d=d*v+A*a;let w=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=w,c*=w,u*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[o],p=r[o+1],m=r[o+2],y=r[o+3];return t[e]=a*y+u*d+l*m-c*p,t[e+1]=l*y+u*p+c*d-a*m,t[e+2]=c*y+u*m+a*p-l*d,t[e+3]=u*y-a*d-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),p=l(n/2),m=l(s/2),y=l(r/2);switch(o){case"XYZ":this._x=p*u*d+c*m*y,this._y=c*m*d-p*u*y,this._z=c*u*y+p*m*d,this._w=c*u*d-p*m*y;break;case"YXZ":this._x=p*u*d+c*m*y,this._y=c*m*d-p*u*y,this._z=c*u*y-p*m*d,this._w=c*u*d+p*m*y;break;case"ZXY":this._x=p*u*d-c*m*y,this._y=c*m*d+p*u*y,this._z=c*u*y+p*m*d,this._w=c*u*d-p*m*y;break;case"ZYX":this._x=p*u*d-c*m*y,this._y=c*m*d+p*u*y,this._z=c*u*y-p*m*d,this._w=c*u*d+p*m*y;break;case"YZX":this._x=p*u*d+c*m*y,this._y=c*m*d+p*u*y,this._z=c*u*y-p*m*d,this._w=c*u*d-p*m*y;break;case"XZY":this._x=p*u*d-c*m*y,this._y=c*m*d-p*u*y,this._z=c*u*y+p*m*d,this._w=c*u*d+p*m*y;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],p=n+a+d;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>d){let m=2*Math.sqrt(1+n-a-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>d){let m=2*Math.sqrt(1+a-n-d);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ql.copy(this).projectOnVector(t),this.sub(Ql)}reflect(t){return this.sub(Ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ql=new k,Gh=new ln,he=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],p=n[2],m=n[5],y=n[8],A=s[0],x=s[3],v=s[6],w=s[1],I=s[4],_=s[7],U=s[2],T=s[5],M=s[8];return r[0]=o*A+a*w+l*U,r[3]=o*x+a*I+l*T,r[6]=o*v+a*_+l*M,r[1]=c*A+u*w+d*U,r[4]=c*x+u*I+d*T,r[7]=c*v+u*_+d*M,r[2]=p*A+m*w+y*U,r[5]=p*x+m*I+y*T,r[8]=p*v+m*_+y*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,p=a*l-u*r,m=c*r-o*l,y=e*d+n*p+s*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/y;return t[0]=d*A,t[1]=(s*c-u*n)*A,t[2]=(a*n-s*o)*A,t[3]=p*A,t[4]=(u*e-s*l)*A,t[5]=(s*r-a*e)*A,t[6]=m*A,t[7]=(n*l-c*e)*A,t[8]=(o*e-n*r)*A,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ln("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zl.makeScale(t,e)),this}rotate(t){return Ln("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zl.makeRotation(-t)),this}translate(t,e){return Ln("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zl=new he,zh=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dd(){let i={enabled:!0,workingColorSpace:Rn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ie&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?_r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Rn]:{primaries:t,whitePoint:n,transfer:_r,toXYZ:zh,fromXYZ:Hh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:zh,fromXYZ:Hh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),i}var Se=Dd();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,va=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vs===void 0&&(vs=br("canvas")),vs.width=t.width,vs.height=t.height;let s=vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mi(e[n]/255)*255):e[n]=Mi(e[n]);return{data:e,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nd=0,Ls=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Ks(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jl(s[o].image)):r.push(jl(s[o]))}else r=jl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?va.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}var Ld=0,Jl=new k,fn=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Dn,s=Dn,r=Oe,o=Xi,a=Ze,l=Mn,c=i.DEFAULT_ANISOTROPY,u=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Ks(),this.name="",this.source=new Ls(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case is:t.x=t.x-Math.floor(t.x);break;case Dn:t.x=t.x<0?0:1;break;case ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case is:t.y=t.y-Math.floor(t.y);break;case Dn:t.y=t.y<0?0:1;break;case ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Yc;fn.DEFAULT_ANISOTROPY=1;var Ue=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=xe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],p=l[1],m=l[5],y=l[9],A=l[2],x=l[6],v=l[10];if(Math.abs(u-p)<.01&&Math.abs(d-A)<.01&&Math.abs(y-x)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+A)<.1&&Math.abs(y+x)<.1&&Math.abs(c+m+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,_=(m+1)/2,U=(v+1)/2,T=(u+p)/4,M=(d+A)/4,R=(y+x)/4;return I>_&&I>U?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=T/n,r=M/n):_>U?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=R/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=M/r,s=R/r),this.set(n,s,r,e),this}let w=Math.sqrt((x-y)*(x-y)+(d-A)*(d-A)+(p-u)*(p-u));return Math.abs(w)<.001&&(w=1),this.x=(x-y)/w,this.y=(d-A)/w,this.z=(p-u)/w,this.w=Math.acos((c+m+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ma=class extends ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Oe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ls(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Ma{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Tr=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ya=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Te=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,u,d,p,m,y,A,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,d,p,m,y,A,x)}set(t,e,n,s,r,o,a,l,c,u,d,p,m,y,A,x){let v=this.elements;return v[0]=t,v[4]=e,v[8]=n,v[12]=s,v[1]=r,v[5]=o,v[9]=a,v[13]=l,v[2]=c,v[6]=u,v[10]=d,v[14]=p,v[3]=m,v[7]=y,v[11]=A,v[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),o=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=o*u,m=o*d,y=a*u,A=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=m+y*c,e[5]=p-A*c,e[9]=-a*l,e[2]=A-p*c,e[6]=y+m*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*u,m=l*d,y=c*u,A=c*d;e[0]=p+A*a,e[4]=y*a-m,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=m*a-y,e[6]=A+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*u,m=l*d,y=c*u,A=c*d;e[0]=p-A*a,e[4]=-o*d,e[8]=y+m*a,e[1]=m+y*a,e[5]=o*u,e[9]=A-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*u,m=o*d,y=a*u,A=a*d;e[0]=l*u,e[4]=y*c-m,e[8]=p*c+A,e[1]=l*d,e[5]=A*c+p,e[9]=m*c-y,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,m=o*c,y=a*l,A=a*c;e[0]=l*u,e[4]=A-p*d,e[8]=y*d+m,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=m*d+y,e[10]=p-A*d}else if(t.order==="XZY"){let p=o*l,m=o*c,y=a*l,A=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=p*d+A,e[5]=o*u,e[9]=m*d-y,e[2]=y*d-m,e[6]=a*u,e[10]=A*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Od,t,Bd)}lookAt(t,e,n){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ni.crossVectors(n,bn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ni.crossVectors(n,bn)),Ni.normalize(),Fo.crossVectors(bn,Ni),s[0]=Ni.x,s[4]=Fo.x,s[8]=bn.x,s[1]=Ni.y,s[5]=Fo.y,s[9]=bn.y,s[2]=Ni.z,s[6]=Fo.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],p=n[9],m=n[13],y=n[2],A=n[6],x=n[10],v=n[14],w=n[3],I=n[7],_=n[11],U=n[15],T=s[0],M=s[4],R=s[8],O=s[12],D=s[1],B=s[5],q=s[9],z=s[13],V=s[2],j=s[6],J=s[10],X=s[14],lt=s[3],Z=s[7],at=s[11],At=s[15];return r[0]=o*T+a*D+l*V+c*lt,r[4]=o*M+a*B+l*j+c*Z,r[8]=o*R+a*q+l*J+c*at,r[12]=o*O+a*z+l*X+c*At,r[1]=u*T+d*D+p*V+m*lt,r[5]=u*M+d*B+p*j+m*Z,r[9]=u*R+d*q+p*J+m*at,r[13]=u*O+d*z+p*X+m*At,r[2]=y*T+A*D+x*V+v*lt,r[6]=y*M+A*B+x*j+v*Z,r[10]=y*R+A*q+x*J+v*at,r[14]=y*O+A*z+x*X+v*At,r[3]=w*T+I*D+_*V+U*lt,r[7]=w*M+I*B+_*j+U*Z,r[11]=w*R+I*q+_*J+U*at,r[15]=w*O+I*z+_*X+U*At,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],p=t[10],m=t[14],y=t[3],A=t[7],x=t[11],v=t[15],w=l*m-c*p,I=a*m-c*d,_=a*p-l*d,U=o*m-c*u,T=o*p-l*u,M=o*d-a*u;return e*(A*w-x*I+v*_)-n*(y*w-x*U+v*T)+s*(y*I-A*U+v*M)-r*(y*_-A*T+x*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],p=t[10],m=t[11],y=t[12],A=t[13],x=t[14],v=t[15],w=e*a-n*o,I=e*l-s*o,_=e*c-r*o,U=n*l-s*a,T=n*c-r*a,M=s*c-r*l,R=u*A-d*y,O=u*x-p*y,D=u*v-m*y,B=d*x-p*A,q=d*v-m*A,z=p*v-m*x,V=w*z-I*q+_*B+U*D-T*O+M*R;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/V;return t[0]=(a*z-l*q+c*B)*j,t[1]=(s*q-n*z-r*B)*j,t[2]=(A*M-x*T+v*U)*j,t[3]=(p*T-d*M-m*U)*j,t[4]=(l*D-o*z-c*O)*j,t[5]=(e*z-s*D+r*O)*j,t[6]=(x*_-y*M-v*I)*j,t[7]=(u*M-p*_+m*I)*j,t[8]=(o*q-a*D+c*R)*j,t[9]=(n*D-e*q-r*R)*j,t[10]=(y*T-A*_+v*w)*j,t[11]=(d*_-u*T-m*w)*j,t[12]=(a*O-o*B-l*R)*j,t[13]=(e*B-n*O+s*R)*j,t[14]=(A*I-y*U-x*w)*j,t[15]=(u*U-d*I+p*w)*j,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,d=a+a,p=r*c,m=r*u,y=r*d,A=o*u,x=o*d,v=a*d,w=l*c,I=l*u,_=l*d,U=n.x,T=n.y,M=n.z;return s[0]=(1-(A+v))*U,s[1]=(m+_)*U,s[2]=(y-I)*U,s[3]=0,s[4]=(m-_)*T,s[5]=(1-(p+v))*T,s[6]=(x+w)*T,s[7]=0,s[8]=(y+I)*M,s[9]=(x-w)*M,s[10]=(1-(p+A))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ms.set(s[0],s[1],s[2]).length(),a=Ms.set(s[4],s[5],s[6]).length(),l=Ms.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Hn.copy(this);let c=1/o,u=1/a,d=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=u,Hn.elements[5]*=u,Hn.elements[6]*=u,Hn.elements[8]*=d,Hn.elements[9]*=d,Hn.elements[10]*=d,e.setFromRotationMatrix(Hn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Nn,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-s),p=(e+t)/(e-t),m=(n+s)/(n-s),y,A;if(l)y=r/(o-r),A=o*r/(o-r);else if(a===Nn)y=-(o+r)/(o-r),A=-2*o*r/(o-r);else if(a===Ds)y=-o/(o-r),A=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Nn,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-s),p=-(e+t)/(e-t),m=-(n+s)/(n-s),y,A;if(l)y=1/(o-r),A=o/(o-r);else if(a===Nn)y=-2/(o-r),A=-(o+r)/(o-r);else if(a===Ds)y=-1/(o-r),A=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=y,c[14]=A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ms=new k,Hn=new Te,Od=new k(0,0,0),Bd=new k(1,1,1),Ni=new k,Fo=new k,bn=new k,kh=new Te,Vh=new ln,On=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gd=0,Wh=new k,ys=new ln,fi=new Te,Uo=new k,mr=new k,zd=new k,Hd=new ln,Yh=new k(1,0,0),Xh=new k(0,1,0),qh=new k(0,0,1),Kh={type:"added"},kd={type:"removed"},Ss={type:"childadded",child:null},$l={type:"childremoved",child:null},tc=!0,ec=!0,In=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new On,n=new ln,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new he}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=tc,this.matrixWorldAutoUpdate=ec,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(Yh,t)}rotateY(t){return this.rotateOnAxis(Xh,t)}rotateZ(t){return this.rotateOnAxis(qh,t)}translateOnAxis(t,e){return Wh.copy(t).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yh,t)}translateY(t){return this.translateOnAxis(Xh,t)}translateZ(t){return this.translateOnAxis(qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Uo.copy(t):Uo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(mr,Uo,this.up):fi.lookAt(Uo,mr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(fi),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kh),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kd),$l.child=t,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kh),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,zd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,Hd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),p=o(t.skeletons),m=o(t.animations),y=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),y.length>0&&(n.nodes=y)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ec}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ec=t}};In.DEFAULT_UP=new k(0,1,0);var xn=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vd={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let A of t.hand.values()){let x=e.getJointPose(A,n),v=this._getHandJoint(c,A);x!==null&&(v.matrix.fromArray(x.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=x.radius),v.visible=x!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=u.position.distanceTo(d.position),m=.02,y=.005;c.inputState.pinching&&p>m+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Ji={h:0,s:0,l:0};function nc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var fe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Se.workingColorSpace){if(t=Pd(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=nc(o,r,t+1/3),this.g=nc(o,r,t),this.b=nc(o,r,t-1/3)}return Se.colorSpaceToWorking(this,s),this}setStyle(t,e=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:oe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let n=nf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return Se.workingToColorSpace(an.copy(this),t),Math.round(xe(an.r*255,0,255))*65536+Math.round(xe(an.g*255,0,255))*256+Math.round(xe(an.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(an.copy(this),e);let n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=Ke){Se.workingToColorSpace(an.copy(this),t);let e=an.r,n=an.g,s=an.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(Ji),kn.s===0&&(kn.h=Ji.h),Ji.s===0&&(Ji.h=kn.h);let n=Kl(kn.h,Ji.h,e),s=Kl(kn.s,Ji.s,e),r=Kl(kn.l,Ji.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new fe;fe.NAMES=nf;var Cr=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vn=new k,di=new k,ic=new k,pi=new k,Es=new k,As=new k,Qh=new k,sc=new k,rc=new k,oc=new k,ac=new Ue,lc=new Ue,cc=new Ue,Ir=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Vn.subVectors(s,e),di.subVectors(n,e),ic.subVectors(t,e);let o=Vn.dot(Vn),a=Vn.dot(di),l=Vn.dot(ic),c=di.dot(di),u=di.dot(ic),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,m=(c*l-a*u)*p,y=(o*u-a*l)*p;return r.set(1-m-y,y,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(o,pi.y),l.addScaledVector(a,pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ac.setScalar(0),lc.setScalar(0),cc.setScalar(0),ac.fromBufferAttribute(t,e),lc.fromBufferAttribute(t,n),cc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ac,r.x),o.addScaledVector(lc,r.y),o.addScaledVector(cc,r.z),o}static isFrontFacing(t,e,n,s){return Vn.subVectors(n,e),di.subVectors(t,e),Vn.cross(di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Vn.cross(di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Es.subVectors(s,n),As.subVectors(r,n),sc.subVectors(t,n);let l=Es.dot(sc),c=As.dot(sc);if(l<=0&&c<=0)return e.copy(n);rc.subVectors(t,s);let u=Es.dot(rc),d=As.dot(rc);if(u>=0&&d<=u)return e.copy(s);let p=l*d-u*c;if(p<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(Es,o);oc.subVectors(t,r);let m=Es.dot(oc),y=As.dot(oc);if(y>=0&&m<=y)return e.copy(r);let A=m*c-l*y;if(A<=0&&c>=0&&y<=0)return a=c/(c-y),e.copy(n).addScaledVector(As,a);let x=u*y-m*d;if(x<=0&&d-u>=0&&m-y>=0)return Qh.subVectors(r,s),a=(d-u)/(d-u+(m-y)),e.copy(s).addScaledVector(Qh,a);let v=1/(x+A+p);return o=A*v,a=p*v,e.copy(n).addScaledVector(Es,o).addScaledVector(As,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},si=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Do.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(t.matrixWorld),this.union(Do)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(gr),No.subVectors(this.max,gr),ws.subVectors(t.a,gr),_s.subVectors(t.b,gr),bs.subVectors(t.c,gr),!hc(Wd,ws,_s,bs,No)))return!1;Li.subVectors(_s,ws),Oi.subVectors(bs,_s),$i.subVectors(ws,bs);let e=[0,-Li.z,Li.y,0,-Oi.z,Oi.y,0,-$i.z,$i.y,Li.z,0,-Li.x,Oi.z,0,-Oi.x,$i.z,0,-$i.x,-Li.y,Li.x,0,-Oi.y,Oi.x,0,-$i.y,$i.x,0];return hc(e,ws,_s,bs,No)?(Lo.crossVectors(Li,Oi),e=[Lo.x,Lo.y,Lo.z],hc(e,ws,_s,bs,No)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mi=[new k,new k,new k,new k,new k,new k,new k,new k],Wn=new k,Do=new si,ws=new k,_s=new k,bs=new k,Li=new k,Oi=new k,$i=new k,gr=new k,No=new k,Lo=new k,ts=new k,Wd=[1,0,0,0,1,0,0,0,1];function hc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ts.fromArray(i,r);let a=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),u=n.dot(ts);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Ye=new k,Oo=new Pt,Yd=0,Xn=class extends ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ju,this.updateRanges=[],this.gpuType=Qe,this.version=0,this._normalizationScale=t!==void 0?sh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Oo.fromBufferAttribute(this,e),Oo.applyMatrix3(t),this.setXY(e,Oo.x,Oo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Fd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ud(t,this.array)}};var Pr=class extends Xn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fr=class extends Xn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Pe=class extends Xn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xd=new si,xr=new k,uc=new k,Gi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Xd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(uc)),this.expandByPoint(xr.copy(t.center).sub(uc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qd=0,Un=new Te,fc=new In,Ts=new k,Tn=new si,vr=new si,$n=new k,Bo=new k,Go=new k,vn=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rd(t)?Fr:Pr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return fc.lookAt(t),fc.updateMatrix(),this.applyMatrix4(fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bo.addVectors(this.boundingBox.min,Tn.min),Go.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Bo),this.boundingBox.expandByPoint(Go)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(Bo.addVectors(Tn.min,vr.min),Go.addVectors(Tn.max,vr.max),Tn.expandByPoint(Bo),Tn.expandByPoint(Go)):(Tn.expandByPoint(vr.min),Tn.expandByPoint(vr.max))}Tn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)$n.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($n));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)$n.fromBufferAttribute(a,c),l&&(Ts.fromBufferAttribute(t,c),$n.add(Ts)),s=Math.max(s,n.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)a[O]=new k,l[O]=new k;let u=new k,d=new k,p=new k,m=new Pt,y=new Pt,A=new Pt,x=new k,v=new k;function w(O,D,B){c[O]=c[D]=c[B]=1,u.fromBufferAttribute(n,O),d.fromBufferAttribute(n,D),p.fromBufferAttribute(n,B),m.fromBufferAttribute(r,O),y.fromBufferAttribute(r,D),A.fromBufferAttribute(r,B),d.sub(u),p.sub(u),y.sub(m),A.sub(m);let q=1/(y.x*A.y-A.x*y.y);isFinite(q)&&(x.copy(d).multiplyScalar(A.y).addScaledVector(p,-y.y).multiplyScalar(q),v.copy(p).multiplyScalar(y.x).addScaledVector(d,-A.x).multiplyScalar(q),a[O].add(x),a[D].add(x),a[B].add(x),l[O].add(v),l[D].add(v),l[B].add(v))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let O=0,D=I.length;O<D;++O){let B=I[O],q=B.start,z=B.count;for(let V=q,j=Math.min(t.count,q+z);V<j;V+=3)w(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let _=new k,U=new k,T=new k,M=new k;function R(O){T.fromBufferAttribute(s,O),M.copy(T);let D=a[O];_.copy(D),_.sub(T.multiplyScalar(T.dot(D))).normalize(),_.lengthSq()===0&&(Math.abs(M.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(M,_).normalize()),U.crossVectors(M,D);let q=U.dot(l[O])<0?-1:1;o.setXYZW(O,_.x,_.y,_.z,q)}for(let O=0,D=n.count;O<D;++O)c[O]&&R(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,u=new k,d=new k;if(t)for(let p=0,m=t.count;p<m;p+=3){let y=t.getX(p+0),A=t.getX(p+1),x=t.getX(p+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,A),o.fromBufferAttribute(e,x),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,y),l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,x),a.add(u),l.add(u),c.add(u),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(A,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$n.fromBufferAttribute(t,e),$n.normalize(),t.setXYZ(e,$n.x,$n.y,$n.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,d=a.normalized,p=new c.constructor(l.length*u),m=0,y=0;for(let A=0,x=l.length;A<x;A++){a.isInterleavedBufferAttribute?m=l[A]*a.data.stride+a.offset:m=l[A]*u;for(let v=0;v<u;v++)p[y++]=c[m++]}return new Xn(p,u,d)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let p=c[u],m=t(p,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,p=c.length;d<p;d++){let m=c[d];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let p=0,m=d.length;p<m;p++)u.push(d[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var dc=new k,Kd=new k,Qd=new he,Yn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=dc.subVectors(n,e).cross(Kd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(dc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Qd.getNormalMatrix(t),s=this.coplanarPoint(dc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zd=0,yi=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Ks(),this.name="",this.type="Material",this.blending=Ys,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=Oc,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=aa,this.stencilZFail=aa,this.stencilZPass=aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){oe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new fe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var gi=new k,pc=new k,zo=new k,Ho=new k,Sa=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){pc.copy(t).add(e).multiplyScalar(.5),zo.copy(e).sub(t).normalize(),Ho.copy(this.origin).sub(pc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(zo),a=Ho.dot(this.direction),l=-Ho.dot(zo),c=Ho.lengthSq(),u=Math.abs(1-o*o),d,p,m,y;if(u>0)if(d=o*l-a,p=o*a-l,y=r*u,d>=0)if(p>=-y)if(p<=y){let A=1/u;d*=A,p*=A,m=d*(d+o*p+2*a)+p*(o*d+p+2*l)+c}else p=r,d=Math.max(0,-(o*p+a)),m=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(o*p+a)),m=-d*d+p*(p+2*l)+c;else p<=-y?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+p*(p+2*l)+c):p<=y?(d=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+p*(p+2*l)+c);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),m=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(pc).addScaledVector(zo,p),m}intersectSphere(t,e){if(t.radius<0)return null;gi.subVectors(t.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),u>=0?(r=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=t.x-o.x,p=t.y-o.y,m=t.z-o.z,y=e.x-o.x,A=e.y-o.y,x=e.z-o.z,v=n.x-o.x,w=n.y-o.y,I=n.z-o.z,_=Math.abs(l),U=Math.abs(c),T=Math.abs(u),M,R,O,D,B,q,z,V,j,J,X,lt;if(_>=U&&_>=T?(O=l,q=d,j=y,lt=v,l>=0?(M=c,R=u,D=p,B=m,z=A,V=x,J=w,X=I):(M=u,R=c,D=m,B=p,z=x,V=A,J=I,X=w)):U>=T?(O=c,q=p,j=A,lt=w,c>=0?(M=u,R=l,D=m,B=d,z=x,V=y,J=I,X=v):(M=l,R=u,D=d,B=m,z=y,V=x,J=v,X=I)):(O=u,q=m,j=x,lt=I,u>=0?(M=l,R=c,D=d,B=p,z=y,V=A,J=v,X=w):(M=c,R=l,D=p,B=d,z=A,V=y,J=w,X=v)),O===0)return null;let Z=M/O,at=R/O,At=1/O,Tt=D-Z*q,Zt=B-at*q,et=z-Z*j,wt=V-at*j,Lt=J-Z*lt,Yt=X-at*lt,pt=Lt*wt-Yt*et,Xt=Tt*Yt-Zt*Lt,ye=et*Zt-wt*Tt;if(s){if(pt<0||Xt<0||ye<0)return null}else if((pt<0||Xt<0||ye<0)&&(pt>0||Xt>0||ye>0))return null;let jt=pt+Xt+ye;if(jt===0)return null;let ce=At*(pt*q+Xt*j+ye*lt);return(jt>0?ce<0:ce>0)?null:this.at(ce/jt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nn=class extends yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Zh=new Te,es=new Sa,ko=new Gi,jh=new k,Vo=new k,Wo=new k,Yo=new k,Jh=new k,$h=new k,tu=new k,Xo=new Pt,qo=new Pt,Ko=new Pt,mc=new Ue,Qo=new Ue,eu=new k,Zo=new k,Ae=class extends In{constructor(t=new vn,e=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Qo.setScalar(0);for(let c=0,u=o.length;c<u;c++){let d=l[c];d!==0&&(mc.fromBufferAttribute(o[c],e),a?Qo.addScaledVector(mc,d):Qo.addScaledVector(mc.sub(n),d))}n.add(Qo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(ko.containsPoint(es.origin)===!1&&(es.intersectSphere(ko,jh)===null||es.origin.distanceToSquared(jh)>(t.far-t.near)**2))&&(Zh.copy(r).invert(),es.copy(t.ray).applyMatrix4(Zh),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,A=p.length;y<A;y++){let x=p[y],v=o[x.materialIndex],w=Math.max(x.start,m.start),I=Math.min(a.count,Math.min(x.start+x.count,m.start+m.count));for(let _=w,U=I;_<U;_+=3){let T=a.getX(_),M=a.getX(_+1),R=a.getX(_+2);s=jo(this,v,t,n,c,u,d,T,M,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),A=Math.min(a.count,m.start+m.count);for(let x=y,v=A;x<v;x+=3){let w=a.getX(x),I=a.getX(x+1),_=a.getX(x+2);s=jo(this,o,t,n,c,u,d,w,I,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let y=0,A=p.length;y<A;y++){let x=p[y],v=o[x.materialIndex],w=Math.max(x.start,m.start),I=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let _=w,U=I;_<U;_+=3){let T=_,M=_+1,R=_+2;s=jo(this,v,t,n,c,u,d,T,M,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),A=Math.min(l.count,m.start+m.count);for(let x=y,v=A;x<v;x+=3){let w=x,I=x+1,_=x+2;s=jo(this,o,t,n,c,u,d,w,I,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function jd(i,t,e,n,s,r,o,a){let l;if(t.side===dn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Wi,a),l===null)return null;Zo.copy(a),Zo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Zo);return c<e.near||c>e.far?null:{distance:c,point:Zo.clone(),object:i}}function jo(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Vo),i.getVertexAttribute("position",l,Wo),i.getVertexAttribute("position",c,Yo);let u=jd(i,t,e,n,Vo,Wo,Yo,eu);if(u){let d=new k;Ir.getBarycoord(eu,Vo,Wo,Yo,d),s&&(i.getVertexAttribute("uv",a,Xo),i.getVertexAttribute("uv",l,qo),i.getVertexAttribute("uv",c,Ko),u.uv=new Pt().addScaledVector(Xo,d.x).addScaledVector(qo,d.y).addScaledVector(Ko,d.z)),r&&(i.getVertexAttribute("uv1",a,Xo),i.getVertexAttribute("uv1",l,qo),i.getVertexAttribute("uv1",c,Ko),u.uv1=new Pt().addScaledVector(Xo,d.x).addScaledVector(qo,d.y).addScaledVector(Ko,d.z)),o&&(i.getVertexAttribute("normal",a,Jh),i.getVertexAttribute("normal",l,$h),i.getVertexAttribute("normal",c,tu),u.normal=new k().addScaledVector(Jh,d.x).addScaledVector($h,d.y).addScaledVector(tu,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new k,materialIndex:0};Ir.getNormal(Vo,Wo,Yo,p.normal),u.face=p,u.barycoord=d}return u}var ss=class extends fn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Be,u=Be,d,p){super(null,o,a,l,c,u,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ur=class extends Xn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rs=new Te,nu=new Te,Jo=[],iu=new si,Jd=new Te,Mr=new Ae,yr=new Gi,Dr=class extends Ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ur(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Jd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),iu.copy(t.boundingBox).applyMatrix4(Rs),this.boundingBox.union(iu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),yr.copy(t.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(n),t.ray.intersectsSphere(yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),nu.multiplyMatrices(n,Rs),Mr.matrixWorld=nu,Mr.raycast(t,Jo);for(let o=0,a=Jo.length;o<a;o++){let l=Jo[o];l.instanceId=r,l.object=this,e.push(l)}Jo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ss(new Float32Array(s*this.count),s,this.count,bi,Qe));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ns=new Gi,$d=new Pt(.5,.5),$o=new k,zi=class{constructor(t=new Yn,e=new Yn,n=new Yn,s=new Yn,r=new Yn,o=new Yn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],p=r[6],m=r[7],y=r[8],A=r[9],x=r[10],v=r[11],w=r[12],I=r[13],_=r[14],U=r[15];if(s[0].setComponents(c-o,m-u,v-y,U-w).normalize(),s[1].setComponents(c+o,m+u,v+y,U+w).normalize(),s[2].setComponents(c+a,m+d,v+A,U+I).normalize(),s[3].setComponents(c-a,m-d,v-A,U-I).normalize(),n)s[4].setComponents(l,p,x,_).normalize(),s[5].setComponents(c-l,m-p,v-x,U-_).normalize();else if(s[4].setComponents(c-l,m-p,v-x,U-_).normalize(),e===Nn)s[5].setComponents(c+l,m+p,v+x,U+_).normalize();else if(e===Ds)s[5].setComponents(l,p,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=$d.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if($o.x=s.normal.x>0?t.max.x:t.min.x,$o.y=s.normal.y>0?t.max.y:t.min.y,$o.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($o)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},su=new Te,Ea=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];su.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zi),n[s].setFromProjectionMatrix(su,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new zi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Nr=class extends fn{constructor(t=[],e=_i,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Si=class extends fn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ei=class extends fn{constructor(t,e,n=qn,s,r,o,a=Be,l=Be,c,u=ni,d=1){if(u!==ni&&u!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ls(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Lr=class extends Ei{constructor(t,e=qn,n=_i,s,r,o=Be,a=Be,l,c=ni){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Or=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Bn=class i extends vn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],p=0,m=0;y("z","y","x",-1,-1,n,e,t,o,r,0),y("z","y","x",1,-1,n,e,-t,o,r,1),y("x","z","y",1,1,t,n,e,s,o,2),y("x","z","y",1,-1,t,n,-e,s,o,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(u,3)),this.setAttribute("uv",new Pe(d,2));function y(A,x,v,w,I,_,U,T,M,R,O){let D=_/M,B=U/R,q=_/2,z=U/2,V=T/2,j=M+1,J=R+1,X=0,lt=0,Z=new k;for(let at=0;at<J;at++){let At=at*B-z;for(let Tt=0;Tt<j;Tt++){let Zt=Tt*D-q;Z[A]=Zt*w,Z[x]=At*I,Z[v]=V,c.push(Z.x,Z.y,Z.z),Z[A]=0,Z[x]=0,Z[v]=T>0?1:-1,u.push(Z.x,Z.y,Z.z),d.push(Tt/M),d.push(1-at/R),X+=1}}for(let at=0;at<R;at++)for(let At=0;At<M;At++){let Tt=p+At+j*at,Zt=p+At+j*(at+1),et=p+(At+1)+j*(at+1),wt=p+(At+1)+j*at;l.push(Tt,Zt,wt),l.push(Zt,et,wt),lt+=6}a.addGroup(m,lt,O),m+=lt,p+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var rs=class i extends vn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new k,u=new Pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){let m=n+d/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[p]/t+1)/2,u.y=(o[p+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(a,3)),this.setAttribute("uv",new Pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Bs=class i extends vn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],p=[],m=[],y=0,A=[],x=n/2,v=0;w(),o===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(u),this.setAttribute("position",new Pe(d,3)),this.setAttribute("normal",new Pe(p,3)),this.setAttribute("uv",new Pe(m,2));function w(){let _=new k,U=new k,T=0,M=(e-t)/n;for(let R=0;R<=r;R++){let O=[],D=R/r,B=D*(e-t)+t;for(let q=0;q<=s;q++){let z=q/s,V=z*l+a,j=Math.sin(V),J=Math.cos(V);U.x=B*j,U.y=-D*n+x,U.z=B*J,d.push(U.x,U.y,U.z),_.set(j,M,J).normalize(),p.push(_.x,_.y,_.z),m.push(z,1-D),O.push(y++)}A.push(O)}for(let R=0;R<s;R++)for(let O=0;O<r;O++){let D=A[O][R],B=A[O+1][R],q=A[O+1][R+1],z=A[O][R+1];(t>0||O!==0)&&(u.push(D,B,z),T+=3),(e>0||O!==r-1)&&(u.push(B,q,z),T+=3)}c.addGroup(v,T,0),v+=T}function I(_){let U=y,T=new Pt,M=new k,R=0,O=_===!0?t:e,D=_===!0?1:-1;for(let q=1;q<=s;q++)d.push(0,x*D,0),p.push(0,D,0),m.push(.5,.5),y++;let B=y;for(let q=0;q<=s;q++){let V=q/s*l+a,j=Math.cos(V),J=Math.sin(V);M.x=O*J,M.y=x*D,M.z=O*j,d.push(M.x,M.y,M.z),p.push(0,D,0),T.x=j*.5+.5,T.y=J*.5*D+.5,m.push(T.x,T.y),y++}for(let q=0;q<s;q++){let z=U+q,V=B+q;_===!0?u.push(V,V+1,z):u.push(V+1,V,z),R+=3}c.addGroup(v,R,_===!0?1:2),v+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){oe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],p=n[s+1]-u,m=(o-u)/p;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Pt:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],r=[],o=[],a=new k,l=new Te;for(let m=0;m<=t;m++){let y=m/t;s[m]=this.getTangentAt(y,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let y=Math.acos(xe(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,y))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(xe(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let y=1;y<=t;y++)r[y].applyMatrix4(l.makeRotationAxis(s[y],m*y)),o[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Gs=class extends Pn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*u-m*d+this.aX,c=p*d+m*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Aa=class extends Gs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function rh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let p=(o-r)/c-(a-r)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+d)+(l-a)/d;p*=u,m*=u,s(o,a,p,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ru=new k,ou=new k,gc=new rh,xc=new rh,vc=new rh,wa=class extends Pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(ou.subVectors(s[0],s[1]).add(s[0]),c=ou);let d=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ru.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ru),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,y=Math.pow(c.distanceToSquared(d),m),A=Math.pow(d.distanceToSquared(p),m),x=Math.pow(p.distanceToSquared(u),m);A<1e-4&&(A=1),y<1e-4&&(y=A),x<1e-4&&(x=A),gc.initNonuniformCatmullRom(c.x,d.x,p.x,u.x,y,A,x),xc.initNonuniformCatmullRom(c.y,d.y,p.y,u.y,y,A,x),vc.initNonuniformCatmullRom(c.z,d.z,p.z,u.z,y,A,x)}else this.curveType==="catmullrom"&&(gc.initCatmullRom(c.x,d.x,p.x,u.x,this.tension),xc.initCatmullRom(c.y,d.y,p.y,u.y,this.tension),vc.initCatmullRom(c.z,d.z,p.z,u.z,this.tension));return n.set(gc.calc(l),xc.calc(l),vc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function au(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function tp(i,t){let e=1-i;return e*e*t}function ep(i,t){return 2*(1-i)*i*t}function np(i,t){return i*i*t}function Er(i,t,e,n){return tp(i,t)+ep(i,e)+np(i,n)}function ip(i,t){let e=1-i;return e*e*e*t}function sp(i,t){let e=1-i;return 3*e*e*i*t}function rp(i,t){return 3*(1-i)*i*i*t}function op(i,t){return i*i*i*t}function Ar(i,t,e,n,s){return ip(i,t)+sp(i,e)+rp(i,n)+op(i,s)}var Br=class extends Pn{constructor(t=new Pt,e=new Pt,n=new Pt,s=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Pt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ar(t,s.x,r.x,o.x,a.x),Ar(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_a=class extends Pn{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ar(t,s.x,r.x,o.x,a.x),Ar(t,s.y,r.y,o.y,a.y),Ar(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gr=class extends Pn{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends Pn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zr=class extends Pn{constructor(t=new Pt,e=new Pt,n=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Pt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Er(t,s.x,r.x,o.x),Er(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends Pn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Er(t,s.x,r.x,o.x),Er(t,s.y,r.y,o.y),Er(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hr=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(au(a,l.x,c.x,u.x,d.x),au(a,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Pt().fromArray(s))}return this}},wc=Object.freeze({__proto__:null,ArcCurve:Aa,CatmullRomCurve3:wa,CubicBezierCurve:Br,CubicBezierCurve3:_a,EllipseCurve:Gs,LineCurve:Gr,LineCurve3:ba,QuadraticBezierCurve:zr,QuadraticBezierCurve3:Ta,SplineCurve:Hr}),Ra=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new wc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ai=class extends Ra{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Gr(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new zr(this.currentPoint.clone(),new Pt(t,e),new Pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Br(this.currentPoint.clone(),new Pt(t,e),new Pt(n,s),new Pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Hr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Gs(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},os=class extends Ai{constructor(t){super(t),this.uuid=Ks(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ai().fromJSON(s))}return this}};function ap(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=sf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=fp(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let u=a,d=l;for(let p=e;p<s;p+=e){let m=i[p],y=i[p+1];m<a&&(a=m),y<l&&(l=y),m>u&&(u=m),y>d&&(d=y)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return kr(r,o,e,a,l,c,0),o}function sf(i,t,e,n,s){let r;if(s===Ap(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=lu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=lu(o/n|0,i[o],i[o+1],r);return r&&zs(r,r.next)&&(Wr(r),r=r.next),r}function as(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(zs(e,e.next)||Le(e.prev,e,e.next)===0)){if(Wr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function kr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&xp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?cp(i,n,s,r):lp(i)){t.push(l.i,i.i,c.i),Wr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=hp(as(i),t),kr(i,t,e,n,s,r,2)):o===2&&up(i,t,e,n,s,r):kr(as(i),t,e,n,s,r,1);break}}}function lp(i){let t=i.prev,e=i,n=i.next;if(Le(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),d=Math.min(a,l,c),p=Math.max(s,r,o),m=Math.max(a,l,c),y=n.next;for(;y!==t;){if(y.x>=u&&y.x<=p&&y.y>=d&&y.y<=m&&Sr(s,a,r,l,o,c,y.x,y.y)&&Le(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function cp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Le(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,d=r.y,p=o.y,m=Math.min(a,l,c),y=Math.min(u,d,p),A=Math.max(a,l,c),x=Math.max(u,d,p),v=_c(m,y,t,e,n),w=_c(A,x,t,e,n),I=i.prevZ,_=i.nextZ;for(;I&&I.z>=v&&_&&_.z<=w;){if(I.x>=m&&I.x<=A&&I.y>=y&&I.y<=x&&I!==s&&I!==o&&Sr(a,u,l,d,c,p,I.x,I.y)&&Le(I.prev,I,I.next)>=0||(I=I.prevZ,_.x>=m&&_.x<=A&&_.y>=y&&_.y<=x&&_!==s&&_!==o&&Sr(a,u,l,d,c,p,_.x,_.y)&&Le(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;I&&I.z>=v;){if(I.x>=m&&I.x<=A&&I.y>=y&&I.y<=x&&I!==s&&I!==o&&Sr(a,u,l,d,c,p,I.x,I.y)&&Le(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;_&&_.z<=w;){if(_.x>=m&&_.x<=A&&_.y>=y&&_.y<=x&&_!==s&&_!==o&&Sr(a,u,l,d,c,p,_.x,_.y)&&Le(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function hp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!zs(n,s)&&of(n,e,e.next,s)&&Vr(n,s)&&Vr(s,n)&&(t.push(n.i,e.i,s.i),Wr(e),Wr(e.next),e=i=s),e=e.next}while(e!==i);return as(e)}function up(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&yp(o,a)){let l=af(o,a);o=as(o,o.next),l=as(l,l.next),kr(o,t,e,n,s,r,0),kr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function fp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=sf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Mp(c))}s.sort(dp);for(let r=0;r<s.length;r++)e=pp(s[r],e);return e}function dp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function pp(i,t){let e=mp(i,t);if(!e)return t;let n=af(e,i);return as(n,n.next),as(e,e.next)}function mp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(zs(i,e))return e;do{if(zs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&rf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Vr(e,i)&&(d<u||d===u&&(e.x>o.x||e.x===o.x&&gp(o,e)))&&(o=e,u=d)}e=e.next}while(e!==a);return o}function gp(i,t){return Le(i.prev,i,t.prev)<0&&Le(t.next,i,i.next)<0}function xp(i,t,e,n){let s=i;do s.z===0&&(s.z=_c(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vp(s)}function vp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function _c(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Mp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function rf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Sr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&rf(i,t,e,n,s,r,o,a)}function yp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Sp(i,t)&&(Vr(i,t)&&Vr(t,i)&&Ep(i,t)&&(Le(i.prev,i,t.prev)||Le(i,t.prev,t))||zs(i,t)&&Le(i.prev,i,i.next)>0&&Le(t.prev,t,t.next)>0)}function Le(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function zs(i,t){return i.x===t.x&&i.y===t.y}function of(i,t,e,n){let s=ea(Le(i,t,e)),r=ea(Le(i,t,n)),o=ea(Le(e,n,i)),a=ea(Le(e,n,t));return!!(s!==r&&o!==a||s===0&&ta(i,e,t)||r===0&&ta(i,n,t)||o===0&&ta(e,i,n)||a===0&&ta(e,t,n))}function ta(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ea(i){return i>0?1:i<0?-1:0}function Sp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&of(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Vr(i,t){return Le(i.prev,i,i.next)<0?Le(i,t,i.next)>=0&&Le(i,i.prev,t)>=0:Le(i,t,i.prev)<0||Le(i,i.next,t)<0}function Ep(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function af(i,t){let e=bc(i.i,i.x,i.y),n=bc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function lu(i,t,e,n){let s=bc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ap(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Tc=class{static triangulate(t,e,n=2){return ap(t,e,n)}},ei=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];cu(t),hu(n,t);let o=t.length;e.forEach(cu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,hu(n,e[l]);let a=Tc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function cu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function hu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Hs=class i extends vn{constructor(t=new os([new Pt(.5,.5),new Pt(-.5,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Pe(s,3)),this.setAttribute("uv",new Pe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:m-.1,A=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,v=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:wp,I,_=!1,U,T,M,R;if(v){I=v.getSpacedPoints(u),_=!0,p=!1;let ft=v.isCatmullRomCurve3?v.closed:!1;U=v.computeFrenetFrames(u,ft),T=new k,M=new k,R=new k}p||(x=0,m=0,y=0,A=0);let O=a.extractPoints(c),D=O.shape,B=O.holes;!ei.isClockWise(D)&&(D=D.reverse());for(let ft=0,Rt=B.length;ft<Rt;ft++){let W=B[ft];ei.isClockWise(W)&&(B[ft]=W.reverse())}function z(ft){let W=10000000000000001e-36,ut=ft[0];for(let ct=1;ct<=ft.length;ct++){let Ht=ct%ft.length,St=ft[Ht],Kt=St.x-ut.x,qt=St.y-ut.y,ae=Kt*Kt+qt*qt,L=Math.max(Math.abs(St.x),Math.abs(St.y),Math.abs(ut.x),Math.abs(ut.y)),Ee=W*L*L;if(ae<=Ee){ft.splice(Ht,1),ct--;continue}ut=St}}z(D),B.forEach(z);let V=B.length,j=D;for(let ft=0;ft<V;ft++){let Rt=B[ft];D=D.concat(Rt)}function J(ft,Rt,W){return Rt||re("ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(Rt,W)}let X=D.length;function lt(ft,Rt,W){let ut,ct,Ht,St=ft.x-Rt.x,Kt=ft.y-Rt.y,qt=W.x-ft.x,ae=W.y-ft.y,L=St*St+Kt*Kt,Ee=St*ae-Kt*qt;if(Math.abs(Ee)>Number.EPSILON){let ne=Math.sqrt(L),we=Math.sqrt(qt*qt+ae*ae),bt=Rt.x-Kt/ne,Fe=Rt.y+St/ne,Jt=W.x-ae/we,le=W.y+qt/we,P=((Jt-bt)*ae-(le-Fe)*qt)/(St*ae-Kt*qt);ut=bt+St*P-ft.x,ct=Fe+Kt*P-ft.y;let S=ut*ut+ct*ct;if(S<=2)return new Pt(ut,ct);Ht=Math.sqrt(S/2)}else{let ne=!1;St>Number.EPSILON?qt>Number.EPSILON&&(ne=!0):St<-Number.EPSILON?qt<-Number.EPSILON&&(ne=!0):Math.sign(Kt)===Math.sign(ae)&&(ne=!0),ne?(ut=-Kt,ct=St,Ht=Math.sqrt(L)):(ut=St,ct=Kt,Ht=Math.sqrt(L/2))}return new Pt(ut/Ht,ct/Ht)}let Z=[];for(let ft=0,Rt=j.length,W=Rt-1,ut=ft+1;ft<Rt;ft++,W++,ut++)W===Rt&&(W=0),ut===Rt&&(ut=0),Z[ft]=lt(j[ft],j[W],j[ut]);let at=[],At,Tt=Z.concat();for(let ft=0,Rt=V;ft<Rt;ft++){let W=B[ft];At=[];for(let ut=0,ct=W.length,Ht=ct-1,St=ut+1;ut<ct;ut++,Ht++,St++)Ht===ct&&(Ht=0),St===ct&&(St=0),At[ut]=lt(W[ut],W[Ht],W[St]);at.push(At),Tt=Tt.concat(At)}let Zt;if(x===0)Zt=ei.triangulateShape(j,B);else{let ft=[],Rt=[];for(let W=0;W<x;W++){let ut=W/x,ct=m*Math.cos(ut*Math.PI/2),Ht=y*Math.sin(ut*Math.PI/2)+A;for(let St=0,Kt=j.length;St<Kt;St++){let qt=J(j[St],Z[St],Ht);Xt(qt.x,qt.y,-ct),ut===0&&ft.push(qt)}for(let St=0,Kt=V;St<Kt;St++){let qt=B[St];At=at[St];let ae=[];for(let L=0,Ee=qt.length;L<Ee;L++){let ne=J(qt[L],At[L],Ht);Xt(ne.x,ne.y,-ct),ut===0&&ae.push(ne)}ut===0&&Rt.push(ae)}}Zt=ei.triangulateShape(ft,Rt)}let et=Zt.length,wt=y+A;for(let ft=0;ft<X;ft++){let Rt=p?J(D[ft],Tt[ft],wt):D[ft];_?(M.copy(U.normals[0]).multiplyScalar(Rt.x),T.copy(U.binormals[0]).multiplyScalar(Rt.y),R.copy(I[0]).add(M).add(T),Xt(R.x,R.y,R.z)):Xt(Rt.x,Rt.y,0)}for(let ft=1;ft<=u;ft++)for(let Rt=0;Rt<X;Rt++){let W=p?J(D[Rt],Tt[Rt],wt):D[Rt];_?(M.copy(U.normals[ft]).multiplyScalar(W.x),T.copy(U.binormals[ft]).multiplyScalar(W.y),R.copy(I[ft]).add(M).add(T),Xt(R.x,R.y,R.z)):Xt(W.x,W.y,d/u*ft)}for(let ft=x-1;ft>=0;ft--){let Rt=ft/x,W=m*Math.cos(Rt*Math.PI/2),ut=y*Math.sin(Rt*Math.PI/2)+A;for(let ct=0,Ht=j.length;ct<Ht;ct++){let St=J(j[ct],Z[ct],ut);Xt(St.x,St.y,d+W)}for(let ct=0,Ht=B.length;ct<Ht;ct++){let St=B[ct];At=at[ct];for(let Kt=0,qt=St.length;Kt<qt;Kt++){let ae=J(St[Kt],At[Kt],ut);_?Xt(ae.x,ae.y+I[u-1].y,I[u-1].x+W):Xt(ae.x,ae.y,d+W)}}}Lt(),Yt();function Lt(){let ft=s.length/3;if(p){let Rt=0,W=X*Rt;for(let ut=0;ut<et;ut++){let ct=Zt[ut];ye(ct[2]+W,ct[1]+W,ct[0]+W)}Rt=u+x*2,W=X*Rt;for(let ut=0;ut<et;ut++){let ct=Zt[ut];ye(ct[0]+W,ct[1]+W,ct[2]+W)}}else{for(let Rt=0;Rt<et;Rt++){let W=Zt[Rt];ye(W[2],W[1],W[0])}for(let Rt=0;Rt<et;Rt++){let W=Zt[Rt];ye(W[0]+X*u,W[1]+X*u,W[2]+X*u)}}n.addGroup(ft,s.length/3-ft,0)}function Yt(){let ft=s.length/3,Rt=0;pt(j,Rt),Rt+=j.length;for(let W=0,ut=B.length;W<ut;W++){let ct=B[W];pt(ct,Rt),Rt+=ct.length}n.addGroup(ft,s.length/3-ft,1)}function pt(ft,Rt){let W=ft.length;for(;--W>=0;){let ut=W,ct=W-1;ct<0&&(ct=ft.length-1);for(let Ht=0,St=u+x*2;Ht<St;Ht++){let Kt=X*Ht,qt=X*(Ht+1),ae=Rt+ut+Kt,L=Rt+ct+Kt,Ee=Rt+ct+qt,ne=Rt+ut+qt;jt(ae,L,Ee,ne)}}}function Xt(ft,Rt,W){l.push(ft),l.push(Rt),l.push(W)}function ye(ft,Rt,W){ce(ft),ce(Rt),ce(W);let ut=s.length/3,ct=w.generateTopUV(n,s,ut-3,ut-2,ut-1);ue(ct[0]),ue(ct[1]),ue(ct[2])}function jt(ft,Rt,W,ut){ce(ft),ce(Rt),ce(ut),ce(Rt),ce(W),ce(ut);let ct=s.length/3,Ht=w.generateSideWallUV(n,s,ct-6,ct-3,ct-2,ct-1);ue(Ht[0]),ue(Ht[1]),ue(Ht[3]),ue(Ht[1]),ue(Ht[2]),ue(Ht[3])}function ce(ft){s.push(l[ft*3+0]),s.push(l[ft*3+1]),s.push(l[ft*3+2])}function ue(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return _p(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new wc[s.type]().fromJSON(s)),new i(n,t.options)}},wp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new Pt(r,o),new Pt(a,l),new Pt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],p=t[s*3],m=t[s*3+1],y=t[s*3+2],A=t[r*3],x=t[r*3+1],v=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Pt(o,1-l),new Pt(c,1-d),new Pt(p,1-y),new Pt(A,1-v)]:[new Pt(a,1-l),new Pt(u,1-d),new Pt(m,1-y),new Pt(x,1-v)]}};function _p(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Xe=class i extends vn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=t/a,p=e/l,m=[],y=[],A=[],x=[];for(let v=0;v<u;v++){let w=v*p-o;for(let I=0;I<c;I++){let _=I*d-r;y.push(_,-w,0),A.push(0,0,1),x.push(I/a),x.push(1-v/l)}}for(let v=0;v<l;v++)for(let w=0;w<a;w++){let I=w+c*v,_=w+c*(v+1),U=w+1+c*(v+1),T=w+1+c*v;m.push(I,_,T),m.push(_,U,T)}this.setIndex(m),this.setAttribute("position",new Pe(y,3)),this.setAttribute("normal",new Pe(A,3)),this.setAttribute("uv",new Pe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Yr=class i extends vn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],d=t,p=(e-t)/s,m=new k,y=new Pt;for(let A=0;A<=s;A++){for(let x=0;x<=n;x++){let v=r+x/n*o;m.x=d*Math.cos(v),m.y=d*Math.sin(v),l.push(m.x,m.y,m.z),c.push(0,0,1),y.x=(m.x/e+1)/2,y.y=(m.y/e+1)/2,u.push(y.x,y.y)}d+=p}for(let A=0;A<s;A++){let x=A*(n+1);for(let v=0;v<n;v++){let w=v+x,I=w,_=w+n+1,U=w+n+2,T=w+1;a.push(I,_,T),a.push(_,U,T)}}this.setIndex(a),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},wi=class i extends vn{constructor(t=new os([new Pt(0,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(r,3)),this.setAttribute("uv",new Pe(o,2));function c(u){let d=s.length/3,p=u.extractPoints(e),m=p.shape,y=p.holes;ei.isClockWise(m)===!1&&(m=m.reverse());for(let x=0,v=y.length;x<v;x++){let w=y[x];ei.isClockWise(w)===!0&&(y[x]=w.reverse())}let A=ei.triangulateShape(m,y);for(let x=0,v=y.length;x<v;x++){let w=y[x];m=m.concat(w)}for(let x=0,v=m.length;x<v;x++){let w=m[x];s.push(w.x,w.y,0),r.push(0,0,1),o.push(w.x,w.y)}for(let x=0,v=A.length;x<v;x++){let w=A[x],I=w[0]+d,_=w[1]+d,U=w[2]+d;n.push(I,_,U),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return bp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function bp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Xr=class i extends vn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new k,p=new k,m=[],y=[],A=[],x=[];for(let v=0;v<=n;v++){let w=[],I=v/n,_=o+I*a,U=t*Math.cos(_),T=Math.sqrt(t*t-U*U),M=0;v===0&&o===0?M=.5/e:v===n&&l===Math.PI&&(M=-.5/e);for(let R=0;R<=e;R++){let O=R/e,D=s+O*r;d.x=-T*Math.cos(D),d.y=U,d.z=T*Math.sin(D),y.push(d.x,d.y,d.z),p.copy(d).normalize(),A.push(p.x,p.y,p.z),x.push(O+M,1-I),w.push(c++)}u.push(w)}for(let v=0;v<n;v++)for(let w=0;w<e;w++){let I=u[v][w+1],_=u[v][w],U=u[v+1][w],T=u[v+1][w+1];(v!==0||o>0)&&m.push(I,_,T),(v!==n-1||l<Math.PI)&&m.push(_,U,T)}this.setIndex(m),this.setAttribute("position",new Pe(y,3)),this.setAttribute("normal",new Pe(A,3)),this.setAttribute("uv",new Pe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qr=class extends yi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new fe(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function ps(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(uu(s))s.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(uu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function cn(i){let t={};for(let e=0;e<i.length;e++){let n=ps(i[e]);for(let s in n)t[s]=n[s]}return t}function uu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Tp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function oh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var lf={clone:ps,merge:cn},Rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ri=class extends yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rp,this.fragmentShader=Cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=Tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new he().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ca=class extends ri{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},He=class extends yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rl,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ls=class extends He{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return xe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ln('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ln('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ia=class extends yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pa=class extends yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Cs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function na(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fa=class extends Hi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sc,endingEnd:Sc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ec:r=t,a=2*e-n;break;case Ac:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ec:o=t,l=2*n-e;break;case Ac:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,m=this._weightNext,y=(n-e)/(s-e),A=y*y,x=A*y,v=-p*x+2*p*A-p*y,w=(1+p)*x+(-1.5-2*p)*A+(-.5+p)*y+1,I=(-1-m)*x+(1.5+m)*A+.5*y,_=m*x-m*A;for(let U=0;U!==a;++U)r[U]=v*o[u+U]+w*o[c+U]+I*o[l+U]+_*o[d+U];return r}},Ua=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),d=1-u;for(let p=0;p!==a;++p)r[p]=o[c+p]*d+o[l+p]*u;return r}},Da=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Na=class extends Hi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let y=(n-e)/(s-e),A=1-y;for(let x=0;x!==a;++x)r[x]=o[c+x]*A+o[l+x]*y;return r}let p=a*2,m=t-1;for(let y=0;y!==a;++y){let A=o[c+y],x=o[l+y],v=m*p+y*2,w=d[v],I=d[v+1],_=t*p+y*2,U=u[_],T=u[_+1],M=Pp(n,e,w,U,s);r[y]=cf(M,A,I,T,x)}return r}};function cf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ip(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Pp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=cf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Ip(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cs(e,this.TimeBufferType),this.values=Cs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Cs(t.times,Array),values:Cs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),na(t.settings)&&(n.settings={inTangents:Cs(t.settings.inTangents,Array),outTangents:Cs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Na(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wr:e=this.InterpolantFactoryMethodDiscrete;break;case ga:e=this.InterpolantFactoryMethodLinear;break;case oa:e=this.InterpolantFactoryMethodSmooth;break;case yc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return oe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return ga;case this.InterpolantFactoryMethodSmooth:return oa;case this.InterpolantFactoryMethodBezier:return yc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;na(this.settings)&&(fu(this.settings.inTangents,t),fu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;na(this.settings)&&(du(this.settings.inTangents,t),du(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){re("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Id(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,p=d-n,m=d+n;for(let y=0;y!==n;++y){let A=e[d+y];if(A!==e[p+y]||A!==e[m+y]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,p=o*n;for(let m=0;m!==n;++m)e[p+m]=e[d+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,na(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function fu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function du(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=ga;var ki=class extends Fn{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=wr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};La.prototype.ValueTypeName="color";var Oa=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Oa.prototype.ValueTypeName="number";var Ba=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},Kr=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ba(this.times,this.values,this.getValueSize(),t)}};Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Fn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=wr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Ga.prototype.ValueTypeName="vector";var Rc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(pu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!pu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function pu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var za=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=c.length;d<p;d+=2){let m=c[d],y=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hf=new za,ks=class{constructor(t){this.manager=t!==void 0?t:hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ks.DEFAULT_MATERIAL_NAME="__DEFAULT";var xi={},Cc=class extends Error{constructor(t,e){super(t),this.response=e}},Ha=class extends ks{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Rc.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(xi[t]!==void 0){xi[t].push({onLoad:e,onProgress:n,onError:s});return}xi[t]=[],xi[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&oe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=xi[t],d=c.body.getReader(),p=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),m=p?parseInt(p):0,y=m!==0,A=0,x=new ReadableStream({start(v){w();function w(){d.read().then(({done:I,value:_})=>{if(I)v.close();else{A+=_.byteLength;let U=new ProgressEvent("progress",{lengthComputable:y,loaded:A,total:m});for(let T=0,M=u.length;T<M;T++){let R=u[T];R.onProgress&&R.onProgress(U)}v.enqueue(_),w()}},I=>{v.error(I)})}}});return new Response(x)}else throw new Cc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),p=d&&d[1]?d[1].toLowerCase():void 0,m=new TextDecoder(p);return c.arrayBuffer().then(y=>m.decode(y))}}}).then(c=>{Rc.add(`file:${t}`,c);let u=xi[t];delete xi[t];for(let d=0,p=u.length;d<p;d++){let m=u[d];m.onLoad&&m.onLoad(c)}}).catch(c=>{let u=xi[t];if(u===void 0)throw this.manager.itemError(t),c;delete xi[t];for(let d=0,p=u.length;d<p;d++){let m=u[d];m.onError&&m.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Qr=class extends ks{constructor(t){super(t)}load(t,e,n,s){let r=this,o=new ss,a=new Ha(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,function(l){let c;try{c=r.parse(l)}catch(u){s!==void 0?s(u):re(u);return}r._applyTexData(o,c),e&&e(o,c)},n,s),o}createDataTexture(t){let e=new ss;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:Dn,t.wrapT=e.wrapT!==void 0?e.wrapT:Dn,t.magFilter=e.magFilter!==void 0?e.magFilter:Oe,t.minFilter=e.minFilter!==void 0?e.minFilter:Oe,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=Xi),e.mipmapCount===1&&(t.minFilter=Oe),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}};var ka=class extends In{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Mc=new Te,mu=new k,gu=new k,Va=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zi,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(mu),gu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Mc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ds||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Mc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ia=new k,sa=new ln,ti=new k,Zr=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ia,sa,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ia,sa,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Bi=new k,xu=new Pt,vu=new Pt,un=class extends Zr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ql*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xa*2*Math.atan(Math.tan(ql*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,xu,vu),e.subVectors(vu,xu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ql*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var jr=class extends Zr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ic=class extends Va{constructor(){super(new jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends ka{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new Ic}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Is=-90,Ps=1,Vs=class extends In{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Is,Ps,t,e);s.layers=this.layers,this.add(s);let r=new un(Is,Ps,t,e);r.layers=this.layers,this.add(r);let o=new un(Is,Ps,t,e);o.layers=this.layers,this.add(o);let a=new un(Is,Ps,t,e);a.layers=this.layers,this.add(a);let l=new un(Is,Ps,t,e);l.layers=this.layers,this.add(l);let c=new un(Is,Ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=A,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,p,m),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Wa=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ah="\\[\\]\\.:\\/",Fp=new RegExp("["+ah+"]","g"),lh="[^"+ah+"]",Up="[^"+ah.replace("\\.","")+"]",Dp=/((?:WC+[\/:])*)/.source.replace("WC",lh),Np=/(WCOD+)?/.source.replace("WCOD",Up),Lp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),Op=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),Bp=new RegExp("^"+Dp+Np+Lp+Op+"$"),Gp=["material","materials","bones","map"],ra=["__proto__","constructor","prototype"],Pc=class{constructor(t,e,n){let s=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fp,"")}static parseTrackName(t){let e=Bp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(ra.includes(n)||ra.includes(e.objectIndex)||ra.includes(s)||ra.includes(r)){re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Pc;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vM=new Float32Array(1);var Fc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var vi=zp();function zp(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Hp(i){Math.abs(i)>65504&&oe("DataUtils.toHalfFloat(): Value out of range."),i=xe(i,-65504,65504),vi.floatView[0]=i;let t=vi.uint32View[0],e=t>>23&511;return vi.baseTable[e]+((t&8388607)>>vi.shiftTable[e])}function kp(i){let t=i>>10;return vi.uint32View[0]=vi.mantissaTable[vi.offsetTable[t]+(i&1023)]+vi.exponentTable[t],vi.floatView[0]}var Dt=class{static toHalfFloat(t){return Hp(t)}static fromHalfFloat(t){return kp(t)}};function ch(i,t,e,n){let s=Vp(n);switch(e){case jc:return i*t;case bi:return i*t/s.components*s.byteLength;case Qa:return i*t/s.components*s.byteLength;case yn:return i*t*2/s.components*s.byteLength;case Za:return i*t*2/s.components*s.byteLength;case Jc:return i*t*3/s.components*s.byteLength;case Ze:return i*t*4/s.components*s.byteLength;case ja:return i*t*4/s.components*s.byteLength;case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case io:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $a:case el:return Math.max(i,16)*Math.max(t,8)/4;case Ja:case tl:return Math.max(i,8)*Math.max(t,8)/2;case nl:case il:case rl:case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sl:case ro:case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case El:case Al:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _l:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oo:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vp(i){switch(i){case Mn:case qc:return{byteLength:1,components:1};case qs:case Kc:case rn:return{byteLength:2,components:1};case qa:case Ka:return{byteLength:2,components:4};case qn:case Xa:case Qe:return{byteLength:4,components:1};case Qc:case Zc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ff(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yp(i){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,p=u.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,u,d),l.onUploadCallback();let y;if(u instanceof Float32Array)y=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)y=i.HALF_FLOAT;else if(u instanceof Uint16Array)y=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)y=i.SHORT;else if(u instanceof Uint32Array)y=i.UNSIGNED_INT;else if(u instanceof Int32Array)y=i.INT;else if(u instanceof Int8Array)y=i.BYTE;else if(u instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:y,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,u){let d=c.array,p=c.updateRanges;if(i.bindBuffer(u,l),p.length===0)i.bufferSubData(u,0,d);else{p.sort(s);let m=0;for(let y=1;y<p.length;y++){let A=p[m],x=p[y];x.start<=A.start+A.count+1?A.count=Math.max(A.count,x.start+x.count-A.start):(++m,p[m]=x)}p.length=m+1;for(let y=0,A=p.length;y<A;y++){let x=p[y];i.bufferSubData(u,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qp=`#ifdef USE_ALPHAHASH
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
#endif`,Kp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jp=`#ifdef USE_AOMAP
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
#endif`,$p=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tm=`#ifdef USE_BATCHING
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
#endif`,em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rm=`#ifdef USE_IRIDESCENCE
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
#endif`,om=`#ifdef USE_BUMPMAP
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mm=`#define PI 3.141592653589793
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
} // validated`,gm=`vec3 transformedNormal = objectNormal;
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
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Em=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Am=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fm=`#ifdef USE_GRADIENTMAP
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
}`,Um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Om=`#ifdef USE_ANISOTROPY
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
#endif`,Bm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,km=`PhysicalMaterial material;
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
#endif`,Vm=`uniform sampler2D dfgLUT;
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
}`,Wm=`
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
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$m=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eg=`#if defined( USE_POINTS_UV )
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
#endif`,ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rg=`#if defined( USE_MORPHCOLORS )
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
#endif`,og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`#ifdef USE_MORPHTARGETS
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
#endif`,lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pg=`#ifdef USE_NORMALMAP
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
#endif`,mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ag=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ig=`float getShadowMask() {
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
}`,Pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,Ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xg=`uniform sampler2D t2D;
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`uniform float backgroundBlurriness;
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`#include <common>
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
}`,Jg=`#if DEPTH_PACKING == 3200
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
}`,$g=`#define DISTANCE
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
}`,t0=`#define DISTANCE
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
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`uniform float scale;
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#include <common>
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
}`,o0=`uniform vec3 diffuse;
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
}`,a0=`#define LAMBERT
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
}`,l0=`#define LAMBERT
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
}`,c0=`#define MATCAP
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
}`,h0=`#define MATCAP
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
}`,u0=`#define NORMAL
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
}`,f0=`#define NORMAL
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
}`,d0=`#define PHONG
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
}`,p0=`#define PHONG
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
}`,m0=`#define STANDARD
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
}`,g0=`#define STANDARD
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
}`,x0=`#define TOON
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
}`,v0=`#define TOON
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
}`,M0=`uniform float size;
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
}`,y0=`uniform vec3 diffuse;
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
}`,S0=`#include <common>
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
}`,E0=`uniform vec3 color;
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
}`,A0=`uniform float rotation;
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
}`,w0=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:Xp,alphahash_pars_fragment:qp,alphamap_fragment:Kp,alphamap_pars_fragment:Qp,alphatest_fragment:Zp,alphatest_pars_fragment:jp,aomap_fragment:Jp,aomap_pars_fragment:$p,batching_pars_vertex:tm,batching_vertex:em,begin_vertex:nm,beginnormal_vertex:im,bsdfs:sm,iridescence_fragment:rm,bumpmap_pars_fragment:om,clipping_planes_fragment:am,clipping_planes_pars_fragment:lm,clipping_planes_pars_vertex:cm,clipping_planes_vertex:hm,color_fragment:um,color_pars_fragment:fm,color_pars_vertex:dm,color_vertex:pm,common:mm,defaultnormal_vertex:gm,displacementmap_pars_vertex:xm,displacementmap_vertex:vm,emissivemap_fragment:Mm,emissivemap_pars_fragment:ym,colorspace_fragment:Sm,colorspace_pars_fragment:Em,envmap_fragment:Am,envmap_common_pars_fragment:wm,envmap_pars_fragment:_m,envmap_pars_vertex:bm,envmap_physical_pars_fragment:Om,envmap_vertex:Tm,fog_vertex:Rm,fog_pars_vertex:Cm,fog_fragment:Im,fog_pars_fragment:Pm,gradientmap_pars_fragment:Fm,lightmap_pars_fragment:Um,lights_lambert_fragment:Dm,lights_lambert_pars_fragment:Nm,lights_pars_begin:Lm,lights_toon_fragment:Bm,lights_toon_pars_fragment:Gm,lights_phong_fragment:zm,lights_phong_pars_fragment:Hm,lights_physical_fragment:km,lights_physical_pars_fragment:Vm,lights_fragment_begin:Wm,lights_fragment_maps:Ym,lights_fragment_end:Xm,lightprobes_pars_fragment:qm,logdepthbuf_fragment:Km,logdepthbuf_pars_fragment:Qm,logdepthbuf_pars_vertex:Zm,logdepthbuf_vertex:jm,map_fragment:Jm,map_pars_fragment:$m,map_particle_fragment:tg,map_particle_pars_fragment:eg,metalnessmap_fragment:ng,metalnessmap_pars_fragment:ig,morphinstance_vertex:sg,morphcolor_vertex:rg,morphnormal_vertex:og,morphtarget_pars_vertex:ag,morphtarget_vertex:lg,normal_fragment_begin:cg,normal_fragment_maps:hg,normal_pars_fragment:ug,normal_pars_vertex:fg,normal_vertex:dg,normalmap_pars_fragment:pg,clearcoat_normal_fragment_begin:mg,clearcoat_normal_fragment_maps:gg,clearcoat_pars_fragment:xg,iridescence_pars_fragment:vg,opaque_fragment:Mg,packing:yg,premultiplied_alpha_fragment:Sg,project_vertex:Eg,dithering_fragment:Ag,dithering_pars_fragment:wg,roughnessmap_fragment:_g,roughnessmap_pars_fragment:bg,shadowmap_pars_fragment:Tg,shadowmap_pars_vertex:Rg,shadowmap_vertex:Cg,shadowmask_pars_fragment:Ig,skinbase_vertex:Pg,skinning_pars_vertex:Fg,skinning_vertex:Ug,skinnormal_vertex:Dg,specularmap_fragment:Ng,specularmap_pars_fragment:Lg,tonemapping_fragment:Og,tonemapping_pars_fragment:Bg,transmission_fragment:Gg,transmission_pars_fragment:zg,uv_pars_fragment:Hg,uv_pars_vertex:kg,uv_vertex:Vg,worldpos_vertex:Wg,background_vert:Yg,background_frag:Xg,backgroundCube_vert:qg,backgroundCube_frag:Kg,cube_vert:Qg,cube_frag:Zg,depth_vert:jg,depth_frag:Jg,distance_vert:$g,distance_frag:t0,equirect_vert:e0,equirect_frag:n0,linedashed_vert:i0,linedashed_frag:s0,meshbasic_vert:r0,meshbasic_frag:o0,meshlambert_vert:a0,meshlambert_frag:l0,meshmatcap_vert:c0,meshmatcap_frag:h0,meshnormal_vert:u0,meshnormal_frag:f0,meshphong_vert:d0,meshphong_frag:p0,meshphysical_vert:m0,meshphysical_frag:g0,meshtoon_vert:x0,meshtoon_frag:v0,points_vert:M0,points_frag:y0,shadow_vert:S0,shadow_frag:E0,sprite_vert:A0,sprite_frag:w0},co=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Nr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bn(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:hs});r.uniforms.tEquirect.value=e;let o=new Ae(s,r),a=e.minFilter;return e.minFilter===Xi&&(e.minFilter=Oe),new Vs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Fl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Vs(1,10,null),this._boxMesh=new Ae(new Bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===_i||t.mapping===Yi?(this._cubemapMaterial===null&&(this._cubemapMaterial=ff(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ff(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ul(i,t,e){return new co(i,{minFilter:Xi,generateMipmaps:t,type:rn,colorSpace:Rn,depthBuffer:e})}function js(i,t,e){return new ri({name:i,uniforms:t,vertexShader:ve.cube_vert,fragmentShader:e,side:dn,blending:hs,depthTest:!1,depthWrite:!1})}function uf(i){return js(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ff(i){return js(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _0=256,df=256,b0=512,fh=class{constructor(t){this._cubeMapGenerator=new Fl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Cl(6/r),16),_0),a=Math.min(2*o,df),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ul(o,!1,!1),n.texture.minFilter=Oe);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=T0());let p=this._blurMaterial.uniforms;return p.envMap.value=d.texture,p.falloff.value=-.5/(u*u),p.level.value=Math.log2(d.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===_i||t.mapping===Yi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Cl(s),df),b0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ul(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function T0(){return js("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var kt={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},hi={basic:{uniforms:cn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:cn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new fe(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:cn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:cn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:cn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new fe(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:cn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:cn([kt.points,kt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:cn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:cn([kt.common,kt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:cn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:cn([kt.sprite,kt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:cn([kt.common,kt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:cn([kt.lights,kt.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};hi.physical={uniforms:cn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new he},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};var Il={r:0,b:0,g:0},R0=new Te,Uf=new he;Uf.set(-1,0,0,0,1,0,0,0,1);function C0(i,t,e,n,s,r){let o=new fe(0),a=s===!0?0:1,l,c,u=null,d=0,p=null,m=new WeakMap,y=null;function A(U){let T=U.isScene===!0?U.background:null;if(T&&T.isTexture){let M=T.mapping;(M===_i||M===Yi||M===fs||M===to)&&U.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=x(U):T=t.get(T)}return T}function x(U){let T=U.background,M=m.get(U);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},m.set(U,M));let R=U.backgroundBlurriness;if(M.texture!==T||M.version!==T.pmremVersion||M.blurriness!==R){let O=T.image;if(!(O&&(T.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;y===null&&(y=new fh(i)),M.renderTarget=y.fromTexture(T,R,M.renderTarget),M.texture!==T&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),T.addEventListener("dispose",M.onTextureDispose),M.texture=T),M.version=T.pmremVersion,M.blurriness=R}return M.renderTarget.texture}function v(U){let T=!1,M=A(U);M===null?I(o,a):M&&M.isColor&&(I(M,1),T=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(U,T){let M=A(T);M&&M.isCubeTexture?(c===void 0&&(c=new Ae(new Bn(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:ps(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,O,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(R0.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Uf),c.material.toneMapped=Se.getTransfer(M.colorSpace)!==Ie,(u!==M||d!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,p=i.toneMapping),c.layers.enableAll(),U.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ae(new Xe(2,2),new ri({name:"BackgroundMaterial",uniforms:ps(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Se.getTransfer(M.colorSpace)!==Ie,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,p=i.toneMapping),l.layers.enableAll(),U.unshift(l,l.geometry,l.material,0,0,null))}function I(U,T){U.getRGB(Il,oh(i)),e.buffers.color.setClear(Il.r,Il.g,Il.b,T,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return o},setClearColor:function(U,T=1){o.set(U),a=T,I(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(U){a=U,I(o,a)},render:v,addToRenderList:w,dispose:_}}function I0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(B,q,z,V,j){let J=!1,X=d(B,V,z,q);r!==X&&(r=X,c(r.object)),J=m(B,V,z,j),J&&y(B,V,z,j),j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,_(B,q,z,V),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function u(B){return i.deleteVertexArray(B)}function d(B,q,z,V){let j=V.wireframe===!0,J=n[q.id];J===void 0&&(J={},n[q.id]=J);let X=B.isInstancedMesh===!0?B.id:0,lt=J[X];lt===void 0&&(lt={},J[X]=lt);let Z=lt[z.id];Z===void 0&&(Z={},lt[z.id]=Z);let at=Z[j];return at===void 0&&(at=p(l()),Z[j]=at),at}function p(B){let q=[],z=[],V=[];for(let j=0;j<e;j++)q[j]=0,z[j]=0,V[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:z,attributeDivisors:V,object:B,attributes:{},index:null}}function m(B,q,z,V){let j=r.attributes,J=q.attributes,X=0,lt=z.getAttributes();for(let Z in lt)if(lt[Z].location>=0){let At=j[Z],Tt=J[Z];if(Tt===void 0&&(Z==="instanceMatrix"&&B.instanceMatrix&&(Tt=B.instanceMatrix),Z==="instanceColor"&&B.instanceColor&&(Tt=B.instanceColor)),At===void 0||At.attribute!==Tt||Tt&&At.data!==Tt.data)return!0;X++}return r.attributesNum!==X||r.index!==V}function y(B,q,z,V){let j={},J=q.attributes,X=0,lt=z.getAttributes();for(let Z in lt)if(lt[Z].location>=0){let At=J[Z];At===void 0&&(Z==="instanceMatrix"&&B.instanceMatrix&&(At=B.instanceMatrix),Z==="instanceColor"&&B.instanceColor&&(At=B.instanceColor));let Tt={};Tt.attribute=At,At&&At.data&&(Tt.data=At.data),j[Z]=Tt,X++}r.attributes=j,r.attributesNum=X,r.index=V}function A(){let B=r.newAttributes;for(let q=0,z=B.length;q<z;q++)B[q]=0}function x(B){v(B,0)}function v(B,q){let z=r.newAttributes,V=r.enabledAttributes,j=r.attributeDivisors;z[B]=1,V[B]===0&&(i.enableVertexAttribArray(B),V[B]=1),j[B]!==q&&(i.vertexAttribDivisor(B,q),j[B]=q)}function w(){let B=r.newAttributes,q=r.enabledAttributes;for(let z=0,V=q.length;z<V;z++)q[z]!==B[z]&&(i.disableVertexAttribArray(z),q[z]=0)}function I(B,q,z,V,j,J,X){X===!0?i.vertexAttribIPointer(B,q,z,j,J):i.vertexAttribPointer(B,q,z,V,j,J)}function _(B,q,z,V){A();let j=V.attributes,J=z.getAttributes(),X=q.defaultAttributeValues;for(let lt in J){let Z=J[lt];if(Z.location>=0){let at=j[lt];if(at===void 0&&(lt==="instanceMatrix"&&B.instanceMatrix&&(at=B.instanceMatrix),lt==="instanceColor"&&B.instanceColor&&(at=B.instanceColor)),at!==void 0){let At=at.normalized,Tt=at.itemSize,Zt=t.get(at);if(Zt===void 0)continue;let et=Zt.buffer,wt=Zt.type,Lt=Zt.bytesPerElement,Yt=wt===i.INT||wt===i.UNSIGNED_INT||at.gpuType===Xa;if(at.isInterleavedBufferAttribute){let pt=at.data,Xt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,ye=at.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let jt=0;jt<Z.locationSize;jt++)v(Z.location+jt,pt.meshPerAttribute);B.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let jt=0;jt<Z.locationSize;jt++)x(Z.location+jt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let jt=0;jt<Z.locationSize;jt++)I(Z.location+jt,Tt/Z.locationSize,wt,At,Xt*Lt,(ye+Tt/Z.locationSize*jt)*Lt,Yt)}else{if(at.isInstancedBufferAttribute){for(let pt=0;pt<Z.locationSize;pt++)v(Z.location+pt,at.meshPerAttribute);B.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let pt=0;pt<Z.locationSize;pt++)x(Z.location+pt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let pt=0;pt<Z.locationSize;pt++)I(Z.location+pt,Tt/Z.locationSize,wt,At,Tt*Lt,Tt/Z.locationSize*pt*Lt,Yt)}}else if(X!==void 0){let At=X[lt];if(At!==void 0)switch(At.length){case 2:i.vertexAttrib2fv(Z.location,At);break;case 3:i.vertexAttrib3fv(Z.location,At);break;case 4:i.vertexAttrib4fv(Z.location,At);break;default:i.vertexAttrib1fv(Z.location,At)}}}}w()}function U(){O();for(let B in n){let q=n[B];for(let z in q){let V=q[z];for(let j in V){let J=V[j];for(let X in J)u(J[X].object),delete J[X];delete V[j]}}delete n[B]}}function T(B){if(n[B.id]===void 0)return;let q=n[B.id];for(let z in q){let V=q[z];for(let j in V){let J=V[j];for(let X in J)u(J[X].object),delete J[X];delete V[j]}}delete n[B.id]}function M(B){for(let q in n){let z=n[q];for(let V in z){let j=z[V];if(j[B.id]===void 0)continue;let J=j[B.id];for(let X in J)u(J[X].object),delete J[X];delete j[B.id]}}}function R(B){for(let q in n){let z=n[q],V=B.isInstancedMesh===!0?B.id:0,j=z[V];if(j!==void 0){for(let J in j){let X=j[J];for(let lt in X)u(X[lt].object),delete X[lt];delete j[J]}delete z[V],Object.keys(z).length===0&&delete n[q]}}}function O(){D(),o=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:D,dispose:U,releaseStatesOfGeometry:T,releaseStatesOfObject:R,releaseStatesOfProgram:M,initAttributes:A,enableAttribute:x,disableUnusedAttributes:w}}function P0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let p=0;for(let m=0;m<u;m++)p+=c[m];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function F0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==Ze&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let R=M===rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Mn&&M!==Qe&&!R&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(oe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:y,maxTextureSize:A,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:w,maxVaryings:I,maxFragmentUniforms:_,maxSamples:U,samples:T}}function U0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Yn,a=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let m=d.length!==0||p||n!==0||s;return s=p,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=u(d,p,0)},this.setState=function(d,p,m){let y=d.clippingPlanes,A=d.clipIntersection,x=d.clipShadows,v=i.get(d);if(!s||y===null||y.length===0||r&&!x)r?u(null):c();else{let w=r?0:n,I=w*4,_=v.clippingState||null;l.value=_,_=u(y,p,I,m);for(let U=0;U!==I;++U)_[U]=e[U];v.clippingState=_,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,p,m,y){let A=d!==null?d.length:0,x=null;if(A!==0){if(x=l.value,y!==!0||x===null){let v=m+A*4,w=p.matrixWorldInverse;a.getNormalMatrix(w),(x===null||x.length<v)&&(x=new Float32Array(v));for(let I=0,_=m;I!==A;++I,_+=4)o.copy(d[I]).applyMatrix4(w,a),o.normal.toArray(x,_),x[_+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,x}}var pf=256,D0=3,N0=20,Df=256,Nf=16,L0=3,O0=new k,B0=new fe,Zs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=O0}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,p=l.autoClearColor,m=l.autoClearDepth,y=l.autoClearStencil,A=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,A===null&&(t.background=l.getClearColor(B0));let x=new Vs(n,s,u);return x.position.copy(a),x.update(l,t),l.autoClear=d,l.autoClearColor=p,l.autoClearDepth=m,l.autoClearStencil=y,t.background=A,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pf,Cl(t))}_fromTexture(t,e){t.mapping===_i||t.mapping===Yi?this._setSize(t.image.length===0?pf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ul(t,!1,!1),n=Math.log2(t)-D0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ul(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=G0(),this._integrationMaterial=z0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Nf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-L0)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Df*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=H0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function G0(){return js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Df}u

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
	`)}function z0(){return js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nf}},`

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
	`)}function H0(){return js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N0}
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
	`)}function k0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,m=!1){return p==null?null:m?o(p):r(p)}function r(p){if(p&&p.isTexture){let m=p.mapping;if(m===fs||m===to)if(t.has(p)){let y=t.get(p).texture;return a(y,p.mapping)}else{let y=p.image;if(y&&y.height>0){let A=new co(y.height);return A.fromEquirectangularTexture(i,p),t.set(p,A),p.addEventListener("dispose",c),a(A.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let m=p.mapping,y=m===fs||m===to,A=m===_i||m===Yi;if(y||A){let x=e.get(p),v=x!==void 0?x.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==v)return n===null&&(n=new Zs(i)),x=y?n.fromEquirectangular(p,x):n.fromCubemap(p,x),x.texture.pmremVersion=p.pmremVersion,e.set(p,x),x.texture;if(x!==void 0)return x.texture;{let w=p.image;return y&&w&&w.height>0||A&&w&&l(w)?(n===null&&(n=new Zs(i)),x=y?n.fromEquirectangular(p):n.fromCubemap(p),x.texture.pmremVersion=p.pmremVersion,e.set(p,x),p.addEventListener("dispose",u),x.texture):null}}}return p}function a(p,m){return m===fs?p.mapping=_i:m===to&&(p.mapping=Yi),p}function l(p){let m=0,y=6;for(let A=0;A<y;A++)p[A]!==void 0&&m++;return m===y}function c(p){let m=p.target;m.removeEventListener("dispose",c);let y=t.get(m);y!==void 0&&(t.delete(m),y.dispose())}function u(p){let m=p.target;m.removeEventListener("dispose",u);let y=e.get(m);y!==void 0&&(e.delete(m),y.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function V0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ln("WebGLRenderer: "+n+" extension not supported."),s}}}function W0(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(y=>delete s[y]);function a(y){l(y.target)}function l(y){y.index!==null&&t.remove(y.index);for(let x in y.attributes)t.remove(y.attributes[x]);y.removeEventListener("dispose",a),delete s[y.id],o.unregister(y);let A=r.get(y);A&&(t.remove(A),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function c(y,A){return s[A.id]!==void 0||(A.addEventListener("dispose",a),s[A.id]=new WeakRef(A),o.register(A,A.id,A),e.memory.geometries++),A}function u(y){let A=y.attributes;for(let x in A)t.update(A[x],i.ARRAY_BUFFER)}function d(y){let A=y.index,x=y.attributes.position,v=0;if(x===void 0)return;let w=A!==null?A.count:x.count-1,I=x.count>=65535?Fr:Pr,_=new I(Math.ceil(w/3)*6,1),U=_.array;if(A!==null){let M=A.array;v=A.version;for(let R=0,O=0;R<w;R+=3){let D=M[R+0],B=M[R+1],q=M[R+2];U[O++]=D,U[O++]=B,U[O++]=B,U[O++]=q,U[O++]=q,U[O++]=D}}else{v=x.version;for(let M=0,R=0;M<w;M+=3){let O=M+0,D=M+1,B=M+2;U[R++]=O,U[R++]=D,U[R++]=D,U[R++]=B,U[R++]=B,U[R++]=O}}_.version=v;let T=r.get(y);T&&t.remove(T),r.set(y,_)}function p(y){let A=r.get(y);if(A){let x=y.index;x!==null&&A.version<x.version&&d(y)}else d(y);return r.get(y)}function m(){for(let y in s){let A=s[y].deref();A!==void 0&&l(A)}}return{get:c,update:u,getWireframeAttribute:p,dispose:m}}function Y0(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function c(d,p,m){m!==0&&(i.drawElementsInstanced(n,p,r,d*o,m),e.update(p,n,m))}function u(d,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,m);let A=0;for(let x=0;x<m;x++)A+=p[x];e.update(A,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function X0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:re("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function q0(i,t,e){let n=new WeakMap,s=new Ue;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==d){let O=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",O)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,A=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],I=0;m===!0&&(I=1),y===!0&&(I=2),A===!0&&(I=3);let _=a.attributes.position.count*I,U=1;_>t.maxTextureSize&&(U=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*U*4*d),M=new Tr(T,_,U,d);M.type=Qe,M.needsUpdate=!0;let R=I*4;for(let D=0;D<d;D++){let B=x[D],q=v[D],z=w[D],V=_*U*4*D;for(let j=0;j<B.count;j++){let J=j*R;m===!0&&(s.fromBufferAttribute(B,j),T[V+J+0]=s.x,T[V+J+1]=s.y,T[V+J+2]=s.z,T[V+J+3]=0),y===!0&&(s.fromBufferAttribute(q,j),T[V+J+4]=s.x,T[V+J+5]=s.y,T[V+J+6]=s.z,T[V+J+7]=0),A===!0&&(s.fromBufferAttribute(z,j),T[V+J+8]=s.x,T[V+J+9]=s.y,T[V+J+10]=s.z,T[V+J+11]=z.itemSize===4?s.w:1)}}p={count:d,texture:M,size:new Pt(_,U)},n.set(a,p),a.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let A=0;A<c.length;A++)m+=c[A];let y=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function K0(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,d=c.geometry,p=t.get(c,d);if(r.get(p)!==u&&(t.update(p),r.set(p,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return p}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var Q0={[Gc]:"LINEAR_TONE_MAPPING",[zc]:"REINHARD_TONE_MAPPING",[Hc]:"CINEON_TONE_MAPPING",[$r]:"ACES_FILMIC_TONE_MAPPING",[Vc]:"AGX_TONE_MAPPING",[Wc]:"NEUTRAL_TONE_MAPPING",[kc]:"CUSTOM_TONE_MAPPING"};function Z0(i,t,e,n,s,r){let o=new Cn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new vn;u.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Pe([0,2,0,0,2,0],2));let d=new Ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Ae(u,d),m=new jr(-1,1,1,-1,0,1),y=null,A=null,x=!1,v,w=null,I=[],_=!1,U=performance.now();this.setSize=function(T,M){o.setSize(T,M),a!==null&&a.setSize(T,M),l!==null&&l.setSize(T,M);for(let R=0;R<I.length;R++){let O=I[R];O.setSize&&O.setSize(T,M)}},this.setEffects=function(T){I=T,_=I.length>0&&I[0].isRenderPass===!0;let M=o.width,R=o.height;I.length>0&&a===null&&(a=new Cn(M,R,{type:rn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(M,R,{type:rn,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&I.some(D=>D.needsDepthTexture===!0);O!==(o.depthTexture!==null)&&(O===!0&&c===null&&(c=new Ei(M,R),r===!0&&(c.format=li,c.type=ds)),o.dispose(),o.depthTexture=O?c:null,o.resolveDepthBuffer=O,o.storeMultisampledDepthBuffer=O);for(let D=0;D<I.length;D++){let B=I[D];B.setSize&&B.setSize(M,R),O&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(T,M){if(x||T.toneMapping===ai&&I.length===0)return!1;if(w=M,M!==null){let R=M.width,O=M.height;(o.width!==R||o.height!==O)&&this.setSize(R,O)}return _===!1&&T.setRenderTarget(o),v=T.toneMapping,T.toneMapping=ai,!0},this.hasRenderPass=function(){return _},this.end=function(T){T.toneMapping=v,x=!0;let M=performance.now(),R=(M-U)/1e3;U=M;let O=o,D=a;for(let B=0;B<I.length;B++){let q=I[B];q.enabled!==!1&&(q.render(T,D,O,R),q.needsSwap!==!1&&(O=D,D=D===a?l:a))}if(y!==T.outputColorSpace||A!==T.toneMapping){y=T.outputColorSpace,A=T.toneMapping,d.defines={},Se.getTransfer(y)===Ie&&(d.defines.SRGB_TRANSFER="");let B=Q0[A];B&&(d.defines[B]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=O.texture,T.setRenderTarget(w),T.render(p,m),w=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Lf=new fn,Of=new Ei(1,1),Bf=new Lr(1),Gf=new Tr,zf=new ya,Hf=new Nr,mf=[],gf=[],xf=new Float32Array(16),vf=new Float32Array(9),Mf=new Float32Array(4);function Js(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=mf[s];if(r===void 0&&(r=new Float32Array(s),mf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Nl(i,t){let e=gf[t];e===void 0&&(e=new Int32Array(t),gf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function j0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function $0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function ex(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(je(e,n))return;Mf.set(n),i.uniformMatrix2fv(this.addr,!1,Mf),Je(e,n)}}function nx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(je(e,n))return;vf.set(n),i.uniformMatrix3fv(this.addr,!1,vf),Je(e,n)}}function ix(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(je(e,n))return;xf.set(n),i.uniformMatrix4fv(this.addr,!1,xf),Je(e,n)}}function sx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function lx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function Ll(i){return i.version===0&&(i.compareFunction=eh,i.needsUpdate=!0),i}function fx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ll(Of):r=Lf,e.setTexture2D(t||r,s)}function dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zf,s)}function px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ll(Bf):r=Hf,e.setTextureCube(t||r,s)}function mx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gf,s)}function gx(i){switch(i){case 5126:return j0;case 35664:return J0;case 35665:return $0;case 35666:return tx;case 35674:return ex;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return sx;case 35667:case 35671:return rx;case 35668:case 35672:return ox;case 35669:case 35673:return ax;case 5125:return lx;case 36294:return cx;case 36295:return hx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return dx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}function xx(i,t){i.uniform1fv(this.addr,t)}function vx(i,t){let e=Js(t,this.size,2);i.uniform2fv(this.addr,e)}function Mx(i,t){let e=Js(t,this.size,3);i.uniform3fv(this.addr,e)}function yx(i,t){let e=Js(t,this.size,4);i.uniform4fv(this.addr,e)}function Sx(i,t){let e=Js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ex(i,t){let e=Js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ax(i,t){let e=Js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function wx(i,t){i.uniform1iv(this.addr,t)}function _x(i,t){i.uniform2iv(this.addr,t)}function bx(i,t){i.uniform3iv(this.addr,t)}function Tx(i,t){i.uniform4iv(this.addr,t)}function Rx(i,t){i.uniform1uiv(this.addr,t)}function Cx(i,t){i.uniform2uiv(this.addr,t)}function Ix(i,t){i.uniform3uiv(this.addr,t)}function Px(i,t){i.uniform4uiv(this.addr,t)}function Fx(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ll(Of):o=Lf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Ux(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zf,r[o])}function Dx(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ll(Bf):o=Hf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Nx(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Gf,r[o])}function Lx(i){switch(i){case 5126:return xx;case 35664:return vx;case 35665:return Mx;case 35666:return yx;case 35674:return Sx;case 35675:return Ex;case 35676:return Ax;case 5124:case 35670:return wx;case 35667:case 35671:return _x;case 35668:case 35672:return bx;case 35669:case 35673:return Tx;case 5125:return Rx;case 36294:return Cx;case 36295:return Ix;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Dx;case 36289:case 36303:case 36311:case 36292:return Nx}}var dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gx(e.type)}},ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lx(e.type)}},mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},hh=/(\w+)(\])?(\[|\.)?/g;function yf(i,t){i.seq.push(t),i.map[t.id]=t}function Ox(i,t,e){let n=i.name,s=n.length;for(hh.lastIndex=0;;){let r=hh.exec(n),o=hh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){yf(e,c===void 0?new dh(a,i,t):new ph(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new mh(a),yf(e,d)),e=d}}}var Qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Ox(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Sf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Bx=37297,Gx=0;function zx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ef=new he;function Hx(i){Se._getMatrix(Ef,Se.workingColorSpace,i);let t=`mat3( ${Ef.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case _r:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Af(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+zx(i.getShaderSource(t),a)}else return r}function kx(i,t){let e=Hx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vx={[Gc]:"Linear",[zc]:"Reinhard",[Hc]:"Cineon",[$r]:"ACESFilmic",[Vc]:"AgX",[Wc]:"Neutral",[kc]:"Custom"};function Wx(i,t){let e=Vx[t];return e===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pl=new k;function Yx(){Se.getLuminanceCoefficients(Pl);let i=Pl.x.toFixed(4),t=Pl.y.toFixed(4),e=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function qx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function lo(i){return i!==""}function wf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _f(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function gh(i){return i.replace(Qx,Zx)}function Zx(i,t){let e=ve[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gh(e)}var jx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bf(i){return i.replace(jx,Jx)}function Jx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var $x={[cs]:"SHADOWMAP_TYPE_PCF",[Ws]:"SHADOWMAP_TYPE_VSM"};function tv(i){return $x[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ev={[Yi]:"ENVMAP_MODE_REFRACTION"};function nv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ev[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iv={[Bc]:"ENVMAP_BLENDING_MULTIPLY",[zu]:"ENVMAP_BLENDING_MIX",[Hu]:"ENVMAP_BLENDING_ADD"};function sv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":iv[i.combine]||"ENVMAP_BLENDING_NONE"}function rv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=tv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=nv(e),d=sv(e),p=Xx(e),m=qx(r),y=s.createProgram(),A,x,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(lo).join(`
`),A.length>0&&(A+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(lo).join(`
`),x.length>0&&(x+=`
`)):(A=[Tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),x=[Tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?ve.tonemapping_pars_fragment:"",e.toneMapping!==ai?Wx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,kx("linearToOutputTexel",e.outputColorSpace),Yx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lo).join(`
`)),o=gh(o),o=wf(o,e),o=_f(o,e),a=gh(a),a=wf(a,e),a=_f(a,e),o=bf(o),a=bf(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,A=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,x=["#define varying in",e.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let w=v+A+o,I=v+x+a,_=Sf(s,s.VERTEX_SHADER,w),U=Sf(s,s.FRAGMENT_SHADER,I);s.attachShader(y,_),s.attachShader(y,U),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function T(D){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(y)||"",q=s.getShaderInfoLog(_)||"",z=s.getShaderInfoLog(U)||"",V=B.trim(),j=q.trim(),J=z.trim(),X=!0,lt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,_,U);else{let Z=Af(s,_,"vertex"),at=Af(s,U,"fragment");re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+V+`
`+Z+`
`+at)}else V!==""?oe("WebGLProgram: Program Info Log:",V):(j===""||J==="")&&(lt=!1);lt&&(D.diagnostics={runnable:X,programLog:V,vertexShader:{log:j,prefix:A},fragmentShader:{log:J,prefix:x}})}s.deleteShader(_),s.deleteShader(U),M=new Qs(s,y),R=Kx(s,y)}let M;this.getUniforms=function(){return M===void 0&&T(this),M};let R;this.getAttributes=function(){return R===void 0&&T(this),R};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(y,Bx)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gx++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=_,this.fragmentShader=U,this}var ov=0,xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vh(t),e.set(t,n)),n}},vh=class{constructor(t){this.id=ov++,this.code=t,this.usedTimes=0}};function av(i){return i===yn||i===ro||i===oo}function lv(i,t,e,n,s,r){let o=new Rr,a=new xh,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return l.add(M),M===0?"uv":`uv${M}`}function y(M,R,O,D,B,q){let z=D.fog,V=B.geometry,j=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?D.environment:null,J=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,X=t.get(M.envMap||j,J),lt=p[M.type],Z=n.precision;M.precision!==null&&(Z=n.getMaxPrecision(M.precision),Z!==M.precision&&oe("WebGLProgram.getParameters:",M.precision,"not supported, using",Z,"instead."));let at=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,At=at!==void 0?at.length:0,Tt=0;V.morphAttributes.position!==void 0&&(Tt=1),V.morphAttributes.normal!==void 0&&(Tt=2),V.morphAttributes.color!==void 0&&(Tt=3);let Zt,et,wt,Lt;if(lt){let Bt=hi[lt];Zt=Bt.vertexShader,et=Bt.fragmentShader}else{Zt=M.vertexShader,et=M.fragmentShader;let Bt=a.getVertexShaderStage(M),me=a.getFragmentShaderStage(M);a.update(M,Bt,me),wt=Bt.id,Lt=me.id}let Yt=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Xt=B.isInstancedMesh===!0,ye=B.isBatchedMesh===!0,jt=!!M.map,ce=!!M.matcap,ue=!!X,ft=ue&&X.isPMREMTexture===!0,Rt=!!M.aoMap,W=!!M.lightMap,ut=!!M.bumpMap&&M.wireframe===!1,ct=!!M.normalMap,Ht=!!M.displacementMap,St=!!M.emissiveMap,Kt=!!M.metalnessMap,qt=!!M.roughnessMap,ae=M.anisotropy>0,L=M.clearcoat>0,Ee=M.diffuseRoughness>0,ne=M.dispersion>0,we=M.retroreflectivity>0,bt=M.iridescence>0,Fe=M.sheen>0,Jt=M.transmission>0,le=ae&&!!M.anisotropyMap,P=L&&!!M.clearcoatMap,S=L&&!!M.clearcoatNormalMap,Q=L&&!!M.clearcoatRoughnessMap,gt=Ee&&!!M.diffuseRoughnessMap,ht=bt&&!!M.iridescenceMap,Ct=bt&&!!M.iridescenceThicknessMap,Ut=Fe&&!!M.sheenColorMap,it=Fe&&!!M.sheenRoughnessMap,st=!!M.specularMap,It=!!M.specularColorMap,Vt=!!M.specularIntensityMap,N=Jt&&!!M.transmissionMap,$=Jt&&!!M.thicknessMap,vt=!!M.gradientMap,Et=!!M.alphaMap,Nt=M.alphaTest>0,Ot=!!M.alphaHash,ie=!!M.extensions,Mt=ai;M.toneMapped&&(Yt===null||Yt.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let pe=ft?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Qt={shaderID:lt,shaderType:M.type,shaderName:M.name,vertexShader:Zt,fragmentShader:et,defines:M.defines,customVertexShaderID:wt,customFragmentShaderID:Lt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:Z,batching:ye,batchingColor:ye&&B._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&B.instanceColor!==null,instancingMorph:Xt&&B.morphTexture!==null,outputColorSpace:Yt===null?i.outputColorSpace:Yt.isXRRenderTarget===!0?Yt.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:jt,matcap:ce,envMap:ue,envMapMode:ue&&X.mapping,envMapPMREM:ft,envMapMaxLod:ft?pe.length-1:null,envMapSize:ft?pe[0].width:null,aoMap:Rt,lightMap:W,bumpMap:ut,normalMap:ct,displacementMap:Ht,emissiveMap:St,normalMapObjectSpace:ct&&M.normalMapType===Wu,normalMapTangentSpace:ct&&M.normalMapType===Rl,packedNormalMap:ct&&M.normalMapType===Rl&&av(M.normalMap.format),metalnessMap:Kt,roughnessMap:qt,anisotropy:ae,anisotropyMap:le,clearcoat:L,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:Q,diffuseRoughness:Ee,diffuseRoughnessMap:gt,dispersion:ne,retroreflection:we,iridescence:bt,iridescenceMap:ht,iridescenceThicknessMap:Ct,sheen:Fe,sheenColorMap:Ut,sheenRoughnessMap:it,specularMap:st,specularColorMap:It,specularIntensityMap:Vt,transmission:Jt,transmissionMap:N,thicknessMap:$,gradientMap:vt,opaque:M.transparent===!1&&M.blending===Ys&&M.alphaToCoverage===!1,alphaMap:Et,alphaTest:Nt,alphaHash:Ot,combine:M.combine,mapUv:jt&&m(M.map.channel),aoMapUv:Rt&&m(M.aoMap.channel),lightMapUv:W&&m(M.lightMap.channel),bumpMapUv:ut&&m(M.bumpMap.channel),normalMapUv:ct&&m(M.normalMap.channel),displacementMapUv:Ht&&m(M.displacementMap.channel),emissiveMapUv:St&&m(M.emissiveMap.channel),metalnessMapUv:Kt&&m(M.metalnessMap.channel),roughnessMapUv:qt&&m(M.roughnessMap.channel),anisotropyMapUv:le&&m(M.anisotropyMap.channel),clearcoatMapUv:P&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:S&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&m(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&m(M.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:it&&m(M.sheenRoughnessMap.channel),specularMapUv:st&&m(M.specularMap.channel),specularColorMapUv:It&&m(M.specularColorMap.channel),specularIntensityMapUv:Vt&&m(M.specularIntensityMap.channel),transmissionMapUv:N&&m(M.transmissionMap.channel),thicknessMapUv:$&&m(M.thicknessMap.channel),alphaMapUv:Et&&m(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ct||ae),vertexNormals:!!V.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!V.attributes.uv&&(jt||Et),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||V.attributes.normal===void 0&&ct===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Tt,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:jt&&M.map.isVideoTexture===!0&&Se.getTransfer(M.map.colorSpace)===Ie,decodeVideoTextureEmissive:St&&M.emissiveMap.isVideoTexture===!0&&Se.getTransfer(M.emissiveMap.colorSpace)===Ie,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===oi,flipSided:M.side===dn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ie&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&M.extensions.multiDraw===!0||ye)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function A(M){let R=[];if(M.shaderID?R.push(M.shaderID):(R.push(M.customVertexShaderID),R.push(M.customFragmentShaderID)),M.defines!==void 0)for(let O in M.defines)R.push(O),R.push(M.defines[O]);return M.isRawShaderMaterial===!1&&(x(R,M),v(R,M)),R.push(M.customProgramCacheKey),R.join()}function x(M,R){M.push(R.precision),M.push(R.outputColorSpace),M.push(R.envMapMode),M.push(R.envMapPMREM),M.push(R.envMapMaxLod),M.push(R.envMapSize),M.push(R.mapUv),M.push(R.alphaMapUv),M.push(R.lightMapUv),M.push(R.aoMapUv),M.push(R.bumpMapUv),M.push(R.normalMapUv),M.push(R.displacementMapUv),M.push(R.emissiveMapUv),M.push(R.metalnessMapUv),M.push(R.roughnessMapUv),M.push(R.anisotropyMapUv),M.push(R.clearcoatMapUv),M.push(R.clearcoatNormalMapUv),M.push(R.clearcoatRoughnessMapUv),M.push(R.diffuseRoughnessMapUv),M.push(R.iridescenceMapUv),M.push(R.iridescenceThicknessMapUv),M.push(R.sheenColorMapUv),M.push(R.sheenRoughnessMapUv),M.push(R.specularMapUv),M.push(R.specularColorMapUv),M.push(R.specularIntensityMapUv),M.push(R.transmissionMapUv),M.push(R.thicknessMapUv),M.push(R.combine),M.push(R.fogExp2),M.push(R.sizeAttenuation),M.push(R.morphTargetsCount),M.push(R.numSunLights),M.push(R.numDirLights),M.push(R.numPointLights),M.push(R.numSpotLights),M.push(R.numSpotLightMaps),M.push(R.numHemiLights),M.push(R.numRectAreaLights),M.push(R.numSunLightShadows),M.push(R.numDirLightShadows),M.push(R.numPointLightShadows),M.push(R.numSpotLightShadows),M.push(R.numSpotLightShadowsWithMaps),M.push(R.numLightProbeGrids),M.push(R.shadowMapType),M.push(R.toneMapping),M.push(R.numClippingPlanes),M.push(R.numClipIntersection),M.push(R.depthPacking)}function v(M,R){o.disableAll(),R.instancing&&o.enable(0),R.instancingColor&&o.enable(1),R.instancingMorph&&o.enable(2),R.matcap&&o.enable(3),R.envMap&&o.enable(4),R.normalMapObjectSpace&&o.enable(5),R.normalMapTangentSpace&&o.enable(6),R.clearcoat&&o.enable(7),R.iridescence&&o.enable(8),R.alphaTest&&o.enable(9),R.vertexColors&&o.enable(10),R.vertexAlphas&&o.enable(11),R.vertexUv1s&&o.enable(12),R.vertexUv2s&&o.enable(13),R.vertexUv3s&&o.enable(14),R.vertexTangents&&o.enable(15),R.anisotropy&&o.enable(16),R.alphaHash&&o.enable(17),R.batching&&o.enable(18),R.dispersion&&o.enable(19),R.retroreflection&&o.enable(24),R.diffuseRoughness&&o.enable(25),R.batchingColor&&o.enable(20),R.gradientMap&&o.enable(21),R.packedNormalMap&&o.enable(22),R.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reversedDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),R.numLightProbeGrids>0&&o.enable(22),R.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function w(M){let R=p[M.type],O;if(R){let D=hi[R];O=lf.clone(D.uniforms)}else O=M.uniforms;return O}function I(M,R){let O=u.get(R);return O!==void 0?++O.usedTimes:(O=new rv(i,R,M,s),c.push(O),u.set(R,O)),O}function _(M){if(--M.usedTimes===0){let R=c.indexOf(M);c[R]=c[c.length-1],c.pop(),u.delete(M.cacheKey),M.destroy()}}function U(M){a.remove(M)}function T(){a.dispose()}return{getParameters:y,getProgramCacheKey:A,getUniforms:w,acquireProgram:I,releaseProgram:_,releaseShaderCache:U,programs:c,dispose:T}}function cv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function hv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Rf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p){let m=0;return p.isInstancedMesh&&(m+=2),p.isSkinnedMesh&&(m+=1),m}function a(p,m,y,A,x,v){let w=i[t];return w===void 0?(w={id:p.id,object:p,geometry:m,material:y,materialVariant:o(p),groupOrder:A,renderOrder:p.renderOrder,z:x,group:v},i[t]=w):(w.id=p.id,w.object=p,w.geometry=m,w.material=y,w.materialVariant=o(p),w.groupOrder=A,w.renderOrder=p.renderOrder,w.z=x,w.group=v),t++,w}function l(p,m,y,A,x,v,w){w.reversedDepth===!0&&(x=-x);let I=a(p,m,y,A,x,v);y.transmission>0?n.push(I):y.transparent===!0?s.push(I):e.push(I)}function c(p,m,y,A,x,v){let w=a(p,m,y,A,x,v);y.transmission>0?n.unshift(w):y.transparent===!0?s.unshift(w):e.unshift(w)}function u(p,m){e.length>1&&e.sort(p||hv),n.length>1&&n.sort(m||Rf),s.length>1&&s.sort(m||Rf)}function d(){for(let p=t,m=i.length;p<m;p++){let y=i[p];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function uv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Cf,i.set(n,[o])):s>=r.length?(o=new Cf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function fv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new fe};break;case"SpotLight":e={position:new k,direction:new k,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function dv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var pv=0;function mv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function gv(i){let t=new fv,e=dv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new Te,o=new Te;function a(c){let u=0,d=0,p=0,m=0,y=0,A=0,x=0,v=0,w=0,I=0,_=0,U=0,T=0,M=0,R=0,O=0;c.sort(mv);for(let B=0,q=c.length;B<q;B++){let z=c[B],V=z.color,j=z.intensity,J=z.distance,X=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===yn?X=z.shadow.map.texture:X=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)u+=V.r*j,d+=V.g*j,p+=V.b*j;else if(z.isSunLight){let lt=t.get(z);if(lt.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let Z=z.shadow,at=e.get(z);at.shadowIntensity=Z.intensity,at.shadowBias=Z.bias,at.shadowNormalBias=Z.normalBias,at.shadowRadius=Z.radius,at.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[y]=at,n.sunShadowMap[y]=X;let At=Z.getViewportCount();for(let Tt=0;Tt<At;Tt++)n.sunShadowMatrix[A+Tt]=Z.getMatrix(Tt),n.sunShadowCascade[A+Tt]=Z._cascadeData[Tt];A+=At,y++}n.sun[m]=lt,m++}else if(z.isDirectionalLight){let lt=t.get(z);if(lt.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let Z=z.shadow,at=e.get(z);at.shadowIntensity=Z.intensity,at.shadowBias=Z.bias,at.shadowNormalBias=Z.normalBias,at.shadowRadius=Z.radius,at.shadowMapSize=Z.mapSize,n.directionalShadow[x]=at,n.directionalShadowMap[x]=X,n.directionalShadowMatrix[x]=z.shadow.matrix,U++}n.directional[x]=lt,x++}else if(z.isSpotLight){let lt=t.get(z);lt.position.setFromMatrixPosition(z.matrixWorld),lt.color.copy(V).multiplyScalar(j),lt.distance=J,lt.coneCos=Math.cos(z.angle),lt.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),lt.decay=z.decay,n.spot[w]=lt;let Z=z.shadow;if(z.map&&(n.spotLightMap[R]=z.map,R++,Z.updateMatrices(z),z.castShadow&&O++),n.spotLightMatrix[w]=Z.matrix,z.castShadow){let at=e.get(z);at.shadowIntensity=Z.intensity,at.shadowBias=Z.bias,at.shadowNormalBias=Z.normalBias,at.shadowRadius=Z.radius,at.shadowMapSize=Z.mapSize,n.spotShadow[w]=at,n.spotShadowMap[w]=X,M++}w++}else if(z.isRectAreaLight){let lt=t.get(z);lt.color.copy(V).multiplyScalar(j),lt.halfWidth.set(z.width*.5,0,0),lt.halfHeight.set(0,z.height*.5,0),n.rectArea[I]=lt,I++}else if(z.isPointLight){let lt=t.get(z);if(lt.color.copy(z.color).multiplyScalar(z.intensity),lt.distance=z.distance,lt.decay=z.decay,z.castShadow){let Z=z.shadow,at=e.get(z);at.shadowIntensity=Z.intensity,at.shadowBias=Z.bias,at.shadowNormalBias=Z.normalBias,at.shadowRadius=Z.radius,at.shadowMapSize=Z.mapSize,at.shadowCameraNear=Z.camera.near,at.shadowCameraFar=Z.camera.far,n.pointShadow[v]=at,n.pointShadowMap[v]=X,n.pointShadowMatrix[v]=z.shadow.matrix,T++}n.point[v]=lt,v++}else if(z.isHemisphereLight){let lt=t.get(z);lt.skyColor.copy(z.color).multiplyScalar(j),lt.groundColor.copy(z.groundColor).multiplyScalar(j),n.hemi[_]=lt,_++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=p;let D=n.hash;(D.sunLength!==m||D.directionalLength!==x||D.pointLength!==v||D.spotLength!==w||D.rectAreaLength!==I||D.hemiLength!==_||D.numSunShadows!==y||D.numDirectionalShadows!==U||D.numPointShadows!==T||D.numSpotShadows!==M||D.numSpotMaps!==R)&&(n.sun.length=m,n.directional.length=x,n.spot.length=w,n.rectArea.length=I,n.point.length=v,n.hemi.length=_,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.directionalShadowMatrix.length=U,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+R-O,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=O,D.sunLength=m,D.directionalLength=x,D.pointLength=v,D.spotLength=w,D.rectAreaLength=I,D.hemiLength=_,D.numSunShadows=y,D.numDirectionalShadows=U,D.numPointShadows=T,D.numSpotShadows=M,D.numSpotMaps=R,n.version=pv++)}function l(c,u){let d=0,p=0,m=0,y=0,A=0,x=0,v=u.matrixWorldInverse;for(let w=0,I=c.length;w<I;w++){let _=c[w];if(_.isSunLight){let U=n.sun[d];U.direction.setFromMatrixPosition(_.matrixWorld),U.direction.transformDirection(v),d++}else if(_.isDirectionalLight){let U=n.directional[p];U.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(v),p++}else if(_.isSpotLight){let U=n.spot[y];U.position.setFromMatrixPosition(_.matrixWorld),U.position.applyMatrix4(v),U.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(v),y++}else if(_.isRectAreaLight){let U=n.rectArea[A];U.position.setFromMatrixPosition(_.matrixWorld),U.position.applyMatrix4(v),o.identity(),r.copy(_.matrixWorld),r.premultiply(v),o.extractRotation(r),U.halfWidth.set(_.width*.5,0,0),U.halfHeight.set(0,_.height*.5,0),U.halfWidth.applyMatrix4(o),U.halfHeight.applyMatrix4(o),A++}else if(_.isPointLight){let U=n.point[m];U.position.setFromMatrixPosition(_.matrixWorld),U.position.applyMatrix4(v),m++}else if(_.isHemisphereLight){let U=n.hemi[x];U.direction.setFromMatrixPosition(_.matrixWorld),U.direction.transformDirection(v),x++}}}return{setup:a,setupView:l,state:n}}function If(i){let t=new gv(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,p)=>d.priority-p.priority||d.id-p.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function xv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new If(i),t.set(s,[a])):r>=o.length?(a=new If(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var vv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mv=`uniform sampler2D shadow_pass;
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
}`,yv=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Sv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Pf=new Te,ao=new k,uh=new k;function Ev(i,t,e){let n=new zi,s=new Pt,r=new Pt,o=new Ue,a=new Ia,l=new Pa,c={},u=e.maxTextureSize,d={[Wi]:dn,[dn]:Wi,[oi]:oi},p=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:vv,fragmentShader:Mv}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let y=new vn;y.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Ae(y,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cs;let v=this.type;this.render=function(T,M,R){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||T.length===0)return;this.type===Su&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cs);let O=i.getRenderTarget(),D=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),q=i.state;q.setBlending(hs),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let z=v!==this.type;z&&M.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(j=>j.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,j=T.length;V<j;V++){let J=T[V],X=J.shadow;if(X===void 0){oe("WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let lt=X.getFrameExtents();s.multiply(lt),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/lt.x),s.x=r.x*lt.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/lt.y),s.y=r.y*lt.y,X.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Z,X.map===null||z===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Ws){if(J.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Cn(s.x,s.y,{format:yn,type:rn,minFilter:Oe,magFilter:Oe,generateMipmaps:!1}),X.map.texture.name=J.name+".shadowMap",X.map.depthTexture=new Ei(s.x,s.y,Qe),X.map.depthTexture.name=J.name+".shadowMapDepth",X.map.depthTexture.format=ni,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Be,X.map.depthTexture.magFilter=Be}else J.isPointLight?(X.map=new co(s.x),X.map.depthTexture=new Lr(s.x,qn)):(X.map=new Cn(s.x,s.y),X.map.depthTexture=new Ei(s.x,s.y,qn)),X.map.depthTexture.name=J.name+".shadowMap",X.map.depthTexture.format=ni,this.type===cs?(X.map.depthTexture.compareFunction=Z?th:$c,X.map.depthTexture.minFilter=Oe,X.map.depthTexture.magFilter=Oe):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Be,X.map.depthTexture.magFilter=Be);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let at=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();J.isPointLight!==!0&&X.updateMatrices(J,R);let At=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:R.layers;for(let Tt=0;Tt<at;Tt++){let Zt=X.getCamera(Tt);if(J.isPointLight){let et=X.camera,wt=X.matrix,Lt=J.distance||et.far;Lt!==et.far&&(et.far=Lt,et.updateProjectionMatrix()),ao.setFromMatrixPosition(J.matrixWorld),et.position.copy(ao),uh.copy(et.position),uh.add(yv[Tt]),et.up.copy(Sv[Tt]),et.lookAt(uh),et.updateMatrixWorld(),wt.makeTranslation(-ao.x,-ao.y,-ao.z),Pf.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Pf,et.coordinateSystem,et.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Tt),i.clear();else{Tt===0&&(i.setRenderTarget(X.map),i.clear());let et=X.getViewport(Tt);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),q.viewport(o)}n=X.getFrustum(Tt),_(M,R,Zt,J,At,this.type)}X.isPointLightShadow!==!0&&this.type===Ws&&w(X,R),X.needsUpdate=!1}v=this.type,x.needsUpdate=!1,i.setRenderTarget(O,D,B)};function w(T,M){let R=t.update(A);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new Cn(s.x,s.y,{format:yn,type:rn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),p.uniforms.shadow_pass.value=T.map.depthTexture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(M,null,R,p,A,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(M,null,R,m,A,null)}function I(T,M,R,O){let D=null,B=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(B!==void 0)D=B;else if(D=R.isPointLight===!0?l:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let q=D.uuid,z=M.uuid,V=c[q];V===void 0&&(V={},c[q]=V);let j=V[z];j===void 0&&(j=D.clone(),V[z]=j,M.addEventListener("dispose",U)),D=j}if(D.visible=M.visible,D.wireframe=M.wireframe,O===Ws?D.side=M.shadowSide!==null?M.shadowSide:M.side:D.side=M.shadowSide!==null?M.shadowSide:d[M.side],D.alphaMap=M.alphaMap,D.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,D.map=M.map,D.clipShadows=M.clipShadows,D.clippingPlanes=M.clippingPlanes,D.clipIntersection=M.clipIntersection,D.displacementMap=M.displacementMap,D.displacementScale=M.displacementScale,D.displacementBias=M.displacementBias,D.wireframeLinewidth=M.wireframeLinewidth,D.linewidth=M.linewidth,R.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let q=i.properties.get(D);q.light=R}return D}function _(T,M,R,O,D,B){if(T.visible===!1)return;if(T.layers.test(D)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&B===Ws)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let V=t.update(T),j=T.material;if(Array.isArray(j)){let J=V.groups;for(let X=0,lt=J.length;X<lt;X++){let Z=J[X],at=j[Z.materialIndex];if(at&&at.visible){let At=I(T,at,O,B);T.onBeforeShadow(i,T,M,R,V,At,Z),i.renderBufferDirect(R,null,V,At,T,Z),T.onAfterShadow(i,T,M,R,V,At,Z)}}}else if(j.visible){let J=I(T,j,O,B);T.onBeforeShadow(i,T,M,R,V,J,null),i.renderBufferDirect(R,null,V,J,T,null),T.onAfterShadow(i,T,M,R,V,J,null)}}let z=T.children;for(let V=0,j=z.length;V<j;V++)_(z[V],M,R,O,D,B)}function U(T){T.target.removeEventListener("dispose",U);for(let R in c){let O=c[R],D=T.target.uuid;D in O&&(O[D].dispose(),delete O[D])}}}function Av(i,t){function e(){let N=!1,$=new Ue,vt=null,Et=new Ue(0,0,0,0);return{setMask:function(Nt){vt!==Nt&&!N&&(i.colorMask(Nt,Nt,Nt,Nt),vt=Nt)},setLocked:function(Nt){N=Nt},setClear:function(Nt,Ot,ie,Mt,pe){pe===!0&&(Nt*=Mt,Ot*=Mt,ie*=Mt),$.set(Nt,Ot,ie,Mt),Et.equals($)===!1&&(i.clearColor(Nt,Ot,ie,Mt),Et.copy($))},reset:function(){N=!1,vt=null,Et.set(-1,0,0,0)}}}function n(){let N=!1,$=!1,vt=null,Et=null,Nt=null;return{setReversed:function(Ot){if($!==Ot){let ie=t.get("EXT_clip_control");Ot?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),$=Ot;let Mt=Nt;Nt=null,this.setClear(Mt)}},getReversed:function(){return $},setTest:function(Ot){Ot?pt(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(Ot){vt!==Ot&&!N&&(i.depthMask(Ot),vt=Ot)},setFunc:function(Ot){if($&&(Ot=ef[Ot]),Et!==Ot){switch(Ot){case la:i.depthFunc(i.NEVER);break;case ca:i.depthFunc(i.ALWAYS);break;case ha:i.depthFunc(i.LESS);break;case Us:i.depthFunc(i.LEQUAL);break;case ua:i.depthFunc(i.EQUAL);break;case fa:i.depthFunc(i.GEQUAL);break;case da:i.depthFunc(i.GREATER);break;case pa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=Ot}},setLocked:function(Ot){N=Ot},setClear:function(Ot){Nt!==Ot&&(Nt=Ot,$&&(Ot=1-Ot),i.clearDepth(Ot))},reset:function(){N=!1,vt=null,Et=null,Nt=null,$=!1}}}function s(){let N=!1,$=null,vt=null,Et=null,Nt=null,Ot=null,ie=null,Mt=null,pe=null;return{setTest:function(Qt){N||(Qt?pt(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(Qt){$!==Qt&&!N&&(i.stencilMask(Qt),$=Qt)},setFunc:function(Qt,Bt,me){(vt!==Qt||Et!==Bt||Nt!==me)&&(i.stencilFunc(Qt,Bt,me),vt=Qt,Et=Bt,Nt=me)},setOp:function(Qt,Bt,me){(Ot!==Qt||ie!==Bt||Mt!==me)&&(i.stencilOp(Qt,Bt,me),Ot=Qt,ie=Bt,Mt=me)},setLocked:function(Qt){N=Qt},setClear:function(Qt){pe!==Qt&&(i.clearStencil(Qt),pe=Qt)},reset:function(){N=!1,$=null,vt=null,Et=null,Nt=null,Ot=null,ie=null,Mt=null,pe=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},d={},p={},m=new WeakMap,y=[],A=null,x=!1,v=null,w=null,I=null,_=null,U=null,T=null,M=null,R=new fe(0,0,0),O=0,D=!1,B=null,q=null,z=null,V=null,j=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,lt=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(Z)[1]),X=lt>=1):Z.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),X=lt>=2);let at=null,At={},Tt=i.getParameter(i.SCISSOR_BOX),Zt=i.getParameter(i.VIEWPORT),et=new Ue().fromArray(Tt),wt=new Ue().fromArray(Zt);function Lt(N,$,vt,Et){let Nt=new Uint8Array(4),Ot=i.createTexture();i.bindTexture(N,Ot),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<vt;ie++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,Nt):i.texImage2D($+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Nt);return Ot}let Yt={};Yt[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Yt[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Yt[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Yt[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(i.DEPTH_TEST),o.setFunc(Us),ct(!1),Ht(Uc),pt(i.CULL_FACE),W(hs);function pt(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function Xt(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function ye(N,$){return N===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===$&&p[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),p[i.DRAW_FRAMEBUFFER]=$,p[i.READ_FRAMEBUFFER]=$,!0):p[N]===$?!1:(i.bindFramebuffer(N,$),p[N]=$,!0)}function jt(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),p[N]||null}function ce(N,$){let vt=y,Et=!1;if(N){vt=m.get($),vt===void 0&&(vt=[],m.set($,vt));let Nt=N.textures;if(vt.length!==Nt.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let Ot=0,ie=Nt.length;Ot<ie;Ot++)vt[Ot]=i.COLOR_ATTACHMENT0+Ot;vt.length=Nt.length,Et=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Et=!0);Et&&i.drawBuffers(vt)}function ue(N){return A!==N?(i.useProgram(N),A=N,!0):!1}let ft={[us]:i.FUNC_ADD,[Au]:i.FUNC_SUBTRACT,[wu]:i.FUNC_REVERSE_SUBTRACT};ft[_u]=i.MIN,ft[bu]=i.MAX;let Rt={[Tu]:i.ZERO,[Ru]:i.ONE,[Cu]:i.SRC_COLOR,[Lc]:i.SRC_ALPHA,[Nu]:i.SRC_ALPHA_SATURATE,[Uu]:i.DST_COLOR,[Pu]:i.DST_ALPHA,[Iu]:i.ONE_MINUS_SRC_COLOR,[Oc]:i.ONE_MINUS_SRC_ALPHA,[Du]:i.ONE_MINUS_DST_COLOR,[Fu]:i.ONE_MINUS_DST_ALPHA,[Lu]:i.CONSTANT_COLOR,[Ou]:i.ONE_MINUS_CONSTANT_COLOR,[Bu]:i.CONSTANT_ALPHA,[Gu]:i.ONE_MINUS_CONSTANT_ALPHA};function W(N,$,vt,Et,Nt,Ot,ie,Mt,pe,Qt){if(N===hs){x===!0&&(Xt(i.BLEND),x=!1);return}if(x===!1&&(pt(i.BLEND),x=!0),N!==Eu){if(N!==v||Qt!==D){if((w!==us||U!==us)&&(i.blendEquation(i.FUNC_ADD),w=us,U=us),Qt)switch(N){case Ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xs:i.blendFunc(i.ONE,i.ONE);break;case Dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:re("WebGLState: Invalid blending: ",N);break}else switch(N){case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dc:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",N);break}I=null,_=null,T=null,M=null,R.set(0,0,0),O=0,v=N,D=Qt}return}Nt=Nt||$,Ot=Ot||vt,ie=ie||Et,($!==w||Nt!==U)&&(i.blendEquationSeparate(ft[$],ft[Nt]),w=$,U=Nt),(vt!==I||Et!==_||Ot!==T||ie!==M)&&(i.blendFuncSeparate(Rt[vt],Rt[Et],Rt[Ot],Rt[ie]),I=vt,_=Et,T=Ot,M=ie),(Mt.equals(R)===!1||pe!==O)&&(i.blendColor(Mt.r,Mt.g,Mt.b,pe),R.copy(Mt),O=pe),v=N,D=!1}function ut(N,$){N.side===oi?Xt(i.CULL_FACE):pt(i.CULL_FACE);let vt=N.side===dn;$&&(vt=!vt),ct(vt),N.blending===Ys&&N.transparent===!1?W(hs):W(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Et=N.stencilWrite;a.setTest(Et),Et&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Kt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(N){B!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),B=N)}function Ht(N){N!==Mu?(pt(i.CULL_FACE),N!==q&&(N===Uc?i.cullFace(i.BACK):N===yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),q=N}function St(N){N!==z&&(X&&i.lineWidth(N),z=N)}function Kt(N,$,vt){N?(pt(i.POLYGON_OFFSET_FILL),(V!==$||j!==vt)&&(V=$,j=vt,o.getReversed()&&($=-$,vt=-vt),i.polygonOffset($,vt))):Xt(i.POLYGON_OFFSET_FILL)}function qt(N){N?pt(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function ae(N){N===void 0&&(N=i.TEXTURE0+J-1),at!==N&&(i.activeTexture(N),at=N)}function L(N,$,vt){vt===void 0&&(at===null?vt=i.TEXTURE0+J-1:vt=at);let Et=At[vt];Et===void 0&&(Et={type:void 0,texture:void 0},At[vt]=Et),(Et.type!==N||Et.texture!==$)&&(at!==vt&&(i.activeTexture(vt),at=vt),i.bindTexture(N,$||Yt[N]),Et.type=N,Et.texture=$)}function Ee(){let N=At[at];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ne(){try{i.compressedTexImage2D(...arguments)}catch(N){re("WebGLState:",N)}}function we(){try{i.compressedTexImage3D(...arguments)}catch(N){re("WebGLState:",N)}}function bt(){try{i.texSubImage2D(...arguments)}catch(N){re("WebGLState:",N)}}function Fe(){try{i.texSubImage3D(...arguments)}catch(N){re("WebGLState:",N)}}function Jt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){re("WebGLState:",N)}}function le(){try{i.compressedTexSubImage3D(...arguments)}catch(N){re("WebGLState:",N)}}function P(){try{i.texStorage2D(...arguments)}catch(N){re("WebGLState:",N)}}function S(){try{i.texStorage3D(...arguments)}catch(N){re("WebGLState:",N)}}function Q(){try{i.texImage2D(...arguments)}catch(N){re("WebGLState:",N)}}function gt(){try{i.texImage3D(...arguments)}catch(N){re("WebGLState:",N)}}function ht(N){return d[N]!==void 0?d[N]:i.getParameter(N)}function Ct(N,$){d[N]!==$&&(i.pixelStorei(N,$),d[N]=$)}function Ut(N){et.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),et.copy(N))}function it(N){wt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),wt.copy(N))}function st(N,$){let vt=c.get($);vt===void 0&&(vt=new WeakMap,c.set($,vt));let Et=vt.get(N);Et===void 0&&(Et=i.getUniformBlockIndex($,N.name),i.uniformBlockBinding($,Et,Et),vt.set(N,Et))}function It(N,$,vt){let Nt=c.get($).get(N);l[Nt]!==vt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Nt,vt),l[Nt]=vt)}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},at=null,At={},p={},l={},m=new WeakMap,y=[],A=null,x=!1,v=null,w=null,I=null,_=null,U=null,T=null,M=null,R=new fe(0,0,0),O=0,D=!1,B=null,q=null,z=null,V=null,j=null,et.set(0,0,i.canvas.width,i.canvas.height),wt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:Xt,bindFramebuffer:ye,getBoundFramebuffer:jt,drawBuffers:ce,useProgram:ue,setBlending:W,setMaterial:ut,setFlipSided:ct,setCullFace:Ht,setLineWidth:St,setPolygonOffset:Kt,setScissorTest:qt,activeTexture:ae,bindTexture:L,unbindTexture:Ee,compressedTexImage2D:ne,compressedTexImage3D:we,texImage2D:Q,texImage3D:gt,pixelStorei:Ct,getParameter:ht,updateUBOMapping:st,uniformBlockBinding:It,texStorage2D:P,texStorage3D:S,texSubImage2D:bt,texSubImage3D:Fe,compressedTexSubImage2D:Jt,compressedTexSubImage3D:le,scissor:Ut,viewport:it,reset:Vt}}function wv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,u=new WeakMap,d=new Set,p,m=new WeakMap,y=new Set,A=new FinalizationRegistry(P=>y.delete(P)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,S){return x?new OffscreenCanvas(P,S):br("canvas")}function w(P,S,Q){let gt=1,ht=le(P);if((ht.width>Q||ht.height>Q)&&(gt=Q/Math.max(ht.width,ht.height)),gt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Ct=Math.floor(gt*ht.width),Ut=Math.floor(gt*ht.height);p===void 0&&(p=v(Ct,Ut));let it=S?v(Ct,Ut):p;return it.width=Ct,it.height=Ut,it.getContext("2d").drawImage(P,0,0,Ct,Ut),oe("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+Ct+"x"+Ut+")."),it}else return"data"in P&&oe("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),P;return P}function I(P){return P.type===Qe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function _(P){i.generateMipmap(P)}function U(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(P,S,Q,gt,ht,Ct=!1){if(P!==null){if(i[P]!==void 0)return i[P];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ut;gt&&(Ut=t.get("EXT_texture_norm16"),Ut||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=S;if(S===i.RED&&(Q===i.FLOAT&&(it=i.R32F),Q===i.HALF_FLOAT&&(it=i.R16F),Q===i.UNSIGNED_BYTE&&(it=i.R8),Q===i.UNSIGNED_SHORT&&Ut&&(it=Ut.R16_EXT),Q===i.SHORT&&Ut&&(it=Ut.R16_SNORM_EXT)),S===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(it=i.R8UI),Q===i.UNSIGNED_SHORT&&(it=i.R16UI),Q===i.UNSIGNED_INT&&(it=i.R32UI),Q===i.BYTE&&(it=i.R8I),Q===i.SHORT&&(it=i.R16I),Q===i.INT&&(it=i.R32I)),S===i.RG&&(Q===i.FLOAT&&(it=i.RG32F),Q===i.HALF_FLOAT&&(it=i.RG16F),Q===i.UNSIGNED_BYTE&&(it=i.RG8),Q===i.UNSIGNED_SHORT&&Ut&&(it=Ut.RG16_EXT),Q===i.SHORT&&Ut&&(it=Ut.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(it=i.RG8UI),Q===i.UNSIGNED_SHORT&&(it=i.RG16UI),Q===i.UNSIGNED_INT&&(it=i.RG32UI),Q===i.BYTE&&(it=i.RG8I),Q===i.SHORT&&(it=i.RG16I),Q===i.INT&&(it=i.RG32I)),S===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(it=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(it=i.RGB16UI),Q===i.UNSIGNED_INT&&(it=i.RGB32UI),Q===i.BYTE&&(it=i.RGB8I),Q===i.SHORT&&(it=i.RGB16I),Q===i.INT&&(it=i.RGB32I)),S===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),Q===i.UNSIGNED_INT&&(it=i.RGBA32UI),Q===i.BYTE&&(it=i.RGBA8I),Q===i.SHORT&&(it=i.RGBA16I),Q===i.INT&&(it=i.RGBA32I)),S===i.RGB&&(Q===i.UNSIGNED_SHORT&&Ut&&(it=Ut.RGB16_EXT),Q===i.SHORT&&Ut&&(it=Ut.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),S===i.RGBA){let st=Ct?_r:Se.getTransfer(ht);Q===i.FLOAT&&(it=i.RGBA32F),Q===i.HALF_FLOAT&&(it=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(it=st===Ie?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&Ut&&(it=Ut.RGBA16_EXT),Q===i.SHORT&&Ut&&(it=Ut.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function M(P,S){let Q;return P?S===null||S===qn||S===ds?Q=i.DEPTH24_STENCIL8:S===Qe?Q=i.DEPTH32F_STENCIL8:S===qs&&(Q=i.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===qn||S===ds?Q=i.DEPTH_COMPONENT24:S===Qe?Q=i.DEPTH_COMPONENT32F:S===qs&&(Q=i.DEPTH_COMPONENT16),Q}function R(P,S){return I(P)===!0||P.isFramebufferTexture&&P.minFilter!==Be&&P.minFilter!==Oe?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function O(P){let S=new WeakRef(P);n.get(P).__ref=S,y.add(S),A.register(P,S,S)}function D(P){let S=n.get(P).__ref;S!==void 0&&(y.delete(S),A.unregister(S))}function B(P){z(P.target)}function q(P){V(P.target)}function z(P){P.removeEventListener("dispose",B),D(P),J(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&d.delete(P)}function V(P){P.removeEventListener("dispose",q),D(P),lt(P)}function j(){for(let P of y){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?V(S):z(S))}y.clear(),d.clear()}function J(P){let S=n.get(P);if(S.__webglInit===void 0)return;let Q=P.source,gt=m.get(Q);if(gt){let ht=gt[S.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&X(P),Object.keys(gt).length===0&&m.delete(Q)}n.remove(P)}function X(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let Q=P.source,gt=m.get(Q);delete gt[S.__cacheKey],o.memory.textures--}function lt(P){let S=n.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Q=P.depthTexture;if(Q&&Q.renderTarget===P&&z(Q),P.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(S.__webglFramebuffer[ht]))for(let Ct=0;Ct<S.__webglFramebuffer[ht].length;Ct++)i.deleteFramebuffer(S.__webglFramebuffer[ht][Ct]);else i.deleteFramebuffer(S.__webglFramebuffer[ht]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ht])}else{if(Array.isArray(S.__webglFramebuffer))for(let ht=0;ht<S.__webglFramebuffer.length;ht++)i.deleteFramebuffer(S.__webglFramebuffer[ht]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ht=0;ht<S.__webglColorRenderbuffer.length;ht++)S.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ht]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let gt=P.textures;for(let ht=0,Ct=gt.length;ht<Ct;ht++){let Ut=n.get(gt[ht]);Ut.__webglTexture&&(i.deleteTexture(Ut.__webglTexture),o.memory.textures--),n.remove(gt[ht])}n.remove(P)}let Z=0;function at(){Z=0}function At(){return Z}function Tt(P){Z=P}function Zt(){let P=Z;return P>=s.maxTextures&&oe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,P}function et(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function wt(P,S){let Q=n.get(P);if(P.isVideoTexture&&Fe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Q.__version!==P.version){let gt=P.image;if(gt===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{W(Q,P,S);return}}else P.isExternalTexture&&(Q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+S)}function Lt(P,S){let Q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){W(Q,P,S);return}else P.isExternalTexture&&(Q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+S)}function Yt(P,S){let Q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){W(Q,P,S);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+S)}function pt(P,S){let Q=n.get(P);if(P.version>0&&Q.__version!==P.version){ut(Q,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+S)}let Xt={[is]:i.REPEAT,[Dn]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},ye={[Be]:i.NEAREST,[Ya]:i.NEAREST_MIPMAP_NEAREST,[Xc]:i.NEAREST_MIPMAP_LINEAR,[Oe]:i.LINEAR,[ku]:i.LINEAR_MIPMAP_NEAREST,[Xi]:i.LINEAR_MIPMAP_LINEAR},jt={[Xu]:i.NEVER,[eh]:i.ALWAYS,[qu]:i.LESS,[$c]:i.LEQUAL,[Ku]:i.EQUAL,[th]:i.GEQUAL,[Qu]:i.GREATER,[Zu]:i.NOTEQUAL};function ce(P,S){let Q=S.magFilter,gt=S.minFilter;if(S.type===Qe&&S.format!==ni&&S.format!==li&&t.has("OES_texture_float_linear")===!1&&((Q!==Be||gt!==Be&&gt!==Ya)&&Ln("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=Be,gt=gt!==Be&&gt!==Oe&&S.mipmaps.length>0?Ya:Be),i.texParameteri(P,i.TEXTURE_WRAP_S,Xt[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Xt[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Xt[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ye[Q]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ye[gt]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,jt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Be||S.minFilter!==Xc&&S.minFilter!==Xi||S.type===Qe&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ue(P,S){let Q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",B),O(S));let gt=S.source,ht=m.get(gt);ht===void 0&&(ht={},m.set(gt,ht));let Ct=et(S);if(Ct!==P.__cacheKey){ht[Ct]===void 0&&(ht[Ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ht[Ct].usedTimes++;let Ut=ht[P.__cacheKey];Ut!==void 0&&(ht[P.__cacheKey].usedTimes--,Ut.usedTimes===0&&X(S)),P.__cacheKey=Ct,P.__webglTexture=ht[Ct].texture}return Q}function ft(P,S,Q){return Math.floor(Math.floor(P/Q)/S)}function Rt(P,S,Q,gt){let Ct=P.updateRanges;if(Ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,Q,gt,S.data);else{Ct.sort((Vt,N)=>Vt.start-N.start);let Ut=0;for(let Vt=1;Vt<Ct.length;Vt++){let N=Ct[Ut],$=Ct[Vt],vt=N.start+N.count,Et=ft($.start,S.width,4),Nt=ft(N.start,S.width,4);$.start<=vt+1&&Et===Nt&&ft($.start+$.count-1,S.width,4)===Et?N.count=Math.max(N.count,$.start+$.count-N.start):(++Ut,Ct[Ut]=$)}Ct.length=Ut+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),It=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Vt=0,N=Ct.length;Vt<N;Vt++){let $=Ct[Vt],vt=Math.floor($.start/4),Et=Math.ceil($.count/4),Nt=vt%S.width,Ot=Math.floor(vt/S.width),ie=Et,Mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ot),e.texSubImage2D(i.TEXTURE_2D,0,Nt,Ot,ie,Mt,Q,gt,S.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function W(P,S,Q){let gt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(gt=i.TEXTURE_3D);let ht=ue(P,S),Ct=S.source;e.bindTexture(gt,P.__webglTexture,i.TEXTURE0+Q);let Ut=n.get(Ct);if(Ct.version!==Ut.__version||ht===!0){if(e.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Mt=Se.getPrimaries(Se.workingColorSpace),pe=S.colorSpace===Ti?null:Se.getPrimaries(S.colorSpace),Qt=S.colorSpace===Ti||Mt===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let st=w(S.image,!1,s.maxTextureSize);st=Jt(S,st);let It=r.convert(S.format,S.colorSpace),Vt=r.convert(S.type),N=T(S.internalFormat,It,Vt,S.normalized,S.colorSpace,S.isVideoTexture);ce(gt,S);let $,vt=S.mipmaps,Et=S.isVideoTexture!==!0,Nt=Ut.__version===void 0||ht===!0,Ot=Ct.dataReady,ie=R(S,st);if(S.isDepthTexture)N=M(S.format===li,S.type),Nt&&(Et?e.texStorage2D(i.TEXTURE_2D,1,N,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,N,st.width,st.height,0,It,Vt,null));else if(S.isDataTexture)if(vt.length>0){Et&&Nt&&e.texStorage2D(i.TEXTURE_2D,ie,N,vt[0].width,vt[0].height);for(let Mt=0,pe=vt.length;Mt<pe;Mt++)$=vt[Mt],Et?Ot&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,$.width,$.height,It,Vt,$.data):e.texImage2D(i.TEXTURE_2D,Mt,N,$.width,$.height,0,It,Vt,$.data);S.generateMipmaps=!1}else Et?(Nt&&e.texStorage2D(i.TEXTURE_2D,ie,N,st.width,st.height),Ot&&Rt(S,st,It,Vt)):e.texImage2D(i.TEXTURE_2D,0,N,st.width,st.height,0,It,Vt,st.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Et&&Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,N,vt[0].width,vt[0].height,st.depth);for(let Mt=0,pe=vt.length;Mt<pe;Mt++)if($=vt[Mt],S.format!==Ze)if(It!==null)if(Et){if(Ot)if(S.layerUpdates.size>0){let Qt=ch($.width,$.height,S.format,S.type);for(let Bt of S.layerUpdates){let me=$.data.subarray(Bt*Qt/$.data.BYTES_PER_ELEMENT,(Bt+1)*Qt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,Bt,$.width,$.height,1,It,me)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,$.width,$.height,st.depth,It,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,N,$.width,$.height,st.depth,0,$.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?Ot&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,$.width,$.height,st.depth,It,Vt,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,N,$.width,$.height,st.depth,0,It,Vt,$.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Et&&Nt&&e.texStorage2D(i.TEXTURE_2D,ie,N,vt[0].width,vt[0].height);for(let Mt=0,pe=vt.length;Mt<pe;Mt++)$=vt[Mt],S.format!==Ze?It!==null?Et?Ot&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,$.width,$.height,It,$.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,N,$.width,$.height,0,$.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?Ot&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,$.width,$.height,It,Vt,$.data):e.texImage2D(i.TEXTURE_2D,Mt,N,$.width,$.height,0,It,Vt,$.data)}else if(S.isDataArrayTexture)if(Et){if(Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,N,st.width,st.height,st.depth),Ot)if(S.layerUpdates.size>0){let Mt=ch(st.width,st.height,S.format,S.type);for(let pe of S.layerUpdates){let Qt=st.data.subarray(pe*Mt/st.data.BYTES_PER_ELEMENT,(pe+1)*Mt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,st.width,st.height,1,It,Vt,Qt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,It,Vt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,st.width,st.height,st.depth,0,It,Vt,st.data);else if(S.isData3DTexture)Et?(Nt&&e.texStorage3D(i.TEXTURE_3D,ie,N,st.width,st.height,st.depth),Ot&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,It,Vt,st.data)):e.texImage3D(i.TEXTURE_3D,0,N,st.width,st.height,st.depth,0,It,Vt,st.data);else if(S.isFramebufferTexture){if(Nt)if(Et)e.texStorage2D(i.TEXTURE_2D,ie,N,st.width,st.height);else{let Mt=st.width,pe=st.height;for(let Qt=0;Qt<ie;Qt++)e.texImage2D(i.TEXTURE_2D,Qt,N,Mt,pe,0,It,Vt,null),Mt>>=1,pe>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Mt=i.canvas;if(Mt.getAttribute("content")!=="drawable"&&Mt.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==Mt){Mt.appendChild(st),d.add(S),Mt.onpaint=me=>{let ze=me.changedElements;for(let _n of d)ze.includes(_n.image)&&(_n.needsUpdate=!0)},Mt.requestPaint();return}let pe;try{pe=Mt.getElementImageDefaultSize(st)}catch(me){if(me.name!=="InvalidStateError")throw me;Mt.requestPaint();return}let Qt=Math.ceil(pe.width),Bt=Math.ceil(pe.height);if(Qt===0||Bt===0)return;(Nt||P.__width!==Qt||P.__height!==Bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Qt,Bt,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Qt,P.__height=Bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,st,{width:Qt,height:Bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(Et&&Nt){let Mt=le(vt[0]);e.texStorage2D(i.TEXTURE_2D,ie,N,Mt.width,Mt.height)}for(let Mt=0,pe=vt.length;Mt<pe;Mt++)$=vt[Mt],Et?Ot&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,It,Vt,$):e.texImage2D(i.TEXTURE_2D,Mt,N,It,Vt,$);S.generateMipmaps=!1}else if(Et){if(Nt){let Mt=le(st);e.texStorage2D(i.TEXTURE_2D,ie,N,Mt.width,Mt.height)}Ot&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,Vt,st)}else e.texImage2D(i.TEXTURE_2D,0,N,It,Vt,st);I(S)&&S.mipmapsAutoUpdate===!0&&_(gt),Ut.__version=Ct.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function ut(P,S,Q){if(S.image.length!==6)return;let gt=ue(P,S),ht=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Q);let Ct=n.get(ht);if(ht.version!==Ct.__version||gt===!0){e.activeTexture(i.TEXTURE0+Q);let Ut=Se.getPrimaries(Se.workingColorSpace),it=S.colorSpace===Ti?null:Se.getPrimaries(S.colorSpace),st=S.colorSpace===Ti||Ut===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let It=S.isCompressedTexture||S.image[0].isCompressedTexture,Vt=S.image[0]&&S.image[0].isDataTexture,N=[];for(let Bt=0;Bt<6;Bt++)!It&&!Vt?N[Bt]=w(S.image[Bt],!0,s.maxCubemapSize):N[Bt]=Vt?S.image[Bt].image:S.image[Bt],N[Bt]=Jt(S,N[Bt]);let $=N[0],vt=r.convert(S.format,S.colorSpace),Et=r.convert(S.type),Nt=T(S.internalFormat,vt,Et,S.normalized,S.colorSpace),Ot=S.isVideoTexture!==!0,ie=Ct.__version===void 0||gt===!0,Mt=ht.dataReady,pe=R(S,$);ce(i.TEXTURE_CUBE_MAP,S);let Qt;if(S.isDepthTexture){if(Nt=M(S.format===li,S.type),ie)if(Ot)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Nt,$.width,$.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Nt,$.width,$.height,0,vt,Et,null)}else if(It){Ot&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Nt,$.width,$.height);for(let Bt=0;Bt<6;Bt++){Qt=N[Bt].mipmaps;for(let me=0;me<Qt.length;me++){let ze=Qt[me];S.format!==Ze?vt!==null?Ot?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,me,0,0,ze.width,ze.height,vt,ze.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,me,Nt,ze.width,ze.height,0,ze.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,me,0,0,ze.width,ze.height,vt,Et,ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,me,Nt,ze.width,ze.height,0,vt,Et,ze.data)}}}else{if(Qt=S.mipmaps,Ot&&ie){Qt.length>0&&pe++;let Bt=le(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Nt,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(Vt){Ot?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,N[Bt].width,N[Bt].height,vt,Et,N[Bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Nt,N[Bt].width,N[Bt].height,0,vt,Et,N[Bt].data);for(let me=0;me<Qt.length;me++){let _n=Qt[me].image[Bt].image;Ot?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,me+1,0,0,_n.width,_n.height,vt,Et,_n.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,me+1,Nt,_n.width,_n.height,0,vt,Et,_n.data)}}else{Ot?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,vt,Et,N[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Nt,vt,Et,N[Bt]);for(let me=0;me<Qt.length;me++){let ze=Qt[me];Ot?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,me+1,0,0,vt,Et,ze.image[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,me+1,Nt,vt,Et,ze.image[Bt])}}}I(S)&&S.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Ct.__version=ht.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function ct(P,S,Q,gt,ht,Ct){let Ut=r.convert(Q.format,Q.colorSpace),it=r.convert(Q.type),st=T(Q.internalFormat,Ut,it,Q.normalized,Q.colorSpace),It=n.get(S),Vt=n.get(Q);if(Vt.__renderTarget=S,!It.__hasExternalTextures){let N=Math.max(1,S.width>>Ct),$=Math.max(1,S.height>>Ct);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,Ct,st,N,$,S.depth,0,Ut,it,null):e.texImage2D(ht,Ct,st,N,$,0,Ut,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),bt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,ht,Vt.__webglTexture,0,we(S)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,ht,Vt.__webglTexture,Ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(P,S,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let gt=S.depthTexture,ht=gt&&gt.isDepthTexture?gt.type:null,Ct=M(S.stencilBuffer,ht),Ut=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;bt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(S),Ct,S.width,S.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(S),Ct,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,P)}else{let gt=S.textures;for(let ht=0;ht<gt.length;ht++){let Ct=gt[ht],Ut=r.convert(Ct.format,Ct.colorSpace),it=r.convert(Ct.type),st=T(Ct.internalFormat,Ut,it,Ct.normalized,Ct.colorSpace);bt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(S),st,S.width,S.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(S),st,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,st,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(P,S,Q){let gt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=n.get(S.depthTexture);ht.__renderTarget=S;let Ct=gt?S.depthTexture.image[0]:S.depthTexture.image;(!ht.__webglTexture||Ct.width!==S.width||Ct.height!==S.height)&&(Ct.width=S.width,Ct.height=S.height,S.depthTexture.needsUpdate=!0),gt?pt(S.depthTexture,0):wt(S.depthTexture,0);let Ut=ht.__webglTexture,it=we(S),st=gt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,It=S.depthTexture.format===li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ni)bt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,st,Ut,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,It,st,Ut,0);else if(S.depthTexture.format===li)bt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,st,Ut,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,It,st,Ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kt(P){let S=n.get(P),Q=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let gt=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),gt){let ht=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,gt.removeEventListener("dispose",ht)};gt.addEventListener("dispose",ht),S.__depthDisposeCallback=ht}S.__boundDepthTexture=gt}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(Q)for(let gt=0;gt<6;gt++)St(S.__webglFramebuffer[gt],P,gt);else P.texture.mipmaps.length>0?St(S.__webglFramebuffer[0],P,0):St(S.__webglFramebuffer,P,0);else if(Q){S.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[gt]),S.__webglDepthbuffer[gt]===void 0)S.__webglDepthbuffer[gt]=i.createRenderbuffer(),Ht(S.__webglDepthbuffer[gt],P,!1);else{let ht=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=S.__webglDepthbuffer[gt];i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,Ct)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ht(S.__webglDepthbuffer,P,!1);else{let ht=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,Ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(P,S,Q){let gt=n.get(P);S!==void 0&&ct(gt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&Kt(P)}function ae(P){let S=P.texture,Q=n.get(P),gt=n.get(S);P.addEventListener("dispose",q),O(P);let ht=P.textures,Ct=P.isWebGLCubeRenderTarget===!0,Ut=ht.length>1;if(Ut||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=S.version,o.memory.textures++),Ct){Q.__webglFramebuffer=[];for(let it=0;it<6;it++)if(S.mipmaps.length>0){Q.__webglFramebuffer[it]=[];for(let st=0;st<S.mipmaps.length;st++)Q.__webglFramebuffer[it][st]=i.createFramebuffer()}else Q.__webglFramebuffer[it]=i.createFramebuffer()}else{if(S.mipmaps.length>0){Q.__webglFramebuffer=[];for(let it=0;it<S.mipmaps.length;it++)Q.__webglFramebuffer[it]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let it=0,st=ht.length;it<st;it++){let It=n.get(ht[it]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&bt(P)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let it=0;it<ht.length;it++){let st=ht[it];Q.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[it]);let It=r.convert(st.format,st.colorSpace),Vt=r.convert(st.type),N=T(st.internalFormat,It,Vt,st.normalized,st.colorSpace,P.isXRRenderTarget===!0),$=we(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,N,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,Q.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Ht(Q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),ce(i.TEXTURE_CUBE_MAP,S);for(let it=0;it<6;it++)if(S.mipmaps.length>0)for(let st=0;st<S.mipmaps.length;st++)ct(Q.__webglFramebuffer[it][st],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else ct(Q.__webglFramebuffer[it],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);I(S)?_(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Ut){for(let it=0,st=ht.length;it<st;it++){let It=ht[it],Vt=n.get(It),N=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Vt.__webglTexture),ce(N,It),ct(Q.__webglFramebuffer,P,It,i.COLOR_ATTACHMENT0+it,N,0),I(It)&&_(N)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(it=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,gt.__webglTexture),ce(it,S),S.mipmaps.length>0)for(let st=0;st<S.mipmaps.length;st++)ct(Q.__webglFramebuffer[st],P,S,i.COLOR_ATTACHMENT0,it,st);else ct(Q.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,it,0);I(S)?_(it):S.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Kt(P)}function L(P){let S=P.textures;for(let Q=0,gt=S.length;Q<gt;Q++){let ht=S[Q];if(I(ht)&&ht.mipmapsAutoUpdate===!0){let Ct=U(P),Ut=n.get(ht).__webglTexture;e.bindTexture(Ct,Ut),_(Ct),e.unbindTexture()}}}let Ee=[];function ne(P){if(P.samples>0){if(bt(P)===!1){let S=P.textures,Q=P.width,gt=P.height,ht=i.COLOR_BUFFER_BIT,Ct=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(P),it=S.length>1;if(it)for(let It=0;It<S.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let It=0;It<S.length;It++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[It]);let Vt=n.get(S[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Vt,0)}i.blitFramebuffer(0,0,Q,gt,0,0,Q,gt,ht,i.NEAREST),l===!0&&(Ee.length=0,Ee.push(i.COLOR_ATTACHMENT0+It),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ee.push(Ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let It=0;It<S.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[It]);let Vt=n.get(S[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,Vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function we(P){return Math.min(s.maxSamples,P.samples)}function bt(P){let S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Fe(P){let S=o.render.frame;u.get(P)!==S&&(u.set(P,S),P.update())}function Jt(P,S){let Q=P.colorSpace,gt=P.format,ht=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Q!==Rn&&Q!==Ti&&(Se.getTransfer(Q)===Ie?(gt!==Ze||ht!==Mn)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",Q)),S}function le(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Zt,this.resetTextureUnits=at,this.getTextureUnits=At,this.setTextureUnits=Tt,this.setTexture2D=wt,this.setTexture2DArray=Lt,this.setTexture3D=Yt,this.setTextureCube=pt,this.rebindTextures=qt,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=bt,this.dispose=j}function _v(i,t){function e(n,s=Ti){let r,o=Se.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qc)return i.BYTE;if(n===Kc)return i.SHORT;if(n===qs)return i.UNSIGNED_SHORT;if(n===Xa)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===Qe)return i.FLOAT;if(n===rn)return i.HALF_FLOAT;if(n===jc)return i.ALPHA;if(n===Jc)return i.RGB;if(n===Ze)return i.RGBA;if(n===ni)return i.DEPTH_COMPONENT;if(n===li)return i.DEPTH_STENCIL;if(n===bi)return i.RED;if(n===Qa)return i.RED_INTEGER;if(n===yn)return i.RG;if(n===Za)return i.RG_INTEGER;if(n===ja)return i.RGBA_INTEGER;if(n===eo||n===no||n===io||n===so)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ja||n===$a||n===tl||n===el)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===sl||n===rl||n===ol||n===ro||n===al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nl||n===il)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===rl)return r.COMPRESSED_R11_EAC;if(n===ol)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ro)return r.COMPRESSED_RG11_EAC;if(n===al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===vl||n===Ml||n===yl||n===Sl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ll)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ml)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===El||n===Al||n===wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===El)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_l||n===bl||n===oo||n===Tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tv=`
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

}`,Mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Or(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ri({vertexShader:bv,fragmentShader:Tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new Xe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yh=class extends ii{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,p=null,m=null,y=null,A=typeof XRWebGLBinding<"u",x=new Mh,v={},w=e.getContextAttributes(),I=null,_=null,U=[],T=[],M=new Pt,R=null,O=null,D=new un;D.viewport=new Ue;let B=new un;B.viewport=new Ue;let q=[D,B],z=new Wa,V=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let wt=U[et];return wt===void 0&&(wt=new Os,U[et]=wt),wt.getTargetRaySpace()},this.getControllerGrip=function(et){let wt=U[et];return wt===void 0&&(wt=new Os,U[et]=wt),wt.getGripSpace()},this.getHand=function(et){let wt=U[et];return wt===void 0&&(wt=new Os,U[et]=wt),wt.getHandSpace()};function J(et){let wt=T.indexOf(et.inputSource);if(wt===-1)return;let Lt=U[wt];Lt!==void 0&&(Lt.update(et.inputSource,et.frame,c||o),Lt.dispatchEvent({type:et.type,data:et.inputSource}))}function X(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",lt);for(let et=0;et<U.length;et++){let wt=T[et];wt!==null&&(T[et]=null,U[et].disconnect(wt))}V=null,j=null,x.reset();for(let et in v)delete v[et];if(t.setRenderTarget(I),m=null,p=null,d=null,s=null,_=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(M.width,M.height,!1),O!==null){let et=O.camera;et.fov=O.fov,et.zoom=O.zoom,et.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return d===null&&A&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",X),s.addEventListener("inputsourceschange",lt),w.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(M),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,Yt=null,pt=null;w.depth&&(pt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=w.stencil?li:ni,Yt=w.stencil?ds:qn);let Xt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(Xt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),_=new Cn(p.textureWidth,p.textureHeight,{format:Ze,type:Mn,depthTexture:new Ei(p.textureWidth,p.textureHeight,Yt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Lt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new Cn(m.framebufferWidth,m.framebufferHeight,{format:Ze,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function lt(et){for(let wt=0;wt<et.removed.length;wt++){let Lt=et.removed[wt],Yt=T.indexOf(Lt);Yt>=0&&(T[Yt]=null,U[Yt].disconnect(Lt))}for(let wt=0;wt<et.added.length;wt++){let Lt=et.added[wt],Yt=T.indexOf(Lt);if(Yt===-1){for(let Xt=0;Xt<U.length;Xt++)if(Xt>=T.length){T.push(Lt),Yt=Xt;break}else if(T[Xt]===null){T[Xt]=Lt,Yt=Xt;break}if(Yt===-1)break}let pt=U[Yt];pt&&pt.connect(Lt)}}function Z(et,wt){wt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(wt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let wt=et.near,Lt=et.far;x.texture!==null&&(x.depthNear>0&&(wt=x.depthNear),x.depthFar>0&&(Lt=x.depthFar)),z.near=B.near=D.near=wt,z.far=B.far=D.far=Lt,(V!==z.near||j!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),V=z.near,j=z.far),z.layers.mask=et.layers.mask|6,D.layers.mask=z.layers.mask&-5,B.layers.mask=z.layers.mask&-3;let Yt=et.parent,pt=z.cameras;Z(z,Yt);for(let Xt=0;Xt<pt.length;Xt++)Z(pt[Xt],Yt);z.projectionMatrix.copy(D.projectionMatrix),z.projectionMatrixInverse.copy(D.projectionMatrixInverse),O===null&&et.isPerspectiveCamera&&(O={camera:et,fov:et.fov,zoom:et.zoom}),at(et,z,Yt)};function at(et,wt,Lt){Lt===null?et.matrix.copy(wt.matrixWorld):(et.matrix.copy(Lt.matrixWorld),et.matrix.invert(),et.matrix.multiply(wt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(wt.projectionMatrix),et.projectionMatrixInverse.copy(wt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=xa*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(et){l=et,p!==null&&(p.fixedFoveation=et),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=et)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(z)},this.getCameraTexture=function(et){return v[et]};let At=null;function Tt(et,wt){if(u=wt.getViewerPose(c||o),y=wt,u!==null){let Lt=u.views;m!==null&&(t.setRenderTargetFramebuffer(_,m.framebuffer),t.setRenderTarget(_));let Yt=!1;Lt.length!==z.cameras.length&&(z.cameras.length=0,Yt=!0);for(let jt=0;jt<Lt.length;jt++){let ce=Lt[jt],ue=null;if(m!==null)ue=m.getViewport(ce);else{let Rt=d.getViewSubImage(p,ce);ue=Rt.viewport,jt===0&&(t.setRenderTargetTextures(_,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(_))}let ft=q[jt];ft===void 0&&(ft=new un,ft.layers.enable(jt),ft.viewport=new Ue,q[jt]=ft),ft.matrix.fromArray(ce.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(ce.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(ue.x,ue.y,ue.width,ue.height),jt===0&&(z.matrix.copy(ft.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Yt===!0&&z.cameras.push(ft)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){d=n.getBinding();let jt=d.getDepthInformation(Lt[0]);jt&&jt.isValid&&jt.texture&&x.init(jt,s.renderState)}if(pt&&pt.includes("camera-access")&&A){t.state.unbindTexture(),d=n.getBinding();for(let jt=0;jt<Lt.length;jt++){let ce=Lt[jt].camera;if(ce){let ue=v[ce];ue||(ue=new Or,v[ce]=ue);let ft=d.getCameraImage(ce);ue.sourceTexture=ft}}}}for(let Lt=0;Lt<U.length;Lt++){let Yt=T[Lt],pt=U[Lt];Yt!==null&&pt!==void 0&&pt.update(Yt,wt,c||o)}At&&At(et,wt),wt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:wt}),y=null}let Zt=new Ff;Zt.setAnimationLoop(Tt),this.setAnimationLoop=function(et){At=et},this.dispose=function(){}}},Rv=new Te,kf=new he;kf.set(-1,0,0,0,1,0,0,0,1);function Cv(i,t){function e(x,v){x.matrixAutoUpdate===!0&&x.updateMatrix(),v.value.copy(x.matrix)}function n(x,v){v.color.getRGB(x.fogColor.value,oh(i)),v.isFog?(x.fogNear.value=v.near,x.fogFar.value=v.far):v.isFogExp2&&(x.fogDensity.value=v.density)}function s(x,v,w,I,_){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(x,v):v.isMeshLambertMaterial?(r(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(x,v),d(x,v)):v.isMeshPhongMaterial?(r(x,v),u(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(x,v),p(x,v),v.isMeshPhysicalMaterial&&m(x,v,_)):v.isMeshMatcapMaterial?(r(x,v),y(x,v)):v.isMeshDepthMaterial?r(x,v):v.isMeshDistanceMaterial?(r(x,v),A(x,v)):v.isMeshNormalMaterial?r(x,v):v.isLineBasicMaterial?(o(x,v),v.isLineDashedMaterial&&a(x,v)):v.isPointsMaterial?l(x,v,w,I):v.isSpriteMaterial?c(x,v):v.isShadowMaterial?(x.color.value.copy(v.color),x.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(x,v){x.opacity.value=v.opacity,v.color&&x.diffuse.value.copy(v.color),v.emissive&&x.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(x.map.value=v.map,e(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,e(v.alphaMap,x.alphaMapTransform)),v.bumpMap&&(x.bumpMap.value=v.bumpMap,e(v.bumpMap,x.bumpMapTransform),x.bumpScale.value=v.bumpScale,v.side===dn&&(x.bumpScale.value*=-1)),v.normalMap&&(x.normalMap.value=v.normalMap,e(v.normalMap,x.normalMapTransform),x.normalScale.value.copy(v.normalScale),v.side===dn&&x.normalScale.value.negate()),v.displacementMap&&(x.displacementMap.value=v.displacementMap,e(v.displacementMap,x.displacementMapTransform),x.displacementScale.value=v.displacementScale,x.displacementBias.value=v.displacementBias),v.emissiveMap&&(x.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,x.emissiveMapTransform)),v.specularMap&&(x.specularMap.value=v.specularMap,e(v.specularMap,x.specularMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest);let w=t.get(v),I=w.envMap,_=w.envMapRotation;I&&(x.envMap.value=I,x.envMapRotation.value.setFromMatrix4(Rv.makeRotationFromEuler(_)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(kf),x.reflectivity.value=v.reflectivity,x.ior.value=v.ior,x.refractionRatio.value=v.refractionRatio),v.lightMap&&(x.lightMap.value=v.lightMap,x.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,x.lightMapTransform)),v.aoMap&&(x.aoMap.value=v.aoMap,x.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,x.aoMapTransform))}function o(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,v.map&&(x.map.value=v.map,e(v.map,x.mapTransform))}function a(x,v){x.dashSize.value=v.dashSize,x.totalSize.value=v.dashSize+v.gapSize,x.scale.value=v.scale}function l(x,v,w,I){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.size.value=v.size*w,x.scale.value=I*.5,v.map&&(x.map.value=v.map,e(v.map,x.uvTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,e(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function c(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.rotation.value=v.rotation,v.map&&(x.map.value=v.map,e(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,e(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function u(x,v){x.specular.value.copy(v.specular),x.shininess.value=Math.max(v.shininess,1e-4)}function d(x,v){v.gradientMap&&(x.gradientMap.value=v.gradientMap)}function p(x,v){x.metalness.value=v.metalness,v.metalnessMap&&(x.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,x.metalnessMapTransform)),x.roughness.value=v.roughness,v.roughnessMap&&(x.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,x.roughnessMapTransform)),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)}function m(x,v,w){x.ior.value=v.ior,v.diffuseRoughness>0&&(x.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=v.diffuseRoughnessMap,e(v.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),v.sheen>0&&(x.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),x.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(x.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,x.sheenColorMapTransform)),v.sheenRoughnessMap&&(x.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,x.sheenRoughnessMapTransform))),v.clearcoat>0&&(x.clearcoat.value=v.clearcoat,x.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(x.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,x.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(x.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===dn&&x.clearcoatNormalScale.value.negate())),v.dispersion>0&&(x.dispersion.value=v.dispersion),v.retroreflectivity>0&&(x.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(x.iridescence.value=v.iridescence,x.iridescenceIOR.value=v.iridescenceIOR,x.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(x.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,x.iridescenceMapTransform)),v.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),v.transmission>0&&(x.transmission.value=v.transmission,x.transmissionSamplerMap.value=w.texture,x.transmissionSamplerSize.value.set(w.width,w.height),v.transmissionMap&&(x.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,x.transmissionMapTransform)),x.thickness.value=v.thickness,v.thicknessMap&&(x.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=v.attenuationDistance,x.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(x.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(x.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=v.specularIntensity,x.specularColor.value.copy(v.specularColor),v.specularColorMap&&(x.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,x.specularColorMapTransform)),v.specularIntensityMap&&(x.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,x.specularIntensityMapTransform))}function y(x,v){v.matcap&&(x.matcap.value=v.matcap)}function A(x,v){let w=t.get(v).light;x.referencePosition.value.setFromMatrixPosition(w.matrixWorld),x.nearDistance.value=w.shadow.camera.near,x.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Iv(i,t,e,n){let s={},r={};function o(w,I){let _=I.program;n.uniformBlockBinding(w,_,s[w.id])}function a(w,I){let _=s[w.id];_===void 0&&(y(w),_=l(w),s[w.id]=_,w.addEventListener("dispose",x));let U=I.program;n.updateUBOMapping(w,U);let T=t.render.frame;r[w.id]!==T&&(c(w),r[w.id]=T)}function l(w){let I=i.createBuffer(),_=w.__size,U=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,_,U),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(w){let I=s[w.id],_=w.uniforms,U=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let T=0,M=_.length;T<M;T++){let R=_[T];if(Array.isArray(R))for(let O=0,D=R.length;O<D;O++)u(R[O],T,O,U);else u(R,T,0,U)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(w,I,_,U){if(p(w,I,_,U)===!0){let T=w.__offset,M=w.value;if(Array.isArray(M)){let R=0;for(let O=0;O<M.length;O++){let D=M[O],B=A(D,!0);d(D,w.__data,R),R+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else d(M,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,w.__data)}}function d(w,I,_){typeof w=="number"||typeof w=="boolean"?I[_]=w:w.isMatrix3?(I[_]=w.elements[0],I[_+1]=w.elements[1],I[_+2]=w.elements[2],I[_+3]=0,I[_+4]=w.elements[3],I[_+5]=w.elements[4],I[_+6]=w.elements[5],I[_+7]=0,I[_+8]=w.elements[6],I[_+9]=w.elements[7],I[_+10]=w.elements[8],I[_+11]=0):ArrayBuffer.isView(w)?I.set(w.subarray(0,I.length-_),_):w.toArray(I,_)}function p(w,I,_,U){let T=w.value,M=I+"_"+_;if(Array.isArray(T)){U[M]===void 0&&(U[M]=[]);let R=U[M],O=!1;for(let D=0;D<T.length;D++)m(T[D],R,D)===!0&&(O=!0);return O}return m(T,U,M)}function m(w,I,_){if(I[_]===void 0)return typeof w=="number"||typeof w=="boolean"?I[_]=w:ArrayBuffer.isView(w)?I[_]=w.slice():I[_]=w.clone(),!0;{let U=I[_];if(typeof w=="number"||typeof w=="boolean"){if(U!==w)return I[_]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(U.equals(w)===!1)return U.copy(w),!0}}return!1}function y(w){let I=w.uniforms,_=0,U=16;for(let M=0,R=I.length;M<R;M++){let O=Array.isArray(I[M])?I[M]:[I[M]];for(let D=0,B=O.length;D<B;D++){let q=O[D],z=Array.isArray(q.value)?q.value:[q.value],V=Array.isArray(I[M])||Array.isArray(q.value),j=_;for(let X=0,lt=z.length;X<lt;X++){let Z=z[X],at=A(Z,V),At=_%U,Tt=At%at.boundary,Zt=At+Tt;_+=Tt,Zt!==0&&U-Zt<at.storage&&(_+=U-Zt),X===0&&(j=_),_+=at.storage}let J=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new J((_-j)/Float32Array.BYTES_PER_ELEMENT),q.__offset=j}}let T=_%U;return T>0&&(_+=U-T),w.__size=_,w.__cache={},this}function A(w,I){let _={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(_.boundary=4,_.storage=4):w.isVector2?(_.boundary=8,_.storage=8):w.isVector3||w.isColor?(_.boundary=16,_.storage=12):w.isVector4?(_.boundary=16,_.storage=16):w.isMatrix3?(_.boundary=16,_.storage=48):w.isMatrix4?(_.boundary=16,_.storage=64):w.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(_.boundary=16,_.storage=w.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",w),I===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function x(w){let I=w.target;I.removeEventListener("dispose",x),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function v(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:o,update:a,dispose:v}}var Pv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ci=null;function Fv(){return ci===null&&(ci=new ss(Pv,16,16,yn,rn),ci.name="DFG_LUT",ci.minFilter=Oe,ci.magFilter=Oe,ci.wrapS=Dn,ci.wrapT=Dn,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}var Dl=class{constructor(t={}){let{canvas:e=Ju(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:m=Mn}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=o;let A=m,x=new Set([ja,Za,Qa]),v=new Set([Mn,qn,qs,ds,qa,Ka]),w=new Uint32Array(4),I=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},U=null,T=null,M=[],R=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,B=!1,q=null,z=null,V=null,j=null;this._outputColorSpace=Ke;let J=0,X=0,lt=null,Z=-1,at=null,At=new Ue,Tt=new Ue,Zt=null,et=new fe(0),wt=0,Lt=e.width,Yt=e.height,pt=1,Xt=null,ye=null,jt=new Ue(0,0,Lt,Yt),ce=new Ue(0,0,Lt,Yt),ue=!1,ft=new zi,Rt=new Ea,W=!1,ut=!1,ct=new Te,Ht=new k,St=new Ue,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function ae(){return lt===null?pt:1}let L=n;function Ee(h,g){return e.getContext(h,g)}let ne,we,bt,Fe,Jt,le,P,S,Q,gt,ht,Ct,Ut,it,st,It,Vt,N,$,vt,Et,Nt,Ot;try{let h={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",pe,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),L===null){let g="webgl2";if(L=Ee(g,h),L===null)throw Ee(g)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(h){throw e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),re("WebGLRenderer: "+h.message),h}function ie(){ne=new V0(L),ne.init(),Et=new _v(L,ne),we=new F0(L,ne,t,Et),bt=new Av(L,ne),we.reversedDepthBuffer&&p&&bt.buffers.depth.setReversed(!0),z=L.createFramebuffer(),V=L.createFramebuffer(),j=L.createFramebuffer(),Fe=new X0(L),Jt=new cv,le=new wv(L,ne,bt,Jt,we,Et,Fe),P=new k0(D),S=new Yp(L),Nt=new I0(L,S),Q=new W0(L,S,Fe,Nt),gt=new K0(L,Q,S,Nt,Fe),N=new q0(L,we,le),st=new U0(Jt),ht=new lv(D,P,ne,we,Nt,st),Ct=new Cv(D,Jt),Ut=new uv,it=new xv(ne),Vt=new C0(D,P,bt,gt,y,l),It=new Ev(D,gt,we),Ot=new Iv(L,Fe,we,bt),$=new P0(L,ne,Fe),vt=new Y0(L,ne,Fe),Fe.programs=ht.programs,D.capabilities=we,D.extensions=ne,D.properties=Jt,D.renderLists=Ut,D.shadowMap=It,D.state=bt,D.info=Fe}A!==Mn&&(O=new Z0(A,e.width,e.height,a,s,r));let Mt=new yh(D,L);this.xr=Mt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let h=ne.get("WEBGL_lose_context");h&&h.loseContext()},this.forceContextRestore=function(){let h=ne.get("WEBGL_lose_context");h&&h.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(h){h===void 0||h===pt||(pt=h,this.setSize(Lt,Yt,!1))},this.getSize=function(h){return h.set(Lt,Yt)},this.setSize=function(h,g,E=!0){if(Mt.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=h,Yt=g,e.width=Math.floor(h*pt),e.height=Math.floor(g*pt),E===!0&&(e.style.width=h+"px",e.style.height=g+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,h,g)},this.getDrawingBufferSize=function(h){return h.set(Lt*pt,Yt*pt).floor()},this.setDrawingBufferSize=function(h,g,E){Lt=h,Yt=g,pt=E,e.width=Math.floor(h*E),e.height=Math.floor(g*E),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,h,g)},this.setEffects=function(h){if(A===Mn){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(h){for(let g=0;g<h.length;g++)if(h[g].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(h||[])},this.getCurrentViewport=function(h){return h.copy(At)},this.getViewport=function(h){return h.copy(jt)},this.setViewport=function(h,g,E,b){h.isVector4?jt.set(h.x,h.y,h.z,h.w):jt.set(h,g,E,b),bt.viewport(At.copy(jt).multiplyScalar(ae()).round())},this.getScissor=function(h){return h.copy(ce)},this.setScissor=function(h,g,E,b){h.isVector4?ce.set(h.x,h.y,h.z,h.w):ce.set(h,g,E,b),bt.scissor(Tt.copy(ce).multiplyScalar(ae()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(h){bt.setScissorTest(ue=h)},this.setOpaqueSort=function(h){Xt=h},this.setTransparentSort=function(h){ye=h},this.getClearColor=function(h){return h.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(h=!0,g=!0,E=!0){let b=0;if(h){let F=!1;if(lt!==null){let C=lt.texture.format;F=x.has(C)}if(F){let C=lt.texture.type,Y=v.has(C),G=Vt.getClearColor(),H=Vt.getClearAlpha(),K=G.r,rt=G.g,tt=G.b;Y?(w[0]=K,w[1]=rt,w[2]=tt,w[3]=H,L.clearBufferuiv(L.COLOR,0,w)):(I[0]=K,I[1]=rt,I[2]=tt,I[3]=H,L.clearBufferiv(L.COLOR,0,I))}else b|=L.COLOR_BUFFER_BIT}g&&(b|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),E&&(b|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b!==0&&L.clear(b)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(h){h.setRenderer(this),q=h},this.dispose=function(){e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),O!==null&&O.dispose(),Vt.dispose(),Ut.dispose(),it.dispose(),le.dispose(),Jt.dispose(),P.dispose(),gt.dispose(),Q.dispose(),Nt.dispose(),Ot.dispose(),ht.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",ur),Mt.removeEventListener("sessionend",Ao),ui.stop()};function pe(h){h.preventDefault(),ih("WebGLRenderer: Context Lost."),B=!0}function Qt(){ih("WebGLRenderer: Context Restored."),B=!1;let h=Fe.autoReset,g=It.enabled,E=It.autoUpdate,b=It.needsUpdate,F=It.type;ie(),Fe.autoReset=h,It.enabled=g,It.autoUpdate=E,It.needsUpdate=b,It.type=F}function Bt(h){re("WebGLRenderer: A WebGL context could not be created. Reason: ",h.statusMessage)}function me(h){let g=h.target;g.removeEventListener("dispose",me),ze(g)}function ze(h){_n(h),Jt.remove(h)}function _n(h){let g=Jt.get(h).programs;g!==void 0&&(g.forEach(function(E){ht.releaseProgram(E)}),(h.isShaderMaterial||h.isNodeMaterial)&&ht.releaseShaderCache(h))}this.renderBufferDirect=function(h,g,E,b,F,C){g===null&&(g=Kt);let Y=F.isMesh&&F.matrixWorld.determinantAffine()<0,G=Ro(h,g,E,b,F);bt.setMaterial(b,Y);let H=E.index,K=1;if(b.wireframe===!0){if(H=Q.getWireframeAttribute(E),H===void 0)return;K=2}let rt=E.drawRange,tt=E.attributes.position,nt=rt.start*K,mt=(rt.start+rt.count)*K;C!==null&&(nt=Math.max(nt,C.start*K),mt=Math.min(mt,(C.start+C.count)*K)),H!==null?(nt=Math.max(nt,0),mt=Math.min(mt,H.count)):tt!=null&&(nt=Math.max(nt,0),mt=Math.min(mt,tt.count));let xt=mt-nt;if(xt<0||xt===1/0)return;Nt.setup(F,b,G,E,H);let yt,Ft=$;if(H!==null&&(yt=S.get(H),Ft=vt,Ft.setIndex(yt)),F.isMesh)b.wireframe===!0?(bt.setLineWidth(b.wireframeLinewidth*ae()),Ft.setMode(L.LINES)):Ft.setMode(L.TRIANGLES);else if(F.isLine){let $t=b.linewidth;$t===void 0&&($t=1),bt.setLineWidth($t*ae()),F.isLineSegments?Ft.setMode(L.LINES):F.isLineLoop?Ft.setMode(L.LINE_LOOP):Ft.setMode(L.LINE_STRIP)}else F.isPoints?Ft.setMode(L.POINTS):F.isSprite&&Ft.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))Ft.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let $t=F._multiDrawStarts,dt=F._multiDrawCounts,se=F._multiDrawCount,_t=H?S.get(H).bytesPerElement:1,Gt=Jt.get(b).currentProgram.getUniforms();for(let zt=0;zt<se;zt++)Gt.setValue(L,"_gl_DrawID",zt),Ft.render($t[zt]/_t,dt[zt])}else if(F.isInstancedMesh)Ft.renderInstances(nt,xt,F.count);else if(E.isInstancedBufferGeometry){let $t=E._maxInstanceCount!==void 0?E._maxInstanceCount:1/0,dt=Math.min(E.instanceCount,$t);Ft.renderInstances(nt,xt,dt)}else Ft.render(nt,xt)};function Eo(h,g,E,b){q!==null&&h.isNodeMaterial&&q.setObject(b,h),W===!0&&st.setState(h,E,!1),h.transparent===!0&&h.side===oi&&h.forceSinglePass===!1?(h.side=dn,h.needsUpdate=!0,jn(h,g,b),h.side=Wi,h.needsUpdate=!0,jn(h,g,b),h.side=oi):jn(h,g,b)}this.compile=function(h,g,E=null){E===null&&(E=h),q!==null&&q.renderStart(h,g,E),T=it.get(E),T.init(g),R.push(T),E.traverseVisible(function(F){F.isLight&&F.layers.test(g.layers)&&(T.pushLight(F),F.castShadow&&T.pushShadow(F))}),h!==E&&h.traverseVisible(function(F){F.isLight&&F.layers.test(g.layers)&&(T.pushLight(F),F.castShadow&&T.pushShadow(F))}),T.setupLights(),q!==null&&q.updateLights(T.state.lightsArray),ut=this.localClippingEnabled,W=st.init(this.clippingPlanes,ut),W===!0&&st.setGlobalState(this.clippingPlanes,g),q!==null&&It.render(T.state.shadowsArray,E,g);let b=new Set;return h.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let C=F.material;if(C)if(Array.isArray(C))for(let Y=0;Y<C.length;Y++){let G=C[Y];Eo(G,E,g,F),b.add(G)}else Eo(C,E,g,F),b.add(C)}),T=R.pop(),q!==null&&q.renderEnd(),b},this.compileAsync=function(h,g,E=null){let b=this.compile(h,g,E);return new Promise(F=>{function C(){if(b.forEach(function(Y){let H=Jt.get(Y).currentProgram;(H===void 0||H.isReady())&&b.delete(Y)}),b.size===0){F(h);return}setTimeout(C,10)}ne.get("KHR_parallel_shader_compile")!==null?C():setTimeout(C,10)})};let hr=null;function Xl(h){hr&&hr(h)}function ur(){ui.stop()}function Ao(){ui.start()}let ui=new Ff;ui.setAnimationLoop(Xl),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(h){hr=h,Mt.setAnimationLoop(h),h===null?ui.stop():ui.start()},Mt.addEventListener("sessionstart",ur),Mt.addEventListener("sessionend",Ao),this.render=function(h,g){if(g!==void 0&&g.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;q!==null&&q.renderStart(h,g);let E=Mt.enabled===!0&&Mt.isPresenting===!0,b=O!==null&&(lt===null||E)&&O.begin(D,lt);if(h.matrixWorldAutoUpdate===!0&&h.updateMatrixWorld(),g.parent===null&&g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(g),g=Mt.getCamera()),h.isScene===!0&&h.onBeforeRender(D,h,g,lt),T=it.get(h,R.length),T.init(g),T.state.textureUnits=le.getTextureUnits(),R.push(T),ct.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),g.isArrayCamera?Rt.setFromArrayCamera(g):ft.setFromProjectionMatrix(ct,Nn,g.reversedDepth),ut=this.localClippingEnabled,W=st.init(this.clippingPlanes,ut),U=Ut.get(h,M.length),U.init(),M.push(U),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Y=D.xr.getDepthSensingMesh();Y!==null&&fr(Y,g,-1/0,D.sortObjects)}fr(h,g,0,D.sortObjects),U.finish(),q!==null&&q.updateLights(T.state.lightsArray),D.sortObjects===!0&&U.sort(Xt,ye),qt=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,qt&&Vt.addToRenderList(U,h),this.info.autoReset===!0&&this.info.reset(),W===!0&&st.beginShadows();let F=T.state.shadowsArray;if(It.render(F,h,g),W===!0&&st.endShadows(),(b&&O.hasRenderPass())===!1){let Y=U.opaque,G=U.transmissive;if(T.setupLights(),g.isArrayCamera){let H=g.cameras;if(G.length>0)for(let K=0,rt=H.length;K<rt;K++){let tt=H[K];wo(Y,G,h,tt)}qt&&Vt.render(h);for(let K=0,rt=H.length;K<rt;K++){let tt=H[K];dr(U,h,tt,tt.viewport)}}else G.length>0&&wo(Y,G,h,g),qt&&Vt.render(h),dr(U,h,g)}lt!==null&&X===0&&(le.updateMultisampleRenderTarget(lt),le.updateRenderTargetMipmap(lt)),b&&O.end(D),h.isScene===!0&&h.onAfterRender(D,h,g),Nt.resetDefaultState(),Z=-1,at=null,R.pop(),R.length>0?(T=R[R.length-1],le.setTextureUnits(T.state.textureUnits),W===!0&&st.setGlobalState(D.clippingPlanes,T.state.camera)):T=null,M.pop(),M.length>0?U=M[M.length-1]:U=null,q!==null&&q.renderEnd()};function fr(h,g,E,b){if(h.visible===!1)return;if(h.layers.test(g.layers)){if(h.isGroup)E=h.renderOrder;else if(h.isLOD)h.autoUpdate===!0&&h.update(g);else if(h.isLight)T.pushLight(h),h.castShadow&&T.pushShadow(h);else if(h.isSprite){let Y=g.isArrayCamera?Rt:ft;if(!h.frustumCulled||h.intersectsFrustum(Y)){b&&St.setFromMatrixPosition(h.matrixWorld).applyMatrix4(ct);let G=gt.update(h),H=h.material;H.visible&&U.push(h,G,H,E,St.z,null,g)}}else if(h.isMesh||h.isLine||h.isPoints){let Y=g.isArrayCamera?Rt:ft;if(!h.frustumCulled||h.intersectsFrustum(Y)){let G=gt.update(h),H=h.material;if(b&&(h.boundingSphere!==void 0?(h.boundingSphere===null&&h.computeBoundingSphere(),St.copy(h.boundingSphere.center)):(G.boundingSphere===null&&G.computeBoundingSphere(),St.copy(G.boundingSphere.center)),St.applyMatrix4(h.matrixWorld).applyMatrix4(ct)),Array.isArray(H)){let K=G.groups;for(let rt=0,tt=K.length;rt<tt;rt++){let nt=K[rt],mt=H[nt.materialIndex];mt&&mt.visible&&U.push(h,G,mt,E,St.z,nt,g)}}else H.visible&&U.push(h,G,H,E,St.z,null,g)}}}let C=h.children;for(let Y=0,G=C.length;Y<G;Y++)fr(C[Y],g,E,b)}function dr(h,g,E,b){let{opaque:F,transmissive:C,transparent:Y}=h;T.setupLightsView(E),W===!0&&st.setGlobalState(D.clippingPlanes,E),b&&bt.viewport(At.copy(b)),F.length>0&&Qi(F,g,E),C.length>0&&Qi(C,g,E),Y.length>0&&Qi(Y,g,E),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function wo(h,g,E,b){if((E.isScene===!0?E.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[b.id]===void 0){let nt=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[b.id]=new Cn(1,1,{generateMipmaps:!0,type:nt?rn:Mn,minFilter:Xi,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let C=T.state.transmissionRenderTarget[b.id],Y=b.viewport||At;C.setSize(Y.z*D.transmissionResolutionScale,Y.w*D.transmissionResolutionScale);let G=D.getRenderTarget(),H=D.getActiveCubeFace(),K=D.getActiveMipmapLevel();D.setRenderTarget(C),D.getClearColor(et),wt=D.getClearAlpha(),wt<1&&D.setClearColor(16777215,.5),D.clear(),qt&&Vt.render(E);let rt=D.toneMapping;D.toneMapping=ai;let tt=b.viewport;if(b.viewport!==void 0&&(b.viewport=void 0),T.setupLightsView(b),W===!0&&st.setGlobalState(D.clippingPlanes,b),Qi(h,E,b),le.updateMultisampleRenderTarget(C),le.updateRenderTargetMipmap(C),ne.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let mt=0,xt=g.length;mt<xt;mt++){let yt=g[mt],{object:Ft,geometry:$t,material:dt,group:se}=yt;if(dt.side===oi&&Ft.layers.test(b.layers)){let _t=dt.side;dt.side=dn,dt.needsUpdate=!0,_o(Ft,E,b,$t,dt,se),dt.side=_t,dt.needsUpdate=!0,nt=!0}}nt===!0&&(le.updateMultisampleRenderTarget(C),le.updateRenderTargetMipmap(C))}D.setRenderTarget(G,H,K),D.setClearColor(et,wt),tt!==void 0&&(b.viewport=tt),D.toneMapping=rt}function Qi(h,g,E){let b=g.isScene===!0?g.overrideMaterial:null;for(let F=0,C=h.length;F<C;F++){let Y=h[F],{object:G,geometry:H,group:K}=Y,rt=Y.material;rt.allowOverride===!0&&b!==null&&(rt=b),G.layers.test(E.layers)&&_o(G,g,E,H,rt,K)}}function _o(h,g,E,b,F,C){q!==null&&F.isNodeMaterial&&q.setObject(h,F),h.onBeforeRender(D,g,E,b,F,C),h.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,h.matrixWorld),h.normalMatrix.getNormalMatrix(h.modelViewMatrix),F.onBeforeRender(D,g,E,b,h,C),F.transparent===!0&&F.side===oi&&F.forceSinglePass===!1?(F.side=dn,F.needsUpdate=!0,D.renderBufferDirect(E,g,b,F,h,C),F.side=Wi,F.needsUpdate=!0,D.renderBufferDirect(E,g,b,F,h,C),F.side=oi):D.renderBufferDirect(E,g,b,F,h,C),h.onAfterRender(D,g,E,b,F,C)}function bo(h){let g=0;for(let E of h)E.texture!==null&&g++;return g}function jn(h,g,E){g.isScene!==!0&&(g=Kt);let b=Jt.get(h),F=T.state.lights,C=T.state.shadowsArray,Y=F.state.version,G=ht.getParameters(h,F.state,C,g,E,T.state.lightProbeGridArray),H=ht.getProgramCacheKey(G),K=b.programs;b.environment=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?g.environment:null,b.fog=g.fog;let rt=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap;b.envMap=P.get(h.envMap||b.environment,rt),b.envMapRotation=b.environment!==null&&h.envMap===null?g.environmentRotation:h.envMapRotation,K===void 0&&(h.addEventListener("dispose",me),K=new Map,b.programs=K,b.programVariants=new Map);let tt=K.get(H);if(tt!==void 0){if(b.currentProgram===tt&&b.lightsStateVersion===Y)return Zi(h,G),tt}else G.uniforms=ht.getUniforms(h),q!==null&&h.isNodeMaterial&&q.build(h,E,G),h.onBeforeCompile(G,D),tt=ht.acquireProgram(G,H),K.set(H,tt),b.uniforms=G.uniforms;let nt=b.uniforms;return(!h.isShaderMaterial&&!h.isRawShaderMaterial||h.clipping===!0)&&(nt.clippingPlanes=st.uniform),Zi(h,G),b.needsLights=gn(h),b.lightsStateVersion=Y,b.needsLights&&(nt.ambientLightColor.value=F.state.ambient,nt.sunLights.value=F.state.sun,nt.sunLightShadows.value=F.state.sunShadow,nt.directionalLights.value=F.state.directional,nt.directionalLightShadows.value=F.state.directionalShadow,nt.spotLights.value=F.state.spot,nt.spotLightShadows.value=F.state.spotShadow,nt.rectAreaLights.value=F.state.rectArea,nt.ltc_1.value=F.state.rectAreaLTC1,nt.ltc_2.value=F.state.rectAreaLTC2,nt.pointLights.value=F.state.point,nt.pointLightShadows.value=F.state.pointShadow,nt.hemisphereLights.value=F.state.hemi,nt.sunShadowMatrix.value=F.state.sunShadowMatrix,nt.sunShadowCascade.value=F.state.sunShadowCascade,nt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,nt.spotLightMatrix.value=F.state.spotLightMatrix,nt.spotLightMap.value=F.state.spotLightMap,nt.pointShadowMatrix.value=F.state.pointShadowMatrix),b.numLightProbeGrids=bo(T.state.lightProbeGridArray),b.currentProgram=tt,b.uniformsList=null,tt}function gs(h,g,E,b,F){let C=Jt.get(h),Y=C.currentProgram.id+","+b+","+F,G=C.programVariants.get(Y);return G===void 0?(G=jn(h,g,E),C.programVariants.set(Y,G)):(C.currentProgram=G,C.uniformsList=null,C.outputColorSpace=b,C.toneMapping=F),G}function To(h){if(h.uniformsList===null){let g=h.currentProgram.getUniforms();h.uniformsList=Qs.seqWithValue(g.seq,h.uniforms)}return h.uniformsList}function Zi(h,g){let E=Jt.get(h);E.outputColorSpace=g.outputColorSpace,E.batching=g.batching,E.batchingColor=g.batchingColor,E.instancing=g.instancing,E.instancingColor=g.instancingColor,E.instancingMorph=g.instancingMorph,E.skinning=g.skinning,E.morphTargets=g.morphTargets,E.morphNormals=g.morphNormals,E.morphColors=g.morphColors,E.morphTargetsCount=g.morphTargetsCount,E.numClippingPlanes=g.numClippingPlanes,E.numIntersection=g.numClipIntersection,E.vertexAlphas=g.vertexAlphas,E.vertexTangents=g.vertexTangents,E.toneMapping=g.toneMapping}function Ro(h,g,E,b,F){g.isScene!==!0&&(g=Kt),le.resetTextureUnits();let C=g.fog,Y=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?g.environment:null,G=lt===null?D.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Se.workingColorSpace,H=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,K=P.get(b.envMap||Y,H),rt=b.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,tt=!!E.attributes.tangent&&(!!b.normalMap||b.anisotropy>0),nt=!!E.morphAttributes.position,mt=!!E.morphAttributes.normal,xt=!!E.morphAttributes.color,yt=ai;b.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(yt=D.toneMapping);let Ft=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,$t=Ft!==void 0?Ft.length:0,dt=Jt.get(b),se=T.state.lights;if(W===!0&&(ut===!0||h!==at)){let ee=h===at&&b.id===Z;st.setState(b,h,ee)}let _t=!1,Gt=!1;b.version===dt.__version?dt.needsLights&&dt.lightsStateVersion!==se.state.version||F.isBatchedMesh&&dt.batching===!1||!F.isBatchedMesh&&dt.batching===!0||F.isBatchedMesh&&dt.batchingColor===!0&&F._colorsTexture===null||F.isBatchedMesh&&dt.batchingColor===!1&&F._colorsTexture!==null||F.isInstancedMesh&&dt.instancing===!1||!F.isInstancedMesh&&dt.instancing===!0||F.isSkinnedMesh&&dt.skinning===!1||!F.isSkinnedMesh&&dt.skinning===!0||F.isInstancedMesh&&dt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&dt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&dt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&dt.instancingMorph===!1&&F.morphTexture!==null||dt.envMap!==K||b.fog===!0&&dt.fog!==C||dt.numClippingPlanes!==void 0&&(dt.numClippingPlanes!==st.numPlanes||dt.numIntersection!==st.numIntersection)||dt.vertexAlphas!==rt||dt.vertexTangents!==tt||dt.morphTargets!==nt||dt.morphNormals!==mt||dt.morphColors!==xt||dt.morphTargetsCount!==$t||dt.numLightProbeGrids!==bo(T.state.lightProbeGridArray)?_t=!0:(dt.outputColorSpace!==G||dt.toneMapping!==yt)&&(Gt=!0):(_t=!0,dt.__version=b.version);let zt=dt.currentProgram;(_t===!0||Gt===!0)&&(zt=Gt===!0?gs(b,g,F,G,yt):jn(b,g,F),q&&b.isNodeMaterial&&q.onUpdateProgram(b,zt,dt));let _e=!1,ge=!1,te=!1,Wt=zt.getUniforms(),Me=dt.uniforms;if(bt.useProgram(zt.program)&&(_e=!0,ge=!0,te=!0),b.id!==Z&&(Z=b.id,ge=!0),_e||at!==h){bt.buffers.depth.getReversed()&&h.reversedDepth!==!0&&(h._reversedDepth=!0,h.updateProjectionMatrix()),Wt.setValue(L,"projectionMatrix",h.projectionMatrix),Wt.setValue(L,"viewMatrix",h.matrixWorldInverse);let Ce=Wt.map.cameraPosition;Ce!==void 0&&Ce.setValue(L,Ht.setFromMatrixPosition(h.matrixWorld)),we.logarithmicDepthBuffer&&Wt.setValue(L,"logDepthBufFC",2/(Math.log(h.far+1)/Math.LN2)),(b.isMeshPhongMaterial||b.isMeshToonMaterial||b.isMeshLambertMaterial||b.isMeshBasicMaterial||b.isMeshStandardMaterial||b.isShaderMaterial)&&Wt.setValue(L,"isOrthographic",h.isOrthographicCamera===!0),at!==h&&(at=h,ge=!0,te=!0)}if(dt.needsLights&&(se.state.sunShadowMap.length>0&&Wt.setValue(L,"sunShadowMap",se.state.sunShadowMap,le),se.state.directionalShadowMap.length>0&&Wt.setValue(L,"directionalShadowMap",se.state.directionalShadowMap,le),se.state.spotShadowMap.length>0&&Wt.setValue(L,"spotShadowMap",se.state.spotShadowMap,le),se.state.pointShadowMap.length>0&&Wt.setValue(L,"pointShadowMap",se.state.pointShadowMap,le)),F.isSkinnedMesh){Wt.setOptional(L,F,"bindMatrix"),Wt.setOptional(L,F,"bindMatrixInverse");let ee=F.skeleton;ee&&(ee.boneTexture===null&&ee.computeBoneTexture(),Wt.setValue(L,"boneTexture",ee.boneTexture,le))}F.isBatchedMesh&&(Wt.setOptional(L,F,"batchingTexture"),Wt.setValue(L,"batchingTexture",F._matricesTexture,le),Wt.setOptional(L,F,"batchingIdTexture"),Wt.setValue(L,"batchingIdTexture",F._indirectTexture,le),Wt.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&Wt.setValue(L,"batchingColorTexture",F._colorsTexture,le));let De=E.morphAttributes;if((De.position!==void 0||De.normal!==void 0||De.color!==void 0)&&N.update(F,E,zt),(ge||dt.receiveShadow!==F.receiveShadow)&&(dt.receiveShadow=F.receiveShadow,Wt.setValue(L,"receiveShadow",F.receiveShadow)),(b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial)&&b.envMap===null&&g.environment!==null&&(Me.envMapIntensity.value=g.environmentIntensity),Me.dfgLUT!==void 0&&(Me.dfgLUT.value=Fv()),ge){if(Wt.setValue(L,"toneMappingExposure",D.toneMappingExposure),dt.needsLights&&en(Me,te),C&&b.fog===!0&&Ct.refreshFogUniforms(Me,C),Ct.refreshMaterialUniforms(Me,b,pt,Yt,T.state.transmissionRenderTarget[h.id]),dt.needsLights&&dt.numLightProbeGrids>0){let ee=_,Ce=0;for(let sn of T.state.lightProbeGridArray)sn.texture!==null&&(ee.textures[Ce]=sn.texture,ee.min[Ce]=sn.boundingBox.min,ee.max[Ce]=sn.boundingBox.max,ee.resolution[Ce]=sn.resolution,ee.intensity[Ce]=sn.intensity,Ce++);for(let sn in ee)ee[sn].length=Ce;Me.probesSH.value=ee.textures,Me.probesMin.value=ee.min,Me.probesMax.value=ee.max,Me.probesResolution.value=ee.resolution,Me.probesIntensity.value=ee.intensity}Qs.upload(L,To(dt),Me,le)}if(b.isShaderMaterial&&b.uniformsNeedUpdate===!0&&(Qs.upload(L,To(dt),Me,le),b.uniformsNeedUpdate=!1),b.isSpriteMaterial&&Wt.setValue(L,"center",F.center),Wt.setValue(L,"modelViewMatrix",F.modelViewMatrix),Wt.setValue(L,"normalMatrix",F.normalMatrix),Wt.setValue(L,"modelMatrix",F.matrixWorld),b.uniformsGroups!==void 0){let ee=b.uniformsGroups;for(let Ce=0,sn=ee.length;Ce<sn;Ce++){let Di=ee[Ce];Ot.update(Di,zt),Ot.bind(Di,zt)}}return zt}function en(h,g){h.ambientLightColor.needsUpdate=g,h.sunLights.needsUpdate=g,h.sunLightShadows.needsUpdate=g,h.directionalLights.needsUpdate=g,h.directionalLightShadows.needsUpdate=g,h.pointLights.needsUpdate=g,h.pointLightShadows.needsUpdate=g,h.spotLights.needsUpdate=g,h.spotLightShadows.needsUpdate=g,h.rectAreaLights.needsUpdate=g,h.hemisphereLights.needsUpdate=g}function gn(h){return h.isMeshLambertMaterial||h.isMeshToonMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isShadowMaterial||h.isShaderMaterial&&h.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return lt},this.setRenderTargetTextures=function(h,g,E){let b=Jt.get(h);b.__autoAllocateDepthBuffer=h.resolveDepthBuffer===!1,b.__autoAllocateDepthBuffer===!1&&(b.__useRenderToTexture=!1),Jt.get(h.texture).__webglTexture=g,Jt.get(h.depthTexture).__webglTexture=b.__autoAllocateDepthBuffer?void 0:E,b.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(h,g){let E=Jt.get(h);E.__webglFramebuffer=g,E.__useDefaultFramebuffer=g===void 0},this.setRenderTarget=function(h,g=0,E=0){lt=h,J=g,X=E;let b=null,F=!1,C=!1;if(h){let G=Jt.get(h);if(G.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(L.FRAMEBUFFER,G.__webglFramebuffer),At.copy(h.viewport),Tt.copy(h.scissor),Zt=h.scissorTest,bt.viewport(At),bt.scissor(Tt),bt.setScissorTest(Zt),Z=-1;return}else if(G.__webglFramebuffer===void 0)le.setupRenderTarget(h);else if(G.__hasExternalTextures)le.rebindTextures(h,Jt.get(h.texture).__webglTexture,Jt.get(h.depthTexture).__webglTexture);else if(h.depthBuffer){let rt=h.depthTexture;if(G.__boundDepthTexture!==rt){if(rt!==null&&Jt.has(rt)&&(h.width!==rt.image.width||h.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(h)}}let H=h.texture;(H.isData3DTexture||H.isDataArrayTexture||H.isCompressedArrayTexture)&&(C=!0);let K=Jt.get(h).__webglFramebuffer;h.isWebGLCubeRenderTarget?(Array.isArray(K[g])?b=K[g][E]:b=K[g],F=!0):h.samples>0&&le.useMultisampledRTT(h)===!1?b=Jt.get(h).__webglMultisampledFramebuffer:Array.isArray(K)?b=K[E]:b=K,At.copy(h.viewport),Tt.copy(h.scissor),Zt=h.scissorTest}else At.copy(jt).multiplyScalar(pt).round(),Tt.copy(ce).multiplyScalar(pt).round(),Zt=ue;if(E!==0&&(b=z),bt.bindFramebuffer(L.FRAMEBUFFER,b)&&bt.drawBuffers(h,b),bt.viewport(At),bt.scissor(Tt),bt.setScissorTest(Zt),F){let G=Jt.get(h.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+g,G.__webglTexture,E)}else if(C){let G=g;for(let H=0;H<h.textures.length;H++){let K=Jt.get(h.textures[H]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+H,K.__webglTexture,E,G)}}else if(h!==null&&E!==0){let G=Jt.get(h.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,G.__webglTexture,E)}Z=-1};function f(h){let g=Jt.get(h);return(g.__readFormat!==h.format||g.__readType!==h.type)&&(g.__readFormat=h.format,g.__readType=h.type,g.__formatReadable=we.textureFormatReadable(h.format),g.__typeReadable=we.textureTypeReadable(h.type)),g}this.readRenderTargetPixels=function(h,g,E,b,F,C,Y,G=0){if(!(h&&h.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let H=Jt.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&Y!==void 0&&(H=H[Y]),Array.isArray(H)&&(H=H[0]),H){let K=bt.getBoundFramebuffer(L.READ_FRAMEBUFFER);bt.bindFramebuffer(L.READ_FRAMEBUFFER,H);try{let rt=h.textures[G],tt=rt.format,nt=rt.type;h.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+G);let mt=f(rt);if(mt.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}g>=0&&g<=h.width-b&&E>=0&&E<=h.height-F&&L.readPixels(g,E,b,F,Et.convert(tt),Et.convert(nt),C)}finally{bt.bindFramebuffer(L.READ_FRAMEBUFFER,K)}}},this.readRenderTargetPixelsAsync=async function(h,g,E,b,F,C,Y,G=0){if(!(h&&h.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let H=Jt.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&Y!==void 0&&(H=H[Y]),Array.isArray(H)&&(H=H[0]),H)if(g>=0&&g<=h.width-b&&E>=0&&E<=h.height-F){let K=bt.getBoundFramebuffer(L.READ_FRAMEBUFFER);bt.bindFramebuffer(L.READ_FRAMEBUFFER,H);let rt=h.textures[G],tt=rt.format,nt=rt.type;h.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+G);let mt=f(rt);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,xt),L.bufferData(L.PIXEL_PACK_BUFFER,C.byteLength,L.STREAM_READ),L.readPixels(g,E,b,F,Et.convert(tt),Et.convert(nt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),bt.bindFramebuffer(L.READ_FRAMEBUFFER,K);let yt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await tf(L,yt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,xt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,C),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(xt),L.deleteSync(yt),C}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(h,g=null,E=0){let b=Math.pow(2,-E),F=Math.floor(h.image.width*b),C=Math.floor(h.image.height*b),Y=g!==null?g.x:0,G=g!==null?g.y:0;le.setTexture2D(h,0),bt.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,E,0,0,Y,G,F,C),bt.unbindTexture()},this.copyTextureToTexture=function(h,g,E=null,b=null,F=0,C=0){let Y,G,H,K,rt,tt,nt,mt,xt,yt=h.isCompressedTexture?h.mipmaps[C]:h.image;if(E!==null)Y=E.max.x-E.min.x,G=E.max.y-E.min.y,H=E.isBox3?E.max.z-E.min.z:1,K=E.min.x,rt=E.min.y,tt=E.isBox3?E.min.z:0;else{let Wt=Math.pow(2,-F);Y=Math.floor(h.width*Wt),G=Math.floor(h.height*Wt),h.isDataArrayTexture?H=yt.depth:h.isData3DTexture?H=Math.floor(yt.depth*Wt):H=1,K=0,rt=0,tt=0}b!==null?(nt=b.x,mt=b.y,xt=b.z):(nt=0,mt=0,xt=0);let Ft=Et.convert(g.format),$t=Et.convert(g.type),dt;g.isData3DTexture?(le.setTexture3D(g,0),dt=L.TEXTURE_3D):g.isDataArrayTexture||g.isCompressedArrayTexture?(le.setTexture2DArray(g,0),dt=L.TEXTURE_2D_ARRAY):(le.setTexture2D(g,0),dt=L.TEXTURE_2D),bt.activeTexture(L.TEXTURE0),bt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,g.flipY),bt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),bt.pixelStorei(L.UNPACK_ALIGNMENT,g.unpackAlignment);let se=bt.getParameter(L.UNPACK_ROW_LENGTH),_t=bt.getParameter(L.UNPACK_IMAGE_HEIGHT),Gt=bt.getParameter(L.UNPACK_SKIP_PIXELS),zt=bt.getParameter(L.UNPACK_SKIP_ROWS),_e=bt.getParameter(L.UNPACK_SKIP_IMAGES);bt.pixelStorei(L.UNPACK_ROW_LENGTH,yt.width),bt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,yt.height),bt.pixelStorei(L.UNPACK_SKIP_PIXELS,K),bt.pixelStorei(L.UNPACK_SKIP_ROWS,rt),bt.pixelStorei(L.UNPACK_SKIP_IMAGES,tt);let ge=h.isDataArrayTexture||h.isData3DTexture,te=g.isDataArrayTexture||g.isData3DTexture;if(h.isDepthTexture){let Wt=Jt.get(h),Me=Jt.get(g),De=Jt.get(Wt.__renderTarget),ee=Jt.get(Me.__renderTarget);bt.bindFramebuffer(L.READ_FRAMEBUFFER,De.__webglFramebuffer),bt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ee.__webglFramebuffer);for(let Ce=0;Ce<H;Ce++)ge&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Jt.get(h).__webglTexture,F,tt+Ce),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Jt.get(g).__webglTexture,C,xt+Ce)),L.blitFramebuffer(K,rt,K+Y,rt+G,nt,mt,nt+Y,mt+G,L.DEPTH_BUFFER_BIT,L.NEAREST);bt.bindFramebuffer(L.READ_FRAMEBUFFER,null),bt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(F!==0||h.isRenderTargetTexture||Jt.has(h)){let Wt=Jt.get(h),Me=Jt.get(g);bt.bindFramebuffer(L.READ_FRAMEBUFFER,V),bt.bindFramebuffer(L.DRAW_FRAMEBUFFER,j);for(let De=0;De<H;De++)ge?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Wt.__webglTexture,F,tt+De):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Wt.__webglTexture,F),te?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Me.__webglTexture,C,xt+De):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Me.__webglTexture,C),F!==0?L.blitFramebuffer(K,rt,K+Y,rt+G,nt,mt,nt+Y,mt+G,L.COLOR_BUFFER_BIT,L.NEAREST):te?L.copyTexSubImage3D(dt,C,nt,mt,xt+De,K,rt,Y,G):L.copyTexSubImage2D(dt,C,nt,mt,K,rt,Y,G);bt.bindFramebuffer(L.READ_FRAMEBUFFER,null),bt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else te?h.isDataTexture||h.isData3DTexture?L.texSubImage3D(dt,C,nt,mt,xt,Y,G,H,Ft,$t,yt.data):g.isCompressedArrayTexture?L.compressedTexSubImage3D(dt,C,nt,mt,xt,yt.width,yt.height,H,Ft,yt.data):L.texSubImage3D(dt,C,nt,mt,xt,Y,G,H,Ft,$t,yt):h.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,C,nt,mt,Y,G,Ft,$t,yt.data):h.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,C,nt,mt,yt.width,yt.height,Ft,yt.data):L.texSubImage2D(L.TEXTURE_2D,C,nt,mt,Y,G,Ft,$t,yt);bt.pixelStorei(L.UNPACK_ROW_LENGTH,se),bt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_t),bt.pixelStorei(L.UNPACK_SKIP_PIXELS,Gt),bt.pixelStorei(L.UNPACK_SKIP_ROWS,zt),bt.pixelStorei(L.UNPACK_SKIP_IMAGES,_e),C===0&&g.generateMipmaps===!0&&g.mipmapsAutoUpdate===!0&&L.generateMipmap(dt),bt.unbindTexture()},this.initRenderTarget=function(h){Jt.get(h).__webglFramebuffer===void 0&&le.setupRenderTarget(h)},this.initTexture=function(h){h.isCubeTexture?le.setTextureCube(h,0):h.isData3DTexture?le.setTexture3D(h,0):h.isDataArrayTexture||h.isCompressedArrayTexture?le.setTexture2DArray(h,0):le.setTexture2D(h,0),bt.unbindTexture()},this.resetState=function(){J=0,X=0,lt=null,bt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};var ho=new k;function Gn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ho.copy(t),ho[n]=0,ho.normalize();let c=.5*o/(o+a),u=1-ho.angleTo(i)/l;return Math.sign(ho[e])===1?u*c:a/(o+a)+c+c*(1-u)}var qi=class i extends Bn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new k,c=new k,u=new k(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,p=this.attributes.normal.array,m=this.attributes.uv.array,y=d.length/6,A=new k,x=.5/o;for(let v=0,w=0;v<d.length;v+=3,w+=2)switch(l.fromArray(d,v),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),d[v+0]=u.x*Math.sign(l.x)+c.x*r,d[v+1]=u.y*Math.sign(l.y)+c.y*r,d[v+2]=u.z*Math.sign(l.z)+c.z*r,p[v+0]=c.x,p[v+1]=c.y,p[v+2]=c.z,Math.floor(v/y)){case 0:A.set(1,0,0),m[w+0]=Gn(A,c,"z","y",r,n),m[w+1]=1-Gn(A,c,"y","z",r,e);break;case 1:A.set(-1,0,0),m[w+0]=1-Gn(A,c,"z","y",r,n),m[w+1]=1-Gn(A,c,"y","z",r,e);break;case 2:A.set(0,1,0),m[w+0]=1-Gn(A,c,"x","z",r,t),m[w+1]=Gn(A,c,"z","x",r,n);break;case 3:A.set(0,-1,0),m[w+0]=1-Gn(A,c,"x","z",r,t),m[w+1]=1-Gn(A,c,"z","x",r,n);break;case 4:A.set(0,0,1),m[w+0]=1-Gn(A,c,"x","y",r,t),m[w+1]=1-Gn(A,c,"y","x",r,e);break;case 5:A.set(0,0,-1),m[w+0]=Gn(A,c,"x","y",r,t),m[w+1]=1-Gn(A,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var zn=Uint8Array,$s=Uint16Array,Uv=Int32Array,Wf=new zn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Yf=new zn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Dv=new zn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Xf=function(i,t){for(var e=new $s(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new Uv(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},qf=Xf(Wf,2),Kf=qf.b,Nv=qf.r;Kf[28]=258,Nv[258]=28;var Qf=Xf(Yf,0),Lv=Qf.b,I1=Qf.r,Ah=new $s(32768);for(Re=0;Re<32768;++Re)Ri=(Re&43690)>>1|(Re&21845)<<1,Ri=(Ri&52428)>>2|(Ri&13107)<<2,Ri=(Ri&61680)>>4|(Ri&3855)<<4,Ah[Re]=((Ri&65280)>>8|(Ri&255)<<8)>>1;var Ri,Re,uo=(function(i,t,e){for(var n=i.length,s=0,r=new $s(t);s<n;++s)i[s]&&++r[i[s]-1];var o=new $s(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new $s(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],u=t-i[s],d=o[i[s]-1]++<<u,p=d|(1<<u)-1;d<=p;++d)a[Ah[d]>>l]=c}else for(a=new $s(n),s=0;s<n;++s)i[s]&&(a[s]=Ah[o[i[s]-1]++]>>15-i[s]);return a}),fo=new zn(288);for(Re=0;Re<144;++Re)fo[Re]=8;var Re;for(Re=144;Re<256;++Re)fo[Re]=9;var Re;for(Re=256;Re<280;++Re)fo[Re]=7;var Re;for(Re=280;Re<288;++Re)fo[Re]=8;var Re,Zf=new zn(32);for(Re=0;Re<32;++Re)Zf[Re]=5;var Re;var Ov=uo(fo,9,1);var Bv=uo(Zf,5,1),Sh=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},Kn=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},Eh=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},Gv=function(i){return(i+7)/8|0},zv=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new zn(i.subarray(t,e))};var Hv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Qn=function(i,t,e){var n=new Error(t||Hv[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Qn),!e)throw n;return n},kv=function(i,t,e,n){var s=i.length,r=n?n.length:0,o=s*8,a=!e,l=t.i,c=a||l!=2,u=t.f||0,d=t.p||0,p=t.b||0,m=t.l,y=t.d,A=t.m,x=t.n;if(!s||u&&!m)return a?new zn(0):e.subarray(0,t.b||0);a&&(e=new zn(s*3));var v=function(jt){var ce=e.length;if(jt>ce){var ue=new zn(Math.max(ce*2,jt));ue.set(e),e=ue}};do{if(!m){u=Kn(i,d,1);var w=Kn(i,d+1,3);if(d+=3,w)if(w==1)m=Ov,y=Bv,A=9,x=5;else if(w==2){var T=Kn(i,d,31)+257,M=Kn(i,d+10,15)+4,R=T+Kn(i,d+5,31)+1;d+=14;for(var O=new zn(R),D=new zn(19),B=0;B<M;++B)D[Dv[B]]=Kn(i,d+B*3,7);d+=M*3;for(var q=Sh(D),z=(1<<q)-1,V=uo(D,q,1),B=0;B<R;){var j=V[Kn(i,d,z)];d+=j&15;var I=j>>4;if(I<16)O[B++]=I;else{var J=0,X=0;for(I==16?(X=3+Kn(i,d,3),d+=2,J=O[B-1]):I==17?(X=3+Kn(i,d,7),d+=3):I==18&&(X=11+Kn(i,d,127),d+=7);X--;)O[B++]=J}}var lt=O.subarray(0,T),Z=O.subarray(T);A=Sh(lt),x=Sh(Z),m=uo(lt,A,1),y=uo(Z,x,1)}else Qn(1);else{var I=Gv(d)+4,_=i[I-4]|i[I-3]<<8,U=I+_;if(U>s){l&&Qn(0);break}c&&v(p+_),e.set(i.subarray(I,Math.min(U,I+e.length-p)),p),t.b=p+=_,t.p=d=U*8,t.f=u;continue}if(d>o){l&&Qn(0);break}}c&&v(p+131072);for(var at=(1<<A)-1,At=(1<<x)-1,Tt=d;;Tt=d){var J=m[Eh(i,d)&at],Zt=J>>4;if(d+=J&15,d>o){l&&Qn(0);break}if(J||Qn(2),Zt<256)e[p++]=Zt;else if(Zt==256){Tt=d,m=null;break}else{var et=Zt-254;if(Zt>264){var B=Zt-257,wt=Wf[B];et=Kn(i,d,(1<<wt)-1)+Kf[B],d+=wt}var Lt=y[Eh(i,d)&At],Yt=Lt>>4;Lt||Qn(3),d+=Lt&15;var Z=Lv[Yt];if(Yt>3){var wt=Yf[Yt];Z+=Eh(i,d)&(1<<wt)-1,d+=wt}if(d>o){l&&Qn(0);break}c&&v(p+131072);var pt=p+et;if(p<Z){var Xt=r-Z,ye=Math.min(Z,pt);for(Xt+p<0&&Qn(3);p<ye;++p)e[p]=n[Xt+p]}for(;p<pt;++p)e[p]=e[p-Z]}}t.l=m,t.p=Tt,t.b=p,t.f=u,m&&(u=1,t.m=A,t.d=y,t.n=x)}while(!u&&(c||p<e.length));return p!=e.length&&a?zv(e,0,p):e.subarray(0,p)};var Vv=new zn(0);var Wv=function(i,t){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&Qn(6,"invalid zlib data"),(i[1]>>5&1)==+!t&&Qn(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function tr(i,t){return kv(i.subarray(Wv(i,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var Yv=typeof TextDecoder<"u"&&new TextDecoder,Xv=0;try{Yv.decode(Vv,{stream:!0}),Xv=1}catch{}var Ol=class extends Qr{constructor(t){super(t),this.type=rn,this.outputFormat=Ze,this.part=0}parse(t){let O=Math.pow(2.7182818,2.2),D=null,B=null;function q(f,h){let g=0;for(let b=0;b<65536;++b)(b==0||f[b>>3]&1<<(b&7))&&(h[g++]=b);let E=g-1;for(;g<65536;)h[g++]=0;return E}function z(f){for(let h=0;h<16384;h++)f[h]={},f[h].len=0,f[h].lit=0,f[h].p=null}let V={l:0,c:0,lc:0};function j(f,h,g,E,b){for(;g<f;)h=h<<8|It(E,b),g+=8;g-=f,V.l=h>>g&(1<<f)-1,V.c=h,V.lc=g}let J=new Array(59);function X(f){for(let g=0;g<=58;++g)J[g]=0;for(let g=0;g<65537;++g)J[f[g]]+=1;let h=0;for(let g=58;g>0;--g){let E=h+J[g]>>1;J[g]=h,h=E}for(let g=0;g<65537;++g){let E=f[g];E>0&&(f[g]=E|J[E]++<<6)}}function lt(f,h,g,E,b,F){let C=h,Y=0,G=0;for(;E<=b;E++){if(C.value-h.value>g)return!1;j(6,Y,G,f,C);let H=V.l;if(Y=V.c,G=V.lc,F[E]=H,H==63){if(C.value-h.value>g)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");j(8,Y,G,f,C);let K=V.l+6;if(Y=V.c,G=V.lc,E+K>b+1)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");for(;K--;)F[E++]=0;E--}else if(H>=59){let K=H-59+2;if(E+K>b+1)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");for(;K--;)F[E++]=0;E--}}X(F)}function Z(f){return f&63}function at(f){return f>>6}function At(f,h,g,E){for(;h<=g;h++){let b=at(f[h]),F=Z(f[h]);if(b>>F)throw new Error("THREE.EXRLoader: Invalid table entry");if(F>14){let C=E[b>>F-14];if(C.len)throw new Error("THREE.EXRLoader: Invalid table entry");if(C.lit++,C.p){let Y=C.p;C.p=new Array(C.lit);for(let G=0;G<C.lit-1;++G)C.p[G]=Y[G]}else C.p=new Array(1);C.p[C.lit-1]=h}else if(F){let C=0;for(let Y=1<<14-F;Y>0;Y--){let G=E[(b<<14-F)+C];if(G.len||G.p)throw new Error("THREE.EXRLoader: Invalid table entry");G.len=F,G.lit=h,C++}}}return!0}let Tt={c:0,lc:0};function Zt(f,h,g,E){f=f<<8|It(g,E),h+=8,Tt.c=f,Tt.lc=h}let et={c:0,lc:0};function wt(f,h,g,E,b,F,C,Y,G){if(f==h){E<8&&(Zt(g,E,b,F),g=Tt.c,E=Tt.lc),E-=8;let H=g>>E;if(H=new Uint8Array([H])[0],Y.value+H>G)return!1;let K=C[Y.value-1];for(;H-- >0;)C[Y.value++]=K}else if(Y.value<G)C[Y.value++]=f;else return!1;et.c=g,et.lc=E}function Lt(f){return f&65535}function Yt(f){let h=Lt(f);return h>32767?h-65536:h}let pt={a:0,b:0};function Xt(f,h){let g=Yt(f),b=Yt(h),F=g+(b&1)+(b>>1),C=F,Y=F-b;pt.a=C,pt.b=Y}function ye(f,h){let g=Lt(f),E=Lt(h),b=g-(E>>1)&65535,F=E+b-32768&65535;pt.a=F,pt.b=b}function jt(f,h,g,E,b,F,C){let Y=C<16384,G=g>b?b:g,H=1,K,rt;for(;H<=G;)H<<=1;for(H>>=1,K=H,H>>=1;H>=1;){rt=0;let tt=rt+F*(b-K),nt=F*H,mt=F*K,xt=E*H,yt=E*K,Ft,$t,dt,se;for(;rt<=tt;rt+=mt){let _t=rt,Gt=rt+E*(g-K);for(;_t<=Gt;_t+=yt){let zt=_t+xt,_e=_t+nt,ge=_e+xt;Y?(Xt(f[_t+h],f[_e+h]),Ft=pt.a,dt=pt.b,Xt(f[zt+h],f[ge+h]),$t=pt.a,se=pt.b,Xt(Ft,$t),f[_t+h]=pt.a,f[zt+h]=pt.b,Xt(dt,se),f[_e+h]=pt.a,f[ge+h]=pt.b):(ye(f[_t+h],f[_e+h]),Ft=pt.a,dt=pt.b,ye(f[zt+h],f[ge+h]),$t=pt.a,se=pt.b,ye(Ft,$t),f[_t+h]=pt.a,f[zt+h]=pt.b,ye(dt,se),f[_e+h]=pt.a,f[ge+h]=pt.b)}if(g&H){let zt=_t+nt;Y?Xt(f[_t+h],f[zt+h]):ye(f[_t+h],f[zt+h]),Ft=pt.a,f[zt+h]=pt.b,f[_t+h]=Ft}}if(b&H){let _t=rt,Gt=rt+E*(g-K);for(;_t<=Gt;_t+=yt){let zt=_t+xt;Y?Xt(f[_t+h],f[zt+h]):ye(f[_t+h],f[zt+h]),Ft=pt.a,f[zt+h]=pt.b,f[_t+h]=Ft}}K=H,H>>=1}return rt}function ce(f,h,g,E,b,F,C,Y,G){let H=0,K=0,rt=C,tt=Math.trunc(E.value+(b+7)/8);for(;E.value<tt;)for(Zt(H,K,g,E),H=Tt.c,K=Tt.lc;K>=14;){let mt=H>>K-14&16383,xt=h[mt];if(xt.len)K-=xt.len,wt(xt.lit,F,H,K,g,E,Y,G,rt),H=et.c,K=et.lc;else{if(!xt.p)throw new Error("THREE.EXRLoader: hufDecode issues");let yt;for(yt=0;yt<xt.lit;yt++){let Ft=Z(f[xt.p[yt]]);for(;K<Ft&&E.value<tt;)Zt(H,K,g,E),H=Tt.c,K=Tt.lc;if(K>=Ft&&at(f[xt.p[yt]])==(H>>K-Ft&(1<<Ft)-1)){K-=Ft,wt(xt.p[yt],F,H,K,g,E,Y,G,rt),H=et.c,K=et.lc;break}}if(yt==xt.lit)throw new Error("THREE.EXRLoader: hufDecode issues")}}let nt=8-b&7;for(H>>=nt,K-=nt;K>0;){let mt=h[H<<14-K&16383];if(mt.len)K-=mt.len,wt(mt.lit,F,H,K,g,E,Y,G,rt),H=et.c,K=et.lc;else throw new Error("THREE.EXRLoader: hufDecode issues")}return!0}function ue(f,h,g,E,b,F){let C={value:0},Y=g.value,G=st(h,g),H=st(h,g);g.value+=4;let K=st(h,g);if(g.value+=4,G<0||G>=65537||H<0||H>=65537)throw new Error("THREE.EXRLoader: Something wrong with HUF_ENCSIZE");let rt=new Array(65537),tt=new Array(16384);z(tt);let nt=E-(g.value-Y);if(lt(f,g,nt,G,H,rt),K>8*(E-(g.value-Y)))throw new Error("THREE.EXRLoader: Something wrong with hufUncompress");At(rt,G,H,tt),ce(rt,tt,f,g,K,H,F,b,C)}function ft(f,h,g){for(let E=0;E<g;++E)h[E]=f[h[E]]}function Rt(f){for(let h=1;h<f.length;h++){let g=f[h-1]+f[h]-128;f[h]=g}}function W(f,h){let g=0,E=Math.floor((f.length+1)/2),b=0,F=f.length-1;for(;!(b>F||(h[b++]=f[g++],b>F));)h[b++]=f[E++]}function ut(f){let h=f.byteLength,g=new Array,E=0,b=new DataView(f);for(;h>0;){let F=b.getInt8(E++);if(F<0){let C=-F;h-=C+1;for(let Y=0;Y<C;Y++)g.push(b.getUint8(E++))}else{let C=F;h-=2;let Y=b.getUint8(E++);for(let G=0;G<C+1;G++)g.push(Y)}}return g}function ct(f,h,g,E,b,F){let C=new DataView(F.buffer),Y=g[f.idx[0]].width,G=g[f.idx[0]].height,H=3,K=Math.floor(Y/8),rt=Math.ceil(Y/8),tt=Math.ceil(G/8),nt=Y-(rt-1)*8,mt=G-(tt-1)*8,xt={value:0},yt=new Array(H),Ft=new Array(H),$t=new Array(H),dt=new Array(H),se=new Array(H);for(let Gt=0;Gt<H;++Gt)se[Gt]=h[f.idx[Gt]],yt[Gt]=Gt<1?0:yt[Gt-1]+rt*tt,Ft[Gt]=new Float32Array(64),$t[Gt]=new Uint16Array(64),dt[Gt]=new Uint16Array(rt*64);for(let Gt=0;Gt<tt;++Gt){let zt=8;Gt==tt-1&&(zt=mt);let _e=8;for(let te=0;te<rt;++te){te==rt-1&&(_e=nt);for(let Wt=0;Wt<H;++Wt)$t[Wt].fill(0),$t[Wt][0]=b[yt[Wt]++],St(xt,E,$t[Wt]),Kt($t[Wt],Ft[Wt]),qt(Ft[Wt]);H==3&&ae(Ft);for(let Wt=0;Wt<H;++Wt)we(Ft[Wt],dt[Wt],te*64)}let ge=0;for(let te=0;te<H;++te){let Wt=g[f.idx[te]].type;for(let Me=8*Gt;Me<8*Gt+zt;++Me){ge=se[te][Me];for(let De=0;De<K;++De){let ee=De*64+(Me&7)*8;C.setUint16(ge+0*Wt,dt[te][ee+0],!0),C.setUint16(ge+2*Wt,dt[te][ee+1],!0),C.setUint16(ge+4*Wt,dt[te][ee+2],!0),C.setUint16(ge+6*Wt,dt[te][ee+3],!0),C.setUint16(ge+8*Wt,dt[te][ee+4],!0),C.setUint16(ge+10*Wt,dt[te][ee+5],!0),C.setUint16(ge+12*Wt,dt[te][ee+6],!0),C.setUint16(ge+14*Wt,dt[te][ee+7],!0),ge+=16*Wt}}if(K!=rt)for(let Me=8*Gt;Me<8*Gt+zt;++Me){let De=se[te][Me]+8*K*2*Wt,ee=K*64+(Me&7)*8;for(let Ce=0;Ce<_e;++Ce)C.setUint16(De+Ce*2*Wt,dt[te][ee+Ce],!0)}}}let _t=new Uint16Array(Y);C=new DataView(F.buffer);for(let Gt=0;Gt<H;++Gt){g[f.idx[Gt]].decoded=!0;let zt=g[f.idx[Gt]].type;if(g[Gt].type==2)for(let _e=0;_e<G;++_e){let ge=se[Gt][_e];for(let te=0;te<Y;++te)_t[te]=C.getUint16(ge+te*2*zt,!0);for(let te=0;te<Y;++te)C.setFloat32(ge+te*2*zt,Dt.fromHalfFloat(_t[te]),!0)}}}function Ht(f,h,g,E,b,F){let C=new DataView(F.buffer),Y=g[f],G=Y.width,H=Y.height,K=Math.ceil(G/8),rt=Math.ceil(H/8),tt=Math.floor(G/8),nt=G-(K-1)*8,mt=H-(rt-1)*8,xt={value:0},yt=0,Ft=new Float32Array(64),$t=new Uint16Array(64),dt=new Uint16Array(K*64);for(let se=0;se<rt;++se){let _t=8;se==rt-1&&(_t=mt);for(let Gt=0;Gt<K;++Gt)$t.fill(0),$t[0]=b[yt++],St(xt,E,$t),Kt($t,Ft),qt(Ft),we(Ft,dt,Gt*64);for(let Gt=8*se;Gt<8*se+_t;++Gt){let zt=h[f][Gt];for(let _e=0;_e<tt;++_e){let ge=_e*64+(Gt&7)*8;for(let te=0;te<8;++te)C.setUint16(zt+te*2*Y.type,dt[ge+te],!0);zt+=16*Y.type}if(K!=tt){let _e=tt*64+(Gt&7)*8;for(let ge=0;ge<nt;++ge)C.setUint16(zt+ge*2*Y.type,dt[_e+ge],!0)}}}Y.decoded=!0}function St(f,h,g){let E,b=1;for(;b<64;)E=h[f.value],E==65280?b=64:E>>8==255?b+=E&255:(g[b]=E,b++),f.value++}function Kt(f,h){h[0]=Dt.fromHalfFloat(f[0]),h[1]=Dt.fromHalfFloat(f[1]),h[2]=Dt.fromHalfFloat(f[5]),h[3]=Dt.fromHalfFloat(f[6]),h[4]=Dt.fromHalfFloat(f[14]),h[5]=Dt.fromHalfFloat(f[15]),h[6]=Dt.fromHalfFloat(f[27]),h[7]=Dt.fromHalfFloat(f[28]),h[8]=Dt.fromHalfFloat(f[2]),h[9]=Dt.fromHalfFloat(f[4]),h[10]=Dt.fromHalfFloat(f[7]),h[11]=Dt.fromHalfFloat(f[13]),h[12]=Dt.fromHalfFloat(f[16]),h[13]=Dt.fromHalfFloat(f[26]),h[14]=Dt.fromHalfFloat(f[29]),h[15]=Dt.fromHalfFloat(f[42]),h[16]=Dt.fromHalfFloat(f[3]),h[17]=Dt.fromHalfFloat(f[8]),h[18]=Dt.fromHalfFloat(f[12]),h[19]=Dt.fromHalfFloat(f[17]),h[20]=Dt.fromHalfFloat(f[25]),h[21]=Dt.fromHalfFloat(f[30]),h[22]=Dt.fromHalfFloat(f[41]),h[23]=Dt.fromHalfFloat(f[43]),h[24]=Dt.fromHalfFloat(f[9]),h[25]=Dt.fromHalfFloat(f[11]),h[26]=Dt.fromHalfFloat(f[18]),h[27]=Dt.fromHalfFloat(f[24]),h[28]=Dt.fromHalfFloat(f[31]),h[29]=Dt.fromHalfFloat(f[40]),h[30]=Dt.fromHalfFloat(f[44]),h[31]=Dt.fromHalfFloat(f[53]),h[32]=Dt.fromHalfFloat(f[10]),h[33]=Dt.fromHalfFloat(f[19]),h[34]=Dt.fromHalfFloat(f[23]),h[35]=Dt.fromHalfFloat(f[32]),h[36]=Dt.fromHalfFloat(f[39]),h[37]=Dt.fromHalfFloat(f[45]),h[38]=Dt.fromHalfFloat(f[52]),h[39]=Dt.fromHalfFloat(f[54]),h[40]=Dt.fromHalfFloat(f[20]),h[41]=Dt.fromHalfFloat(f[22]),h[42]=Dt.fromHalfFloat(f[33]),h[43]=Dt.fromHalfFloat(f[38]),h[44]=Dt.fromHalfFloat(f[46]),h[45]=Dt.fromHalfFloat(f[51]),h[46]=Dt.fromHalfFloat(f[55]),h[47]=Dt.fromHalfFloat(f[60]),h[48]=Dt.fromHalfFloat(f[21]),h[49]=Dt.fromHalfFloat(f[34]),h[50]=Dt.fromHalfFloat(f[37]),h[51]=Dt.fromHalfFloat(f[47]),h[52]=Dt.fromHalfFloat(f[50]),h[53]=Dt.fromHalfFloat(f[56]),h[54]=Dt.fromHalfFloat(f[59]),h[55]=Dt.fromHalfFloat(f[61]),h[56]=Dt.fromHalfFloat(f[35]),h[57]=Dt.fromHalfFloat(f[36]),h[58]=Dt.fromHalfFloat(f[48]),h[59]=Dt.fromHalfFloat(f[49]),h[60]=Dt.fromHalfFloat(f[57]),h[61]=Dt.fromHalfFloat(f[58]),h[62]=Dt.fromHalfFloat(f[62]),h[63]=Dt.fromHalfFloat(f[63])}function qt(f){let h=.5*Math.cos(.7853975),g=.5*Math.cos(3.14159/16),E=.5*Math.cos(3.14159/8),b=.5*Math.cos(3*3.14159/16),F=.5*Math.cos(5*3.14159/16),C=.5*Math.cos(3*3.14159/8),Y=.5*Math.cos(7*3.14159/16),G=new Array(4),H=new Array(4),K=new Array(4),rt=new Array(4);for(let tt=0;tt<8;++tt){let nt=tt*8;G[0]=E*f[nt+2],G[1]=C*f[nt+2],G[2]=E*f[nt+6],G[3]=C*f[nt+6],H[0]=g*f[nt+1]+b*f[nt+3]+F*f[nt+5]+Y*f[nt+7],H[1]=b*f[nt+1]-Y*f[nt+3]-g*f[nt+5]-F*f[nt+7],H[2]=F*f[nt+1]-g*f[nt+3]+Y*f[nt+5]+b*f[nt+7],H[3]=Y*f[nt+1]-F*f[nt+3]+b*f[nt+5]-g*f[nt+7],K[0]=h*(f[nt+0]+f[nt+4]),K[3]=h*(f[nt+0]-f[nt+4]),K[1]=G[0]+G[3],K[2]=G[1]-G[2],rt[0]=K[0]+K[1],rt[1]=K[3]+K[2],rt[2]=K[3]-K[2],rt[3]=K[0]-K[1],f[nt+0]=rt[0]+H[0],f[nt+1]=rt[1]+H[1],f[nt+2]=rt[2]+H[2],f[nt+3]=rt[3]+H[3],f[nt+4]=rt[3]-H[3],f[nt+5]=rt[2]-H[2],f[nt+6]=rt[1]-H[1],f[nt+7]=rt[0]-H[0]}for(let tt=0;tt<8;++tt)G[0]=E*f[16+tt],G[1]=C*f[16+tt],G[2]=E*f[48+tt],G[3]=C*f[48+tt],H[0]=g*f[8+tt]+b*f[24+tt]+F*f[40+tt]+Y*f[56+tt],H[1]=b*f[8+tt]-Y*f[24+tt]-g*f[40+tt]-F*f[56+tt],H[2]=F*f[8+tt]-g*f[24+tt]+Y*f[40+tt]+b*f[56+tt],H[3]=Y*f[8+tt]-F*f[24+tt]+b*f[40+tt]-g*f[56+tt],K[0]=h*(f[tt]+f[32+tt]),K[3]=h*(f[tt]-f[32+tt]),K[1]=G[0]+G[3],K[2]=G[1]-G[2],rt[0]=K[0]+K[1],rt[1]=K[3]+K[2],rt[2]=K[3]-K[2],rt[3]=K[0]-K[1],f[0+tt]=rt[0]+H[0],f[8+tt]=rt[1]+H[1],f[16+tt]=rt[2]+H[2],f[24+tt]=rt[3]+H[3],f[32+tt]=rt[3]-H[3],f[40+tt]=rt[2]-H[2],f[48+tt]=rt[1]-H[1],f[56+tt]=rt[0]-H[0]}function ae(f){for(let h=0;h<64;++h){let g=f[0][h],E=f[1][h],b=f[2][h];f[0][h]=g+1.5747*b,f[1][h]=g-.1873*E-.4682*b,f[2][h]=g+1.8556*E}}let L=new Float32Array(1),Ee=new Uint32Array(L.buffer);function ne(f){L[0]=f;let h=Ee[0],g=h>>>16&32768,E=h&2147483647;if(E>=1199570944)return g|(E>2139095040?32256:31744);if(E<947912704)return L[0]=Math.abs(f)+.5,g|Ee[0]-1056964608;let b=E+4095+(E>>>13&1);return g|b-939524096>>>13}function we(f,h,g){if(B===null){B=new Uint16Array(65536);for(let E=1;E<65536;++E){if((E&31744)===31744)continue;let b=Dt.fromHalfFloat(E),F=Math.abs(b),C=F<=1?Math.pow(F,2.2):Math.pow(O,F-1);B[E]=ne(b<0?-C:C)}}for(let E=0;E<64;++E)h[g+E]=B[ne(f[E])]}function bt(f){return new DataView(f.array.buffer,f.offset.value,f.size)}function Fe(f){let h=f.viewer.buffer.slice(f.offset.value,f.offset.value+f.size),g=new Uint8Array(ut(h)),E=new Uint8Array(g.length);return Rt(g),W(g,E),new DataView(E.buffer)}function Jt(f){let h=f.array.slice(f.offset.value,f.offset.value+f.size),g=tr(h),E=new Uint8Array(g.length);return Rt(g),W(g,E),new DataView(E.buffer)}function le(f){let h=f.viewer,g={value:f.offset.value},E=new Uint16Array(f.columns*f.lines*(f.inputChannels.length*f.type)),b=new Uint8Array(8192),F=0,C=new Array(f.inputChannels.length);for(let mt=0,xt=f.inputChannels.length;mt<xt;mt++)C[mt]={},C[mt].start=F,C[mt].end=C[mt].start,C[mt].nx=f.columns,C[mt].ny=f.lines,C[mt].size=f.type,F+=C[mt].nx*C[mt].ny*C[mt].size;let Y=Et(h,g),G=Et(h,g);if(G>=8192)throw new Error("THREE.EXRLoader: Something is wrong with PIZ_COMPRESSION BITMAP_SIZE");if(Y<=G)for(let mt=0;mt<G-Y+1;mt++)b[mt+Y]=Vt(h,g);let H=new Uint16Array(65536),K=q(b,H),rt=st(h,g);ue(f.array,h,g,rt,E,F);for(let mt=0;mt<f.inputChannels.length;++mt){let xt=C[mt];for(let yt=0;yt<C[mt].size;++yt)jt(E,xt.start+yt,xt.nx,xt.size,xt.ny,xt.nx*xt.size,K)}ft(H,E,F);let tt=0,nt=new Uint8Array(E.buffer.byteLength);for(let mt=0;mt<f.lines;mt++)for(let xt=0;xt<f.inputChannels.length;xt++){let yt=C[xt],Ft=yt.nx*yt.size,$t=new Uint8Array(E.buffer,yt.end*2,Ft*2);nt.set($t,tt),tt+=Ft*2,yt.end+=Ft}return new DataView(nt.buffer)}function P(f){let h=f.array.slice(f.offset.value,f.offset.value+f.size),g=tr(h),E=f.inputChannels.length*f.lines*f.columns*f.totalBytes,b=new ArrayBuffer(E),F=new DataView(b),C=0,Y=0,G=new Array(4);for(let H=0;H<f.lines;H++)for(let K=0;K<f.inputChannels.length;K++){let rt=0;switch(f.inputChannels[K].pixelType){case 1:G[0]=C,G[1]=G[0]+f.columns,C=G[1]+f.columns;for(let nt=0;nt<f.columns;++nt){let mt=g[G[0]++]<<8|g[G[1]++];rt+=mt,F.setUint16(Y,rt,!0),Y+=2}break;case 2:G[0]=C,G[1]=G[0]+f.columns,G[2]=G[1]+f.columns,C=G[2]+f.columns;for(let nt=0;nt<f.columns;++nt){let mt=g[G[0]++]<<24|g[G[1]++]<<16|g[G[2]++]<<8;rt+=mt,F.setUint32(Y,rt,!0),Y+=4}break}}return F}function S(f){let h=f.array,g=f.offset.value,E=f.columns,b=f.lines,F=f.inputChannels,C=f.totalBytes,Y=en.compression==="B44A_COMPRESSION",G=new Uint8Array(b*E*C),H=new Uint16Array(16),K=0;for(let rt=0;rt<F.length;rt++){let tt=F[rt],nt=tt.pixelType*2,mt=Math.ceil(E/tt.xSampling),xt=Math.ceil(b/tt.ySampling),yt=tt.xSampling===1&&tt.ySampling===1;if(tt.pixelType!==1){for(let dt=0;dt<xt;dt++)if(yt){let se=dt*E*C+K*E;for(let _t=0;_t<mt*nt;_t++)G[se+_t]=h[g++]}else g+=mt*nt;K+=nt;continue}let Ft=Math.ceil(mt/4),$t=Math.ceil(xt/4);for(let dt=0;dt<$t;dt++)for(let se=0;se<Ft;se++){if(Y&&h[g+2]>=52){let _t=h[g]<<8|h[g+1],Gt=_t&32768?_t&32767:~_t&65535;H.fill(Gt),g+=3}else{let _t=h[g]<<8|h[g+1],Gt=h[g+2]>>2,zt=32<<Gt,_e=_t+((h[g+2]<<4|h[g+3]>>4)&63)*(1<<Gt)-zt&65535,ge=_e+((h[g+3]<<2|h[g+4]>>6)&63)*(1<<Gt)-zt&65535,te=ge+(h[g+4]&63)*(1<<Gt)-zt&65535,Wt=_t+(h[g+5]>>2&63)*(1<<Gt)-zt&65535,Me=_e+((h[g+5]<<4|h[g+6]>>4)&63)*(1<<Gt)-zt&65535,De=ge+((h[g+6]<<2|h[g+7]>>6)&63)*(1<<Gt)-zt&65535,ee=te+(h[g+7]&63)*(1<<Gt)-zt&65535,Ce=Wt+(h[g+8]>>2&63)*(1<<Gt)-zt&65535,sn=Me+((h[g+8]<<4|h[g+9]>>4)&63)*(1<<Gt)-zt&65535,Di=De+((h[g+9]<<2|h[g+10]>>6)&63)*(1<<Gt)-zt&65535,Jn=ee+(h[g+10]&63)*(1<<Gt)-zt&65535,ji=Ce+(h[g+11]>>2&63)*(1<<Gt)-zt&65535,Co=sn+((h[g+11]<<4|h[g+12]>>4)&63)*(1<<Gt)-zt&65535,Io=Di+((h[g+12]<<2|h[g+13]>>6)&63)*(1<<Gt)-zt&65535,Po=Jn+(h[g+13]&63)*(1<<Gt)-zt&65535,pr=[_t,Wt,Ce,ji,_e,Me,sn,Co,ge,De,Di,Io,te,ee,Jn,Po];for(let xs=0;xs<16;xs++)H[xs]=pr[xs]&32768?pr[xs]&32767:~pr[xs]&65535;g+=14}if(tt.pLinear){if(D===null){D=new Uint16Array(65536);for(let _t=0;_t<65536;_t++)if((_t&31744)===31744||_t>32768)D[_t]=0;else{let Gt=Dt.fromHalfFloat(_t);D[_t]=Gt<=0?0:Dt.toHalfFloat(8*Math.log(Gt))}}for(let _t=0;_t<16;_t++)H[_t]=D[H[_t]]}for(let _t=0;_t<4;_t++){let Gt=dt*4+_t;if(!(Gt>=xt))for(let zt=0;zt<4;zt++){let _e=se*4+zt;if(_e>=mt)continue;let ge=H[_t*4+zt];for(let te=0;te<tt.ySampling;te++){let Wt=Gt*tt.ySampling+te;if(!(Wt>=b))for(let Me=0;Me<tt.xSampling;Me++){let De=_e*tt.xSampling+Me;if(De>=E)continue;let ee=Wt*E*C+K*E+De*2;G[ee]=ge&255,G[ee+1]=ge>>8&255}}}}}K+=2}return new DataView(G.buffer)}function Q(f){let h=f.viewer,g={value:f.offset.value},E=new Uint8Array(f.columns*f.lines*(f.inputChannels.length*f.type*2)),b={version:N(h,g),unknownUncompressedSize:N(h,g),unknownCompressedSize:N(h,g),acCompressedSize:N(h,g),dcCompressedSize:N(h,g),rleCompressedSize:N(h,g),rleUncompressedSize:N(h,g),rleRawSize:N(h,g),totalAcUncompressedCount:N(h,g),totalDcUncompressedCount:N(h,g),acCompression:N(h,g)};if(b.version<2)throw new Error("THREE.EXRLoader: "+en.compression+" version "+b.version+" is unsupported");let F=new Array,C=Et(h,g)-2;for(;C>0;){let xt=gt(h.buffer,g),yt=Vt(h,g),Ft=yt>>2&3,$t=(yt>>4)-1,dt=new Int8Array([$t])[0],se=Vt(h,g);F.push({name:xt,index:dt,type:se,compression:Ft}),C-=xt.length+3}let Y=en.channels,G=new Array(f.inputChannels.length);for(let xt=0;xt<f.inputChannels.length;++xt){let yt=G[xt]={},Ft=Y[xt];yt.name=Ft.name,yt.compression=0,yt.decoded=!1,yt.type=Ft.pixelType,yt.pLinear=Ft.pLinear,yt.width=f.columns,yt.height=f.lines}let H={idx:new Array(3)};for(let xt=0;xt<f.inputChannels.length;++xt){let yt=G[xt],Ft=yt.name.lastIndexOf("."),$t=Ft>=0?yt.name.substring(Ft+1):yt.name;for(let dt=0;dt<F.length;++dt){let se=F[dt];$t===se.name&&yt.type===se.type&&(yt.compression=se.compression,se.index>=0&&(H.idx[se.index]=xt),yt.offset=xt)}}let K,rt,tt;if(b.acCompressedSize>0)switch(b.acCompression){case 0:K=new Uint16Array(b.totalAcUncompressedCount),ue(f.array,h,g,b.acCompressedSize,K,b.totalAcUncompressedCount);break;case 1:let xt=f.array.slice(g.value,g.value+b.totalAcUncompressedCount),yt=tr(xt);K=new Uint16Array(yt.buffer),g.value+=b.totalAcUncompressedCount;break}if(b.dcCompressedSize>0){let xt={array:f.array,offset:g,size:b.dcCompressedSize};rt=new Uint16Array(Jt(xt).buffer),g.value+=b.dcCompressedSize}if(b.rleRawSize>0){let xt=f.array.slice(g.value,g.value+b.rleCompressedSize),yt=tr(xt);tt=ut(yt.buffer),g.value+=b.rleCompressedSize}let nt=0,mt=new Array(G.length);for(let xt=0;xt<mt.length;++xt)mt[xt]=new Array;for(let xt=0;xt<f.lines;++xt)for(let yt=0;yt<G.length;++yt)mt[yt].push(nt),nt+=G[yt].width*f.type*2;H.idx[0]!==void 0&&G[H.idx[0]]&&ct(H,mt,G,K,rt,E);for(let xt=0;xt<G.length;++xt){let yt=G[xt];if(!yt.decoded)switch(yt.compression){case 2:let Ft=0,$t=0;for(let dt=0;dt<f.lines;++dt){let se=mt[xt][Ft];for(let _t=0;_t<yt.width;++_t){for(let Gt=0;Gt<2*yt.type;++Gt)E[se++]=tt[$t+Gt*yt.width*yt.height];$t++}Ft++}break;case 1:Ht(xt,mt,G,K,rt,E);break;default:throw new Error("THREE.EXRLoader: unsupported channel compression")}}return new DataView(E.buffer)}function gt(f,h){let g=new Uint8Array(f),E=0;for(;g[h.value+E]!=0;)E+=1;let b=new TextDecoder().decode(g.slice(h.value,h.value+E));return h.value=h.value+E+1,b}function ht(f,h,g){let E=new TextDecoder().decode(new Uint8Array(f).slice(h.value,h.value+g));return h.value=h.value+g,E}function Ct(f,h){let g=it(f,h),E=st(f,h);return[g,E]}function Ut(f,h){let g=st(f,h),E=st(f,h);return[g,E]}function it(f,h){let g=f.getInt32(h.value,!0);return h.value=h.value+4,g}function st(f,h){let g=f.getUint32(h.value,!0);return h.value=h.value+4,g}function It(f,h){let g=f[h.value];return h.value=h.value+1,g}function Vt(f,h){let g=f.getUint8(h.value);return h.value=h.value+1,g}let N=function(f,h){let g=Number(f.getBigInt64(h.value,!0));return h.value+=8,g};function $(f,h){let g=f.getFloat32(h.value,!0);return h.value+=4,g}function vt(f,h){return Dt.toHalfFloat($(f,h))}function Et(f,h){let g=f.getUint16(h.value,!0);return h.value+=2,g}function Nt(f,h){return Dt.fromHalfFloat(Et(f,h))}function Ot(f,h,g,E){let b=g.value,F=[];for(;g.value<b+E-1;){let C=gt(h,g),Y=it(f,g),G=Vt(f,g);g.value+=3;let H=it(f,g),K=it(f,g);F.push({name:C,pixelType:Y,pLinear:G,xSampling:H,ySampling:K})}return g.value+=1,F}function ie(f,h){let g=$(f,h),E=$(f,h),b=$(f,h),F=$(f,h),C=$(f,h),Y=$(f,h),G=$(f,h),H=$(f,h);return{redX:g,redY:E,greenX:b,greenY:F,blueX:C,blueY:Y,whiteX:G,whiteY:H}}function Mt(f,h){let g=["NO_COMPRESSION","RLE_COMPRESSION","ZIPS_COMPRESSION","ZIP_COMPRESSION","PIZ_COMPRESSION","PXR24_COMPRESSION","B44_COMPRESSION","B44A_COMPRESSION","DWAA_COMPRESSION","DWAB_COMPRESSION"],E=Vt(f,h);return g[E]}function pe(f,h){let g=it(f,h),E=it(f,h),b=it(f,h),F=it(f,h);return{xMin:g,yMin:E,xMax:b,yMax:F}}function Qt(f,h){let g=["INCREASING_Y","DECREASING_Y","RANDOM_Y"],E=Vt(f,h);return g[E]}function Bt(f,h){let g=["ENVMAP_LATLONG","ENVMAP_CUBE"],E=Vt(f,h);return g[E]}function me(f,h){let g=["ONE_LEVEL","MIPMAP_LEVELS","RIPMAP_LEVELS"],E=["ROUND_DOWN","ROUND_UP"],b=st(f,h),F=st(f,h),C=Vt(f,h);return{xSize:b,ySize:F,levelMode:g[C&15],roundingMode:E[C>>4]}}function ze(f,h){let g=$(f,h),E=$(f,h);return[g,E]}function _n(f,h){let g=$(f,h),E=$(f,h),b=$(f,h);return[g,E,b]}function Eo(f,h,g,E,b){if(E==="string"||E==="stringvector"||E==="iccProfile")return ht(h,g,b);if(E==="chlist")return Ot(f,h,g,b);if(E==="chromaticities")return ie(f,g);if(E==="compression")return Mt(f,g);if(E==="box2i")return pe(f,g);if(E==="envmap")return Bt(f,g);if(E==="tiledesc")return me(f,g);if(E==="lineOrder")return Qt(f,g);if(E==="float")return $(f,g);if(E==="v2f")return ze(f,g);if(E==="v3f")return _n(f,g);if(E==="int")return it(f,g);if(E==="rational")return Ct(f,g);if(E==="timecode")return Ut(f,g);if(E==="preview"||E==="deepImageState"||E==="idmanifest")return g.value+=b,"skipped";g.value+=b}function hr(f,h){let g=Math.log2(f);return h=="ROUND_DOWN"?Math.floor(g):Math.ceil(g)}function Xl(f,h,g){let E=0;switch(f.levelMode){case"ONE_LEVEL":E=1;break;case"MIPMAP_LEVELS":E=hr(Math.max(h,g),f.roundingMode)+1;break;case"RIPMAP_LEVELS":throw new Error("THREE.EXRLoader: RIPMAP_LEVELS tiles currently unsupported.")}return E}function ur(f,h,g,E){let b=new Array(f);for(let F=0;F<f;F++){let C=1<<F,Y=h/C|0;E=="ROUND_UP"&&Y*C<h&&(Y+=1);let G=Math.max(Y,1);b[F]=(G+g-1)/g|0}return b}function Ao(){let f=this,h=f.offset,g={value:0};for(let E=0;E<f.tileCount;E++){let b=it(f.viewer,h),F=it(f.viewer,h);h.value+=8,f.size=st(f.viewer,h);let C=b*f.blockWidth,Y=F*f.blockHeight;f.columns=C+f.blockWidth>f.width?f.width-C:f.blockWidth,f.lines=Y+f.blockHeight>f.height?f.height-Y:f.blockHeight;let G=f.columns*f.totalBytes,K=f.size<f.lines*G?f.uncompress(f):bt(f);h.value+=f.size;for(let rt=0;rt<f.lines;rt++){let tt=rt*f.columns*f.totalBytes;for(let nt=0;nt<f.inputChannels.length;nt++){let mt=en.channels[nt].name,xt=f.channelByteOffsets[mt]*f.columns,yt=f.decodeChannels[mt];if(yt===void 0)continue;g.value=tt+xt;let Ft=(f.height-(1+Y+rt))*f.outLineWidth;for(let $t=0;$t<f.columns;$t++){let dt=Ft+($t+C)*f.outputChannels+yt;f.byteArray[dt]=f.getter(K,g)}}}}}function ui(){let f=this,h=f.offset,g={value:0};for(let E=0;E<f.height/f.blockHeight;E++){let b=it(f.viewer,h)-en.dataWindow.yMin;f.size=st(f.viewer,h),f.lines=b+f.blockHeight>f.height?f.height-b:f.blockHeight;let F=f.columns*f.totalBytes,Y=f.size<f.lines*F?f.uncompress(f):bt(f);h.value+=f.size;for(let G=0;G<f.lines;G++){let H=b+G,K=G*F,rt=(f.height-1-H)*f.outLineWidth;for(let tt=0;tt<f.inputChannels.length;tt++){let nt=en.channels[tt].name,mt=f.channelByteOffsets[nt]*f.columns,xt=f.decodeChannels[nt];if(xt!==void 0){g.value=K+mt;for(let yt=0;yt<f.columns;yt++){let Ft=rt+yt*f.outputChannels+xt;f.byteArray[Ft]=f.getter(Y,g)}}}}}}function fr(){let f=this,h=f.chunkOffsets,g={value:0};for(let E=0;E<h.length;E++){let b={value:h[E]};b.value+=4;let F=it(f.viewer,b)-en.dataWindow.yMin;f.size=st(f.viewer,b),f.lines=F+f.blockHeight>f.height?f.height-F:f.blockHeight;let C=f.columns*f.totalBytes,Y=f.size<f.lines*C,G=f.offset;f.offset=b;let H=Y?f.uncompress(f):bt(f);f.offset=G;for(let K=0;K<f.lines;K++){let rt=F+K,tt=K*C,nt=(f.height-1-rt)*f.outLineWidth;for(let mt=0;mt<f.inputChannels.length;mt++){let xt=en.channels[mt].name,yt=f.channelByteOffsets[xt]*f.columns,Ft=f.decodeChannels[xt];if(Ft!==void 0){g.value=tt+yt;for(let $t=0;$t<f.columns;$t++){let dt=nt+$t*f.outputChannels+Ft;f.byteArray[dt]=f.getter(H,g)}}}}}}function dr(f,h,g,E){if(g===0)return null;let b=f.slice(h,h+g);switch(E){case"NO_COMPRESSION":return new DataView(b.buffer,b.byteOffset,b.byteLength);case"RLE_COMPRESSION":{let F=new Uint8Array(ut(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength))),C=new Uint8Array(F.length);return Rt(F),W(F,C),new DataView(C.buffer)}case"ZIPS_COMPRESSION":{let F=tr(b),C=new Uint8Array(F.length);return Rt(F),W(F,C),new DataView(C.buffer)}default:throw new Error("THREE.EXRLoader: "+E+" is unsupported for deep data")}}function wo(){let f=this,h=f.chunkOffsets,g=f.width,E=f.height,b=f.deepChannels,F=en.compression,C=f.multiPart,Y=f.decodeChannels,G=f.outputChannels,H=f.byteArray instanceof Uint16Array,K=-1;for(let rt=0;rt<b.length;rt++)if(b[rt].name==="A"){K=rt;break}for(let rt=0;rt<h.length;rt++){let tt={value:h[rt]};C&&(tt.value+=4);let nt=it(f.viewer,tt)-en.dataWindow.yMin,mt=N(f.viewer,tt),xt=N(f.viewer,tt);N(f.viewer,tt);let yt=dr(f.array,tt.value,mt,F);if(tt.value+=mt,yt===null)continue;let Ft=new Uint32Array(g);for(let zt=0;zt<g;zt++)Ft[zt]=yt.getUint32(zt*4,!0);let $t=Ft[g-1];if($t===0){tt.value+=xt;continue}let dt=dr(f.array,tt.value,xt,F),se=[],_t=0;for(let zt=0;zt<b.length;zt++)se.push(_t),_t+=$t*b[zt].bytesPerSample;let Gt=(E-1-nt)*f.outLineWidth;for(let zt=0;zt<g;zt++){let _e=zt===0?0:Ft[zt-1],te=Ft[zt]-_e;if(te===0)continue;let Wt=new Float32Array(G),Me=0;for(let ee=0;ee<te;ee++){let Ce=_e+ee,sn=1-Me;if(sn<=0)break;let Di=1;if(K>=0){let Jn=b[K].bytesPerSample,ji=se[K]+Ce*Jn;Di=Jn===2?Dt.fromHalfFloat(dt.getUint16(ji,!0)):dt.getFloat32(ji,!0)}for(let Jn=0;Jn<b.length;Jn++){let ji=b[Jn],Co=Y[ji.name];if(Co===void 0)continue;let Io=ji.bytesPerSample,Po=se[Jn]+Ce*Io,pr=Io===2?Dt.fromHalfFloat(dt.getUint16(Po,!0)):dt.getFloat32(Po,!0);Wt[Co]+=pr*sn}Me+=Di*sn}Y.A!==void 0&&(Wt[Y.A]=Me);let De=Gt+zt*G;for(let ee=0;ee<G;ee++)f.byteArray[De+ee]=H?Dt.toHalfFloat(Wt[ee]):Wt[ee]}}}function Qi(f,h,g){let E={},b=!1;for(;;){let F=gt(h,g);if(F==="")break;b=!0;let C=gt(h,g),Y=st(f,g),G=Eo(f,h,g,C,Y);G===void 0?console.warn(`THREE.EXRLoader: Skipped unknown header attribute type '${C}'.`):E[F]=G}return b?E:null}function _o(f,h,g){if(f.getUint32(0,!0)!=20000630)throw new Error("THREE.EXRLoader: Provided file doesn't appear to be in OpenEXR format.");let E=f.getUint8(4),b=f.getUint8(5),F={singleTile:!!(b&2),longName:!!(b&4),deepFormat:!!(b&8),multiPart:!!(b&16)};g.value=8;let C=[];if(F.multiPart){for(;;){let Y=Qi(f,h,g);if(Y===null)break;Y.version=E,Y.spec=F,C.push(Y)}if(C.length===0)throw new Error("THREE.EXRLoader: No valid part headers found.")}else{let Y=Qi(f,h,g);Y.version=E,Y.spec=F,C.push(Y)}return C}function bo(f,h,g,E,b,F){let C={size:0,viewer:h,array:g,offset:E,width:f.dataWindow.xMax-f.dataWindow.xMin+1,height:f.dataWindow.yMax-f.dataWindow.yMin+1,inputChannels:f.channels,channelByteOffsets:{},shouldExpand:!1,yCbCr:!1,totalBytes:null,columns:null,lines:null,type:null,uncompress:null,getter:null,format:null,colorSpace:Rn};switch(f.compression){case"NO_COMPRESSION":C.blockHeight=1,C.uncompress=bt;break;case"RLE_COMPRESSION":C.blockHeight=1,C.uncompress=Fe;break;case"ZIPS_COMPRESSION":C.blockHeight=1,C.uncompress=Jt;break;case"ZIP_COMPRESSION":C.blockHeight=16,C.uncompress=Jt;break;case"PIZ_COMPRESSION":C.blockHeight=32,C.uncompress=le;break;case"PXR24_COMPRESSION":C.blockHeight=16,C.uncompress=P;break;case"B44_COMPRESSION":case"B44A_COMPRESSION":C.blockHeight=32,C.uncompress=S;break;case"DWAA_COMPRESSION":C.blockHeight=32,C.uncompress=Q;break;case"DWAB_COMPRESSION":C.blockHeight=256,C.uncompress=Q;break;default:throw new Error("THREE.EXRLoader: "+f.compression+" is unsupported")}let Y={};for(let tt of f.channels)switch(tt.name){case"BY":case"RY":case"Y":case"R":case"G":case"B":case"A":Y[tt.name]=!0,C.type=tt.pixelType}let G=!1,H=!1;if(Y.Y&&Y.RY&&Y.BY)C.outputChannels=4,C.yCbCr=!0;else if(Y.R&&Y.G&&Y.B)C.outputChannels=4;else if(Y.Y)C.outputChannels=1;else throw new Error("THREE.EXRLoader: file contains unsupported data channels.");switch(C.outputChannels){case 4:F==Ze?(G=!Y.A,C.format=Ze,C.colorSpace=Rn,C.outputChannels=4,C.decodeChannels={R:0,G:1,B:2,A:3}):F==yn?(C.format=yn,C.colorSpace=Rn,C.outputChannels=2,C.decodeChannels={R:0,G:1}):F==bi?(C.format=bi,C.colorSpace=Rn,C.outputChannels=1,C.decodeChannels={R:0}):H=!0;break;case 1:F==Ze?(G=!0,C.format=Ze,C.colorSpace=Rn,C.outputChannels=4,C.shouldExpand=!0,C.decodeChannels={Y:0}):F==yn?(C.format=yn,C.colorSpace=Rn,C.outputChannels=2,C.shouldExpand=!0,C.decodeChannels={Y:0}):F==bi?(C.format=bi,C.colorSpace=Rn,C.outputChannels=1,C.decodeChannels={Y:0}):H=!0;break;default:H=!0}if(H)throw new Error("THREE.EXRLoader: invalid output format for specified file.");if(C.yCbCr&&(C.format=Ze,C.outputChannels=4,C.decodeChannels={Y:0,RY:1,BY:2},G=!0),C.type==1)switch(b){case Qe:C.getter=Nt;break;case rn:C.getter=Et;break}else if(C.type==2)switch(b){case Qe:C.getter=$;break;case rn:C.getter=vt}else throw new Error("THREE.EXRLoader: unsupported pixelType "+C.type+" for "+f.compression+".");C.columns=C.width;let K=C.width*C.height*C.outputChannels;switch(b){case Qe:C.byteArray=new Float32Array(K),G&&C.byteArray.fill(1,0,K);break;case rn:C.byteArray=new Uint16Array(K),G&&C.byteArray.fill(15360,0,K);break;default:console.error("THREE.EXRLoader: unsupported type: ",b);break}let rt=0;for(let tt of f.channels)C.decodeChannels[tt.name]!==void 0&&(C.channelByteOffsets[tt.name]=rt),rt+=tt.pixelType*2;if(C.totalBytes=rt,C.outLineWidth=C.width*C.outputChannels,f.spec.deepFormat){C.deepChannels=[];let tt=0;for(let nt of f.channels){let mt=nt.pixelType===0?4:nt.pixelType*2;C.deepChannels.push({name:nt.name,pixelType:nt.pixelType,bytesPerSample:mt}),tt+=mt}C.deepBytesPerSample=tt,C.chunkOffsets=f._chunkOffsets,C.multiPart=f.spec.multiPart,C.decode=wo.bind(C)}else if(f.spec.singleTile){C.blockHeight=f.tiles.ySize,C.blockWidth=f.tiles.xSize;let tt=Xl(f.tiles,C.width,C.height),nt=ur(tt,C.width,f.tiles.xSize,f.tiles.roundingMode),mt=ur(tt,C.height,f.tiles.ySize,f.tiles.roundingMode);C.tileCount=nt[0]*mt[0];for(let xt=0;xt<tt;xt++)for(let yt=0;yt<mt[xt];yt++)for(let Ft=0;Ft<nt[xt];Ft++)N(h,E);C.decode=Ao.bind(C)}else if(f.spec.multiPart)C.blockWidth=C.width,C.chunkOffsets=f._chunkOffsets,C.decode=fr.bind(C);else{C.blockWidth=C.width;let tt=Math.ceil(C.height/C.blockHeight);for(let nt=0;nt<tt;nt++)N(h,E);C.decode=ui.bind(C)}return C}let jn={value:0},gs=new DataView(t),To=new Uint8Array(t),Zi=_o(gs,t,jn),Ro=Math.max(0,Math.min(this.part,Zi.length-1)),en=Zi[Ro];if(en.spec.multiPart||en.spec.deepFormat)for(let f=0;f<Zi.length;f++){let h=Zi[f].chunkCount;if(f===Ro){en._chunkOffsets=[];for(let g=0;g<h;g++)en._chunkOffsets.push(N(gs,jn))}else for(let g=0;g<h;g++)N(gs,jn)}let gn=bo(en,gs,To,jn,this.type,this.outputFormat);if(gn.decode(),gn.shouldExpand){let f=gn.byteArray;if(this.outputFormat==Ze)for(let h=0;h<f.length;h+=4)f[h+2]=f[h+1]=f[h];else if(this.outputFormat==yn)for(let h=0;h<f.length;h+=2)f[h+1]=f[h]}if(gn.yCbCr){let f=gn.byteArray,h=gn.width*gn.height;if(this.type===rn)for(let g=0;g<h;g++){let E=g*4,b=Dt.fromHalfFloat(f[E]),F=Dt.fromHalfFloat(f[E+1]),C=Dt.fromHalfFloat(f[E+2]),Y=(1+F)*b,G=(1+C)*b,H=(b-Y*.2126-G*.0722)/.7152;f[E]=Dt.toHalfFloat(Math.max(0,Y)),f[E+1]=Dt.toHalfFloat(Math.max(0,H)),f[E+2]=Dt.toHalfFloat(Math.max(0,G))}else for(let g=0;g<h;g++){let E=g*4,b=f[E],F=f[E+1],C=f[E+2],Y=(1+F)*b,G=(1+C)*b;f[E]=Math.max(0,Y),f[E+1]=Math.max(0,(b-Y*.2126-G*.0722)/.7152),f[E+2]=Math.max(0,G)}}return{header:en,width:gn.width,height:gn.height,data:gn.byteArray,format:gn.format,colorSpace:gn.colorSpace,type:this.type,minFilter:Oe,magFilter:Oe,generateMipmaps:!1,flipY:!1}}setDataType(t){return this.type=t,this}setOutputFormat(t){return this.outputFormat=t,this}setPart(t){return this.part=t,this}};var jf="data:application/exr;base64,di8xAQIAAABjaGFubmVscwBjaGxpc3QANwAAAEIAAQAAAAAAAAABAAAAAQAAAEcAAQAAAAAAAAABAAAAAQAAAFIAAQAAAAAAAAABAAAAAQAAAABjb21wcmVzc2lvbgBjb21wcmVzc2lvbgABAAAACWRhdGFXaW5kb3cAYm94MmkAEAAAAAAAAAAAAAAA/wEAAP8AAABkaXNwbGF5V2luZG93AGJveDJpABAAAAAAAAAAAAAAAP8BAAD/AAAAbGluZU9yZGVyAGxpbmVPcmRlcgABAAAAAHBpeGVsQXNwZWN0UmF0aW8AZmxvYXQABAAAAAAAgD9zY3JlZW5XaW5kb3dDZW50ZXIAdjJmAAgAAAAAAAAAAAAAAHNjcmVlbldpbmRvd1dpZHRoAGZsb2F0AAQAAAAAAIA/AEEBAAAAAAAAAAAAAOaGAQACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAXawEAAAAAAGkbAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmNgBAAAAAAAAGAAAAAAAAAAAAAAAAAAADgBSABQBRwAkAUIANAEAAAAAJv8AAA8NAACa7woAAAAAABP///////////////////////////////////64T////////qG////Qz///9BP/kn/5G/+Tv/kX95K/eR/3k/95H/eSv3kj95P/eRPzkv85J/OUPzkf85L/OSfzlD85G/OTPzkn85Q/OSPzkz85K/OUPzkb8ZN/GSvxlH8ZJ/GTfxkr8ZR/GSPxk38ZK/GUfxkn8ZN/GS/xlD8ZI/GTfxkr8ZR/GSvxk78ZL/OSfxk38ZL/OSvxk38ZL/OSPwk78JL/GSvwk78JM/GSfwk78JL/CUfwkv8JN/CTPxkn8JO/CTPxkv8JO/CTPxkr8JP/CTPxkv8JO/CTPxkn8JO/CTPxkv8JP/CTfxkr8JO/CTPxkv8JQ/CTPxkr8JQ/CTPxkv8JP/CTfwlH8JL/CUPwk38ZM/CTvwk38ZK/AT/wE38BR/ATPwE/8BN/AUfwEv8BP/ATfwkz8BQ/ATfwFH8BK/AUPwE38JM/AUPwE78JL/AT/wE38JM/AT/wE38JK/AT/wE38JN/AT/wE78BR/AS/wFH8BN/AUfwE38BO/ATvwkv8BQ/ATfwkz8BP/ATvwkz8JO/CTfwFD8BP/CS/wFH8BO/CTfwFH8BO/CTPwE/8BO/CTvwE/8BO/CTPwE/8BO/CTfwFH8BP/CTPwE/8BO/AUfwE38JO/CS/wFD8BP/CTfwFD8BO/CTPwFH8BO/CTvwFD8BN/CTPwk78JN/AUfwE78JN/AT/wE78JP/CT/wkzw/w7xHw7xDw/8BM8R8O/ATfEPDvwEzxHw/8BO8R8P/ATvEfD/wE7xHw/8BM/ATvwE78BP/ATfwE/8BP8Q8P/ATfwE/8BO/AUfwE38JP/AUfwEz8BO/ATfwE/8BN8P8P/ATvEfD/wE3xDw/8BP/AT/wE3xHw/8BP/AUPwE3xHw/8BO8R8P/ATvEfD/wE/8JP8R8R/ATvwE78BO/ATvwE78BQ/ATvwE/xHw/8BR/ATvD/EPwE7xHw/8BO8R8P/AT/wFH8BN8Q8P/ATvEfD/wE7xHxH8BP8Q8Q/AT/EfEPwE7xH8FO/AT/wE/xHxH8JQ/AUPwFD8BO8R8P/AT/wFDxHw/8BQ8R8O/CTvEPEPwFH8JO8Q8P/AT/wk78BR/ATvwE/8BO/AUPwFH8BR/ATvwFH8BR/AUfwE/8BQ/AT/EfEfwE7w/xDxDw78BPARAR8O8P8RAQAR8QAR+QARAR8O8Q8P/ATvEfDwEQEfDgEQD/D/wFEBH48BEBHw/xDxEBH48BABHxD5EA/xHw/xDw/xH5EBEBEBDxD5EBDw8BEBDxHxHw4BEA/xHxEBEA/8BQ/ATvEfEADwEPEfEQEQEAEQEfDwEfkfEfEfwE8BEBHw8BH8DR8P/AUPEPD/wNABH5EBD5EBHw/8BQ/AUPwE/8BO/AUfEPEQEQEPEQEfj/EfEfwFHxHw8BEBHxH8BR/AUQEQEPEfEfEAEQEfEPEfD/wFH8BRARAR/B0fkPEfD/EfwVH8BPAR+Q/AUQEfwtDxD8BR8R8Q/AUQEfkfwFH8BR8R8R/AT/wE/8BRARAR8R8R8P/AUfEfEfwFH8BR8R8Q/AUfwNEBHxH8BQ8R8RAR+QARAR8R/AUQEQEfEfwFH8NR8R/AUQEfwFH5H8RR/DUfEfEfwVD8NR8R/BUfwVD8BQ+RAR+RAQ/A0fwNH5H8BRAQ8Q/B0QEQEQEPEPwFD8BR/A0PEfUe0PEfwFEBDxH8BR8R8R/AUQEfEfwNEBD8DQ+R/AUfxFH8BR7RR/AUfkfwVHxHxD8DR8R/EUfkfEfwFHxH8TRAR/CUfkQEfwVHxD8FR/BUfw1HxD8LR/AUQEfEfwlHxD8NQ/AUfwND8BR+R8R/AUPwVHxH8BR/B0fEfwNHxH8BR/AUfwlH8dRAR+Q/AUfwdEBH8NR8R/BUfx1EBH8LR8R/AUQEfwVH8NR/L0QEfwtH8BR/JUPxNH8HR/GUfUfwdFH8BRAR7R8R/AUfwFD8NR8R/DUEfwJHxH8UR8R/DEfwdH8GR/AUfkf2VH9ER/GEf0ZH9IR/C0fylH8MR/JUfx1H8kR/HUQEe0fzxH9uR/FUfUfxdH8JRAR/N0fxRH8pR/EEf35H//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+hP///////+ob///9Df///0E/+Sf/kb/5N/+Rf3kr95H/eTv3kf95K/eSP3k795E/OS/zkj85P/OR/zkv85J/OUfzkb85M/OSfzlD85I/OTPzkr85Q/ORvxkz8ZK/GUfxkn8ZM/GSvxlD8ZI/GTfxkr85K/GTfxkv8ZR/GR/xk38ZL/OSvxk38ZL/OSfxk38ZL/OSvxk78ZL/GUfxkj8JO/CS/xkr8JO/CTPxkn8JO/CTPxkv8JN/CTPwlH8JJ/CT/wkz8JR/CS/wk78JN/CUfwkr8JO/CTPwlH8JL/CT/wkz8ZJ/CTvwkz8JR/CS/wk/8JM/GSvwk78JN/GS/wk/8JN/GSvwk78JM/GS/wk/8JN/GS/wk/8JN/GTPwk78JN/CUfwkr8BR/ATPwkz8BO/ATfwkv8BP/ATfwk38BP/ATvwFH8BK/ATvwE38JM/AUPwE78JL/AUfwE78JM/AUfwE78BR/ASvwFH8BN/AUfwEz8BP/ATvwkv8BQ/ATvwk38BP/ATvwFH8BL/AUPwE38JN/CTvwkz8BR/ATvwk78BR/ATvwkv8BQ/ATfwk38BP/AUfwkz8BP/ATvwk38BP/ATvwkz8BR/ATfwFH8BM/AUfwE78JN/AT/wE/8BR/ATfwE/8BQ/CS/wFH8BO/CTvwE/8BO/CTPwFD8BQ/CTvwFH8BP/CTPwFD8BO/CTfwFH8BN/CTfwFH8BO/CTvwE/8BP/CTPD/DvwE7xHw/8BN/ATvwE38BQ/ATPEfDvwE3xHw/xHw3xHw78BN/AUPwEzw/w78BN/ATvwE7xHw78BO8Q8Q/ATPEfD/wE7xHw/8BN8P8R/ATvEPD/wE3xDw/8BO8R8R/ATfwFD8BP/AT/wE38BP8R8O8R8R8R8O/AUPwFD8BP/ATfEfD/wE7xHxH8BO/AUfwE/xHxD8BO8R8P/ATvEfwU/xDw/8BP/AT/wE78BP/AT/D/EfwE78BQ/AT/wFD8BN8Q8Q/AT/wVHw/w/w/8BP/AUPwE38BP/ATvwFD8BO8R8P/AUPwFD8BO/AUPwE78JO8R8R/AT/wFD8BO/AUfwE78JP/AUfwFDxD8FO/AT/wE/8JO8R8Q/AT/wFH8BO/AUfEfD/wFD8BP/AUfwE/8BQ/ATvwFD8BQ/AUfwVHxD8BR/AT/wE4BEBEBEA/xDw4BEA/xABEBEBEA4BH48BH43w/w/8BOAPAR8Q8RARAP8RARAP8R8OARAR8P8R8P8P+RAR8P8RARAP8Q8P8Q8PARAQ8PAQAPAQAP8Q8Q8R8Q8R8P8Q8PAQ+P8R8P/ATgEQEfEPD/wVD8BQ8RARAR/ATvwFH8BP8Q8Q8R8R8R8R/ATvwFHxHxABEBDxABH48A/8HQ/BUfD/EPwlH8BR8RAR+Q/AUAEQEfj/kfEfEfEfDwEQEfEQEfwFH8BRAR8R8R8QAR+OARARARAP8Q8P/BUPEPEfwFDxDw/w/xHw/xH8VQ/E0QEfEPwFH8BQ/AUfEfEfwE/8BR8QAR/A0fwFD8FR8RARAR/AUPEPEfD/wdH8FQAR8PARAQ8RAR+R/C0fwdEBEBHw8BD4/8BR/AT/EfwVD8BR/AUAEQEPwVH8BQ/AUPEfwVH5EBD8BR8Q/BUfwFEBD8HRAR+QAR+R/CUfwFDtHtEBEBDxEA/tH8ERAQARAR/AUfEPwVHxD8BR/AUPwNH5DxEBH8DR/AUfwFH8BRAR+RARARAR/D0fEQEfwdH8BR/CUfkPwFEBHxH5HxHxH5D8FR8RAR/B0fwFH8FR8R/A0fkfEfkQD/xFH8NR/A0fwdEBH8CR/CEfkfxFH5EBHxH8FR/CUQEPkfwFH8pR/CUfxBH8IRARAQAR/BUQEfwdABEBH8FRAR+R/AUPxFH8RR8R+RAR/REfxxH8PR/I0fEfwtH8RR/K0fxhH8gR/EEfwNH8bR/FUfxRH8GRARQAR9R/B0e0fwpH8JR/OEfwlH9cR/GUfzpH8WR/Y0fwlH9sR/YEf1hH9CR/pUf5FH+dR/ikf69H9AR////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////yIQAUYccgggkkkoos0044404404489FFFDtEBFFEBo2507rtVjZ1majG16pmqfNb+AM2rGPz5CRD0cmdyKhKWaCOZ6I1mY2pfnonsjIRqfgndlbGU/UFRKT2l+fBpGMfPqntmX5FZ9DraZolhYwxnIz4uox8/C71WZojz+DsWVdx5rYkvnH1E/RLTKsY+TCfhesfjNEfPoJJZWomKVzEOw1+/AZZZ3Z+SBGIxO/AbDkIxUOc/X7T2/RLEsy2fpeEYzJ+Ql3LRSKrMxWbGw2K34SfL8+F1dqEZfXtHx5Gnyk/JQbr69U0ZfL5Bhd+T00Ean8HxXk08a7kYSMz5Gxl+RNAwu/pUkzL5jN/A4u2NjDLsMJQV83CL5kk7nolUpazXpByOqqsmlYlmX56poaooJ/Q9xhjn0E4diY2DT5Zx+Rs+rVM1GRP6ejUZmKfnwKpzX1FajhfNbE/DXzGKvz4D0P5mMRjIz2g0CrGUW7EoZfuxvqpVEvz4IB2K2VqZn5Bontp8mtJNfGGpn5LDsVGRL8+QaRApWMy9jcQpb+Y0CA69YqVH75VCOz41BoHkYlFU1zNPmJczhH332zk+jrY1+XXiwDTcdmc1M5kah3Rpn9m8ZqK/RYmEcim15oKA5Wqzg3iq1BsThJz8RMoN8alW/ANI7WwrRnYxnJfW/hpqO5G/J2KdCOeiE6QImJkzsbFRkwtn5LZZma/CBW69WJ/Qmyuo2lm0rrMvnfiaViZmvw9WF++sKZ1GqhEbOyKmMZoaZ+nozsKhHZ+XRmwrkxnrBK7Na9rjGWc96teqdoal8mNesKVSrUImtzJZxnfhVbYyM+uGsVG750GUsrCy0NxqCkqhueNcVzIqfrnzCM+4Udqn4aM0rFROxhp+ei2YmNjSRron55mn6Sd/RPdA1x7aptNfmxkVsb+iQ2Mr9KqjHrM4Yu9UTXTTaqVclDqDHfFTOfJwzMxKDTHBo31SZaX4s/YqWaipjc+GpYrEjTnxlM76xsMqU5ipnK1Br6jfgzWz8bmUznwkZR2dmqflRLNPb8GUkGei4vW+UolGMhaqjGcmp3Ir1WmZ/Ds4/Iz1YmWxSO1ul+oK+EjKDPg5Pw6qiUDUkNIHfCSU/jpQK/jGQNZjY2VUEvn4bWPn6O0j+A7zNKxMYdfRfL8+DSXx1Sgr1g+tyHIonDqVSgqK+TKSHPgrbKsYzJjP4HwSN2azjHdr4NJfBXSCfkPhLSrJ2sZxnc1+fhmkM+rzcQUSK+BdM7GbnVmF9Z8VTM/PJSyjX4LjYxkf1GfAkNV/A9ZGfJCjJRyBZiZ+DSQRvPVOUhr8FxsKxmu1+szFb8GUs+BZfL6+BeSlWMRD0+vklmWUZ+BZyX59C3LlWT1PRZmYn8JUZ/T0TjO7+LwrCqKvGkTBZvoiTXwe3Hoxm/C6KKMIwVN2FUG1TNfNpF8/Aetl+Ru/DEbutjYxDS0NfW+iJKUvz0e1nPh2QrCsxKr5L6r4bWZ8FesqxPqnJWfUbrORTNMyY56IkNnHzRJr4FlArnwslVRULKq5EocjM/BIqUE/HJU/JokTXw56u1Cz9SQVkjRnwZRiXzvwVwiiznwtqSWPOthWX7WaaJOeqJED+Mis/SpaNyEfo8Vxj1R+aSyNQU/K/CWUE18FaCo0kN/Dx7KzB+sluyglmfRM1GMzE/p45GPa7Ikxz67n5MNbE4h1r8I+fNShz9POZ2Fs9pUVQP0a2opWNfm07Ron1TLVn5kZ4/PLRT8nxquVKqqpbDo0w58/hK2pej9EHUn1kT9adV2lajcfL9SrXV8XUZGbpIoaM+A95mPW34o9isowVOhLEOPdFfQkmpfMGo0kT+LpS9GpfvyGY5CsKnOOOSiaelr9ivhqMxsNuvkPearE1NfSZyh/WmYqUWdl7WdL5hoj++TNP3FvgPRysjY18+aKEoVjNNTU6zUS0k5+JSzO7+iw9GKivMihC0Iva/cQVFfFVLKPw6MiYl8+JA7jI2dMxUaszUNmK9Ey9GFZ381aUGeJIoKxNRLY1+IW1Pykgr4dqMxOb7R47UCUVJhVPn5A6KxBXogmaTOV5oN2qqwrFbU5TO1VRvykXz86g1GX55oJdyBG9cigzYp818NrHq5nquWQT5kJdyr800zqHTT5/G19OWhHIz7FRx2KijeZKDM2tpvwlVRnoqo6qzukfPNh0WhGMFg0apBkVVZuflUzNeqjMZ4ZQnaiXq23DDK9UaszjM/QO2qx+e0Ol6rUab1WsZmDNVufFbLM/K1LKod+xWKI17hwdMN2Jok1+wVY9Gt+jrZyKVoGFz6DqTxUSZNtViUGQ7cz8h1K/rksZn8AhRlGFcobNqUM62NfJjvqwrEvV+NqqmJ39FaBrCqMGTMUhmKfnzMZkKxP4LCMqvrfVBoVU7CqL6iWck16VF9fLoxGJnf0JwzVQjSLo2tQmnz+xquRO1XwdhXYlXf0OcI6rkJaYZRr8aXz8CxMsz7gZqK0wqjW4hyNpBv02JmK2vrd3Y3cif4CDbSsK4lmYYV+NGr5mvWWlBT99wcdp6SxmMqMZmK+Ep+FqjInzgTEIwrUEuKxtYztPowz9SfL1fVVRl8z5UG+oRVhVqqL6fOeEelsKvRJM/G5GbG+dDc2EUZklfj5rdimc+G4/Imvp0q4/PcGwfyrs02WoxKCmoM9VsxLNeqcRH+PqvKwOvWaWhzOxkb9Uq/Imq9HYRfmUSJ3+HlM7FUrhfm+/ZZ2v1WomMifD2UQlj9MxPwrGPyM+lox+K+VDlnVZbsbJHz9zJQZ6osTEwjPlQ5iUBmMfhjPwcipZ34W1DueVm1UqipSl8oJ+TkSzPo7qCd88ktGRkDWKMa/DiDPVykGPzw9askX0/EGb6JyN+clmarw9BW6lUY+simdfrOV8OiXzGeriyLM+dF3KR2JqJxmn58HFkE78O3+D7i0ZFVlIdyM/CpZAr+Q5XzpDWSjYnYovz4KvhLYlnPFkLLUtQN2NL8+DqKs/NRLOb5wi6qq+X1r8n4Owij6qs/gWb8iYWfKHcyJ+DmoEffv4RWpZGTlRmS/H58CxuSzvxWxMK58CEMo5kxpfmv35diHPxDPwFtWTGUtiL8fr1vg7E+q3UGfBGikDqzJQ76PIcn4kvzPgQ0pINbhfnycnWZ/IRjEGfAXMzquKumolBvzswjGRv5A1iYV9IRGwi9HkaMM334h30YmfRBPX1CMFTdL9nfnVUGfFbr8R+Qe86qzuM4h1mfjHzT89VLKZV9oFqrJyYcqgmJqN+cnIl9fKtRPpA9YWergsTsZ9bE/FIc9og0VYnI1J6L8mJn9ViX5nuVRqYyfkLOnMq5SHIn0YnFX5+OlAr5oQDVqnI1DM1GazP5UVkI+rmY/FfNC2aWVjIOVma/Ir83KQS+jDPhUazUo/S6WPqn6+UEvyN+FUcmN/YSioz7OYrlIowliCszcifVRrEEvz6ikNeNhIjUmabCOvxmmZ9XahVmn58bE5GRXmbbVZGPnYmKivmNW2JqJ9VZ+xjNeZMtZlDWzGRST9MZ+GmOfEmUGPzzIZmrRUK06Np+bNVFfRmMZn4H7UdfX2JbVlax9ZkYgz5GsU+c382sViaokZ5onfMVDW6gxmsfUZ8owqzWxPxuyzO+Nw3H+ildJjqSTpjJcVusmazkSzq/X8oVZrzHJI+V5kfL0P8ac5Rsa+tjSGT4SbX6J+ZqJflEion4qKzMl0+Ng3tVmo1gdSsgqJX7iRl33y+ZZaSNkad/JqMhGHebDiJI/pkXSgj6W6NBR6KOy/Zb8ojXMZ0kV43DlOxKKItk+oodnWJjCQT/o1dCsZVPww34pKcjY1++mDOeq9q6jppBmHTw0aT+rWoFqoxnPxIzT1c3xuKpxyr0VhL18xjJ6KiSP036uo16upSEbzxwE8QHzE2k7GdjbK03DR37j0YV+txBOT9hz24rHCUWF8xRN2zpHmvH8bE/S0IsznjUGVbdinVSWIUjr25JH30arEGfDsVfkV5KB21iUqybbqUoMpsZ8Gn4zv47IViQOdPtCThV8pDaJMJr4JaZ3N+d37DfpyalGNjUNQ39ukcxXa+NlBk/QTR2KzXXFIoJ31TNTj59BLO+0N+teijWQigytl8/pqtfvq6hqfge1T50bZOodr8AgUT9FWIoxM17gljKtIvMt0x32ZVifV3MfmT50NyKSOPbGIkmfyM+UM+cFAyjGRhrZiS+fhFaKL5+lclmfgT00GpLVsZGRONQZ6OZkSj8bCLO74sFLXbkSlTM5jNfFVLKNfGzj5jP4eN1WJkyYzFfDYV/FUZZnysNmZmRjZfKCvoapDVmvhXECWRn8PKRZ1qMxLMxs/kUzs+jmy/N3w9hobGRMJUkX5FM78ZEzGTn7sZ4ehQermIxM+qtMTE/MrYgnzpSZVzZcrsYXzXj8frRkTXyjuMqvn1xRiWZbMVKDdmM+FYlBnovnfKymopXIS0vmJ/dQ58TCM+QQ14lkbSUaSc9XaVZz4xFnEZ8glCtI7WtZkv34chnPoHbG+WE8VGoJkvn9Fh+RNezni0OJRV2ZjPVOb+GcQz5YnCtZGLROygr4BM0Kvw3HzGT5YZcNYWfWyiYY/Pg6irMK/jZZVzyBIsTOxiOYY78FX02UE+VOdVai/IyMQ7+HGxj89FHYnysrGqNbA/ViTDdz4OV+GdZV88QDL9yHEefg7M56LZ8qF5pkHaq84NG/gs+iaxmc84MJpHMjTsJRKHZ9FyqL8jPg1kT50i1GbNLPqkG/pyJQb8CQhzPOjFVKv04ihmMjfg6j8GUkGT7hjSRjIRFmETCt/HIy+fxtUzPuC5ajLJUzLMv30Tkz4/p6MK+4Lqn5KPPnPgWY1BnqpVGe4HzST8g7GGO/QetVfPq1GqxM19An8TjJ3ZMJfvouVVQb6IkqxTM+kCf7so5RyZMNivhWUO+ilKL1Z2K8SAfWbOZHRsUgmcz62MfXw2NfnkoPh2VO1zMl+fGzGRPqpRXjYY1tfsHal+Px+/G1KsI58TEoxOb5kQu6jFInYnDDPCP2WZjYn9RlBv2RY2JeVRmM6hx+fGxT6S/UcZmvNhZRM1CxVsSzjNPz40fxkTM+NRqqjkbGemICjkI1TsiUM/E4zkZ6I1mX5niULtVtaq5KqiWcQZ6v5DaZ0k59h+R19NyoyMmY3WZ9JLVfVVqnq+mLUa9XTsahqZ+KiUFes7dVZ18+NyBOIzNI1RhnwNcVfiPj/UlZhWN8MyOuichZVXM+J1FndfPwtCz1ZzzZlWaqYRjX4gzPhKMfPv3FZ8b22ZrB/WpGG1E0SM9Ea1NfmpIvRx+eNxxp3KVM05aMZmLbrowj38ItqoRV9V6yMZFeoKEOhGHGonMZ3Mms30UnqzlerSOS9VnPEwNtbVD+qfhhOeP0s34GqHPHIbq2KfRHprNfCW1+Io1rM+EiEu2ZmpaqYZDfejExm/K2Ivn0xSNVFZVbuTjMya9V6svpmfnVdej45HqMo1MmthHMjX631aRZyM9KJxnPE0fNW2qRNNI7fW1nPkI9BniYAnt5UbtVuIc3Yr9dsmFfUJUg34Dgq3dglt1I7kZO1vpI5vq5UzkbX2EseqUVaW6Yl+TG7voyqhn92FWUfEwJ44DwVO7QmKa00/TzBXFjk1ZhxCuL6OL7uO4vv9ptRMoM+kXPnY0j74egaAbRuiaRJRdPnD0TEnttO1ydul9wW7Z/iP1/A1crGYI/f1zVWZfpIn4CX2VqaOYsXlcZyqqCheML5TLeiSPbHeqi6X7rNejCO5GzvyGoWTR3QylY5ICZXTOmVzWWdMMisQT8LUgn4raRL69oSpl1PWNYzLO17OftaznwEukjT6artYX1+K7GRM/Oe4OFRma01Gl87X7KuPRz8VmfOgy4WGuRVxXvytZz3yzkZ4eg4q1sTjaVL5ivxZDPmG+cFPYVyJa+sL69UI9WM/EOV50OC1YrkGdhWJ+cqfykYx+ecCYWVjJ1LYxDsz87FPyp+qzJxGfPBMOycyDK0IvyMyKQZ8bCsxM/FYii9H1w4LRLJlmS+vxZVlH4Sfj1fIITCsKxkGkcz3YgmM+UXyI+fLBSys2NSivzImX74R8qxL88rHkJRkVU14/Fgvn4RVZmM88J6tTkalGyYT6qz8Zn5R9cdbG7FJEivhZFBn1UY/PFoTh+tMU/KQy+vjK9GsnIz2BQVmMejj6ZmM+FUGfCKPi2URWbKtEefWVz5RQZ4uAxYlFbYmZov1BPuOK1nhH1uZL58hDaozUqqtMKfv6LA/9Ey+fIQ2Oxi0SnzolBtX2jRPw5aJjEc+KhF8xPsWQEc2KNnkUUEzA26Yn4Koz5S1XPIUsNhzxsV5hga2Mn8OQr9GoV8XTzAkK7CSZYX0832DRfwdymc+DSsIs15CD9zY1Fxo83UNONdQ0V+nPVEhWXo+Lgg4bGTp1KlUX09y0TE/Isyh36EjIyJ8hAnY1plFaNiWZfj6+CtbGZz4NIqoxMs55UCdmdnd3djJQyc+CtaUGxnojbECteQBCtSjYROujImMikNGOfIevcGWJ8qB7HNx6S2bGMy/EE/XI4g34GyDM86IV+bLuhphu+jy0ZGM7+jZBuM55wjZCLPRqKHI0aJ+OfsTn6JOMz8AnSUZMLEBpH2M+DysY+fgyjUV4sDE3WUirEVUGv2KjPGpW5GUO/JqFZL582MK7tekZ47KDaa1zvRFlXEGsz8WrMxMV42F3h+rCWxppbafVO62kid7wjypWMQ5617iMKsz5sXiqh/jYOpbqDak5Wvwxr6Obk/DYmfJmHQrUOIBK3dfMVG87CRd96J3ZjGd8HaJFKxiHPNi4580iVRqCY2WrjSn9K7ufrYrxwQTir5krJZ2X5kHXONknrv0d2Zfn4jua9GK8mOleA7pa0rT50oKNC2mSKjOifnYVRiYn4arkxU5WeJZwhUjMSaWdOoMacs6SMvu9GKH76zPxLZmM18mOemVkBLGqnSUqNTL8qHN1pjj89Gm1GYrsZ+5GPpXPHJBRH8Vm7lTmPya36pXZfT69aUUCPiZs7EwNY2KxBu/Vaqyq+v3MhGJrw3BsD8MB1xkNAlkEW3Gmw49tmY2zbULlz2vtSy/l+v1tqsiltfn0Zc6XykzQMBvkwoCgOjlUIELIb4s18uEsUjUERhuob5iOTKb0wstY+NdlbCTakvzn0SJoR8/KI1qYlZ0YYWNO6+vaLoHY2aSDODJXKtfkYePi/3c4w1MotS7I/d9DXVcitcSJihpzPRdSr5qn4Edokz4506s6lkjZsl1DiSbY2jHOju+G4ij8HBY18iPnxwbXK6qscutSDKcd7W76U7T5+chF9eGcNuLVUY2TCZr6mUYx+fC0xUTm+Oh5qKtRrX1+ZWS+vV1FmfTDVSWVCJLGGNfCOKzE/GLK+TAdZ3VqyCWJRVfsZn7MTMVG+ijGeJYHacW1GNEh8mE/FbFfUYjMZvlAcSo7CUYa3X0hr3RM+i9FmfBhhOHBsSwLGmcp9Px6X5kLbE/GZFRsZ5oNNJGoaqb10aSJ8aku7nw6ZnxuB2NH+ThxqyVIKfUbG/BpZKM9EfzOeZDibNssQ6jtYyoy3aMGEHWYJ2/kPdbNxSLlZL6/FqRZnx+O86qajLYMmnzbTVQ27MLtmb+EoplHP3dzIn6DescfONjTGfVRlHPRmZZV8agJ8gqDUYhytqN9WkExP0/H55sJUgtbRo4aMkFOn5A4LDMLm6MLjX8nhf19f62nM76O7GPrPsVQzEDIpM0sSlWIFOdORpfKi6DjC14vi/u/Elap9PcSd9VySr5l9eiE5CMZWmdnK2KysSiorEGVtIJ33zkvr35WRPrAzZpF9EtZJhP5kSr7Mqxn6HIlyM2DWxsY/YpL1hqsqjE+iqhR88E4a1mb2cMG/KSw1mEfRZn+CcSGs68lRfJfXzW4+Zz42EfOhOTGKxhokV8tfPwrJjPlQcpRR1HTOPlDNfqUIs19eeCbfOowZia/JQbXwsX15BAgyWTtSlMYYSzPwjjKsT79ZxHPFsVdgI/Mo1WxiGfzJlWEcZz6jUE+QgnNS3ci3qoJfX7OId+oyJfueLYMxaJV3DLMoJyv18z76Qb5CFNVHNmEooxSfPwrrOfT0Wc9gNxxuaqi18oc9VGNZ31YRjImc8PYqH9nCpESKsbRj9PMa1OzGs6LjjG/VRhFnfqYyYzxcEwUBtGN065g8g1ISzew2NMF2Isk33q7VIxSvwlOovnxeDRBXeKiWUUqdpZ6xos7u5zUOm6uE77kPJ8Y2huB+LKKL8R8apSrni0GtfEdiljZqNyJyBsTGyTvV7uQK+01CKviBCbLZNIlbSorOpLIGtXfhHqvWXfsI7vwZpnamM8YA3lcA7cgWbOKvlAcPb6p5BM7+Go1F+z4WY7hTNGuJbMa/ailsdGl8/XRrOejU1GVk+Q9a3VsStJnYx+N8HachV9RnjVGUFZ58rWastsJUR6Zn9cgR34SyJjJnxcFx+YqlRXWUzumnc396UmZ35pVWJhGvF0YOrNqDwtGEudrokj9+laqsvnfRbjObPhYC5GTurHbdqqCuTut0xy4vPhdafkzSLOV7BCSkI+MluRm4/IteKJFdHEnvg9sa/fhs0zPlYfWmldVSK1jSyGV6GjLjrJN+iVziDfxqGvIQgCs1Sy2U9qqA63IdWGLrffolWIEd/UqQbXqhaCyLEbV7BU6qetUUy0w3Po7sY/M8ftxVms84Fo5Hdg4QUkkEwavI4kY+7JHeiDujUG+P6qZ80FoahZKTmZtRjO87HZhhUXFjR3pbkIxk+qlEzCsV4SAJsa2K2O4zJeaORZJv6dExnzUIsz4kkM04fpbpVxyUFRx3XEnfp1Iz+xvqEM0ZioEjEktp+vl8+1bcfPrVOS+c8nIkD+qVRWRhWUG76OvyEY34puVGeTB/MixSULaajYp+vr0lYn9RbE5E+JRCJThnI04aShr8qZpnfSObOvVr1al+z43Xc47A/qKpEvz2rRUxOZ6zYRVfT58dOcdicc1WEjCmZ/JmMfX5UVGK+JTbyZyEqzS/W+NajcjP10TMZGeTrTGUkaOalKHGu2iTX0anKjcr1Tu4jGeG9p8XwsDY6JhQGwxFhZsNtQrHMceOxLPOhdPlF7u5f3L8vd3dR3dd/AkIpVGzuNMKGmn76TtdsVFVphviTYNECCYaOFY7GwhBBmWTooDoQRauKyjkFUwfi7LiJ1oOUKS2ylBcFzH0aOrTkOdFEeo4x1BUkeY31jtpPmmxriRZjTMu0GB3ywYiKINK0wd66ViaS48mFETUzY7Ho5pDSZST1alGHdHL8g7u+jMjXIRSb+uOOZdo0zJhNM14lCedWhKFkqioxmo1mjGvysjH78xiCfJxQcP0abRrML5ior0RrSuRLOei/PEwp6layWxSHH141mZejGfqqFF+eUBq3dSRH8v35SVio2fxyBXPDUDI2sp7VolDkT+pIqoN9HcxmXz4MQN0ObS0N0vx8+i+sfPwEfPgxx9DpbKqUSY16uvyM/XRL6nxwEs2lWxjciYxDXzKHPpbY18+Og4buPo0gxDXg7dqc9XVcZzw0hwOtVNZRuZ2KQZ62RjKuvn0tVzS+fEgNxUsBAthZKmZin0kSJ9Ia1L8/FtiYV8bhNZsarstlGX5ms1E/OSzv1OrMz6QTbSjJcdajQuIGzsS8nL9MGOJCll/M3Ua5+UzRJz9WVqYRfMZ8j1HUDaWMajY34mJZ35Vider9hMQrs4iaI9T+TWZ6sagnxwHHdqFURIzIxBMV+0/In42MrzYc8H79kzEqqs4+fVRQ59ZiKDfNAzJRxlsSYpfFKxT5n6VmKZl+e0GYkq9FU0+VUFeqlGPyfR16sV+hvRKgj2miDFJObUNth1M1KCrYQ9aG+Z5Mwt9ws2NeskzpJz6WRhGK3H15wUoNHHWduTR01kVrdGnEGz0vy+Qd6BF+fGKy+vOBLTQ/nYNVTd96OeksrmPnxZDdDdyKbGmM+slGVE/Cz8fnng2P1aFTMaYz+SgyK+NQ56xSkrkVg2idlBsV9Ic9nHq+VhsR2NeaJFftSq9X6yEfFoNkTOvSfJhPxUosz+Pzx+GsljYR0zCJjTO+Dt1WfhVBM+HoJY0chWKbRHr9n0deizXrhyShXVYMytsUhr1cfMT85qGfF4GZS0rRlvVkvn1aVjYz5H+oc8XwnaJY3A9owZVxA2Gw49lGFoLMe9WolnJ+FYlBvlobljeZg3Tq4lmTu1PLxhhuvqzG7/YrKivnaiXz4vj2Fuw6ukVHnINhbXuI+55ytysRr0thF854vieOYSVlITDJrZfMbFPO55xroxlb8cj4PNTaSdUGpxJnKiXz8JKso/A/iXzPiwUQWqrQZGzz6UxsUzkH2tqN19IT90/S8tukLEXHCwlms58uiXz644IDrc2tSmKfs4k2n5XiyZRRQU+fac18+FoOiBEujNc+S+mjTP6NZr5xVVmfGIoH5zNgrxzqbGbVIZ/VR/LNe2NxVmfEEGcbmdOvSqjGfB2nNQZ6LaVlmvEAOLmFoatrX4zrZ/SpZXIzPhGpfPkMbHqhbTJ7dMMn1SuJfOe1J8xngnB0K81C0GdnVS/IrfnkVWd/UtZzweIfArhqqtQe4p0YgrTUT+lSOMz6I11XInfF8+dlVyqRkjt2NifrpQ5+Go3yCRFjOPW16pHr4K4xBv4JEVj58hEV1OgfmiqDW7LLm7Fd7Tssqxr8+EskvnyERhaK7aNipayo1cayNjTVOwwc23p9hf0XfF/fRYhyYzPcampfL586D1pWNhI7JVRll0y+TtmHUgow5my/vEgrzaja/UX55sQZp0ZFbGYgx6z9+ivJx+74/SnfGwg4pGsztwvlmvo6jsvn3PnH14mEY1KsVGK7qqCY2NifnVfyYp+q+bEHOzmUcjS+o3zSz0YV9ZFDrM+OQLQ/amTmvxBMYg325GS/fVWjFfJxhx0pRu77UUEz79mXz5OCaukay92RSz5fsZ7aRQ162qyqX54nh9csg2Jp8y+c8a1G/osK5L1fHYt4P0W1K2xKGvqoxmfcdhGYqfHWYdmpgWNfrOTnmWoZfP6tsSznj4NnA8ivTQknTZu0zbhbYYILotQcjm4qeYY1nouNc27u47l+67u+7v3UaqMQagn0UYcrFRsV5ML42EkdEEUA2lXE46K4tpbx17SGISJ1AxtM2UWz1jy+hS0HQww/oSa6nUtr9dhHmjCgX/PWFhBRnYppI3TDfE4cHZxLUZVinzU/CUoM9XciYyfA6Ruq7anEYahzIp+/KT5/TjM54aRQxaKihq/cQah35bSr8ZnPk7CKPiaO4JaS1aqlDmz8NhX4OrZngxh0kdhGKRL8/DMIxPxkbLOeGcGTE7UwZer7KvxkKv2M8URSx9JaZwvrNQZ9K6zMb9SrjOeGsJbX1WtnZZrKiv16vxrM+JgcSprqSklQZO0+kOfGRk4rW/iPqAzZWWrXGtjJ9BL5+EaZmfDOE1CMzKTYqY19Tj89HN9V+TCsb4mD7WpNjTNKvqqfVPyfhLfzFYmfNBLRstbBp8s7j6+qQYj6qGUfsfWOAzUQTragrx0UODMUzLms4vxhb5iy/jC/rHKmE/OxVQP0GZ8D6Dy27qMHX4/N1+7v1r5ivyUcfnphN6jsTJmMwvmn178Vl6P5MTsTnjkOau4jDjTKqDIr1UsQIoJ+FYRyJQV44FWoqoxKiPL9+KxXGa/NQZXmgmxrUzMNjMMK/KVhF+eiP1WcifH4cZGtQqq2K9WlZz63dx++4euqXjWtMNivxHGZ9mcZn4DW5VGYONkw2K+UoxmfRiox8y/PgJZrFJDc42pKmzFDk65DiFTi++QXiC+L77vc1BqQCbZ8a7EoxWb5UPtSzag1ExL6itp+V6KMqz8bk5E+LIb1lUdeZl9F9fs6zkZ+RjOo5/Ay3bjJlnPVrM8a4qirFZ50U31sY3J1BMT+JPyM+B/jMxvrhw2ZeilGmNfSWIs571UGPzzwprajkYafRfM/FTGRPyP0cfU14exTisyNuETCZ/Wwqgz4yFfOhuxrKKUTiGdmJifWEh+ejtIz/BLrkFabTEh6sJZrnIKpqDXO3Gbsv74bEvzfR16Owjvh8FCiZFWxKGsHSqXy4W4SJKl4zZh3P4wv4EhArFfLonHyznlgpnDsLKrGopBm7iDDDN9aoVfKPwstj98Xg57k7OmoykORP0axBM/RyJyFX75cDQFlWVso0+oxC1+T8EqBH4FlHxABPdkbE3hhkV4O4bV9FSCvLQZ/Cwqsa0SWdQbFeVG9pWNn6O1L5zzoHn1ixJ1t0q4ztaltTtOSdSDZ33Eq0/W0jkKxng8AaEC6JUDAbEoySlSvUTDANrtrZNELqjbYu4p92fm3YX2xbCHr91rINZn0jkYjCvkYKA7QR+7A4c/MQbWfptZV+ekLFeIUJ84jBzcGy0SXzXqm1pfPtFmlWc8QYNZq0rK6bjfOW5HMifSOUq/d8QQNJtq7KJtmkOtjInzjVoR9LW4iznhbBtklo5kCTSDYqob4st1DP1FRT88E7E060fnFYS2pqMxlLWcQz+vn0aRQV4gjT1XQsciloxAlsZ+6sgn4rPGEbrPOak5sYhdWw2J+nK+iNXyYT4Vyqoka5Vc7x2n5Ey5LCTv6LMTsxPwJCOM74PArbS2uTiaJLvRFnEWd9USKl8o+DvEDA1nUjuwjMy/IzQX+vaVVGQr6ppGEX5nnhhVbqR00ehHKWe11a9xH6vMleovnPOWgxBPmSMJgsKw3TtiWw+YbzoaaJl9Q1yClOL+ZUME2ehI5qzOesaQK/AFrOplThIO65Lrdretz62vJVtR2EY33Gcx+T5OMj9aP5yonX6/fbsD/Gc/Yd4mEZIqhr9ovyK81MTPixuvyN8oIZxwspRLkq3GZ2cZz26+n5+7NRPiiLkOqoccqFXzj9QZ5rEXy+f1VVnEO+GcWjWylUZOPpBM+kNUKPnNxmZ8DrH6StQjkarG6+loxmvEhrt2on1R/Gy/PHhl2o0qitGVEsznjVLYx6s+tiGfDYNiAVHTdmhsrx0qdTZSnGd3S/EFSh7kF3Gd6VRT1UM/ORmQii/PWgSWktgxxNalw4TecLBdbMU4XyEh4wJ1H7ZTaG4xjnrr+ZqGvV3H7vq7CqL6ZbJIzw1hIHVca+q1mYytpls+NZiZ+nTGvnw1Dl6rc2o3EO/VRkxueic8pE5JWKzarTGn58TCLM+rsTsUgnw0CcsjFa1BKCt/JhVV++P4xmfHRRHYlWt0jz+Nej+U+YmN8Tg2j9HW7Ta0vn1UVUE/I/ivKR6j1UrCUI7TOzPrQtX1uKxkTGeEkGk0dWNVk5royX7GzXqxMs56KOK6+ajfFENpNBoylCUaciWaa3nGMsz6uyiszr5+JfTM+GkNw1eayBscx+0+XtrZI+7+j+MfNfCr5rwYgHiVbSuNHBrJiWdcdoaJ/VoplX8Ser46CbK8RShW25sagSd8HMjImK/K+wZZVWoowDDOxNUgp17hJ36icZzx/Wxj88ShShx2q1M8afsVjouHS0v19/StI+jGK4/PPCg1cPWRQ2KiU02psbGTpvqlttZbMZtGPcX9u+lFeP8zVfUCZNOdkySvRqomNp8+lORMK/OK4+fEoGg2UYH8JTGYh1nPjcjK9lUvz7Dg0zEoqksZEl9fExvxm4+foeNSRZbsKoaifioyfRnMnPcB16P0Yqa2i/Pwzqr8R+Zr2hJOhGN1ubE/gkazPo7+j1U5UTLYnUMxL5z5EmZifRVip/QO+kYnMbExJfX01nPRVfX8PWjUa7GJP2S+Wd/Gwqr6Jej54dtKzerwjTjprWmV30/cQTa5jzN8X8Yd8NmlopH9yYkv3+J2o5CtJM6Xz8JIKn5VVjYmfcpY1nVVTMYh18+tWTkwr8UrKsSr7hyNlqV1FKKMMn4l9eijMTGz5AHRpFBT1UMzPzSCfisn9E61seilGYX5XwjSqMT+T5WG40P0t3YSRkwr4Gr1fiVVWd8qFNq+uozST6mHa5aX02kLnYhn8GuoM9XMZR8sDdEmdTJkoSG2xWHd2n8vsoM4vtDdoLMO+DWs5FeqtqORSCvXDmluLZqUUqzmeqSqxL8+Zicej5YHMWTs6jTYykMz829Wcn4VzfKw6ajG04ldsYzM7T8+DSqrM/rn5FZ50GpB0HbSVG3PWfU6cp8/gZs2YV/HTmwjPh/BBjw/A6NOUbraiX5KSUbFfN5r6ifw6jT1YzxgBBTkVGmk9Wwwb8CYs7Ga9UK2KmJjPPBTC2cV1qKiSW0zOxTOfJS7UFfRCpnI3ycCMB8SW40cTdqZZeJlmUZyMbe5UN4w5TqtezCy/vwJJyyA18i5Uv2N8QIIoMAehqdbo5065LNrFmcZoaJ+h6VbLJr5LWo0/d8QQCni+VU6KJ31+hMFe4ya+RfNUrEw7xBgUAhuSOvJ9nMmJqKl+kmfcB4nkN+NSG1Bm+IUCfhYhladzRMc5J+M4ZfvlQTR7Xo1fmRANrHzvgoQOwYDUlaMBqPbExj8SbvlYTK8oDXmRAmtQO8H8DpCyJxqVwiJpCuNjUBl0T54JZcaqxMGvNH7H75h3hdgKQFiaWdsky3VTO1txTq86KAejMbKzfGpYkP2afvg+AoReG2rUkTHTWSzsOl7SPvuBhnGxkbXtdWeFwJ4vgxtckdTOmTMvqdisit8WEx+znwLFRMZE+FmQmhINOudW0dmMmor0TQ/rIn82WcnxgCyIB04rqyxHaZJO/A1gaz+1GeVjC6tVqHLVOvl+xkV41FiamM8ftxWMzxudcL3ONBlWNQtSDDhyKiRpz6IFJIwrufA3Wcq+vpxXokWOQ+LpTtvNDkhOWipNtQWoxyDVEN9zJRGoVI67sK+tiaV86nla/d+w/LCYFbQ36HJZL261zJ23SgrfNldbUV5wbTCsT5SMFKrNRmUpkv3zRx8+dMoygrw0FjpMonGcRpnamfDKcjN9zcrPHhbrjLapXYzzTOxnnAduxj53w2hW0qs2VoyJjajYz0piZfKDPdmeKKwkaNTVTkzGxXkuRir1UE/sYq+VXz4bhskrRlGY19P184gz2jXWd9ysIol+eJeJAwyYMpu34wLhl7nIMsn1BVF/H35HF6ll7HeijG6/WZoI3nj/YSRikG74axwqao1Sy0adWqN2ZQV7WxuRiNeP5iqifDaDDZarKUbSByyHfptIvxBnxmKy9VmfE4cDXcbBpJGtrGdQ59Nz1VZhV6PhsExaZbmNMVt9VKMZz1RYV8UB1US3VW7GIKjZ9USIp85+A7dVyZnw0DqnQ2orH4g34qK/K3N8DrA60kYRhaoWr1YlWYyvRbvhoDWjFNWa+sqJfM1+5O5E57UdRfniqB20ZKkoKxujo4O1BnoSMxLrqNjI64tB1obQc/rQd51z5ekzvpNV3X6zXhrBpiYisS1bXFbcitg7Doc11a/a2y+4n8D07Wc+DbcRjEGeKQNImScaH9BnN0rFM45sbG0Y76xAdGM7+jZLFYVivGwNE21prmiWaWmWcmjVfRXGbE7vqiSijMqzP2DLSgE0xaCYykhmsqs9pxGJfW/DZjGa8SAmTW5pzBsZjDBvjVZaEYnPVSpWoyM8yBBiWjUK7bccgzPR1aFfwzVI4hz1Q4iQiDueNTO1WP2MSz2u2s/TM+Ngl5p1ZFbiDIS30XbCP4aZnxZNkwmq3RZyaeno1qbeXs3vRbOVcczv0ciVfH5lVnEfCQOCYeO01E6Z3cQVMVG+EfMb6qOT6QbTLpqDTXLatUa/Uva1XGc/EYx9Z6IpuRRjNM7GIa2vhqGfin56wojW1XrGcyKL69UzUTGT81MZGTXnRxcTkItyoSL69VsT41rEd8sTrEYRa/DGf1LfmYnI3yscHIrJmol8oN31UsV+pmcfPtGyxsqw46KgyslprkkLr1nRp4w6v0SMz0smMfni0TmWqunMV3W6+slBpfpjnojWN+nq5GeQRzWZGo0glBP4JGKo+kjOMz50JCJejCWrP1BUxMV+NQSgz1UajMhHyAN1q16pnTDPhu7PzVKsovz1Zin4Ebr1TUZ+zGessqdmTKSrK31aFH9x6PrKCQqJEjYzUwlGRp05Us84abtBZH70TMTGZ8LeNQ0pOhGpSer41NZCvzsK5E+kDL08P5RVuEaQ79BlRVr4x+fANPWj+FqN4sX0s19ekJUHEYn9OYk9WfwGwNQrspKTcN1BNLUSa32iccl+RX6erfcBEjxp0VRrXy/ImG+NimDtPVS8WSxVFFnfHYH2sHo1Bo9U4cjH1BykE/Q9ycjEWvn1S0v3xgA+QO4SnKrcdTgqjYo6m17tI83HfY8bUvOe4XdVZRzzoCjUHyWnQ1gzRhXdLNckTwbTcY8v4ZQ1NGqLNw4xrPwgnVqjKyJ+gQsQ7kYdAnhKChUVFZR8/bnEe1I71Q00zMp1JjlCP36B3FSyMvWJOeLgVQW+DWGnRjDiTzrYbCRsNJax1RUoe6/VE9KthbKskb9GeVplz88tAAscEhKEjwi2w6WdgbCmpExJfMd+FBqFWTtke4waHfBk7GPzM3w/ASJFaVdgIEQYSiX0lgTA5kk13g7gz3CrPWR7Ef3okp1VndzwtQJMWizi1WCkjnRq/YprAc6yJMcrvgM421GMp1ketGnvgzySDc8QgEwELFHcJQtwagvoNppYJ58njaMNu/0NNaigT0juoaJ+lTszCsO3wLYBNQuSBi0cDNFMYUt3I2CkQScdFF9Ww/jGfFkDuMj9GEcJqcYVF6NNekuQEn5S0YSJ8FLBGxRtJeQTkCFjEEpGMuX4NnMKUX7C6lc+i/vFoJtQ7GQtcWY1DfJSGuafkOjfB/gK0KgfmnpDcWqHXRWPtuvwj30X0YY37AEMNHZ1Yl8Mog9S2J3wLyCUEQGMkQYNk+rkr9haTJl8uMb8tFZe4zYNZFT44CzNHJlGN8FNB1hZiYHrnieeSbjte2LdFV4tBt4bZr2sz4ZQr0u19eMwNwYB4kcW0m6sx+xWzE1hjvnhu5HYlWWZ9JatlnPD+SlgZTpxvGobrNa3PWa6lYqfbCOVKKDPDLRWZPGezljMN17dpnY36W3JikGfiVMo+OQ/wWHFhNY1Le17r3WaPGG+ZpakYH9ePxqkgz7NrEEWXCVplaCEnTxLWdToxi6QKRqFe5ZUQ9b1EN+Tbss4+fD0ZqKfPhvcdcStpVFWjjWdjUGV7dRjYxBPnWqvzx7x1VakZdE1Gv2YSZ3zKMZVP3zqSs7FT4bhuVIyjCKxfNRVPyfNa+anPcayMjM8JRMrW2nnH6+X5P0/JfVe5J6ubE+PhMOOcaRVc7UORvjZHHy+fWmM18+E0TpadGyJW7TRMarTzCzaf1J3MZsNL+59XZf3X5mt1lVBnxMK5CqrM+EkJRwrKliAdMtM6ddG0aazTaQXdmF1FWY16Q1hVGKiWZ/UafOq+G0TVnzmt1+IMQT8JSyij7M5CLOeKA5cjiWwlLUpxncfP0kjNPxnPipqWZ8eCSaNQa3Wwcwwz1acq+WZ+BrCLM14Mq2nBqaxs4lEoJ2ma/I2syM/G0q/WZ8dlGuw07YmZjIyapBnwtvyNYnIV8DrBj1qKUpEu6ig3WZbRi5mfyNjfRqVcfkxPiiTExLNUjuntQTV09smPcNF33uhbZ9KkpmNzw2jujyqStWlCWoJjN0R8+tGTUYr8GZZVqvA9h9IuwaRMmZdOxUbFT5WJMxsT5lz5jPBng1yBBoyNnKLZTaeNtlr9Q5tjR1+LKSDa9Jz5itQT4SgNksRSt0AxNqG7UbGt9z8yJRz6VRiXz5OB8C84MuuobQ01K0VmxL6r1cqMicZ31Uc1+e0KI63I2BIh2xMs1fms1V6PuSQZnmgbJzVW1g3yql+st9uKzMT+ZKr686DZqcVRglVV2kFQ1mfbW5Mwr6sUzOeVB1Fg0iyS4jTOxkJelUY/PW1BM+FvQmAJ+OyCH0XYqKun3c0/jx1Bdt9ySKT9+snPBUhyHwYzeB9EPh64Fs+OSYnFCyxdSg0p87ta6HJ9fQffUl9pxnR0d3dFpiglN6VC1Oxus1bMw0v3i/i+UFeEetO7FVj68CpAKYIAIGIwLMM7RFkZMNoTYqsCI4UTptQh8MMWfKB2mUWfYZJ7jj9L8vyjHRdxdxfdHWVCZQ2rThk920huJok78mc1BXlgCj0J7lkjJlyKzciopZKMJE+2J2fFg1tb54OQskr26N6WicQLNjZGnJJHfiSODV8/EvzxfDi5FFXNNM6XyzPo1UIvz4lWJjfD4G0bEzdKjzrNmqfjuK3TbaMd18+tFM4rv0jsK+FsBcQawSXQODoWaYtFmLQ2iYobxb26Y3UX+8ZjISp+6Xz8CS5DXg9AVqhsscMigE6XMQlmxR4+eTHd4Yz3R3ybFw5jzSnGGa9pJ35M1TI/d5DCGgopXK2DgdCoGo1r6qDrmBf6sMbuLJHfg7D6shuzDHRpJn6k0gny0FMDBYmlTghzakVUGoodD22zFUX9zEYSL+A2ECXy4tuTCrEfviRiUZEw3w+A+hFuxbVgvyLiDHtNk9+NQk41lxbxHuvlw1jIyDRIzyoHsChpZC1A/wt1UOTC6Y038D0liceQlyQ30XDWFWTNfoXojEtOaSheiCjZZqHUodJO/o9bE1FFvEe6+XIzTJqc8lCEBhp7FD8HtZBqntyC0ULdmmO0uNF/A9K0DS2tMNsR++qdbEsmfDOGQF8JQJnOhWk4SwgEsSint1co4kdcWSO/Sk+kzUJ8YT0NJOfumUFPnw2AsIlnapoggaBEEtGMiYLBP6xfTJFx3fCguGshU4p0SX1UcSWxv7KSr5h3gzwvwPcHqVNMmxBKGzyEmLknE56NQy/vM1S2wkq+dBgs9yOzMb4aR6mWGjXErbOm3M043NdbjHb+xyq56M+49Uz6gELNllTqLYSpBSDKI9eNhOcijGbPiyQEdx87E+WAziYomtIGJma1k1kbG6cMKtnvNgw2pIxm15ztV2J8SwaQgj5lKBwGmxyTOZoWy6cTmKL7tljiPfkoMRZZ+mbipQ9r7oac31h/uzE78gfZSN41YYQeBYLzpZ1MmeUDkjzT+0kX8iUSpTCp07Di+bfVDTv4ZjNfPyTj0NSWSJ4oE6i2Pneam13Pkv7o7iR3xtkqsSZtpJ3SPnjU1OM54gRfcsEesg2alBuxnuKzmqvx3tM0hnxdPucls1sVsa/a9Y4sNdiUE+ZqEUn74wC8ucc6JctWRuv3zp2Mejme1KFVYyZ8uCuO7js1z5SlBMY/PzqpaM/EkZ8PjHIksCxLnKwizj984Vxq2VXpCRVJRk+RC1dUfrQ1ZyS0TkUzn0cVpF6u/qVYr4fw/FrdWoWHatGoNQb8HUVZhWs+klYVifPhZlkw6o18xjOoN+SvUUGfBKk6Xq+uCekC62ZX5IvqjuRWmNM17RbOiQg2M9U21WclF8xPheCgFCD4ScqRgnRSP8d16wttUodn0n0zlFo7hPoww6O+lhKD1TyobVWIdt9YSK/TeVL0dI+eCfgjIM0YEjnBOiHF0NZWszRSIaqIooaX1Z+6s+mR773DobHayLKzGl6GjWd8HbSyWs1EmFeCngKqwEgAnRBKhkFZYrEzc2qIw+miIUxKHuhN7Chj1+L4cL7NgrTii/rZoj4NOxXjcPh4bKxtOjPCGgBDJS4cHiwU2tD4b2t1ajZmuhrS91odJHeIAD0WWlx1N7vBhhbwNYpIqZzwLsArYfg2kLnFgShWetLdh1RfN0yX5FIN8+KQVxNupLGorfTF4lPRSzdjfB6giC45KtcSjt433X1FNdOGE77hMKkthLY2fSOpOp8550EBIVrSP6G6yW1r7dDYl1b4kjZ0xPu5HJ8dB3LSGJFGtJiBBaaZqJM7mni+YxDqG/Nm1afsS+s8PR2lafPiaBFT9LWWtErqSl1UWGsdVw3kPROIL6K0x6OL79pvVqifcVUizmeJ4NZHETVBIyUQdqahzdK7jm6R8+zVDVV7neLB2kCPimFGQys1KKRmNWjH1Fk7HYSGp+3DaWzqzvFjHQjkTXhJBTCCvWxQ5Fs4jGvlZIUD8Tj5L8U8lKrxVl37DtmKmvHgNgQIlU2ODSQml7uJuNRuGO2+fMlQZZ2Jp0+LFHEUCXigDPF/UzWwEjtV3bXUlFv1puKxr6jY5+bGcY3fm9JdqXnf1F1UYb4oBxXGyKWHFFplIvbj2mGeJLW7MZTvnYxnPDcKWqy3aNRlINrx+aQz8LZLM+GkOKxWi2Co1KVIKSQ5+VFMpfSs4/FfDQHJ2K1MGoNVEygazv5CszP7Fbnk4lmxPH7VhaOtNIoGpdr+cYXdv7SPfqjWYl6v1uMo147IXLtNabJoaaQTxxsS5xjTNeiZpVka++YRionwklc2mwLO7sl+oK9I1uPn1ZifDXQ2iWo1SUxTO/N4zMV8rId8JyjZxY1UaluPoxn+TfMZ6R2YVjEfAGyBHxBgaANoGPF0FKEPogiIK5WHgdiqOWjqygTyiCKbGQ+XLxd93ML9BST2/mbUrkHd4vgdRBNCQ4qNHp5zX71VcW9pfLORkT7cqNqmarfLQFaIgTwBRFhKFsUINHRu57TrTfHb1DOzj78520+h/UT6JvZfiPiaBFhbtaUsUptIa242J9xUir5oScnJRyfJw8hXYjCSwZXYktL8qrbVEmvROVv4a1lH1AcR1XIzSaFi/FrnfadqmZ/LxnfcCBHG1KsgxTSuxTOYaifMizWM74/G0Zkb4WAIAukjsUObfKCabs+Sh6qc9xtVHxBAecCeEieYYTbZs23Hcc3YqYr4Km0NYzc/RssjsZniMHrmGDwgRfG2GjRudgeFDqZUtBTC9IS3iQnZfzNieorUJEE9T9QXaFpf2F+oaQ14epipip8Mg9Bobm5iomkhBDupI+9516pnYR80i9zO+AwbBOuGQI0Sg/B7aZG/A42DV72vtp5wiRUhr9QWY95ZqSRmK18xuEfBH55NZ0q1yJpubF1G6XzTM+F6CBmncdYJjda0690a1+1v1U4q9HfKrxBng/mhuHzuErjmlhalObBQJ1wQmJMOi3zcmHfRVWKwlUZx1DVv31b1nEE+CgCII2uKzQ7EpQem8mJg6e2j4vbRhdPUvTHvsdMB6mMdEkzS/H7xIkac+EjNMov3PC8EpwPEgLFREB4i+XHI3HtLSF2pyYqXFpknvMiipT9Ozq+l/a+SPVfrtmXovnw+nBuGatJQzNSsyaqKlo2a221RhVxfjUlM2lCJm7swmvH+6q/c3y4sMpRMDVrZL8imd9aYxWMzPrKQz4fQeG7LjMOyEodGRVZ6sxmeJC2Y+Z8Wi1WNjEdl9erCKHPas9WJ3yCLcOSdm7GGGMz8arGvRz0UYV8glqra16qKOfSquvmZ9mUfKxfgzGxTsyY1Dn7Gxpfnqzk1+g86VjUYW2Yzo2KiYz6fL88fq7jO+ZF+KcZSrdfpfvtiUG/mRTM+DIB5assaNLO1FtbG1E+a2Kftes+d8JggExChpog2SrtjZfR4zZ6iR1d7TI2D0P6rjVuMOuN87KGdivDsNoHGWcKT58UTr615QQuo2Y8TsQunpjcX5MGsnObGma1PC+n7ZHbvh6WdE6Bz58EEDOFkD2NB9NgmpcOVaJ7UPNF5MdRYvdfO68rbjoUjn1T+jvSDbFGo3euKMJyNI9CPz1hYWwfyjFebHo9DY6DolE1cLbM6Lwt7DBa7TDuZsxuL/Rumbeq1sOch7n5gj6+Et1lXz4WGbGxW5G7GxgRrPOndVVfnxVVMTPkM9qyq25uxL89ZbNfmeYI+LhW5uRiW5G+P8r62Ecx+eLosxkunFWcZ1+fqKusz7dmpL88sHGuGp121Eq5iCc8qxX0prZjPD6GfnStJpubkoMS86sqgV9o1fXi8EqQjurTFrLI5SFvqiykNajM9pof7nh8DeQkRu7HG9bExsZG0zj8/ebByJl30acik+fECKLCNZtCTsLTSEz6XNzNr8S1nZ8YRRYhy1IjZyS0ZDVoxrO+iHuqmMRW+DOxr88LINZW1bnkro2ltmnz6JWjCsYrv0JFTmV4WRRxoarVrVko3Xy+vVOw5+1nyJKOeIGysbuyN1bYV1BPkpW+fcZiYnz4fjpsq2q3K2WZ9q2xMbGPr1kqyMr0wvFxw6pg65LEGv18upDPmiCdNPmN8f2ltbWz4vg1QoRFL4LfDqQliJ1ZGkQNyVjnnaXsE7JOW0h6Mu/RJSZdWM2otyHWs0Y7fnCU5T5nGa8QYC0DYBnjTRsQA2Dgim141psYg3JxnNjUGkMpZ5TS/rjr8WwPJM+adBxt6X9Q0ahoGA30hgXJ9jZx8+GOAK0LodlhBOhtBmnjoSHZroYLosejuK1B0Hj8X2mKaneFkDacbFnZGxqDpfjNNI/O8NIWx0gDWYyoow3yCAvgvCZx04IYFGDiGxJ+w4nDePOIp6i+YYP8opHF/TfePwaB0ys/l7swbG9o0XXtYVOqxj9JNSNG+J4AXgrB4Fca4QQuiJEQLRlnY4itHg5W0wUHl2Se9MOBOJGQrx5fjHKtpIbUYSN9x3VUdmqp+ocfvhKAioAIA2nacoCBCmv1ayuQzS5d2ah15ax1ki/EkUQ1JIBzemHbziTu/unH5EufPikBBw8DuhJgdh1BniazMVqgpjw1tGOwp5lMTCXHtHKjYkvTsaa86qcZyHaR88elQ5tFqo2E0nJaxmoNDoc2SbvzWCSyiNW3Ri1vnAj1lWVfCTIVLNMws231UoGtGmvA6NSlma+JyXq14otHTETq45HPPqY2Fxyp0YR3X5kakuq1GNojtn9RVmJfvjsGeAoAfTU0Qg5hNMVu1G0eDcUuhxIU9IJBQ7UU4mT0xuxpn1cdL880BLwI8MJmNYCiHxrVpjccOr4ocYY9Prnwjw1CcP3ownDTC96ho39OrIoMjfOgl4IWH4zUlFiCHroW3Z1Nixeuswvpi44kd4sBuG2IvGy69keuGifo4jOv1vi4BVyESzh4OQiB0WxL9omD+nxRxg2uqF0/Kh4Lpqc2+vpL9fejRtfmGln4zXhYgioQUOQCd8Py0Uz7cNRrxfUNwQyg01C6nE8cSOvw9WWDhk8nzaQ7ExzSP1fLUtftbDvDOBFArzRBOi0u5wtr46N7ddGrmOxz+n7i3PVp077q2sfVeOBOMk5LIklcwSvmMhqDfxqSL9+GqwiXz/CAEwURJxchMJiaOGoCshHrTbRH78daWRqy0VPpGdxmf4IiPBvOmR4NxhC4K0ma0USfoUnS/D7EWoSO80dWD1sUODfHjCryKI/M1+m8Z3X0Yb4lAFiBTzoJo2A1E48CWqMe3j7HDAuYZCalQmSO+BNP8NYzWpp0X90dpHmxpz0WmpQOjfAISHpYWgOkDSOrdxxMMgOXaWnWanikRg0t8Hc6cc6JQ2NGb+1kw2M8cAgQ8BRwPCyoWSY1otUamo2kqja5C0wvkFob7xBibIkuggXT26zpe3xKeLFVW+D1BGEx0AzZyaHZyokvt7f45qWPzfSG869VGvFgEIMjgqylSfKitZrDP1xfv6N1c8JACJtnJqhytMYXt9vF+/pvENfAN+tSisEtWcxBumhHz7Tys/g3xDPkEEEURrVeNpRKDZhr880eL884nGeBgAnxVEgJKjZo2udD6JnUW7CfVBOlb8t5+4t/P5lR/M9fgx1kjwtGaWqHU1/F8l9RvkC8a3d8IhcmTpCSGsxMxTpiTHfNOhWpV/mxmvzwyVlUgAAkuoEZGIUUEl/d6uyqls+2kaWjZ8BkAQIGaELBbgwR2F2KHBZDkN4OguGQdDlp8tJ04IagihWKL4/SjCllql2fPPUPxykdF9F91351ripukrajd0GErwzhWh7NnOm3Q2D1xfF+XHVsSSK8DACgOQziUwJxsWGiYoTQ62iaO6hO4agm+YiYX4xuL9oMhyz8IBx9IbsaXes2kUYH+S/fCCNCREpYsMjgbGrMvzNaabFSsYah7S/OjvTG5o3UUStlsl8+QH6tngoS8IonsZRe53pNiYnPdmT4h2NVOnWZzK+KmX1+rTEs54gizIccqMerkYgz9l6MK/GTmwr4fRaSWjVVnYg1BnrVr8z0UZpnPLSC1UfuhFKMhGMfub+o4izu+3c8sLEYH70UYkwnPdL6z2yj64V2YNVoxWJja18/FI5ny9V9eQxailYqFnzEvz0siahX9fPniFMo7CuxsTnqrQiqX56z5ZV84FgtAsTrNZGv2ma9KJgaxmfuP3xuQoH5U16qr69LMhF+fqKqBXx2xqxUajNQY/YnxI3KZn1X4/fBmC0LDSo1COvyFvTchz3VkVsZ4ENFtbNNSrkI+OlYVVmJ89MI+CJC6s5YLUzGxLxPHT5MWO+VYo3mfrJV5CKnbmvxBvkDUM/OvmJ8WkldjYwvzzsZmPn4mM8XLW2NejGVE7+erk1vgmqUEqKquIs1UZ6JndfM/p2EfGEX2mXKoxsYszsVXpJ7EwrXweSlmc8bA9xu4PcmtONxLHQ3JQ7nnQYxzX7DfSFwzOxM74IYDbAUQLoSIXC/4LNQShebyZTwbiGPSiJLlFOP7Z+C4nP9ybCdwnfE9vth1xz759haYLilNgb3Tn690dOPpDSDW+EiLY3lk5MbuM1EuiiPj63wTwJ4EZDOFaVYDKCcDDF0d2dGJpshiCCCh1FBxFoeJ2vDBSUKCr3Qp0SfmOXi+uE7Q95APg80ldioT2obiC9jNfL8QdkSI+fssEl2U9TiPzSRL2+MJ8EXaDGdXBOg/VBhXHDB8Tw2nQxRW5chFFc1NN3ZgqQmpq7HVbK7CHn2+44qCxGBusypDmcZnUGGPeEe4SNmNgm6KMOaNN+IYXgJAJAZnCQGgdFy5dwwLhpTE9oig5nm5BRLy7tX4epxeqdPPTZ7ri+Q9FpAWoHkllRrSc7GxqDetmjHN+DKOIE+kx69GivGMNoUYHSAng7LA+lhCNCAGEmYF6wmxRWHoxjCaJlOi3t6+KVF1+uK6FGeu3P59v6KGUW0dinFFbs0zSbEZGGFRtvz1RuayafPNfqG6GnPC2FIKLQ1LjAQSIVlJBNtjmBSEGHMYSchk7eYtN67BRBcPd6762GLs++1I7n9F9cIgoTTNUqVjli43IlBfRXok5tXNf1VhfzeaNO14ew1AKGIRYqwnGITYxI1Z3TZZC4oL3S97yecmRFCjrjrveu2ei395MMomnaZPRZh19ZIxmvwTDLI1S69jS9w05E+D6BEg/uJlj46JiwgCZpmHUxanHibK266NlhSOT199fM8zfXyDvBiiANi0yZO26JQ1sZ/E5xKpV8Zgowsic8V1CZzXN3J2KmN1LDCmcn0yEa16Su+VDdaoyJ8+EkHwcQrR0Mp2lqQ63fnq3X1nwB0bj62fE5csEpdtK7qMxs+aO0gnzhLCrOeACoZiCGgjDs8Nec04Nl2ubtLP1LfBkEBUalVYlqCs8hEsaNYrZ8DbhhuNsEBvdFHTjYdhxyyHJ8ZCEsq50u0kZ4SSeKzUJV4iwgaJUwuqcIFbUHXRVQ7ywK2N3YrfGxtWkYVmfCuB/InSvXIlTOP2MnXz9clrM7+mlYl+eUCGgWdjIOxj3IM32npl8+4zFU+Z8JMuw7rUVXVlRvpFUKsz5VUxXiiFfqsDZ+ziOv2NrxqcVZ33GmZzwO/ocaNZGvzZZ2fMndyfc3Ecia8fLbVJQrr9VpDnmtjIn1qyNfXhLFUJUZikGPzzW5svzPWRyc8NhYjBllxjW+Z2J/aRZyZ8eFlI1CsbCP1uTkV4/qJVjJZnx0W7CrcbkTNfCr9+EYmMzycXTiMVsLRSHX4zv0yizPpRrMoJ8QwNcVhEYc0iCkUHio5T9FtO4Jy0jsKRfEfo7yoThNLKeVp3B3EHW++I+2NGfR1ySL53wW8HENxXDgKBDDoFyLwnGiGRYE88aYUJz5abTooXY2Sc/0XFvy2v5dPuv2A3w2acaIXNvMZrGy7jGdfJIyvNFTVoyR+aflfobxOSD2qwLUHi4XZdGQWkRdxDXMahd92Y3d+mOx0b2N245yHjz+0ka9pIr8ctrMvowr0uajOQrs1iVRLaivh0TRfX7WvnInwkBa2XS/S+Wd/jiOV8tzwCHrQQRMA2SUI5FGgtAdOyRygMKRon5OwruIcivWMo7NeCGHUmmzRsqRha+bBo63EC1ZPkKkjlObsxrc8cJQjkq+IgTDZkr0bnqSW2bg6Nj20yubQU4w5BfF/GHefHUWd2op7dZr00tWa+kFeH5QmkE03B/DdhXUKUxk+sSwZjJ+De4gnwVgDAA4gRMGcIARgKqD5E8OoNEJQoF8uGEYyLsE4bikoKShcuPlpcRV4spHhOoTqLr8wXFpOpcWz32acdFhpolNdx121Tbtu927r5qauozdMZ8GIUi2fIFEwl3HdrM2+kEmG+CTAZgESA2gOMGeBhQRcH5YjQcYzk9lwdRGCcJ582KgXo9XqOUEKKxFXTsoESKpdeRw9GUVGC4VCMpEsD0uPqdfQHtM8OV+HBYacbXvYvr6Yrr1DfWzl8h1uv2kGeLYMdcclbhwQWw3rZ5sZORRHrwzh1HpApI0unLqOvbGVkNdUYhrEE76Q/xBW+4MsT4jRTVJ+Ay1CgJi6wohwCEUmdXiXOtS11B3d13M3HMMd3Rds9290Wz3hnNGSU2b001lzPF+GG+LTX7teCu5GFTGzUVMS6ML580cjEWc8qEh4/fngNUlFBnt6L6gYh5pI7vRWyGxnykjK0xngDt5WQC+grUU+dcCQiFaYa8RoePHKMK9sl7dGivUeiVGM+CyBIlSUEN2xkbpW79hFXPc6cQZ4KcsqicLH4zMb7XqvnzyuZvgoizsldDUZ9YjMV7maivGQ7CJw7sYgrfxnXq/CORMZ4g+zXO1DnrRNIN+lX5Pg8zkVS1P3IWiXrTrNIcfPrKwrUTnvnHz4PA7CKrnzs+P8fL8z0mZZ3wruicnI1BX4qzniRmSq/PIPMuyNVlWK/dftRP1OZ4ua4qqcbMZUJRm/q0DVGJz4mJ9gWNrXo6g1Dnzs4zvupDnrB6zAd2vVjYnEGeNVoqolX1Wxr88bh72lpfmszMU/PM7UVGftIJ8NR7R+dNVCL8nWdifrYRRjcz9RqJhHPCcH62nbicyNxaJifTcjPrIxXh2DLq1CQrE7UxL58M5VU7SPkCYnwJcSnXFghaiYyJE8ofhix36cmDfj+nun1xxE4rpfiDP5V++ilGVE/xNW7tZMbMagqvW2c9Gon3FDV3aaMjXDuvx9NZ2vfWvV9bX59ggAKgGGGEDhCsByBTBhArYLECzhCwpQRMCWg5gcYH2M4QwMgImCxhkiKHoeQcgIgFWFSFIPRkDCDGDHCGBhDIKgeA8h5DwKhGGcRozkYeiqKo9LiKXKE/NPAQQdjwQohxECFHwrBPB1FQjDOIoZhEjEUioHQVg6h0KWCMMoiRlGQisE49HwqCmPSgtGEYhiIhaoUlI7UXLT7Cal91HDIwi8Qx6G8JcekUZBkEQRR6Kocw5imUnxiGQZBkGMhpjwfCmPhSKU2C4ijERS5hQdlJSO1GD58tXtQnTPL9d6AsgD6gVYDlgKwAB0A04FiCMgkwBpgKyC7hPjOEFABiA6AJgEXCrAcUCmguQeApAiQQwCeBfhggkgLsCQiLDFBHwW8PIqAtIIoETB0EUMQCZBiCNDwUBkBVhjhUMDJYjQpxGCoPguAANCFCgLhfDeMYnnykjCkfUKSMPiIOz4pEYUy4tHo9GRQpEQKZFUKCMHMiHhTGQOBGspIw7KD/CkRh6RbUwdlxQwubAuhKWjgdnzVY0TxiKFyIPi6+TPlIxj1QikUVFyKKhFKOYHgyD2xjFQYx9xEHx8+O6GIfEUeaxBDFE+ommA/oErBNQD/gb4AahOAogDfBOAu4AggSoAZQGwCFhFBEg4QpSMBYQWYHEAhQANjAB0ASkpAr4Dqg5QV0IYFUBtQhgJECNqWFQAf4HSHSBVDIAZADhEUVABQgPIKwVQG+gZwdYeOAVCNCoCdCGDg/HBuGYRARUVykeEMfBgisMxORgJwGKQwqxGwMgqhAg7B0XHo+IwyFLAxg6xmKC0jBzBagqoUCJhTlxFCnIgcBkIsAsAkyD4PgztxTRfHg7CkIpc4oIorDEO7HYQwV1BGhPwUEMVBlIvC+QycesWUCOHrA7HhcFSIuJCjGdQnGai0pJwngghBkG8DbEDgtrowWiKHya53Tuw50Fus1toJ8MATzI6XhOJlsyvhIvw4g8NB3ts7GxsbYRvfA34BlgrwFZAUksDCOg8uGw5A+R6ENB8ltRS7t5MfA1xGDHxvrTfy99Y8i4u390c+/EMHwlFAm4XCrok2pLHdEoW3a/aYa+rZnxRHJwXDxsmM086vF2Y73XY0b4CFgEzgEiAGOAfMDigMcBrgNMC+BrAeUBhwXwDWACSANGK4I2ANMMIIsCShRAuIFcDH0KgDGCsFMC4MAPaFORQiYriqI0VGB6Uhij4HWUioIxdQuYHzx9Y9IxGBSwHdBGgbQhwvA6iGIgYTQvA6EYuFQiJj4KYejGPrLhSLmCkX6KBDwEPHmkNS+J3qFtj2rYh3bdUnVrrgJ+AFwMcRI9DaMgbYFeBSIo8KSKUYXDOXFJEgnIpPZaTwwPbCkIdqL7a711ILu1PKZ3thzbBxgJoAJIESIR0YgOwDcgYgNoSei8UDJwhQV8BiAHoClFJp+KTvnGy4KwjAujJba9J9BOofuOQdzPQsAdYEa4qsbEpEEReufcSRRXgd9HGFlIiRkiodJfhHrxYADaGQS2dXw0PutuYyOxkhhBL9ZPimPbfJhyDPA9gEzAEUBUA7A0gGmJQOQBXKCfTEcuFEWMBAbAPSBJIDaMidjIRife4ZgLMMpbBaW2KwjCnrtNcphMe9cF0McTqHxQAeACWnlqOFgQAeFLd7KnT5SI26vUFsieK5EyN2K1BUXFM7svqN4AKADTxpoyOBUPn424545YFXs230hYGQopB16hc/WWs7EgT4BMoBIQMqGdYQgHgAe0AU4hVDwzLhOiDLR8A/AFBClUgLo+UWRlB3ZSA5gqglZFUYgeD10wUFqlsRZ6eYhSL67CSAM8DjB5wa0mC9H3Ru7kbhFoorI3Y23yMY5FLplBjLZL9iX5MB8AVwIUOjjq4Uy6n3TouB3ZbtILinj0+XNhxjg05AFRATEAyoDkBJBxGMCJAF+C2EUDMCECWuoPBiB0gowJOBtgn2D0dAxdCgiAS4FtDIsXyiCcuJ7Y5RTmIuOhgou78UQMsFCDzc0bjgRA8Y47FRtlAxCoRUOoR6RD+ki43yGBLgUcTkucLY+Ys1cx0aWlJEHckfBfHadoKxmnRaGd8AVgCVwGLAMEAVwJ8eg6gNUB6FwRITw3nzobQqAvw6hCwqREENyZQUpsOUFQMUVxVFIiQofurULR4uf6+LU4vuvyYArYnnXWcEliE96qja5Rgn1ezDF07jUOPvSRPnwog/k5neD2J76pmutc31XzOs0mvsNL9jr8lARqCGhGRmGUDxAlIWYJEGOIo6RCIWC+QyMRByIRMOsB3T5gZAnyKUBVH1CMPT7Fx0dB+LIxPBP0Fq/MsQGkC5HRaO60oF++6o3I1ft64u3719Bt+0+pfSBz6fni0EwLajWqr26muZqnWzscy11O4I1Pg1wHcBwApZkbDkLAVw4DKHwmUhxFgPAy2PSJDC9sLp2PBUGd6hapdXd9zBGKUHd0Xd+GoFG4rNOzm2xDcfsJ9CfMzGMt57X0YbaHPLA06JO0ircTGIWv3xNIAEsAKwXD0fBRApKhoFDC00oUGwTwXQ7IQdBesQp9OF4FVMii/HCuRSKpFRbFjwZOuOfds9ccoD+FB0DaZK+vefUUuo6orTDrjrJHe4TZ1Ha2KbFId2KJO+AoYOAL0D3GQUDQgwlA/jvHFjW2sQibjZvnRlPq+19rmGJ93iiDysPS1KmjjdrxdBiOSM5vgPMEKJQnBnPj06HujJwmtOTjd1moxOdGjfAt4vtaQuM0szI014+EzXXRyJBf88HyCwiQFaQiumkGsjDrpfLvOC7O7tRvpJq1UIxXlAQXRaO5unsyUOYt5pisZR3xYDNPhMCIRPItVo7urLOrMqKjfNLzuPrIz+G0U/PA8Rh3RqJO5kZuU/Y18+S9G+eNTCMZ4qC9RARutp+IxP2tGxk+5GEozPAghXDaSmdnPEnVS/PWSRWfkZ4bjySMXqsS9VrNU+fElZWvOVKLM+PT05TYRWiprxtr0ayZ8fzFIK8MxcJAMMa1rjqNUzsxnkxtU7j0UGeLC1P1+eGcIAJ5LSSKxYanGaZdT59ooB7ci9JuecYNU+t3x8CeJhXpU4zzdrdipyVvOicV2/HGn16RANOmKrfE89jhIrUVciYpnPBM26JGvV9uJYyj7juVWIVfSOxO/Mxk+BsA/LGga4TlovnYC8XMNioHrHkJV5K3S/fDKi/dn4IKx3FUZzM3X7FfpykVYVz5GuK76J7dVhFXMrJZ39Kpp6s/BnI2M9NV2ZuwrGUX5L886enEfk1Ey/fAZhqR0SQNzGoxtUH8HXFIcnIUEd5KLM7rjCfc2KinzE+AotUZAgScN2FZiqx+eus9XPNpQjFeLw7G4xnROFArINKFfMNGxMxqCzvZFxTi++GmvFu9XT1tMuQNwI5XhnFijO7u1GvpmfC5A+yATi26jJdOyadlPdTX6/DDPXHYvbmxTrJGeZINj9KMhPxeDkUC4oWjwLIUB2IQeB/Jjw6GApLlB2XCiXFDF6mwUFxSXJsFBDKGLc62Cg+ouoxfdfX1/gaD6Wvl1/B01GzqJqG7KDIyJwj74Sg5JxREsoE4ThRNieOx2TjkdigOxQNlJQKBSKBQnahQUlI7KLUKCkpKFLtQpKShRQoKFLtRRO1Lu4SE0hIv1y1YY77oM7mZFP3x4LwZoD3aR0dEKN062pynKbTOmHekEiuzM0SHT+maxnPBW2C00CpAsQnpEEsGxOwMpD5gnss6hyQT1uuL7k4yL7rQX3XHeTHdbZpLUNV4tGoyDj5Qb4DVXDV2H7sUjDoqvs5MV55KK2N8FfyNBijZLdfujEKLMvxAe75dircmfRei7wB3GnKgGIDEbTKTgAUDLLqQ68RYUQ0Z4l7NHIVxDXjeMg74LQOYSNh9jKfsHXPn9dWfr1ZfnhiCTDSoWokv3zKyCfAs7518+D/VVpUrRRjX7G+16sTOe5+ZniHpWFjr5ZmN9XUY3PVyFWc8iNlZ2ytkbUZvnNl+TXwjXjAlGVEoozMyzuetr8zPqYxBXgmqsVDtlmYr93MjPlFBk+QirHtnFap9Rpfnq7EvnJ9s+HwrWabIBytqFjRvjtGGXe78bU56IR+M5PhUgDsApQYAIUCBhfnxAAsRwXwvgbodxlIdCcCkk9pmhfGMVSkin7UuBV6LTtgt6Lvu6LuLf3ekRajNh23Lo3UNIJzzhotRWzWs0gp9+LYDLgUwhQrJsuCMJqszTkxnHq5JXCi7xqIBJWWXV+6WoovxpIvRpzwsACFgToXJWRDYEHAbkT+cy2DywdhhqTG+FYoJPeiQ6dEoxtAwmeqLLFPxU1eGM74hgCHBuEsSDhYPAW8MIOBsya061wzBSh0YbFRReUEYoY4xu/G64sHX4+aovwI1nuF0qarCKxuXGO6NNeF4CXkoHuAZAMkEmYAvIaWkoIYQxDFCwYJaHMhwTjFA+UKV7dA+KC1gtJ+PwQ4u5hhiLi0HR3ikB2FoW4fDQoDqLhfp7ajnRdvtnX5FYYz4wgFHJh4KGDAWt6Db7jat/dUc+WZfUb4CggLqEKF4ThPC2DeRQ4iADkH0+QykNoiCIPAwBXHxFEGKVlLBGFMpGIZBVsenxjHxQRhUIZFHqhdzA9KRkFQ+fi1CMU8wIAEJEWEtUYWlCm7Fpr9ah9Tl7UY1eydjk42utQt4nLUydfpq2Fyg/d67lF6sTwhAMwLFJpwbuP2n3MKWwuUL2Tni0otTj5QbYZvi0oTPlC5ape7yiZ8oPdVWWp7wM4AJoBcwOsI+BYWDtIWg3JdqDp4OQWgpEZtGNqH4YJCfmwO0QhtXdWKS2JtBl3HEm4d7iKPOqYNH04zEPbFknonwRoHSCiLBCDQHoMAbBeFUPwPxcVB8U8IcTj4nk8Hy4u4nUjuhTuy4X647rvouN86VuTU1zBrjcNZyOvW4R6z8KzR1aNJTt8YW7wRYAkwKsIUMpsXwG7Ac8KgPCJks1MuFUENHpEEcRVOvHsKQRoTsVeXtm45M/1l/eHwLM8GboNSKJ+tiY168WmzhfWbGkfP4L8ea3YEte2IrMbG1mQ2NI9RhIrPAlwBHABeAgSKgvBBCYIsC2jApULnqGUYrFUfFkXUdscKIpwf6Le1CvaDPIAW4ftW1ISU1LQTGd0b7gfpVzJrIpnMfd7pI3YaSa8BIIFHBKwKgBugFeAiQJGBKAnQdQeC4AJEkYiD4VbXg2IQLxcIeGIU2MZEYLe5hgu4nKCkp5jufdlFs34MogMEBrFEJeudbEU+6iqm6QUgzw4gFFH4vhnkWyqsnYX6n6YWnqGaQ94GGA9lAlQI6GkfEYK0J0HyIagv0wgIoqCkIg8Qz4oWUj0e8O4PiDH3E5aPSKmMQ7vilcel1kUo64LlGCc/d9AM4YkRPF82wTOi6q11OjlLi102H2un19Tr5Prja6+uL1mtrfC7DVIfE4JXPdtda9uvuvr5OJ5Pr69b19fVG319PXj9razwKSAOUAcAKIAeIqBug6A1ALuAMUBfBFDAIMISFAAsoDAgV4EoAYAARAJKXBEhS4FsCFg6gS8EhAqYOgEdAEACYB2LgjAjQwbHgU4I0CUBVAj4eRjIpGsfB4HsMH+YD8CuCHJwQAeBtPFoixFDEPh4Uj3RlCDhBxFhkBhjHY+J1BUKSKIwMEIWMozBihhjFg+KR3RcIcZxnIwiSLSd8fLmOv2gAPDOHwZxfCxSsfDwnLj7BbY9FUVR8HYVR5Ivr8XMDsVA5isPR8KwqjuCGwxyg8Hw+HY9J+X6Dalxzo0A7wCpgU4GWDeCjAWMEpAuxDAxIM4EaA14GhEIWBEiMFKKYTpcEJCpGQehWKBVYoMg9Ply5FFMpIwphB32xZSWkWEx6RS4psosVFCgeBCyMi4tF8u670YBUHpPal9ncTsJ8f4/Hb13z+viiLvTy9pxfVcVkc7gd4H6Jxw2UDkcGnZAnkUuY7tuW11nrUanFxPdTXutfHRd3HRre5mbighA+NAeoU4HuJhocJXZkIKHKKfSFpbc4Sd8IAMCIunJ7dh0bw014qCfI5hpmqZbe+AjIL6x6BTgGxsbnDtmVAQ4ImadFuhrmuIQOkMS+2NxBrz9b4KweobAeJFRpmqJy0j5onlvg2TaxwYSnEMsE5IotT8BLwAoA5A2AEjgcoA1wJCCPAp4HsF+A84HJARYEYAzwyhfBDRVBaBXC8Bcw6AILBewrCGGMFYTjsKgPJcDrFUMcVw7isMhcCNCMgMYjB5GUuInFIYxcKhFHoqiqBhwug3loZIYyJYQ+0tLAwRGcfTX6Ljl5C8IlrrjlOVFNsojrdVtjmHutz1+QUFSEsRRuDdFdyZRWjlMOgrWTrppxlQbgfFK92x2r81zEN6N3pi3t5+VMNfoMwIsEJDeGJoH8M4lQaGMVzYnkNgKMclJc5QnX4p7BTgY+HykFA+4uxS+HpSf6yIRlLzh6+5u4FAJgoIA2stKHVxs8/msRzdZaz0NjkNoO2JirMM8C0BZC6bTYEteos629uLhsX1R0xdPu2ejWXS/ajC/Z8pBdRgIgC6hsEo+TlujAL4RYUxEh9Xgdlo5TNbAyAt6ewnN9a6fdYz0p0X3d0Xb77stiIDV1E8JNhsVHWg1+M6W0EcnxsW0JJAbFU+pfcxhfSZOSNjbwGAqAREA1A2DkCEFYIIGkCdg4w/g1jQRAZCMFkTBgioUCEcMncKo8HY7PxUE/MFEX1n86+u+7mbu4Y7uWKVcG1nDvdHRz5i9iop9od+g+iQJAuHbg3exqdufz+Zrn1pfLOPwaZ8JsDdFAwhLggIoiiOhyCAqBxEUWjCKJOCBhvsG4HUOtFopj57BPY+5MuPn40c1zB+1IY6FK+yk6StgqqHZsah3OX4x1maI++qDyjCvjWst1OjC5qHcgtncMafngEqAgEBwwA7gIwA/ggYpAccAzg+BwkEJ0IoPh0DhGIDJhkQFSMwzDKPlCgO7hEBSEURLArF1E5GXtgfQwowwUF1lHKWo/vAUoZAfI+B9JpE5ELhyo1RjeUNn2JTPdl7addcdFvpfb6MiXzsVvgrIMoJQLUKBtrjsnYXhdSG85ROF6u3Ry8X0XHTHW3rZcy3srIzw+gJWAfAEtAYQBHgBqRQCIgkILeBpA8AI7AooUACuDwBuwuxnDvASwJgC9gkgygs9hTaIsEdDGBKRFjJwrjIPU5FcZyIIyCNfLlxT1kUpY4oJ7AyIYYqBwEWIKy1owlqgjR4oUJkV29Vj4uHZcxpO3r4nX2721IvoYjrftWzz6HAIYK4WYXIdh6QE+KCjg7l3ENcUW3cLkUpPqKUW9Z6y273q5iOuE4rn3DmbrMAFuAmMDmgkwN0qC9AbIBUAHSBBg22CxHw8qHQSUIyuEZCoXFVRQOi58tNhVgbsPIRUuId2UlxcxZSPQjA9uylq6ihcUd1n7FMDggogSY2hYLQJ6D1nnQ14+IrA5u42qQJjHYyO6oovLVI1mq22dojAVEKAXyyDQ7EJSfUn3PIhTcdu1mw2YPD3h7FoJZ1RjkDujYqKgAZACZASoPgF4Ao4EeA0QGGA/xWFwAwK4IqUhMrAF7CrCLAlgiiEGCEYGMZR8KYc2BjCrgF6AmQ9LhkGQOahSnZFKRWFYpgh8wRhlKCiGGB6DgAd0O4hS4NITBCgilJDInXSdlw85qfcfY27TstHjBEuHdz2xvFCidxzY5dnYsFFAWQQwModDAIES3E4vE47ot5fig/bEWmUWb7u5Q/ZSvF3fQ59rsdtNfVxkVPAEKAR8FSA+QbAwhmBqBKCJBrjMFYGAHAKsIcHEWwUoOYiQ7CFLSMKTBEUIpTwrEYZApBnHx+yg+wPhkselLHPsuKH31rwB/gXANIiDekIo7bLFOtRiDa9Mui+ja6rdt6/b5nWygzwfgM0tDg5OnHa1M+nDCm3W1XW+ol982olnryKfjOeAgYB1ByIYAw4Kuuagdj0b6MbBscCiO3pieUJpxaiiad53IE7vuQ9zu5B3heCBdQwFhrTsZNbFRmM4+vHwm64TU9hrLrjcMc8TgWdIYQeGOaLjTtHe7WXbXtPouyMn1hMVSrw6iOJQ90aiuNP1KtZ2MyN9MK6M88BA9mMfT58GoD/W6bquyq3K16WRXjfoRl+fwkPnY2fDoINV0W7BZVWhan1Gv3wylSFHyAZimd8JsHoSm0jdOc5ZZzY2MM5L68bunFYVV87iKPgyy2nJJuw7sN5rcbDkGV6Q/2UFe6Yx+eEmWbatxJyjiWoMjH43zO7L1fxLNfPhJhXiQcEhJaXQjmvxmvG5VMvnPclis+BcSGHwGMEmLrAMSKWOjYm47T9QzXiqaDMQS1MbFbNO6q8E2OcNhudONQVPgHAAR+VABzANiBVAKWA0AFFAd8FcgF9A24rgLWFACpALKADtcFyCsAoQiRnFYjCN4FtAOaGEThih44CrAByFYUh9opiLCM8KoZNj4IYMwVAUnBT8UCMLhGCuDrAD5oREEEEIGAPAvwqA24KgplwycPhGCL0OgyjMmUp9vD4KgeyPiLQjRGrrwnCYdFz4qp8O+LS6CNHFFlJDEMA1OjwQa4aRaUIsa3U7auUFMHydPl2LuuIrEFqkDwdxcL9pDuyH0L2mpBREsYwoAuICOQLCGQA/YFbAHGI0DegjYOgA+wHJCrAQKC3gCeAXoFkoFiCkCIAOwDsAZYBfiKAe8BBwQ8KgIqwDlLQK+CGE4JkCYjkVhmUCoA2wGzBKQi4L8GQEPCmBLQGJCsA4oGv4ZwdYdgC7ABYCCARkKsjAYnQ8iLGQHMHYiATIOYjgxhXJx8Mo+ClGUF1BZxVBIgR8UhjFYpI3BkkWwhYY4ywO2BmClBxBgBSA5w6ByESGMC5jODqCoKCgZy4HCD3HQKQTCCaOBGCuOxmKOIa49CmEHwyDsZhnFQVQoxGBiCOGYVCJoc+CnUKQphUFdSyMPRnDCFYMARRFEYK4+BzB1DGLoGZQVhUEDwfhPTK2t0zZy27GOqKQV4PcdJFBYeGyG98NJBwrJacig3zp5FEyjGaqrqDPSOxKz5+Rq+fAMoP9KxXCWqajVqGToatks08pX8XDsomzMYhcNFebR1V2Kl8+SpFQ/iocrmRWPl9er1RMT6RmVX56QkSNaqNyo33Cy/PgSIVivNZCT8mFsrS/fFg9MsznomVVfAIYLcBoIALwaTmLoglYOXumkHbdiNpsaYzukfPHZ6DmlkbrNTY0O8gNiYsx0aJ+AL+LQEKHKZ4bAwzpYrqxtsyZbGxUdG0/CPXlnNqMhV3hlfUs14aQOED5aCrA0Q4EIUxKFEM5AC6KRs0QXHdo6OHWfuL6G8+9mOtB3iwFoobIFkxWl0GufUc+amkEsz4aEtPOdTWdhvPowlu54CNgElgIJAGWHgB+wMuCGAMSFIBhQSkCwAlAG2BaAS0IeOwhIgwNaEWAOWGGBUASZcFvDJByBSACTBL+DuEXB0qA6eCdEcFOI0ZwWkIqFPARQZbDwI0EiKRlCqPjMwPQhwjQioHwDPGcFLCeByB4GcVRSUuA6cmM/COGcZxBp2G5gYx2fB1hTkYUxHBSCkHVM+IMoPkYMEihzsRrAp8MwVDBGFcnGOygEQABEE6EIDoTkUXxlIwni+4irjw+TqWoO1B28+4oHnQRSIUEMdn+LnqFuJqG+4ostgoYuC6/Af8BMACSQGRByAkYGfE8AVwA/wM6CJANcDpHgKkEPKQxQhYHKCoBcgRsiBhAktAsgE8PimKoeBGQDmIwVIixHHw5A5QWkjBijKPhkDwKoyWMwVA9PjMUcPoIhEAawJkJ4XywNoUAOkZxQEQUD1dMRIzk4Yg9EYHjaUgYilcOg7DqIwUgoj5OIljkw6CN0Rg9GZgfDvuXFcnHoxXBdYLADoBEAcIdDYPk6I0RcMFDA8TIpQ6BVgfRZdCcEMh8fXHahabKB3cFvD3YYU0hH6KFCI9NfoaAOcB4wG2AP0ANgBjQHqAcIEGAloImC1gO4AK8EyA3YBcgRMEnC6EaGACRA6QigLuCSB5CLBjhVg7Awgx3hkBhA6w8iMGciisFWI0MfuEcMweB4KRGGeLIx8/cCUMBaD2E0nGMPwqCmHUhiEUsiEMVhW4Y2BWDoQz8YufDkHRgZhjGYRJCDmPmN4pHxaMoyjGMhaUqKMEUikMh8wx3EAJJx484fFy4gw3u7eFIilsKQwRB7z+KS5iii0yi2D5RqbDFlCdk7e7aUqE4vxLHBabO3qULN2HN3yUl2XPz1XQrUZ4K2UHDghhHBaa1/MDEW6ddjO67S2L3SRX2VzizkUM+QTWZWeBh3S1xCzUFTngJ06NGsxPsDWK2J8C/LwdElNLYRRjSKKCVEfu/DtUZ3EM/CMY6onwGTShwGoDDNVSuKuAnIyxhfMSM4UXqHZH+PlDPjZHIOT4DYk+0Nj+xSA5347I3fWmMrwhQSGRxY9F8xu+Z2FVXzn9ORnhfjfa3sWyKZ32rIZ9Z8+D5JXqlauM1FY/fx0xn5koM8iS85sVj5fmesrqOM4+fVQo+D0WiqxGdiZmMicn8yMzYz8FjEYpHxda4qatul+s16y0Jb5pWVpfPhYGaeruyzRfjOess/Hz5K2FWc8HllQJTE0q/dTPVFGN7+OhHPqoSxDngCWDGIZBABeE4Jdlh2Gj4+QxyaOtO5t8of6C5TbMaX6zGb8L/IJg/lBy9iZYHanOMOt9xhjtQ0jz4SyUFQ5PUcQWx1SY693ghAKiDvCtDLjSAuutqVIXZFEnPDVyxwzExnkJFKnZSPgSMRJwWwrhLMnTmLS7WpP3Y1nN8zSsT53EaV8DkhsgOoPcG4tZbRZYigcw+B/GW0bg24ctPkUZSiFOxAv1wU50db7fxffhrOQkcKzNIDXRRIqvCybEwbWQuutJGb4LYPEiKA+QDjjpXTjYYC6EVVOa6G5R2B2KsS/fDuH+A0iFNltILtfwugYtA8RTcJWIHOTJExvhAgBSADpAU0MYEYA4wFVBHAagKSAh0FpAWcVAKQBxwH1EGEyBqg8guYigK0HQRQrBFgRoAYhFFcjAbERoJkMwJYCYAvSgLIC6hWAroVYJgDrBeRnEcBoQxigFtBaQWYKgVQSIKcEfB4At4K0D/CdPB5IwyFpsKopGJQZBUClhMOnCkORGGygXx6XCOULkxVUEZYxjIKh9QOZcOy4L0iB0UKR8O+FMUx8XFoiCGMYMgCOA1gZh+xjKR4odGcXky1QijNHDHZcwKZC4pLVBXYKOIx4OnD0UiIPIGIpLSgVB2MfC+XH6IpFGEoTHpQPQAKBbFhAEwumipY6lZCUqN3cQp+JhDSao506/Y4aK9gTHT11NIJGjfFcsXF0FTCsLAr90romCGA3YpvbB1tVoyjuNbE54zi0quOmHbr9ivCTG2GxYlGKfPgKcORLFsNgYBwWygdFh1QMMQ9mzjhym513jEdCdb19FX4GCWXsjDto5Y5SVx5bui+1+RXdcaYagnwQcJATA9igXcWjm2HJl2XcdVMy655BqCfCtDRpwSysbjaoJr0UD2bV7F0ajlELbi30znmUuSLDXHixcsyC22edmRkVxfm+dxOE+GxMOVFJgn5m7qomMsvqq8BKQ3cEiAboAHJuBY1aLAW4pyNrWdjgiwQ8aW+B3ubsC8cSbFTrA0N8ABGrIhLGzWs5bDFEfJT3xgpx05ip6tOYkzU75oguNM1vuGyRyX6/PKh/xLOpErlqatr3VL5nPKi07tP3fJRLbSsIxXwm48FerHRhyljsbULIK9xCO62onfRJm1ul+eBszSQoAhYNhdY1VO0MEpWl00zjbhPvEKvskrX4znDTPhoNxR3YmkFb4D/tDMIYAIoLoJgV3Y2iEDkAybztay2LB0CIitfr7fcdueCtntWBlkZKMZ0nIZJKOGnPAAWscsQI8cZl+NYJySxfgJbAXgFxCMAJAAwROCKARURQN0YhAAbIBHQRYdBdh0C9PA3xiIg5EUAj0B+h8WiL7mMhginyMoKsdbLBFLoH3dC8XyicBExfCUE8RYilwtTqgvGy0RQiLhQtKIYjXjEQuq9vGbu+jX73Rfgg5QQyCHUVIDXRamWKBzFXtXULYUq+gVCne6eQdnT1ZF3L7jma8AcgBPQEqAHSAsYI2AbMIMAwBGArgA3ANsQxSAwoVYHBA4YKwFQAtwVAGzFMZxGiJDyUgroVcDOMkAuQLqFIMYyhRBhCowI0KoKwZlChgO4zD2CKoXDw/cAQgHMGGM6woEUOYdz9joiD3j4+LS5cnDgUFw9TLVyni4OdEblLIpOoXFBaUdo9g/dH1F1ImFzfXQPYFeCkCTEARAoCCM1kQRBQf2yKKQ+TYIxDKD6dqFvFBGYKL5QeMcoWqLxZE4o5e2E+p99UaRgCeAjoAiwSUKIH4A9wDsghIDjg0gvwNqXAjwxAjoFkIQLODnBDAoy0ZAdQigjA9DJDwC5BDxWFQZCNAUhGiwpUw7sA67FY+Mq5aRoYIxSUKFDASoE1LglQknEEIAvLHVCZRxQU8vbBQf7l2LhhhgnqO6FFD9RdqcmzfQv17c6D+BYhePECjgdA3LijNdTG8RmqLu23uUhOCkoLebc9F2vPQQ46rfeXfbG0AaUAmQEaFMZAsScBfgHuGAJ4Tw0CkbGUTw7gG2Bu2MsNPruseKD4pDIBFSez5cxz6i1yMFYpbHc/uUu+7j4AHjx/KUCcLo7uevahcnFvpBtwfHMdSGX9xOo2n6Y6BBQMWLh0WraBaQnOPHuuFIXHy7e1nY6F4Jz8JxbUOtafX0w1moAeEAeoDgACOAaUqCnCEBAwP4TBcDpZRxzoPlwyBvDEkdlJOTkMjBVEYelI84iFLBcxdvsoLYH0XxSfu2L6LC1A7hkA9ATc8EuIkfLlBa1iKTYuK4dsJxT65Q/G4oWpxcVMdfS/thvVcVFQTi+UA9RKJgsg1MRVrqRvKMTtn03RjKbCjPXyGkFZT9qMp+wANoG+D6BrgG9BnDGShIYdIYSgwiuQierULW1wv2IsVehqfMKLsXHL3cXC6i/dfbcKdHRcA2VTSRFOnY1mrrTGTG0GkmSRMAobjg/DeTG0G73TT51BUbFEnS+y+t8B4wbIQQRAFjA3gcCGBJAyRgUBYwHxAr4iGA5ODkMw+Iwyrgh4UIRYKey4eE5SKhGPsCrFlqcKMWKnKJ3FcxykW+wvAkFhsPhkM1fLtYLh5z2vlz1FOTjXzMS+kOv1mvDiVUdB+j6JXUvbKS22s1t3DC99Fu3duJ6kGF+7lRmxPgLyAScBtANSFSBYAhQLIEXNgU0CJgGZBygZsDWg6xVDyIMUwyAXFcVApxloKuhTGQdlqgeaCoGYjFoqLjOU3fDKMigUi4qDIwTxZGHykBuCiHB8UVA+i0WMDpM/0MXKdR3RdxycZ19BO2363EDnOin9FeMYKK0dhYriYOLsX1xPqFF96MTuO7a64vnsR2zXTGw1BsZcY+u8fAEDAOuBIwCxgqYGXBDwXvgW4JkAYIRMuoZQ6BFAcRaIUsEMHYEsDGBCC0RoigcKYyEMZLYIo8FYImXDLFiJHyhGHpQKhGUHpFji4pUgAA4HmuoIgJ0sEwYNYcUDGKcbfJw3epMuT6NvnrxLoro2Ke2Mi2e8YwUEcngPAZRuQhPxRovikIVtda8bFwuPeioXfVvvdTi0Gs4y1BkAFAARAA2oDnApQCGBWCGiJJRhFQPIiALKRRWoNIqFAch6TFoyA3AN4PS6FIUjmOeUg3w5qWox0Xdk99dsLsMMcAEsYwrxZFsRhoqXh1awT6SLERpHx9EeX74LSG9Q2GsGyLNmonIKGLMaix9FEnsMJ8BAAG7IIMkAzQQkmOkPDS3B/UPtadPRJrKIZQTsSSe8MAjSTERec1+7F8R9ut8J0Nc8GkmWin1FDRngh4L6NxbCwJjYtrzVQ6KjW9Dmz4MYZTTthHdZ32AllkqzW1E+BIAWwpC0GqiyR8b7qzbiqg54nCCJeZlz58tE8qbGxlb4UoBXUzzVHSQK2XTcVsbL8ryYXEnU3J3wrRurWP2fChCAGSCimJEnqRZqJilvEpdLUYzyDe5mz4M8E/pLU407Gv2qWjHMz5sqRWRl+eHulW4zPhPDGZOEtvO5j8Q742FlFWo2MZn3RmRWI+B4hYtO0Zdjp2KJM+JAs0zMb8TGPqfA7yFRVqpolcliLX5KHInPaV1WM54/M6znplA2LrcOFzTTqR2oa6tqMja8dh9WErqKmuiop+eQSZE83WrU+t8CsgKqAH0G0BfwgIhQNeAq1BFAqQig8DuDYCEjwVxgDgHUISJorD0IkHkMIZCIFGIsuHxFPhzESXCqHUYg7wfHzAqEXh6IkuKbGQpvo6wlgM8GCDME5Qdj0Yz6iZPC/WnHO5Tt4c8nBte463m47rXyX5OOuodW1DqwXwQUOAfzx5dgoT7l5ut6Kf1xR5vR1vlnn1FIJfXeGKAtgAug8heAtxFAXABWwvQqA0gqQLeE+F+FQRAhYiBTDAEYE8CLh1YEcMRSFKMgxikPRU0uLoESMQeBkeRbGaycuFNguKS4pLuYPlwPYAyQKQD/UFFMQjBP3CiKR8eqL2UXBaT2RLHNl1lJ/o4tHZQXWpFkMnJ107P3CdkJvWnd0GkHEUhuRLTImaxRstLVC3k4Y6ByvpRp7VOLSe9pNhhTuhynL33KP7De3vO3B4WaJQlpptSqjLWy2q8iBYnRdXO9ro2HZ4ljlIbtptN80egqbkLYgqomK9oesVV/BrkIxPgaZrwIWPn1j1hDnX4YlK/h/XRaN7MOGifCRbG6t9Dh2I7u5FRKGfOMbWM77RtI/nfhNVDWRmb+sRr5z4vUcZnwzDZ6yUalG14slmPzIz6EnafmeAzIAJgVUBuj4HAXBBQnOEQOQqw7BVhghAjth9KSho9CcohCMKNPvLi1SC3o7X2UE8Ln+u+61Oi+8pLFlUS2Eq11Vd70UgtsdFxri+o7raYa7yGViUT6T0x1XrC8JqTkY/uyo2Loxpu4hl8+FuE/bgYyyR00epras7T27UZEvxDXhXLuiXP30qa+Y3wXtM0B9j0TwfJOrw3LLCAB4J03GTWvqC4MEfFGkiy3vGcYCscExpzdidgtKLI/H068VRvZwXjVRSC2CRKneA5oW4xrgNqEJDyCfDsL4FXBwhYiMA4QihRBCyGFGKoYAeRPEOIsHYCzKDMWsCoxFloylIzLioPT5GKBlsilJSMg9HvFEFFrxcEIHuLwEFgX6yLP0RWC3rvuYT4ogern2LhTlOuKnl23sLsRPTzbsn69jfBqgXcZQm+GEOAbIuB7C47IZCju5puOeow69hRgnY3i3m3HQT9jFp3u5l1r9AOwAV4FTGEAR4LwE+EIBAQLAEWBGQcgFUKOCDgTsIiAyIJcGSWhjCmDiCjTEWPR3AN8MkVQjAEyDAHljEHYeEYeh4GcKQZAoxXIsFPWK9lwdB8vYM0FKF0YiEwOiGTFDBojYvfWfIpGtO+jYuOq0z6dSeTyL6+dTEd190X0bFUD2ALWD1E8Np6j4nj0jEx8o4nPqFw8Ip8eKQetOCct4elpF4pX4excMJ2RFOKI6FN64y6jgB6BKh8PADhAGeWriuHcD6Fo+ALMCvi8WA2wIuFQPgdIN8O67AJKHlfhWCjCsFcVBXFYKsVxU7oHoqBUCsKwqiqFGUk6grCoKg9HpSUFCYZxsbNFBPZO2Wjm02tUil9YqE5jIvaXdvavHNf0djsjo2ML6g6fgPosuPnBybHbi2LYcUJpwTmyjeu91SyeHdClps3SkdsJxUXW41s+mBBCEsi3Yvt2slnTLnz5k0tDvV5s1ExviNA9CEWDYIQmkJ8dIwH3RR7U3O5OFCLjEao+nzvQ2L4vv7Sck3tiWd0aO89zdRivAOSCXhFQStIG8wCuhPUHIcgsQUo6BVwbrBsYRREEmMQrnz58ps/nCiwxZQW2fKF0z48LYsuKH3DClx1+T6VJNqDtQ2Nmeov2nINkjzE+dFsSy3e0S+joNr8nzPVFr2z1v2qI+y+kM+BfSwzmCXSyqAYh3EoJjH93lZXjQy65HzRqFiqa8AeJANFQBmwgpvIrMgCeDNjOM5FDOHjxNFqX7CKGvNBlWRdE+BkBw1YMp8a5SMUi7n4hz6ID93M/TKsI+BfAkG7wto02qhJbY2J80VpYzP8a2FWZ8BoBsjRw7CsszUT9B6fMT501jM+MtQNRY6qfkxMZPg7T0vyMz8EhXEFeILYas5+PmKzwdx6omJ30QIHsKxqvkXjKqrpxV6KGv09WeqJOs5M+wemBqtUvmJZnznVCv2Z2VZzxeK0cnaVRijCf0rQK+aM5Mxmz5862hIX1aYVpt9kTiDXt33FTO+iSxXgCRCyFsM4EzPBnLC0gC5xOFrYnHSzKtvHqJxRUTvYbd3cTFxd3aG7mOf0d0BARYjT4ooo6gKbJO+B308SxbyKiXsDRXghRGOxcN3tp9Gt8eTGEsT4uxiLonwJgMK0C2URrltjHW/MQY93mmZ849XwECFFhoF4AILCavKrA9gTEO4gyyDro2YXcGKCujvYtDVxY7skb48KscWEOtQWW7ZItPBo3xiAgaLTQnj9C4oviR3SNE+A1IZoFgB9gXl6L0dEQMromJQ6Ow6eB1ECCUXI2UN94tDbBYKDSOUhb5TeInTO7Gwq1rWmMz5QWuRiprfLBKndjcpmvBHA0GxcHQwDVyUHdOERNutjYrXPJ33ZjzM+oQsgS9hXQX+vICk6VmsifAhIS1nAhoOINASwtUINuhEgoigdkEcjtccwfihFqJp4mUdvMRr7iWe7uio5B3i+Lp4XA3HeXa/upltGHbMV8jkyNy3RsbfrUDSPU+BLiYdhKjkRoSAPMXBwTKriNIvJmYOvcu90Ty9M8+y/EHRnhDOD4LwWZTw5UXYiymK7EFNev0NQyzvg3zY5HInhZEpaxakOLn3SDcy7iufL8iYbr5MNfPkIQoM6BKICRkXzUOOFC9xunNa91KdNVL1LQd7QzgnMHrzh31NaxexjOvqOp+M8hnw9C2KUG+ixguOcpz6Zl+xevpm5QZ4CUSY7oBuwSvT2ThU4AMBS521kagBZwyZGhvjyiUSdF6717bXhr9MLrxWSOYG5rjjLuYXzCO1ORonw/DilXOzIVI8+qt9JZG+LSdNEjDDH5nqrRntGsS/PCRUp3NyEUG+rKs1ivw2JzwOBmhIAh4HwZp9RQP2GMxDNJrj2xo7wLW7URqaRoGA2/E6n5r5Bf53wEV7TgAjgF8Kzq0twyBIAWjdrZfW2WhWDMmNNkffBV4xwSwg9VQqHyRhQv4dZVoYRRfTOsE5JYvwHJAZQAiIB8QBcgLaPQDvgWMAZIRcIwLoFR2gtQwAMcDXBLAcgLgOxXDDCLCOGQRrCYGqKdDyC8CrZcI0YxGEViBWDEsuYDG4ZeKeUEaMgxnz4hwQMKAFLjkwfQ7Kau9P9BbChPZdq/L9FRTF0mwvHPp9sMdcbzuq47ejQ7hAS4GYIctwehhHx4e7ruB44ilvE68E47t9pj0/3D1vUvWJw5O7Yi07TqOTu7sDPgQwEoB1ADVBtg5gL4E2F0ECA+QK8kKoC3gUM8MQiC4IARhSFQKIHKKwdQdihDPjMGCPj4xiqKodB6KgU5SRj5F4uHwUhQUCoKpcPSm7YKQbgbweZSMApg0QZwv7BPBQUcfYXp2LsD0U4aT3e8oUd18oTxdqJ3dqVCiddfWo2+TNi8QwGiGQhG4TtrBceYYi7hNTo7oYP8ncx0Ty7C7BbyFct7l+zo5+gPYAIkCHgGhAFkQxUEWFAFAPAteAw4pDMG0LsUQmUx2PQnxjFcKwRhaKifE6jC7A8KSguHfFMDxSC5gpKVGCniMRbKR4fPjMNSwTRsRUw0i2vG2Rh30Kd28wu7h4fuGI3qf0c/b7t1/axWxd87qoLhcsDSW3A4PIbjqdb95NB3Mzj9i2dL+ftS/IqAG6BqBBAqwMzAWIXwOkNwTQT4ctPphiE4gRTEWfDFFQYhSGIuKC4iEUKGyguPkQngod2Hy0eKFDAqwpfH+XKVC1hQNQO8W1CtpLov8eyCmCe4nrfdw6OhRPri2bikGxscYb3qC8WBIUbFrrN1cXz6unaubvLrbjrpD0NjopAnGv5++AhwAQIFOAOKEIAoo8CAg6AiIZB0KIEUEaOhVGQELGQYwcSYqjIQxkKCLjDR8PQ7jMPRlPxx9cuLbiygpPqQUFJdBbBSoxYKSE6JgQEsUKhBOLpPKKconCbD7tDfPXT6O57oaX9dNQ350As4WQrL8kEyTlBca3r4tgtULdfqDLte17jLhtWzVdF9HM7T5gUwA8gSoANQG9ADoB8isCHBBD4KUGAA3oqsCFF8RghKDkMIiBUYCKA5Q5hOh2KBS4fFI9HdqFygy8wMpcTn+PwRk467KR7d8G0G4OgmyGnRlhg+uW9Fcuxd3N3XXd1V3HWg1z+Qbms2+voC+iDC+KSGVlg9UDcmUqR12prC9cvya57tw8vU8+qm5q7lmY1ncZoENAbgFJCdAdgEnAKuFGB+CGHBEDkA4hDHIphPByESL8lpGKSdgFwFMngfH0x6XRsddkaF4KCninmChjouO5dSBbHZ0K6uTcWc3eXmrXNum4qq7tfWv1+xVahyn7sSzUTBkLknDQJp8hi8bhqZPCldDlF173dpTmbTmO26jqQ4YzFeC7AqIRgIMCwAL2qHYAZoy2E6CMA7ANeDqKA4h0EYFIKbAnisUFwVAxFAzdBGFcUxVHq5ORXME7BQRhTgpGOC5ixVgp6+i2AZ/BIjocnLdyZPfbcY2E+iruU1LuKuLi3u2o2Nqb7XY+vDUBdg3DE0+wOCGbXXLD1c/iguTe6W8e59MXHc9O9ZrX3VP2M8JIBSgN+CpBBQH6BZw7AT8IuCFAkYxgsADoj0ZwV0KLQcohAuhSoRECqMdh1LjwyH+4ehVh2KLYLRHMBVFBcRhlHrB8fD0ZSkovo4GuJpocgmpMQHE54inmjCnZP2McpcdfJv2k4yo5h2s3C68J3mM1kV4KCIIbhYDu1KC1UKb0pjmHk/Mb1rm+u9heL2LUfL+fcL6h2Y2fAKCIQFKBEgX0CABKC5HwP4oDcH8P4C92KYjA/t4nCgC+Jw6jKC/B2LmB8nClqKMKLjOUwxcsLvU6+6OZYgAH50rHIvjOdc3rhy5O4vmqjhiUijDYxh+6X14GSSJSwNwUFGjl9DU2KfdIXKFPVqHYvbTjbMMMZgBEQZK46AcsZCsbFitOIYdgpiLGUde3YLQ7il3Ejo3wh7DhuITanXy4nKOI/E6eeB8jejg8NZqCjy9EeV3eCKgvwUZcAWgRAImJwQITYCHh4FMOgXwhw7rnVycimhXEVTx8Ikoti7sjCpzF8PD5EHvFqg+I0WPSNBSfLSiy0TQs9ggZaJ17mxT6GjPXKVYTo9pp5p0bMOQTG0goGByWZ8AE4GVPHkSg4aD640c01fRUdqDfHpFKktqsd4fgZDX6+vAlgDZkKBJExJctp1Q01Wpa6M8NRE05NRrOGGeQxQRhzsR8CNgFpbzSZVZiNbEtOxsOjYqN8TT8LQlMb7AmUktvge4F5EsWxsbW0gJa+qfsagmJfWeOSzNis8WyZ++DZAaE05G26vUs1E5Ood8arvShGvcbVplHwaQXr6buL0sktT9iiTnkp59RU/FxkTGV4T4J5qy0ci5aKxBlb7StVGX4+fwljImZ8JgQrYo1ua9V9Q4wpC7zIVuo56xvEfHoxEqwO29WOY9uvS/Ra3EG/A2jMZrxyFnRyXquzYdmRkZ5kWsRVjIzx+NkCKteoLRlz0ahGZGjPkg6sznqjaK8GNySokJUrpHnzJVmIM9ZuRPgaWDbQIWKmuipmBEc+dMB4v4gl9pM2/UHYSa8nJVXOc+UFeLIvqVTkldSfSDfKmHqzkb5ocKyizXnQsRy+qofpRiDX7+kJGthGHeNU1kZidrxsMCcD+lYc2KzH57mJidjFvH443VYnJ8AmAXIviEAL0A9AvGmDqQcRTAmArh/C/0ye2qUH3CsCzk9n+Tte+Yiy7ihO7uO612L59s9YUpEEq3CIWPbcbA8Nxcc2HNjZLbZx99FUzUbsViHYrIrwC3BJi2WGg6pCXfbmFx+326G7HLqVV1T3W/diXRb9L5jJ8MgBnxOECGkrSFAJMUjxKGwP7A4DawPjq+jCMhP3OcbYP0Qy6OHalqRfW8o6O6OUZ5/RRcGtYtwqKy64aunfdbFXChR0VMbam2Ttjt7mdjOfNP6KQVB4GuM+jijLR8frTfObfKdDl2LjGXMRp/IqYpmYu2ce0v2BEgNsFCDhCSE4P4DRkEOYUJMeECUD0mPg/SHa5OufLhfUJxSTTUspLl+P8fXu77ruL7k4vri46BCiDA9jc1Qulw7jTvXV49zPO6atr5U6X70VFoKjWdimcgJIGsGGtsSmKRGx1VzNbbNxT9xlisZrwZoRkEEMiAYUFsQ2E5aKBaXEwwNsJwZxydJtUjbF+LPwKsWfi+vo6FF2LPxT7hh9+uMAcSVy5s0Q1CZe46F44pIlPw25/X2wPYvop+Zu07muQNjvaDVAuepWdKg3kR15FRbz5TmxPS9uw2C6Osxy2xSB0N8HOAZUBYOFQcjoZghQdCGG+NassThag3BGkNqa8Yypo94KYiMd19Ov61It9R0c/vDmD3BABwQKIREEMKidQvVxy4cyMXRRexlk4dD68NQ7Nqd0VGvtBOiAAh4F7IKUJjkUxie6348ilKcOlDeu4YrvTBvdE+B6AsYANMA6QlyCHQC6AgJoNRUKBSuac4cME9vcpeRyg90VSlgoUu33ZQWlCh+2bYUvo7wOoE+BquJ75YuKTyboyCeFB6fKLcpHPT2Ez5Sownete6LPE6nU2KemmzUhXgREMU0u66HxGlzWeefJ139FP6K5Q/yfGGX3GDtzykDIgKwcbvHghwNkSiqLdFNE0fOdDuuLit7oH3dfMWg6L6E4pm++hnBrCUP020eFIsuOqF41Pn21BkXUFL+i8fkXHXHIenxsCABiB7nsOiiMZvYt95HJxjuQz2wXNi4xmY5/Q1DW+CigGtArBOWHSELoLCDYpQNa7kxfXwJ8i85OU2IuLZDvfdz65/IO7xdAKoDeTMrHRwwPW2gzLHp66h2vpmoJ0Ol9fYIICrrrTB4pImufMTXEVPWZMS0aM8BJgihRCxBYQAcBaAdxFG5cE6MYI6fC5DqVmo1Slw5kYZYXE8usp61GB2Tl3Jlq6lrk6kdF9134BUQ/hqFwShVcURcHcKV+Xi7i2eIh/lI2NidZTftxqC9rwAKigMInGhDjch1zYsiWm/ujn8mUW1iK2d2n10TXRSDfDHIjTlE2pOmJgQYn5USgx6++FgvCQlHNQ1FknfEo3Cx6qkv0k14A+j6oewN0GClCz6RAnoX+5JiMwePHIuRTtfiCvhOKVjfAbA7tWL+vnK3e2cMZ9IW4VxnPi4xHwhTp0rIT0ZR2K5BnmyyFcfnh6JfBRzqO7xhus59LvrZjPdc49HwveWo4dVRjJfufi8T8jac8LQ9qKrs3UGEffcWPn6G1Mz4geRhVZnYyM18/pBxnPRGyMIsz5CKkt2MxXaxDKHPB3L7iDfobIounwkikcEYLkUh6eIBUTJjCRCgTzy5mGwdTstYu+6459xl06Mf30dxZaqzUGeStSzaS8FVBmBnFYLsYxTHRCPB9UHbWttgg4nXdHFFsP6lI633nZb7Q17iraOuSnWa9azLVoqfADsEqCajoEWIBGwSjvCiQxGFxQbF43UOUaXKDtTtKe5m6P2TvLYTQqOjkPRYKFuqi8U7qEdjR3j0SEaEtjKQsDRXgRg91JLK6rsa9sYR98DsWeajPB4S93gTRhbSEUTrtzKOXEkffaszPuqWc8A/guQksBSWGCrWjgM4JiKq505De6LKCcIOGSwu6LuO7Yu7X5934MpGHMH0ms64/tGO5afjFL7HcYhHdknl/BWTZkWwHzAMKWm4xY2LYgiKxa0VFRtsDwOvXsSX9bp8TVR+ZF/iVz51sHmmO14s0jonm3JMzs34aRNyaSVlFWlaifKDleeajGZ4AJJ4MwmiE4zU7o4Ion8lTqjW7lE8c/ZQy+fT6JJjHPOkqMHKjPCWC9PgrAGhAjoF7AtYvhrCSB+iLBbhXGURBWKI5gNwpBKC9ojClhPSkpKLeUlF3b1FFI6Liru4vwTcMtAxQ3cTE0bDU7bd5vRnGOch0v37OtCtLWlgeme7ndyGqZqJim+DnAhgTqQmBBSsoA8HCgJpUI4LwP5MOSDRaofJuIpawwL7mFOLV4vmGLheLjou764u1GbgRZFF0yeDa5S+J4XJ+tdQ+b2+jFGIu330Z1xLX1FEfN1nYFMNI2IS5GkuYshuUYuk2Cjr64vlI6LjlIu+ikOM74uBRBPFYZzxmCZfCCaE7nGs0XSFrYbCm6h59xfM35oQwxKi03MhOrcvV9kXUOZ6qxBj9fXlQTAb6JnIzC7jzbzbqO6Gs3kUzrNP1BPgJOToqAOICS3COxSYAYhThsYhauCxhk9Xigq84fdTOau/DDYTvwaFRQ9ui9hcaL8+JmKq7WjV8yXz62xnopQjj58tURl9RT5ZyJz0cxFBvtR8SlIorbmTGos5FMz75ifiUfA4pLBkEPCghF9akL7ByNQVW6XBzbWknfB7oovqKxA3ST1+GiZQIodGit8BE7qOgBPAzTdhZZY6DmBY4Woyzro0EIGS5iy/Y7qi/CFRKoS5FjEKh8kk/V4danAshRMGCcksX4DDAgQJiAbQAOsBMgr4AeAJeQgUEEmBKgQgVByCoBAgRMHWM5aCoJjGETBdihfh2MwiQqmBlT1QuCpIwixlKVC5cn4jCO4/zDBcxxGYDOiTcwLprkyfnXzCb2FLXZ6O6OuWbjq22XOeunu3ScVO82A/8mbPEI6kKBQ53FsbHLqXy9w2rvH91vqOZ64bXRb96uQY4BGIfAMCAWQAAgJQBQAI8CIAzSMB9iLLRj0RpF0bDulxWFAHFYcxiafHxSUk5QRigZCkoUbBSEMKOLuFaxCqCpBSXKEUjeAo4MgNYoB9GIQR4+wmL5SURpOpXdV9pdTCb2H9scpsdjylml4uWOfqangRJVpadLRaK14viaGw2oqYrY6et/dExXU5DaHZjnzDa8CXgAwaB8hQCsBJBLJxnD+fLQgwcxEwmM53hFDHxFIYVQZHDJ0MMdChFvj595TxTA9KVH4wUqFHXCnEYQBoQgvCCLC1pPd8vCbyeYtOFLsttSGxMxrNM73R3M1XbrOwCburgTlqrtuKaozr6hr619EmXuQb4CUwBegngFAAK0G4DcB2E5zQlgxB8QwpxGF1FFLtsMcUiezwqCK3rTuFOEaKZQXD5gidyjBcMorHz9sn7hhQftE1ylFaVxbmF29L3Pqqp9v1luPqKi4mNbMU/X74kmTJBEwXqNO2GJq+Tfj23DmdiiTiDYmotBkxMA9FyCFwGMDdJlESsSiFAdBmNiasLwwMGlCaMLRTHJR1rju2LuyjoPwx3KWwW8xzN3F9ZoSNg6TrJa+6T3ou7joqYdWc1/bbPNiouJyKl8mExx4zQ2ITStr3R123u6K3spuxeRVxrLWd5BngbMQR8XgENACwDgL54PrVwnwWYKlyboF54wFpuQjAjiKpZQe7j/LwoOx89i+juLnplEdb76ALUNaEgYyfaiXuf3RUaz2sbDoqX1FPx+oKswrwIQZpUVCHR1sVT+tsa9tQm1RObx9IKi2ZjtMHdXTGwCKgoYXwHeCrAAjEUeIovj484IeGKfHIiUycuOjEbYKUwMqXQoPHD6C4i8TsFAjT7CnKKKPIzDEc/ovxPJs4+m47MbDu3m4nFRldGdsVsdGRTLo52IafKDJuAttpwSggmjaJc6NN22GJem6Lu4yoqOjuQ2+9jkOvqo2ADnAvoQcnYBMnB2C0BZA4A+xFCeGSsM1i+MAzXwXopFo+AlTw6Fwh4KC0ogUii02CLBaoXQXFEMDy7ewwx0BXpDcNnFBMqQ91TbPsd23G3z103zFuTt7u1nq2LtsVDq2HRsYKBOVh+Est3SccuOt4dqXdLxcX0Wug619ZbUzDWc7LfXVjfLQDhAZeQUMB6xQBBWAVoEDFc2GQC8AgZaCOFohyIPQqw3BuXH0D0uESumMrC64yCJIyfOUIydioPeYKCi3kXr8OhCGywWx4zp1cna0Yu5QnTU1146ON7V6/qhTi/tjobDayHeD5HRVQahPg7qjG0PU4XX7mxu9CfP6Nm39KDoqOfkbFRfgE5BewgIKGAecBHAEaIghBiCUFcTQngSsQwpghl9B4KQVhiDwGMGMKx8uDr2sdybHJjGvZFUu4tjiLjHc9RSOBIgrzvDCEEUhz27C69JoLvbIu09phUMbJi7d8FcUNUE2FAVTFa5ttveQa6uKLGm6iSPPgIbAtipFAzgcC6A9OVgXQJaFWvr9Z3aCdUNmOM34RBPTogRyVoJcG4eaSCi/A+DkmhPOtlCfIRJX3wELgOCESApYCExyCyAiwP4RQUAYINIHKCLkYdmydzeaIUdFAdpUGM+HhRi4KSMuUFMLj4RweSLZ8eiNFWF02L6Lux6fW4mLoKhs7K1tXpIokaX7XhKmTYWAbYGxBbW27lyTyDUNF98gok4AO8BCoEdAOoDiDkEg4PwTANIDKCkHMnEEIwKYnF/oJy4d31FDAYIU+F3QXFwd+P7dkUelsLjKFOXMWKgzQwpw+GUZAIMMBotGsTr2nms7Y0OaX0SWoN8Q4STh0ss5Kd1OMfXRJIrkM8SeZykNSDoDB6jSjnds01txUa5BPiiehKqzc8PplLFdmK8EKBUNcbEpw2FtZtRNwardfu+GhdV9bGeLyaVRr68CKgNJzU091iJdGN2qpz61vgxRb3VZimZ8WrbtRlb4UoQo6VHLdi62VrafUOZp9eBAzyzKrOedNVuxXgfQF3MraNzLux6xpqBz61mfMnsjIV84NqRjEG7GeDXEUlBkzsL5kONN19a+qrEM+09GRP0amcZx+eHQQ+lQ/M1J2X5MU/cQUX55nkdVhX1morIJ8JME3wfktRK0qwjUUzvuK6xmd+biUE+PAeDjpmtVW2N3WZjPb0q7MV8CTGT48Kjp2mw5bS/PEjoVmJR9xmo2J8SiBFtfMY+UO+3tRiYz4NQP3o+A64P6Akg7AeeouitXB+EJsTGIbFLs8RBbFiUo/YmNPaSb8GUJcFR3i+rGjfKwU7XY6Ue185E5k750Pxe7wyibMzE+LIKblHVW4VvVQzG/pDnMjN35E2op+V9gXZKpqYPPVov33CASRQb+lCDIrwBoAP8CyADSB7hFBDA6AQIG8CqrAsw9DqPgvBODDGMMEfJqCeK5aRT6llB4PBFHq68H+IvQW2XQwm9O4u/FAZjoadXVNXZ6CyLrY53ILzENupDiDPD+HE2fobSemGwnG5cU29fmxKHm6hnwlQEsgtQWBmzQWoC8Ajx51RMO0JQIgGOUThhUkOyJ6wX5wgIxOqXJhXcNGRvnQniU0q+iziPdiPrwfgEBJAYNIfSCkAL0DbFolCbGIeBdDwnaA1xFLSk0IYfFxORR6fIZSXBRsJkWyk+Tm2LKT7yljm3B+2E3p8LLA5FshKEIWxzJCap1LtHK7o5TuvYde9VTfdVuf0XGxe6z0bT6hUJRextwZSYhnhzvTF6undwvF6+eq9yMi46X1HS/plluUzsCDASwBpwuw+B9D8KAE2B1BuIAfCxg/Bk6B+Ai/VTDDu6Nzh2DpHva/ujou4tDflwYQQIs3tHREHhRDodjIqlPRWuQbGxt7sVr98mA+x6S1U8uReQUyXMEmYd3hoASqAepxUmVCqoCVhKtNtiroYASYKsQvRUdHPXjBUJ55DcZ6IP8BrWnKcoGKPk6pmY4HEHMtJLHbGmO/QNoGlVRJ0oIvGIxn7JN+CIgJaBdQ7hxDQOggYAaQKKEQEQaTtIhiFLA2h0DuOT5bFP5hMeioFI8ovmchSGOi41nvCSBVgepMJVkogyYeiELUC5+Smx5K/IO6Cco2Dacahu33SCvIIUonB6KltUGAijm0FXB/l4qUMx3bG4YZ4aQEuAubSo0LQ+AFWBWh1zduDTSGfEQQ09i9jH8moPCm+pD3iSGPBzaRkVR8+sjX7BaSNevT584B/pmqeqIMi4YrtGms8FEASKBjwvgtAuhjNgk4I4PVwfREIZFXKIGQIWWigOuLj/H+UKCeCKpdqX3RaloLur9ILNIWtduptmu2Nio7oqozEFF8/g7gbmWmaO9sXUzG7Vw7S/c0k54QQB7AxgXwE9GAhhhhLBPBNFQ+HZQOhQJw6LiIPDmlO1h97AiBiIvXVoLtTlE39z78NhXRw12NqKhu0gzMQSX75DTpJW8MMQ1RJnxFhbuISQm1CyAiDvcfhevvh/D1VCb2ql7ST0+JZLkFjckvcSa8AfwsnSCAaIMOEnrJIgkYi+dFP2LqBnCjbG8hp+b4mLq4tisZ5wSUUZjPAbBrsDKLyUZrLu9q+xr8x8/iUT4F8NQZCtFp+bW1jjHPHHM15XNRLM+CjpTuleIZ12GM/XRrOeLDUM+IpuY4qpHHz+8ijko+EejEvzwtG7sHdnJ870yrExno1GZ5dUVRyNnYqsyf0rjcjEfRqMl8+WEsHTjkayJ2q11QtsT8B6ivVJYyY3wrhrtKujMZp+xnwchVHxq1+vzy0zrmliT9crt9E4zma+/lyCfGu5L53wLEH5gHgCMm8aLho8UcMbiGbNk/bpRLmB3a+7Fs3xanB8hKcxj+Z62bfcAokNotHqtINKRoXcSJ8e5sEwvIl7A0X4OJqKM6i4zUVsNJO+EktFGnz4u5Cqz58CbDfYPlFQjEv6zHHunxIOMy/PdL6zwD+lA3XOgBGHAsJpLJi2BWxWUYtuQaxdrAYoRRRiedb+jOtzrjEN+HA5tC4MJxrOtInbJjSankaKiylFFCU2SeY8FVDYJBkB8QHATNkuGhsNy4iJmzSFt2PBXu6I9Nn0+H6wfjy2s66O3THfhKqHZukWZmbqfE4GS4axVQ1Br9ifHR18+VpM5GeBNA05pSIeEWsokQnQUXlHm+Vobs55ynnInw8lEEojgqjkJP1oQ0KXW1Gw2MdAyjt8mPM34WxVGhpLJMJ8cVMdGF7XEmfAkpMdSBiBgaFbRQTnSwIERqpNRy+lDds+fvbT5h6/RdSnHd1sr71ob8MUglmkQpxhr2LUYhiE47mtjGI22dqMZtmo3w8EylDkQiqjsgm4tuE4Xi77dgnuufV7rNcgykExUa/fLhP4bhmTPEsGurR1yWnbdGxOwpkVGV46YJePaZ1yBhr6MV/PjkqNmoOQ184mzpjeeAk0cFegPKBLhwvrloTAC2FFDVslDwZARPuJHeJ6ySKrGNZrOkkqJ+HTFdDY2Mx+QwwNFeH4TFlhZOVWVSGo1mf3c9qSPi0JatD9Z+QtSHMr0d3YqM+pnxyJqOc2BYJVWdoxz1XQi+q+J8A6KRlQCSg0D1NjYkia2Jin0yMIpiPnxkH8yajC+ho6/HczuaEcnfARILB7QFjAxdVG0cOghwRImx1NjHuPBTkbWvkw2/CFOiQlRBRiFQtJKneHVJ4whpMGFCSvfg5wH9BJgKgBJQdgFKArYXoE4GQFPIQCuhRNA3IbwNqGEGQE8wHgIOM4jAiYwimTh3thRQfMFHDJAYxGUPitzAppiouKhSMvR1ip4EoAUsfBAycL4uEEWjKOVx2xfE6YqFI5PxyfKdy7DDujIt7EcnacvY2L09T7ndgD3AhAnCNYGazkEUhMCnFsQoPE97oax3Wmbf19e12p9r27C8WpE3N13gSUF3B9AaYJ9gLcFjAUgEgsG0Lx4Yw5hLANoDfEWwF8Th3LuKS0tcUKCsT2RhGCqmXMFIpk/CJLoHoqF1qbxdHFKl3YF0DyPQPMQELgzBCkYtIVuTXXHxcpZOeGEovrqOTLZiyfuu+X6Cd/MW9sNi+jfSFcehuFtpwS1yM3k4vlynr5Np+625PPXu7vot/Pu+7m6+qfsb0GgLcDqOgOYDicG0MEPAWIUAzhblthvGFcH4PU7XIpaPREj6x9vFp+Lg/xcMcFJQUXfMQfP4PVFO5S7gbAww/qlAvUuUMWw1fuy4vodFXDop0VEs3FoHIHW93sNFvS7rWuMPG1MjYa9zNRWw58l9s9KComN8BG4AhQ8gbsAM4GEAk5EHg7otIgUYvlApA+SaxyePj0YictKC4VhluJ5/HxWGSx2fjrjospgYx7cXb75UAAHFZM05vS3c6NikNl+PmMyn6Yu3yYPoehMLIctT76uqWvqK2L5/IZfvM60wmN8DcAAyB/gKeA3gXQE1BVAlCEKYPcHAHEYw6DIOw2kLh6dXLoI1FvQpxTCkaPT6icLqPYiyKPl07tjuu74DsCtOQq0WzTPJzrK9V0VFvtA6Ne5zi+4y2dioqMiRA0bRzRss/SY9sbWW7a1/THTDXM1G1DmajX9Gvl3gGMC7EBwCEQAMicQQsxgLNDyF6KjAojAuwUMDCJyYdhVCKhCy1o+KFChRNTSlcttiOXLoPwwxBP19cdyYh0RJXB871p2nFRevuul7qZ12x0OdJhj6QVFOifCfcvINFpos5fsm+fTHWvFx3W2LjrQVGZE7DZL5jY19QB+hpGEJYOgAlxjIJkqCYGQIcKgLuEJLRB9QpFp8uDwwIwpClHzA+HbEWUJkWC0fDMxbDDDDEMbcKKKMM8JZM01Y8Kq6q51sLt3o2rp1MddxyDWevt7Ga2dpBXi8ewgjkQo3k25emkOE+up6uhsE6ndF8gx99d3FM1F7E5DvA3QXo3E8LkASgTgQAFmLSEbUBuiKF4ODBYMwc1z6YNc8UAlCg8HI+JygeFx8VRGdfHuIorWwMsFNlJdy9rscwpYhezsDekJEJudxP2r0oomm6y2WGx0cvevIds5yh51x3W6O59b4pBoPaOhBotE/refNwbgt5jbPXCbFV12xtQo60C8Ne2Oi22zUZGi4DcFohgHIDaFGECCLCIDYIMF8A3FsMEYG4IoQoUpMKI7GdQewGAwRT/FKYo2fgn0+XMQUlJddxKhbFxdqWHNYWRJGBpXSi59ujGW7dtfe90ZVvrrfUdpfq8XcShrfGJSR+GlSz4uj0drmx8UUv2dS79i0Km3rou0Fxd5vRuazvgE4NkQVgEJAI0JjgahFBuBmkMJwKKQ5UL56z4TpdY+DIInFvD0utjrXIY9sY1LYu759kXu5h93DAFCJYOA+BFmnN6npkPYbpgXKYR9qNivDJKzMBzCdgydrobCbNGCj6Ma6Gxs+AgchnhaALCDcF0M3VrlwdYU8U5q0Omtsp64okX4F7UROlg7dNM6Ph4SVGz4HovDQkV6V1AfYJLvARcACkyERA1AFyBTwQoLkiBgApwVIEhByjMC3AjpMnRQEHFUPJQHCFA6guwI+xfRwylAdye7HoRMpUefFXk1C4utgVmOLhVB6DqFRcOnTOQ7TVXnWgddRT29aHaQ8hpBvhxF+LUuyp7W93UnyC96NfqfIa3UFodMNZ0AHoDcBEQFSCLAgQY4OsH8FiKgjhTGJMIAPhhChLYHrggNE/cowI0KaOvlCkRyhPzBSI0PJ9RgpGYp4uHpcPS4oLWB5wlneJitvG9hvNf1RaDC/WjRtoM8K4ybYDM4brmYO26orY1BJffF9Ib6WaZyM8BlgEUBUgcgO4lhRgowuD4VwG+FYpbwxD4oeUCsGOUlDashiMCnthflykuKHtgMIKs+wuRg8ML2XD1gZA8HygjKBOjFYf0mjbsi2DTOUgri/rMJQdbO2X7bMg+xTPBqc4gXG8Tu18oeTL74aL5muZnYrmdBwBewSjZQ8mwjplaLdL3Pqa8AAaS1RXi8dR2drPDyEDKqOkswVuqnaaiW0dZzwABCxlKzGeW+DgBRyCVD8SnQcW2NWmKbSA79nIlsD/WZ8WUa19Uzng3RFlbkhLWV6JhbYNQ2Dj+qKQ59HGyi+WZ9USNjYpBngfoXxwqo23Ts5SKTYqYdGTPyWQlMbvxeK5Cvge4J7R0lThXUVYyq3PoW0VajIz8G2ZG54M4iEpWJBlGNnce1KkkK3nQGdmd+hsrEs54qkpoPUNrVlkOPz7LI2KVrzhqKR2M8DsExqN0LGD9GJhzM/a8Z5UZjJhXytxKaEiaV2EcjX7no9Kr99JLN3wDpg9LE4D0Cl2FzNVwX5EmX6/H2KYj98C4lkNEsoicZ1jiTc+HIMsHRZLJiUFySe9cLwSKhVVpXSDcZd/B8Vp+K79gw4rZmJ8XAv2mTkVoe5jIzEGs164w5UYr42HMnEcRifKgU0yNsVhY9MagqKczXnQtMkfs79BpRjGa8lBSjqsSjXIs5Oa/fMlkwrFbvh6TfO54bBFnVdMxhU9HGZjN9MWqRerWv3ytPNyMzwmRndCpK2eWfsSgc+fGxbEv2NZnzpNCW5E14S4XrlThp6+7MTSB3uFuVYyc8ynFS/a8KAHycWhsaeWxV8syt6RBfUbGercwi/PCSGU61Zsbz0ZZmN39Fp+5M6/PpOlUma8OIXR3YM5RUznhIkHd2czPIA2iUYzPUIx2Rtu67FaikGeTntyKzyDdRngTkHscOnxDnEXQjsLlF5hib7fCYPZBo9GYg6yS3fCyuEVbqUM74WQfsPSUbmqsi+TknvIh4fyJ3YYWSenx0lmsNRiUE8SW+ASVwHWLoD1AYkJIjEUUQ3hKEYCvBkikQz4WhtRccmjZ8RgVCd602xWXzCbGpltxcXz1H31+B+jdYPpcwJSVN3DpSWsuiomo2LqOfr6fUbGUX4hlnIAKs44mPE+ay6y5Tn1sVj7jtioyWZjWZ8A4ICpi8BMVQlFpBRQnAUkJYL2yIeHwxBNwfuDrR7yibDT6h9O4UXexbN8xfPx/eAUoJcWw4FSbVyu16Xh0Xtw5BcVGw5rjDaZrXT4S4PZMLWl0TKfJ8pFx19F9T+h0VF9ePxm9Z2W54KveSuxGqvVf3k3bGPzz1Srngo7YnD01EoN80QEYqFVf1qsK5U+CiLZRw7VYzkbGF8+LBArInPg1isZ5FVWRWOs0zO+dD1G19Nymc8udqMLVMxtHfWKpjGc9JKMx8169bLt2ZZRZ35OQq9GN+konfFyodCyqHWZ9JaEXyr6MVjMz5aNtSMntmYp5tfY0xvfSc9Fz99FsovxHwBDhJVYEmFwyOEjVp2Ihdt3T2tNNgnTZbSGfEXuKi8G6MQUPbJPeG56IlFuF7A0V4IKPTp0zC1Gq16TYnKfqDfDUrMGmc8trIH/gToUw/LkMTqG5QLZ7d43UwbUX5B1IbvzW4rtSj53Uqp+7E+A/CiR4hgUo202dM8KAFRFYdlqR2orZYsMcIl3VFIKfXXcX4br0yeIeoeP9xIu6GivEH0HEiipxk0UXRId2jRvgqgHU5YA9YRk0qJD6oYhCEkdh18BOXQkH3oRL9+MlUNKeGFeGgJXdSSqDMTlPlmfE07ExOeerNVfPgjgb8kUQultbCVSRCeM3XzUvKPNizGjaJ862EXeB6D1UyEFCq3G1kJBDwpsitlnHjMU+CdOyB2vPkz8K4kvrPDwDWBiDCDvBTDp0hB9HZ0dBBxEppuHa7YNxcEQ+zynX18/ZL78IMCbEAURBKRY5TLaLFO3rXp0OjLXhtQ3Y2sa+UORvh3HhMRBPF7TxauTuTLYq+NxMVE7ca/mxWxr9MK8XAcAym6xwSYPxMrg0TaeOmz5Ounzritxz9KO64yLjEF+aC8DeLZyiU+KfW7eio1Pr6K5BWP6k9fOl7vD0DRC2HNuKxPGS+ttxsV0dcbcS/Jfer0zUYgrwEnlNGQHrCsNVW5rQK2Dhx26g3eCFhk9DiRnhxcscG5C3ULA0KKPrw4xSQa7hqFdck94wiftHeViq1+4+s/ZVQT5lYv3xcE2m7CMpQihmN+o3J+dRifJhM2HSqtWUlC1RT6JE+tmSs+d9HZxGM8B6VDpUCKlIsJNiaEsPsLxphZcKXaSW+D4zIN7EoaGjr8NWzBVCIMDW+BzQZK4JsCWgYOxuahZYtBCBHNbOv2o7goxiinEjiPfgNKSrCyPCIZahUYJKneKy1NIY7dqCmFCRK9+A94DvgCaAX8A1QthLgrIJKBxBFhDgwgS8EpC3LiGDjAxQIeHMKZw7KGAiej5RQejGHQuGWyMXHxEBeFwyF0DLakFBaPhTKCgo4esWwAAoRAYIHqNiImKfCpKgg7Ttiy4elp97U4vr64ULiio6o7kF69vc/X74TQRQTAIuFmMpUUlPH+GRtlBDo+Wp6nWlB9de3XcJ0eh0d3NjuPdd3sXc1PhxAQ+AtJAWTFoGmAtQGxTFsYDzi4gkZYDOBVlJG5ch31P6h4FJB/eJ07i7UvrhhS+hRd98nGgngQ4Hek3ZIYUjU391Vwdy5e5I7hkQy+ZfUTaDJQbB4A2DAmprG3BRDtfW7FwnBapHbGPp9Rtua9soa3waYD2rgSIAKoOkBwwRoCRhkhPscESDFHY5Hi4YgqsDG4h8RWL0hcMbArkYenyjoFKOhSCmOvri46+TjogJURAxiF4ShgLRW4tPDnod1B0eUNTtDJRxdWt5/Mr6wX74J4AYCOEuAUc8FAodavjSmCnuurbkXz+jbT1+xV5FQ282N8DAAJDA5IREViwJwUiGE2K4nPXJ4uCcKMZCIle2xfcXRweSi657u7oKL6+jr646LfY1ABcQArnGXcIjqztjnlA9KLuiPxau+zDs8XAHKNmSoshodyi4vYuaLSIQ8jo5A27snvn4g0kb4CEBTBYwGvEEWgOCMoK4MR8HsOw4k4cRFhxDwIUeBOEYhh1KItMUi4nXKRVhN4+7uKOUY644phR7F2UR0CFBHRcFG3FpsQZceO7savDqUUjpZmOirUe0v7YdGIHTG14HkBozYvh9NBpFwVxUtSJepzePrtuNfkXUMH2d1z9uKTicfldF7E+QgRAEOIwB7gvAUYGMFqD7EOEqKlCJIIxcGAIURAhBiHoiT4Vi4pDwOhby/WU8oXFoyE9n+Hkd193RdxdxcBZikeDOMpCssO8eO21+by8MRuwblnuqKZyNMMpmWZifFULhIE3FYnIQlmlFGnoyLtNOyeruGNrIo3sOQ1r+ZpnIrfF8BhQE/HIPgATYdR2QQRUHEBDQJyAMIOAihHDMCrBDBRBuCpoZAZALsCzjGWlI9YYgjEURYYRFDoUjyC0fCqPiMfFWOT4ilChQo/lQmhsikKpo2pcboq2uxjD06cfLRiLn8xHc/opOE7irQJ1KDKjYNBWhYg9R0IQ0JZYw1iCNydtTt0L8paZRbbU6ObFv7oyl2a3X5NSz0AuQElBtAggK2Avo6CHAoYN8ENKBQBrEMeA2CMGxInCDk4njKRtByDIUWRVNJw78W2oPRWGOx8XFHPLi4tYjuUhTxCAx1BP4NtFg7UKONqC+TwOVOavDB9NcoiWGOfVwUH7jIuKjX2+n5HPqhQBORNWGITy1guLSxQ+nhC5h7apS0y2dTJ+vi2OYTh1xvUzkbXR3iHA2ZaAA4EgA14OsgAzQbQLiE4D/DGAN+FqMAYagQUTwbIqBeKCLCDhgjPa49spIY9suYHrBdfRahGIxQUwPVLgel1xfiqIDR0L1igsTNc6BiLY2FOcbjoYYf1ujoqDeoJQVHIdjb8ZA2uXEqg/Lcmmm0pHb7LU7X64UTbV9bPO5BSBN9dDmZjfAJoAYMhB+AQ8AiUAFYTgWgP1QHCuPAQsRA8A/BkKB2uoTiOKQoiIMgzC+KpFTqGLJ4stLbYtmxluykisR3FCngT8W5oZxmE+tib6CJ0266jY43FsOieMKjYdTM74RA3SoT4TgtKs81qcZz8Zt0XdRlEmkNsz4B2w6CCC0B6AhIw8b6NYBEA6VOubusqMERMaK8RoncuNxSPKtjccPigk11eB5C6ZJaISUYzRbw0V4CJhlBSQFLAPouBegbgPsRAdggIIMDmB1jOE2MgbVHaIMOjtFSChgRIrWzYig7ddHh8ETDwxfKFpPHF3KMXDEWFwpyggnOSyGus3fM0zMY0kOvWa6vCZIBoK4JJrTqVOb3LtJHEiuQ3vi4FQHgDVgQcH8EYAoYNkTwZoKmKwbUwwwXoCsBQsTDilNN/cC+AV3bjuLQp+i+LgwgpCiOLgqehe2FGApLjhXSHdC2Z5gSzUVtv5gnpnLL2Byh1ND1ILQY+37RKL7hycaJZb0bbn2Tn9ZrS8nLUMroJvkHGHM8AwwQAZA5gYQFXCEg0hiF6wvA6g3yIGKHMH8DTIbh8OxHDGHUdn1xUGQpPXPcFGEXFUiuN3z76D58/HcoxZd0DOG02dMru40+nGqjq1uRMO22a5qG+rAYLRhK7cODQ26o013Ret5+xdczs6h5PQYGXtAH2AkQKAB0xPA9ASMAxQFpFAOoGhmFAnBVBRiCOUxUDkA1oxE6cG9FQjDyssoCmBaetNfuFa4sVwxuTYLgp2FCLDAeCcVwfgZT5w2Og+7VlrN3zNWwXtL7YL7ZvkFv19wM4rcUN4PgnVHE7PdbOcpSF0oeUL+Z5NBz2v6AQkFPTD8SjbrYSjHtmKhaJhsS+8aYbGeDFHFORrUvYK9pXJ3wAICNKzRw2i065qUSaqX6g1Dn2N6xsVr8/SpWMhbwIwCgolRwcxJVUVFVULQs/Id5W2aSmK+ypWFY3UGeFKMZUdRTGslTOw3WcZ33KxSMIz5l+5Mb4H4MRAWpM0ZH+uV3Gs77j21sUhr6ElJHH5XhQlZ4qhNXY2dlaZrcZn4BNNW2J8HbUovwvnxWg6aNjbFVYnNiox8+b3KSS8rVnI2EfDSQXVaNUs/ZlDKDPNHoqonzlRuxmV4fDpWqAnJxZKc1aEny+UGekQIpLYzPM0/Xqz4D8g/iwN4NEEOTVdjdXCBCHfOl9iqno0d4QgX0bUKUc1nWFySnfhQCXAsHSFqMsynZJ7PF0C6nDLY2DkzmPxnfIBduUy7xIHU5rNeIEFTOU5zyuJRwvW8K0h5mP3fTHVTL9p+fwQg525EkCX4X74sFq2rQjG+kOpbUZ46B7Ht2tRmNmn7sOdEzVeGUK6Jyh/W+Vhm3X54bhCaVnDdJRLVd2ahtOjXbiHImsjIrxuQKOozlVcbr5QVGxhhTO+dNqyq+fFMLE4ssaJYRlJYzsS47W9rMl9Rvqro1kGZNNqGvlBnizaDfFQuVbzUXHJiUFRMbRjkT6LEDXIV+DasVGz4HsHwg6kN3U1ZZqzNZ7R+VI1TpuMbzNPr9a/NrN8pPnjqJqUtRjXzE1NecK93IxXYn5SrK8GlzAsONNpFxxyCWy/fBhnFY2qp+75BqUajPuA+6BA9a5Zz6SiqfsZWeJRA2sis1mvK2xsbqPgKsTFuFYPs45ro2hgKEo3DAnzxTKkdteN1B1km/ItTFXFIbwk75aNis2oOBbFlu0maF8d07tZoy7l6uiP29FmOeIMWIaUnt3X0+yTzfDOlCpbY1lBkcSbzwGZD6KoHSAcwFQCvB+Hiw0KFAlwYWtgS82OOkKgggOLk7L8l7eQdfhWbR4E+41kbFaPC1mjByYL/nhC32HC3ZMY8hpkm1/EOCiBSgsAcxyCDkIEaHgKaPI3jhPwxjppYwOYP9afLqMVTB8nX6LnoyD6jM2hvxdBlhsF1uwfUNr0zsUxUdpjcU/rMU+vPNBYh8HJ2CsTzzCnM1Dk+iyPyC+MejfANwAswGEBxhhhCCHQEjEMGsD/gQ4xLhyPhwEtcYx8UCnzHcU3zBRx9goi1IuYsiRa9oOQ9APcOYwBKHxePJCixY8hg9BOxd8upCkOenULzHRexcS9q7p6UDvDiF0OxAicOr4uUOjDClywn20mxi8U/tq3Rcc/UGm420M+EEbplYsbuYi5sOp0oNbqGd+SDlNjJ9EziuvV8H5jjvFTORks7PyQcfMZ8GqhXPI0LJLKxT8QTv6Vo5mzGfJLMZGeL6W1Gbsvp+RL89UqnVfRMqzTM+QTUIxT0sidlBqDPR6Kmn56LYyYzyAbjaduTCUVkZ7Sp6L59I1EszvliiziU82KxXdTPRRfr7d7Tr53FflJV8+AQ0NINFIAMwKSD2EODaFYQ5MF2ERTPBuF8LkfFBEYNJjsOqkFqacFqi8KXHENTn2z3GF+GsfkpWbvYHKjEwmo/l1FGIqKvYdVZ19DS/alBniGNSiebSpYwntRz6NscnGRvM5s31xrMvnw3koCjCYck6oDdA/RMzWWwJYM0dptQ4zdKX43bk1GNHRQaMGlBPQ0J+VCQZxV+ljDjDS1jRo7wPoMBIpJSZwMkNAaxONGjjXNgoKFCaG7GvraqL9XCCyilMWYXbbJN1XttSForajTDc3iTm+AgE3AWoK6E+L9WaNJUCHhvaZqxs03cxoxiJY6Ku5u5jl1+7otB3d3lhMZEo/wkNbDYdE9sShdzO6YZvmytY8paqzodDX3JfNWzVGNIJ8HwFCIUFAAPwBpgZQqBMCCGMuOjAMR02OxSKS0iH+bY7FeO6lChNdfKuNmO6Li/N2V8MPWN749z9fdt3nEeq8qPDYcBsNlYVvWbuYp7u6rtBqDe8CMgWUDZANEAUMSzQ+BGBnHBssWs1bAyEw5CdT2OZl+EZgo4kX4nBzGQ62nSPT9tQ8xcKWR+Yi69gH6HI3sVpEU51IGqOhjiPSc94qgDXA24IiCDEYFGC6DuEsIQ0LYvRx8OQUAhicLwQw9Uspuo4hlJRV8vfRzPD3i6E4rY6L8mKBeMt4yiZtfb2J6FOtjWmM3Gs0g2KjIpBviwCdjsWNNychgnrpjjfH1OUvqL67ho6GxngQUO/BKBhggxOLolHicqHYQ0PJtdNi+tcm5QZSmote+uOrrhrN9fgFL3KKWM8T0aKgrW5WxlOrWZ8HEPB2KAJmI21xeHJMQi0IEMjA5NsHKtx43wwn9jZMOjvDGYcWhZKMEpvuu76uYtPsTh0Ls1DmajXyzXg3RsaG4ZxfCQ5dO+PMRtp8euuc2LZ2bZ2KL98yGyKg0vFGpM8Oz1RtSzlQp3o6aKh/tJa91MU+THq9UlKrSSWWl9OHPP0xvfASgJy2APmCBiSPzNVBMAFoHJcNrI2KrhFhjMUSJ7wmahqZY/GdXGhRTwm1tcEkayKinsMEns8LQd1K3ZIkxU6Y5+Kyq9Gc+cWl+eL4l05U4jla+fmZRVfP05DntNbExU5iNUzPomolaFc+Sp8xXgO8TnRgByjoUEs3Di46ESeNGYp+HeE9MNx+KMMi0z3jLWIw00ig5NgkXF94SToxV2oW9ZI2HT4CDGwkAFIBpweSeyetoIgM4vb0ViEKUiv2jHX34YQ/RaKBDcXlHcSFN8J2h+cF8obWvyGLkkL14CLQGSAqgDzsAUsDGgnRQIsHOBkigCxAlwbheBZQQkgjyzwzKDwOxGtMUgvxVIxOwKi/FI9i1FBjuB6Rbtlg+Xdz7oFECyCSInDY3bWCeaim2xUUnXYy7Wrt2ttnHujY6jCfESKoaA/niEVHV3ExbRbzNv7tuOQSog4xqKfJfvjKAOsA8oIICsApINsHADlE8FaA/inXWG0McVFx8OR8IoU3Vp9QtYP2M6ljwiFChPcFwqESD5cUl1XFvUfzAMcFACXFocplRw7aa8XG6nB5vLqOiYrYbNx3dUSzS+odfkvzxeA8CKJYtFjTlr8TNYZ6L61F0M12MG7uHahTjXzFoNZyEQBUgvRMAMYEeAmY2CkDhQZBYIwZQvuDeWjOPFChcogIcI7iG7iNRdw7HPQUwUdalltrsX1FDPM2KAPgNo2C1HJ80do6TwmW33dHTDufcSgueio22biiRPiDCcIguh3PWJCy5tiiET8nClpxqdxy9Z1v7k2b5+r7TMsy2MnwMCAxQDtgRYGpgjQ+ARsOgXg6DSJ5DPiCBng4giNCJEQTGie9YXYoejtiyGf27N8fYUKS3mIu46Li+8DpEYDPFksNiQw3r1eKu1+vlFLQzNvuKtDTYYczni6DSB+uEzTYaGL6lO3OqqULS1hC7l8X5/Rts7ZPdPtDMT4Kym4RoS5YOmjmxtotjshtgUiKmwQ0102CdhMhjxeiLsd1rwWwnHQp0dCfW/ujk4PpkA+Ja9U6OTa/ajecvbpin7b7vt6oll159tHQokIoWO3luLOhq7ZUUKOfaDo6GFFLfkbF9GxvRL5p7fCKAnARMEcA3gBnwnwhYIoDoEYCGhjCNEHoIyKIxg4x2ObDuK5Po+DsDfIYdOFRhRgOYylI8J2OIl9B+C4+RbLj8FzEdFjES2ViKEQscTUi5LS205o3F1dJ9alxdw6X42LmNfWl+53gfI4TWBuitqZ4hXxooHi6+0xHd2rm2CGvHdta+ug8g3n1TNTdRPgOSCthKhsAMWKg7EQEGGYGkB9BUATgCnhSmxTClEWw0uYIRaKagjBFk9FxGLh9YUhSMoiRGcXEZQfFxSUWMrJQyx3WF6DGEihC8TE9wvJOKgp3d91XNscpa7D9jo3bhhjtjI2OjTCvCjAZ4PZBBpDwQBcL9p8uIkRKbRfYhfrgcpsdZPGvt9vJ7qNQXN1HVr+8AtoQAGyaAagAZgW4qkUEoAoAH+G8KoIPZCCCFghx6GFRaRScRQUpawoIsZOXDuKiYyFA+UUGYVSKXCNEYoULlwyj2C62OXXTEGWtoQY5auUco5tr2vHd3UvXRZI1sVF7FdcxcXzOs60iGwsh2vyzeGGCEvWUxfTybDbjqvrUt/XfRUW+zduXQdbOc4RIBvAcgKAFsEDAm4FRBKwXkB9AWZYRgL0eDBCiAr4N8RoLUK4T7gwAMYI0VBVLr4KNgKQHUFJZGKCGUrwRgxgyAwb5dhN5TBT0FECWMdk4tGy1hLi1e2GOi47u7nn3bcbFv2p6OQb3OjUGP7w/hMCacExxoqYUDcmdTu5X6LTdGwpT3VK99z7mqfd3bNIdZkAn4DNAIvAb8B5AOIAg8HwAI0RQVIFCBewXEFlAWIKACjEUDKhTBFAXAKgMgEkBIQo7LicMIeBTqE4qlw7IvBGApCkVVw8wfgfFyYyj4ZruB8oXFwAPgcAQYLwQIvBBw2CqvwNc+RBnH3Fzi4pjkyKOxUHjHKQO4PUXLxcDGU1rFqRdQw/cfa8UC1COFYNwHYJ4rFQWVcXFBQPD8dCi6ai5OwXdddHc+7x5SxG13P6YvLZ7wEQgMYF2BRRyDjA7BFBQjGHURApghgbg2iJDgD5Hp8eFwpiJKGCHpFHq9kNRSOhRfmeuOsv7vBRQnDdEwbSZLYw8oPSdTqZnr65fzYrH54rA+lhbotPS6nNcx3N6+jr29iYrIc2NrwEhAK6DHC5CMhCggYOMLYQwW4QwG6DnCqESENB0k5PaYi1ApQ6E/QoC2gkTEa8RdhSDyOHoRcKOLg+oU2mMnKHxV4+XCsCkAQdZEhlh0cQ7eTUT5hSGv6k4tktUQr3dPottBbPPy3usGwFxVBnJjK72p8wetNhnbhfdZUYQ3nOfinM1rNs9FVwOUM4TQIOABIGkBqQJCAXlMGyBgQ8A9h4EAFUVwQPhRKAggdSLoYTApnwxwc0WMsEYuDxApk+jIGQFWXCnfD2F+KOUsfdZEs0HEnBhhwGwW4mEWml1sJ1pS3VI62r8xDmFItiGIs3CbYYvlJiYXp+RUT5BFwbdFCX1xzT1dfR0O22ajYvn3Fx2s1fU4ka+oAsBkEMBfQZoGrCDgAXDmPgqQDHgqAEtF8pDGAnoTtWKIJABohBryWlsBFQSshG8uApxGDLah9MZgqYKWFBXGXj7A+UJxVPnxXHw8DWbIhot5Q1SZDco/iinyoW4hXKMQXzop+qRL71m32+7D+IEgAdTh0bCuO7xQaYqLLdfrBPSFM+h62oKXjIzqiY5/THcCAAoIigcwBZTR4QgvBaBzC7DmfPCqL4XYyigwPBhHJ9Nr0wqAM4HNlgoLronqBVEcpHWfhRQuULmIUs+Ksjk4mQag5GmurYqO2Mp+IbYpBWoa4kYg2jot2unkJbR23VDoqn4+kPKag0v2wjbgGVASQD6CgEsmAngBygeoxloTAqsCkKYcwiZEpgZAwg7ieWnrUKYDEIRPC7AK6FTaeJrlIZI8suEaKo8ZEYoM4+TTGdMOwKWsptFAxbrrbF3RbsZvGzBhBq6Zew1/XLPVzYraBQgPg0FdLheDc1tc6N7lKfV9iDITQUouXp7E25BeXz6gCegswlBfFIS4WpQWk5DFIjDsoCyHohA2i+TiCDeIQekO7YHZFHpEKV2CkiDw+pFLlBcUMLk7F7HX3eNgkIIBtvGWw5vXHN6onb6+Za6+t9dbkFdebW+WOH6fONLbtHTTobt6+uvaZ2utz8rqQbezGz4EnEQbF06massg7sbJ2Nbj61yGS+vIRsfiSlGK+mV4s+QIDzwIy4tdCipmnHIOQ2KivY6Wxkxvp1OxT98HIEwFaQDSnclr1tatGet1atkbv69LPBtj5Y0atZ1RTa2ob7XJVkbmecW1Goqmc8JkS1hqaNqzGbVbKT5QV5peolKK3zqWzGwr4UQUIXgjCGmEkE+E2IQLsYDx1pqxPDkPBfGIt52vqqhMpTY709OrnascGuX7UFm73uI93Tt8ggmZsmNRzHWpdM7y/WndGO9FV4IYANsB2wxg1kwgy4HCGsCPBPMGp6AugWEZhSCiHMG0G9Y7YXYIzGxSC7KY7x6FSGCFmk05QcFxQJnP2WCM6x5cWhddsbTC5imp2+XAXoGyKDttogoIjDUCgpJ8XaYU5e5gnsx5ifA5QBEg5AZUKwG6bFIDgiuKABdRVGYikSxUDgDfIYxB5cOz4c6J+TLRkLhiFMilp+T93ccPVOu7jui2H34XgFILQLYGdQ2eEaUiiMKe913BSWsFLt5t3FrsRyh+zDlB2uXzWvnxSAznBLsLlSYNshHynm3fRxEUUIband2OtO02ByY2eYswyvA0YBBwD6gjRCIRwOYH+E+BlAlja3aoQwqhE2TkQXruN19h0EbYqn+Y66ZUKS0u6Ofdx3eF2BTAC3gy2neDSKJSEAHLWa4OhETYIXGFikQ4HZFcY2T8SJ8JkAv4EbECkaRLmCIKy6B1DGU9CjcMC4pg+UTRe7usxnwGvB1gZ4Cbh+PDsIsApwRQENFuzjmncEaHkZg4k+RT5jbLi0pgeL2X8mf6+QX3hcD0RAc2HCaFyKYxD5g0ziZFKS0T+JDF34HgRgZwhxvRYKghhSGK3PyXFJcTlpIbfb0mOtnPDMD9oK1WMJeNFWo5FLRfUdiS+n35KWt3YVh0Okj75wSjgkIwiq+vCEgEWAYgRhoXisD2CSBQAQhrpjhLcHIIKGIKZo7Gs49QiFwjimLjYqLuyhS+Qp+XAlYCpESDsDooGUVHOZqB4Mq+J3pgmRScibphUMVPhoAzAGLDTBppYIIUiNEs7BcKY53jCY4d8O8MMx++CdAEoBDXD+zgN4DSgqgS5WvlwPB0QiEDhEX0OXZ1M9BGHwUZ+bu4byBfrjPIQFVBqmqhYJkMQZCiLjYuj4pD4u1+s7WsXw76JMbfKCfHALyI0lfIwA2hVPzTPcofIhS+qQbNZB+iRnrgEgAvyhaWyDMBdVD6Sh3Z2AsgcIpJ4dQ72YPQxOuLjo632o/ouOi394O8EtGGhYcsJQzFC7tdrPDzkzHXpsdT8QzVebBdmrU3BcDuuajUKgxXxjMUuUWSXeGgAj4Do8L1HhOAxAUOjmE940dOh5ESeo669urt47IrD96nRxhdfgATgf4t7p5MRQqtqkFrlAyVpINlHX9BGQZhKlBo6K4yZpfZaPdJPdfg0ACMgGkE4CztHDABbA8EuN2K07AU4YkNfdRms91y+/HAAVAgg/2UToQIV2xRfYy6NA8/ANME46XtDsMsaX6wG4aJYzw7gEXBcXKjZILgDMBxJ6c5ppbicKoibbeQ3HEURg9uNflIOvzQFXGXdjSwMEOdTKE2UkbiPULqKfwBhg15MaOAbJE3C/i4oaSbtfw8gEbOjsgjhoX4Dln7jlradgNgU4rjvm7z7e3iGGMXRSG39bPeJwFVTG7qwXwGka5DsFAqMyY8wRbJNeLgDfkMgGVtHQNy2oahgjdhIpMpJM+HYAiAASQn+HJUCpBFwiAXo4noteicjB1DndMzF1FikHQjdkc9zNl1+JgCvge5PkYLwzjGXZSGrKSkk3JdpId5BALuI0PkbBOHAVB3Godg+f0kdylEi/AxQA/QSUNYOc4H0CujAQygIiE1y4wiIKQUYZi4jCeGCUQpcE5vSGRLux8QyeG9aZ8nJ1Cl68WRk07iy6y4AEoSxoNPYFEwxBdex0KFx+GLLntZN0w5RSidhCbjahReNi+23THOCSBYguTQvtkH+aTYKefULlJPCfFL8Z6E77oLVEPUyxcTDrjmbgDHgRERIEaDOIcGuEBCbIgdQvRUEKKRQMQTIxE/FBDKF6Iib56+Z2+Z5Ni45Ri8nlO639AX1kEUB2fHJ9PichKLm02FGL210+pio2+vX7W+KhBJgeZYTlo6XshDli+5NhN09fXF6/W7QRufAI8kPSsA54P9xFJxyfU0EvCFnTQ2LRtS6dLmxlDz1869fL7ineCLCy0rEVCWvdTh6QyRVW4aJ8FaMrCQHKlUNFxONHV5FBSlw2JaiKTRwaUiYyLJ6bRqKpC5O33hJ7zdUNaqaNRRhM+dVND9XJdr8L98ihjFpWsQaCyaoLyh3TrXsNhizUagu+vrIZOYXfGN+aH54lOrOazJHa+Ro2fOhmTK2y1Z+mGxIRqvBZQFeAq4DcjctOgqIIgG9QLU81tOGUOSkieXRsdUO6C4fQUl09Fy64wu4+zxh3kMGmDPEGtGh+CUJ67UC6lwUMEfiiE67C/V77ycYhDBKvoUSKWtNIJUX6C1Mjmy2OiaML2/CJgDwAlQBUioXC0EYAxwxAz1yqDp1MUhnNDsRBOkzr7hjoFQutBMs8W8Yd58HUG5dHXBsC1Pk+6gNn7sh2R104UXJCneJgK4Cejl7SIKROQ2oeKO4oXI99C94Yy6/BZQB0AOkB8rluhxsKEIOJ5tzosWw1kRgVOXah27EQooUcY2Xd5DBzhfKbsCbBSRG0hUP0n0SYJkOlNMZmN8oALME6uk2D5suHh3ELCkL3JjxPq5Iy/DDADeBrQpDhZoiAR8C8pExNTtOnw2hMriIHeVbO9J8VILlIsv7yGDXEUGlHdF0OZGTNIegdr8bMNjk664kv2NifE4AqYNMhxNE4yD06d1Bbi20zxHtiL4kT4ggnxDBJFaxsihNEYeLmt2NGxcG0hjvmodfZapefqR009vVtupBXNdekjqrxJdZXUOvr5pffX0ki43ywcNrXNyJhZGMmKWfT8MJ8ycnJZ2MMd+qVp6s14VolNhMg5uvqlF3RkSX33pCyqziDPpLWcnwBrAgAhAJEAKUEYDaF2KQhB8FmMy4yhhmzQxKYTnyEKoyQPVA7jDelt2uuPCIKw8KS4fH2bPjwtUYU7r6/BqifDh6JZ05eU7nufzcrYuLuL0wrWerEGxvgoQPM04LMsaa6+q6u33sa/q3o6n0g23bDXUgraifJgeyJOrRlxCbDkmXU4ze9FM6zsS/fJQZFKyyl6wvHIyMpmfFUFUNhnKr2Q+nDJpLYlY0aa/tI9ekKM5kbBqN/T/Uyj4GNAUAG0C8gfAsiqiFdYbAxg4iaecFERS2teL1RPcuHIudFRnFB/n5fM8UMZHWg6OCyFVofU62zLbIVxmm+ZmNQ4b4vvkFIb5+M1rvE0LhcdhXQucW08p0VTFl9SzXWX9ZI63tZyL8APYIsEVAjgCIwHIEaD7Ai4iQZYrCUE6EPCdNBeEYORbYcz5GYKQbl2UlJcwnBQXFvUUFvXBRzFxancgvwbYMcQQ7C/LBeKig+ombsuU1jL61I7k9Ti4XZvY3Xtp+v3wvxAgdwwCsOR1YvlDBZ3FDEKUvfMRdbnR2ps9cVTOxtVteQhHEQSVsJUiIeHFu2Gyoo1qlVpjcXG+aD1xU/VqjHIdQYR89o3NGnpGafXioBgQvRLSJiw8F2MZYkpFUTjg6Wn+aTYhmL0wah7xsmOBscc4ymba7WddVtrdww3+D0wLRmhsVr8dNNfMT3RlRJhMZ54eg6gL8FkE2MgKuDjBnjIF4HEYxSEKPBDtHFlIg9PiiL6Z9SC5dTk7Ilx1s2fs/Fvnot9+MYbQ1CCtzRbHNu5zO890Y5nGei+vOQ6/iPvhKB9D6EmdeOT65u0N1tRZjddXRZjcV4OcA8wI8EFadKAVwGmD1A9wsReFtddgLkevESKVMELo5fmLu1BkKbjs7mSciM7j78LgG0F+oQeD6GsuoYY6M5c2w6LXY7cc7l167eUYXX3X86OTdiHfEwqFRg3BMLiepv7YvsfsJ3jNXa9v67tBU5e14eAsw6BARNgLMCVgrg9BQynTOHCtQNwWSZdlpxT+pgeMlxQ+0JcUqeXKpmuaNhDiro7ISFhO9KOjkFP1lQ89yCb7vG4miBExqzgkyNy6kxj1GIotUi0G0g7bfTNPq88CAglG0AfACHmsbUxQAVgc+vrH0/RjDC6yRXeKgVuniZc7OMyvbSO0nJ58DxG8CSPDbdfL1y3SQW94WoS5zCU46mxsvz0jkK76yRfPgzgQEqCACFKw3UfTHh2idgtSIRCvnJ1CcW++q38/s6LfccYX+rRVRtVGeNyWA9FdGZ2KjIzwe4N8uFMFAPCsc00LZDNnSg3OE2vNdx+762dMOr6dQ/NJOpmX5541pvsvdfr6JG+A6w7XaBGgZoWaY4FuLE0jHxyLZ06TcbbQnkYpgoth/M6nzF2Yc+kPeBbRdGwsOKDrXzFd18YV1xXhJpa6F2xsbG03UGIG74CDRy4UQAxhFW5R2jQmgiQYN7TXzkXAdiLfS0xrwxSqDIbBf1FmaHa5JT7wIaSqnS4olVCfTJK9+Cug1huF8FMBQxuNhNXUIYmALYBOwlhf4UQ4WmXcwOw7MXCbBdxPy/E6kFtJsKdCfXzYYtnrjj4lJMc5anRZ5rtjn1E90U2op+s7FGEoc8LYtYE4QovxhOwwnvRN9cO667tjee1m42KfsaXzjc+MwUBwIYJguJykS6TKbUMjEIIpaUDDkWULp7PFydlK5b0MJxccfZ6C3rYY+weBAJjnDeDSl7FtewW3FcYNjItriThhnkMJPj6o2F3GkVdvbzygdz3Xj8jY6Lf17hftVWtZqK8IKLgcgO4BTQqwfPBdhvNhMhwE8Rp4YRCHg+lNikO4XDAEZcWwf4i2TqJqLtspuOYuFH2hvw1kIcDYdKHheLCeLbrEcvR6OTfur1Do2OtBsVMyh3xeHYwMBJ8Nx6UlzWNsnhMn5TlGMiuuNuG9fM7e65zkN+CqgvwJcHSzQ3EIBlAQs0UCU7jsCaUDMPS4uKKt0X0wUh2XGRhdiO50WpxOg1/X195WCghKKU6XCCJz0HYczPLvoxu96+MdMK8oBxAXA+WWtQqi+T5bmvd2jzr62d16/RbFvxCbMN8A7oQkBeQMEBd7C+BKRiBXxDgqQfxeLWhBA7gTgCkAswYo7EQQ25FQM5QUJh1HxSoIxi+qy57EDw+++61GI5hcJYAvAax4OaFAhOPkRNOMk3qikYWzT7enDounqVNPp+x1l+SzIV4JUD5EBzhevQ5j5zEW7oPnz2qUzj2IumOrmDG7vwyQCKgHkAM6BXQDGgYMCdgWYMgFVBYkw4BShDgJ8aEaUCmCJioF0EOYKQxOCqBzCOCGBB4UFUKxQMcMKwog6EYjDMRScVRVsuXGRhiFBVXiwmSkQoimC4PpSHMhscW9XKR0Td5BaW9yafMLwmopHdF3HL9V0z3bFRvniwUgIWOikNJ8RCkG1IocluqP3YtQoamwwopesLsRdR3Xacxz5u37GvwImAS4BL4hwOMBGAFZANWAwIFhAWYKAF0IwdS4MEFuAXYDGh0A5ApgLWPFBBjspLhyGGC+hVhjhEwSQVhlDwPSmD6nFCgzlBG64JxWHoyl0WU2AU4CTBGCYRGDwYgouUYY67XIgqkUfCLDmUXHZd2QxlFcikYVE4uLjYvj8dj5y4c+fCYBSgRUTg5tgN4gWD5OUQvyhQIgoLSkuY7rf3KDwYigoLu5en3j1LimvnouvAHuAUIMEDmAuIK4HYA9gEcAfwBASgawKGDiCIBTAaQDlgsAzkMExCoCMFwLYXBUDEFMDkFEKsVAcoVJE5QEhKCGMhGDufI3cwKpcPBmYUKOKClSwI6AuIKmCsCBGIdEYJQZylpOG5NgpIzA7XUH3F3EUcqQpDHXA5LaopgtLYUs+n0VcMRsXUW4Ar4DlBPBRDodlQSQhAnR30Fy6fD0ewmuMWqQO3dHQTthhe6hiLTheFKmufaDYyAB5AE3AHMAQIAVQI8ADoDFLglAEpJgrAKMDXB2BCRNBMgREPIVYYQGQFIVAvS0Rx8nDGGYVU7jictGVcoewI0+I0ZbUFUOlsFzFiqPrKQJWAuYUIH+E4PR2FmmU6MNClY9GUij4naOS4ZLgh8RF6Pn4mqi+YxOLheC5ebKCet2JUUuwGjCMgoQXogz58JY0vdrkPj5Q4ZV+Ysd7ylKNcUDyejY6brGd0nvHcvsW/ujgRcBDIA0QCCgAhOg3ABUAjwANQK4DYFQhkQLoQoRAUxQDuUjIMQiiI4oTGIIEM4iygeFB8Ywwhl4djyBlGTk+IxG4nKYLj/WUE8KAQwKUPATY7kOYNcOQ9HpR2sdxQPR2Tk8MLsVdsFpbydp8wWltp3BaW9lcW0mbljei06sLYLUH6Ceh9kiCHC1IgxlrYuK4uX7U1Kvcddk5Qyoomb1zsN22+i43YpndjAH+ATCFKA25BGcADAOUAP4FSA5lDvj9iHGcDGVYbg6Bzb0MKFwiSKMyiinDwVSm1LvugRpQfLmD6nWXFKllpQwLQEfBokQJAybBPx4oXKNQJ8UE5blXKCqLV7XPJmN9b6I+wJgZRfHK6QujwjC+KZ/tZ0pPsDvs5nGbUXTN9phyfGE4zMAHjBcwA4APyBrFwNgIcAL4fQScL0pERYwC8EXAXMDaWFKKYVYhyljGAohRB2B4DFKREwMpcKg+qBV4VS0+pYYw+XYsuHo+KegZbBOwFpApQP4XIIBCDmM4qC+as3SZcHYRnFHX1ti45xOMROManSh27hSOt9oMjKBmANWBkA6k8CWmIwoEKOth0aUCLFVQurq3I11cfHcD1h+oditi+yHP5mYA4ABGgGCGEHYCMgHVHwBlwMoAwghwMmIUfDsFYAXIImBKRXCFjMOggXDxhfQXwKw+FQMo+JwdQUYQy1C0iwFQRVLgpIhtgoKVD4UhGKYDoFwAwQEaC0GEX3CuCxiJFK3112Rg7CkXFFr4+uT4tHgyFDCZ69f0NTKeUZy+69iaoUgDWAqwoDhIShjCmFUY23G3bA8EQXDxfrZy7cbLigtT5DUdhCjUHRT6fwH0AQEnBKQZ5FA6gJYBzQBTAqwYwxWfBVSKB8FAxBFAdghA8CqPSmC4nDEXPiJFWB8DkCKcmfKC4uDtZFgeqRt33QwxY9KDIDBgXgcmTx0N4K+FUQ8nn3ZbwiR8xGoKPXHD5hRPjFjTZf1Uzcgb8JIsc1EjA5gg5RUU/OKFw5kZTIxnWvsuTYXTMNUbxfSHQAJgEEAcQB7y4UhLAyQL2ALgJwBt1xyMYrgiYBxw6AGgBzFAdQNueFQoKKUAlQGcCpGdgfQThjMUXCkUsDKXWUCsXMMFDBGLh6Rj5QMxFGQATgGaWG3FRZYUggj6kw2yIKYjR6vBdcvl5aUn4KGI6Kfrl4u42ZQsM8UAGyByCgVmhvooCOKSforeHZcHcidZRHIOJz47g/cXGRsVb8dSCX2+rAzQBIwEZgBlGBcEdCGgVMVBSBUBRGbi0UgpQ4AasEdcI0NqcVBDHYzg7CKXBgk5DGIfRUURj4U5G6BkKVD6jDCkKMWM1joASAGoD+OKIA8ChHpcpvbFsFAYQd+u4rIbPNYwYm1Td6MffZXXtP6Lx+wNQHaABZKzjhBGUjE8Np/UWh3C8Twwte8HaGkC7X3yC45lsAC+BAgEjAMYDUCWAvoiwSAVwyQAwiMFMG2THgP4RYG1B2B0ByCBDIP72kPgpBEFoiy7gSoImRg5lJ8+MqnWwFYRhjtOBGCqp3E4z8AAkAQYBtxTFrR0Ngpx6L5PxuV3D1gMUKVS96ouOXKO4ZHij3Xr97WyUdz7LbjqvxlA1wAQguH7oiy4nGC9fR9MO4ieXpPWbti6KaguUvmZi3sXbKnbUd4A/AF2Ac8A/YNYOYQAHMLYJAK4PkhCoKIXgzgjIQ8AwgVY8AxgU5QQ+pOoEUHcfEQjXxTa+xZOIwVT5GDwMccnw+GQthiLsC4gBKBbRVTtcLcVykUbXim13DOKrF0vFw7lI5Q/191vyuhqGo2n0/IBjgugOgK8WnKDoLQjEM7e7E8oHQitb10g6o66ffPov2ox/RW+AB8AiYGxHgoj0tAuQGHAqQdTx1rXHjZ4IeQyNyk1mt7nj0VeTXtnWbYf3ogkIKmQjjmlh0VB3TUGrkWeJJOmx41AbMO5K2sEwdjKWw5C0puySwxZJl8+CFAMuKQqEptwKmC/AiIbxuTQnB1MGyFGMwXhZ0O1/WnxDPj5R9oeyOjkF36YANxiMwZghhgD661naHY7IpbxIYsoskd5BBa0zr6FAO5d2odPlxQpRITljTGfA+gGOAX0OyRpERQGWBawhxwzj3KBzDgE+DeKV30ztFq9kUtu41Di9945ABaE8TQ1UXwfIxl2oNtRQoHll+vdHF3Eiq8XQC4gogtRsCaKQplNId5ctLuI8vHN4R68KUCiAL+CFpGhZBpgLCGkIMD1JzTeNkMMgRZFEX0OtAuQh5TFj4xThTo5DficApIU4bdbpsJ2z7kPEU+fLuL52LrhyTkfVIovryEA0IKYCcI7K4XfDq9QWPCdQdtMKnovmCR0YX54TgLWL4NAdGRRAUUOwNsELCTGybTRonA+BXDcHM2aqJe17VCe8Y4v7me8TUwzhqbFCiUE47ahodqKFEkgns2SOjfFoMrhcdRw+QWCGelBx9ji1xIX7orwsQyBkC7hZcgiDLAtGNPOg7wfSF3OWdrLoo9z7UQS+1L86v2o+kOLa+nZF1KCkFEevAZ8XSGFiSvOlkGrs7tONli7m03S+bvo7jFfosvvwTUauFiaWqNfPiYP2mshFGY0woad8NvA9BOOHYBii4eNDZzsjic2xllJ5D0r32wp14X9fmhcD4TTFNPdNIWs7RHnfPGRx1RLm1GIdQcSJ8Qgax6IscnycLwD8DwIMJRd9l1JDrg3N6eNwn1coU8oUFudb77mCdcj3+CHLHDaFCGbsXhzjOKMXC6emGqdHKaY7fuDiOjiyS5veJmKZte9i16fka+l7iua/X4z3grwAzgBfgszjugqYJgCEauHxscuMSYdg6E7ET1Pp1nx8UiqMfbGv6O4jGHR3eRAIcDnC7O64YwqBXX5zO8oPbHvEfhU0e8SHM6/PE8H0ELCZEiKDgI4ZiaGs0pxFXIaZjll0H7JF/gMshFY3NkAsKDpwrRqDo5Ug7ExbUPLxrOLxTNxzN+dNrI6+fNLNrdpp0w3fCTE4XjqSQtFYlr0xfYndHbjmqN5m7jqZvuZ7vSNOR/qaq9JLHtJO+0JahqEgcabWNYNoM2eLGvpvFnW56d7Fl/PmL/Uth0S/K9Ko3ajafnhwDQWnrDOnR4sTPTHbMGtittvVca/kHRdM2YZ7VTxqYlI7pH34aaas5aG1leB1AyQTgnPk7WGD1UZF8ncs3ed1xi+7pf1P6KqOMK9osr5L57iPufVJuS3KtA3SRXgyg30sIAPpoWzxzF26buzW5lW50VGRsXFdGazMXz78fiwQdRZc4j7nwP2xbYbVRP2PTh0siyAQDSYvWQYNRXJ86Dzn1HVrUGwxcWuR98SETka8f741clSUKzUa0DnyzXmg3rBYGSu1lsOasadTTO05m7Z6+jo6q63z1oeuL9rR+j8HKbFLRXg1TwhBRD8aIA6VXMh9HbqXNLpy824219t7rtBXU++tB0Z4lO0bZDq3yCJJnqL63wjIAcQKYAb4KEnNAsoUYn0IoUjRQWBuEMG8uPhOH5OlBcoxo7gjD64LVxT64LYYFUtvk7Yi4KeKX90CMBuBQBCFBwaEOT9C5tdOOPk7EFB/ie4c9Rddt9C6cdFxNuqOupikzyb3Q4J0H2Mod2CE4JkXpNJr3zychKUWqWx0U9izfbUWvFxz+a++QdfPqJAXACngkoFZGImEGCMAfYTITgWkDw+PSwYikeEI6wWlJ9OEy0ckMYyKQy4ZCKn3RZbyjB9RSGE1O4nepfgeAUoNwGcP4aHMeplHQ2GwxcdzDqQbWlpby7GRyDqbF3qGvF4ApgBTxCFTTwJ2MTB+KQKd1JqRmM1kE6jbUfaC9itMM8hAqItnRtjjofqdSSUaao2nDm6axDk7Fxtkm/oSqSfNNfP6dp0Yqrj98tBPScQRmDq5w5a75Sg8nzzTkM7FbUdcWY9+jaZfNfp06JGxI1p9edFsgpsdwZRe06lLXJU4S9ueOoaZrrvqJHe65ima9UPTXVCK1RJhvhZjEQBIk0LENRIE07TTjkX1nqMOrKjYzxqaimZfXyq2JhGNijHPE8L8QBtI7A6EDBS1LYS0ydLF02nYwvbj1HyX96LuMs0d33Wa2XuuOBhc/BEnRfSWsXBwKYfVljUNOnVxSJ9hxhhaUv6LL+jvGwflzcTiW7RheZeEif4NImCyq9xuTHRH95FCZCjC0JTg4GIG2KQwWerYXSNC2vsaY0XWXXFF9xcX50HiSkKsotTtidQSW2bYokMX3iQKNm9g6OO5TZQp91km+vweICvgLQFuTnUhjAVEOoWZxaXHjq58Oodi7ujpZutgVb7YtBcd0d54NwNBgfwqLQchU6MLx8O7JNp35osENa0aoIgjKGFkQtiiR3b/AWYATIhnOaQwFUDqOI7IaepoNcpUvY6n882pxQgvYlBf8DVA/SqMk6HUfaYVbFklRi/JRCBgjZmxnIpjq98Sep3g0QL8PB4E6HYGiHAnOjYOAUIdhVChCYs6TwpSgbhWHpOPh4ndqLwndqFJQonadvu7u7+Q3jdOJMiWbs2TW+1DbY2KtO30ndR0OdDbuqtsbu5E0/PSB3lh1rVhaX7izX6v2xMOXXc/e5z6Zd3RvaX5vk4FyKAr0VSw5xo1mbFRUG+7tQa+oxdmX55kGO6pZr3EBZmWc8cApw2grbQ3IPJGZdSWwaqDZhscz3e0n2qfn4c2EczweIQdwmnCU8TjAdTKzWvo6ppbznagqK7quJyNlBPeNRKpXXresHpbJfjSTXiHGZoWgPgjBa8cToLcQa65CLiLzaohny1eJhjuXf3RzDNLv644v77H8JVKcNfbWW0hr4G42gr0sRqZ5zO7U/Z8X0kWlfHTrTdPyOw602/TDWe9rUsZmfccoaqvrI0kZ4MkH8NjJ2LNHuOna2c3DTujTRhvdkX6JpsSzP0stlQrr68DxEZYkrPVIJY49ZXTouul15VM5G9L+4GAvypOnPmYqJ+Ha16ueG0DDC/Q3G5ockqZQabTYOnl1si2l+ynL80x7zg5MrIvyo36PSZV2FjsZ4SoGjEAE8RCYQImheHxPGAdLNOkwfQ1niEJ/J9bNwnw762I6MZt/X5YEuEgLxrRseTvrczl9ddWmNc+vsXzw4edvda4vrorSP3gGvoCQAHGAKzYQcDOrgoAxBghJh3HwUQpBgEIRRbwhh2E6KlnqHhTFdHXxQmuwWsKFDFsL3xbz+8cgREJpNPLaOoT3ud3cUdqndGsy+tjk322auX3T6bNPmfVGYE8JipuDli9TpApyl8nKDeitqL5/dm92xzPbu+EAAGADVI2FhWFUBiCadQWUhfDuG63cZm4Pk8KR2GKneWAgJtbI0GKRONl7T5PDqI66m6SU/TBUSw1EpC+Pa4v4oYGi1xp7wUsBhwNKEzxwLAfDoGcD9GxqNhMsDiIknUIXVKG1D8E/RhfMcY9/A3AuLzZTaUH6lCoWtokWxCfeGYFNCa6a0PelpO7EK6jtiTHk47wtAKeBpQPUuJSIMQEsCD8upxp1ENQNvDE12ps29gp4/Gxc15BCZEKpWweHpDppgp3NI+3HT6YFtFMWn4bGIoxxfzEXpI6G+EXBDglwUIHWF0Dh0ELC8BsA/A/kxSbXF42HUZmKLdaXKLwUMcRi7lBUi04IXQwUFK8ESOtN5RF30DIDL4XBKXs0Tda7ct1U5vNdb+QVjnyzaCtGjfFAE3JwkHWVWun0OfL7YvZ4kch7wNkALUQoGhAixDBzApY+LR8DMGYN5aHIRJDawoJ4gx0PCKU8UkWCinsPPwTsLwpnR0WvFx0dFv4LgCJgmwh1HCcQLgnte4vmIXuHVezFbjbjWeimZjHzG+KIijI9LGkIcRXcn0ddRb2w69jWmM+C6gE6AGGEOGAROBvAO4AfkfBxY7BgFYKEiBFxmIwqCeXLlursE5EsoEaKkLlN33WUQPSkexfbfcn13FwIQAQhSHw4WniYFQI14d5vKG2CdNhsTDn9a/WRE8fLWbdadv1nLivE8DYDKmlZorDoPnPqGr9bze6+mduoJ+fu6/dju7wL0AT4BjRCgRVMShWA0YDriECFmwsuOlhECCcHARYdhfDgwonfKcPYU4Z4GNRi+6yKfEaRili14vhTT67YgQQFkDScKLgoDCP8MELv6C0UTeE7lNQXVpn3MWxevyOhjr5moTvwYgDmhc0Lbli0ORTRPFvbSa/X1dRf3XCeWXtpO9pDzmagEHAJqDsCgAC6IUARQNoHSQwVsCUjEDlEQCEEMIKBhAa4yCNEUMuiMGcYhHENdQOg+FQpFcOo9FQZSJaZTY8HlkVgpUewXH+7mOCVADIP1AZvB1JjtkNvJrp8RT6jDDC7l14Ya6ydS9tS1F4uqmo3nW1ntjd8QQLoVFYxUMZBISY7O319ROmWpqXcXcpxPLr9HL91s7mPuNZpteAt4BOwGLCoA+R6UApoAuwswWsMGhwPGC4MAFXBTAV0KIJwnGJNtwXMCuFKKQYwdBXKR8fxrVIHhGHwyRZTd3cXFvsGqBZAbwZQz3IWwdBECHIexbnH2BfIo8UT6YmF6KFFGB2nSi+PrbP2Wui2W7e+IYBzgtjgtHNHIzlJSnMc2lCdQoPr9aBsLr6TkJfupnIdfW9yHfoAl4AhgYbATQXFgLoAJgCkiaHENY8KFCYJ4VhXCiNkJQVbtMnXGUOgU5SPSkRJDuU75guGOz58isPYLmD/R3QaArwU5UQkyyA8ioPITq7irXcbT6rqZuGByU86mOfT+49O92ssO7f4DTjG2+JkxiGYQe9jtjYvUHIbYP7G21DTbiW3TN03yYAjoDHgTcfFYogrYYobxChPE4hhWC/Pg3gJiCECmK4qC+RQpD7BcKpbBDY67LUyk+WkJiE146+6Lhi33FwE8CXA3wljqhBaJ6imp8n1KFKcE6kcn0cnB6F+6Oy+zIa9PwewGZDCBNa4bDe7N5s82FxhIfFzEV1RXPtOriY2i/vCKA2wBvABMHekMHCAtQEXBSgLeOmnjoawwgWWEwyCKTL0/LPlArdxQKm9bOcp1n38h6L8GQAoQEQAgnGl6DcUnl7Zpg+8uYnjFh6lmNKeIEE+BSCM1yYujIXGrczpQO3QPSfaL9hR6+mPd4D0gJKBDQAogAFIYUYKcBkQqgcYM5QeMFobAbIdOFIOa4vBwUfTrFQHSHgngRZ+0423qD0VS4ojo6OYuLY6yEM5QS7JkmHPOq8iqdFbCll8xuvUsxqKMK8TwPZjm4QLrL3WXRsVHaYYvGx3GGO7wOWAl0CqgqwQ0DEgkgqAsIYoE+D6Pjw+HgqAaI+FFwLQFSImhiKNXIynB2ClLiMWg5BlDoxDR8fKRGQM9vIVlzBSUn1GBUTPgmwWwfBsmeUdZ4m7HR133Ka2K17XsdT+rmdjJanEs1GdL9gSwZomqKuSILYO9SC+lvaYOipitdFGOahnwM+AY4FZA5gPUHyIIDHAIIArAQY6sF5p8GiCB2IwDQAU1MRCnNLVCixEiKEYFQuFOUCqU3F9BRx8uPsHy2OKOHj+LrAAMLp8GHsmRsOi1N20yuvynXhhWWvj3aYTc+QUxu2Jo7FuNtQXd7vUY31xxJ4wnwbgAtgNACoHxXDuHYMAALILQIYMAQ7R2FMBRgFUAPCCSDspEKWt6FFD5Fg+M5SI0Zy4/z7KbHvDKIzrhji4jCtcJp8kCdEITEXllMXUXnR3X23FoN6OtmbqKZyNhv6GcnD5TliY61zbfWRSfN6tMLPNZwxvx8AKIEKAEqPByA1gQ4dAUgA2oB2gaPQKYU4JYPgXgEqaCSgVgZBz19R8RxOXBgh0IwyiMFRh98PYFQueRk2GD7B8uvhltgHo0QK70r5QcvqNYaovrDCGaTibjqvUPY/i+p8cKLk1zhrnINffbF0X5r+fZfj58BsgFXANyBnSMmBjgC6COAlAQYIqWC+MNA0Q5EYA4YJgoHQHD3FvQwI0iDs+GKUlGDNy+WoK4qqE7BSPCkeFBcRnk5QPh9w3OGRJjFSbWEzTX29qhbxjUbFw4R+/oV+6lJKeJpYxnI193USYTUbfkoAsRFAQkABthOnwWgAPwby0FNaUCIAyYYQYIDxA5AfpcWl0McXFAUVlAVAyjKMxEFIVO6xjGU/BSW8M4jWVOYUHw95gTweLGtdWQWw0wJ16jCP1RMbpfhHzwrsNy6Mo3Ucgt/XRI3YqJL98AIAEXAsoE7A04I2CnAuQGxAqAXIFJAoJGUIo+BAwcwcwXAImGMI4hiqxox2RGIYFcVw8FPCNDBuxjIvHxkg+Uj5MpFV5+ym/Fk+RdJuSHKnNX6X3zC6d3eodfXbsbUvyn257qfnlYkiW5aKOHqzUHRdxg0X3gOmA6wJiBqwHgCFgvYtBFAOMCyBaiNESRj4UoN4ESBIAqQqIHw+UDrwUQeCmAxhGBFRGiJpgVR3BQxZbAeOhc+T3dqQozZOMIxhnHSglXF25txT6Y50ah5z7u4lnNyWaQ55KOx0ddla63W2KfMJxpfrNddy/CTPgLAAsQKMBfwa0g6ARoAboKgEVFARgyB2EQWCIA44DtBDhlNEIZBXKRjHw+LigOoOsoAWcpTUgnGY/x8e2RRl7o23sMXfWwNwCkCFdbxeIkJ3iDU8I9Rm9bEZt0zuXFvl+OqNivCvEsUDPOWun62M2KhRMx2NbG69qGnzFeAzQEvAPQAugDxAiweAHGEKAIwCrATEFNBDyMDoBDQSgEQDmKYIuF8F4fKR3gyBSB0Cd4ZB8KoZIRWB6fawWqFvDOEVLrjefylvYsC5jAoQwnCEZNrFovnk+teWGsMMKJxb2r5Fvcmo+42MqKT9Q0kdF405J7ejHueOU6jb581GbnSz3RTNtivB0CIEIqobEshC+mW8NjN5q8aRWL3Ip9dGr9b6ZxnvLXOFhXFUtZ0v3PJh/BqKhaNoj3RJrw7kMjC2AnlOu9WWS2q3tK1BzFtiWXM8x12X2/mdfd+slubEq/BVW7GQ6NpDMw5w0tnwZAJ4RBIVob8OClPG6ywfF7hfdz8iYdd9XVE8X9F98EqGqjfEiKx+67jCm3DfFIYBIA7G1pk4acLx409zRPFCO5OeZnqXf1kjvw1mPyKZn8KtWfVM0X9w0T48IZUQSU1B083Tu0acdPFsLi+fMJtNknGi7L++CXGdin18CzFYNNPlpH1nfG5FHDaNjYgaZNFb6puno1gtc1BnGyhR92Y90X83m5Ez6KuwjG7L6JFEfvF5of2Fzx2zxs9PPTNE5w1aboTL+u467iUNwwY35BJkVqjFvNlZpGqSpBKDX6SJCNV7AMXR0ZcZIUVB52xtN2tdZg2zdv7iTflZNC0ZKXkp6t2dpmQjm+TCgVC3rTmCUdKyw07IUJ7dNWapD3Rb002cf2P7i/vKieJZ18+iHpXH0049uM7vkQGsTgxTRstCyOnDzCx2jtFCfduVrO23qtnn9FRdvtmn8+/gmjEYymsz9njiKumTOGOoZ8bBwYPWsFaoLiWsELrb2lh09RpruQXcxL9L+5B0VFoL9wmZiuYrXyQG0tVazVSgkk5nhKhNhmNjbBLOmnImxLdrixdrzTV2EHP1Dtoe9wmazmV4sFkYtDqWjccgkvnx+KScFuGRIEpXTJl0cdjYyZtr+aTvcg6Of3R3wT7T5ivSXWhJ+aEc3w3gJ9BKJgmi+6uOlm2xxyNyttqDWvmLZ6Ji0HfQ53VYViXz4/XmHLGUEvrw4DlIQJATOllouWMt1zd2Ka/r2Klm0Fvd3tUVRRZr1irGxsJZ+BNFqSZYxebB6LteNOPdDrZnTDX0Sa+BvGRVb5oqmdqtZrwYo+NC8JQ4LYRogi5t30GXa867k6i6a+n9G36RNFRqOeqVYJDtSjYpvlBQNy0S0z44SO2fyJTLU1rfUOQWwnGM9FoOtDeF9+ZCR1mcZr9dCW41Z+NQS/PNiUsJThLIRw05M7fcaLF0zVHTW1kZU1Fs5FIOfwRq4N4lMV6R2TqLjVYYT4mBqGw2D1a5KLotjY0w2oSHCZnbTYjGcyUNrhGu8Czpbkw2fSWnZfrONQaEcnwlBLJTK7XUdOjdfdzdrY3WuikPRT7YjGZ5i38h6/HBrBIdmz6weo2onGZ+xcgJDbEosuzg2mJjTpqqpjWxqBu6+2LI98Yd81Cr89UqgfxmtfOEihHt8E3HKYuN1UNZYep0Go401aX8npftDT36JETj59rDkpiTzfBNlSKJSWtpXtmNh281+xtTLM9UZHThhcdfzSHPaV2dRfWfZ8haOjR46Ggus04ztQWqHbLr7Gs9vKc9hP9SS3H57klYdFU68xDWvskYzPlRZa+rOIJVGJU81C0VynSY3qDDHvgSKl8o/qqw1QUNG+NRqN4D0smNi1pssdUHcM9aj1m7L6f0v75lGpfPwcdqMbrYyvNE/CQqqVLkui2qlFQb40Qra226ztRfV0l/M9f5OZ8FcZMUlsT4k85txRsSQtKa+s2YNXxuHILc9PkFxvrIvx+RPtO1Wvzb8nD6VjdZqI/PUddyU1NFpte9e0vyOuJQ3Gei2Mxmfh1Ol8vkwnwlgtyEdBhmqRJgzmtqYNRrjlu1mS/efPmTUq0zXuVaNdZ7fE4L8yGUSYEo6TPIFndnnNOthOKlnHRWx0V9WjORsT+xuv2ufPjkH2HwWag6mTr7bNV2r81NYwbt36pmqyZz1lW1j1jr8MK8XxEB81Lo3Ck25z9qGHaWHrmJfkxnLxcaY33w2kFT8HW7j83nSR6n9GNpsrgrLA+0ZOotfp01XbGmE3T7mfg1lOgfo/p2tmKSrzgyDgg646mQCwW1odMJOd3QpaHdi1Bp7206J+lpnJSc+gYPPUGQTRNMouLQeBqzu0/DTTt3RHp/cR870aWlma/VtZkSZ8DvBUjJs06FB3yQ2g1EwQdOUmd5yCmcjui/2kZx6vup2Y851fwF9OmkjRohFlGqbWw4dE9P3C/Ty/Y+zHvpLNyMn8dTYyKI+6NM+HsIWJhON1SxHqTg5TjJphdKdPHWl5u2bmy/rvjDvbGUjG7viye05kJEiq8YgVklXcLBYZRGyN3uxpXzoxx10azLcxnOI/fp18vn4qZyKVWfpJnxLCHmVQkXEFIWurkthZx7OhrapBd3djRz+i396XTMz5UlFOhqCQYHPTBaRhE9Fx8WiIegzaUnTvUV7NHYrYq1LvejpTuNMejf1dJGoqfGo2S3IpHyUB0CGTkw4Mi2LpQdNN552HW09y8ay1N/RzN2huLZ33cjGxRlzm6X1zqGjPREu37rm06S/W0NM+F2A6g+CTLgraKiYUI4YBLJ4GEdS6jQ7PuTbF3zBOgpiE3qRynXHKXd9HRd+HoJDCtbtFlhh56G11wu++i6i6jZ2o2Mi329u3G2+tjPJQzGzjTTqTTenvQb6L2euNfr72tQuf0w6tiuyNrxCAvwIKWlgwDgP4HqFKLSZqOpeCEPRy5sNTt/bcczL+JNesNxMxKq6L2KQ6mmNG3+DsyZlp2tYrMQtLWKGjfB8gOyBMxLtY5IUQVFQWmaO1Dg4FOwnF90ZE8z1RMN+AkQ24/YGyj6L1FCRr79Kjo1VhGePvaXn1/F8B9AQ8NzhbKBNBqB5J4TWo8kcaUVFRPRdRvRrESgpr+u7Z35Mjs2tG3ydmEpk80R9g35ZfcZbpyGDxg5hjRo7wCwAIKHYMksLCYNOBOFBKOZ09Y5HRsnpuE/VFau/Y5m+bTNs9HT+g9RwOajcLY0x66JLYr2hrNdUbSjX6g2G7r9Qy90Z4K8AikmCbUEEsH8IGOjlJnV+TNpltvq0KeQbfXbFmF8znlYFwHaRqK0ssju8bikvsVJomizG5nwM2BAATzUZD8EmFxYwKLu4bcwTHr6q7o2Ns+2o5i77n2/kHUguL86GGUQ7TRletii/PSDkQulYydja1DWw4kV4LyA/gXgFvFIQgWwqjEb0SzUcWHSjSy2rjtjqZtRTeuNth7YU6+5TjG+i1xnmk3HRtyCUO+kPdRKjRsrNvch6KZ2TDfAb0A7IKoGCRBCDZpWLYbwtTulh4dnWNXgoIh60Fvt9k7GP22bZ5/P7xiBRS5dI7hMx1agb4mBNCUS5buuFzaDYpnrL8L98DhgLaBTgDwBKEp8AyYJGDPBSxF2O+HhQEFPj1ThmHSdx0WO+IhRChcRB6nzuenB9Re1O602e8GSIoZKbFGhfXprnRm3GvsvyG1r6hxfvh6E4nNnIk3FmOoZMMQUYS/K8B1QCDAmQI+KQxgqZDADWIouBwBKQuWnhnACIEQCL9BOPWxvMWIkO9iuMpQK8KdFv5gfEYouLjuLujvAUEjDCMCt2mRW2QkNn7J39pffR1weMJ1++H7RyGWdktHMbaFxuOfRfqHaMOt0SX14AaAB1AMUBogPURgLYMIvhGQKmADwG8L2NCDgaIFlAcIVRVCsHpd3dBCFUesBig6SlcZhlibhMoFUPBQMZ8uY61IUJ+jrsNIgRiHnWOCrjbB/maJ1FH90Yg57WOTtONZ3u67lmYzxbooIRuHJG4Ommab090a2qMajo2S91eHgUQB7ABTAkgKYDhAsoGtB+B1DJCEUL4rBggPCdF4O7AL0LweC610z4dwdJFGYPBQHQEXFcip9cEUjB5Hw9DIGQohgoPjJZQxxPYmJEQPxxp4LEnUprYqLJ7dFqVzOQ5dCvyDIt+pxkT0Njm10HW6NpmEyD0NQ1z+JMxpI2K8UgBvgMoD6B3hYhZhbAHyDDJiogn9P646WB5GQuF5djoXLdIcWHbiJB9ftXjl390c/u7mb46mQnTsG1FOQa/V4kR+EevgPxXaNUQb6YxBkNJGIbijDfC3AFoAQABQqgdEUBxgMaBe7te4LA+ikIoVBXJ3Xevae0cjsHTBF1i0Np90dEx0d5K0QnI6a4TyiWl9HujCRfWznpHic05p0cEJi3F/XfGMs31xXhtBEgGYAk6xXgZggIGrC/Xs9Dm2IHhHDGO2ZmOmGCkMIKyF7ZdF9a6n2bC0G+61KoTp+RT+6Gkfovs8f8bLKpY5BOuh1m61xhlxtV9gcAAfIUwSQvBoBwgLkGCF+MS6nWJ4hRiIo+FMext1ME654eBgcC5EVfb5r17guewh5PxwJxFLMmDhEttuQXt66NMcvUyTZhnuH4lBliXUUVGtxBb80xmMGnPCbARUCBA4BIE0yBRwBRgkwdCITDto6E0ZSIFCEEEcWnH2/T58n4ZApA8Qv0NruU4V+HpeUxfhIBNFddWlQw8ejEF2+qikLYy6riRxjvkJhpAs6kqTcbbGoMi6wkbXeBfQIBAQGEKUJwZ6IGsIgCrgfDijg0rB4BH00wR1QtHq+xy5OwG4EmKQ7kUiRzPXZFIhc/ru+7rfcKBNE6Zxq3G7dGvdGsJlpbxjer8ef1F9PnzmKaadFm87kOawTzTS+tfZInwBOgGRBawAbAO8CYgPM0FIBYRdLgRgFwCmBVi0IKM5M4KMnEKUikMpPoyFBcGEGOXcMhFsiDzj6jCdsL8XX0XF9HesDIUB5lK4mnSzoHJCU5R+XDayevriYtxhka0kV5XpWbKnNhQn07Ox0vdXRWs9cNiSPvgToIiB6hDwbwIOEQDsVi8IYGsEOCiFYMUOhDE4+fPqEMJwZx6UDGPWEzxRsX18Tn22+0N+H0TXFAuFg6XfS45X5Tq1D19t6Sa9QSDpCu1yXba101svqqio1+oNQ14HydkgJWcG47F5qnJW5psWyxhNRsZEs3bDEdZj3nWthXI2n55rTg2qKw9WbJhMYSJrwkljoZSZsGSYJYne2HcQixezp41FIbhROO1BSDvxtUzXvOlbKx3tfkTFUI/PEgK0Xt5MbkowOPFZ5yBMS5sxq9X5hckXfoKjYzxIuEozNuKov0I3M+HMTD4SKOwWk3G09Ow5xaQuhvQ1lz5jn91obi7v5bmxL6fPlQ/vUaRg7GahuvWEEO+RGw2JtPEIWpioaNk0GRTMx1X0dxiuv8GlUZhVDPtx26htpfvyLYvmztFR4buEtaKjjSbmv51IKfsXF0Y3fnCWVqfvmsNRUUlsOL8QV4SJLwvlqx0cNOLnXM7HTHJp6hd3bsUY2/vOKIj+cfT89p1ESGy12xVeOw2ng0p6sUUTEIhr5B1c/zYuxy1BVKXtP4w5m/KxNjcet9FiuKxWy9qCZpl2GOeLA5HI4HDiCSiW06LR1zdYPsJ0QotdDSj7fRjfnBMei+Z8anFjhyEVVoovoad8eiYOSGw1GFNUg1F2oUNTfpveqKnjDutm0NkfuihNhWNlWWcQT8BXQ2ordjcQa5BXg7waYoI2aUBj7CZzTOm1quOe3X0Yy7mXGPeqJ9RkV6QWGYrG4gnx2CAjclKg+h8Fxx0PlnbiU9Ox1xUJ1dRe1HM6/ruO9Ed1G7s/Avq7JpqT630QPIlSG3IjdGDRomDbFaTGtjbNcxr6l0azz51vqjvEkYz7FuMdWOQO5nTCvFUOYajIqy6RMErD9lbJ6Leeq9YiWeZ6K+B0gRivB3BYHESC/Ne0R9eJxoJE4JaZKWWZMmlh1JqF43dxz2v2YtBj5rvVHSVIK+Q9rIu3EsQb4cSlXVOStY0dOky7omba902g5nTCYwx38USjMfXnl1dWrcQZ5MqsUsOJzuxRrnrjY7Gv2nINqNz6upqN9GJONpZFnfVB40Jq50gJUZIMY15WbbsS+kFdOxT+pD1l9e5tY9H6bujWnzDfE7hIF81UBI81c7pp2Ym5k2clnDG1y/n31+cNP330Zfi1RRfgRyfHgujk6P1hNPj+DNDbd09PRRosNM4/YczL5QsX5kMuIJ847UkYcZEfQMHXi/1q5SQlnzpYbQGjnbcHrMb3otiy9dOLYQ9fqtRnwylW0/ThmKATZW+H0QQukye8r2t1NKK2ozr40hqLXQY+UF8+/pKaZ38cNTuxSVAwefAiiFdaswc3GxsSaw5j5I+0+8JF/qVbX5auLRjfDSDzKxaHNB8pRixtp3ZghFJ68YbEl6kc/b9VtIz6x2DOwZcdfqFvMyR88HeLQ5Wcq5UQZshNdk4csX09KGKQ4/dffyjTMxMV6sbKM7JrTG8jq8lLEzQsHQ9jkmnKmKSbS53l03Ugxm47KfKDI71US/PndH76dpjiDPSCwcu5I5wMaNuGuzTRQRNnd2ma3bPvmfnVcxmvxJGqjEuI/WNN+4hqGzyJWbHQwGthaXVUVZZGagl/J1fy2VXzFfWrM1B2yRg0Z4mg9zfQlBmBeogt17pXNvNNQa90df0ZSmJR+KWmsjYbFGG+TjKrhLWHA+mzcXDqrKWuXHY1BW+1Gvxu5jLcI++J4J/ypXpUlFi8ainXsSu2410U+d3buOff1VRL887kIoxUZjfgFFCyEukTJkSyY67MirNtPL9z8Qy3Ou4v1kmq1CKteNUo3InTvpCIIzHYudGwlmarNlzXSpTjk7LOw5/d6xfPnBq1KobkaSM8gHxgIC+nXMCXaUbTtir5ckcvF3Rjf0lCsvyoz9H5mmcJOesIE4kAnDqOh/LF3HNprTUEG07a+i+7iyR3pDXEGeidbmvqookb64P4ThQFjq240sbDjJ3TVQedTkNZw0dHeyqr8SccNWdia32grDmhmxrSphpZWzRpQmmtblTL67S0aL+EUUCPuDKtC0ZkVFIdwaZ/ALmaJSWCCViwcKhfWfr2OjatxfakXF9yG478jWcr3Kv2Gzj2l9DTvkQMILEQQ1IAtg8CrFDazKx5hzZX0vuYt91ZfalmPfLn0/Z9Ft3FUaful9M0Ed3xeDBHcHtDMLwgEh0mabrluPNdGQalDVVfWoDA98LRPnI6KjDLYdoMLvhfBFcPRRKKTuTE8SthqZytdJ5fkLtQcYyR+Q3GizCOxKPmyZVqMaV487v0GOIE87oIIf3HiZM1XdU93JiadpAbreffdExvdyHvh0wjm5/LUamJSZ0k6X54igW0XhPYaQBLD7Ga0646Jbef0ptt+8v1ZL9Znx+VQ16yPmnnWwk6X0R68IQBsBBjcLJxCFggC2LbAvLuN0ZNnHXBM19INu+I9l9d5YHyDOQtm+JKlD+4Mt2G01+GG+BjAX0RQaQO8QRCKAryBZ3hyxWu44vXGo52W/XRkXT7f3gWoHwuTGdgbOfr88TSkyV82jmvqsQT4GbAfYRw9FHhOUC8rQ/Jltto2bX46uNoYYXq28guLidrme8PoF1EIJBBOGkj0U2N8UAZw5d0HHXuGnV4J8A+4RchkYrUHIXotomRbKIqO3F3Rrruk+q4tm4vuvo5m4tvi8GGFzm6aot2Kfvj8VQ1GTUZpNL54I1PgAMA4giwsQk6F8C4LlYfSJQm9WnV2NY3id/Jr1tX0Xb7quu+8DvBQxaICkYW9vHoqMfnRnnw3pkp6Ehw9rY1mfAMwAWoY1wtuF4URBFtA0RlbHHW30GmkxCjI5k3el+mPXHeCcEUPp3oOG+eacX4zOeGcTkzqcVqT178jCEGMejIH8S0yKViCEws5wwQVxLFtnOfzBPE8yvFvpm2WGV2WL8TQeBCrYWKj2RiHfLCe3W0q01Ddp9eMZcQtNmyEEinx0clhuGupNuRhPPP7k11H8mwpzPPsw5nvHJEKtMzax17fKxwaW0605ExkodQaNNeGKB7nRbcWmiwUGkMyWGoLSiHL9d1DF9d6UFybPRfRr1O6OfL+vvIJVMrQrGxlZ9tgyrWtOwaimcQ4+kO35sSxaBnlo2HhYHMXSFaR7b5vXB9Q724g2W10Sh7zIVyQ2xqJq3z4ex0aLDWcl10hlBWeE8DODk0XRKOi+G8Xg07229c6aXpROOin2mXFD+Tjq1m+hi0Fxfj5ezhxunKhuRnkIbnjlOpp29xpHwj3rOeBvgBxABXAPuDhCdA+wXMEK0Q4SgdnENcG4L6giSKPVxWPES3rloc7HpDgVt7uqO6CMKpbyC467jr4GkRg+hKQ44T9dNXit6z131LoZh2RMcSN8XRsawreWTx061mtuOvbBg63wN4AS0FcCgNkMH+Au4RAEOBUhSTaueE8HCC1B0IoT4x3FO7kx2oI0ViMwKx+UNwMZSKts2zfikCmDl1WZD8TbdIet/WY7T56JL7i3RXnEhsVY7UXRfaY3xhj9JOzvgGJAHwA+AJiWEMPQLSAJ8L4N4plDupcIGFCDdEUCrhSldWgXTGQKMZRmKLrqqOu+XUQ9F34aRAAyhAK1Q5IRRh3UFyehvEdPn95wSCo22FXcec0v2xodUTGEet8hA4QbATR80JoPoTFAoF96DRoT9CjDBLmKPNQUuKR8jLwmveRj1GFL59M3f2Eg61mxlL03tfMXtHmaL2v4j0zvlR2zkHYVpPXNZ2F6xMkc+3yX54HcPgRhQrIe6CqExw000m08dTBHCcdsDnnZr7w+QxlfW9FIVEFs944NExVuq6xrzSHri4ovnXU+n4YT4VwsdbbyhzdM5FRbEdGmNdQ0b58LgHEKBSkOAO0IaGIQRaaOITHQ6UKQpBVDaVxk1epwxBSRlye4T199HR18R+hZsGhvMWWNx8vbcdGyhlBtvr0yu3HsgrUiUO9FP0wx89Mb4TgWQIDYPE0JpwD+SEYL1xMWdC+DHIhcnDoqNy4Jx6fFW43i+75BfhIDfW7FQZTcdQ7DBfJg64kk54si0bc2nae6moapSN1xhkbXDRPgegbQNGFmVHg/ghQOAN4IIDNrYbwhBUHgqCqoTuin3DAjRmYT5SLQ9BGjkHeJIlC06p12p3ca+nsRr9MXdLNeHtcoS3YR1fjsUzMKZWkem2NE+KgFEGQFDO2IEIMC6WIcjOOQmWj4EJiwWwMNfmHPtOy5QiqB5HvXrWeLhnepyC+80nF23jJbUbGP2J5TXYSO1DMs63zJ42VnFjSxPyDduOte7qJiWdfdRRjXgErA1IYALcAyYAMwQABqygIeEsCnglkFoIqacEOGEUmAwBDA3h6vDAeBEH1A5lCg9sogpYXKVEylgutSyhNSC5jvCIig0dAW7iENjsc0uu2Oirq4thm+rop7Y7oqucYczPjxprk+NpGrNQnr5qs11RXP58xr9Z3dnw1hwKFgyk5qXOuodOnSFjqveagm+pjjHGbjvWas6MyM8bFVGdfRmHF7QjVeHJMNISAtWNxsVyLvGV7g3ZDLePG27zOtbF3al3Y0b+XOJRi3qnStVr6NRZfly/SRnieWhIDe5TsYFBNjXycJikcm8YO0YLxfLxhj34aalj0fhIrOZGnGucX72jRXlIfByP9pMyDJPHj1bHQWDDHEJcs1DrVI7otBTPPv5pGma3x+SrKvWOHX0X2+iRvko3GEhDkrXTJVEy2DdNsg821OcYVkX11F2gsk3+zmq+JBoJASHVUbEtI++J4UDENafLg+GlxvTadCZOlFxyDIcwv3dxI7vhsbGbmRPuLUamDNtMXOGhteNWDTQOhw3DQOqIMGmdgbW7Se6L+in6vxj0X8GUYnfMwss9U46GySN9M9w3wr0gkAqOu5K4O87ug2bahuE6Z4vtS/Wuh+zr8+jiCW0EdwaN8UYIBDSN4WpC1Q8JtiajFpnjz9QUX8X9bNs2X9CpMlsxkV7iBpLMJGcf2+DQTaGwrcQjyUcMJCp6Tjj9gcp4z3bKC+5mS+7ffmphHY2J88cgqbJmsiraSHF8+G9p1ucFk5d2Glq6x0ZpjWwdOoF2HG6QWgu+fbM96NI0/Wc9y1RVWR9GiZ8GQXPMkIgQa1bsmabznQ6Hb2RTaitL7qO/UqhHPxKYxqOaYz4mB/odBnGw3IDzw2WtO3NNZTt09uw5/Rj85/RVl9xP5CMVE58pLHXO2nyzkT4nAWgmMgmek5UVXAei1N2GjcX2c5zcheOjomLQXvqpTqvwJByJk5EvloRqfoLiDLTadE+HJUTh2ZB2G0djY3KlrWeL7QcgzztRLMz5qkG45nPKRl4UAd5KLQ2ScdTYmjh01u7G5U69e4yn9HQnFRfj+oVmJmf1tc3K3H40Dn54wrnuHNLm3Dde1nPNLwag06o2o28bFs3HWSOn1YmFYnPGx2GqxW/JMUB9UHQuDtfjfGdaZc0/Vud21UT1Y233j+jLi4t/WY37jUKvz2hYONa410ke/GAXy0c0NhYKAkVDJBJchpxycwaN9FPx9xcXFd83Gz5LzTkbOrbEl+eOgfYnh+syOT4502Q7bFDY+ocdDBrWcflczxf1s2YX3xSVZE+dS409xK57cZxusz8KnnO08aXMnDhpaodqboqz1l+qdMUnxhfubSCfGpAjJilQjUmOfogke3TSWtIBA2smk1tg1HRSCuQWzRhf6ahLIz5OupGVUFeLmlHAdBzBYHXCYLcOjHtZUcY3FP2/hKkNfS7pmZg6+gjm+crSUfrEC44TCqtZcPCt0Na6kGuUGmevx/Us5Xt6DiMUcynSX8NO/wXgfhY7BuQBAkwumkqftFqdtYaR15iiR3v3WVfH4ZTNVGNbjcL619EifGwg2mkYcNhsN1dZ3TqZX15tF83XM6Y360SjMZE/VLa+VXfIP/jJZaQlujhs5taVmixizTt6NZbNrpv362o34G2Qk8WHyYVQj98cBck7rJSt3CcNltqFjt4euHGonWaff0yj5xuVsIpT3pBcyeFpIyUHmlSx2nuMmhfs1OuQa2L639UXFeEek9V9fL0aedbFSYV6YwpmxIMwWLGRxR2Wwk46fUhvYhmnM2Y36VVGPV/Tm6q9ukit9oXIa0Z2SAmaFo43HmjsFt60y1DdNTv0ZqpjIn1dK0FHYkxr+EMGk6PzJ2k2Ic2uZUvtfWmGX6MIs4r9Cx1K5MOI7vREERS1KRsOKLb1rY046jSaj6mWdzWOuLovyL8fovx6Pu60ZjXaSMzCTXi2MawmlW2Lgwm2nUnu1LT9sLxtGF3E3Rhf1S0KxufkUdp5o0SKhvkMRgMUqbxkbHGFyuHRuwNq5hu5GGNkfPatUvlH230bGu2mtI8+LQXhDOCy0S1E3JruvXbHJQ5tNpDd1HQ4wvov4H+4qzPg7UTSUxqzodXwVH2ljSEdLV0nDfYdS5Xs3xjalbF3Rh0d81LOq+sQEnDWGw18l8jTvhXAqJMGgWIalB0XyuFopza2ew1Gl/MzG+s7Hy+fgcacZVe2kOeIQFKLF0lTyKpYOW7Wy1adjum0G0bTuOtOLQ8z3xqr8iX16VmklYSVe4kz4yA+yosFjaHJCcdJXLbBk2dbGwdch2OQdxfnEi7+MctMTTM/BppmYzWXeIQYxbo46mkJLV9mEjzq6oTJ6Q23mb5fiPdmF+P6dEvn9iUUY3afRIzRpmvB6CJIQoiZx8h4dHCh1rW2OitfmxvczbnXcxzl+lm7Q2/n3+asgzyuEQ9Og0afuygdNAwM+EDDA4bCQucSOwswQag7TTTo2VDaBRS41Bvr9qSMVvjY1BzKqWW0hxBmINzwUAZgeY3FoQAfBebxuRybXPDZvFcG3cvz7Nw2NZ2LuHPsvyfIRW6N7ZZn8SNLErTTdjI2JQSgpBngYgLc+RQZBcbCQOrkA0velnWa57nNh0dlF+oK8Qcye10xUbGeOjMGsbrNY3wG8DsdD4IMZTKwMQlobG4uHOOrwek05Pr3b2rQZ3g9AOmNK+hxpmfFAhQkNk9jYzc+wawMU6NhOOnQrnkI3rAlnDTPLnejYvtb0U+ri6rouOffRbPR36UQcmEkDaI7v5hYfw6kFRM+EkGoqJrIYoE5KaXTUXhYstc3srm+YbHRr7QW+4l/M95OSwOHQZVl9eFdrYVSdmvzfGYCE2bkXli4MrmA0lh2Ny75vMKdbntiaf0JxaC+5nuuLQ96yTXTta/fNrq7FU3XuJOeMoCmDsLirpHSCJg31ajpOL5mouKYrWd59zFxyGyPfiSJWsq0/Goc+BbOCRjLYchzxBgRRcpKBsJYSZUQycXiaG2dKFibV02InYyj3FvPu74vvxMSOGahJJr58WGpFXO06aa5uIMQZRjXkwICeLAGc00WiUdG9rnY5ger3HE55dmo6+vo4oYZp/KR18Ydd/aaLnTi0vrfFtGEqjGzTopmuQdI0uMd9oJaKYWx4gnQaYuwDLEKdpkpIjXjs/0oLtd/Rcch7o6+L78MpQNjir2zFO8WA/nKmmrthxpD1IJMM+gJoFoUh8Mj0H0UFwbuNdHNam3oFHuint6Lp6nUg59x3jsnyzlatXrlVKzjjcXxfqDokwzwQEEJIwTCmi8OrNL2aWbdHCcgtqCuMrEBRGRZfaC2c8pX0SEarUGeL6Jk66TKz24zj9QUYu8GcG4XQ9HTbSWyCbF2jmU52HeUmtpnY6+Q2huL82LcJVEpZFeQEzVVkc91EfSTPjACJMC6Wnyw1rBYWsHoXX46bb0Ha5nmai+izHvG5D2KmlXRvoiwaqpqGxTUFTLooR8+AXABjwK0Bpw0bQGZBMQScDDuFul2kLhFgSQOpDGQ1XbF67RD4PrI17yHrIsdaHo7xMBPy4S6bRMfYuWoKhfouTG+jbJFeskbw45U5GTWoNfQ0U/fAagAlIDJBEhsMC44ADcLoIWLYgyyFCCuDlCEhiB0J7Xfu7yg8LhkIxRfIb5QohO0F2zfkwYghgzCRiSpba8uQNXTtxJuL8qEsSnOpVzbOw1/NQV4YQBMQGFB9DsWhyB9AXUBxQIwuQmbITGiqGLaj9p9KUMYqlMdFxUxz1+fb79oDTCCVM4aXJifm4g245PiPj+82Tgw0jrebdRtIL3o2jHKjq8VACbAjIMYE5G4ugzQH3BeAbZtp2KNieG8Cgg6xUXqS/iKPV1C6NxDzPeoGMHoMu0tRQ/S+S0acJ/PGYKqxsCWm6jHcJFT3gjgBMwA9CeD0E8LcFqA3oLuBkyCJxbDA5E0YR6KopNbvM7HEMZGBHM8/b6FB6UM4++vzgK8LxxraHBRZo61+xy5bzBHm4u7r5KIqHVF3BpzOXVw1mi/Y6N8NwBLARRZhMdgSoDhhCgTAPA2TtMdWCQgLCFUIoFmbbUDEAuQRYiiNGYUy7oplcKYVQ83aC1L9IFfFyDTacO6Y5Brlz8VZhUKWTxe2Yd3aX78BqasitS1NuDpfT2kecXrwCEAEYAogA8wvwWoFeBzAbQDhAa4IMBpx2KaYQ0igbUIkOxmHjC49YotKCIUD4nHqhaTkW+jrhgtIx+LvutS7jvBQAUk+CgKKDkhE5Qomp29cKV0dGRUXFRvdE1cUgttV4lhlaDFOxpK57m3ts2zj9jEDY2HF7fA7xVHRk4OWrEAlvXmtOmU4cWui9fM0/b6yR34NZjIqfawLKtasiajdI9P3w5CmE4SzWaUh9D+dbjLiEWWUJu2WdjbtnYv4SbExsTG56pYWbj967kj7njkdhsPmrUJVAmQ1m03Qc2B0l2n0nyzXHr64YJHMz8DWomFZmK9pAWEhXcl3L6SKEfXgwywOA8OmjVi7fOjYSdOJVHLShq1Ey/UPd8VFMz8ohWkCoVxsNBgt8SgszpUlONEpY3bY2BsWMJVZuaQbEqRMczaG478moyNQT8G4mNnXRuhHM8GKWCYQzaVB+4hFdkyVOuDRqlCfZfUZUNL+L1396tVmvVZn6SdevJYqN1BLOAwleWiBTOCzAaygSzjTbiaO1QTnWoe4wLcQXZflx3Lob+opF9UgzyU1CsweOufkay50ZpHov0kVXhMA1SAVpUQgThtWbWZJilrY3THY1+Efn8YX7TSsTGufM+QBebWwSjfIc5BvIJA50mGesaJihplq12VMZDaUKDlPu7QV3RaCkGF/ftNifND9wsa+tfSDe9g0bGyKwmDjtOFm1jiEQsqGtho02X1+4jVTE+bzVtpwsU+kFV6QgHHDbSYMp06kN2bZyJmTVPqJfSDu35BM92YlX0roa7C0S/c8NIdByoEwSlovMHxsWG20QeNmoTizzHZdG7fz+qn42zG9/B+jFM76q7nHoaZa2Kwj5FV6R5ZLXbB6a1sNOw1z+fcdsd10h5mSPv66dyYn3pVLNemH01QBSQmncea01LWmnQcQNrk+qK9Z2zFVMvrxriMG14pnRH54npDssKiA48rHONG7NGnUciobHPb2mGRT585sT+8VNyoRZn3LyJUnwy4LaQ4KxtrjxPJ1arjtp+xdahzLp1mHerkaq+fSOTGmtmny5lxfXgeYhQYYPUTjxQWkCKOut0KaerYstvmeUjUF9eP6zHkN+rUo6/PLEXGlpOmcZkF/3xsLhaEoLehncVnYHG7Gm18fVdVag60PW+Y6xovv3HzCP6qlxmXRL9+BBpFUNSFxzUjkJbDebubUUX9T7fZfjPKGF/j0VX141B3alUUl7i0XAlTp4P46IKzYkbbDCUGoYenqHrQdZevbN/jUVTHPo6kVjWiU7SDHygoI7PiSCfCWL4CdtOtYcJYtQ2dPONRM6dyKtm8pnox/Ib/WxLOfKLiV2QrUOb4fCEchYyvQtpLUzlEFI9FujTByHS+fB21LKPmhZfMTNeLYhyFNWboWzRBo3GRNua03jOs7HTT+0j9+jV+e00ZVnclrOAwNeGUQbhbPGjYkKMHVzr9izcdWuin6zqiCvVbKCp+BrpmodB2pqgjm+WHBPYeZLBu6Srcidb0VsUYu646fWa/fEjitr9rHz5xYeEsHWjfSU2dbsVfNIUVVYY7+yjisTPpHjkVCpxsYY15KFmfOEyhMsZHp6ra2Ldw6qF4ukPO3n9HIeZ73zKL5ivmDeLaLEbzY0vzywP6jh/kcBBbdRp7Y1TahuoZiqZ6fjUEw35l8zssEffNFw5EwPY2LAzD3jZ406DqTqTLXU1yHfGrn54/jdrKw83aMNb9A/uoMsOWcdNQ1sY7NUi4wxza+NRin56JlWNfkNI+eQACoB+OGdKxMGBNRsOkzBvk4XPOL+bsW+7+DuoKz6u4VhI62NMcivMiHIg/NuwfiHIRLs5C0JGzb6OF9RsdGEi/k6tTO76okBIRr0RxeGOeVi64rG/LaLpEIB45T0nHD1pt1xf2v6Nsad9ysOZrfoqaZ16qV1RfVRsT7iMNq46jrtNOMnTqULO3u6HRkTlBGrv27FeVQsP5ejMaR5b43AtxuivWi0Nl2KRZlOyDF1pfuzdiPv63Gdyv5q0VMpHaaX5FRnlYP0E4dKIZScGQoGs2sgO8tJ08Ya/kGGN+i7R+9GpifiRslk4d7TziRQMJnpC6dhp1wfSEWDAZO091ml9N3HIMjkPXFoLvrML9FuIdjfWXSQGW1ZfnsBZqInFklDMGlo7t0cJ7vdzUDafdvqo0ab+EX7Fe45C1RmuI+PnwuQuxdnXFCmy1VmnEyZ11c/X5kFq6CS/ruLQSzf7OU9JnPElpnMoqcR9cNDfKhDUmBAscaNLFpCJadG7OvJ1KQ1FMy5+oJI/ejtRMYrj9oj1PizKqz6Za3CPu+IMiQJSxwiMEETFLEuNX2Oqqu18QdFs3HcgtS7Z71q1z9Vx9T6osxs4NjLczHPoBNW+MoiC0jL0MAwhXKpDppw9o7E2M2oO9rPEJeUDu5B3ILZu/Oq4i/cZnxrZm2waNS86g5w0V4PeDq8LkI6ZO8NjTjtXm10OXXpneiqQJ2h5m/LFXIq4rQRvPacqto0i+owkVQ05viOLHBYgM6JwpDk0k5I8dhxCK3VGxqdxq7Dn4Y8R9nxdkfj8zqM76bWtSWO6Y0NFeI4JxcTQYaotiXqiZwhm8vX3WvbFMyYbcaSLnz5pz3bE+mQKO7BlyCfBXga1hXgFGCBK8jS50qXXS2E1JNyacow/o5nrf0V4PMn12u2ms74ZzsNNJ1uvnysKhxWWCANixZmzxOe3hw1/G9hrExd9mXHY675OjG+ML9UnhpyKpvnSElUpYtsbOvrw/hOkEGYF00Po/BiubZ8m0Tz7nNh19b7hPqZ5lNdCvcc/f4TkoyHQaedn8WauNobuMtfteD6A/Ad4wijYth7bCncelq7hPNUndNt93HJ5HXL9rejo6Ljn8+/DKOltbGYzvjUgQJK2Na/JlDnhzBAhN0mLbD6muH8ca6LNdBrS2LXtxIukHM3Zh0X5MJ87mNimdQ554gOjayHRJIry4CeEELIcG1mm4XJxb2HKEM2aw7dId7YpAxbN9fM30T6ZS40rCKMaNM+dGBrd2VX06vLQKGLgmKtJSdIrGEc0ds1rFKQUH2uc1l1U/ox+zEvvkFP63944E6lsid9YXJK83FZitQz4MkErcWtJXEonrLc1+neg62+a6MfztahxBj782OjNRL68PS6I1err2+WgT4Q5lGyZcPjhhE4mqtNFBapDA6yNQ6nk30dFIF2eL+9QS1WanPSXGxrIWy2dQdTO+G4EcJRu46wNw2lwoHVEpcWHCmuLB3UudE3HRL+sx7vG1ONRW7UZFeWOG5W2UoO3sOQ6y7wYwHwJbT3NodjoXTizOnUyZyjGuL+ikHIe6Lf3iSLJ3YpBXlY4MmqiZ3SPnwBDuMvSOlCw4HHRemhyL0n9XfaBe11Ohe7fLNxfmTyyW1m56KbTj5pnUO1DSTOeKoNEP43G0pJi+WW5aoqFDpYoME1SGbsiE8dZH6++2FpiYzPXE9u69Y3Gl+1W2Sb3wkwqguCsrNi6Lg5DSL53rTPbxaT9DEVFM33J8umgxm396S5yKnPWscUjBmo5sSR5JGeDNA/hasWAzGXCiJZqm1Gw1N3G7QzExfFHPvzJAOxs1rOfpMaQIujDDfDgBIRwRDhNvAxB206lUVEtF1NNpfMY+7uN9vLa+Yz2ktG2USTfh1ByCUTDg0mukUjjZqntOi+pzYqNfUyxb7f1P5m335oqyHP31hqru5rTUYY3g0b4bgcZ4yLqMiaFuKWKHOo0TWlE70XjmTeyzMbaC8jn96TtZyNfXtOEtGqk4OHZsy/Hz4dQIgcFA4oVnhAomcJT0OO2OBLvp11xTO1z7MOnvbm4i+dZnxYK6dGtSuKMd8TyYLo6Fd0NYKB0ODZ3ZJiFpPrYde6+quO7raX9cXf0stCsbFSR5+aTNJMpd0YXu8zYlCQ40cIYP1Sk2slhMOTUHT0NL7hsdFoNZ6/w4krj1vbhVA1eNhy/S/sfQj88yWD48dJhuBBuC8FtY02Glho7F7bDmcrqy7jrQzFxf0q/NfL58MslYk1qxBhO4xmYlBXgxA1CDE4bGQ+LhLnBREs7sSaYPW5c8/UGPTjuvOQXHRfqouZV9oVwlHVosz0c5DSCSRo0V4mtceOWuahcyuZ18lhb2tiTFSn9sl9931T9fnj86jKUVFPkvaNO+KAHTo2SaWc6D1SlDuXLci20hrbJ9Q890W+zC/VGs5sZvrdCyupVT9L7GjXeNg9maB3GVl+SNNJobFntNVp2XU/Obes9z7QXb7jvhGaxBPopOxF8oHM76Qg5IIZmtDY6GDm1ulh4spspm25T6m+1nujC/osw74WjUXz5o3CLpg5MUhmKZ3QYXfCTbhWFhR3B/cMOOy1IsOlcTcujn9sdr6QTr+L6ML9FXR/GxteVVTWwkX15wM69KpaseJSBkOjHRtRbnIWl91doZ9WFUO+lxnHzFQ0Dn54oifCZbZ7B+kLRocU3bs2ZdT2EDafpIsj94/2Kia93TqT9fOagwvnxBiCdJqyjDqyU3rV2DUOh0N6LfZujC64kb7tQUjviUNUo3TmINfNemD1dkHUdWiqdsmn4hdGxfwP4Rwwz9ajkUg3yo8cPBcCk1Eycc0lF8nrdWfTdq9jOfpfg0Z+Ti2xM+ZH8mU+L9vfSD4oTDgqdONldY8abB0zka+onZ1vNjWajkGT+ooz4HRBxYfzGY+onweJEpY7C8uk8Spv6TUS2sqNbUc645muQd8Y/H59t2KipfMb5wE8D2J5AgPgMflYE0W+g8aa5Z7TbEs8X1XRxJz3SrGxKP22XVDXMnWvkxryUE9ojE1FRphyx5sTBy6dUOvYkvn8qK2Efc2hvsI7T5+ArywgDbRu3ODOV66Kosg73Vr2xMUvWoK4vv0W1Es79HKpWNZ2jGvKALcMIqFTRLB6Jjchk8a8zUFbzxqi8oP2zhgmwSL/BrT9mM9ZpLz3GXQ1wMDlfotj0HrEnQO0W1hOPS86eU1KDb9QzybN6YcnF/BlGMhXf0E0Omn0dbDqQ6I/PRIiQlO4SBappWs1LWxqdRlHS/O9YzGPmvrVR/Eq1GTXrlZviY7yI6O7mzWNNGj1w50YX3HRxj12Y37m5ExOeSnthaEo2K8GMFmLYnnTskzBCDTzntc00tExrS/W8/v0a7TNes00dqYOVTvaXDUYBLPCWwCcjvtPNbUadM6TrtZyetrsuOfxffWzPrVKMxO560be0saN9JI3yADPMpI7AlnjppqUxjza+nbJN9Xj81MZOz9B8dExRxpInx+ZIQ3Fh1CWDyXcebsVtxrWvowmNvx+afkKz9HklkZg4afXk4XhBJxyaTOgeEaesbRUFtMdsHl0GnuvVOl/F998mYRmMRb50laLDsWg8+kLYpmSRv8ClqmU70+UMJnM3apZNsHn9FPp9xcdM8g71TO4/Yn4HDVdimnawI7nkIIETlTZMtNsP6daQaPG12zDdQ3F+jW/RuEcjIyX0zX6FyJdKqmUhKLMSpBSRMQnPkw2N+DMY+Yr9ei/IdRH2vWC1GpW9EbqB9bWTGJRrea3NQ6/fg1MY9Gv07KORKut8glxKL5xdUK40QpdZrTVmrc01R3o17YXjo59Whx9/JpKNfvolektUi3aii/fRYHI5iXFaik0i/ccW9h6o0wruuyRfjVKkfFlc6dmKp2mN+dEOGUylpkmYNGTbn600JpprodRh1T6KKGtfPup2vzZyNL+GmvIAPkmNonEUSXsdORtcWu1zTDYmNfQ0d+VVeqNTus44j14FpCAkI0m46kQFxBJNdDdUHMcOba1DmoOi/jYkvz7NVGzWvsvdr3fQXgwFy2NG8cO27MNaOSjj01qHN5fujiTf6itj8yX0X1+zZqny/tQ73iALiUGTbioicaUTRjYMjZp15YWYhqLp/cY39JJIJZn0g9aVOihIe5yHUFV4ghDCyMICca1I7ROT4V5FlFVFrr2guV0OIe5BfnUnK6/Wa9tGUtjGcch7xECYLUBpo6HoytyTj1HaOlmQ4cp9jNRd9z7fRffqmjg1RMM+l2qncqtZkj7njAbPEUhGicbydO8NmqO49S8E45c2OfVRTNVMTPPviPcd+0dWyJ0R8+5ZppLXbUTGxhfu+GIQYCVCU06OFU7WIUwOTbtYl3bEoVLpmou42O5Bcag7ywSDiLY2p8c7nFeourny/cfXi8oZFkrB5MDVE6ZPHSeTdHTp2DrTedr+pmme58+LQ4Wck7Ea9Y6tlJNZlsZ4KKOj51tiVcruJjbW8ZS515LXdSCou3yYXz+Q964aMWS3drzYsGsVhyB3iGCpPlggRkGxCJytounlyGWLjY8dhp2dX7l2bjEHRt94uj125rYM+ZF2ts3jWaiWc/gANicHwHkw08GhcSlz5O61l02xkXsVfJ118z1rxXW+0Ox3uBltc3Y2ol3nA+Cw1s7GMz4fAJswQzwvBKuU3qTTcWDlY7UXjruYvrZ1nrffGOfoSqyUxSqUb8CAGtVB2ljDPHgIeaKipENJaUJlhCE/INnE9bUNLL2ouD0dkx18gvusx5nvaG50qxUX/C7CL1kln04kT5sBUSEUh8YLR4GkXnOWNQcIJRlRRPDaZXUXxmryKfyjEdFvqL60HQNw3VO1stzyAIClm004dsw3xMA+xBBNW40KJMekUGDtnReFI9reN6XtvbnqTXtD1s8zfPvzISaqqKWRX8QRuWPo5r9lA7xRA+xOGWkrPG5hbU7jR0fE1RMst10z1UpKfczkTDF99htimdmK84LZ0mfSVRrS+fCvBxHgktpVt4senW621GpnYcp2Q3X90X0ZcVUW++jkPfY6a16O14khXKh7l+ue0v3yUJ4M8ECkhMcJenorYLB2IEcwnvcXtP2zfGF/YlvmEYb5U+a1V7jDm5GkivHAeAl4JlmjCKQWQ9bzYWzTUNIZS5yHoXUi1yQpxh30TRiMKwkR68rcQcW1Yydt0SYt4aZJG+4CYgzxgLRsWAdrsId3dQvTThOT857o2LXjXsRSC0F9fmiacx9P36AZxcy3UufWkfRH16QE6PprKusbdErndOtrjihDs1SG8TYjujUFl/Pv4vWoKjYn8F1rphGcMdZokz4ZQR8H2QFnCwORNDaQWwtDpqRyWjnYlBtw1OWLvkFxPe2szYVWbFfAuGkX1mdJjrXDTXj4CRBdBKLNFg4HNjZ2o1axyfU2jDYvoT7zZLUS9saY77nDfkY2FyPt7PgQcJ0Y2mk9NDoRBs5Zl2pXSbiE2n4ztRa5fKDPsbbr5VJNe6bplXbyTDIoaK8Nw7C3HGjc4HqBDG6pnkjop9kdpfj77iR3mjcNqFZ9UzcI69qemE9Xht0t0lbGsCCJTubGrGtFPnaR65RnS/vMkqNbCrOZ+pGa16TbI6/g1h0Qz5CgSjhYIJNY0li7YYKaKCborKe3HUmm/jHvoSZhGFtjJrPPHUjKUZDb0wl0O8dCaRETrzxXlNxaN3eXNta0j90d8YjWPqvSwyjT5ok55keDs8aSNFovExnT0vdppvLukwrouLsxnvhWpqJyfaHp049prYyi/BonxQKRUEtprTRSdLl62KlyzX25+M0/tX91IrRMV4sCww7I3TtW0I7XhoEGIAbkrTZQEkOx624qNg7dmuqML28g19ILU76W3EoqM/BwbH+xpzndhjgHO30xbLA+ORGogBBi7rcitcbuONk1SX1GxZItT8qKx++k1K0YVNG2mGM5gMJvmgTYJYJK26mnZK6mViEw88ecYXPM2Y3ccX976RQT6Rlfses59IalmfUB/FfHSo2Ukx0sO8dg45chbkTDmahzbjHyR+Mb/EUltfvwEhCVPO7FF834MkcB8IWyVH2CvqOHLg6om595Ua+Y7kG3b8yJu4u/1+F+/ixLSUTSUUX5vkxw9pUkasrMjkdJ1tP26amdxD0O5nti2bffM6gv9p+xn1tRMZCUa7fDcPyCH4XW6oOWohpJnmjpaejWpw6WdhRO4uuX5DKC0Hdfsqso57lkjRl51ntQU0aN3xuFiVLDeyAHx0Jm0omMg1HdGupmspCuzKC33fag7r+dVin56pLWblGqjc8JoLQdkEg1wlB9OlVDrHFh1OrXu0nOe2u3epDyHuQ58rTj1fKiUqSqEnNiod7BEOEAgHiA45p1ndbO3Dtc5BTOM4/tjuMbv1n69VHzIkzVVU+JtiwaOm7D2Vnoa1zXOmqQ293Awl/WTWRqufrkdZRx+ecC0NYH8cELSC6Wt632ZSinQ28vYqdMK9V0ovxH0jUImtM+JQJsGYqJSo05vGTxqOcd08xJ7oqHRreXtBQMBfw6dL59atpWdjGcL68roK2kTR01xK1ZLZo7VRe3zWci+kwrX337MUzXjU6lORKtfEiYNzjmnkkzpvlqc21zUHVNchtzS/kPfW5CLO/pWrkziWv0kZ43F1Sto6Gk3Y2Vl7dtRtTFOQ36tDWMidr57FXycdGmGecD+T6AnCyountU5tNdra3nc/cQXCdx0azv4jFS+fjVVselr68WBEDdYCBcmmbaMBLC0Udrri+OyhdF8zzNM8++8yJA11+636NRWzquxXrlo1K3bAZzqRNFUyOV92taYWuzzf01GKs4+fa6KZWI++JYPgXhMppoXDe8ZZqo5sdGyX0wmNHfTYqMRrPlI0dflO8mIo7ICND/jLic7hflumaMNt/V7m5ExiufFak9Gsh3kwfW8SzY44nIRqKioNc6D0bRfVdL7+KSlBvq7sqxuxsZ/Dkb0lR0rHfQ5tRsanz7O6hnbZuLMb/aS2Mn0g9HIx8nYww3zijW49MtLR1rn7tM3DdMb2/wSIRZmvRX3WdbLvXwLSoxpoE20WklYqn9mOJPV34k6Fma9EqNoNbDfPMCGG8Ud2hNPJGax6TW22NI9xcbv7WTPzoSDoyn75kYRC4ctcsDU2E4uOijS7brWxRfJ+MI/P75bTNTvnJCQGs5VOfoMHXkIFGPE50qROhJrbzcitjhb7ooxbTHo1qCfgMzTqMxXPoGDnwsAU8uPUcMpiibbBo07oa823abEl/c/TC/xWJfMV+CXbcmN7SRnsAXQHs7Xmk+pbUDWti20R6v4qMfPjU2GalWd8LEXwui5ZYqH5A4Toa2O7TLu7iDphtvwxnENfBp85ka/fs6JQk1FY/vIIMM+QVYk8uL68wtE64512Se7vobSizr8+WGpPyovxQCvPieJh0Sxz1NNHTsbrZ5zBCjUM2zd3JhcWYd7JLMIoJ88VN4qjXUNFV/C8tQR6sC9xo2kqytBw9dctJI4k987WZGI+tMa+m+uHwURqNYRCQ1hhy0YtFqG3HZOxrMz3cgr4VplX805ir1cI+eIIinxPuMckmEsNtl5qHJXB/i/Ljhou/Fh2szXjYSETuwrGxxJb4fzwfRAEFYrG/ceFh0bDiExGR2xiGo3H38j8f0j6QsGrbE7FGFV5sWzajtxprC0hVMVG62HXDkLnO0R/fDp1GEVWd885Y5jLoNN8LKi0hdYsi8Wb0mqfQ5Nbbbtu30bUXlvp/Rb+8fl6s/YsGkn03wtHWbG5WDFJ0oc7Vn9iRxvUlsVDY5yF3erqNIxUZlZ7Rq45EnFnPryYGpDhvRBPE7Tp7t2k66odhfvO840vyM/iBiO6lTnyg3wuA8tH4MRp2jbpHMnocQtNp3NOO5r3Ra6GX1FkfO86EiqP35XjVhGNhJBqCgjU+MgdSUK0WBeF5NLtNYH9g0sdatMXp29fd64v5Pb1O7jufuedHEI5sahzzRyEtppfVAwuefCqNlogyCRJHBZBBD6u1jocd3TUbxjbMvtm473FCTqhZX9F8gNG1XU1FGn1OeIQADgnFRAkXiUUBehiz2wkeMsdFRUMbMHq24t9xz7jovotm/OBqNQrCtNzyUuKxYSg0dO3FCPnwuwQ1YoD2ZIYok7rLCWHGTp1zPV0Ni3Y/o5nrQWzbPe4dmcRjRrUNyS+vJSyn6k7X1hHnwkQbw6IpOQF6E5NMXTrb0X7bVwdstT2LY67i37TCnQvd4+30/rffmiglFhF9NATXnrnnWLEv59P2GxOoG6NM+FiEwfE46dJcFGDY51eYthfXcvvW+troUi0+ovvo6LZsvuJBjtaq+TTM+JCJo82Md0bqGWZ8fgeYZw/CRXUmcE8gNec48bSebOvxnouLfZfyC/kmbiNPt+e4zV4+th1EjBH54vh3F8WjpstHdCYwwaM3FNLE6bzG2zR5Q++77i++izDu9FONerTTGYnzK4ZUo2jsdRfo05XhlAAiIIQRqiCIMNWlDOnTJ2GNb26zuxadd3Xxfl9ZhfwOnOit28MZ86QrNTFWdhxjQL/vjkD+Kkys5RAONXG5pujZpBPE98Qq5Dfc+46QX++8bE6TObGzhhPrEFJ1TlNigjk+G0G4G2Npx6Cw50VFWnRqLKKxC5xPaDi/rfZffpCVVRKsTG555foViqi4qSPpH36CrCSF066AzKG3FldORxs9Zo9GM7FPXyOjPhOR+yqZic+haOUjE6zRhXiUDdLBPVSo3AwjfWul9MNpi9QzUx28+fSTpHH5XwVW5larMafXjsN4tWcNJNYKLcZfrq03w77EORjNv3PanTNZRIqJ/IMqsy3ooxl3qAQ0tBNzUFh4NRoQB2TT2uTGAcu7MQzE9FvyK80JcIoxufpBNDZ7aWhpjfeDLAh7hvTZcEmLROVNOQlBMwd10HW6/Y593FxRfd9HF9+JBtGWZokZ4srys/IdbpQ5IRrfGwdhbgMrDTIlYNiur2CdbixsDnuin3FxV90UX33xco7E76R5sa1A6UDkO14aAPIFEo4kdOjs7jktms2G5kUX8+kF+i1ZsyrNPn40nimdl+ePQIcBbSE4zuiZTYdr3HXd0mmvlBsXcc/Boz4FhXJmvg4JSU5FeG8O4WYlEGyCHxMJI4aSp1OJiE/oOti2evIt99fRLPEm/Gr8x8v3z3GxYbpo1HVuIOtBPjZZcWirSeQ43h2ueauDql41zM1t2opHbJhffp1zciYrzIlmkqh2MGOP0aM3ykpEMVLONHgOq2tG1Rt1DshxraQTFFvXZIuOjvSOO1nInwdxKJaT9S7cwGCb5sGgIdcE0qjjjZKb2o3eavb6L6i7i2ZMO/VsyXo7X0VKNqNqN3DCs9oNcdqDjoPBeFtMHW5l6bJlGtvS9yddy/EfvRFhKWd9EgLiw6oaObhpfm6SdEfPqAeEDU7qwsMHWNpZnnNi7Ol+VXP76Kt2oqaifjUX0jr2l9eB0geAesGpo85NaLrZjD3VFpkmiTd+tCrKqu+47Q1yKrfTLHUdMjlQyVi+WLPk0mODL20Y2zmGPPv41FmYn0mrK1CxzKbXhqBrlxD0yuMRYtVPp1FJO6HQ1qHGGGbuS+0yOwguNdOIxO+4WjRpGEhvRjzhoqhp0j14wi8GYNyLQzigW2QGGpUasmHTddZMYO5m6i/VOoKnzZlUqecO1FUX744PkUH2eVG46G0WGcbZNFYvObBpQmsw1mzG038X2g6MMwtjO/ujccpRhzY07qCgE055QasNChknDPB2hvWxq65W29cueQnl6JKaaGzHuiDOoN9YrVO7Bx2vxBJfIRzN9wWY4rCq3FmVBrWw6m3MNNVGxj9dTO7z97vitnPRW1855MRCYsLD3SQN1IynzjUxTpqNfqCiPXxKFXx+tqVVJfnkALEbhlShxwgquK9OLvWrX7T2pvv1qVl+Ul5pYf6+fKQfxWwbkqWsdt7Yo648aJuhfn2/o7o6L6OlBcWh36rdZmvFlKklYqHcR98UAeo45qxMeO03oa+m1UNrWobquQ38GVpZ3PWfL1kvF5crxrnGnN1qDG7j62jCxpv8NagRzxIdWs7vj8QgJyNzulYZyy1IJciodCcxpjsdHfIkazPhHtuJiXVGmOeGkFAJw+lXWFwQYKCBjXY1iL7lO5A2Kdb+TjuQ8+y/r+byJmM86ZOtmNG9Q6kMoM80MBYSugfiarB6a2KlsOjZOIMjbQT1+kZgfy+vg6lExJyonx0MJKQCBBst402nHcZOtu3JxrOVfILkvvvwlzXo/pVFDWNbXwPRbRo6eEwXyYqtmTR24zochmOimb+LipiYr5F5KchLUtJM+LZsXjY/VxgnSLKnGTqnRuOL5fcXFecJd1mfthuspHIaYb+aJWTLqD4H0dnGsy0sT1g3Jjr74kd4sDbKzJmfph8xOxbpMM8hA+CKDKhsJjHTFOyJq7LGKdFF+2vfXdGPfCa0jV9e0qJuReP27PiUAVUi6GU0dLCUsXac2Ke1QnYQVGIJXvt+EipLYnZ/Wp47Ka6iQ6vcBeCBjnIlQ8cVJZGQ10k7rdGUX1fd+pbuQrFfAZiWaiYO0R3eDyCFULNKiRRSW3BmY1kyvGxqHWU79WlmdVS8DoDNMvxHqJFeuEKsf7DjhsiNxJ5mKp1tuTDUO/m6hS8I9NJVBt+LgF5UWZOkxDmKfka2ra51ZSHme+HD/J1BUZ8BIRWPp1+GgZRKCyPHDQmE5bp20o6KYPT0c2NQU/OJN+Zqcl854e26aShZV0mM+5fbH9FR0mYRpnIlc/UbJjQj7+Un0+fVBM1kZiY0kV4VxDggD9qw/CQau4bZuto6WRL2oNqou7vxqS6hr5FjFUC0VG+Qg/jfnbSxAgTEYqtqm3TjrXUzks97jSsoN9o/1F8su8W9rWnHWLpBFvWdpqVao3jF0dcNMe79bqu/Wwrr1phskfP4P4uEpB2oBlqQdxA4+uvzmdZ16e3GyY98GdioRivgSBJ0axkMEeqiiTvlQ5B6i8DujaFhY21bWbHTYs23NQTG93cSO8akqsT6ujdrNbGmG54kA0w+rD9uuG7eObGQc4sPCP7s9Gn1CMV50XEkqei4j15CAT2jSKsFhXOxSAbGYqE6L8JOM98msVVZr4Ft2qxNV4tGiYoGq0moqVtfMbaDJQ5Ij7+G1KL9r0a07MYr4WIoAm4vG4OpCVw4JzxzWvtJ657mZfuILMOXJHfJqFax6Xt1M0tj9jTvqA1iYSnJEEPlxvGqkrNG6Whxppf3dFPww7jG/WCQbCsKrSzPiyLx1aoaJLgYOvFwJTioSCCFeGcsJXNG66jSxuUefkMPtsJzGxZfT5v3DiordS/CDiMSl06g2KMa8ApoZzygHdQ4o7BlvT2nYrMjoKIdls6h5eNddoejY5BPuJkUaipfX2HvB/0bOvwaM8QQUBa0LIltcS2jY6QL0/V6d12GnLzMKRyGtmOp9GFe4cwtr3Vm+JBaJOhm1WtfNZFDTsT4XwcnaNjbTNRSxrsNbSRp0ZFW+s8qEuKGsI03xwHvI3cjYnw6g2ScYgnmBwLbrJhbE8+WQpG7GwwmvUL6TxMU/O68dFoei/SEvVksRlBO+LhAcNhaa6te1zZjS9uygcYV4xARzrBki4XDzbIJtSYOi9Zw4nm4pDovpio6F4YUjYyL5/Rcd6o6Vp+JN8altOOmTTnRTnM2+tZ0aaxDnh7Cf42LRlgMolU5t66jxpZz55uoOtDT50x71Sd1bCyTfRdWpZSz8xBWfIUQbRcOHkjxNcNXzYNU5sOTNdDo7Ycb6WefkXZffmU6jYrafOfp46JMVDYx8kfPGQERPCfNMBvaZICdOhrTTm1RZUazcJxVv2OmWb5m/0nykY1vhmD+ZOvbz26SKMc8MwUCRk7A3IQ5SN9OY+jRvTfaXui9uLx+IOtni/vEgSoSZ1nDCf7aWfrdfRIn1AZx4TVY2zx0quUCnE2L66i+qZv6CRidfW550SdczPmxSFGCpp0sFM0a7NedPJr6UccpDMX18nxj1+ZCQRjI3ZJGRP6JB6qxGujKL9qHfQNgN4tpThQeWKFomNmyEOYa1rjBdOOsx6Lv6NmoyJx0V+OIEvpzYcYUNNb8Ahofg/EsUmeKI2XRrXDbCcXuOmDeiYXuTDn98J5lRjTlEitjPRLEiWJhzeI8xVeOgI+F+Jw1rVCw60yiy5KF2E2ke43qJF/Jl1Y/fVIQ6Ovk7MZpH30wImEGtVtFYMc0WRLO0daUdGkfrvvhHS/c+iodq0+jkNMd6vCRDiF4DEVo0QQahMccgroHR69MZ1NfvSg5Ms1EmG/Bkcul6TBI6cGifJxTF2pSKmAaJ4bVGxTyZchmo12IZuE++FpzWafn0NjcowjTEZhfrb82SiWnsGjooiGN7T9yoIR+DUSX7upvn6g4q/J+U6xF9HUyPbfE4LETTbjaxkTwssda14yfXhuw3Y1B1l8/Qkag1+mO/o3H8o63OuJMG+JgiyYqVWOmwkyGS6+Umt4tdDdMdv1YqJZr8J8p6Uc3TGvTGIsYGubQEEXp0bE5scwepxHq/pLVVYz6DMlT63iTXiUQz9LU4yEoTGorX0d1Pt5pjvcmgx/eDuRitifgltmYO6R9CNZ9h9FkPd1BwYCVPYSjXG22nPNL61leK+ppGXzO/DTNbCMmo0j6I+fviZeJSKiEW9SGXOc6Ywvqmb9FIzLOU/fGqutl7TVT5OTXA1qAzE4fWJc+Y1JsU0x59/ra1GNn5Wcq/XOtvhqE3lzrTIZTQ7FBY1FZp07rTq9GFS/u/YxAk/Pc41T9WjnEmfH4bkmiSqWC8MEdLafvFmvvmaQXfXF+jGovzforM4rFNsj16gWo6EoSWFhPola1OGtK5HI2hOtMO7bjGOfRf0XaDvhbIyFan9vXRUO1nUOP0I1XsCHC0B5ckNxsLRkcEzYbvExq+5y8TEw1q8Wzxhfdd34O2HO2Jyo3zQ2GxLUKrPzfaQkw0XR0Xitrqp7qUa5tQ7Y1AvFEm399JROPWn6SVOqxJoj6NM/QkB+BjDhoZWm9JhLTrUjVJG4Np3RfaC5wF/79M1WQrDfjmixsK6/XaX4/PF0Qi+mtJbPIv2oa9pI1+oJQ52EjvxnIR81VRkZteVEIruoMtK8jejYdu5GxtRnopK/SyOIK8DxHZDF4GJp4yeE1qxZuXdHl4vpun1OxNIeGifSvR/5AFppo5DVY59eFcBCgtCwSKO6HspbEnuck2GHP2obdxUVSnP59+qbivMh+ulYqK5mfJSYQI8sbboeiZ232xkG907Omtint193Es7+XGIJ+TxoWcyJra8MwvL9Ro6lySUJP1q20/n1rNxqDNGi/k0rT0dr9FmksyYn0QepWVNgye1F25kVsOOwag6hrYcgriTyDvi0M18nUUcjK8sYKqV1Ylh1UrrNHX7CxhtBG7+BtL5Rz2kDcl+5+gWg1L2kG9NU19Rg2bDm6Y0z1GM/hulUDSRvzu6zTvJxBFYmHKPBsF+jZ1uw6DebfVGF/JrjTfyblHIyMifOD8a6jFFSUYDBZ4uiKD6vMJDAOhLK+SfUMKLOT50xKG38mSb+GpIvys9KWpY82dhpfWvwR++mGBIltVcS8L5PzZiqhONNVsUzOs7+ozv7QsLY/dvfoIaL+D9sYWCYQZqMiYLbxp3S+odc2SO79Ml9fA2SQbWmLfEkFYOnapvDolOZT0tWT5rsJHR3wSwqztN+TeRr6dE+Shihra1anCYLw2mMe7KN06o1Dr634Nxr1VYn5G/IEXXpjvngf4qkFaFcF4sJnbGxtcb65JE3F/JKkgV+oITXy+yPkZ6QiAZgsGkaNCGabiqfUxsVuPwwq/glM4gr9OC3uvVNRvhXDEG08JLjVBcN5JZBWlvTuoZfkd6o3NYzP0cINTCsXhHnysqCTKxrFJESXRT8jUiH2bGl9P74EpJbXq+iQSCiqy0kN9ImHZo6ZFmAeC52kGPPvzS+X98iXcS9X9FsPcIwjFEi/OSKBqFts+maiZfVcMHZtag183FxXyNzI1fj8+Ba7WdrTGb9YXhOt1a4ilFRu7L5Y52xrMoO76JTPwHo8sgvt+iKEqZWM1xcJXNrcnYt3bpH2t6/gMpqEYyd9UWV0CN754jBOksVmA729kVtVdKcd3THYuL+AymYV9p1jFWWkh0+VgW8OKNKwZshlasYg0mbdmEs9f6bSl+RT89FUsL78rGcM6SLyYUjWnNSfWlh6qfRjf0NqVx818N7cec4j1/BeDGWIpUOQ02nUsthQT97DDajn3G+iNpr8RTa/DnRhg7vFkiCIWNVK97r9iqhdt3tVpfacdFGGRf0JCNY9b1Tik69J0ZpjpJ19V64abIKTdLSI3jrrjaMiel1G7dzM07l7uO0wu7+gzGlUYzc/Rd1sbBo2R3M6SK9gNwMhU6lQ347etczVTC7GmDl32SLv1RuSy/Ed+j5VFZDkowk0R5/XCeZCv4cWskb01G0WC3pO46eNtp87T13zHDR3wSqzUYac/Pw4cOJRukeo31DK6a5WQoa5c8dadgmp1RVVG1t2ufzWdu5f0XzPdF3+GjiKrO+dRSWmmxsNoGAqy/fEsNsJGyUSpJTxooRXhhdfKhsEIthsW+qio59zsXaG47uL7sa3Cr5yvOAmm4rG45/RMSYTYMDvg9SkfBXD+DfCbZXrcnnHjx1drt62xNy2559xaC/xNqpfXtVCtrIWk4SJpmvYBrieuQSAH/E+Oi2qs05p2CEWnXbt7XVFX3P5+xccgtmf24rN1nd9FgWTNSa3XtMG14J0DSXObqQ1G5XsO2KSlI1VuqMi4cSd31jaosMz4ZQrTKqMbLvBpAzKE4+uJRWZO6TkNzb1pynReL0/rnYuL5no6L6Ovr7H35lSBI2Eoc+dJOF+eWFUHTVakzjfCwA+SdgWI0XDcFa21W0eTMxJDxDUdbNkOLQ8yuX37lN3InHu9EWuGtPp9F8oLMZQZZJnxBhUjlpogcKLmqmjVu5dM827dkWz0W3ovr1BkJ9ZhfwpFbCNZ5khHXRVHafuM1k+DxDw3Mk6kN4JjqDIO3Duchow2mZfxI75Eytz4OunPMhJLjpJxKuG06QjRl81F9DbO4zmxz77qI9/Cm1LNPnxYaicVjEuhoMLXjAmaCwA6DprQawoGTR1raW48lx/moJjY6ruKQSg62bv0QkK2MhVvkpo4afqIt9GoZZr8Aho5OnaH6eUOdzMfaWa6zFsL7GyR++Rwap+TsT8lgs1T3NjfNA2ummyq5Thrr2zW1F858oa19fg4L1q9Vca7kZr6+wbR0yrs0JQuzUoHDbG62KMbZyvwJCKfk76x4axkZG14mg3DKx1FzmnGnEC2rjiDcNMd+TaMqxr69YgPl6tEen545BoFpOZlYSiJRvEkFtYYaNPV+EuP2J/ON7GS42SLr0xIBPgkJprRg0hWtkTr2m1zGnsJv2vGo2dGZFRvrGhy5AbhpH2iTPjgXhjHFU3CYTyqapraridOJqqQ1FxfpGtqXq/SacIvndox7fHJGIo56HGQ2ifG7L9eOeppJ70Y1GYR39Jzbpfi/EfvIZcwFoJ5WJjA7scqr02tPDo8Qm9VR1dDYvl+uSPfo7KM5GeSiWas7LodHRKHYryUJqmmoaiVkKFmcgy4gv2TF0W/ffSqKDfRyVpZqp8mHpU0ykrBkt0lqXrLQedFEiiPPy/c/UX5Eow32jhQSabDoYhWtjImO59DTnqzkosu+ETsoZJE+Gc0PCrMWFsnIB2o2Npz+3Y1DMT412p2J1++tRWjL0nVRHnxsFaGwmrNaGpsHEOtuGzj8L+7v0I8frM1PvPKoOnxKBNVpK3QSm5NGXU81bTt3A2I81+Q5JlX8EiMp+nfNkI9z6aN45WTkbuO5hiKcYSzXwJGLY+f2kpx+uJNN8yQBA02qH7lk25WatFGrHLYkw3X982+X59OJafNP0kd9FtGtpFdgStinrPcc5d2SX6gv4NVORnouzWarfKhDDq8hunNOurIxta5raovyr+iVWMjH18CSd3I2tivE1wPsYGzAaRR4biZuxrWDzWiepGoNf3RcaY3HfBrVdiZqK+OTMsnepzkNM9nieDZY46aPFy5oWyrX9Q6Js6JyUNczLGke7/BJqqeqlG+4/EvobPqkO+HwE9LgTZbUReIWOM0y1LVoo0ahqG07mLqjG/hZ6LNeaM3aL2t8fsOKlnGrWgqOOx+VNb2HWdZovkvv0ajX5FfmJKv3Hz5SEmdLDreFwrtNJZaKgbFberjtEe31Zj3wjEvnyo9LaimpRpfkZPiYSicODd3jiruqJg7SW9DW2gt+3dknvR3afksz51U6tuLQ2akxnzhDuxrDTasDbHVVtqHW7sfLPZda9Oy/me74WQZE/Rp0Z7nQuQStE4LG7Dbra2Goe7odHF+c+/gfqs5VfW6lUvzyolKhu12jaZXNxro1qzX1kUgpnUF+jroVjM36ON1nXPz7C0GyQHRhKc2KyHPlvbG60va+n4R+v4H+xn7SMKxtb8C2icyNSzWpwlC0uNvdbX4/cfVd76xnZ+DsUrkZr886caeM6klDeVQNjHQ07phzNkju/KrGan6PIos75AJjy0ZtCbr62JmGr3xjqC8jfVbmF8/RAJWZh1T7jxaEiVzDsIBkzlRUW6o58xhf1xfxM18K2LFM7fwFm442JCtkobu7GzUm3O3aown4zUXq18krafjdwj77SMU4tTRYKTp2amEtOjiYdXEfLvvzchF++iZWiX0vRjvmhZCaIA1jYKCFU1qCm23TDIavljR36rGz6yxBSZrmhHZ9clCZcc1tFpCUPRMa/b6NikOPuO+FRqyrnhH8WSkzTcMd/CYeUkkibGJ2rRuxWuavT8MV7jPrW6ztfB0rWVfpuMI9fQ3KO3agjDjXM7CziYkVr7/NSRZRp8/J0qSl9J6R98PmjlQ4ag0L0C7sY+oTNW+qL97qific1HzLip0vVNQ0wzPO9YsTDtNnn0gxKFH7Gl+/BqYRZd9adqUEkjPMwTHZ2jiYtq5Fa87DVCTVflVTMrfgsHZxlxJz1sjUXqkwunYzEBo2TstMMivV1KUG+itEvmHNI+74/RNIxswTF2a7Wdc26zS/Gb/VZQI/oJnFM0dvzVGmrNVSHRDIW2ZhuUuvbYkI1f5Go4/M9YPbpQHbfhfWffDnINUeFI5exmvW3nHpkw1sMEm/qkWcjfVOns141XjQjteNTYMjVYH5oTjb6qpnW0nr9Q5De7iPr++qiUWa9E6QJejjvNVTQj421NRbGU2mztzDoxDVT8ZCOPR92nMyK13y4gM4dprUsyMjTvSdgzpfsoK/cVQT+1jMxkb8dlU9EWk5QNyDTX6/YwvkaO/EsZxWfVSQ7PldBlc3ETjnEB0S90TT5qi/Yp/ei2Mn6GsVEoK/SZSr000mola5+5Bo1BvDHejI5Dn5WxkK1vxMZsbhyMJGkivKwY4aRYp2iyi6laetpozXPowrNi7ji/iR31Wyzn5hVKr6W+CwNY6x0ExNUchW6MYoj2zccX90d8JSg31TR44+XOfJHnxgEFxU7HWkdqNZ3is69z9Q2hswufxFtMoz4khIpVkbkTG+aT4QGwmUCa4r7dedPPcdov2N5BRjcd3vysZr8ybeqc0BN2fYTPDkSpSdKp09pqoyN1pqOxm21UUzd30XF2g5/ejNM54sHkjmvqX14WI+OLHbK9NrOWh0NOu3WajUHGFs6R69Uy1VBUZ5ncytlnPIYS502dg9Q3Otcis3XVGZh29Q9VSzsdEvvvw1VIJZr2uzHtV8dhZGhamlBApmnHKiTKRCddN7kM6wgU3i/OhTi9fvpWqfVUEdz+TOUrDiWNiUNDTSDSTvloa3cJDdSPDg8Nsios0LycdcUgqr1eySmx3zCUIs1G/S2orbMVjXIMitA59eLIoqO2oLQlbWtr6lyndcU2JZ1sdHRZH74rGUYoj18qnGaS5+4hzweATo6pyUDoyLxluv2E2KterMLPUz0mHP78p2y9H26ditkqizGvPBzTOmdVH4sjZpzMiqyTfN3DB1dVkfL9UyqrMxn1AsUzVeWCuOnbqqydHTtIDpp8xr9fuV+GalBUb6R3kXo+0D+HE7BWnq84cZrDR3HVJjQRu/hKJjYpv4HrYmJc3zYUgJzW0iNksO4hce27aR92L/K2Yn1SAnlPVSZnycCKBZrU7VxhHwZ8bFPtcX+53IcqqJ0+frOs93yi5nJ2vH5ZaLNDZfTCrGnfD0DVLhucWMqkEUBaZ2G6msfXiiPpPFmN/kHafiu/R01r9quow2KGnfgOYJuZB2xu2OipWpfsOfe6SFLi/xy0Y9X0VkVWUdwGEz2huF0ydpUfk4aIORW1TWn36Y6/fw41BpJ34mFajIdhHvxsGohtjRqPw0LFWoKhpYpxjUVHR30PzKqCn58ojWFYmOiTGt8bDshtbCMD0hOVl+ugy2NQYzT7jn58ItH+M1E/stjGT1fAlYZFjWhWjpgb7TNGjy0NidMK74sSNfsV9JOVerXUYz5tg0mB0QagdJQrGxUZB5saR6Md+WmayJifVNFUY+jxIr5reOtM2EmbkqWplLhfy7jS9rtwk5+S9GJlr5+tVqnrdpHvzYbhhdutOBKKGdNRWxXB9XiYvGa1nmb9WlUchV8/pU1BS+ke59MOIwttJ2hLlEws+q021djH6Y73wrFYzRJz8KjSuQjC7vTUPiQtTW2TDZ1IJop41DdMN5P51WJila9VZKX5Do0x70Q1nTmRh4YWm4dsVNJky+bWGFWzPwNaio3J+DiqBK4wx31gPI3JxHSAFmL2vqFpbppQ3G1koK7o4k38rGq8ahXHcejRuyPm+GYJkGeNoNLLpFZbsVEugWxha6qMMu5t9eiVNlHIyiRPqrkJZlJ7TCr8dng6CcsdOkxKUE9JNmLg2mm3o2JQb0X3Y/UNx3ysizkb+tYOvk5vOBhZ8WBmDaTOx5VxChr9qjRpxuNMV147mZQ3d+qtrO1vjVPtZyYoGCqf0FMNDaNEgDpE8SjZxzOnexx0j4h4x6O/RYzGVfSHM7kaddmyR5+wZRApaYOiZzkGLYcIWw3MMK+MQbGV6wVxLuRk6SL8bKCzbm60bVe1UTLo7qdRHt+fA/Qq+sV2tORu75KwLplGJvoM7LNVBYuR9yN78jM9bbQ7oMJPuIQwO2hYOliu7Uszi0Howj90X8bMoJ9E6aplJ8hHa8SQeB+omYIOwarIyrceUTov2MhO476ckii/In4KqMcMc3yYQnWaMjaDttSg7jjtGqqiR0X6rp/VcV2FYd5kQA20mpJE6ONo1muMptPG2xsazkd3M76p0vrSPP6cWRWjfIB7tKjulglmTzVtQGnU7akvnb+SqZZl8mM+kHtKEX06J30iyyWN0b6QBKdGxkVFFtxpHu4skX8FRfXx2azuN0jz/FxD3choZTXSzMHTsMQ7TDGb+HN1DVfSxKg3Ykj18FwgkmaNie/XzG80X60kXfqnBqjLLq+NNqoN4kX8DEMQkY81Aa1sZyktOn4aSOU78OtZrGZ+GkyzOxxIaNOesIMLhZV+kwSRyNmK1lQaOUfPw4lpER9+i0cUyjvRJhIj988wMBA1WTwah45J8s00oNEm7/XXrOEmvk7dM0d6cMXDTnyJJ3XQsdDgUOmcQrpvxDqBi/gWDUTEoxvyQWxUIyvxHrRpn1SVzVdyg43CSBKUiG19Eej/ycSx8741XqEYmCwkWI+/VbSyWRopunNLyI9xjT2PnWoqxkbnwemkBYSLwab9VPKitgUiyGoUqIbdI+vY9VYzmfJBQIyvJHvPOJNqYxobhajUEvF5miQx76VyJyN+OjWdXsj34k6QHuoSAOsX41Z+1ultS2cMdX99MzGfBWlTM9ZHsR9esGcauOznBKMbkVE67RevY0x2O+JRVQT8BXxMxNdRHv2hoG6KtTIbSypRQbQvWR6fverSKP4WD/UHUR79xPcTUqhJnlny/J0XryNJG/WJM4rX4eVhFk7RHvfodXUbiI9OOS1+wlBDN1tEjrjPzRqq/Ir4KoyX5zSO3zpsqWqaNClsTGPdWjDNRtGNMejIkMqxXoizEvzeoj2I+fNKFbtWqAmYmoqJjYGDYbpIP/Dqp8z8FSDUTxIsR9/olC0ki/R8T1VM1h0XTbooj8W98LVCsZXqlVRkZBW5+F7RH1X4wXGqa2igdzVbGxVEInqoxBmM8Se/JSQVXqj8lyWTvYY13xxEPLbGhlDSa2JfUSWpmm6R7n1cSRCNz8bbM5HEefoyD3V2Nlwnm6iopkhw6JI9p98Y2KfPwqN0WUa4j0I/fWHIhSvEoOHxQSkzj0oWIJC1nC+rJ/RVyMeikSaGnfjhtTNGuI8tkaN/Q3iAPMnBfHSMUzmpGz/RsaYdT9+tqJic9UhGqfVXxH2/aKo41uUWh8FsgxiAymnxuiSn3zBnPVLTiBpptGG6I/fsJcNw3R1ZINSRV2S+uFtQ+f2jCb7rTJF/kVGxk7+rh7dsaP+MabtWNE5nkosCwaJcGzQYZDOJJbGmjaZMoO1K1C6KtBn6rTOPkk56rlVdhXXUYa93b+4DygytQ2DTlQ6pp0HnaddsyzTNRbMmHfCLcxl3jWBIjYxY92GM+wPiMf5I4uJcLU183UHVBymaaX5dLvcSe9Vrcl9b7Q9DgzUTLtJDowk17gIhwPF2nQeQWROJpnZioJhzS52Joj9F/SU0zJJ35F1E0zZvnGHaI+vOA4xUhqOHS4Xy11IKG2tHMYY66F8/MyX4jleiQyxmZumkfeGmvEgD+TJsWRBjFYghw3UEwFvNRpjVqRJIv4WRQ7RIz8FzXMlU3pimNO95sGqLblaSheZQ64gr4ddhjyhRfy6EVYz1iCal6sUR5EfnfoNQW7WihqVjhU1FPyDOr7JIXjiTfj/YOSgmvhc1kxkU6NMZ86DPYJYzUjTe1DpuxyNHXefSMVT8dXo8krkZC2SY7vrhuXMzqrgY6+xSCpJ7cSaLfR18v1+/OjXUB4kcI+vkNW7qq0FPVGy/acbdG6SF/VhHHyjPytTKMLkjRH16QnuoazFFK+xlPdJw1UV8q5OfGoxMTneJI4XSzKRDOdxuRMVDhLUyKI/KfGSgV0k1+IjVDxJcNE79CaWB6p7k6NNjYyKM0TmiTSnrbEvmd8f7FKvpxJ72gdrhYx9GnVrM46D1vwj4p4R+occSd+OxmdA5zvgJMryVUd04SxTNbB1TZJN/U1KDfgqSiYoaJ34Hh6DkuOHGnki/DyjYokX8jVqCd/DrZZnSRe+SgyXGVlnJS1J+ztPF+zWYSL9VEygVWfhhX4VGlWcJN4NO+QQ1nTyJ3GwbNHlqeZK1mLPQ1xhmqM172ovlWMz282cL2mDd8sHoykp3NG2CiQIVZqKPE8VRH6L+Kagqs9p0S4Rfm8SO8aigF61uwrgoVuVEwlTBTFEefnaRfMV+HAYmoeJHfY4EYm2EjTCcNmNijJkhKMzpfbN+jtZkZCXqrDpXIyKJDd/kxF7LVlVYOs7DoSPKVsb8D9L6H4Z5x9EmnekJgzaZc3TIuwi5naaW3lYYz6o/bisZ8nBzWSrMNjDBvnBMB+hmyqk2WxWvpzqLW7sUYVDEZ6uyzPyVKLMqxZHoR9esUEZWn6JR46tGxtQtzX0X1r+98q+iHpNAitJI0aZ9UNBGKoVhYTuptU+ozlNcSe+KSQ78FadbCqLiTo015koIjdlKDRU01CUTFLVfOokbdkjvxJJWWd+A9jaJ82GsuOUlUcVNRlnai04oksPr0apHHq58FhucftekEqMEqovOJHVc2NWip2ho731KDPgLAbSgrwHheNJd/VBNnusc56rWsW7v0x1rtWpe2rrXqtda1rnX9gdRailQRKSJiiCGEEEKYDJPJZDKZeedHJpPJZDKEECLEGBEQacSIiEjVptba1LqWda31elhLrdfDdtnWba1LW2vv+Md9z8lMzsz7PM/7PvOe5/N9jpAURaqDIgH14C+gGIaiGJplHowHN0Cr48GVogB4cKPVK6DAAzuKNDkJ54OBY7jD4aRVE4blOLeb590ewePxeD08z3NujlVdAMBQLkC4XJTL6SJwnFBNDU673W6zo3bC4XISJEnzboblvR6v1yOIoiTJPr/k9YrC/3shXATmcNptCOqwo6gNq7ZaYQSxWkjCjrPASTGcwLvdHtEn+QSfzx9QlEZFaVIaZdHr5VkGUDYnYkORBhi21lgwHC6ur0eQuloHjrgAiTnVJXIegRe8/kZZCYhSMKS07dnb0tSkBFSHHmC3I1a4wVkPQdVawgHVWTbWWCDVE4HSJGpzOAme47wet0/kfEpTKNwYkf3Rzs5YS7StJej3SaQdsdkskLnaVG2wG40mS93rOnO9xQSjbhxusLs4muLdD8KLHt7f1Bhua5GJeE/X/s5E597WpiY/oG1mq77GqN+ls1ZWVptqDa+VGWsgCMWcMOoEJMlwtE/NPM+Jgt/nE8TdQSDE9h088V7qyKGu/UHORhmrKnU7yyuMlZW6SqNev2rzdp0DwxknTja4aE7wejif+nvwtSmKRXmvi28Kt3cm3//LyNjZIyLkMu+s2LW9yKjVVZarHnSL1hTrcSfJy38tyxb9ze37osGgzNO2qu1bLKTTyfh3R9pa2qKtyt4T5/85cUKx1lfs0Ggq9FqtmgO9bnvmP7C6Bkxq/vDq8xMnU+/FWyNq1v0CUV++4aVyoaU52NgUao7u2b+nvZURQpfPERWl2zUaQwMjhmNG4KPZN95WcIwfmPz9I5/85+LQwbYWRQwogrN++7p5Ff7GUCzw5/pEz+7ew5EPOt0veJ7vdhrKd2zfUV5ltEiXPsMIeMbG84fomS9Nv/vDlz//9WTPnuaAJDep9sWrFxSJgpxzpffTA/0vb5yO3N/5xpYvl4uaok3F23YakQqt46MxFjf+bsnprp1vlEye+HF4+uVTB9siIX9FQ2N0TUHehvc2VXrJ4Bfb3l1oJV4/tV/r26HMzVu7Zv0b28rcqanboI9vEYSp9KDrp2fSf/71L//68LefnUpEW0PK5MNHT11auHzzd10//1P2dbY5oMcvTsZ/yLd3Nx9cMv35lWs3vqV/q6EOSo3SrtfYh146/6eWNZNf+/LYrJH3D8dbQk2vjAfzP89dvDb17pPfBdxH93dKWZ6Ts7796d9H4L88+cLkWctX5hWUVlvr+2/w5M9THtYmNNPHTmfe2Pfk3z9M7o+4PVsmdS09lbv80WOX5/8UdL9zOP/k0Ka8yW+M3xoG0tHrq2fMm/tibqFuV83wL15izWF8o/DLa1OunE6HZ4ykj+xvkZV1997+3dCrK1/ecBW920x/8A5a17h3zovLZt/6rNp2bvP/Fs55Onvh6vxi9IdZsu+L2m3FeVtLdxblVjqtn390tD3kC+TcDj+Tynll9dI5859qpi/15XRsC7xS9XXx4IwavLPkyPuvZs3KXrB0K7lgcWvjaUNh8epNRdu2LHP+yvzHi8m44hPXHfr5nc/vnvv+7JGpL8Y8F96++9KK05+8CZ5a+Pp/X/zm+YvH3Vk/Z8zIKfhP38CrJ4Ln49jWFc89V2Lb+8TwovIZP3wY4i8FX7enhgvyX7m6sKBJ/p8B8eT+937d8Xqguz5joLFrZyJr8dffz174orcvJn452WnU7doC1yKiLhY/tFdC9nYnVpWY7J8GK9dNe+PJg5NS3czTowufS20NVzy8tfHls8EiyCrNmrFTu7PW7eeJt4xcefXWuhrnzm1bHMdczaLDUr1oq9b3toSUVEmfNDprYsO3us9MW7oxMvf3hwo+drqsKAe2TFtdX1mN0VWOAiNVZdip1rRdBkfkgMHV6mB2FdWbm/z2PR4uduLgnsOXv8v7xXR3hvjRCW3TnOmnXahbWzP9N5qiej3qAOYiHVZpQalaqwsj8VjA7QKQU9Pg5tv2iCLT2NcT/2Dkm+2fNXQf2xsWxHW5ro+fPtGy8SHTyk1lDVaTEzWZyVLaVinVsA0M5vPQhB9hxQaBZeMAZ8N72zqP93x0LvvLpkBjnQLbMBir2Lz5zXWl67ZXW82WXSYzXY/oFUepGDCRLsxNe+saffWkT2Jkj1sKt3j3Rbuk9JE7B/d5eVTnoGHGSRk3F28vKzQ37IDr3VA1RNSjXquBEDGbIOHWBk5SizwvNwWb7YzQ2Onx7VeUQ0fC+zxhnnYSNZjVojPrKK0ONSGwYLLUoOEKkueq6njFgbuskttt58RGH43z7kCYB245LHDikBtr3O+VmxF7A43VoZCtrgK1W3CrpY70UnVSsNbGwqjkIUi3yjM36/G6CQYwokdgCa9PJLwtrawptIcVQziJqGERXEFVfjkxhOIcVtpvK4cDXpqkvQKgVXPGI5AcRzpwnGRYN8dJAUtTI2z3+L1+N26l3UCttjjAGwgHiUEOOoaiLpcNDbEc42LcbjUwTbMUQQFapbOKYxfuBDLFsDjBCW6SdKqQJ5kATbKAYxkCJ74gUYYneJIgOILHAULyABg5ko8YgUSiQFEfEQIgAQNIRn0FGJVOGMAQXgQippBkHykAgWRw3IwajWaBkNXZIgAIwxAEgQEckDiOCABwgAeCqHBAAEFSEHAe4JgiiIIQkkSSAIQR4zAEwYwI4DiRkBkS1sMYjFgQlCQwRo1PAEEKqnNDIUEQ1KVwkZDICGQ3r76DYE17zGzAYRzBzBjO8zJiJi1aACGGEg2uusRgHGWiQZ5TOqRetcLKvBSPAw6VhWhY3bNeH1ZPOwxZIA4zWYCIYCSCaM24GdHmrtHhjAWGICCEw10xJRbtinSfjSuREAgzvChIBMCABo1L6oZwFDJjBAIJMGpGTQgH5y+xGJYVarVlZRAhiHIy1d4nDZ7u6+vt7uslooRMqicCJWEYksPtgMA5FEfMEI5aGALTGkQEJk3L16/aVJJXtHxJHkJERi4kB4fPXu5Pd5zplRLqcZIsBrKQNwMupISCgggBzsKUYQaC4RGcsyBcEOcJREeUrn9sbMaSzOJod/ri2JWRmxcGL0fj3WEMBphu0dJyfV+so7uVSUQ7SIvJApkgFGekUEjpVkbT5080Uh67C6r6vkck+i9gY2vu3RgduXYrFWwlDZAZ1+fMXgz1poaGxGmlTILECxSelyQAYF34WkZ6YJ9grDJXw5zAhoPOJ8fPxVOT7p0cvTZydyxoJgyGcLBcMedo21MjpxfMyJofGbk8BBt0Rp6PRg8cPP43m85irjPsqKrlWJbd2xEJlGWE03evXTzZNSzg82dASYg7c2lmUUl86Oyk9OAq7b0PpHqdyVgui8Fgx5F//fOPm2Am6PhX2XiB0PF1+bRY+3jmj/ntvcmhc+P9IUbY9YyUtv/qiayr3AA5tObsmaNkuxsxa/Q6FATj3Z13/r14J9P71NZHv8vLy0waM2ZPnO5qvcSnx64MXpoycgrZ4aLWOgsyczJLFykJKftmuq+lk0Z26iyFfbH4+Csr/3T8/vSRg6vMM3/79qx7+sBim7E7fp7PmHZ/6q30t5rordnfu2aWrJmAxoofSyf43Imh+MAQh5ZqNEXm8mVLV4UeC1sP8RNM9deTB55fc+7zGxnPpL5XSkt7Ns2bcq3jhZn3Y3+EEtqcm8a8/rjl/N1lN6RLl4YFrb4kv4zk829eti5J123Az6DoYO7MxJxVswd69OeXp3IynxiQZ55LDCl8X/8KuKSw16A8vP6bdFVZ5tKJO1fJEj1k1id6i24KfPYvf5tb1ufkDuXpC2Knx6fEQ/cXD8cLC2/PL0udP43gw6n0I7nlRLQjjZxbNgrfGpk6Z4q8qRjnma+ia66LrY8uYEfvH3DSR54KpUq5mxOlJ81YRiQyPI4azjNdxcFpw6seK4Uy5l/NXDF6Njp+bzyVO1fOLWZC3QuIefOX9metyJ721A1bfe+ck0uyQWHGKi4dyUrdXjKcXUjMWVEynnG25+6gAnLmR5K3swpzphDknF4e0cY7EvHGNs3iyZ/OH5+bf4uw7TdLxjhI5q0yDyzAB7TZijb/kfbM0JWbZdfmXdE+u3hx9sgTptbkxSJM/MMNx7NDweTEqs78SbPB3F+H86aGgEV3PzJzVOlInyx/0XD47Dv3Og/d+ulP0/+8Wn48N/n3IQfaFmHploFZ5bPJeqSpN/LCG5V79ij7OtvM9RurKhe+zBcsTt2eaxZXn3krv+IPR9Ny8zuvHn+ZsNuJqkUbdg0bYFHmXbsbjY4TNhvKugg7csjHMaa9TQy/xy8J+i0kVctVPwexc6793Zpqk3d3HjtTsVZPUR7HlsLK73CYQAg7BWsoLwYaCIL0gv1hus7V7CU9LOWgdOv6DxjL0wUj+sJTT4yXn249gh9I/A6B7CJFMCb0AwWBbbWGKgQBjjrUhrpsTf5mgbfgUYYl7fZ6bMvU1lknU1+b12RnzDf+5vztaeeOpYPfHAMugmrgvBztIiHSZq5z1bEYbCVs9U6aD1HAwfsUwUG46g2rfpteK5Pct/MWfnrjr+mDg/3R3uYuSqY9dtjn5iHUheM4wCDY4wRYQ4MVRVg763bTsiw4WFCN1VQ8PfOnldXs8U8GThzviTf6j/b1tcUEf32QcmKsjWpwOGwiAhiUkhvsNtjhgFmXwLM4yXKSHfLiJqN2i35Tnb9xfzPXfkCKBjsDeyUvj/M+B+V0uWCn4HTYXG4a+AWSNOsxm8uK85JfpPUi5SdE1g6jO521qN3b5JfaWgOUR6Ilye/mMKen1sXYubiT9nkwJyazQHA1OFBCwCEv7ZAdDodABxiHlRFttQxjF2gPI7poDxv0EhQnECqQWWeA4nA3y0su0s2gTjtH2F08Rbpo1qHKAbUdpnhGFWRuHhcYDiWcOMWqC+V4tZPGCK9IsCRnZ5wuVpVdtIciYR6nAeNyqK058HAe9TUAXpZ0Ebzdy+AcRdEUS6KqNauS3v0gvpsCuYJEioiAolIQxTgVUwRAzTgnM6qGkRCJwDFCwHBS5TUWBKTIcSrueIzjVWmAihwuDgucDACPkip4EVRUlQImwBLxQE+gJMo9sAYEASQOljkVkSodUIxUpRXPE6S6Fa47JHAEgQMLw3MQJOGAIyG1iVYlBooZGBXEMCJYGAlDVKyLYQEISIwTQ5IJyJKskAwRUwSeNJpJuRW3kBjJoDgOC4BAGbMFg0gU1hkwYMJFi4kBITFISoySEDqEEByOhAQEZ8KKwqnBLSGCi5AmDCZ4xMQxGARUukGYGYE26RAMUV0ZSUEMdwR5uUMOR5IxJcJYWoMkGW43qxIAgSReBri6MzV1EEZYEAJDGRjWllig8nJzsaUcw0gFxAeUJBfrCXfHk0oYRAlJgRnBzHGqPCKCqsISMRjSCriaABhSE4GSWnMJVGQsKCzcBDEoQ0p9/alEb7sy2N0f5UKIEBFxBNGr1gLHy2iYw2HSiEE4hKJq0gVVo8mARCyQUb9p+fzlJeuN0UR3T2roYmqgvzWoPNBdAJjmlYmEKCsRIRQmFRw1EbDGhOJENIIFQ8GhgWSHuQzTCqgpO/PWRFYOlLxz+8KlKz1dUkxEBWA0QSUlWq4jHIqpgi3eSnJa3FimJ0khFGtPnBlJhvRFK7XFWiGC45FY7snIlI7h0fSF4d7ehICQKMoTBs2GYp0Ua+/vj2TCA1G+w2wp1ZBcdziUGBtDUQjVblqpKeckk1FOJM/EiH7i3IWr0XikizPjuKyqLc29x9QvEEnPb/86e2K0I2zSFxSTUiIit4/d1WG8IjBf3VlqMmi4+Mi57okfl+l7rl3q7mltj4e4gvWWbrBi0cD69ZHhJxb1L596/0pHxKgpyYOUbqE1PjYBC9K3//XMYO5pJSs+Gr8+4+7ccwXixds3U4nE4HVmfXmJxozkL+kTzFfTRevPlz17/WY4VK4vLVS9950lbybJjz5+vGLnwnbiehY7+EV6CUjPnFiBTJp0saNnlbHhg4vluQZkTfFIeTIDTDHdKVw6ci0uY3nriwAzkZ1yzn5/9xer0mjpvTKrozAZNpDBp6RSI1SOzrscCl9alro8O3+uyaIpOj26op1UWpN5uaM3ogIoW7AmnJw0VGhalvz9f5VFNkA/BpcBMH9iyvjMzOHR1OjMse6MhDkuypHIiusaNC+SP/sfG8X6hRMLoEtjcUzPLXv28o17ydm5U29nDX4V0WoyuIK86HBiMG90NJ6MCIU3owWpEBPiByLjj2V0c+MdIfOdC0JodFrv1dsRzIAb8gdv3O+fOu++tstA4kbLROH89UThbf3tJ/Jybi/JGH44BMUxAe+6Gl2fFbmdM5wVz8kpzJBKVyj3RlsxnV6LX70wZSIx9x60HFxsN2julKdSGVnK2URhdiqZDc3MfPYx3bwVYNodfvxsaTwDQEsyCpNGbb/CT1L7JiPQI9fO9Gi+TQ9ef97xyEm9/lrkEbkna/3JCDhZ3HduMCeVLesGMyZujs48M5SZnaFtXxo+WwDOPLHsoYAha+XSrhJocXu4bvcLO0oefXLmVww2PEebnZGxJKlN27VHV03rmPT1Iys2ZFU/NK1+RXHi6b66PQF9I6nwmuLDQZfHf6q5/M3NHrk56XQ4hV3Espf+U7ooUTiGEGs/HJiGpKrq+2Ot771/Lh92OB1VWzVQL20II81eBgGmJrom5Fbrt6nF0+xT+Soqe6jdwEaGze6e3Dfpm+u+/9tdxqs91Hvl43c3Ew0NLZXlEHreW8vYVeGBqLSGOBo4aEBLPhGN+OrkVjdjc9dsWSFdKL22BJay33y1Z/e70fcLPjr4Xe5bjVxTA7FNHBRr/E59BU3i6uRaHSZCe9ySJNo9uNmr8GXC0aolCx//6hGkeNr4+d7MT2KHD4C6ZAB60806OLbe6+cqYjuo1iIP7m8QKq0UWuHD4D0qWGvad6t13wGs1FqNcu3MSfH+wSMtwQvxdw63cmJN0O/aVQsdjroLKUYpJvoq8iKiy+/cVRw3V8UEzOGrD8SaTJWBbV7q8DLtHSPdFB46TXvPy4Dg2toCwX0YGseQMqfooD22SmYvZVaRr3UKQm09TPoDbmxn1fFG2fZmN/261GQphuE96G5GCR6TvWJUatrCRwCL8iWNHrdr69tOtKqjxaKXvWTjDo0xYMUwNthDO9BdnpZW3EE1BV6Mxkk9V20/2NTEYCKFI97DNsSLEh6fvQa5YK7Y5zFH3NVWb6ODYG02tfl2CpyPMbrIwF7e7vF5avVk/y5Ysm1383Iw5HcThW61fcVZocFJS6wp+E7TLtgl0FYUOHnCTWANvIsSW5hA0OX6v26tbTeOIohix7FEeEBCIL6Hn+CZyxMIiAjO3jxd1dU9s7EVAgYJIST4AX6AX+IZgrkkjtGp6u7pmZ3drHnDJXu3p7pP3fpSNTuzWHefvv/z/fvf/TRbLj5++OiH2UzOxdFJ+/2ya7rH/sGDb38M/uLrDxbNIjSLLxYUSSi2Yd2cnXUt+/OLL+OH57R6cuZP5k08b5suzt6jOF+tZk3k7h3/fyHJDTyGmCLGU4l+2IDG3JGMTZFDwIbQAWCLQRVoB36bN0oFt9X+nXAjxY4E3AQP0mc+FWVYDectsTdC3+YUolbN3Rv4AWOLbH0oBZLNuU94PLAaa1AULpjwzTKN98qP6IMiFl1itQDgtVXh0YcupoC4Saeq2bNTjQZgMwZfQkP9zOwje3/qW4GAzlzAIzegVUDSMY33zIrnTvF4eKdx0GClkCcBlFxTHyfwsD/gw/AaiSzAoluaJboTeI9/z7ZFTYAO7wPCjOgWPMavvOEjmOZsiqT99eO1T6MNIoLPLCvu1HTlF7z6ayJEPKlECGPCNQYQ4k/eO24NnyaYOGnAgDyNprKYAZ4tCXAkxV+NNjuU76rhmTe8NJYBNE4Qpc9eQc0YMIEG6XANE2RglRjflX2XSS+tN3mWexRUrrSJBbpF4waNT44sf098nrqeEvAG+CnaEw7aFHEDMEjPl0JYanXv/vRfcbvotwne8CTcfawPaHyEbti7tyTQrjW9B+0I1l4iMr6Wk4D74KfgGboPvkD105p5M+yJL9SnDTtKlNmnsizOjsJCA014HQCd+TRAR7GvH1kv9LGZzJqnspA0WA/LcjAVo6Zd7AX08TW/dHxvlJqYmilD6wi0i7VY2ZwMKMfUCB/E0a/fuD++ikGC5ojifhqdXoup1ENuchAZxt3VNtHqWAsNxbc4w21WTmPWntxCSRIC6gXNfM1ds1T4k9dd1DyAbKCZG3JdaDWUJWTAC97gIODZHTCHIOx5ef3P0TrUvuphpAkKuTHrt2zjiQ3/CoVAwZOsrg9PXmu1D9ai9nHCwbVVUFW/eOQ6olbxl91aKHj2q4MrebFOaVA8O+ZViB7vHOUcjdVkiViK/suHF146Zr88vozNq63GWbzQqaP5WUQ4YvQSERGVHPSBZdF/NZc77R2K8tHby9O4eNKp3z54d/LsLYDQbqS1VY45N1tIKxJ2L4Q9BTp5M2q9BFfUPq0Ik89biZmWM7x6pKVEOkxtSdabbYryJBnhraw8c7nCGBW0mWBa38FM4jl4xgpOzEnVhVnwytFqJU1J3qjTpo+MSJx0cGTbd0asl1DpH7B247VKrUeMDX0JGjSe05H+20XPJni3jfoJfPl2HdPGQh9J0B2t63vLptglAPaMi60xbVvA+Tvprq4mSLfhYP/VcCPlDPDDfWQl/3AXD9UNQ1AblWTbPS8ujFEXtOPidtMnvfEo6tHSHv1IoysLJmIiPb4ayVXyrD0wPSJEnx9erdsYcm/2P+OVl/GJqffj9q4suyMd5vzsnt7jqv+RU7Zi/1Tu9XgI0DtTJBmMYE9H7CQyC/1+RlGTAO6n7QxnT41f1+4mvBcOpBLoOYUguCud33l21Gm1UQYGTWYoI0pozEeLiRYYT8/FU8vz1h0eLY5jn79Zk6GwOZrwGk/D288F9Lx1TGtysrp7Hf86z0kIbyhxg7wIMzSf1vHD28Km/7N7lxd8SEu3eOPvlg8eqRLk54YcoRxBeRMkugxGcMBV/5lXa47yp+v887PF1dXh8drO+ODd/N1f8vQ53+d/1EMaFDXHLWMT6ZAOHqPogsvwuLd1SON1zMynFKMVOInSmEl8RaM57TlZR/2TzYj6e05sO7vqq+wtmjM7zWOekVSip7/d1Eu2ACpPTcmrZhfpgsHOsfCnq0K7wYnSzJmA4d32Xvg9arpbRP8CYtn/Ew==";var Sn=(i,t,e,n=0,s=0,r=os)=>{let o=new r,a=n-i/2,l=s-t/2;return o.moveTo(a+e,l),o.lineTo(a+i-e,l),o.absarc(a+i-e,l+e,e,-Math.PI/2,0),o.lineTo(a+i,l+t-e),o.absarc(a+i-e,l+t-e,e,0,Math.PI/2),o.lineTo(a+e,l+t),o.absarc(a+e,l+t-e,e,Math.PI/2,Math.PI),o.lineTo(a,l+e),o.absarc(a+e,l+e,e,Math.PI,Math.PI*1.5),o},po=(i,t,e,n=6)=>new Hs(i,{depth:t-e*2,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:n,curveSegments:20}).translate(0,0,e),er=(i,t,e,n=!0)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Si(s);return n&&(r.colorSpace=Ke),r.anisotropy=8,r};function Jf(i){let t=new xn,e=(W,ut,ct,Ht=0,St=0,Kt=t)=>{let qt=new Ae(W,ut);return qt.rotation.x=-Math.PI/2,qt.position.set(St,ct,Ht),qt.castShadow=qt.receiveShadow=!0,Kt.add(qt),qt},n=er(256,256,(W,ut,ct)=>{let Ht=W.createImageData(ut,ct);for(let St=0;St<Ht.data.length;St+=4){let Kt=118+Math.random()*40;Ht.data[St]=Ht.data[St+1]=Ht.data[St+2]=Kt,Ht.data[St+3]=255}W.putImageData(Ht,0,0)},!1);n.wrapS=n.wrapT=is,n.repeat.set(.32,.32),n.anisotropy=16;let s=new He({color:5724768,metalness:1,roughness:.44,bumpMap:n,bumpScale:.35}),r=new He({color:2895410,metalness:1,roughness:.5}),o=new He({color:723982,roughness:.55}),a=new He({color:1513498,roughness:.9}),l=new He({color:14277856,metalness:1,roughness:.18}),c=36,u=25.6,d=33.4,p=10.2,m=-3.1,y=.75;e(po(Sn(c,u,1.3),1.36,.24,8),s,0),e(po(Sn(c-1.2,u-1.4,1.2),.62,.2),r,-.52);for(let[W,ut]of[[-15,-10.6],[15,-10.6],[-15,10.6],[15,10.6]])e(new Bs(.55,.6,.12,24).rotateX(Math.PI/2),a,-.68,ut,W);let A=Sn(c,u,1.3);A.holes.push(Sn(d,p,.35,0,-m,Ai)),A.holes.push(Sn(12.6,7.4,.4,-2.4,-7.9,Ai)),e(new Hs(A,{depth:.1,bevelThickness:.04,bevelSize:.04,bevelOffset:-.04,bevelSegments:3,curveSegments:20}),s,1.36);let x=new He({color:1316120,metalness:.3,roughness:.7,emissive:16777215,emissiveIntensity:0});e(new Xe(d+.1,p+.1),x,1.372,m),e(new Xe(12.7,7.5),o,1.372,7.9,-2.4),e(po(Sn(12.5,7.3,.36),.1,.025,3),new He({color:4935252,metalness:1,roughness:.32}),1.375,7.9,-2.4),e(po(Sn(6,.5,.25),.06,.02,2),r,1.462,12.55);let v=e(new rs(.07,16),new nn({color:16777215}),1.507,11.9,16.2);v.castShadow=!1;let w=(d-.16)/19.35,I=["Home End PgUp PgDn","Num / * -","7 8 9 +","4 5 6 +","1 2 3 Ent","0 0 . Ent"].map(W=>W.split(" ")),_=[[1.12,"Esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 Del".split(" ").map(W=>[W,15/14])],[1.78,[..."`1234567890-="].map(W=>[W,1]).concat([["Backspace",2]])],[1.78,[["Tab",1.5],...[..."QWERTYUIOP[]"].map(W=>[W,1]),["\\",1.5]]],[1.78,[["Caps Lock",1.75],...[..."ASDFGHJKL;'"].map(W=>[W,1]),["Enter",2.25]]],[1.78,[["Shift",2.25],...[..."ZXCVBNM,./"].map(W=>[W,1]),["Shift",2.75]]],[1.78,[["Ctrl",1.25],["Fn",1],["",1],["Alt",1.25],["",6],["Alt",1],["Ctrl",1],["\u25C0",1],["\u25B2\u25BC",1.5],["\u25B6",1]]]],U=new He({color:789775,roughness:.58,metalness:0}),T=new Map,M=[],R=m-p/2+.1,O;_.forEach(([W,ut],ct)=>{let Ht=-d/2+.08;ut.forEach(([St,Kt])=>{let qt=Kt*w,ae=Ht+qt/2,L=R+W/2;if(Ht+=qt,St==="F12")O=[ae,L,qt-.2,W-.2];else{let Ee=qt.toFixed(3)+"|"+W;T.has(Ee)||T.set(Ee,[qt-.2,W-.2,[]]),T.get(Ee)[2].push([ae,L])}M.push([St,ae,L,qt,W])});{Ht+=.35*w;let St=I[ct];for(let Kt=0;Kt<4;Kt++){let qt=St[Kt],ae=1,L=W,Ee=R;if(qt==="0"){if(Kt)continue;ae=2}if((ct===2&&Kt===3||ct===4&&Kt===3)&&(L=W*2),(ct===3||ct===5)&&Kt===3)continue;let ne=ae*w,we=Ht+Kt*w+ne/2,bt=Ee+L/2,Fe=ne.toFixed(3)+"|"+L;T.has(Fe)||T.set(Fe,[ne-.2,L-.2,[]]),T.get(Fe)[2].push([we,bt]),M.push([qt,we,bt,ne,L])}}R+=W});let D=new Te;for(let[W,ut,ct]of T.values()){let Ht=new Dr(new qi(W,.16,ut,4,.07),U,ct.length);ct.forEach((St,Kt)=>Ht.setMatrixAt(Kt,D.makeTranslation(St[0],1.46,St[1]))),Ht.receiveShadow=!0,t.add(Ht)}let B=er(3340,1020,W=>{W.fillStyle="#fff",W.textBaseline="middle";for(let[ut,ct,Ht,St,Kt]of M){if(ut==="F12"||!ut)continue;let qt=(ct+d/2)*100,ae=(Ht-m+p/2)*100,L=ut.length===1&&!"\u25C0\u25B6".includes(ut);W.font=`${L?500:400} ${L?56:q(ut)}px Onest,sans-serif`;let Ee=/Tab|Caps/.test(ut)||ut==="Shift"&&ct<0||ut==="Ctrl"&&ct<0,ne=/Back|Enter/.test(ut)||ut==="Shift"&&ct>0;ut==="\u25B2\u25BC"?(W.textAlign="center",W.font="26px sans-serif",W.fillText("\u25B2",qt,ae-36),W.fillText("\u25BC",qt,ae+38)):Ee?(W.textAlign="left",W.fillText(ut,qt-St*50+34,ae)):ne?(W.textAlign="right",W.fillText(ut,qt+St*50-34,ae)):(W.textAlign="center",W.fillText(ut,qt,ae+3))}});function q(W){return/^F\d|Esc|Del/.test(W)?40:/Home|End|Pg/.test(W)?32:36}let z=new nn({map:B,transparent:!0,color:10132899,depthWrite:!1}),V=e(new Xe(d,p),z,1.5435,m);V.castShadow=V.receiveShadow=!1;let j=new He({color:1513499,roughness:.5,emissive:16730640,emissiveIntensity:0}),J=new xn;J.position.set(O[0],1.46,O[1]),J.add(new Ae(new qi(O[2],.16,O[3],4,.07),j));let X=e(new Xe(1.7,.85),new nn({transparent:!0,depthWrite:!1,map:er(256,128,W=>{W.fillStyle="#fff",W.font="500 62px Onest,sans-serif",W.textAlign="center",W.textBaseline="middle",W.fillText("F12",128,67)})}),.084,0,0,J);X.castShadow=!1;let lt=e(new Xe(O[2]+1.1,O[3]+1.1),new nn({transparent:!0,depthWrite:!1,blending:Xs,opacity:0,map:er(128,96,(W,ut,ct)=>{W.filter="blur(9px)",W.fillStyle="#ff5a1c",W.beginPath(),W.roundRect(22,22,ut-44,ct-44,8),W.fill()})}),-.07,0,0,J);lt.castShadow=!1,t.add(J);let Z=er(256,1536,(W,ut,ct)=>{W.fillStyle="#000";for(let Ht=0;Ht<ct/16;Ht++)for(let St=0;St<ut/16;St++)W.beginPath(),W.arc(St*16+(Ht%2?12:4),Ht*16+8,3.6,0,7),W.fill()});{Z.wrapS=Z.wrapT=is,Z.center.set(.5,.5),Z.rotation=Math.PI/2;let W=e(new Xe(29,1.5),new nn({map:Z,transparent:!0,opacity:.85,depthWrite:!1}),1.5035,m-p/2-1.35);{let ut=W.geometry.attributes.uv;ut.setXY(0,0,0),ut.setXY(1,0,3.2),ut.setXY(2,.95,0),ut.setXY(3,.95,3.2)}Z.rotation=0,W.castShadow=!1}let at=-c/2-.002,At=.72,Tt=(W,ut,ct,Ht)=>{let St=new xn;St.position.set(at,At,W),St.rotation.y=-Math.PI/2;let Kt=Sn(ut+.1,ct+.1,.06);Kt.holes.push(Sn(ut,ct,.035,0,0,Ai));let qt=new Ae(new wi(Kt),l);qt.position.z=.014;let ae=new Ae(new wi(Sn(ut,ct,.035)),new nn({color:328966}));if(ae.position.z=.012,St.add(qt,ae),Ht){let L=new Ae(new Xe(ut-.22,ct*.3),new He({color:1922744,roughness:.5}));L.position.set(0,ct*.12,.016),St.add(L);for(let Ee=0;Ee<4;Ee++){let ne=new Ae(new Xe(.1,.03),l);ne.position.set(-.33+Ee*.22,ct*0-.03,.017),St.add(ne)}}t.add(St)};Tt(1.5,1.26,.5,!0),Tt(4.1,1.26,.5,!0),Tt(-2.2,1.42,.44,!1);{let W=new Ae(new Yr(.19,.25,32),l),ut=new Ae(new rs(.19,32),new nn({color:328966}));for(let ct of[W,ut])ct.position.set(at-.012,At,6.3),ct.rotation.y=-Math.PI/2,t.add(ct)}for(let W=0;W<15;W++){let ut=new Ae(new Xe(.2,.74),new nn({color:263173}));ut.position.set(at-.008,At,-10.6+W*.4),ut.rotation.y=-Math.PI/2,t.add(ut)}let Zt=new Ae(new Bs(.46,.46,27,32).rotateZ(Math.PI/2),o);Zt.position.set(0,1.42,-12.2),Zt.castShadow=!0,t.add(Zt);let et=new xn;et.position.set(0,1.52,-12.2),t.add(et);let wt=23.7,Lt=wt/2+.25,Yt=(W,ut,ct,Ht)=>{let St=new Ae(W,ut);return St.position.set(0,ct,Ht),St.castShadow=St.receiveShadow=!0,et.add(St),St};Yt(po(Sn(c,wt,1.3),.5,.16,6),s,Lt,-.36),Yt(new wi(Sn(c-.3,wt-.3,1.18),20),new He({color:263173,roughness:.6}),Lt,.1425).castShadow=!1;let pt=34.4,Xt=21.5,ye=Lt+.58,jt=new wi(Sn(pt,Xt,.55),14);{let W=jt.attributes.position,ut=jt.attributes.uv;for(let ct=0;ct<W.count;ct++)ut.setXY(ct,W.getX(ct)/pt+.5,W.getY(ct)/Xt+.5)}let ce=Yt(jt,new nn({map:i,toneMapped:!1}),ye,.148);ce.castShadow=ce.receiveShadow=!1;let ue=Yt(new wi(Sn(c-.3,wt-.3,1.18),20),new ls({color:0,roughness:.07,metalness:0,ior:1.5,transparent:!0,blending:Xs,depthWrite:!1,envMapIntensity:.8}),Lt,.156);ue.castShadow=ue.receiveShadow=!1;let ft=Yt(new rs(.09,20),new He({color:1054764,roughness:.1}),Lt+wt/2-.42,.158);ft.castShadow=!1;let Rt=Yt(new Xe(3.4,.5),new nn({transparent:!0,depthWrite:!1,color:9212054,map:er(544,80,W=>{W.fillStyle="#fff",W.font="600 50px Onest,sans-serif",W.letterSpacing="9px",W.textAlign="center",W.textBaseline="middle",W.fillText("NEXORA",276,43)})}),.8,.158);return Rt.castShadow=!1,t.position.y=y,{lap:t,lid:et,f12:J,f12M:j,f12G:lt,f12p:O,legM:z,wellM:x,glass:ue,SW:pt,SH:Xt,sy:ye,sz:.148,hinge:[1.52+y,-12.2],port:[at,At+y,1.5],up:y}}var Ui=i=>document.querySelector(i),Hl=i=>[...document.querySelectorAll(i)],de=(i,t,e)=>new k(i,t,e),En=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Ge=(i,t,e)=>i+(t-i)*e,ms=i=>i*i*(3-2*i),be=(i,t,e)=>ms(En((i-t)/(e-t))),qv=matchMedia("(prefers-reduced-motion: reduce)").matches,mo=new URLSearchParams(location.search).has("still"),dd=Ui("#gl"),Zn;try{Zn=new Dl({canvas:dd,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch(i){throw document.documentElement.classList.add("flat"),i}var ir=Math.min(devicePixelRatio||1,1.6);Zn.setPixelRatio(ir);Zn.toneMapping=$r;Zn.toneMappingExposure=1.12;Zn.shadowMap.enabled=!0;Zn.shadowMap.type=cs;var Ki=new Cr,An=new un(32,1,.5,400);Ki.environmentIntensity=1;var Kv=new Ol().setDataType(Qe).loadAsync(jf).then(i=>{let t=i.image.data,e=i.image.width,n=i.image.height,s=t.length/(e*n);for(let o=0,a=0;a<e*n;a++,o+=s){let l=a/e/n,c=t[o]*.3+t[o+1]*.59+t[o+2]*.11,u=1+2.1*En((l-.52)*4),d=Math.min(c*u,7+c*.06)/Math.max(c,1e-4);for(let p=0;p<3;p++)t[o+p]=(c+(t[o+p]-c)*.14)*d*[.985,1,1.03][p]}i.mapping=fs;let r=new Zs(Zn);Ki.environment=r.fromEquirectangular(i).texture,i.dispose(),zl=!0}),wn=new Jr(16774378,1.5);wn.castShadow=!0;wn.shadow.mapSize.set(1024,1024);wn.shadow.radius=7;wn.shadow.bias=-8e-4;wn.shadow.normalBias=.04;Object.assign(wn.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:1,far:140});Ki.add(wn,wn.target);var pd={value:0},md={value:0},gd={value:new fe(16743467)},Ih={value:new fe(15221772)},Gl={value:0},Fi=3.9,We=new xn;Ki.add(We);var xd=new ls({color:16054009,roughness:.26,clearcoat:1,clearcoatRoughness:.12,metalness:0});xd.onBeforeCompile=i=>{Object.assign(i.uniforms,{uFill:pd,uT:md,uA:gd,uB:Ih,uSlosh:Gl}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vL;uniform float uFill,uT,uSlosh;uniform vec3 uA,uB;`).replace("#include <color_fragment>",`#include <color_fragment>
  float lv=mix(-${(Fi/2+.15).toFixed(3)},${(Fi/2+.15).toFixed(3)},uFill);float w=(sin(vL.x*3.1+uT*3.)*.07+vL.x*sin(uT*2.1)*.09)*uSlosh;float e=fwidth(vL.y)*1.2+.004;
  float f=smoothstep(lv+w+e,lv+w-e,vL.y);float f2=smoothstep(lv-w+.13+e,lv-w+.13-e,vL.y)*step(.005,uFill);vec3 oc=mix(uB,uA,clamp((vL.y+2.)/4.+vL.x*.12,0.,1.));diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(1.),uA,.55),f2*(1.-f));diffuseColor.rgb=mix(diffuseColor.rgb,oc,f*step(.005,uFill));`)};var vd=new Ae(new qi(2.1,Fi,.92,8,.4),xd);vd.castShadow=!0;We.add(vd);var Qv=new He({color:13883872,metalness:1,roughness:.24}),Md=new He({color:2106668,roughness:.6}),Lh=new Ae(new qi(1.24,1.5,.47,3,.05),Qv);Lh.position.y=Fi/2+.6;Lh.castShadow=!0;We.add(Lh);for(let i of[-.31,.31])for(let t of[-1,1]){let e=new Ae(new Bn(.25,.25,.02),Md);e.position.set(i,Fi/2+.78,t*.234),We.add(e)}{let i=new Ae(new Bn(1.08,.02,.33),Md);i.position.set(0,Fi/2+1.351,0),We.add(i);let t=new Ae(new Bn(1,.03,.13),new He({color:4161504,roughness:.5}));t.position.set(0,Fi/2+1.358,-.07),We.add(t)}var Ph=new He({color:16777215,emissive:16734748,emissiveIntensity:2}),Oh=new Ae(new Xr(.085,16,12),Ph);Oh.position.set(.72,Fi/2-.5,.43);Oh.scale.z=.5;We.add(Oh);var kl=document.createElement("canvas");kl.width=512;kl.height=256;var pn=kl.getContext("2d"),Vl=new Si(kl);Vl.colorSpace=Ke;Vl.anisotropy=8;var yd=new Ae(new Xe(1.72,.86),new nn({map:Vl,transparent:!0,toneMapped:!1}));yd.position.set(0,-.95,.463);We.add(yd);var Fh="";function Zv(i,t){let e=i+t;e!==Fh&&(Fh=e,pn.clearRect(0,0,512,256),pn.fillStyle=t,pn.textAlign="center",pn.textBaseline="middle",pn.font=`500 ${i==="\u2713"?190:i.length>5?104:150}px Onest,sans-serif`,i==="\u2713"?(pn.strokeStyle=t,pn.lineWidth=26,pn.lineCap=pn.lineJoin="round",pn.beginPath(),pn.moveTo(180,134),pn.lineTo(238,188),pn.lineTo(340,76),pn.stroke()):pn.fillText(i,256,134),Vl.needsUpdate=!0)}var Wl=document.createElement("canvas");Wl.width=1600;Wl.height=1e3;var ot=Wl.getContext("2d"),cr=new Si(Wl);cr.colorSpace=Ke;cr.anisotropy=8;cr.generateMipmaps=!1;cr.minFilter=Oe;var tn=Jf(cr),{lap:or,lid:jv,SW:wh,SH:Jv}=tn;Ki.add(or);var[$v,Uh,Dh]=tn.port,So=new Ae(new Xe(260,260),new qr({opacity:.16,color:1777703}));So.rotation.x=-Math.PI/2;So.position.y=0;{let i=document.createElement("canvas");i.width=512,i.height=400;let t=i.getContext("2d");t.fillStyle="#10141a";for(let[s,r,o]of[[34,.34,92],[14,.4,100],[5,.5,106]])t.filter=`blur(${s}px)`,t.globalAlpha=r,t.beginPath(),t.roundRect(o,o*.86,512-o*2,400-o*1.72,26),t.fill();let e=new Si(i);e.colorSpace=Ke;let n=new Ae(new Xe(56.7,45),new nn({map:e,transparent:!0,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.y=.02-tn.up,or.add(n)}So.receiveShadow=!0;Ki.add(So);var $e=(i,t,e,n,s="#1b2027",r=400,o="left")=>{ot.font=`${r} ${n}px Onest,sans-serif`,ot.fillStyle=s,ot.textAlign=o,ot.textBaseline="middle",ot.fillText(i,t,e)},mn=(i,t,e,n,s,r)=>{ot.beginPath(),ot.roundRect(i,t,e,n,s),ot.fillStyle=r,ot.fill()};function tM(i,t,e,n,s,r){ot.save(),ot.translate(i,t),ot.rotate(.157),ot.scale(e,e);let o=ot.createLinearGradient(-30,0,30,0);if(o.addColorStop(0,"#aeb6c1"),o.addColorStop(.3,"#f6f8fa"),o.addColorStop(1,"#98a1ad"),mn(-30,-131,60,64,4,o),mn(-19,-115,13,13,2,"#3a424d"),mn(6,-115,13,13,2,"#3a424d"),o=ot.createLinearGradient(-47,0,47,0),o.addColorStop(0,"#e1e5ea"),o.addColorStop(.25,"#fff"),o.addColorStop(1,"#c0c7d0"),mn(-47,-79,94,158,23,o),n>.004){ot.save(),ot.beginPath(),ot.roundRect(-47,-79,94,158,23),ot.clip();let a=79-160*n;o=ot.createLinearGradient(-47,a,47,79),o.addColorStop(0,"#ff9a4d"),o.addColorStop(1,"#ee4f17"),ot.fillStyle=o,ot.beginPath(),ot.moveTo(-50,90);for(let l=-50;l<=50;l+=5)ot.lineTo(l,a-l*.158+(r?Math.sin(l/17+s*5)*3:0));ot.lineTo(50,90),ot.fill(),ot.restore()}mn(-38,-65,8,128,4,"#ffffff88"),ot.fillStyle=n>.9?"#fff":"#ee4f17",ot.beginPath(),ot.arc(27,-60,4,0,7),ot.fill(),ot.restore()}function eM(i,t,e,n=1){ot.save(),ot.globalAlpha=n,ot.translate(i,t),ot.scale(e,e),ot.shadowColor="#1b202740",ot.shadowBlur=24,ot.shadowOffsetY=10,ot.beginPath(),ot.moveTo(-42,-54),ot.lineTo(18,-54),ot.lineTo(42,-30),ot.lineTo(42,54),ot.lineTo(-42,54),ot.closePath(),ot.fillStyle="#fff",ot.fill(),ot.shadowColor="transparent",ot.beginPath(),ot.moveTo(18,-54),ot.lineTo(18,-30),ot.lineTo(42,-30),ot.fillStyle="#d5dae1",ot.fill(),ot.fillStyle="#ee4f17",ot.beginPath(),ot.arc(0,8,22,0,7),ot.fill(),ot.fillStyle="#fff",ot.beginPath(),ot.arc(0,8,7,0,7),ot.fill(),ot.restore()}function nM(i,t,e){ot.save(),ot.translate(i,t),ot.scale(e?1.75:2,e?1.75:2),ot.beginPath();for(let[n,s]of[[0,0],[0,17],[4,13.2],[6.8,19.4],[9.4,18.2],[6.7,12.2],[12,12]])ot.lineTo(n,s);ot.closePath(),ot.fillStyle="#fff",ot.strokeStyle="#1b2027",ot.lineWidth=1.4,ot.lineJoin="round",ot.shadowColor="#0006",ot.shadowBlur=5,ot.fill(),ot.shadowColor="transparent",ot.stroke(),ot.restore()}var ke=713,Ve=136,$f=1.5;function iM(i,t){let e=be(i,.345,.375),n=be(i,.775,.785);if(ot.fillStyle="#07090c",ot.fillRect(0,0,1600,1e3),!(e<=0)){if(ot.globalAlpha=e,n<1){let s=ot.createLinearGradient(0,0,1600,1e3);s.addColorStop(0,"#ffe9dc"),s.addColorStop(.5,"#f3d9d6"),s.addColorStop(1,"#c9d4ea"),ot.fillStyle=s,ot.fillRect(0,0,1600,1e3),ot.fillStyle="#ffffff40";for(let[w,I,_]of[[1330,210,330],[190,860,380]])ot.beginPath(),ot.arc(w,I,_,0,7),ot.fill();mn(0,944,1600,56,0,"#ffffffb0");for(let w=0;w<5;w++)mn(690+w*46,957,30,30,8,["#1b2027","#ee4f17","#5b5ff0","#14803f","#1668e8"][w]);$e("10:24",1560,972,22,"#1b2027",500,"right");let r=be(i,.38,.41),o=be(i,.475,.525),a=i>.53,l=i>.59,c=En((i-.645)/.105),u=c>0&&c<1,d=c>=1;ot.save(),ot.globalAlpha=e*r,ot.translate(0,(1-r)*60),ot.shadowColor="#1b202755",ot.shadowBlur=70,ot.shadowOffsetY=30,mn(ke,Ve,330*$f,474*$f,26,"#f4f6f9"),ot.shadowColor="transparent",$e("BootStiq",ke+28,Ve+36,25,"#1b2027",600);for(let w=0;w<3;w++)ot.fillStyle="#5f6975",ot.fillRect(ke+366,Ve+28+w*7,17,2);ot.fillRect(ke+412,Ve+36,16,2),$e("\xD7",ke+460,Ve+35,30,"#5f6975",400,"center");let p=be(i,.505,.525)*(1-be(i,.53,.54));p>0&&(ot.strokeStyle=`rgba(238,79,23,${p})`,ot.lineWidth=3,ot.setLineDash([12,9]),ot.beginPath(),ot.roundRect(ke+40,Ve+70,415,330,24),ot.stroke(),ot.setLineDash([])),tM(ke+247,Ve+275,1.42,u||d?c:a&&l?.1:0,t,u),u&&$e(Math.floor(c*100)+"%",ke+238,Ve+(c>.35?338:250),36,c>.35?"#fff":"#1b2027",500,"center"),d&&(ot.strokeStyle="#fff",ot.lineWidth=9,ot.lineCap=ot.lineJoin="round",ot.beginPath(),ot.moveTo(ke+222,Ve+285),ot.lineTo(ke+240,Ve+304),ot.lineTo(ke+276,Ve+262),ot.stroke()),$e(d?"USB Is Ready":u?"Writing":a?"Windows 11":"Drop an ISO Here",ke+247,Ve+456,29,"#1b2027",500,"center"),$e(d?"Start a computer from it to install":u?"Keep the drive plugged in":l?"Your USB, 32 GB":"Choose a USB drive",ke+247,Ve+502,20,"#5f6975",400,"center"),mn(ke+30,Ve+558,435,69,35,"#1b2027"),$e(d?"Done":u?"Cancel":a&&l?"Make It Bootable":a?"Choose a Drive":"Choose Image",ke+247,Ve+593,23,"#fff",500,"center"),$e(u||d?"Details":"Options",ke+247,Ve+664,20,"#bf3a08",500,"center");let m=be(i,.55,.565)*(1-be(i,.595,.605));m>0&&(ot.globalAlpha=e*m,ot.shadowColor="#1b202744",ot.shadowBlur=40,ot.shadowOffsetY=14,mn(ke+40,Ve+522,415,86,18,"#fff"),ot.shadowColor="transparent",mn(ke+50,Ve+532,395,66,13,i>.58?"#fde3d8":"#f3f5f8"),$e("Your USB",ke+72,Ve+555,21,"#1b2027",500),$e("Drive E:",ke+72,Ve+580,17,"#5f6975"),$e("32 GB",ke+425,Ve+566,21,"#1b2027",500,"right"),ot.globalAlpha=e*r),ot.restore();let y=Ge(600,960,o),A=Ge(235,385,o)-Math.sin(o*Math.PI)*90;a||(eM(y,A,1+p*.12,e*r),o<.02&&$e("Windows.iso",600,315,20,"#1b2027",500,"center"));let x=[[.42,520,480],[.47,615,250],[.525,975,400],[.548,960,620],[.575,1010,690],[.62,1040,715],[.66,1330,620]],v=x[0].slice(1);for(let w=1;w<x.length;w++)if(i>x[w-1][0]){let I=be(i,x[w-1][0],x[w][0]);v=[Ge(x[w-1][1],x[w][1],I),Ge(x[w-1][2],x[w][2],I)]}r>.5&&i<.7&&nM(v[0],v[1],Math.abs(i-.55)<.006||Math.abs(i-.585)<.007||Math.abs(i-.632)<.01||o>0&&o<1)}if(n>0&&(ot.globalAlpha=n,ot.fillStyle="#07090c",ot.fillRect(0,0,1600,1e3),i>.845)){let s=be(i,.905,.925);if(s<1){ot.globalAlpha=1-s,$e("Boot Menu",1e3,330,46,"#fff",500,"center");let r=i>.875;[["Internal Disk",0],["Your USB, 32 GB",1]].forEach(([o,a])=>{let l=a===1===r;mn(700,410+a*92,600,76,16,l?"#ee4f17":"#1b2027"),$e(o,740,448+a*92,28,"#fff",500)}),$e("Use the arrow keys, then press Enter",1e3,650,24,"#a5adb8",400,"center")}if(s>0){ot.globalAlpha=s;let r=ot.createLinearGradient(0,0,1600,1e3);r.addColorStop(0,"#1a3f7a"),r.addColorStop(1,"#5b3f8f"),ot.fillStyle=r,ot.fillRect(0,0,1600,1e3),mn(600,210,800,560,16,"#fff"),$e("Windows Setup",655,290,40,"#1b2027",500),["Language to install","Time and currency format","Keyboard or input method"].forEach((o,a)=>{$e(o,655,385+a*84,23,"#5f6975"),mn(985,358+a*84,360,54,8,"#f0f2f5"),$e(a<2?"English (United States)":"US",1007,386+a*84,22)}),mn(1195,680,150,56,10,"#1668e8"),$e("Next",1270,709,24,"#fff",500,"center")}}ot.globalAlpha=1}}var _h=de(0,70,0),td=de($v-Fi/2-.06,Uh,Dh),go=new ln().setFromRotationMatrix(new Te().makeBasis(de(0,0,1),de(1,0,0),de(0,1,0))),sr=(i,t,e)=>new ln().setFromEuler(new On(i,t,e,"YXZ")),sM=[[0,_h,sr(.05,-.35,-.16)],[.06,_h,sr(-.25,.7,-.1)],[.13,_h,sr(.55,2.6,.35)],[.24,de(-37,17,9),sr(.3,5.2,-.8)],[.29,de(-31.5,4.2,3),go],[.31,de(-26.5,Uh,Dh),go],[.345,td,go],[.945,td,go],[.97,de(-30,Uh+1,Dh),go],[1,de(-24,24,14),sr(.2,6.6,-.5)]],Sd=1,Ii=i=>i*Sd,rM=i=>Ge(Math.PI/2*.995,-.27,be(i,.17,.285));function nr(i){let e=de(0,tn.hinge[0]+Math.cos(-.27)*tn.sy,tn.hinge[1]+Math.sin(-.27)*tn.sy),n=de(0,-Math.sin(-.27),Math.cos(-.27)),s=Math.tan(An.fov*Math.PI/360),r=innerWidth<820,o=Math.max(Jv/2/s,0)*i;return An.aspect>1.6&&(o=Math.min(o,wh/2/(s*An.aspect)*.985)),r&&(o=wh*.172*(i>1?i*1.3:1.08)/(s*An.aspect),e.x+=160/1600*wh),[e.clone().addScaledVector(n,o),e]}function oM(){let i=innerWidth<820,t=i?0:1,e=s=>Ii(s)*(i?1.52:1),n=(s,r,o,a)=>[s,o,a,i?0:r];return[n(0,0,de(-3.6*t,70.3-(i?2.6:0),Ii(15)),de(-3.6*t,70.3-(i?2.6:0),0)),n(.06,0,de(-5.5*t,72,Ii(14)),de(-2.8*t,70.3,0)),n(.13,0,de(7,74.5,Ii(9.2)),de(-1.1*t,70.6,0)),n(.24,.2,de(-54,25,e(54)),de(-10,7,0)),n(.31,.2,de(-39,8.6,Ii(20)),de(-21.6,2.2,1)),n(.35,.2,de(-35,7.6,Ii(19)),de(-19.5,2.2,1)),n(.42,0,de(-6,21,e(61)),de(0,9,-2)),n(.47,0,...nr(.86)),n(.53,0,...nr(.82)),n(.62,0,...nr(.8)),n(.655,0,...nr(.86)),n(.71,-.29,de(-50,18,e(51)),de(-10,6,-2)),n(.76,-.31,de(-45,14,e(50)),de(-13,5,0)),n(.8,.2,de(5,13,6),de(tn.f12p[0],2.2,tn.f12p[1])),n(.83,.2,i?de(tn.f12p[0]-.6,13,1):de(tn.f12p[0]-2.2,8,-1.8),de(tn.f12p[0],2.2,tn.f12p[1])),n(.872,0,...nr(i?1.25:.84)),n(.935,0,...nr(i?1.6:.82)),n(.968,-.25,de(-36,14,e(60)),de(-8,6,0)),n(1,-.1,de(-24,26,Ii(46)),de(-20,22,10))]}var Ed=[],xo=de(0,0,0),bh=de(0,0,0),ed=new ln,nd=(i,t,e)=>{let n=0;for(;n<i.length-2&&t>=i[n+1][0];)n++;e(i[Math.max(0,n-1)],i[n],i[n+1],i[Math.min(i.length-1,n+2)],En((t-i[n][0])/(i[n+1][0]-i[n][0])))},Th=(i,t,e,n,s,r,o)=>{let a=ms(s)*.55+s*.45;o.set(0,0,0);let l=2*a**3-3*a*a+1,c=-2*a**3+3*a*a,u=a**3-2*a*a+a,d=a**3-a*a,p=e[0]-t[0],m=Math.min(1,p/Math.max(1e-4,e[0]-i[0]))*.7,y=Math.min(1,p/Math.max(1e-4,n[0]-t[0]))*.7;for(let A of["x","y","z"])o[A]=l*t[r][A]+c*e[r][A]+u*m*(e[r][A]-i[r][A])+d*y*(n[r][A]-t[r][A]);return o},aM=[[16743467,15089416],[5019391,1202646],[3521901,1078330],[10585343,5199334]].map(i=>i.map(t=>new fe(t))),Ad=0,id=[[.45,.4,.55],[-.5,5.95,.85],[.3,12.95,1],[-.3,18.6,.2],[.45,25.45,.7],[-.4,31.1,0],[.25,37.95,.6],[-.12,43.8,1]],lM=Ui("#film"),wd=Ui("#looks"),cM=Ui("#features"),hM=Ui("#get"),uM=Ui("#get h2"),fM=Ui("#keys"),dM=Hl("#features li"),pM=Hl("#film .cap"),mM=Ui("#bar"),gM=Ui("#hero"),ar=document.documentElement,Pi=1,qe=1,hn={};function Yl(){Pi=innerWidth,qe=innerHeight,Zn.setSize(Pi,qe,!1),An.aspect=Pi/qe,An.updateProjectionMatrix(),Sd=An.aspect<1.25?1+(1.25-An.aspect)*1.15:1,Ed=oM();let i=t=>{let e=t.getBoundingClientRect();return[e.top+scrollY,e.height]};hn={film:i(lM),looks:i(wd),feats:i(cM),dl:i(hM)},zl=!0}var zl=!0,_d=0,bd=0,vo=0,Mo=0,rr=0,yo=0,lr=null,Ci=0,sd=-1,Nh="",rd=0;addEventListener("pointermove",i=>{_d=i.clientX/innerWidth-.5,bd=i.clientY/innerHeight-.5,lr!==null&&(yo=(i.clientX-lr)*.009,rr+=yo,lr=i.clientX)},{passive:!0});gM.addEventListener("pointerdown",i=>{i.pointerType==="mouse"&&!i.target.closest("a,button")&&(lr=i.clientX,ar.classList.add("grab"))});addEventListener("pointerup",()=>{lr=null,ar.classList.remove("grab")});var od=0,ad=de(0,0,0),ld=de(0,0,0),cd=de(0,0,0),hd=new ln,k1=new ln,ud=-1,Bl=0;function Td(i){requestAnimationFrame(Td);let t=scrollY,e=mo?window.__t||1.2:i/1e3,n=hn.film[0]+hn.film[1]-qe,s=t/n;Ci=mo||qv||Ci===0&&s>.02?s:Ci+(s-Ci)*.11,Math.abs(s-Ci)<1e-5&&(Ci=s);let r=En(Ci),o=Ci>1;{let I=fM.getBoundingClientRect(),_=I.top<40&&I.bottom>40;_!==fd&&(fd=_,ar.classList.toggle("kd",_))}if(document.hidden)return;let a=t>hn.feats[0]+hn.feats[1]&&t+qe<hn.dl[0];if(dd.style.visibility=a?"hidden":"",a)return;vo+=(_d-vo)*.06,Mo+=(bd-Mo)*.06,lr===null&&(rr+=yo,yo*=.95,Math.abs(yo)<4e-4&&(rr+=(Math.round(rr/(Math.PI*2))*Math.PI*2-rr)*.03)),md.value=e,nd(sM,r,(I,_,U,T,M)=>{Th(I,_,U,T,M,1,We.position),We.quaternion.copy(_[2]).slerp(U[2],ms(M))}),nd(Ed,r,(I,_,U,T,M)=>{Th(I,_,U,T,M,1,xo),Th(I,_,U,T,M,2,bh),od=Ge(_[3],U[3],ms(M))});let l=1-be(r,.2,.28);l>0&&(We.position.y+=Math.sin(e*1.1)*.16*l,ed.setFromEuler(new On(Mo*.5*l,rr+vo*.9*l,0)),We.quaternion.premultiply(ed));let c=En((r-.645)/.105),u=r<.3?Ge(.38,.06,be(r,.04,.16)):r<.6?.06:Ge(.06,1,c),d=r<.3||c>0&&c<1?1:.15,p=0,m=r<.05?"38%":c>0&&c<1?Math.floor(c*100)+"%":c>=1?"\u2713":"BootStiq";if(xo.x+=vo*1.6*(1-be(r,.43,.47)*(1-be(r,.94,.97))),xo.y-=Mo*1.1*(r>.43&&r<.94?0:1),or.visible=So.visible=r>.15&&Ci<1.12,jv.rotation.x=rM(r),o){let I=En((t-n)/(qe*.9)),_=ms(I),U=Pi<820,T=t+qe*.5;ad.set(0,70,Ii(17)),ld.set(0,70,0);let M=U?3.2:9.6,R=0,O=1,D=.3,B=6.6;u=1,d=.5,m="BootStiq";let q=En((T-hn.looks[0])/hn.looks[1]),z=(t-hn.feats[0])/Math.max(1,hn.feats[1]-qe);B+=e*.25,p=Ad;let V=Math.tan(An.fov*Math.PI/360)*Ii(17),j=V*An.aspect;M=j*(U?.72:.78),R=Ge(-V*.2,V*.5,q);let J=be(t,hn.feats[0]-qe*.75,hn.feats[0]-qe*.05)*(1-be(z,1,1.12));if(J>0){let lt=En(z,0,.9999)*8,Z=Math.floor(lt),at=ms(En((lt-Z-.55)/.45)),At=id[Z],Tt=id[Math.min(7,Z+1)];M=Ge(M,j*(U?.42:.48),J),R=Ge(R,U?V*.5:0,J)+Math.sin(at*Math.PI)*.5,D=Ge(D,Ge(At[0],Tt[0],at),J),B=Ge(B%6.283,Ge(At[1],Tt[1],at)+Math.sin(e*.6)*.12,J),u=Ge(1,Ge(At[2],Tt[2],at),J),d=1,O=U?.74:1.14,J>.5&&(p=0,m=Z===3?"8 GB":Z===5?"Empty":Z===7?"\u2713":"BootStiq"),O=Ge(1,O,J)}let X=be(t+qe,hn.dl[0],hn.dl[0]+qe*.9);if(X>0){let lt=qe/(2*V),Z=uM.getBoundingClientRect().top;O=En((Z-110)/(5.9*lt),.34,U?.8:1.05),M=0;let at=Z-24-2.05*O*lt;R=Ge(V*1.6,V*(1-2*at/qe),X),D=Ge(1.8,.16,X),B=Ge(4,0,X)+vo*.8,u=X,m=X>.97?"\u2713":"BootStiq",p=0}cd.set(M,70+R+Math.sin(e)*.12,0),hd.copy(We.quaternion),We.position.lerp(cd,_),We.quaternion.copy(hd.slerp(sr(.1+Mo*.3,B,-D),_)),We.scale.setScalar(Ge(1,O,_)),xo.lerp(ad,_),bh.lerp(ld,_)}else We.scale.setScalar(1);pd.value=u,Gl.value+=(d-Gl.value)*.1,mo&&(Gl.value=d);for(let[I,_]of[[gd,0],[Ih,1]])I.value.lerp(aM[p][_],mo?1:.08);Ph.emissive.copy(Ih.value),Ph.emissiveIntensity=c>0&&c<1?1+4*Math.abs(Math.sin(e*9)):r>.34?3:1.4,Zv(m,u>.42||m==="38%"?"#ffffff":"#4a535f");let y=be(r,.79,.815)*(1-be(r,.85,.87)),A=r>.815&&r<.845?Math.max(0,Math.sin((r-.815)*420)):0,x=be(r,.775,.795)*(1-be(r,.94,.96));if(tn.f12M.emissiveIntensity=y*.8,tn.f12G.material.opacity=y,tn.f12.position.y=1.46-A*.07,tn.legM.color.setScalar(.33+x*.67),tn.wellM.emissiveIntensity=x*.1,Ki.environmentIntensity=1-x*.72,wn.intensity=1.5*(1-x*.85),tn.glass.material.opacity=Ge(.1,.3,1-be(r,.345,.375))-.085*be(r,.43,.47)*(1-be(r,.655,.7))-.085*be(r,.85,.87)*(1-be(r,.935,.96)),wn.position.set(We.position.x*.4+18,We.position.y+40,26),wn.target.position.set(We.position.x*.4,or.visible?0:We.position.y,0),or.visible&&(wn.position.set(-16,46,26),wn.target.position.set(0,0,0)),or.visible){let I=c>0&&c<1,_=r.toFixed(4)+(I?e.toFixed(2):"");_!==Nh&&(Nh=_,iM(r,e),cr.needsUpdate=!0)}{let I=o?1-ms(En((t-n)/(qe*.9))):1,_=Pi<820;An.setViewOffset(Pi,qe,-od*Pi*I,_?.15*qe*I*be(r,.03,.07):0,Pi,qe)}if(An.position.copy(xo),An.lookAt(bh),Zn.render(Ki,An),sd!==r||zl){sd=r,zl=!1;for(let _ of pM){let[U,T]=_.dataset.at.split(",").map(Number),M=U<0?1-be(r,T-.018,T):be(r,U,U+.014)*(1-be(r,T-.012,T));_.style.opacity=M,_.style.transform=`translate3d(0,${(1-M)*(r<(U+T)/2?34:-34)}px,0)`,_.style.visibility=M<.01?"hidden":"visible"}mM.style.transform=`scaleX(${r})`;let I=be(r,.77,.79)*(1-be(r,.945,.965));ar.style.setProperty("--n",I),ar.classList.toggle("night",I>.5)}let v=(t-hn.feats[0])/Math.max(1,hn.feats[1]-qe),w=En(Math.floor(En(v,0,.9999)*8+.22),0,7);if(w!==ud&&(ud=w,dM.forEach((I,_)=>{I.classList.toggle("on",_===w),I.classList.toggle("past",_<w)})),!mo&&Rh){let I=i-Rh;I<200&&(Bl=Bl*.95+I*.05),Bl>27&&++rd>40&&ir>.75&&(ir=Math.max(.75,ir*.82),Zn.setPixelRatio(ir),Zn.setSize(Pi,qe,!1),rd=0,Bl=16,ir<1&&(wn.castShadow=!1))}Rh=i}var Rh=0,fd=!1,Ch=Hl("#looks [role=tab]"),xM=Hl("#looks .sg>div");Ch.forEach((i,t)=>{i.onclick=()=>{Ad=t,wd.dataset.l=t,Ch.forEach((e,n)=>{e.setAttribute("aria-selected",t===n),e.tabIndex=t===n?0:-1}),xM.forEach((e,n)=>{e.classList.toggle("on",t===n),e.classList.toggle("l",n<t)})},i.onkeydown=e=>{let n=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(n){let s=Ch[(t+n+4)%4];s.focus(),s.click()}}});Promise.all([document.fonts.load("500 20px Onest"),document.fonts.ready,Kv]).then(()=>{Fh="",Nh="",Yl(),requestAnimationFrame(Td),ar.classList.add("ok")});addEventListener("resize",Yl);addEventListener("load",Yl);new ResizeObserver(Yl).observe(document.body);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.4
  *)
*/
