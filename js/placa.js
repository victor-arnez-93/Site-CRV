(()=>{var Gc=0,uo=1,Wc=2;var vc=1,Xc=2,nn=3,An=0,ye=1,sn=2,Sn=0,hi=1,ki=2,fo=3,po=4,Yc=5,Bn=100,Zc=101,Qc=102,qc=103,Jc=104,Kc=200,jc=201,$c=202,tl=203,Dr=204,Ur=205,el=206,nl=207,il=208,sl=209,rl=210,al=211,ol=212,cl=213,ll=214,Lr=0,Nr=1,Fr=2,pi=3,Br=4,Or=5,zr=6,Vr=7,yc=0,hl=1,ul=2,bn=0,dl=1,fl=2,pl=3,Qa=4,ml=5,gl=6,xl=7;var Mc=300,mi=301,gi=302,kr=303,Hr=304,Js=306,Hi=1e3,Vn=1001,Gr=1002,Pe=1003,vl=1004;var ts=1005;var Ze=1006,tr=1007;var kn=1008;var cn=1009,Sc=1010,bc=1011,Gi=1012,qa=1013,Hn=1014,Qe=1015,Qi=1016,Ja=1017,Ka=1018,xi=1020,Ac=35902,_c=1021,wc=1022,ke=1023,Ec=1024,Tc=1025,ui=1026,vi=1027,ja=1028,$a=1029,Cc=1030,to=1031;var eo=1033,As=33776,_s=33777,ws=33778,Es=33779,Wr=35840,Xr=35841,Yr=35842,Zr=35843,Qr=36196,qr=37492,Jr=37496,Kr=37808,jr=37809,$r=37810,ta=37811,ea=37812,na=37813,ia=37814,sa=37815,ra=37816,aa=37817,oa=37818,ca=37819,la=37820,ha=37821,Ts=36492,ua=36494,da=36495,Rc=36283,fa=36284,pa=36285,ma=36286;var Cs=2300,ga=2301,er=2302,mo=2400,go=2401,xo=2402;var yl=3200,Ml=3201;var Ic=0,Sl=1,Mn="",Se="srgb",wi="srgb-linear",Ks="linear",jt="srgb";var Qn=7680;var vo=519,bl=512,Al=513,_l=514,Pc=515,wl=516,El=517,Tl=518,Cl=519,yo=35044;var Mo="300 es",rn=2e3,Rs=2001,_n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nr=Math.PI/180,xa=180/Math.PI;function qi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ge[i&255]+ge[i>>8&255]+ge[i>>16&255]+ge[i>>24&255]+"-"+ge[t&255]+ge[t>>8&255]+"-"+ge[t>>16&15|64]+ge[t>>24&255]+"-"+ge[e&63|128]+ge[e>>8&255]+"-"+ge[e>>16&255]+ge[e>>24&255]+ge[n&255]+ge[n>>8&255]+ge[n>>16&255]+ge[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function Rl(i,t){return(i%t+t)%t}function ir(i,t,e){return(1-e)*i+e*t}function Ii(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ht=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ft=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],f=n[7],d=n[2],m=n[5],g=n[8],y=s[0],p=s[3],h=s[6],w=s[1],_=s[4],S=s[7],O=s[2],T=s[5],C=s[8];return r[0]=a*y+o*w+c*O,r[3]=a*p+o*_+c*T,r[6]=a*h+o*S+c*C,r[1]=l*y+u*w+f*O,r[4]=l*p+u*_+f*T,r[7]=l*h+u*S+f*C,r[2]=d*y+m*w+g*O,r[5]=d*p+m*_+g*T,r[8]=d*h+m*S+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],f=u*a-o*l,d=o*c-u*r,m=l*r-a*c,g=e*f+n*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=f*y,t[1]=(s*l-u*n)*y,t[2]=(o*n-s*a)*y,t[3]=d*y,t[4]=(u*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=m*y,t[7]=(n*c-l*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(sr.makeScale(t,e)),this}rotate(t){return this.premultiply(sr.makeRotation(-t)),this}translate(t,e){return this.premultiply(sr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sr=new Ft;function Dc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Is(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Il(){let i=Is("canvas");return i.style.display="block",i}var So={};function Oi(i){i in So||(So[i]=!0,console.warn(i))}function Pl(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Dl(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ul(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Wt={enabled:!0,workingColorSpace:wi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===jt&&(i.r=on(i.r),i.g=on(i.g),i.b=on(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===jt&&(i.r=di(i.r),i.g=di(i.g),i.b=di(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Mn?Ks:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function on(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function di(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bo=[.64,.33,.3,.6,.15,.06],Ao=[.2126,.7152,.0722],_o=[.3127,.329],wo=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eo=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Wt.define({[wi]:{primaries:bo,whitePoint:_o,transfer:Ks,toXYZ:wo,fromXYZ:Eo,luminanceCoefficients:Ao,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:bo,whitePoint:_o,transfer:jt,toXYZ:wo,fromXYZ:Eo,luminanceCoefficients:Ao,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}});var qn,va=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{qn===void 0&&(qn=Is("canvas")),qn.width=t.width,qn.height=t.height;let n=qn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=qn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Is("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=on(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(on(e[n]/255)*255):e[n]=on(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ll=0,Ps=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ll++}),this.uuid=qi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(rr(s[a].image)):r.push(rr(s[a]))}else r=rr(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function rr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?va.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Nl=0,we=class i extends _n{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Vn,s=Vn,r=Ze,a=kn,o=ke,c=cn,l=i.DEFAULT_ANISOTROPY,u=Mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nl++}),this.uuid=qi(),this.name="",this.source=new Ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hi:t.x=t.x-Math.floor(t.x);break;case Vn:t.x=t.x<0?0:1;break;case Gr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hi:t.y=t.y-Math.floor(t.y);break;case Vn:t.y=t.y<0?0:1;break;case Gr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};we.DEFAULT_IMAGE=null;we.DEFAULT_MAPPING=Mc;we.DEFAULT_ANISOTROPY=1;var $t=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],f=c[8],d=c[1],m=c[5],g=c[9],y=c[2],p=c[6],h=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+y)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,S=(m+1)/2,O=(h+1)/2,T=(u+d)/4,C=(f+y)/4,U=(g+p)/4;return _>S&&_>O?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=C/n):S>O?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=T/s,r=U/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=C/r,s=U/r),this.set(n,s,r,e),this}let w=Math.sqrt((p-g)*(p-g)+(f-y)*(f-y)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(f-y)/w,this.z=(d-u)/w,this.w=Math.acos((l+m+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ya=class extends _n{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new $t(0,0,t,e),this.scissorTest=!1,this.viewport=new $t(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new we(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ps(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends ya{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ds=class extends we{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ma=class extends we{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],d=r[a+0],m=r[a+1],g=r[a+2],y=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=m,t[e+2]=g,t[e+3]=y;return}if(f!==y||c!==d||l!==m||u!==g){let p=1-o,h=c*d+l*m+u*g+f*y,w=h>=0?1:-1,_=1-h*h;if(_>Number.EPSILON){let O=Math.sqrt(_),T=Math.atan2(O,h*w);p=Math.sin(p*T)/O,o=Math.sin(o*T)/O}let S=o*w;if(c=c*p+d*S,l=l*p+m*S,u=u*p+g*S,f=f*p+y*S,p===1-o){let O=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=O,l*=O,u*=O,f*=O}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[a],d=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+u*f+c*m-l*d,t[e+1]=c*g+u*d+l*f-o*m,t[e+2]=l*g+u*m+o*d-c*f,t[e+3]=u*g-o*f-c*d-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),f=o(r/2),d=c(n/2),m=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*u*f+l*m*g,this._y=l*m*f-d*u*g,this._z=l*u*g+d*m*f,this._w=l*u*f-d*m*g;break;case"YXZ":this._x=d*u*f+l*m*g,this._y=l*m*f-d*u*g,this._z=l*u*g-d*m*f,this._w=l*u*f+d*m*g;break;case"ZXY":this._x=d*u*f-l*m*g,this._y=l*m*f+d*u*g,this._z=l*u*g+d*m*f,this._w=l*u*f-d*m*g;break;case"ZYX":this._x=d*u*f-l*m*g,this._y=l*m*f+d*u*g,this._z=l*u*g-d*m*f,this._w=l*u*f+d*m*g;break;case"YZX":this._x=d*u*f+l*m*g,this._y=l*m*f+d*u*g,this._z=l*u*g-d*m*f,this._w=l*u*f-d*m*g;break;case"XZY":this._x=d*u*f-l*m*g,this._y=l*m*f-d*u*g,this._z=l*u*g+d*m*f,this._w=l*u*f+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],f=e[10],d=n+o+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(u-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),f=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(To.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(To.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*u,this.y=n+c*u+o*l-r*f,this.z=s+c*f+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ar.copy(this).projectOnVector(t),this.sub(ar)}reflect(t){return this.sub(ar.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ar=new L,To=new wn,hn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Be.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Be.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Be.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Be):Be.fromBufferAttribute(r,a),Be.applyMatrix4(t.matrixWorld),this.expandByPoint(Be);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),es.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),es.copy(n.boundingBox)),es.applyMatrix4(t.matrixWorld),this.union(es)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Be),Be.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pi),ns.subVectors(this.max,Pi),Jn.subVectors(t.a,Pi),Kn.subVectors(t.b,Pi),jn.subVectors(t.c,Pi),pn.subVectors(Kn,Jn),mn.subVectors(jn,Kn),In.subVectors(Jn,jn);let e=[0,-pn.z,pn.y,0,-mn.z,mn.y,0,-In.z,In.y,pn.z,0,-pn.x,mn.z,0,-mn.x,In.z,0,-In.x,-pn.y,pn.x,0,-mn.y,mn.x,0,-In.y,In.x,0];return!or(e,Jn,Kn,jn,ns)||(e=[1,0,0,0,1,0,0,0,1],!or(e,Jn,Kn,jn,ns))?!1:(is.crossVectors(pn,mn),e=[is.x,is.y,is.z],or(e,Jn,Kn,jn,ns))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Be).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Be).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ke[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ke[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ke[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ke[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ke[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ke[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ke[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ke[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ke),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ke=[new L,new L,new L,new L,new L,new L,new L,new L],Be=new L,es=new hn,Jn=new L,Kn=new L,jn=new L,pn=new L,mn=new L,In=new L,Pi=new L,ns=new L,is=new L,Pn=new L;function or(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Pn.fromArray(i,r);let o=s.x*Math.abs(Pn.x)+s.y*Math.abs(Pn.y)+s.z*Math.abs(Pn.z),c=t.dot(Pn),l=e.dot(Pn),u=n.dot(Pn);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Fl=new hn,Di=new L,cr=new L,Gn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Fl.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Di.subVectors(t,this.center);let e=Di.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Di,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Di.copy(t.center).add(cr)),this.expandByPoint(Di.copy(t.center).sub(cr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},je=new L,lr=new L,ss=new L,gn=new L,hr=new L,rs=new L,ur=new L,Us=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,je)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=je.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(je.copy(this.origin).addScaledVector(this.direction,e),je.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lr.copy(t).add(e).multiplyScalar(.5),ss.copy(e).sub(t).normalize(),gn.copy(this.origin).sub(lr);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ss),o=gn.dot(this.direction),c=-gn.dot(ss),l=gn.lengthSq(),u=Math.abs(1-a*a),f,d,m,g;if(u>0)if(f=a*c-o,d=a*o-c,g=r*u,f>=0)if(d>=-g)if(d<=g){let y=1/u;f*=y,d*=y,m=f*(f+a*d+2*o)+d*(a*f+d+2*c)+l}else d=r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(lr).addScaledVector(ss,d),m}intersectSphere(t,e){je.subVectors(t.center,this.origin);let n=je.dot(this.direction),s=je.dot(je)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,je)!==null}intersectTriangle(t,e,n,s,r){hr.subVectors(e,t),rs.subVectors(n,t),ur.crossVectors(hr,rs);let a=this.direction.dot(ur),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;gn.subVectors(this.origin,t);let c=o*this.direction.dot(rs.crossVectors(gn,rs));if(c<0)return null;let l=o*this.direction.dot(hr.cross(gn));if(l<0||c+l>a)return null;let u=-o*gn.dot(ur);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class i{constructor(t,e,n,s,r,a,o,c,l,u,f,d,m,g,y,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,u,f,d,m,g,y,p)}set(t,e,n,s,r,a,o,c,l,u,f,d,m,g,y,p){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=u,h[10]=f,h[14]=d,h[3]=m,h[7]=g,h[11]=y,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/$n.setFromMatrixColumn(t,0).length(),r=1/$n.setFromMatrixColumn(t,1).length(),a=1/$n.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*u,m=a*f,g=o*u,y=o*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=m+g*l,e[5]=d-y*l,e[9]=-o*c,e[2]=y-d*l,e[6]=g+m*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*u,m=c*f,g=l*u,y=l*f;e[0]=d+y*o,e[4]=g*o-m,e[8]=a*l,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=m*o-g,e[6]=y+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*u,m=c*f,g=l*u,y=l*f;e[0]=d-y*o,e[4]=-a*f,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*u,e[9]=y-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*u,m=a*f,g=o*u,y=o*f;e[0]=c*u,e[4]=g*l-m,e[8]=d*l+y,e[1]=c*f,e[5]=y*l+d,e[9]=m*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,m=a*l,g=o*c,y=o*l;e[0]=c*u,e[4]=y-d*f,e[8]=g*f+m,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=m*f+g,e[10]=d-y*f}else if(t.order==="XZY"){let d=a*c,m=a*l,g=o*c,y=o*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=d*f+y,e[5]=a*u,e[9]=m*f-g,e[2]=g*f-m,e[6]=o*u,e[10]=y*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bl,t,Ol)}lookAt(t,e,n){let s=this.elements;return Re.subVectors(t,e),Re.lengthSq()===0&&(Re.z=1),Re.normalize(),xn.crossVectors(n,Re),xn.lengthSq()===0&&(Math.abs(n.z)===1?Re.x+=1e-4:Re.z+=1e-4,Re.normalize(),xn.crossVectors(n,Re)),xn.normalize(),as.crossVectors(Re,xn),s[0]=xn.x,s[4]=as.x,s[8]=Re.x,s[1]=xn.y,s[5]=as.y,s[9]=Re.y,s[2]=xn.z,s[6]=as.z,s[10]=Re.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],f=n[5],d=n[9],m=n[13],g=n[2],y=n[6],p=n[10],h=n[14],w=n[3],_=n[7],S=n[11],O=n[15],T=s[0],C=s[4],U=s[8],b=s[12],M=s[1],R=s[5],G=s[9],z=s[13],X=s[2],j=s[6],Y=s[10],tt=s[14],W=s[3],dt=s[7],lt=s[11],yt=s[15];return r[0]=a*T+o*M+c*X+l*W,r[4]=a*C+o*R+c*j+l*dt,r[8]=a*U+o*G+c*Y+l*lt,r[12]=a*b+o*z+c*tt+l*yt,r[1]=u*T+f*M+d*X+m*W,r[5]=u*C+f*R+d*j+m*dt,r[9]=u*U+f*G+d*Y+m*lt,r[13]=u*b+f*z+d*tt+m*yt,r[2]=g*T+y*M+p*X+h*W,r[6]=g*C+y*R+p*j+h*dt,r[10]=g*U+y*G+p*Y+h*lt,r[14]=g*b+y*z+p*tt+h*yt,r[3]=w*T+_*M+S*X+O*W,r[7]=w*C+_*R+S*j+O*dt,r[11]=w*U+_*G+S*Y+O*lt,r[15]=w*b+_*z+S*tt+O*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],f=t[6],d=t[10],m=t[14],g=t[3],y=t[7],p=t[11],h=t[15];return g*(+r*c*f-s*l*f-r*o*d+n*l*d+s*o*m-n*c*m)+y*(+e*c*m-e*l*d+r*a*d-s*a*m+s*l*u-r*c*u)+p*(+e*l*f-e*o*m-r*a*f+n*a*m+r*o*u-n*l*u)+h*(-s*o*u-e*c*f+e*o*d+s*a*f-n*a*d+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],f=t[9],d=t[10],m=t[11],g=t[12],y=t[13],p=t[14],h=t[15],w=f*p*l-y*d*l+y*c*m-o*p*m-f*c*h+o*d*h,_=g*d*l-u*p*l-g*c*m+a*p*m+u*c*h-a*d*h,S=u*y*l-g*f*l+g*o*m-a*y*m-u*o*h+a*f*h,O=g*f*c-u*y*c-g*o*d+a*y*d+u*o*p-a*f*p,T=e*w+n*_+s*S+r*O;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return t[0]=w*C,t[1]=(y*d*r-f*p*r-y*s*m+n*p*m+f*s*h-n*d*h)*C,t[2]=(o*p*r-y*c*r+y*s*l-n*p*l-o*s*h+n*c*h)*C,t[3]=(f*c*r-o*d*r-f*s*l+n*d*l+o*s*m-n*c*m)*C,t[4]=_*C,t[5]=(u*p*r-g*d*r+g*s*m-e*p*m-u*s*h+e*d*h)*C,t[6]=(g*c*r-a*p*r-g*s*l+e*p*l+a*s*h-e*c*h)*C,t[7]=(a*d*r-u*c*r+u*s*l-e*d*l-a*s*m+e*c*m)*C,t[8]=S*C,t[9]=(g*f*r-u*y*r-g*n*m+e*y*m+u*n*h-e*f*h)*C,t[10]=(a*y*r-g*o*r+g*n*l-e*y*l-a*n*h+e*o*h)*C,t[11]=(u*o*r-a*f*r-u*n*l+e*f*l+a*n*m-e*o*m)*C,t[12]=O*C,t[13]=(u*y*s-g*f*s+g*n*d-e*y*d-u*n*p+e*f*p)*C,t[14]=(g*o*s-a*y*s-g*n*c+e*y*c+a*n*p-e*o*p)*C,t[15]=(a*f*s-u*o*s+u*n*c-e*f*c-a*n*d+e*o*d)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,f=o+o,d=r*l,m=r*u,g=r*f,y=a*u,p=a*f,h=o*f,w=c*l,_=c*u,S=c*f,O=n.x,T=n.y,C=n.z;return s[0]=(1-(y+h))*O,s[1]=(m+S)*O,s[2]=(g-_)*O,s[3]=0,s[4]=(m-S)*T,s[5]=(1-(d+h))*T,s[6]=(p+w)*T,s[7]=0,s[8]=(g+_)*C,s[9]=(p-w)*C,s[10]=(1-(d+y))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=$n.set(s[0],s[1],s[2]).length(),a=$n.set(s[4],s[5],s[6]).length(),o=$n.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Oe.copy(this);let l=1/r,u=1/a,f=1/o;return Oe.elements[0]*=l,Oe.elements[1]*=l,Oe.elements[2]*=l,Oe.elements[4]*=u,Oe.elements[5]*=u,Oe.elements[6]*=u,Oe.elements[8]*=f,Oe.elements[9]*=f,Oe.elements[10]*=f,e.setFromRotationMatrix(Oe),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=rn){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,g;if(o===rn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Rs)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=rn){let c=this.elements,l=1/(e-t),u=1/(n-s),f=1/(a-r),d=(e+t)*l,m=(n+s)*u,g,y;if(o===rn)g=(a+r)*f,y=-2*f;else if(o===Rs)g=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$n=new L,Oe=new Kt,Bl=new L(0,0,0),Ol=new L(1,1,1),xn=new L,as=new L,Re=new L,Co=new Kt,Ro=new wn,qe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],f=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(_e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Co.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Co,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ro.setFromEuler(this),this.setFromQuaternion(Ro,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qe.DEFAULT_ORDER="XYZ";var Wi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zl=0,Io=new L,ti=new wn,$e=new Kt,os=new L,Ui=new L,Vl=new L,kl=new wn,Po=new L(1,0,0),Do=new L(0,1,0),Uo=new L(0,0,1),Lo={type:"added"},Hl={type:"removed"},ei={type:"childadded",child:null},dr={type:"childremoved",child:null},Ee=class i extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zl++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new qe,n=new wn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Ft}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ti.setFromAxisAngle(t,e),this.quaternion.multiply(ti),this}rotateOnWorldAxis(t,e){return ti.setFromAxisAngle(t,e),this.quaternion.premultiply(ti),this}rotateX(t){return this.rotateOnAxis(Po,t)}rotateY(t){return this.rotateOnAxis(Do,t)}rotateZ(t){return this.rotateOnAxis(Uo,t)}translateOnAxis(t,e){return Io.copy(t).applyQuaternion(this.quaternion),this.position.add(Io.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Po,t)}translateY(t){return this.translateOnAxis(Do,t)}translateZ(t){return this.translateOnAxis(Uo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($e.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?os.copy(t):os.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ui.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$e.lookAt(Ui,os,this.up):$e.lookAt(os,Ui,this.up),this.quaternion.setFromRotationMatrix($e),s&&($e.extractRotation(s.matrixWorld),ti.setFromRotationMatrix($e),this.quaternion.premultiply(ti.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lo),ei.child=t,this.dispatchEvent(ei),ei.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hl),dr.child=t,this.dispatchEvent(dr),dr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$e.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$e.multiply(t.parent.matrixWorld)),t.applyMatrix4($e),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lo),ei.child=t,this.dispatchEvent(ei),ei.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ui,t,Vl),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ui,kl,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),f=a(t.shapes),d=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ee.DEFAULT_UP=new L(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ze=new L,tn=new L,fr=new L,en=new L,ni=new L,ii=new L,No=new L,pr=new L,mr=new L,gr=new L,xr=new $t,vr=new $t,yr=new $t,On=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ze.subVectors(t,e),s.cross(ze);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ze.subVectors(s,e),tn.subVectors(n,e),fr.subVectors(t,e);let a=ze.dot(ze),o=ze.dot(tn),c=ze.dot(fr),l=tn.dot(tn),u=tn.dot(fr),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,m=(l*c-o*u)*d,g=(a*u-o*c)*d;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,en)===null?!1:en.x>=0&&en.y>=0&&en.x+en.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,en)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,en.x),c.addScaledVector(a,en.y),c.addScaledVector(o,en.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return xr.setScalar(0),vr.setScalar(0),yr.setScalar(0),xr.fromBufferAttribute(t,e),vr.fromBufferAttribute(t,n),yr.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xr,r.x),a.addScaledVector(vr,r.y),a.addScaledVector(yr,r.z),a}static isFrontFacing(t,e,n,s){return ze.subVectors(n,e),tn.subVectors(t,e),ze.cross(tn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ze.subVectors(this.c,this.b),tn.subVectors(this.a,this.b),ze.cross(tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ni.subVectors(s,n),ii.subVectors(r,n),pr.subVectors(t,n);let c=ni.dot(pr),l=ii.dot(pr);if(c<=0&&l<=0)return e.copy(n);mr.subVectors(t,s);let u=ni.dot(mr),f=ii.dot(mr);if(u>=0&&f<=u)return e.copy(s);let d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(ni,a);gr.subVectors(t,r);let m=ni.dot(gr),g=ii.dot(gr);if(g>=0&&m<=g)return e.copy(r);let y=m*l-c*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(ii,o);let p=u*g-m*f;if(p<=0&&f-u>=0&&m-g>=0)return No.subVectors(r,s),o=(f-u)/(f-u+(m-g)),e.copy(s).addScaledVector(No,o);let h=1/(p+y+d);return a=y*h,o=d*h,e.copy(n).addScaledVector(ni,a).addScaledVector(ii,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Uc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vn={h:0,s:0,l:0},cs={h:0,s:0,l:0};function Mr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Wt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Wt.workingColorSpace){if(t=Rl(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Mr(a,r,t+1/3),this.g=Mr(a,r,t),this.b=Mr(a,r,t-1/3)}return Wt.toWorkingColorSpace(this,s),this}setStyle(t,e=Se){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){let n=Uc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=on(t.r),this.g=on(t.g),this.b=on(t.b),this}copyLinearToSRGB(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return Wt.fromWorkingColorSpace(xe.copy(this),t),Math.round(_e(xe.r*255,0,255))*65536+Math.round(_e(xe.g*255,0,255))*256+Math.round(_e(xe.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.fromWorkingColorSpace(xe.copy(this),e);let n=xe.r,s=xe.g,r=xe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=u<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Wt.workingColorSpace){return Wt.fromWorkingColorSpace(xe.copy(this),e),t.r=xe.r,t.g=xe.g,t.b=xe.b,t}getStyle(t=Se){Wt.fromWorkingColorSpace(xe.copy(this),t);let e=xe.r,n=xe.g,s=xe.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vn),this.setHSL(vn.h+t,vn.s+e,vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vn),t.getHSL(cs);let n=ir(vn.h,cs.h,e),s=ir(vn.s,cs.s,e),r=ir(vn.l,cs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xe=new Gt;Gt.NAMES=Uc;var Gl=0,Wn=class extends _n{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gl++}),this.uuid=qi(),this.name="",this.blending=hi,this.side=An,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dr,this.blendDst=Ur,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=pi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qn,this.stencilZFail=Qn,this.stencilZPass=Qn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hi&&(n.blending=this.blending),this.side!==An&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dr&&(n.blendSrc=this.blendSrc),this.blendDst!==Ur&&(n.blendDst=this.blendDst),this.blendEquation!==Bn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},yi=class extends Wn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ce=new L,ls=new Ht,De=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yo,this.updateRanges=[],this.gpuType=Qe,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ls.fromBufferAttribute(this,e),ls.applyMatrix3(t),this.setXY(e,ls.x,ls.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyMatrix3(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyMatrix4(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyNormalMatrix(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.transformDirection(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ii(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ii(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ii(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ii(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ii(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),s=Ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),s=Ae(s,this.array),r=Ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yo&&(t.usage=this.usage),t}};var Ls=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ns=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wl=0,Le=new Kt,Sr=new Ee,si=new L,Ie=new hn,Li=new hn,pe=new L,He=class i extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wl++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dc(t)?Ns:Ls)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ft().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Le.makeRotationFromQuaternion(t),this.applyMatrix4(Le),this}rotateX(t){return Le.makeRotationX(t),this.applyMatrix4(Le),this}rotateY(t){return Le.makeRotationY(t),this.applyMatrix4(Le),this}rotateZ(t){return Le.makeRotationZ(t),this.applyMatrix4(Le),this}translate(t,e,n){return Le.makeTranslation(t,e,n),this.applyMatrix4(Le),this}scale(t,e,n){return Le.makeScale(t,e,n),this.applyMatrix4(Le),this}lookAt(t){return Sr.lookAt(t),Sr.updateMatrix(),this.applyMatrix4(Sr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(si).negate(),this.translate(si.x,si.y,si.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new le(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ie.setFromBufferAttribute(r),this.morphTargetsRelative?(pe.addVectors(this.boundingBox.min,Ie.min),this.boundingBox.expandByPoint(pe),pe.addVectors(this.boundingBox.max,Ie.max),this.boundingBox.expandByPoint(pe)):(this.boundingBox.expandByPoint(Ie.min),this.boundingBox.expandByPoint(Ie.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Ie.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Li.setFromBufferAttribute(o),this.morphTargetsRelative?(pe.addVectors(Ie.min,Li.min),Ie.expandByPoint(pe),pe.addVectors(Ie.max,Li.max),Ie.expandByPoint(pe)):(Ie.expandByPoint(Li.min),Ie.expandByPoint(Li.max))}Ie.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)pe.fromBufferAttribute(o,l),c&&(si.fromBufferAttribute(t,l),pe.add(si)),s=Math.max(s,n.distanceToSquared(pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let U=0;U<n.count;U++)o[U]=new L,c[U]=new L;let l=new L,u=new L,f=new L,d=new Ht,m=new Ht,g=new Ht,y=new L,p=new L;function h(U,b,M){l.fromBufferAttribute(n,U),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,M),d.fromBufferAttribute(r,U),m.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),u.sub(l),f.sub(l),m.sub(d),g.sub(d);let R=1/(m.x*g.y-g.x*m.y);isFinite(R)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(R),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(R),o[U].add(y),o[b].add(y),o[M].add(y),c[U].add(p),c[b].add(p),c[M].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let U=0,b=w.length;U<b;++U){let M=w[U],R=M.start,G=M.count;for(let z=R,X=R+G;z<X;z+=3)h(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let _=new L,S=new L,O=new L,T=new L;function C(U){O.fromBufferAttribute(s,U),T.copy(O);let b=o[U];_.copy(b),_.sub(O.multiplyScalar(O.dot(b))).normalize(),S.crossVectors(T,b);let R=S.dot(c[U])<0?-1:1;a.setXYZW(U,_.x,_.y,_.z,R)}for(let U=0,b=w.length;U<b;++U){let M=w[U],R=M.start,G=M.count;for(let z=R,X=R+G;z<X;z+=3)C(t.getX(z+0)),C(t.getX(z+1)),C(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,u=new L,f=new L;if(t)for(let d=0,m=t.count;d<m;d+=3){let g=t.getX(d+0),y=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,p),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pe.fromBufferAttribute(t,e),pe.normalize(),t.setXYZ(e,pe.x,pe.y,pe.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,f=o.normalized,d=new l.constructor(c.length*u),m=0,g=0;for(let y=0,p=c.length;y<p;y++){o.isInterleavedBufferAttribute?m=c[y]*o.data.stride+o.offset:m=c[y]*u;for(let h=0;h<u;h++)d[g++]=l[m++]}return new De(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,f=l.length;u<f;u++){let d=l[u],m=t(d,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){let m=l[f];u.push(m.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],f=r[l];for(let d=0,m=f.length;d<m;d++)u.push(f[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fo=new Kt,Dn=new Us,hs=new Gn,Bo=new L,us=new L,ds=new L,fs=new L,br=new L,ps=new L,Oo=new L,ms=new L,Xt=class extends Ee{constructor(t=new He,e=new yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ps.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],f=r[c];u!==0&&(br.fromBufferAttribute(f,t),a?ps.addScaledVector(br,u):ps.addScaledVector(br.sub(e),u))}e.add(ps)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hs.copy(n.boundingSphere),hs.applyMatrix4(r),Dn.copy(t.ray).recast(t.near),!(hs.containsPoint(Dn.origin)===!1&&(Dn.intersectSphere(hs,Bo)===null||Dn.origin.distanceToSquared(Bo)>(t.far-t.near)**2))&&(Fo.copy(r).invert(),Dn.copy(t.ray).applyMatrix4(Fo),!(n.boundingBox!==null&&Dn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Dn)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let p=d[g],h=a[p.materialIndex],w=Math.max(p.start,m.start),_=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let S=w,O=_;S<O;S+=3){let T=o.getX(S),C=o.getX(S+1),U=o.getX(S+2);s=gs(this,h,t,n,l,u,f,T,C,U),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let p=g,h=y;p<h;p+=3){let w=o.getX(p),_=o.getX(p+1),S=o.getX(p+2);s=gs(this,a,t,n,l,u,f,w,_,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let p=d[g],h=a[p.materialIndex],w=Math.max(p.start,m.start),_=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let S=w,O=_;S<O;S+=3){let T=S,C=S+1,U=S+2;s=gs(this,h,t,n,l,u,f,T,C,U),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),y=Math.min(c.count,m.start+m.count);for(let p=g,h=y;p<h;p+=3){let w=p,_=p+1,S=p+2;s=gs(this,a,t,n,l,u,f,w,_,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Xl(i,t,e,n,s,r,a,o){let c;if(t.side===ye?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===An,o),c===null)return null;ms.copy(o),ms.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ms);return l<e.near||l>e.far?null:{distance:l,point:ms.clone(),object:i}}function gs(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,us),i.getVertexPosition(c,ds),i.getVertexPosition(l,fs);let u=Xl(i,t,e,n,us,ds,fs,Oo);if(u){let f=new L;On.getBarycoord(Oo,us,ds,fs,f),s&&(u.uv=On.getInterpolatedAttribute(s,o,c,l,f,new Ht)),r&&(u.uv1=On.getInterpolatedAttribute(r,o,c,l,f,new Ht)),a&&(u.normal=On.getInterpolatedAttribute(a,o,c,l,f,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new L,materialIndex:0};On.getNormal(us,ds,fs,d.normal),u.face=d,u.barycoord=f}return u}var Ge=class i extends He{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],f=[],d=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(u,3)),this.setAttribute("uv",new le(f,2));function g(y,p,h,w,_,S,O,T,C,U,b){let M=S/C,R=O/U,G=S/2,z=O/2,X=T/2,j=C+1,Y=U+1,tt=0,W=0,dt=new L;for(let lt=0;lt<Y;lt++){let yt=lt*R-z;for(let It=0;It<j;It++){let Zt=It*M-G;dt[y]=Zt*w,dt[p]=yt*_,dt[h]=X,l.push(dt.x,dt.y,dt.z),dt[y]=0,dt[p]=0,dt[h]=T>0?1:-1,u.push(dt.x,dt.y,dt.z),f.push(It/C),f.push(1-lt/U),tt+=1}}for(let lt=0;lt<U;lt++)for(let yt=0;yt<C;yt++){let It=d+yt+j*lt,Zt=d+yt+j*(lt+1),q=d+(yt+1)+j*(lt+1),et=d+(yt+1)+j*lt;c.push(It,Zt,et),c.push(Zt,q,et),W+=6}o.addGroup(m,W,b),m+=W,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Mi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Me(i){let t={};for(let e=0;e<i.length;e++){let n=Mi(i[e]);for(let s in n)t[s]=n[s]}return t}function Yl(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Lc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}var Zl={clone:Mi,merge:Me},Ql=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ql=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Te=class extends Wn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ql,this.fragmentShader=ql,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mi(t.uniforms),this.uniformsGroups=Yl(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Fs=class extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=rn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yn=new L,zo=new Ht,Vo=new Ht,ve=class extends Fs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xa*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yn.x,yn.y).multiplyScalar(-t/yn.z),yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yn.x,yn.y).multiplyScalar(-t/yn.z)}getViewSize(t,e){return this.getViewBounds(t,zo,Vo),e.subVectors(Vo,zo)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ri=-90,ai=1,Sa=class extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ve(ri,ai,t,e);s.layers=this.layers,this.add(s);let r=new ve(ri,ai,t,e);r.layers=this.layers,this.add(r);let a=new ve(ri,ai,t,e);a.layers=this.layers,this.add(a);let o=new ve(ri,ai,t,e);o.layers=this.layers,this.add(o);let c=new ve(ri,ai,t,e);c.layers=this.layers,this.add(c);let l=new ve(ri,ai,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,d,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Bs=class extends we{constructor(t,e,n,s,r,a,o,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:mi,super(t,e,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ba=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Bs(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ze}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ge(5,5,5),r=new Te({name:"CubemapFromEquirect",uniforms:Mi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ye,blending:Sn});r.uniforms.tEquirect.value=e;let a=new Xt(s,r),o=e.minFilter;return e.minFilter===kn&&(e.minFilter=Ze),new Sa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ar=new L,Jl=new L,Kl=new Ft,Ve=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ar.subVectors(n,e).cross(Jl.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ar),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kl.getNormalMatrix(t),s=this.coplanarPoint(Ar).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Un=new Gn,xs=new L,Xi=class{constructor(t=new Ve,e=new Ve,n=new Ve,s=new Ve,r=new Ve,a=new Ve){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=rn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],u=s[5],f=s[6],d=s[7],m=s[8],g=s[9],y=s[10],p=s[11],h=s[12],w=s[13],_=s[14],S=s[15];if(n[0].setComponents(c-r,d-l,p-m,S-h).normalize(),n[1].setComponents(c+r,d+l,p+m,S+h).normalize(),n[2].setComponents(c+a,d+u,p+g,S+w).normalize(),n[3].setComponents(c-a,d-u,p-g,S-w).normalize(),n[4].setComponents(c-o,d-f,p-y,S-_).normalize(),e===rn)n[5].setComponents(c+o,d+f,p+y,S+_).normalize();else if(e===Rs)n[5].setComponents(o,f,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Un.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Un.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Un)}intersectsSprite(t){return Un.center.set(0,0,0),Un.radius=.7071067811865476,Un.applyMatrix4(t.matrixWorld),this.intersectsSphere(Un)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(xs.x=s.normal.x>0?t.max.x:t.min.x,xs.y=s.normal.y>0?t.max.y:t.min.y,xs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Nc(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function jl(i){let t=new WeakMap;function e(o,c){let l=o.array,u=o.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,u);else{f.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<f.length;m++){let g=f[d],y=f[m];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,f[d]=y)}f.length=d+1;for(let m=0,g=f.length;m<g;m++){let y=f[m];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var En=class i extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,f=t/o,d=e/c,m=[],g=[],y=[],p=[];for(let h=0;h<u;h++){let w=h*d-a;for(let _=0;_<l;_++){let S=_*f-r;g.push(S,-w,0),y.push(0,0,1),p.push(_/o),p.push(1-h/c)}}for(let h=0;h<c;h++)for(let w=0;w<o;w++){let _=w+l*h,S=w+l*(h+1),O=w+1+l*(h+1),T=w+1+l*h;m.push(_,S,T),m.push(S,O,T)}this.setIndex(m),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(y,3)),this.setAttribute("uv",new le(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},$l=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,th=`#ifdef USE_ALPHAHASH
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
#endif`,eh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ih=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rh=`#ifdef USE_AOMAP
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
#endif`,ah=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,oh=`#ifdef USE_BATCHING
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
#endif`,ch=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dh=`#ifdef USE_IRIDESCENCE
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
#endif`,fh=`#ifdef USE_BUMPMAP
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
#endif`,ph=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bh=`#define PI 3.141592653589793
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
} // validated`,Ah=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_h=`vec3 transformedNormal = objectNormal;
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
#endif`,wh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Th=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ch=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ih=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ph=`#ifdef USE_ENVMAP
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
#endif`,Dh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Uh=`#ifdef USE_ENVMAP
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
#endif`,Lh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nh=`#ifdef USE_ENVMAP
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
#endif`,Fh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Oh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vh=`#ifdef USE_GRADIENTMAP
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
}`,kh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wh=`uniform bool receiveShadow;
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
#endif`,Xh=`#ifdef USE_ENVMAP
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
#endif`,Yh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jh=`PhysicalMaterial material;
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
#endif`,Kh=`struct PhysicalMaterial {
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
}`,jh=`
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
#endif`,$h=`#if defined( RE_IndirectDiffuse )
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
#endif`,tu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,su=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ru=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,au=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ou=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cu=`#if defined( USE_POINTS_UV )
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
#endif`,lu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,du=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pu=`#ifdef USE_MORPHTARGETS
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
#endif`,mu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Su=`#ifdef USE_NORMALMAP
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
#endif`,bu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Au=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_u=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ru=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Iu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Du=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Nu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bu=`float getShadowMask() {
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
}`,Ou=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zu=`#ifdef USE_SKINNING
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
#endif`,Vu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ku=`#ifdef USE_SKINNING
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
#endif`,Hu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yu=`#ifdef USE_TRANSMISSION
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
#endif`,Zu=`#ifdef USE_TRANSMISSION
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
#endif`,Qu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ju=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ku=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ju=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$u=`uniform sampler2D t2D;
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
}`,td=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ed=`#ifdef ENVMAP_TYPE_CUBE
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
}`,nd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,id=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sd=`#include <common>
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
}`,rd=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ad=`#define DISTANCE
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
}`,od=`#define DISTANCE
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
}`,cd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ld=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hd=`uniform float scale;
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
}`,ud=`uniform vec3 diffuse;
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
}`,dd=`#include <common>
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
}`,fd=`uniform vec3 diffuse;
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
}`,pd=`#define LAMBERT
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
}`,md=`#define LAMBERT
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
}`,gd=`#define MATCAP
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
}`,xd=`#define MATCAP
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
}`,vd=`#define NORMAL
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
}`,yd=`#define NORMAL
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
}`,Md=`#define PHONG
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
}`,Sd=`#define PHONG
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
}`,bd=`#define STANDARD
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
}`,Ad=`#define STANDARD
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
}`,_d=`#define TOON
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
}`,wd=`#define TOON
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
}`,Ed=`uniform float size;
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
}`,Td=`uniform vec3 diffuse;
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
}`,Cd=`#include <common>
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
}`,Rd=`uniform vec3 color;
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
}`,Id=`uniform float rotation;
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
}`,Pd=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:$l,alphahash_pars_fragment:th,alphamap_fragment:eh,alphamap_pars_fragment:nh,alphatest_fragment:ih,alphatest_pars_fragment:sh,aomap_fragment:rh,aomap_pars_fragment:ah,batching_pars_vertex:oh,batching_vertex:ch,begin_vertex:lh,beginnormal_vertex:hh,bsdfs:uh,iridescence_fragment:dh,bumpmap_pars_fragment:fh,clipping_planes_fragment:ph,clipping_planes_pars_fragment:mh,clipping_planes_pars_vertex:gh,clipping_planes_vertex:xh,color_fragment:vh,color_pars_fragment:yh,color_pars_vertex:Mh,color_vertex:Sh,common:bh,cube_uv_reflection_fragment:Ah,defaultnormal_vertex:_h,displacementmap_pars_vertex:wh,displacementmap_vertex:Eh,emissivemap_fragment:Th,emissivemap_pars_fragment:Ch,colorspace_fragment:Rh,colorspace_pars_fragment:Ih,envmap_fragment:Ph,envmap_common_pars_fragment:Dh,envmap_pars_fragment:Uh,envmap_pars_vertex:Lh,envmap_physical_pars_fragment:Xh,envmap_vertex:Nh,fog_vertex:Fh,fog_pars_vertex:Bh,fog_fragment:Oh,fog_pars_fragment:zh,gradientmap_pars_fragment:Vh,lightmap_pars_fragment:kh,lights_lambert_fragment:Hh,lights_lambert_pars_fragment:Gh,lights_pars_begin:Wh,lights_toon_fragment:Yh,lights_toon_pars_fragment:Zh,lights_phong_fragment:Qh,lights_phong_pars_fragment:qh,lights_physical_fragment:Jh,lights_physical_pars_fragment:Kh,lights_fragment_begin:jh,lights_fragment_maps:$h,lights_fragment_end:tu,logdepthbuf_fragment:eu,logdepthbuf_pars_fragment:nu,logdepthbuf_pars_vertex:iu,logdepthbuf_vertex:su,map_fragment:ru,map_pars_fragment:au,map_particle_fragment:ou,map_particle_pars_fragment:cu,metalnessmap_fragment:lu,metalnessmap_pars_fragment:hu,morphinstance_vertex:uu,morphcolor_vertex:du,morphnormal_vertex:fu,morphtarget_pars_vertex:pu,morphtarget_vertex:mu,normal_fragment_begin:gu,normal_fragment_maps:xu,normal_pars_fragment:vu,normal_pars_vertex:yu,normal_vertex:Mu,normalmap_pars_fragment:Su,clearcoat_normal_fragment_begin:bu,clearcoat_normal_fragment_maps:Au,clearcoat_pars_fragment:_u,iridescence_pars_fragment:wu,opaque_fragment:Eu,packing:Tu,premultiplied_alpha_fragment:Cu,project_vertex:Ru,dithering_fragment:Iu,dithering_pars_fragment:Pu,roughnessmap_fragment:Du,roughnessmap_pars_fragment:Uu,shadowmap_pars_fragment:Lu,shadowmap_pars_vertex:Nu,shadowmap_vertex:Fu,shadowmask_pars_fragment:Bu,skinbase_vertex:Ou,skinning_pars_vertex:zu,skinning_vertex:Vu,skinnormal_vertex:ku,specularmap_fragment:Hu,specularmap_pars_fragment:Gu,tonemapping_fragment:Wu,tonemapping_pars_fragment:Xu,transmission_fragment:Yu,transmission_pars_fragment:Zu,uv_pars_fragment:Qu,uv_pars_vertex:qu,uv_vertex:Ju,worldpos_vertex:Ku,background_vert:ju,background_frag:$u,backgroundCube_vert:td,backgroundCube_frag:ed,cube_vert:nd,cube_frag:id,depth_vert:sd,depth_frag:rd,distanceRGBA_vert:ad,distanceRGBA_frag:od,equirect_vert:cd,equirect_frag:ld,linedashed_vert:hd,linedashed_frag:ud,meshbasic_vert:dd,meshbasic_frag:fd,meshlambert_vert:pd,meshlambert_frag:md,meshmatcap_vert:gd,meshmatcap_frag:xd,meshnormal_vert:vd,meshnormal_frag:yd,meshphong_vert:Md,meshphong_frag:Sd,meshphysical_vert:bd,meshphysical_frag:Ad,meshtoon_vert:_d,meshtoon_frag:wd,points_vert:Ed,points_frag:Td,shadow_vert:Cd,shadow_frag:Rd,sprite_vert:Id,sprite_frag:Pd},ht={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Ye={basic:{uniforms:Me([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Me([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Me([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Me([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Me([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Me([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Me([ht.points,ht.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Me([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Me([ht.common,ht.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Me([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Me([ht.sprite,ht.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:Me([ht.common,ht.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:Me([ht.lights,ht.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Ye.physical={uniforms:Me([Ye.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};var vs={r:0,b:0,g:0},Ln=new qe,Dd=new Kt;function Ud(i,t,e,n,s,r,a){let o=new Gt(0),c=r===!0?0:1,l,u,f=null,d=0,m=null;function g(w){let _=w.isScene===!0?w.background:null;return _&&_.isTexture&&(_=(w.backgroundBlurriness>0?e:t).get(_)),_}function y(w){let _=!1,S=g(w);S===null?h(o,c):S&&S.isColor&&(h(S,1),_=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,a):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(w,_){let S=g(_);S&&(S.isCubeTexture||S.mapping===Js)?(u===void 0&&(u=new Xt(new Ge(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:Mi(Ye.backgroundCube.uniforms),vertexShader:Ye.backgroundCube.vertexShader,fragmentShader:Ye.backgroundCube.fragmentShader,side:ye,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(O,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ln.copy(_.backgroundRotation),Ln.x*=-1,Ln.y*=-1,Ln.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ln.y*=-1,Ln.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Dd.makeRotationFromEuler(Ln)),u.material.toneMapped=Wt.getTransfer(S.colorSpace)!==jt,(f!==S||d!==S.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=S,d=S.version,m=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Xt(new En(2,2),new Te({name:"BackgroundMaterial",uniforms:Mi(Ye.background.uniforms),vertexShader:Ye.background.vertexShader,fragmentShader:Ye.background.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(S.colorSpace)!==jt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||d!==S.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,f=S,d=S.version,m=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function h(w,_){w.getRGB(vs,Lc(i)),n.buffers.color.setClear(vs.r,vs.g,vs.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(w,_=1){o.set(w),c=_,h(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,h(o,c)},render:y,addToRenderList:p}}function Ld(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(M,R,G,z,X){let j=!1,Y=f(z,G,R);r!==Y&&(r=Y,l(r.object)),j=m(M,z,G,X),j&&g(M,z,G,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,S(M,R,G,z),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function f(M,R,G){let z=G.wireframe===!0,X=n[M.id];X===void 0&&(X={},n[M.id]=X);let j=X[R.id];j===void 0&&(j={},X[R.id]=j);let Y=j[z];return Y===void 0&&(Y=d(c()),j[z]=Y),Y}function d(M){let R=[],G=[],z=[];for(let X=0;X<e;X++)R[X]=0,G[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:G,attributeDivisors:z,object:M,attributes:{},index:null}}function m(M,R,G,z){let X=r.attributes,j=R.attributes,Y=0,tt=G.getAttributes();for(let W in tt)if(tt[W].location>=0){let lt=X[W],yt=j[W];if(yt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(yt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(yt=M.instanceColor)),lt===void 0||lt.attribute!==yt||yt&&lt.data!==yt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==z}function g(M,R,G,z){let X={},j=R.attributes,Y=0,tt=G.getAttributes();for(let W in tt)if(tt[W].location>=0){let lt=j[W];lt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor));let yt={};yt.attribute=lt,lt&&lt.data&&(yt.data=lt.data),X[W]=yt,Y++}r.attributes=X,r.attributesNum=Y,r.index=z}function y(){let M=r.newAttributes;for(let R=0,G=M.length;R<G;R++)M[R]=0}function p(M){h(M,0)}function h(M,R){let G=r.newAttributes,z=r.enabledAttributes,X=r.attributeDivisors;G[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),X[M]!==R&&(i.vertexAttribDivisor(M,R),X[M]=R)}function w(){let M=r.newAttributes,R=r.enabledAttributes;for(let G=0,z=R.length;G<z;G++)R[G]!==M[G]&&(i.disableVertexAttribArray(G),R[G]=0)}function _(M,R,G,z,X,j,Y){Y===!0?i.vertexAttribIPointer(M,R,G,X,j):i.vertexAttribPointer(M,R,G,z,X,j)}function S(M,R,G,z){y();let X=z.attributes,j=G.getAttributes(),Y=R.defaultAttributeValues;for(let tt in j){let W=j[tt];if(W.location>=0){let dt=X[tt];if(dt===void 0&&(tt==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),tt==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor)),dt!==void 0){let lt=dt.normalized,yt=dt.itemSize,It=t.get(dt);if(It===void 0)continue;let Zt=It.buffer,q=It.type,et=It.bytesPerElement,xt=q===i.INT||q===i.UNSIGNED_INT||dt.gpuType===qa;if(dt.isInterleavedBufferAttribute){let ut=dt.data,Ct=ut.stride,Pt=dt.offset;if(ut.isInstancedInterleavedBuffer){for(let Lt=0;Lt<W.locationSize;Lt++)h(W.location+Lt,ut.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Lt=0;Lt<W.locationSize;Lt++)p(W.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let Lt=0;Lt<W.locationSize;Lt++)_(W.location+Lt,yt/W.locationSize,q,lt,Ct*et,(Pt+yt/W.locationSize*Lt)*et,xt)}else{if(dt.isInstancedBufferAttribute){for(let ut=0;ut<W.locationSize;ut++)h(W.location+ut,dt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let ut=0;ut<W.locationSize;ut++)p(W.location+ut);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let ut=0;ut<W.locationSize;ut++)_(W.location+ut,yt/W.locationSize,q,lt,yt*et,yt/W.locationSize*ut*et,xt)}}else if(Y!==void 0){let lt=Y[tt];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(W.location,lt);break;case 3:i.vertexAttrib3fv(W.location,lt);break;case 4:i.vertexAttrib4fv(W.location,lt);break;default:i.vertexAttrib1fv(W.location,lt)}}}}w()}function O(){U();for(let M in n){let R=n[M];for(let G in R){let z=R[G];for(let X in z)u(z[X].object),delete z[X];delete R[G]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let R=n[M.id];for(let G in R){let z=R[G];for(let X in z)u(z[X].object),delete z[X];delete R[G]}delete n[M.id]}function C(M){for(let R in n){let G=n[R];if(G[M.id]===void 0)continue;let z=G[M.id];for(let X in z)u(z[X].object),delete z[X];delete G[M.id]}}function U(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:b,dispose:O,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:y,enableAttribute:p,disableUnusedAttributes:w}}function Nd(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function a(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),e.update(u,n,f))}function o(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let m=0;for(let g=0;g<f;g++)m+=u[g];e.update(m,n,1)}function c(l,u,f,d){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)a(l[g],u[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,f);let g=0;for(let y=0;y<f;y++)g+=u[y]*d[y];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Fd(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==ke&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let U=C===Qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==cn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Qe&&!U)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:w,maxVaryings:_,maxFragmentUniforms:S,vertexTextures:O,maxSamples:T}}function Bd(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ve,o=new Ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||n!==0||s;return s=d,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,m){let g=f.clippingPlanes,y=f.clipIntersection,p=f.clipShadows,h=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{let w=r?0:n,_=w*4,S=h.clippingState||null;c.value=S,S=u(g,d,_,m);for(let O=0;O!==_;++O)S[O]=e[O];h.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,m,g){let y=f!==null?f.length:0,p=null;if(y!==0){if(p=c.value,g!==!0||p===null){let h=m+y*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<h)&&(p=new Float32Array(h));for(let _=0,S=m;_!==y;++_,S+=4)a.copy(f[_]).applyMatrix4(w,o),a.normal.toArray(p,S),p[S+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}function Od(i){let t=new WeakMap;function e(a,o){return o===kr?a.mapping=mi:o===Hr&&(a.mapping=gi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===kr||o===Hr)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ba(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Os=class extends Fs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},li=4,ko=[.125,.215,.35,.446,.526,.582],zn=20,_r=new Os,Ho=new Gt,wr=null,Er=0,Tr=0,Cr=!1,Fn=(1+Math.sqrt(5))/2,oi=1/Fn,Go=[new L(-Fn,oi,0),new L(Fn,oi,0),new L(-oi,0,Fn),new L(oi,0,Fn),new L(0,Fn,-oi),new L(0,Fn,oi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Si=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){wr=this._renderer.getRenderTarget(),Er=this._renderer.getActiveCubeFace(),Tr=this._renderer.getActiveMipmapLevel(),Cr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wr,Er,Tr),this._renderer.xr.enabled=Cr,t.scissorTest=!1,ys(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===mi||t.mapping===gi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wr=this._renderer.getRenderTarget(),Er=this._renderer.getActiveCubeFace(),Tr=this._renderer.getActiveMipmapLevel(),Cr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ze,minFilter:Ze,generateMipmaps:!1,type:Qi,format:ke,colorSpace:wi,depthBuffer:!1},s=Wo(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wo(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zd(r)),this._blurMaterial=Vd(r,t,e)}return s}_compileMaterial(t){let e=new Xt(this._lodPlanes[0],t);this._renderer.compile(e,_r)}_sceneToCubeUV(t,e,n,s){let o=new ve(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Ho),u.toneMapping=bn,u.autoClear=!1;let m=new yi({name:"PMREM.Background",side:ye,depthWrite:!1,depthTest:!1}),g=new Xt(new Ge,m),y=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,y=!0):(m.color.copy(Ho),y=!0);for(let h=0;h<6;h++){let w=h%3;w===0?(o.up.set(0,c[h],0),o.lookAt(l[h],0,0)):w===1?(o.up.set(0,0,c[h]),o.lookAt(0,l[h],0)):(o.up.set(0,c[h],0),o.lookAt(0,0,l[h]));let _=this._cubeSize;ys(s,w*_,h>2?_:0,_,_),u.setRenderTarget(s),y&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===mi||t.mapping===gi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yo()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xo());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Xt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;ys(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,_r)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Go[(s-r-1)%Go.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Xt(this._lodPlanes[s],l),d=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*zn-1),y=r/g,p=isFinite(r)?1+Math.floor(u*y):zn;p>zn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${zn}`);let h=[],w=0;for(let C=0;C<zn;++C){let U=C/y,b=Math.exp(-U*U/2);h.push(b),C===0?w+=b:C<p&&(w+=2*b)}for(let C=0;C<h.length;C++)h[C]=h[C]/w;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=h,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let S=this._sizeLods[s],O=3*S*(s>_-li?s-_+li:0),T=4*(this._cubeSize-S);ys(e,O,T,3*S,2*S),c.setRenderTarget(e),c.render(f,_r)}};function zd(i){let t=[],e=[],n=[],s=i,r=i-li+1+ko.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-li?c=ko[a-i+li-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,g=6,y=3,p=2,h=1,w=new Float32Array(y*g*m),_=new Float32Array(p*g*m),S=new Float32Array(h*g*m);for(let T=0;T<m;T++){let C=T%3*2/3-1,U=T>2?0:-1,b=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];w.set(b,y*g*T),_.set(d,p*g*T);let M=[T,T,T,T,T,T];S.set(M,h*g*T)}let O=new He;O.setAttribute("position",new De(w,y)),O.setAttribute("uv",new De(_,p)),O.setAttribute("faceIndex",new De(S,h)),t.push(O),s>li&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Wo(i,t,e){let n=new ln(i,t,e);return n.texture.mapping=Js,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ys(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Vd(i,t,e){let n=new Float32Array(zn),s=new L(0,1,0);return new Te({name:"SphericalGaussianBlur",defines:{n:zn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:no(),fragmentShader:`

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
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function Xo(){return new Te({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:no(),fragmentShader:`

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
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function Yo(){return new Te({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:no(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function no(){return`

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
	`}function kd(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===kr||c===Hr,u=c===mi||c===gi;if(l||u){let f=t.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Si(i)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let m=o.image;return l&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new Si(i)),f=l?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Hd(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Oi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Gd(i,t,e,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let y=d.morphAttributes[g];for(let p=0,h=y.length;p<h;p++)t.remove(y[p])}d.removeEventListener("dispose",a),delete s[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let m=f.morphAttributes;for(let g in m){let y=m[g];for(let p=0,h=y.length;p<h;p++)t.update(y[p],i.ARRAY_BUFFER)}}function l(f){let d=[],m=f.index,g=f.attributes.position,y=0;if(m!==null){let w=m.array;y=m.version;for(let _=0,S=w.length;_<S;_+=3){let O=w[_+0],T=w[_+1],C=w[_+2];d.push(O,T,T,C,C,O)}}else if(g!==void 0){let w=g.array;y=g.version;for(let _=0,S=w.length/3-1;_<S;_+=3){let O=_+0,T=_+1,C=_+2;d.push(O,T,T,C,C,O)}}else return;let p=new(Dc(d)?Ns:Ls)(d,1);p.version=y;let h=r.get(f);h&&t.remove(h),r.set(f,p)}function u(f){let d=r.get(f);if(d){let m=f.index;m!==null&&d.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:u}}function Wd(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,m){i.drawElements(n,m,r,d*a),e.update(m,n,1)}function l(d,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,d*a,g),e.update(m,n,g))}function u(d,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,g);let p=0;for(let h=0;h<g;h++)p+=m[h];e.update(p,n,1)}function f(d,m,g,y){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<d.length;h++)l(d[h]/a,m[h],y[h]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,y,0,g);let h=0;for(let w=0;w<g;w++)h+=m[w]*y[w];e.update(h,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Xd(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Yd(i,t,e){let n=new WeakMap,s=new $t;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==f){let b=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],_=0;m===!0&&(_=1),g===!0&&(_=2),y===!0&&(_=3);let S=o.attributes.position.count*_,O=1;S>t.maxTextureSize&&(O=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let T=new Float32Array(S*O*4*f),C=new Ds(T,S,O,f);C.type=Qe,C.needsUpdate=!0;let U=_*4;for(let M=0;M<f;M++){let R=p[M],G=h[M],z=w[M],X=S*O*4*M;for(let j=0;j<R.count;j++){let Y=j*U;m===!0&&(s.fromBufferAttribute(R,j),T[X+Y+0]=s.x,T[X+Y+1]=s.y,T[X+Y+2]=s.z,T[X+Y+3]=0),g===!0&&(s.fromBufferAttribute(G,j),T[X+Y+4]=s.x,T[X+Y+5]=s.y,T[X+Y+6]=s.z,T[X+Y+7]=0),y===!0&&(s.fromBufferAttribute(z,j),T[X+Y+8]=s.x,T[X+Y+9]=s.y,T[X+Y+10]=s.z,T[X+Y+11]=z.itemSize===4?s.w:1)}}d={count:f,texture:C,size:new Ht(S,O)},n.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let y=0;y<l.length;y++)m+=l[y];let g=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Zd(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var zs=class extends we{constructor(t,e,n,s,r,a,o,c,l,u=ui){if(u!==ui&&u!==vi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ui&&(n=Hn),n===void 0&&u===vi&&(n=xi),super(null,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Pe,this.minFilter=c!==void 0?c:Pe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Fc=new we,Zo=new zs(1,1),Bc=new Ds,Oc=new Ma,zc=new Bs,Qo=[],qo=[],Jo=new Float32Array(16),Ko=new Float32Array(9),jo=new Float32Array(4);function Ei(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Qo[s];if(r===void 0&&(r=new Float32Array(s),Qo[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function he(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function js(i,t){let e=qo[t];e===void 0&&(e=new Int32Array(t),qo[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Qd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(he(e,t))return;i.uniform2fv(this.addr,t),ue(e,t)}}function Jd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(he(e,t))return;i.uniform3fv(this.addr,t),ue(e,t)}}function Kd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(he(e,t))return;i.uniform4fv(this.addr,t),ue(e,t)}}function jd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(he(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ue(e,t)}else{if(he(e,n))return;jo.set(n),i.uniformMatrix2fv(this.addr,!1,jo),ue(e,n)}}function $d(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(he(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ue(e,t)}else{if(he(e,n))return;Ko.set(n),i.uniformMatrix3fv(this.addr,!1,Ko),ue(e,n)}}function tf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(he(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ue(e,t)}else{if(he(e,n))return;Jo.set(n),i.uniformMatrix4fv(this.addr,!1,Jo),ue(e,n)}}function ef(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function nf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(he(e,t))return;i.uniform2iv(this.addr,t),ue(e,t)}}function sf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(he(e,t))return;i.uniform3iv(this.addr,t),ue(e,t)}}function rf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(he(e,t))return;i.uniform4iv(this.addr,t),ue(e,t)}}function af(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function of(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(he(e,t))return;i.uniform2uiv(this.addr,t),ue(e,t)}}function cf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(he(e,t))return;i.uniform3uiv(this.addr,t),ue(e,t)}}function lf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(he(e,t))return;i.uniform4uiv(this.addr,t),ue(e,t)}}function hf(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zo.compareFunction=Pc,r=Zo):r=Fc,e.setTexture2D(t||r,s)}function uf(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Oc,s)}function df(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||zc,s)}function ff(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Bc,s)}function pf(i){switch(i){case 5126:return Qd;case 35664:return qd;case 35665:return Jd;case 35666:return Kd;case 35674:return jd;case 35675:return $d;case 35676:return tf;case 5124:case 35670:return ef;case 35667:case 35671:return nf;case 35668:case 35672:return sf;case 35669:case 35673:return rf;case 5125:return af;case 36294:return of;case 36295:return cf;case 36296:return lf;case 35678:case 36198:case 36298:case 36306:case 35682:return hf;case 35679:case 36299:case 36307:return uf;case 35680:case 36300:case 36308:case 36293:return df;case 36289:case 36303:case 36311:case 36292:return ff}}function mf(i,t){i.uniform1fv(this.addr,t)}function gf(i,t){let e=Ei(t,this.size,2);i.uniform2fv(this.addr,e)}function xf(i,t){let e=Ei(t,this.size,3);i.uniform3fv(this.addr,e)}function vf(i,t){let e=Ei(t,this.size,4);i.uniform4fv(this.addr,e)}function yf(i,t){let e=Ei(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Mf(i,t){let e=Ei(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Sf(i,t){let e=Ei(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function bf(i,t){i.uniform1iv(this.addr,t)}function Af(i,t){i.uniform2iv(this.addr,t)}function _f(i,t){i.uniform3iv(this.addr,t)}function wf(i,t){i.uniform4iv(this.addr,t)}function Ef(i,t){i.uniform1uiv(this.addr,t)}function Tf(i,t){i.uniform2uiv(this.addr,t)}function Cf(i,t){i.uniform3uiv(this.addr,t)}function Rf(i,t){i.uniform4uiv(this.addr,t)}function If(i,t,e){let n=this.cache,s=t.length,r=js(e,s);he(n,r)||(i.uniform1iv(this.addr,r),ue(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Fc,r[a])}function Pf(i,t,e){let n=this.cache,s=t.length,r=js(e,s);he(n,r)||(i.uniform1iv(this.addr,r),ue(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Oc,r[a])}function Df(i,t,e){let n=this.cache,s=t.length,r=js(e,s);he(n,r)||(i.uniform1iv(this.addr,r),ue(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||zc,r[a])}function Uf(i,t,e){let n=this.cache,s=t.length,r=js(e,s);he(n,r)||(i.uniform1iv(this.addr,r),ue(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Bc,r[a])}function Lf(i){switch(i){case 5126:return mf;case 35664:return gf;case 35665:return xf;case 35666:return vf;case 35674:return yf;case 35675:return Mf;case 35676:return Sf;case 5124:case 35670:return bf;case 35667:case 35671:return Af;case 35668:case 35672:return _f;case 35669:case 35673:return wf;case 5125:return Ef;case 36294:return Tf;case 36295:return Cf;case 36296:return Rf;case 35678:case 36198:case 36298:case 36306:case 35682:return If;case 35679:case 36299:case 36307:return Pf;case 35680:case 36300:case 36308:case 36293:return Df;case 36289:case 36303:case 36311:case 36292:return Uf}}var Aa=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=pf(e.type)}},_a=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lf(e.type)}},wa=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Rr=/(\w+)(\])?(\[|\.)?/g;function $o(i,t){i.seq.push(t),i.map[t.id]=t}function Nf(i,t,e){let n=i.name,s=n.length;for(Rr.lastIndex=0;;){let r=Rr.exec(n),a=Rr.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){$o(e,l===void 0?new Aa(o,i,t):new _a(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new wa(o),$o(e,f)),e=f}}}var fi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Nf(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function tc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ff=37297,Bf=0;function Of(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var ec=new Ft;function zf(i){Wt._getMatrix(ec,Wt.workingColorSpace,i);let t=`mat3( ${ec.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(i)){case Ks:return[t,"LinearTransferOETF"];case jt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function nc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Of(i.getShaderSource(t),a)}else return s}function Vf(i,t){let e=zf(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function kf(i,t){let e;switch(t){case dl:e="Linear";break;case fl:e="Reinhard";break;case pl:e="Cineon";break;case Qa:e="ACESFilmic";break;case gl:e="AgX";break;case xl:e="Neutral";break;case ml:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ms=new L;function Hf(){Wt.getLuminanceCoefficients(Ms);let i=Ms.x.toFixed(4),t=Ms.y.toFixed(4),e=Ms.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gf(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zi).join(`
`)}function Wf(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xf(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function zi(i){return i!==""}function ic(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ea(i){return i.replace(Yf,Qf)}var Zf=new Map;function Qf(i,t){let e=Bt[t];if(e===void 0){let n=Zf.get(t);if(n!==void 0)e=Bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ea(e)}var qf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rc(i){return i.replace(qf,Jf)}function Jf(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ac(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Kf(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===vc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Xc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===nn&&(t="SHADOWMAP_TYPE_VSM"),t}function jf(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case mi:case gi:t="ENVMAP_TYPE_CUBE";break;case Js:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $f(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===gi&&(t="ENVMAP_MODE_REFRACTION"),t}function tp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case yc:t="ENVMAP_BLENDING_MULTIPLY";break;case hl:t="ENVMAP_BLENDING_MIX";break;case ul:t="ENVMAP_BLENDING_ADD";break}return t}function ep(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function np(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Kf(e),l=jf(e),u=$f(e),f=tp(e),d=ep(e),m=Gf(e),g=Wf(r),y=s.createProgram(),p,h,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(zi).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(zi).join(`
`),h.length>0&&(h+=`
`)):(p=[ac(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zi).join(`
`),h=[ac(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bn?"#define TONE_MAPPING":"",e.toneMapping!==bn?Bt.tonemapping_pars_fragment:"",e.toneMapping!==bn?kf("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,Vf("linearToOutputTexel",e.outputColorSpace),Hf(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zi).join(`
`)),a=Ea(a),a=ic(a,e),a=sc(a,e),o=Ea(o),o=ic(o,e),o=sc(o,e),a=rc(a),o=rc(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",e.glslVersion===Mo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let _=w+p+a,S=w+h+o,O=tc(s,s.VERTEX_SHADER,_),T=tc(s,s.FRAGMENT_SHADER,S);s.attachShader(y,O),s.attachShader(y,T),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function C(R){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(y).trim(),z=s.getShaderInfoLog(O).trim(),X=s.getShaderInfoLog(T).trim(),j=!0,Y=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,O,T);else{let tt=nc(s,O,"vertex"),W=nc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+tt+`
`+W)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(z===""||X==="")&&(Y=!1);Y&&(R.diagnostics={runnable:j,programLog:G,vertexShader:{log:z,prefix:p},fragmentShader:{log:X,prefix:h}})}s.deleteShader(O),s.deleteShader(T),U=new fi(s,y),b=Xf(s,y)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(y,Ff)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bf++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=O,this.fragmentShader=T,this}var ip=0,Ta=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ca(t),e.set(t,n)),n}},Ca=class{constructor(t){this.id=ip++,this.code=t,this.usedTimes=0}};function sp(i,t,e,n,s,r,a){let o=new Wi,c=new Ta,l=new Set,u=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,M,R,G,z){let X=G.fog,j=z.geometry,Y=b.isMeshStandardMaterial?G.environment:null,tt=(b.isMeshStandardMaterial?e:t).get(b.envMap||Y),W=tt&&tt.mapping===Js?tt.image.height:null,dt=g[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let lt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,yt=lt!==void 0?lt.length:0,It=0;j.morphAttributes.position!==void 0&&(It=1),j.morphAttributes.normal!==void 0&&(It=2),j.morphAttributes.color!==void 0&&(It=3);let Zt,q,et,xt;if(dt){let kt=Ye[dt];Zt=kt.vertexShader,q=kt.fragmentShader}else Zt=b.vertexShader,q=b.fragmentShader,c.update(b),et=c.getVertexShaderID(b),xt=c.getFragmentShaderID(b);let ut=i.getRenderTarget(),Ct=i.state.buffers.depth.getReversed(),Pt=z.isInstancedMesh===!0,Lt=z.isBatchedMesh===!0,te=!!b.map,zt=!!b.matcap,ne=!!tt,I=!!b.aoMap,de=!!b.lightMap,Dt=!!b.bumpMap,Rt=!!b.normalMap,wt=!!b.displacementMap,Qt=!!b.emissiveMap,Et=!!b.metalnessMap,A=!!b.roughnessMap,x=b.anisotropy>0,F=b.clearcoat>0,K=b.dispersion>0,$=b.iridescence>0,Q=b.sheen>0,vt=b.transmission>0,ot=x&&!!b.anisotropyMap,pt=F&&!!b.clearcoatMap,Ot=F&&!!b.clearcoatNormalMap,nt=F&&!!b.clearcoatRoughnessMap,mt=$&&!!b.iridescenceMap,Tt=$&&!!b.iridescenceThicknessMap,N=Q&&!!b.sheenColorMap,k=Q&&!!b.sheenRoughnessMap,at=!!b.specularMap,ct=!!b.specularColorMap,gt=!!b.specularIntensityMap,E=vt&&!!b.transmissionMap,J=vt&&!!b.thicknessMap,B=!!b.gradientMap,Z=!!b.alphaMap,st=b.alphaTest>0,it=!!b.alphaHash,_t=!!b.extensions,Vt=bn;b.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Vt=i.toneMapping);let re={shaderID:dt,shaderType:b.type,shaderName:b.name,vertexShader:Zt,fragmentShader:q,defines:b.defines,customVertexShaderID:et,customFragmentShaderID:xt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:Lt,batchingColor:Lt&&z._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&z.instanceColor!==null,instancingMorph:Pt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:wi,alphaToCoverage:!!b.alphaToCoverage,map:te,matcap:zt,envMap:ne,envMapMode:ne&&tt.mapping,envMapCubeUVHeight:W,aoMap:I,lightMap:de,bumpMap:Dt,normalMap:Rt,displacementMap:d&&wt,emissiveMap:Qt,normalMapObjectSpace:Rt&&b.normalMapType===Sl,normalMapTangentSpace:Rt&&b.normalMapType===Ic,metalnessMap:Et,roughnessMap:A,anisotropy:x,anisotropyMap:ot,clearcoat:F,clearcoatMap:pt,clearcoatNormalMap:Ot,clearcoatRoughnessMap:nt,dispersion:K,iridescence:$,iridescenceMap:mt,iridescenceThicknessMap:Tt,sheen:Q,sheenColorMap:N,sheenRoughnessMap:k,specularMap:at,specularColorMap:ct,specularIntensityMap:gt,transmission:vt,transmissionMap:E,thicknessMap:J,gradientMap:B,opaque:b.transparent===!1&&b.blending===hi&&b.alphaToCoverage===!1,alphaMap:Z,alphaTest:st,alphaHash:it,combine:b.combine,mapUv:te&&y(b.map.channel),aoMapUv:I&&y(b.aoMap.channel),lightMapUv:de&&y(b.lightMap.channel),bumpMapUv:Dt&&y(b.bumpMap.channel),normalMapUv:Rt&&y(b.normalMap.channel),displacementMapUv:wt&&y(b.displacementMap.channel),emissiveMapUv:Qt&&y(b.emissiveMap.channel),metalnessMapUv:Et&&y(b.metalnessMap.channel),roughnessMapUv:A&&y(b.roughnessMap.channel),anisotropyMapUv:ot&&y(b.anisotropyMap.channel),clearcoatMapUv:pt&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:Ot&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:N&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:k&&y(b.sheenRoughnessMap.channel),specularMapUv:at&&y(b.specularMap.channel),specularColorMapUv:ct&&y(b.specularColorMap.channel),specularIntensityMapUv:gt&&y(b.specularIntensityMap.channel),transmissionMapUv:E&&y(b.transmissionMap.channel),thicknessMapUv:J&&y(b.thicknessMap.channel),alphaMapUv:Z&&y(b.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Rt||x),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!j.attributes.uv&&(te||Z),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ct,skinning:z.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:It,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:te&&b.map.isVideoTexture===!0&&Wt.getTransfer(b.map.colorSpace)===jt,decodeVideoTextureEmissive:Qt&&b.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(b.emissiveMap.colorSpace)===jt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===sn,flipSided:b.side===ye,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:_t&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&b.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return re.vertexUv1s=l.has(1),re.vertexUv2s=l.has(2),re.vertexUv3s=l.has(3),l.clear(),re}function h(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)M.push(R),M.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(w(M,b),_(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function w(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function _(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function S(b){let M=g[b.type],R;if(M){let G=Ye[M];R=Zl.clone(G.uniforms)}else R=b.uniforms;return R}function O(b,M){let R;for(let G=0,z=u.length;G<z;G++){let X=u[G];if(X.cacheKey===M){R=X,++R.usedTimes;break}}return R===void 0&&(R=new np(i,M,b,r),u.push(R)),R}function T(b){if(--b.usedTimes===0){let M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function C(b){c.remove(b)}function U(){c.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:S,acquireProgram:O,releaseProgram:T,releaseShaderCache:C,programs:u,dispose:U}}function rp(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ap(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function oc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function cc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,d,m,g,y,p){let h=i[t];return h===void 0?(h={id:f.id,object:f,geometry:d,material:m,groupOrder:g,renderOrder:f.renderOrder,z:y,group:p},i[t]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=m,h.groupOrder=g,h.renderOrder=f.renderOrder,h.z=y,h.group=p),t++,h}function o(f,d,m,g,y,p){let h=a(f,d,m,g,y,p);m.transmission>0?n.push(h):m.transparent===!0?s.push(h):e.push(h)}function c(f,d,m,g,y,p){let h=a(f,d,m,g,y,p);m.transmission>0?n.unshift(h):m.transparent===!0?s.unshift(h):e.unshift(h)}function l(f,d){e.length>1&&e.sort(f||ap),n.length>1&&n.sort(d||oc),s.length>1&&s.sort(d||oc)}function u(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function op(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new cc,i.set(n,[a])):s>=r.length?(a=new cc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function cp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Gt};break;case"SpotLight":e={position:new L,direction:new L,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function lp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var hp=0;function up(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function dp(i){let t=new cp,e=lp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new Kt,a=new Kt;function o(l){let u=0,f=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let m=0,g=0,y=0,p=0,h=0,w=0,_=0,S=0,O=0,T=0,C=0;l.sort(up);for(let b=0,M=l.length;b<M;b++){let R=l[b],G=R.color,z=R.intensity,X=R.distance,j=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=G.r*z,f+=G.g*z,d+=G.b*z;else if(R.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(R.sh.coefficients[Y],z);C++}else if(R.isDirectionalLight){let Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let tt=R.shadow,W=e.get(R);W.shadowIntensity=tt.intensity,W.shadowBias=tt.bias,W.shadowNormalBias=tt.normalBias,W.shadowRadius=tt.radius,W.shadowMapSize=tt.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=R.shadow.matrix,w++}n.directional[m]=Y,m++}else if(R.isSpotLight){let Y=t.get(R);Y.position.setFromMatrixPosition(R.matrixWorld),Y.color.copy(G).multiplyScalar(z),Y.distance=X,Y.coneCos=Math.cos(R.angle),Y.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Y.decay=R.decay,n.spot[y]=Y;let tt=R.shadow;if(R.map&&(n.spotLightMap[O]=R.map,O++,tt.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[y]=tt.matrix,R.castShadow){let W=e.get(R);W.shadowIntensity=tt.intensity,W.shadowBias=tt.bias,W.shadowNormalBias=tt.normalBias,W.shadowRadius=tt.radius,W.shadowMapSize=tt.mapSize,n.spotShadow[y]=W,n.spotShadowMap[y]=j,S++}y++}else if(R.isRectAreaLight){let Y=t.get(R);Y.color.copy(G).multiplyScalar(z),Y.halfWidth.set(R.width*.5,0,0),Y.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=Y,p++}else if(R.isPointLight){let Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),Y.distance=R.distance,Y.decay=R.decay,R.castShadow){let tt=R.shadow,W=e.get(R);W.shadowIntensity=tt.intensity,W.shadowBias=tt.bias,W.shadowNormalBias=tt.normalBias,W.shadowRadius=tt.radius,W.shadowMapSize=tt.mapSize,W.shadowCameraNear=tt.camera.near,W.shadowCameraFar=tt.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=R.shadow.matrix,_++}n.point[g]=Y,g++}else if(R.isHemisphereLight){let Y=t.get(R);Y.skyColor.copy(R.color).multiplyScalar(z),Y.groundColor.copy(R.groundColor).multiplyScalar(z),n.hemi[h]=Y,h++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==m||U.pointLength!==g||U.spotLength!==y||U.rectAreaLength!==p||U.hemiLength!==h||U.numDirectionalShadows!==w||U.numPointShadows!==_||U.numSpotShadows!==S||U.numSpotMaps!==O||U.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=y,n.rectArea.length=p,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=S+O-T,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,U.directionalLength=m,U.pointLength=g,U.spotLength=y,U.rectAreaLength=p,U.hemiLength=h,U.numDirectionalShadows=w,U.numPointShadows=_,U.numSpotShadows=S,U.numSpotMaps=O,U.numLightProbes=C,n.version=hp++)}function c(l,u){let f=0,d=0,m=0,g=0,y=0,p=u.matrixWorldInverse;for(let h=0,w=l.length;h<w;h++){let _=l[h];if(_.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),f++}else if(_.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let S=n.rectArea[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(p),d++}else if(_.isHemisphereLight){let S=n.hemi[y];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(p),y++}}}return{setup:o,setupView:c,state:n}}function lc(i){let t=new dp(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function fp(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new lc(i),t.set(s,[o])):r>=a.length?(o=new lc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ra=class extends Wn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=yl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ia=class extends Wn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},pp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mp=`uniform sampler2D shadow_pass;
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
}`;function gp(i,t,e){let n=new Xi,s=new Ht,r=new Ht,a=new $t,o=new Ra({depthPacking:Ml}),c=new Ia,l={},u=e.maxTextureSize,f={[An]:ye,[ye]:An,[sn]:sn},d=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:pp,fragmentShader:mp}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new He;g.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Xt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vc;let h=this.type;this.render=function(T,C,U){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Sn),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let z=h!==nn&&this.type===nn,X=h===nn&&this.type!==nn;for(let j=0,Y=T.length;j<Y;j++){let tt=T[j],W=tt.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let dt=W.getFrameExtents();if(s.multiply(dt),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/dt.x),s.x=r.x*dt.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/dt.y),s.y=r.y*dt.y,W.mapSize.y=r.y)),W.map===null||z===!0||X===!0){let yt=this.type!==nn?{minFilter:Pe,magFilter:Pe}:{};W.map!==null&&W.map.dispose(),W.map=new ln(s.x,s.y,yt),W.map.texture.name=tt.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let lt=W.getViewportCount();for(let yt=0;yt<lt;yt++){let It=W.getViewport(yt);a.set(r.x*It.x,r.y*It.y,r.x*It.z,r.y*It.w),G.viewport(a),W.updateMatrices(tt,yt),n=W.getFrustum(),S(C,U,W.camera,tt,this.type)}W.isPointLightShadow!==!0&&this.type===nn&&w(W,U),W.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(b,M,R)};function w(T,C){let U=t.update(y);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ln(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,U,d,y,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,U,m,y,null)}function _(T,C,U,b){let M=null,R=U.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)M=R;else if(M=U.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let G=M.uuid,z=C.uuid,X=l[G];X===void 0&&(X={},l[G]=X);let j=X[z];j===void 0&&(j=M.clone(),X[z]=j,C.addEventListener("dispose",O)),M=j}if(M.visible=C.visible,M.wireframe=C.wireframe,b===nn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:f[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let G=i.properties.get(M);G.light=U}return M}function S(T,C,U,b,M){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===nn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,T.matrixWorld);let z=t.update(T),X=T.material;if(Array.isArray(X)){let j=z.groups;for(let Y=0,tt=j.length;Y<tt;Y++){let W=j[Y],dt=X[W.materialIndex];if(dt&&dt.visible){let lt=_(T,dt,b,M);T.onBeforeShadow(i,T,C,U,z,lt,W),i.renderBufferDirect(U,null,z,lt,T,W),T.onAfterShadow(i,T,C,U,z,lt,W)}}}else if(X.visible){let j=_(T,X,b,M);T.onBeforeShadow(i,T,C,U,z,j,null),i.renderBufferDirect(U,null,z,j,T,null),T.onAfterShadow(i,T,C,U,z,j,null)}}let G=T.children;for(let z=0,X=G.length;z<X;z++)S(G[z],C,U,b,M)}function O(T){T.target.removeEventListener("dispose",O);for(let U in l){let b=l[U],M=T.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var xp={[Lr]:Nr,[Fr]:zr,[Br]:Vr,[pi]:Or,[Nr]:Lr,[zr]:Fr,[Vr]:Br,[Or]:pi};function vp(i,t){function e(){let E=!1,J=new $t,B=null,Z=new $t(0,0,0,0);return{setMask:function(st){B!==st&&!E&&(i.colorMask(st,st,st,st),B=st)},setLocked:function(st){E=st},setClear:function(st,it,_t,Vt,re){re===!0&&(st*=Vt,it*=Vt,_t*=Vt),J.set(st,it,_t,Vt),Z.equals(J)===!1&&(i.clearColor(st,it,_t,Vt),Z.copy(J))},reset:function(){E=!1,B=null,Z.set(-1,0,0,0)}}}function n(){let E=!1,J=!1,B=null,Z=null,st=null;return{setReversed:function(it){if(J!==it){let _t=t.get("EXT_clip_control");J?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT);let Vt=st;st=null,this.setClear(Vt)}J=it},getReversed:function(){return J},setTest:function(it){it?ut(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(it){B!==it&&!E&&(i.depthMask(it),B=it)},setFunc:function(it){if(J&&(it=xp[it]),Z!==it){switch(it){case Lr:i.depthFunc(i.NEVER);break;case Nr:i.depthFunc(i.ALWAYS);break;case Fr:i.depthFunc(i.LESS);break;case pi:i.depthFunc(i.LEQUAL);break;case Br:i.depthFunc(i.EQUAL);break;case Or:i.depthFunc(i.GEQUAL);break;case zr:i.depthFunc(i.GREATER);break;case Vr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=it}},setLocked:function(it){E=it},setClear:function(it){st!==it&&(J&&(it=1-it),i.clearDepth(it),st=it)},reset:function(){E=!1,B=null,Z=null,st=null,J=!1}}}function s(){let E=!1,J=null,B=null,Z=null,st=null,it=null,_t=null,Vt=null,re=null;return{setTest:function(kt){E||(kt?ut(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(kt){J!==kt&&!E&&(i.stencilMask(kt),J=kt)},setFunc:function(kt,oe,fe){(B!==kt||Z!==oe||st!==fe)&&(i.stencilFunc(kt,oe,fe),B=kt,Z=oe,st=fe)},setOp:function(kt,oe,fe){(it!==kt||_t!==oe||Vt!==fe)&&(i.stencilOp(kt,oe,fe),it=kt,_t=oe,Vt=fe)},setLocked:function(kt){E=kt},setClear:function(kt){re!==kt&&(i.clearStencil(kt),re=kt)},reset:function(){E=!1,J=null,B=null,Z=null,st=null,it=null,_t=null,Vt=null,re=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,u={},f={},d=new WeakMap,m=[],g=null,y=!1,p=null,h=null,w=null,_=null,S=null,O=null,T=null,C=new Gt(0,0,0),U=0,b=!1,M=null,R=null,G=null,z=null,X=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,tt=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(W)[1]),Y=tt>=1):W.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Y=tt>=2);let dt=null,lt={},yt=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),Zt=new $t().fromArray(yt),q=new $t().fromArray(It);function et(E,J,B,Z){let st=new Uint8Array(4),it=i.createTexture();i.bindTexture(E,it),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let _t=0;_t<B;_t++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(J+_t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return it}let xt={};xt[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(i.DEPTH_TEST),a.setFunc(pi),Dt(!1),Rt(uo),ut(i.CULL_FACE),I(Sn);function ut(E){u[E]!==!0&&(i.enable(E),u[E]=!0)}function Ct(E){u[E]!==!1&&(i.disable(E),u[E]=!1)}function Pt(E,J){return f[E]!==J?(i.bindFramebuffer(E,J),f[E]=J,E===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=J),E===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=J),!0):!1}function Lt(E,J){let B=m,Z=!1;if(E){B=d.get(J),B===void 0&&(B=[],d.set(J,B));let st=E.textures;if(B.length!==st.length||B[0]!==i.COLOR_ATTACHMENT0){for(let it=0,_t=st.length;it<_t;it++)B[it]=i.COLOR_ATTACHMENT0+it;B.length=st.length,Z=!0}}else B[0]!==i.BACK&&(B[0]=i.BACK,Z=!0);Z&&i.drawBuffers(B)}function te(E){return g!==E?(i.useProgram(E),g=E,!0):!1}let zt={[Bn]:i.FUNC_ADD,[Zc]:i.FUNC_SUBTRACT,[Qc]:i.FUNC_REVERSE_SUBTRACT};zt[qc]=i.MIN,zt[Jc]=i.MAX;let ne={[Kc]:i.ZERO,[jc]:i.ONE,[$c]:i.SRC_COLOR,[Dr]:i.SRC_ALPHA,[rl]:i.SRC_ALPHA_SATURATE,[il]:i.DST_COLOR,[el]:i.DST_ALPHA,[tl]:i.ONE_MINUS_SRC_COLOR,[Ur]:i.ONE_MINUS_SRC_ALPHA,[sl]:i.ONE_MINUS_DST_COLOR,[nl]:i.ONE_MINUS_DST_ALPHA,[al]:i.CONSTANT_COLOR,[ol]:i.ONE_MINUS_CONSTANT_COLOR,[cl]:i.CONSTANT_ALPHA,[ll]:i.ONE_MINUS_CONSTANT_ALPHA};function I(E,J,B,Z,st,it,_t,Vt,re,kt){if(E===Sn){y===!0&&(Ct(i.BLEND),y=!1);return}if(y===!1&&(ut(i.BLEND),y=!0),E!==Yc){if(E!==p||kt!==b){if((h!==Bn||S!==Bn)&&(i.blendEquation(i.FUNC_ADD),h=Bn,S=Bn),kt)switch(E){case hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ki:i.blendFunc(i.ONE,i.ONE);break;case fo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case po:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}else switch(E){case hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ki:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case fo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case po:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}w=null,_=null,O=null,T=null,C.set(0,0,0),U=0,p=E,b=kt}return}st=st||J,it=it||B,_t=_t||Z,(J!==h||st!==S)&&(i.blendEquationSeparate(zt[J],zt[st]),h=J,S=st),(B!==w||Z!==_||it!==O||_t!==T)&&(i.blendFuncSeparate(ne[B],ne[Z],ne[it],ne[_t]),w=B,_=Z,O=it,T=_t),(Vt.equals(C)===!1||re!==U)&&(i.blendColor(Vt.r,Vt.g,Vt.b,re),C.copy(Vt),U=re),p=E,b=!1}function de(E,J){E.side===sn?Ct(i.CULL_FACE):ut(i.CULL_FACE);let B=E.side===ye;J&&(B=!B),Dt(B),E.blending===hi&&E.transparent===!1?I(Sn):I(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),a.setFunc(E.depthFunc),a.setTest(E.depthTest),a.setMask(E.depthWrite),r.setMask(E.colorWrite);let Z=E.stencilWrite;o.setTest(Z),Z&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Qt(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(E){M!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),M=E)}function Rt(E){E!==Gc?(ut(i.CULL_FACE),E!==R&&(E===uo?i.cullFace(i.BACK):E===Wc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),R=E}function wt(E){E!==G&&(Y&&i.lineWidth(E),G=E)}function Qt(E,J,B){E?(ut(i.POLYGON_OFFSET_FILL),(z!==J||X!==B)&&(i.polygonOffset(J,B),z=J,X=B)):Ct(i.POLYGON_OFFSET_FILL)}function Et(E){E?ut(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function A(E){E===void 0&&(E=i.TEXTURE0+j-1),dt!==E&&(i.activeTexture(E),dt=E)}function x(E,J,B){B===void 0&&(dt===null?B=i.TEXTURE0+j-1:B=dt);let Z=lt[B];Z===void 0&&(Z={type:void 0,texture:void 0},lt[B]=Z),(Z.type!==E||Z.texture!==J)&&(dt!==B&&(i.activeTexture(B),dt=B),i.bindTexture(E,J||xt[E]),Z.type=E,Z.texture=J)}function F(){let E=lt[dt];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function $(){try{i.compressedTexImage3D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function vt(){try{i.texSubImage3D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function ot(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function pt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Ot(){try{i.texStorage2D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function mt(){try{i.texImage2D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Tt(){try{i.texImage3D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function N(E){Zt.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),Zt.copy(E))}function k(E){q.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),q.copy(E))}function at(E,J){let B=l.get(J);B===void 0&&(B=new WeakMap,l.set(J,B));let Z=B.get(E);Z===void 0&&(Z=i.getUniformBlockIndex(J,E.name),B.set(E,Z))}function ct(E,J){let Z=l.get(J).get(E);c.get(J)!==Z&&(i.uniformBlockBinding(J,Z,E.__bindingPointIndex),c.set(J,Z))}function gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},dt=null,lt={},f={},d=new WeakMap,m=[],g=null,y=!1,p=null,h=null,w=null,_=null,S=null,O=null,T=null,C=new Gt(0,0,0),U=0,b=!1,M=null,R=null,G=null,z=null,X=null,Zt.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:Ct,bindFramebuffer:Pt,drawBuffers:Lt,useProgram:te,setBlending:I,setMaterial:de,setFlipSided:Dt,setCullFace:Rt,setLineWidth:wt,setPolygonOffset:Qt,setScissorTest:Et,activeTexture:A,bindTexture:x,unbindTexture:F,compressedTexImage2D:K,compressedTexImage3D:$,texImage2D:mt,texImage3D:Tt,updateUBOMapping:at,uniformBlockBinding:ct,texStorage2D:Ot,texStorage3D:nt,texSubImage2D:Q,texSubImage3D:vt,compressedTexSubImage2D:ot,compressedTexSubImage3D:pt,scissor:N,viewport:k,reset:gt}}function hc(i,t,e,n){let s=yp(n);switch(e){case _c:return i*t;case Ec:return i*t;case Tc:return i*t*2;case ja:return i*t/s.components*s.byteLength;case $a:return i*t/s.components*s.byteLength;case Cc:return i*t*2/s.components*s.byteLength;case to:return i*t*2/s.components*s.byteLength;case wc:return i*t*3/s.components*s.byteLength;case ke:return i*t*4/s.components*s.byteLength;case eo:return i*t*4/s.components*s.byteLength;case As:case _s:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ws:case Es:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xr:case Zr:return Math.max(i,16)*Math.max(t,8)/4;case Wr:case Yr:return Math.max(i,8)*Math.max(t,8)/2;case Qr:case qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $r:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ta:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ea:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case na:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ia:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ra:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case aa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case oa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ca:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case la:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ha:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ts:case ua:case da:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Rc:case fa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case pa:case ma:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yp(i){switch(i){case cn:case Sc:return{byteLength:1,components:1};case Gi:case bc:case Qi:return{byteLength:2,components:1};case Ja:case Ka:return{byteLength:2,components:4};case Hn:case qa:case Qe:return{byteLength:4,components:1};case Ac:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Mp(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ht,u=new WeakMap,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,x){return m?new OffscreenCanvas(A,x):Is("canvas")}function y(A,x,F){let K=1,$=Et(A);if(($.width>F||$.height>F)&&(K=F/Math.max($.width,$.height)),K<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Q=Math.floor(K*$.width),vt=Math.floor(K*$.height);f===void 0&&(f=g(Q,vt));let ot=x?g(Q,vt):f;return ot.width=Q,ot.height=vt,ot.getContext("2d").drawImage(A,0,0,Q,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+Q+"x"+vt+")."),ot}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),A;return A}function p(A){return A.generateMipmaps}function h(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(A,x,F,K,$=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Q=x;if(x===i.RED&&(F===i.FLOAT&&(Q=i.R32F),F===i.HALF_FLOAT&&(Q=i.R16F),F===i.UNSIGNED_BYTE&&(Q=i.R8)),x===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.R8UI),F===i.UNSIGNED_SHORT&&(Q=i.R16UI),F===i.UNSIGNED_INT&&(Q=i.R32UI),F===i.BYTE&&(Q=i.R8I),F===i.SHORT&&(Q=i.R16I),F===i.INT&&(Q=i.R32I)),x===i.RG&&(F===i.FLOAT&&(Q=i.RG32F),F===i.HALF_FLOAT&&(Q=i.RG16F),F===i.UNSIGNED_BYTE&&(Q=i.RG8)),x===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RG8UI),F===i.UNSIGNED_SHORT&&(Q=i.RG16UI),F===i.UNSIGNED_INT&&(Q=i.RG32UI),F===i.BYTE&&(Q=i.RG8I),F===i.SHORT&&(Q=i.RG16I),F===i.INT&&(Q=i.RG32I)),x===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),F===i.UNSIGNED_INT&&(Q=i.RGB32UI),F===i.BYTE&&(Q=i.RGB8I),F===i.SHORT&&(Q=i.RGB16I),F===i.INT&&(Q=i.RGB32I)),x===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),F===i.UNSIGNED_INT&&(Q=i.RGBA32UI),F===i.BYTE&&(Q=i.RGBA8I),F===i.SHORT&&(Q=i.RGBA16I),F===i.INT&&(Q=i.RGBA32I)),x===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),x===i.RGBA){let vt=$?Ks:Wt.getTransfer(K);F===i.FLOAT&&(Q=i.RGBA32F),F===i.HALF_FLOAT&&(Q=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Q=vt===jt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function S(A,x){let F;return A?x===null||x===Hn||x===xi?F=i.DEPTH24_STENCIL8:x===Qe?F=i.DEPTH32F_STENCIL8:x===Gi&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Hn||x===xi?F=i.DEPTH_COMPONENT24:x===Qe?F=i.DEPTH_COMPONENT32F:x===Gi&&(F=i.DEPTH_COMPONENT16),F}function O(A,x){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==Pe&&A.minFilter!==Ze?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function T(A){let x=A.target;x.removeEventListener("dispose",T),U(x),x.isVideoTexture&&u.delete(x)}function C(A){let x=A.target;x.removeEventListener("dispose",C),M(x)}function U(A){let x=n.get(A);if(x.__webglInit===void 0)return;let F=A.source,K=d.get(F);if(K){let $=K[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&b(A),Object.keys(K).length===0&&d.delete(F)}n.remove(A)}function b(A){let x=n.get(A);i.deleteTexture(x.__webglTexture);let F=A.source,K=d.get(F);delete K[x.__cacheKey],a.memory.textures--}function M(A){let x=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let $=0;$<x.__webglFramebuffer[K].length;$++)i.deleteFramebuffer(x.__webglFramebuffer[K][$]);else i.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)i.deleteFramebuffer(x.__webglFramebuffer[K]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let F=A.textures;for(let K=0,$=F.length;K<$;K++){let Q=n.get(F[K]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(F[K])}n.remove(A)}let R=0;function G(){R=0}function z(){let A=R;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),R+=1,A}function X(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function j(A,x){let F=n.get(A);if(A.isVideoTexture&&wt(A),A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){let K=A.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(F,A,x);return}}e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+x)}function Y(A,x){let F=n.get(A);if(A.version>0&&F.__version!==A.version){q(F,A,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+x)}function tt(A,x){let F=n.get(A);if(A.version>0&&F.__version!==A.version){q(F,A,x);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+x)}function W(A,x){let F=n.get(A);if(A.version>0&&F.__version!==A.version){et(F,A,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+x)}let dt={[Hi]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[Gr]:i.MIRRORED_REPEAT},lt={[Pe]:i.NEAREST,[vl]:i.NEAREST_MIPMAP_NEAREST,[ts]:i.NEAREST_MIPMAP_LINEAR,[Ze]:i.LINEAR,[tr]:i.LINEAR_MIPMAP_NEAREST,[kn]:i.LINEAR_MIPMAP_LINEAR},yt={[bl]:i.NEVER,[Cl]:i.ALWAYS,[Al]:i.LESS,[Pc]:i.LEQUAL,[_l]:i.EQUAL,[Tl]:i.GEQUAL,[wl]:i.GREATER,[El]:i.NOTEQUAL};function It(A,x){if(x.type===Qe&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Ze||x.magFilter===tr||x.magFilter===ts||x.magFilter===kn||x.minFilter===Ze||x.minFilter===tr||x.minFilter===ts||x.minFilter===kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,dt[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,dt[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,dt[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,lt[x.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,lt[x.minFilter]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,yt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Pe||x.minFilter!==ts&&x.minFilter!==kn||x.type===Qe&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Zt(A,x){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",T));let K=x.source,$=d.get(K);$===void 0&&($={},d.set(K,$));let Q=X(x);if(Q!==A.__cacheKey){$[Q]===void 0&&($[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),$[Q].usedTimes++;let vt=$[A.__cacheKey];vt!==void 0&&($[A.__cacheKey].usedTimes--,vt.usedTimes===0&&b(x)),A.__cacheKey=Q,A.__webglTexture=$[Q].texture}return F}function q(A,x,F){let K=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(K=i.TEXTURE_3D);let $=Zt(A,x),Q=x.source;e.bindTexture(K,A.__webglTexture,i.TEXTURE0+F);let vt=n.get(Q);if(Q.version!==vt.__version||$===!0){e.activeTexture(i.TEXTURE0+F);let ot=Wt.getPrimaries(Wt.workingColorSpace),pt=x.colorSpace===Mn?null:Wt.getPrimaries(x.colorSpace),Ot=x.colorSpace===Mn||ot===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let nt=y(x.image,!1,s.maxTextureSize);nt=Qt(x,nt);let mt=r.convert(x.format,x.colorSpace),Tt=r.convert(x.type),N=_(x.internalFormat,mt,Tt,x.colorSpace,x.isVideoTexture);It(K,x);let k,at=x.mipmaps,ct=x.isVideoTexture!==!0,gt=vt.__version===void 0||$===!0,E=Q.dataReady,J=O(x,nt);if(x.isDepthTexture)N=S(x.format===vi,x.type),gt&&(ct?e.texStorage2D(i.TEXTURE_2D,1,N,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,N,nt.width,nt.height,0,mt,Tt,null));else if(x.isDataTexture)if(at.length>0){ct&&gt&&e.texStorage2D(i.TEXTURE_2D,J,N,at[0].width,at[0].height);for(let B=0,Z=at.length;B<Z;B++)k=at[B],ct?E&&e.texSubImage2D(i.TEXTURE_2D,B,0,0,k.width,k.height,mt,Tt,k.data):e.texImage2D(i.TEXTURE_2D,B,N,k.width,k.height,0,mt,Tt,k.data);x.generateMipmaps=!1}else ct?(gt&&e.texStorage2D(i.TEXTURE_2D,J,N,nt.width,nt.height),E&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,mt,Tt,nt.data)):e.texImage2D(i.TEXTURE_2D,0,N,nt.width,nt.height,0,mt,Tt,nt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ct&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,J,N,at[0].width,at[0].height,nt.depth);for(let B=0,Z=at.length;B<Z;B++)if(k=at[B],x.format!==ke)if(mt!==null)if(ct){if(E)if(x.layerUpdates.size>0){let st=hc(k.width,k.height,x.format,x.type);for(let it of x.layerUpdates){let _t=k.data.subarray(it*st/k.data.BYTES_PER_ELEMENT,(it+1)*st/k.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,it,k.width,k.height,1,mt,_t)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,0,k.width,k.height,nt.depth,mt,k.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,B,N,k.width,k.height,nt.depth,0,k.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?E&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,0,k.width,k.height,nt.depth,mt,Tt,k.data):e.texImage3D(i.TEXTURE_2D_ARRAY,B,N,k.width,k.height,nt.depth,0,mt,Tt,k.data)}else{ct&&gt&&e.texStorage2D(i.TEXTURE_2D,J,N,at[0].width,at[0].height);for(let B=0,Z=at.length;B<Z;B++)k=at[B],x.format!==ke?mt!==null?ct?E&&e.compressedTexSubImage2D(i.TEXTURE_2D,B,0,0,k.width,k.height,mt,k.data):e.compressedTexImage2D(i.TEXTURE_2D,B,N,k.width,k.height,0,k.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?E&&e.texSubImage2D(i.TEXTURE_2D,B,0,0,k.width,k.height,mt,Tt,k.data):e.texImage2D(i.TEXTURE_2D,B,N,k.width,k.height,0,mt,Tt,k.data)}else if(x.isDataArrayTexture)if(ct){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,J,N,nt.width,nt.height,nt.depth),E)if(x.layerUpdates.size>0){let B=hc(nt.width,nt.height,x.format,x.type);for(let Z of x.layerUpdates){let st=nt.data.subarray(Z*B/nt.data.BYTES_PER_ELEMENT,(Z+1)*B/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,nt.width,nt.height,1,mt,Tt,st)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,mt,Tt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,nt.width,nt.height,nt.depth,0,mt,Tt,nt.data);else if(x.isData3DTexture)ct?(gt&&e.texStorage3D(i.TEXTURE_3D,J,N,nt.width,nt.height,nt.depth),E&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,mt,Tt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,N,nt.width,nt.height,nt.depth,0,mt,Tt,nt.data);else if(x.isFramebufferTexture){if(gt)if(ct)e.texStorage2D(i.TEXTURE_2D,J,N,nt.width,nt.height);else{let B=nt.width,Z=nt.height;for(let st=0;st<J;st++)e.texImage2D(i.TEXTURE_2D,st,N,B,Z,0,mt,Tt,null),B>>=1,Z>>=1}}else if(at.length>0){if(ct&&gt){let B=Et(at[0]);e.texStorage2D(i.TEXTURE_2D,J,N,B.width,B.height)}for(let B=0,Z=at.length;B<Z;B++)k=at[B],ct?E&&e.texSubImage2D(i.TEXTURE_2D,B,0,0,mt,Tt,k):e.texImage2D(i.TEXTURE_2D,B,N,mt,Tt,k);x.generateMipmaps=!1}else if(ct){if(gt){let B=Et(nt);e.texStorage2D(i.TEXTURE_2D,J,N,B.width,B.height)}E&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Tt,nt)}else e.texImage2D(i.TEXTURE_2D,0,N,mt,Tt,nt);p(x)&&h(K),vt.__version=Q.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function et(A,x,F){if(x.image.length!==6)return;let K=Zt(A,x),$=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+F);let Q=n.get($);if($.version!==Q.__version||K===!0){e.activeTexture(i.TEXTURE0+F);let vt=Wt.getPrimaries(Wt.workingColorSpace),ot=x.colorSpace===Mn?null:Wt.getPrimaries(x.colorSpace),pt=x.colorSpace===Mn||vt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Ot=x.isCompressedTexture||x.image[0].isCompressedTexture,nt=x.image[0]&&x.image[0].isDataTexture,mt=[];for(let Z=0;Z<6;Z++)!Ot&&!nt?mt[Z]=y(x.image[Z],!0,s.maxCubemapSize):mt[Z]=nt?x.image[Z].image:x.image[Z],mt[Z]=Qt(x,mt[Z]);let Tt=mt[0],N=r.convert(x.format,x.colorSpace),k=r.convert(x.type),at=_(x.internalFormat,N,k,x.colorSpace),ct=x.isVideoTexture!==!0,gt=Q.__version===void 0||K===!0,E=$.dataReady,J=O(x,Tt);It(i.TEXTURE_CUBE_MAP,x);let B;if(Ot){ct&&gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,J,at,Tt.width,Tt.height);for(let Z=0;Z<6;Z++){B=mt[Z].mipmaps;for(let st=0;st<B.length;st++){let it=B[st];x.format!==ke?N!==null?ct?E&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,st,0,0,it.width,it.height,N,it.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,st,at,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?E&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,st,0,0,it.width,it.height,N,k,it.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,st,at,it.width,it.height,0,N,k,it.data)}}}else{if(B=x.mipmaps,ct&&gt){B.length>0&&J++;let Z=Et(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,J,at,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(nt){ct?E&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,mt[Z].width,mt[Z].height,N,k,mt[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,at,mt[Z].width,mt[Z].height,0,N,k,mt[Z].data);for(let st=0;st<B.length;st++){let _t=B[st].image[Z].image;ct?E&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,st+1,0,0,_t.width,_t.height,N,k,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,st+1,at,_t.width,_t.height,0,N,k,_t.data)}}else{ct?E&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,N,k,mt[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,at,N,k,mt[Z]);for(let st=0;st<B.length;st++){let it=B[st];ct?E&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,st+1,0,0,N,k,it.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,st+1,at,N,k,it.image[Z])}}}p(x)&&h(i.TEXTURE_CUBE_MAP),Q.__version=$.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function xt(A,x,F,K,$,Q){let vt=r.convert(F.format,F.colorSpace),ot=r.convert(F.type),pt=_(F.internalFormat,vt,ot,F.colorSpace),Ot=n.get(x),nt=n.get(F);if(nt.__renderTarget=x,!Ot.__hasExternalTextures){let mt=Math.max(1,x.width>>Q),Tt=Math.max(1,x.height>>Q);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,Q,pt,mt,Tt,x.depth,0,vt,ot,null):e.texImage2D($,Q,pt,mt,Tt,0,vt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),Rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,$,nt.__webglTexture,0,Dt(x)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,$,nt.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(A,x,F){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){let K=x.depthTexture,$=K&&K.isDepthTexture?K.type:null,Q=S(x.stencilBuffer,$),vt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=Dt(x);Rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,Q,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,Q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Q,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,A)}else{let K=x.textures;for(let $=0;$<K.length;$++){let Q=K[$],vt=r.convert(Q.format,Q.colorSpace),ot=r.convert(Q.type),pt=_(Q.internalFormat,vt,ot,Q.colorSpace),Ot=Dt(x);F&&Rt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,pt,x.width,x.height):Rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot,pt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,pt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(x.depthTexture);K.__renderTarget=x,(!K.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),j(x.depthTexture,0);let $=K.__webglTexture,Q=Dt(x);if(x.depthTexture.format===ui)Rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(x.depthTexture.format===vi)Rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Pt(A){let x=n.get(A),F=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let K=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),K){let $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,K.removeEventListener("dispose",$)};K.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=K}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Ct(x.__webglFramebuffer,A)}else if(F){x.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[K]),x.__webglDepthbuffer[K]===void 0)x.__webglDepthbuffer[K]=i.createRenderbuffer(),ut(x.__webglDepthbuffer[K],A,!1);else{let $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=x.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ut(x.__webglDepthbuffer,A,!1);else{let K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,$)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(A,x,F){let K=n.get(A);x!==void 0&&xt(K.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Pt(A)}function te(A){let x=A.texture,F=n.get(A),K=n.get(x);A.addEventListener("dispose",C);let $=A.textures,Q=A.isWebGLCubeRenderTarget===!0,vt=$.length>1;if(vt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=x.version,a.memory.textures++),Q){F.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer[ot]=[];for(let pt=0;pt<x.mipmaps.length;pt++)F.__webglFramebuffer[ot][pt]=i.createFramebuffer()}else F.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer=[];for(let ot=0;ot<x.mipmaps.length;ot++)F.__webglFramebuffer[ot]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(vt)for(let ot=0,pt=$.length;ot<pt;ot++){let Ot=n.get($[ot]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Rt(A)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ot=0;ot<$.length;ot++){let pt=$[ot];F.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[ot]);let Ot=r.convert(pt.format,pt.colorSpace),nt=r.convert(pt.type),mt=_(pt.internalFormat,Ot,nt,pt.colorSpace,A.isXRRenderTarget===!0),Tt=Dt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,mt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,F.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(F.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),It(i.TEXTURE_CUBE_MAP,x);for(let ot=0;ot<6;ot++)if(x.mipmaps&&x.mipmaps.length>0)for(let pt=0;pt<x.mipmaps.length;pt++)xt(F.__webglFramebuffer[ot][pt],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,pt);else xt(F.__webglFramebuffer[ot],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);p(x)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let ot=0,pt=$.length;ot<pt;ot++){let Ot=$[ot],nt=n.get(Ot);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),It(i.TEXTURE_2D,Ot),xt(F.__webglFramebuffer,A,Ot,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,0),p(Ot)&&h(i.TEXTURE_2D)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ot=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,K.__webglTexture),It(ot,x),x.mipmaps&&x.mipmaps.length>0)for(let pt=0;pt<x.mipmaps.length;pt++)xt(F.__webglFramebuffer[pt],A,x,i.COLOR_ATTACHMENT0,ot,pt);else xt(F.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,ot,0);p(x)&&h(ot),e.unbindTexture()}A.depthBuffer&&Pt(A)}function zt(A){let x=A.textures;for(let F=0,K=x.length;F<K;F++){let $=x[F];if(p($)){let Q=w(A),vt=n.get($).__webglTexture;e.bindTexture(Q,vt),h(Q),e.unbindTexture()}}}let ne=[],I=[];function de(A){if(A.samples>0){if(Rt(A)===!1){let x=A.textures,F=A.width,K=A.height,$=i.COLOR_BUFFER_BIT,Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(A),ot=x.length>1;if(ot)for(let pt=0;pt<x.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let pt=0;pt<x.length;pt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[pt]);let Ot=n.get(x[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ot,0)}i.blitFramebuffer(0,0,F,K,0,0,F,K,$,i.NEAREST),c===!0&&(ne.length=0,I.length=0,ne.push(i.COLOR_ATTACHMENT0+pt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ne.push(Q),I.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let pt=0;pt<x.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[pt]);let Ot=n.get(x[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Dt(A){return Math.min(s.maxSamples,A.samples)}function Rt(A){let x=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function wt(A){let x=a.render.frame;u.get(A)!==x&&(u.set(A,x),A.update())}function Qt(A,x){let F=A.colorSpace,K=A.format,$=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==wi&&F!==Mn&&(Wt.getTransfer(F)===jt?(K!==ke||$!==cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),x}function Et(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=G,this.setTexture2D=j,this.setTexture2DArray=Y,this.setTexture3D=tt,this.setTextureCube=W,this.rebindTextures=Lt,this.setupRenderTarget=te,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Rt}function Sp(i,t){function e(n,s=Mn){let r,a=Wt.getTransfer(s);if(n===cn)return i.UNSIGNED_BYTE;if(n===Ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ac)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sc)return i.BYTE;if(n===bc)return i.SHORT;if(n===Gi)return i.UNSIGNED_SHORT;if(n===qa)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===Qe)return i.FLOAT;if(n===Qi)return i.HALF_FLOAT;if(n===_c)return i.ALPHA;if(n===wc)return i.RGB;if(n===ke)return i.RGBA;if(n===Ec)return i.LUMINANCE;if(n===Tc)return i.LUMINANCE_ALPHA;if(n===ui)return i.DEPTH_COMPONENT;if(n===vi)return i.DEPTH_STENCIL;if(n===ja)return i.RED;if(n===$a)return i.RED_INTEGER;if(n===Cc)return i.RG;if(n===to)return i.RG_INTEGER;if(n===eo)return i.RGBA_INTEGER;if(n===As||n===_s||n===ws||n===Es)if(a===jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===As)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Es)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===As)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_s)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ws)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Es)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wr||n===Xr||n===Yr||n===Zr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qr||n===qr||n===Jr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qr||n===qr)return a===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jr)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Kr||n===jr||n===$r||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===aa||n===oa||n===ca||n===la||n===ha)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Kr)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jr)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$r)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ta)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ea)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===na)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ia)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ra)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===aa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ca)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===la)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ha)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ts||n===ua||n===da)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ts)return a===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ua)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===da)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rc||n===fa||n===pa||n===ma)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ts)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ma)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Pa=class extends ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},an=class extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}},bp={type:"move"},Vi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),h=this._getHandJoint(l,y);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),m=.02,g=.005;l.inputState.pinching&&d>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new an;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ap=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_p=`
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

}`,Da=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new we,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Te({vertexShader:Ap,fragmentShader:_p,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ua=class extends _n{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,f=null,d=null,m=null,g=null,y=new Da,p=e.getContextAttributes(),h=null,w=null,_=[],S=[],O=new Ht,T=null,C=new ve;C.viewport=new $t;let U=new ve;U.viewport=new $t;let b=[C,U],M=new Pa,R=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let et=_[q];return et===void 0&&(et=new Vi,_[q]=et),et.getTargetRaySpace()},this.getControllerGrip=function(q){let et=_[q];return et===void 0&&(et=new Vi,_[q]=et),et.getGripSpace()},this.getHand=function(q){let et=_[q];return et===void 0&&(et=new Vi,_[q]=et),et.getHandSpace()};function z(q){let et=S.indexOf(q.inputSource);if(et===-1)return;let xt=_[et];xt!==void 0&&(xt.update(q.inputSource,q.frame,l||a),xt.dispatchEvent({type:q.type,data:q.inputSource}))}function X(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",j);for(let q=0;q<_.length;q++){let et=S[q];et!==null&&(S[q]=null,_[q].disconnect(et))}R=null,G=null,y.reset(),t.setRenderTarget(h),m=null,d=null,f=null,s=null,w=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(h=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",j),p.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(O),s.renderState.layers===void 0){let et={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new ln(m.framebufferWidth,m.framebufferHeight,{format:ke,type:cn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let et=null,xt=null,ut=null;p.depth&&(ut=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=p.stencil?vi:ui,xt=p.stencil?xi:Hn);let Ct={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(Ct),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new ln(d.textureWidth,d.textureHeight,{format:ke,type:cn,depthTexture:new zs(d.textureWidth,d.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function j(q){for(let et=0;et<q.removed.length;et++){let xt=q.removed[et],ut=S.indexOf(xt);ut>=0&&(S[ut]=null,_[ut].disconnect(xt))}for(let et=0;et<q.added.length;et++){let xt=q.added[et],ut=S.indexOf(xt);if(ut===-1){for(let Pt=0;Pt<_.length;Pt++)if(Pt>=S.length){S.push(xt),ut=Pt;break}else if(S[Pt]===null){S[Pt]=xt,ut=Pt;break}if(ut===-1)break}let Ct=_[ut];Ct&&Ct.connect(xt)}}let Y=new L,tt=new L;function W(q,et,xt){Y.setFromMatrixPosition(et.matrixWorld),tt.setFromMatrixPosition(xt.matrixWorld);let ut=Y.distanceTo(tt),Ct=et.projectionMatrix.elements,Pt=xt.projectionMatrix.elements,Lt=Ct[14]/(Ct[10]-1),te=Ct[14]/(Ct[10]+1),zt=(Ct[9]+1)/Ct[5],ne=(Ct[9]-1)/Ct[5],I=(Ct[8]-1)/Ct[0],de=(Pt[8]+1)/Pt[0],Dt=Lt*I,Rt=Lt*de,wt=ut/(-I+de),Qt=wt*-I;if(et.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Qt),q.translateZ(wt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ct[10]===-1)q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let Et=Lt+wt,A=te+wt,x=Dt-Qt,F=Rt+(ut-Qt),K=zt*te/A*Et,$=ne*te/A*Et;q.projectionMatrix.makePerspective(x,F,K,$,Et,A),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function dt(q,et){et===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(et.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let et=q.near,xt=q.far;y.texture!==null&&(y.depthNear>0&&(et=y.depthNear),y.depthFar>0&&(xt=y.depthFar)),M.near=U.near=C.near=et,M.far=U.far=C.far=xt,(R!==M.near||G!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,G=M.far),C.layers.mask=q.layers.mask|2,U.layers.mask=q.layers.mask|4,M.layers.mask=C.layers.mask|U.layers.mask;let ut=q.parent,Ct=M.cameras;dt(M,ut);for(let Pt=0;Pt<Ct.length;Pt++)dt(Ct[Pt],ut);Ct.length===2?W(M,C,U):M.projectionMatrix.copy(C.projectionMatrix),lt(q,M,ut)};function lt(q,et,xt){xt===null?q.matrix.copy(et.matrixWorld):(q.matrix.copy(xt.matrixWorld),q.matrix.invert(),q.matrix.multiply(et.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=xa*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(M)};let yt=null;function It(q,et){if(u=et.getViewerPose(l||a),g=et,u!==null){let xt=u.views;m!==null&&(t.setRenderTargetFramebuffer(w,m.framebuffer),t.setRenderTarget(w));let ut=!1;xt.length!==M.cameras.length&&(M.cameras.length=0,ut=!0);for(let Pt=0;Pt<xt.length;Pt++){let Lt=xt[Pt],te=null;if(m!==null)te=m.getViewport(Lt);else{let ne=f.getViewSubImage(d,Lt);te=ne.viewport,Pt===0&&(t.setRenderTargetTextures(w,ne.colorTexture,d.ignoreDepthValues?void 0:ne.depthStencilTexture),t.setRenderTarget(w))}let zt=b[Pt];zt===void 0&&(zt=new ve,zt.layers.enable(Pt),zt.viewport=new $t,b[Pt]=zt),zt.matrix.fromArray(Lt.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(Lt.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(te.x,te.y,te.width,te.height),Pt===0&&(M.matrix.copy(zt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ut===!0&&M.cameras.push(zt)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){let Pt=f.getDepthInformation(xt[0]);Pt&&Pt.isValid&&Pt.texture&&y.init(t,Pt,s.renderState)}}for(let xt=0;xt<_.length;xt++){let ut=S[xt],Ct=_[xt];ut!==null&&Ct!==void 0&&Ct.update(ut,et,l||a)}yt&&yt(q,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}let Zt=new Nc;Zt.setAnimationLoop(It),this.setAnimationLoop=function(q){yt=q},this.dispose=function(){}}},Nn=new qe,wp=new Kt;function Ep(i,t){function e(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,Lc(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,w,_,S){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(p,h):h.isMeshToonMaterial?(r(p,h),f(p,h)):h.isMeshPhongMaterial?(r(p,h),u(p,h)):h.isMeshStandardMaterial?(r(p,h),d(p,h),h.isMeshPhysicalMaterial&&m(p,h,S)):h.isMeshMatcapMaterial?(r(p,h),g(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),y(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?c(p,h,w,_):h.isSpriteMaterial?l(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,e(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===ye&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,e(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===ye&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,e(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,e(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let w=t.get(h),_=w.envMap,S=w.envMapRotation;_&&(p.envMap.value=_,Nn.copy(S),Nn.x*=-1,Nn.y*=-1,Nn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Nn.y*=-1,Nn.z*=-1),p.envMapRotation.value.setFromMatrix4(wp.makeRotationFromEuler(Nn)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function c(p,h,w,_){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*w,p.scale.value=_*.5,h.map&&(p.map.value=h.map,e(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function l(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function f(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function d(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,w){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===ye&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function y(p,h){let w=t.get(h).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tp(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,_){let S=_.program;n.uniformBlockBinding(w,S)}function l(w,_){let S=s[w.id];S===void 0&&(g(w),S=u(w),s[w.id]=S,w.addEventListener("dispose",p));let O=_.program;n.updateUBOMapping(w,O);let T=t.render.frame;r[w.id]!==T&&(d(w),r[w.id]=T)}function u(w){let _=f();w.__bindingPointIndex=_;let S=i.createBuffer(),O=w.__size,T=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,O,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,S),S}function f(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let _=s[w.id],S=w.uniforms,O=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,C=S.length;T<C;T++){let U=Array.isArray(S[T])?S[T]:[S[T]];for(let b=0,M=U.length;b<M;b++){let R=U[b];if(m(R,T,b,O)===!0){let G=R.__offset,z=Array.isArray(R.value)?R.value:[R.value],X=0;for(let j=0;j<z.length;j++){let Y=z[j],tt=y(Y);typeof Y=="number"||typeof Y=="boolean"?(R.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,G+X,R.__data)):Y.isMatrix3?(R.__data[0]=Y.elements[0],R.__data[1]=Y.elements[1],R.__data[2]=Y.elements[2],R.__data[3]=0,R.__data[4]=Y.elements[3],R.__data[5]=Y.elements[4],R.__data[6]=Y.elements[5],R.__data[7]=0,R.__data[8]=Y.elements[6],R.__data[9]=Y.elements[7],R.__data[10]=Y.elements[8],R.__data[11]=0):(Y.toArray(R.__data,X),X+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(w,_,S,O){let T=w.value,C=_+"_"+S;if(O[C]===void 0)return typeof T=="number"||typeof T=="boolean"?O[C]=T:O[C]=T.clone(),!0;{let U=O[C];if(typeof T=="number"||typeof T=="boolean"){if(U!==T)return O[C]=T,!0}else if(U.equals(T)===!1)return U.copy(T),!0}return!1}function g(w){let _=w.uniforms,S=0,O=16;for(let C=0,U=_.length;C<U;C++){let b=Array.isArray(_[C])?_[C]:[_[C]];for(let M=0,R=b.length;M<R;M++){let G=b[M],z=Array.isArray(G.value)?G.value:[G.value];for(let X=0,j=z.length;X<j;X++){let Y=z[X],tt=y(Y),W=S%O,dt=W%tt.boundary,lt=W+dt;S+=dt,lt!==0&&O-lt<tt.storage&&(S+=O-lt),G.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=S,S+=tt.storage}}}let T=S%O;return T>0&&(S+=O-T),w.__size=S,w.__cache={},this}function y(w){let _={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(_.boundary=4,_.storage=4):w.isVector2?(_.boundary=8,_.storage=8):w.isVector3||w.isColor?(_.boundary=16,_.storage=12):w.isVector4?(_.boundary=16,_.storage=16):w.isMatrix3?(_.boundary=48,_.storage=48):w.isMatrix4?(_.boundary=64,_.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),_}function p(w){let _=w.target;_.removeEventListener("dispose",p);let S=a.indexOf(_.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function h(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:c,update:l,dispose:h}}var Vs=class{constructor(t={}){let{canvas:e=Il(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=new Uint32Array(4),y=new Int32Array(4),p=null,h=null,w=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Se,this.toneMapping=bn,this.toneMappingExposure=1;let S=this,O=!1,T=0,C=0,U=null,b=-1,M=null,R=new $t,G=new $t,z=null,X=new Gt(0),j=0,Y=e.width,tt=e.height,W=1,dt=null,lt=null,yt=new $t(0,0,Y,tt),It=new $t(0,0,Y,tt),Zt=!1,q=new Xi,et=!1,xt=!1,ut=new Kt,Ct=new Kt,Pt=new L,Lt=new $t,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function ne(){return U===null?W:1}let I=n;function de(v,P){return e.getContext(v,P)}try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",st,!1),e.addEventListener("webglcontextcreationerror",it,!1),I===null){let P="webgl2";if(I=de(P,v),I===null)throw de(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Dt,Rt,wt,Qt,Et,A,x,F,K,$,Q,vt,ot,pt,Ot,nt,mt,Tt,N,k,at,ct,gt,E;function J(){Dt=new Hd(I),Dt.init(),ct=new Sp(I,Dt),Rt=new Fd(I,Dt,t,ct),wt=new vp(I,Dt),Rt.reverseDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),Qt=new Xd(I),Et=new rp,A=new Mp(I,Dt,wt,Et,Rt,ct,Qt),x=new Od(S),F=new kd(S),K=new jl(I),gt=new Ld(I,K),$=new Gd(I,K,Qt,gt),Q=new Zd(I,$,K,Qt),N=new Yd(I,Rt,A),nt=new Bd(Et),vt=new sp(S,x,F,Dt,Rt,gt,nt),ot=new Ep(S,Et),pt=new op,Ot=new fp(Dt),Tt=new Ud(S,x,F,wt,Q,m,c),mt=new gp(S,Q,Rt),E=new Tp(I,Qt,Rt,wt),k=new Nd(I,Dt,Qt),at=new Wd(I,Dt,Qt),Qt.programs=vt.programs,S.capabilities=Rt,S.extensions=Dt,S.properties=Et,S.renderLists=pt,S.shadowMap=mt,S.state=wt,S.info=Qt}J();let B=new Ua(S,I);this.xr=B,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let v=Dt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Dt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(v){v!==void 0&&(W=v,this.setSize(Y,tt,!1))},this.getSize=function(v){return v.set(Y,tt)},this.setSize=function(v,P,V=!0){if(B.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=v,tt=P,e.width=Math.floor(v*W),e.height=Math.floor(P*W),V===!0&&(e.style.width=v+"px",e.style.height=P+"px"),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(Y*W,tt*W).floor()},this.setDrawingBufferSize=function(v,P,V){Y=v,tt=P,W=V,e.width=Math.floor(v*V),e.height=Math.floor(P*V),this.setViewport(0,0,v,P)},this.getCurrentViewport=function(v){return v.copy(R)},this.getViewport=function(v){return v.copy(yt)},this.setViewport=function(v,P,V,H){v.isVector4?yt.set(v.x,v.y,v.z,v.w):yt.set(v,P,V,H),wt.viewport(R.copy(yt).multiplyScalar(W).round())},this.getScissor=function(v){return v.copy(It)},this.setScissor=function(v,P,V,H){v.isVector4?It.set(v.x,v.y,v.z,v.w):It.set(v,P,V,H),wt.scissor(G.copy(It).multiplyScalar(W).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(v){wt.setScissorTest(Zt=v)},this.setOpaqueSort=function(v){dt=v},this.setTransparentSort=function(v){lt=v},this.getClearColor=function(v){return v.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(v=!0,P=!0,V=!0){let H=0;if(v){let D=!1;if(U!==null){let rt=U.texture.format;D=rt===eo||rt===to||rt===$a}if(D){let rt=U.texture.type,ft=rt===cn||rt===Hn||rt===Gi||rt===xi||rt===Ja||rt===Ka,Mt=Tt.getClearColor(),St=Tt.getClearAlpha(),Ut=Mt.r,Nt=Mt.g,bt=Mt.b;ft?(g[0]=Ut,g[1]=Nt,g[2]=bt,g[3]=St,I.clearBufferuiv(I.COLOR,0,g)):(y[0]=Ut,y[1]=Nt,y[2]=bt,y[3]=St,I.clearBufferiv(I.COLOR,0,y))}else H|=I.COLOR_BUFFER_BIT}P&&(H|=I.DEPTH_BUFFER_BIT),V&&(H|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",st,!1),e.removeEventListener("webglcontextcreationerror",it,!1),pt.dispose(),Ot.dispose(),Et.dispose(),x.dispose(),F.dispose(),Q.dispose(),gt.dispose(),E.dispose(),vt.dispose(),B.dispose(),B.removeEventListener("sessionstart",Cn),B.removeEventListener("sessionend",un),me.stop()};function Z(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function st(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let v=Qt.autoReset,P=mt.enabled,V=mt.autoUpdate,H=mt.needsUpdate,D=mt.type;J(),Qt.autoReset=v,mt.enabled=P,mt.autoUpdate=V,mt.needsUpdate=H,mt.type=D}function it(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function _t(v){let P=v.target;P.removeEventListener("dispose",_t),Vt(P)}function Vt(v){re(v),Et.remove(v)}function re(v){let P=Et.get(v).programs;P!==void 0&&(P.forEach(function(V){vt.releaseProgram(V)}),v.isShaderMaterial&&vt.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,V,H,D,rt){P===null&&(P=te);let ft=D.isMesh&&D.matrixWorld.determinant()<0,Mt=Vc(v,P,V,H,D);wt.setMaterial(H,ft);let St=V.index,Ut=1;if(H.wireframe===!0){if(St=$.getWireframeAttribute(V),St===void 0)return;Ut=2}let Nt=V.drawRange,bt=V.attributes.position,Yt=Nt.start*Ut,ee=(Nt.start+Nt.count)*Ut;rt!==null&&(Yt=Math.max(Yt,rt.start*Ut),ee=Math.min(ee,(rt.start+rt.count)*Ut)),St!==null?(Yt=Math.max(Yt,0),ee=Math.min(ee,St.count)):bt!=null&&(Yt=Math.max(Yt,0),ee=Math.min(ee,bt.count));let ie=ee-Yt;if(ie<0||ie===1/0)return;gt.setup(D,H,Mt,V,St);let be,qt=k;if(St!==null&&(be=K.get(St),qt=at,qt.setIndex(be)),D.isMesh)H.wireframe===!0?(wt.setLineWidth(H.wireframeLinewidth*ne()),qt.setMode(I.LINES)):qt.setMode(I.TRIANGLES);else if(D.isLine){let At=H.linewidth;At===void 0&&(At=1),wt.setLineWidth(At*ne()),D.isLineSegments?qt.setMode(I.LINES):D.isLineLoop?qt.setMode(I.LINE_LOOP):qt.setMode(I.LINE_STRIP)}else D.isPoints?qt.setMode(I.POINTS):D.isSprite&&qt.setMode(I.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)qt.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(Dt.get("WEBGL_multi_draw"))qt.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let At=D._multiDrawStarts,Je=D._multiDrawCounts,Jt=D._multiDrawCount,Fe=St?K.get(St).bytesPerElement:1,Zn=Et.get(H).currentProgram.getUniforms();for(let Ce=0;Ce<Jt;Ce++)Zn.setValue(I,"_gl_DrawID",Ce),qt.render(At[Ce]/Fe,Je[Ce])}else if(D.isInstancedMesh)qt.renderInstances(Yt,ie,D.count);else if(V.isInstancedBufferGeometry){let At=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Je=Math.min(V.instanceCount,At);qt.renderInstances(Yt,ie,Je)}else qt.render(Yt,ie)};function kt(v,P,V){v.transparent===!0&&v.side===sn&&v.forceSinglePass===!1?(v.side=ye,v.needsUpdate=!0,$i(v,P,V),v.side=An,v.needsUpdate=!0,$i(v,P,V),v.side=sn):$i(v,P,V)}this.compile=function(v,P,V=null){V===null&&(V=v),h=Ot.get(V),h.init(P),_.push(h),V.traverseVisible(function(D){D.isLight&&D.layers.test(P.layers)&&(h.pushLight(D),D.castShadow&&h.pushShadow(D))}),v!==V&&v.traverseVisible(function(D){D.isLight&&D.layers.test(P.layers)&&(h.pushLight(D),D.castShadow&&h.pushShadow(D))}),h.setupLights();let H=new Set;return v.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let rt=D.material;if(rt)if(Array.isArray(rt))for(let ft=0;ft<rt.length;ft++){let Mt=rt[ft];kt(Mt,V,D),H.add(Mt)}else kt(rt,V,D),H.add(rt)}),_.pop(),h=null,H},this.compileAsync=function(v,P,V=null){let H=this.compile(v,P,V);return new Promise(D=>{function rt(){if(H.forEach(function(ft){Et.get(ft).currentProgram.isReady()&&H.delete(ft)}),H.size===0){D(v);return}setTimeout(rt,10)}Dt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let oe=null;function fe(v){oe&&oe(v)}function Cn(){me.stop()}function un(){me.start()}let me=new Nc;me.setAnimationLoop(fe),typeof self<"u"&&me.setContext(self),this.setAnimationLoop=function(v){oe=v,B.setAnimationLoop(v),v===null?me.stop():me.start()},B.addEventListener("sessionstart",Cn),B.addEventListener("sessionend",un),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(B.cameraAutoUpdate===!0&&B.updateCamera(P),P=B.getCamera()),v.isScene===!0&&v.onBeforeRender(S,v,P,U),h=Ot.get(v,_.length),h.init(P),_.push(h),Ct.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),q.setFromProjectionMatrix(Ct),xt=this.localClippingEnabled,et=nt.init(this.clippingPlanes,xt),p=pt.get(v,w.length),p.init(),w.push(p),B.enabled===!0&&B.isPresenting===!0){let rt=S.xr.getDepthSensingMesh();rt!==null&&Rn(rt,P,-1/0,S.sortObjects)}Rn(v,P,0,S.sortObjects),p.finish(),S.sortObjects===!0&&p.sort(dt,lt),zt=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,zt&&Tt.addToRenderList(p,v),this.info.render.frame++,et===!0&&nt.beginShadows();let V=h.state.shadowsArray;mt.render(V,v,P),et===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=p.opaque,D=p.transmissive;if(h.setupLights(),P.isArrayCamera){let rt=P.cameras;if(D.length>0)for(let ft=0,Mt=rt.length;ft<Mt;ft++){let St=rt[ft];ao(H,D,v,St)}zt&&Tt.render(v);for(let ft=0,Mt=rt.length;ft<Mt;ft++){let St=rt[ft];ro(p,v,St,St.viewport)}}else D.length>0&&ao(H,D,v,P),zt&&Tt.render(v),ro(p,v,P);U!==null&&(A.updateMultisampleRenderTarget(U),A.updateRenderTargetMipmap(U)),v.isScene===!0&&v.onAfterRender(S,v,P),gt.resetDefaultState(),b=-1,M=null,_.pop(),_.length>0?(h=_[_.length-1],et===!0&&nt.setGlobalState(S.clippingPlanes,h.state.camera)):h=null,w.pop(),w.length>0?p=w[w.length-1]:p=null};function Rn(v,P,V,H){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)h.pushLight(v),v.castShadow&&h.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||q.intersectsSprite(v)){H&&Lt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Ct);let ft=Q.update(v),Mt=v.material;Mt.visible&&p.push(v,ft,Mt,V,Lt.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||q.intersectsObject(v))){let ft=Q.update(v),Mt=v.material;if(H&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Lt.copy(v.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Lt.copy(ft.boundingSphere.center)),Lt.applyMatrix4(v.matrixWorld).applyMatrix4(Ct)),Array.isArray(Mt)){let St=ft.groups;for(let Ut=0,Nt=St.length;Ut<Nt;Ut++){let bt=St[Ut],Yt=Mt[bt.materialIndex];Yt&&Yt.visible&&p.push(v,ft,Yt,V,Lt.z,bt)}}else Mt.visible&&p.push(v,ft,Mt,V,Lt.z,null)}}let rt=v.children;for(let ft=0,Mt=rt.length;ft<Mt;ft++)Rn(rt[ft],P,V,H)}function ro(v,P,V,H){let D=v.opaque,rt=v.transmissive,ft=v.transparent;h.setupLightsView(V),et===!0&&nt.setGlobalState(S.clippingPlanes,V),H&&wt.viewport(R.copy(H)),D.length>0&&ji(D,P,V),rt.length>0&&ji(rt,P,V),ft.length>0&&ji(ft,P,V),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function ao(v,P,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[H.id]===void 0&&(h.state.transmissionRenderTarget[H.id]=new ln(1,1,{generateMipmaps:!0,type:Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float")?Qi:cn,minFilter:kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));let rt=h.state.transmissionRenderTarget[H.id],ft=H.viewport||R;rt.setSize(ft.z,ft.w);let Mt=S.getRenderTarget();S.setRenderTarget(rt),S.getClearColor(X),j=S.getClearAlpha(),j<1&&S.setClearColor(16777215,.5),S.clear(),zt&&Tt.render(V);let St=S.toneMapping;S.toneMapping=bn;let Ut=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),h.setupLightsView(H),et===!0&&nt.setGlobalState(S.clippingPlanes,H),ji(v,V,H),A.updateMultisampleRenderTarget(rt),A.updateRenderTargetMipmap(rt),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let bt=0,Yt=P.length;bt<Yt;bt++){let ee=P[bt],ie=ee.object,be=ee.geometry,qt=ee.material,At=ee.group;if(qt.side===sn&&ie.layers.test(H.layers)){let Je=qt.side;qt.side=ye,qt.needsUpdate=!0,oo(ie,V,H,be,qt,At),qt.side=Je,qt.needsUpdate=!0,Nt=!0}}Nt===!0&&(A.updateMultisampleRenderTarget(rt),A.updateRenderTargetMipmap(rt))}S.setRenderTarget(Mt),S.setClearColor(X,j),Ut!==void 0&&(H.viewport=Ut),S.toneMapping=St}function ji(v,P,V){let H=P.isScene===!0?P.overrideMaterial:null;for(let D=0,rt=v.length;D<rt;D++){let ft=v[D],Mt=ft.object,St=ft.geometry,Ut=H===null?ft.material:H,Nt=ft.group;Mt.layers.test(V.layers)&&oo(Mt,P,V,St,Ut,Nt)}}function oo(v,P,V,H,D,rt){v.onBeforeRender(S,P,V,H,D,rt),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),D.onBeforeRender(S,P,V,H,v,rt),D.transparent===!0&&D.side===sn&&D.forceSinglePass===!1?(D.side=ye,D.needsUpdate=!0,S.renderBufferDirect(V,P,H,D,v,rt),D.side=An,D.needsUpdate=!0,S.renderBufferDirect(V,P,H,D,v,rt),D.side=sn):S.renderBufferDirect(V,P,H,D,v,rt),v.onAfterRender(S,P,V,H,D,rt)}function $i(v,P,V){P.isScene!==!0&&(P=te);let H=Et.get(v),D=h.state.lights,rt=h.state.shadowsArray,ft=D.state.version,Mt=vt.getParameters(v,D.state,rt,P,V),St=vt.getProgramCacheKey(Mt),Ut=H.programs;H.environment=v.isMeshStandardMaterial?P.environment:null,H.fog=P.fog,H.envMap=(v.isMeshStandardMaterial?F:x).get(v.envMap||H.environment),H.envMapRotation=H.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,Ut===void 0&&(v.addEventListener("dispose",_t),Ut=new Map,H.programs=Ut);let Nt=Ut.get(St);if(Nt!==void 0){if(H.currentProgram===Nt&&H.lightsStateVersion===ft)return lo(v,Mt),Nt}else Mt.uniforms=vt.getUniforms(v),v.onBeforeCompile(Mt,S),Nt=vt.acquireProgram(Mt,St),Ut.set(St,Nt),H.uniforms=Mt.uniforms;let bt=H.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(bt.clippingPlanes=nt.uniform),lo(v,Mt),H.needsLights=Hc(v),H.lightsStateVersion=ft,H.needsLights&&(bt.ambientLightColor.value=D.state.ambient,bt.lightProbe.value=D.state.probe,bt.directionalLights.value=D.state.directional,bt.directionalLightShadows.value=D.state.directionalShadow,bt.spotLights.value=D.state.spot,bt.spotLightShadows.value=D.state.spotShadow,bt.rectAreaLights.value=D.state.rectArea,bt.ltc_1.value=D.state.rectAreaLTC1,bt.ltc_2.value=D.state.rectAreaLTC2,bt.pointLights.value=D.state.point,bt.pointLightShadows.value=D.state.pointShadow,bt.hemisphereLights.value=D.state.hemi,bt.directionalShadowMap.value=D.state.directionalShadowMap,bt.directionalShadowMatrix.value=D.state.directionalShadowMatrix,bt.spotShadowMap.value=D.state.spotShadowMap,bt.spotLightMatrix.value=D.state.spotLightMatrix,bt.spotLightMap.value=D.state.spotLightMap,bt.pointShadowMap.value=D.state.pointShadowMap,bt.pointShadowMatrix.value=D.state.pointShadowMatrix),H.currentProgram=Nt,H.uniformsList=null,Nt}function co(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=fi.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function lo(v,P){let V=Et.get(v);V.outputColorSpace=P.outputColorSpace,V.batching=P.batching,V.batchingColor=P.batchingColor,V.instancing=P.instancing,V.instancingColor=P.instancingColor,V.instancingMorph=P.instancingMorph,V.skinning=P.skinning,V.morphTargets=P.morphTargets,V.morphNormals=P.morphNormals,V.morphColors=P.morphColors,V.morphTargetsCount=P.morphTargetsCount,V.numClippingPlanes=P.numClippingPlanes,V.numIntersection=P.numClipIntersection,V.vertexAlphas=P.vertexAlphas,V.vertexTangents=P.vertexTangents,V.toneMapping=P.toneMapping}function Vc(v,P,V,H,D){P.isScene!==!0&&(P=te),A.resetTextureUnits();let rt=P.fog,ft=H.isMeshStandardMaterial?P.environment:null,Mt=U===null?S.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:wi,St=(H.isMeshStandardMaterial?F:x).get(H.envMap||ft),Ut=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Nt=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),bt=!!V.morphAttributes.position,Yt=!!V.morphAttributes.normal,ee=!!V.morphAttributes.color,ie=bn;H.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(ie=S.toneMapping);let be=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,qt=be!==void 0?be.length:0,At=Et.get(H),Je=h.state.lights;if(et===!0&&(xt===!0||v!==M)){let Ue=v===M&&H.id===b;nt.setState(H,v,Ue)}let Jt=!1;H.version===At.__version?(At.needsLights&&At.lightsStateVersion!==Je.state.version||At.outputColorSpace!==Mt||D.isBatchedMesh&&At.batching===!1||!D.isBatchedMesh&&At.batching===!0||D.isBatchedMesh&&At.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&At.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&At.instancing===!1||!D.isInstancedMesh&&At.instancing===!0||D.isSkinnedMesh&&At.skinning===!1||!D.isSkinnedMesh&&At.skinning===!0||D.isInstancedMesh&&At.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&At.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&At.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&At.instancingMorph===!1&&D.morphTexture!==null||At.envMap!==St||H.fog===!0&&At.fog!==rt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==nt.numPlanes||At.numIntersection!==nt.numIntersection)||At.vertexAlphas!==Ut||At.vertexTangents!==Nt||At.morphTargets!==bt||At.morphNormals!==Yt||At.morphColors!==ee||At.toneMapping!==ie||At.morphTargetsCount!==qt)&&(Jt=!0):(Jt=!0,At.__version=H.version);let Fe=At.currentProgram;Jt===!0&&(Fe=$i(H,P,D));let Zn=!1,Ce=!1,Ci=!1,se=Fe.getUniforms(),Xe=At.uniforms;if(wt.useProgram(Fe.program)&&(Zn=!0,Ce=!0,Ci=!0),H.id!==b&&(b=H.id,Ce=!0),Zn||M!==v){wt.buffers.depth.getReversed()?(ut.copy(v.projectionMatrix),Dl(ut),Ul(ut),se.setValue(I,"projectionMatrix",ut)):se.setValue(I,"projectionMatrix",v.projectionMatrix),se.setValue(I,"viewMatrix",v.matrixWorldInverse);let dn=se.map.cameraPosition;dn!==void 0&&dn.setValue(I,Pt.setFromMatrixPosition(v.matrixWorld)),Rt.logarithmicDepthBuffer&&se.setValue(I,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&se.setValue(I,"isOrthographic",v.isOrthographicCamera===!0),M!==v&&(M=v,Ce=!0,Ci=!0)}if(D.isSkinnedMesh){se.setOptional(I,D,"bindMatrix"),se.setOptional(I,D,"bindMatrixInverse");let Ue=D.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),se.setValue(I,"boneTexture",Ue.boneTexture,A))}D.isBatchedMesh&&(se.setOptional(I,D,"batchingTexture"),se.setValue(I,"batchingTexture",D._matricesTexture,A),se.setOptional(I,D,"batchingIdTexture"),se.setValue(I,"batchingIdTexture",D._indirectTexture,A),se.setOptional(I,D,"batchingColorTexture"),D._colorsTexture!==null&&se.setValue(I,"batchingColorTexture",D._colorsTexture,A));let Ri=V.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&N.update(D,V,Fe),(Ce||At.receiveShadow!==D.receiveShadow)&&(At.receiveShadow=D.receiveShadow,se.setValue(I,"receiveShadow",D.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Xe.envMap.value=St,Xe.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&P.environment!==null&&(Xe.envMapIntensity.value=P.environmentIntensity),Ce&&(se.setValue(I,"toneMappingExposure",S.toneMappingExposure),At.needsLights&&kc(Xe,Ci),rt&&H.fog===!0&&ot.refreshFogUniforms(Xe,rt),ot.refreshMaterialUniforms(Xe,H,W,tt,h.state.transmissionRenderTarget[v.id]),fi.upload(I,co(At),Xe,A)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(fi.upload(I,co(At),Xe,A),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&se.setValue(I,"center",D.center),se.setValue(I,"modelViewMatrix",D.modelViewMatrix),se.setValue(I,"normalMatrix",D.normalMatrix),se.setValue(I,"modelMatrix",D.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Ue=H.uniformsGroups;for(let dn=0,fn=Ue.length;dn<fn;dn++){let ho=Ue[dn];E.update(ho,Fe),E.bind(ho,Fe)}}return Fe}function kc(v,P){v.ambientLightColor.needsUpdate=P,v.lightProbe.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function Hc(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(v,P,V){Et.get(v.texture).__webglTexture=P,Et.get(v.depthTexture).__webglTexture=V;let H=Et.get(v);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=V===void 0,H.__autoAllocateDepthBuffer||Dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(v,P){let V=Et.get(v);V.__webglFramebuffer=P,V.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,V=0){U=v,T=P,C=V;let H=!0,D=null,rt=!1,ft=!1;if(v){let St=Et.get(v);if(St.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(I.FRAMEBUFFER,null),H=!1;else if(St.__webglFramebuffer===void 0)A.setupRenderTarget(v);else if(St.__hasExternalTextures)A.rebindTextures(v,Et.get(v.texture).__webglTexture,Et.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let bt=v.depthTexture;if(St.__boundDepthTexture!==bt){if(bt!==null&&Et.has(bt)&&(v.width!==bt.image.width||v.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(v)}}let Ut=v.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(ft=!0);let Nt=Et.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Nt[P])?D=Nt[P][V]:D=Nt[P],rt=!0):v.samples>0&&A.useMultisampledRTT(v)===!1?D=Et.get(v).__webglMultisampledFramebuffer:Array.isArray(Nt)?D=Nt[V]:D=Nt,R.copy(v.viewport),G.copy(v.scissor),z=v.scissorTest}else R.copy(yt).multiplyScalar(W).floor(),G.copy(It).multiplyScalar(W).floor(),z=Zt;if(wt.bindFramebuffer(I.FRAMEBUFFER,D)&&H&&wt.drawBuffers(v,D),wt.viewport(R),wt.scissor(G),wt.setScissorTest(z),rt){let St=Et.get(v.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+P,St.__webglTexture,V)}else if(ft){let St=Et.get(v.texture),Ut=P||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,St.__webglTexture,V||0,Ut)}b=-1},this.readRenderTargetPixels=function(v,P,V,H,D,rt,ft){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Et.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ft!==void 0&&(Mt=Mt[ft]),Mt){wt.bindFramebuffer(I.FRAMEBUFFER,Mt);try{let St=v.texture,Ut=St.format,Nt=St.type;if(!Rt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-H&&V>=0&&V<=v.height-D&&I.readPixels(P,V,H,D,ct.convert(Ut),ct.convert(Nt),rt)}finally{let St=U!==null?Et.get(U).__webglFramebuffer:null;wt.bindFramebuffer(I.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(v,P,V,H,D,rt,ft){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Et.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ft!==void 0&&(Mt=Mt[ft]),Mt){let St=v.texture,Ut=St.format,Nt=St.type;if(!Rt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=v.width-H&&V>=0&&V<=v.height-D){wt.bindFramebuffer(I.FRAMEBUFFER,Mt);let bt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,bt),I.bufferData(I.PIXEL_PACK_BUFFER,rt.byteLength,I.STREAM_READ),I.readPixels(P,V,H,D,ct.convert(Ut),ct.convert(Nt),0);let Yt=U!==null?Et.get(U).__webglFramebuffer:null;wt.bindFramebuffer(I.FRAMEBUFFER,Yt);let ee=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Pl(I,ee,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,bt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,rt),I.deleteBuffer(bt),I.deleteSync(ee),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(v,P=null,V=0){v.isTexture!==!0&&(Oi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,v=arguments[1]);let H=Math.pow(2,-V),D=Math.floor(v.image.width*H),rt=Math.floor(v.image.height*H),ft=P!==null?P.x:0,Mt=P!==null?P.y:0;A.setTexture2D(v,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,ft,Mt,D,rt),wt.unbindTexture()},this.copyTextureToTexture=function(v,P,V=null,H=null,D=0){v.isTexture!==!0&&(Oi("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,v=arguments[1],P=arguments[2],D=arguments[3]||0,V=null);let rt,ft,Mt,St,Ut,Nt,bt,Yt,ee,ie=v.isCompressedTexture?v.mipmaps[D]:v.image;V!==null?(rt=V.max.x-V.min.x,ft=V.max.y-V.min.y,Mt=V.isBox3?V.max.z-V.min.z:1,St=V.min.x,Ut=V.min.y,Nt=V.isBox3?V.min.z:0):(rt=ie.width,ft=ie.height,Mt=ie.depth||1,St=0,Ut=0,Nt=0),H!==null?(bt=H.x,Yt=H.y,ee=H.z):(bt=0,Yt=0,ee=0);let be=ct.convert(P.format),qt=ct.convert(P.type),At;P.isData3DTexture?(A.setTexture3D(P,0),At=I.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(A.setTexture2DArray(P,0),At=I.TEXTURE_2D_ARRAY):(A.setTexture2D(P,0),At=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,P.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,P.unpackAlignment);let Je=I.getParameter(I.UNPACK_ROW_LENGTH),Jt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Fe=I.getParameter(I.UNPACK_SKIP_PIXELS),Zn=I.getParameter(I.UNPACK_SKIP_ROWS),Ce=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ie.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ie.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,St),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ut),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Nt);let Ci=v.isDataArrayTexture||v.isData3DTexture,se=P.isDataArrayTexture||P.isData3DTexture;if(v.isRenderTargetTexture||v.isDepthTexture){let Xe=Et.get(v),Ri=Et.get(P),Ue=Et.get(Xe.__renderTarget),dn=Et.get(Ri.__renderTarget);wt.bindFramebuffer(I.READ_FRAMEBUFFER,Ue.__webglFramebuffer),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,dn.__webglFramebuffer);for(let fn=0;fn<Mt;fn++)Ci&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Et.get(v).__webglTexture,D,Nt+fn),v.isDepthTexture?(se&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Et.get(P).__webglTexture,D,ee+fn),I.blitFramebuffer(St,Ut,rt,ft,bt,Yt,rt,ft,I.DEPTH_BUFFER_BIT,I.NEAREST)):se?I.copyTexSubImage3D(At,D,bt,Yt,ee+fn,St,Ut,rt,ft):I.copyTexSubImage2D(At,D,bt,Yt,ee+fn,St,Ut,rt,ft);wt.bindFramebuffer(I.READ_FRAMEBUFFER,null),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else se?v.isDataTexture||v.isData3DTexture?I.texSubImage3D(At,D,bt,Yt,ee,rt,ft,Mt,be,qt,ie.data):P.isCompressedArrayTexture?I.compressedTexSubImage3D(At,D,bt,Yt,ee,rt,ft,Mt,be,ie.data):I.texSubImage3D(At,D,bt,Yt,ee,rt,ft,Mt,be,qt,ie):v.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,D,bt,Yt,rt,ft,be,qt,ie.data):v.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,D,bt,Yt,ie.width,ie.height,be,ie.data):I.texSubImage2D(I.TEXTURE_2D,D,bt,Yt,rt,ft,be,qt,ie);I.pixelStorei(I.UNPACK_ROW_LENGTH,Je),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Jt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Fe),I.pixelStorei(I.UNPACK_SKIP_ROWS,Zn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ce),D===0&&P.generateMipmaps&&I.generateMipmap(At),wt.unbindTexture()},this.copyTextureToTexture3D=function(v,P,V=null,H=null,D=0){return v.isTexture!==!0&&(Oi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,H=arguments[1]||null,v=arguments[2],P=arguments[3],D=arguments[4]||0),Oi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,P,V,H,D)},this.initRenderTarget=function(v){Et.get(v).__webglFramebuffer===void 0&&A.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?A.setTextureCube(v,0):v.isData3DTexture?A.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?A.setTexture2DArray(v,0):A.setTexture2D(v,0),wt.unbindTexture()},this.resetState=function(){T=0,C=0,U=null,wt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}};var ks=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},bi=class extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qe,this.environmentIntensity=1,this.environmentRotation=new qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var La=class extends we{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Pe,u=Pe,f,d){super(null,a,o,c,l,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hs=class extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ci=new Kt,uc=new Kt,Ss=[],dc=new hn,Cp=new Kt,Ni=new Xt,Fi=new Gn,Gs=class extends Xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ci),dc.copy(t.boundingBox).applyMatrix4(ci),this.boundingBox.union(dc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ci),Fi.copy(t.boundingSphere).applyMatrix4(ci),this.boundingSphere.union(Fi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ni.geometry=this.geometry,Ni.material=this.material,Ni.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fi.copy(this.boundingSphere),Fi.applyMatrix4(n),t.ray.intersectsSphere(Fi)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ci),uc.multiplyMatrices(n,ci),Ni.matrixWorld=uc,Ni.raycast(t,Ss);for(let a=0,o=Ss.length;a<o;a++){let c=Ss[a];c.instanceId=r,c.object=this,e.push(c)}Ss.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new La(new Float32Array(s*this.count),s,this.count,ja,Qe));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Yi=class extends we{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zi=class i extends He{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],m=[],g=0,y=[],p=n/2,h=0;w(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new le(f,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(m,2));function w(){let S=new L,O=new L,T=0,C=(e-t)/n;for(let U=0;U<=r;U++){let b=[],M=U/r,R=M*(e-t)+t;for(let G=0;G<=s;G++){let z=G/s,X=z*c+o,j=Math.sin(X),Y=Math.cos(X);O.x=R*j,O.y=-M*n+p,O.z=R*Y,f.push(O.x,O.y,O.z),S.set(j,C,Y).normalize(),d.push(S.x,S.y,S.z),m.push(z,1-M),b.push(g++)}y.push(b)}for(let U=0;U<s;U++)for(let b=0;b<r;b++){let M=y[b][U],R=y[b+1][U],G=y[b+1][U+1],z=y[b][U+1];(t>0||b!==0)&&(u.push(M,R,z),T+=3),(e>0||b!==r-1)&&(u.push(R,G,z),T+=3)}l.addGroup(h,T,0),h+=T}function _(S){let O=g,T=new Ht,C=new L,U=0,b=S===!0?t:e,M=S===!0?1:-1;for(let G=1;G<=s;G++)f.push(0,p*M,0),d.push(0,M,0),m.push(.5,.5),g++;let R=g;for(let G=0;G<=s;G++){let X=G/s*c+o,j=Math.cos(X),Y=Math.sin(X);C.x=b*Y,C.y=p*M,C.z=b*j,f.push(C.x,C.y,C.z),d.push(0,M,0),T.x=j*.5+.5,T.y=Y*.5*M+.5,m.push(T.x,T.y),g++}for(let G=0;G<s;G++){let z=O+G,X=R+G;S===!0?u.push(X,X+1,z):u.push(X+1,X,z),U+=3}l.addGroup(h,U,S===!0?1:2),h+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ws=class i extends He{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],u=[],f=t,d=(e-t)/s,m=new L,g=new Ht;for(let y=0;y<=s;y++){for(let p=0;p<=n;p++){let h=r+p/n*a;m.x=f*Math.cos(h),m.y=f*Math.sin(h),c.push(m.x,m.y,m.z),l.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,u.push(g.x,g.y)}f+=d}for(let y=0;y<s;y++){let p=y*(n+1);for(let h=0;h<n;h++){let w=h+p,_=w,S=w+n+1,O=w+n+2,T=w+1;o.push(_,S,T),o.push(S,O,T)}}this.setIndex(o),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Tn=class extends Wn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function bs(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Rp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ai=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Na=class extends Ai{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mo,endingEnd:mo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case go:r=t,o=2*e-n;break;case xo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case go:a=t,c=2*n-e;break;case xo:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),y=g*g,p=y*g,h=-d*p+2*d*y-d*g,w=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*g+1,_=(-1-m)*p+(1.5+m)*y+.5*g,S=m*p-m*y;for(let O=0;O!==o;++O)r[O]=h*a[u+O]+w*a[l+O]+_*a[c+O]+S*a[f+O];return r}},Fa=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*f+a[c+d]*u;return r}},Ba=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},We=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bs(e,this.TimeBufferType),this.values=bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:bs(t.times,Array),values:bs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Na(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Cs:e=this.InterpolantFactoryMethodDiscrete;break;case ga:e=this.InterpolantFactoryMethodLinear;break;case er:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cs;case this.InterpolantFactoryMethodLinear:return ga;case this.InterpolantFactoryMethodSmooth:return er}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Rp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===er,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*n,d=f-n,m=f+n;for(let g=0;g!==n;++g){let y=e[f+g];if(y!==e[d+g]||y!==e[m+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let m=0;m!==n;++m)e[d+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};We.prototype.TimeBufferType=Float32Array;We.prototype.ValueBufferType=Float32Array;We.prototype.DefaultInterpolation=ga;var Xn=class extends We{constructor(t,e,n){super(t,e,n)}};Xn.prototype.ValueTypeName="bool";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=Cs;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends We{};Oa.prototype.ValueTypeName="color";var za=class extends We{};za.prototype.ValueTypeName="number";var Va=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let u=l+o;l!==u;l+=4)wn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Xs=class extends We{InterpolantFactoryMethodLinear(t){return new Va(this.times,this.values,this.getValueSize(),t)}};Xs.prototype.ValueTypeName="quaternion";Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Yn=class extends We{constructor(t,e,n){super(t,e,n)}};Yn.prototype.ValueTypeName="string";Yn.prototype.ValueBufferType=Array;Yn.prototype.DefaultInterpolation=Cs;Yn.prototype.InterpolantFactoryMethodLinear=void 0;Yn.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends We{};ka.prototype.ValueTypeName="vector";var Ha=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let m=l[f],g=l[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null}}},Ip=new Ha,Ga=class{constructor(t){this.manager=t!==void 0?t:Ip,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ga.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=class extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Ir=new Kt,fc=new L,pc=new L,Zs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;fc.setFromMatrixPosition(t.matrixWorld),e.position.copy(fc),pc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pc),e.updateMatrixWorld(),Ir.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ir),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ir)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var mc=new Kt,Bi=new L,Pr=new L,Wa=class extends Zs{constructor(){super(new ve(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ht(4,2),this._viewportCount=6,this._viewports=[new $t(2,1,1,1),new $t(0,1,1,1),new $t(3,1,1,1),new $t(1,1,1,1),new $t(3,0,1,1),new $t(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Bi.setFromMatrixPosition(t.matrixWorld),n.position.copy(Bi),Pr.copy(n.position),Pr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Pr),n.updateMatrixWorld(),s.makeTranslation(-Bi.x,-Bi.y,-Bi.z),mc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mc)}},_i=class extends Ys{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Wa}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Xa=class extends Zs{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qs=class extends Ys{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new Xa}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var io="\\[\\]\\.:\\/",Pp=new RegExp("["+io+"]","g"),so="[^"+io+"]",Dp="[^"+io.replace("\\.","")+"]",Up=/((?:WC+[\/:])*)/.source.replace("WC",so),Lp=/(WCOD+)?/.source.replace("WCOD",Dp),Np=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",so),Fp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",so),Bp=new RegExp("^"+Up+Lp+Np+Fp+"$"),Op=["material","materials","bones","map"],Ya=class{constructor(t,e,n){let s=n||ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pp,"")}static parseTrackName(t){let e=Bp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Op.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ae.Composite=Ya;ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ae.prototype.GetterByBindingType=[ae.prototype._getValue_direct,ae.prototype._getValue_array,ae.prototype._getValue_arrayElement,ae.prototype._getValue_toArray];ae.prototype.SetterByBindingTypeAndVersioning=[[ae.prototype._setValue_direct,ae.prototype._setValue_direct_setNeedsUpdate,ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_array,ae.prototype._setValue_array_setNeedsUpdate,ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_arrayElement,ae.prototype._setValue_arrayElement_setNeedsUpdate,ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_fromArray,ae.prototype._setValue_fromArray_setNeedsUpdate,ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vp=new Float32Array(1);var gc=new Kt,qs=class{constructor(t,e,n=0,s=1/0){this.ray=new Us(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Wi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return gc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gc),this}intersectObject(t,e=!0,n=[]){return Za(t,this,n,e),n.sort(xc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Za(t[s],this,n,e);return n.sort(xc),n}};function xc(i,t){return i.distance-t.distance}function Za(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Za(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var $s=class extends bi{constructor(){super();let t=new Ge;t.deleteAttribute("uv");let e=new Tn({side:ye}),n=new Tn,s=new _i(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Xt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Xt(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new Xt(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let c=new Xt(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new Xt(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let u=new Xt(t,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let f=new Xt(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let d=new Xt(t,Ti(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let m=new Xt(t,Ti(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);let g=new Xt(t,Ti(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let y=new Xt(t,Ti(43));y.position.set(-.462,8.89,14.52),y.scale.set(4.38,5.441,.088),this.add(y);let p=new Xt(t,Ti(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let h=new Xt(t,Ti(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ti(i){let t=new yi;return t.color.setScalar(i),t}var Ji=new L;function Ne(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Ji.copy(t),Ji[n]=0,Ji.normalize();let l=.5*a/(a+o),u=1-Ji.angleTo(i)/c;return Math.sign(Ji[e])===1?u*l:o/(a+o)+l+l*(1-u)}var Ki=class extends Ge{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new L,c=new L,l=new L(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,g=new L,y=.5/s;for(let p=0,h=0;p<u.length;p+=3,h+=2)switch(o.fromArray(u,p),c.copy(o),c.x-=Math.sign(c.x)*y,c.y-=Math.sign(c.y)*y,c.z-=Math.sign(c.z)*y,c.normalize(),u[p+0]=l.x*Math.sign(o.x)+c.x*r,u[p+1]=l.y*Math.sign(o.y)+c.y*r,u[p+2]=l.z*Math.sign(o.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:g.set(1,0,0),d[h+0]=Ne(g,c,"z","y",r,n),d[h+1]=1-Ne(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),d[h+0]=1-Ne(g,c,"z","y",r,n),d[h+1]=1-Ne(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),d[h+0]=1-Ne(g,c,"x","z",r,t),d[h+1]=Ne(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),d[h+0]=1-Ne(g,c,"x","z",r,t),d[h+1]=1-Ne(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),d[h+0]=1-Ne(g,c,"x","y",r,t),d[h+1]=1-Ne(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),d[h+0]=Ne(g,c,"x","y",r,t),d[h+1]=1-Ne(g,c,"y","x",r,e);break}}};var zp="data:image/webp;base64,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";(()=>{let i=document.getElementById("placa"),t=i.parentElement,e=matchMedia("(prefers-reduced-motion: reduce)").matches,n;try{n=new Vs({canvas:i,antialias:!0,powerPreference:"high-performance"})}catch{return}n.toneMapping=Qa,n.toneMappingExposure=1.05;let s=new bi;s.background=new Gt(331032),s.fog=new ks(331032,13,27);let r=new Si(n);s.environment=r.fromScene(new $s,.04).texture,s.environmentIntensity=.42;let a=new ve(34,1,.1,60),o=new Qs(12575999,1.5);o.position.set(-5,9,3),s.add(o);let c=new _i(3526136,26,7,1.7);c.position.set(3,1.6,3),s.add(c);let l=7,u=()=>(l=l*16807%2147483647)/2147483647,f=(N,k)=>N+u()*(k-N),d=new an;s.add(d);let m=document.createElement("canvas");m.width=m.height=512;let g=m.getContext("2d");g.fillStyle="#081728",g.fillRect(0,0,512,512),g.strokeStyle="#0e2740",g.lineWidth=2;for(let N=-512;N<512;N+=32)g.beginPath(),g.moveTo(N,0),g.lineTo(N+512,512),g.stroke();g.fillStyle="#143653";for(let N=16;N<512;N+=64)for(let k=16;k<512;k+=64)g.beginPath(),g.arc(N,k,3,0,7),g.fill();let y=new Yi(m);y.colorSpace=Se,y.wrapS=y.wrapT=Hi,y.repeat.set(16,11),y.anisotropy=8;let p=new Xt(new En(64,44),new Tn({map:y,roughness:.5,metalness:.35}));p.rotation.x=-Math.PI/2,d.add(p);let h=3.55,w=2.2,_=[],S=[],O=[],T=new Set,C=(N,k)=>T.add(Math.round(N*4)+","+Math.round(k*4)),U=(N,k,at,ct)=>{for(let gt=N-at;gt<=N+at;gt+=.2)for(let E=k-ct;E<=k+ct;E+=.2)if(T.has(Math.round(gt*4)+","+Math.round(E*4)))return!1;return!0};function b(N){_.push(N);for(let k=1;k<N.length;k++){let[at,ct]=N[k-1],[gt,E]=N[k],J=Math.ceil(Math.hypot(gt-at,E-ct)/.12);for(let B=0;B<=J;B++)C(at+(gt-at)*B/J,ct+(E-ct)*B/J)}}function M(N,k,at,ct,gt,E,J){let B=(N-1)/2,Z=[];for(let st=0;st<N;st++){let it=st-B,_t=it*k,Vt=it*k*at+Math.sign(it)*Math.floor(Math.abs(it)/4)*.34,re=Math.abs(Vt-_t),kt=ct+.35+(B-Math.abs(it))*k*.62,oe=Math.floor(st/4);Z[oe]===void 0&&(Z[oe]=u()<.6?kt+re+f(1.4,4.6):J);let fe=Math.max(Z[oe],kt+re+.5),Cn=[[_t,ct],[_t,kt],[Vt,kt+re],[Vt,fe]];b(Cn.map(([un,me])=>gt?[me*E,un]:[un,me*E])),Z[oe]<J&&(S[gt+""+E+oe]||=[]).push(gt?[fe*E,Vt]:[Vt,fe*E])}}M(20,.33,1.9,w,0,1,15),M(20,.33,1.9,w,0,-1,17),M(12,.33,2.1,h,1,1,24),M(12,.33,2.1,h,1,-1,24);for(let N in S){let k=S[N],at=k.reduce((J,B)=>J+B[0],0)/k.length,ct=k.reduce((J,B)=>J+B[1],0)/k.length,gt=N[0]==="1"?Math.sign(at)*.75:0,E=N[0]==="0"?Math.sign(ct)*.75:0;O.push([at+gt,ct+E,N[0]==="1"?1.3:2.2,N[0]==="1"?2.2:1.3]);for(let J=-1.2;J<=1.2;J+=.3)for(let B=-1.2;B<=1.2;B+=.3)C(at+gt+J,ct+E+B)}let R=[];for(let N=0;N<400;N++){let k=f(-19,19),at=f(-13,10),ct=2+Math.floor(u()*4),gt=u()<.5,E=f(1.2,3.2),J=f(.5,1.4),B=u()<.5?1:-1;if(!(Math.abs(k)<4.4&&Math.abs(at)<3)&&U(k+(gt?E:J*B),at+(gt?J*B:E),gt?E+.5:J+ct*.3,gt?J+ct*.3:E+.5))for(let Z=0;Z<ct;Z++){let st=Z*.28,it=[[0,st],[E,st],[E+J,st+J*B],[E*1.6+J,st+J*B]].map(([_t,Vt])=>gt?[k+_t,at+Vt]:[k+Vt,at+_t]);b(it),R.push(it[0],it[3])}}for(let N in S)R.push(...S[N]);let G=[],z=[],X=[],j=[],Y=.115;_.forEach(N=>{let k=0,at=N.slice(1).reduce((E,J,B)=>E+Math.hypot(J[0]-N[B][0],J[1]-N[B][1]),0),ct=u(),gt=u()<.62?1:0;N.forEach((E,J)=>{let B=N[J-1]||E,Z=N[J+1]||E,st=E[0]-B[0],it=E[1]-B[1],_t=Z[0]-E[0],Vt=Z[1]-E[1],re=Math.hypot(st,it)||1,kt=Math.hypot(_t,Vt)||1;J&&(k+=re),st/=re,it/=re,_t/=kt,Vt/=kt,J||(st=_t,it=Vt),J===N.length-1&&(_t=st,Vt=it);let oe=-(it+Vt),fe=st+_t,Cn=Math.hypot(oe,fe);oe/=Cn,fe/=Cn;let un=Y/Math.max(.4,oe*-it+fe*st),me=G.length/3;for(let Rn of[-1,1])G.push(E[0]+oe*un*Rn,.012,E[1]+fe*un*Rn),z.push(k,Rn),X.push(at,ct,gt);J&&j.push(me-2,me-1,me,me-1,me+1,me)})});let tt={t:{value:0},m:{value:new L(3,0,3)},f:{value:0},o:{value:new L(0,0,-9)}},W=new He;W.setAttribute("position",new le(G,3)),W.setAttribute("uv",new le(z,2)),W.setAttribute("inf",new le(X,3)),W.setIndex(j);let dt=new Te({uniforms:tt,transparent:!0,depthWrite:!1,blending:ki,side:2,vertexShader:"attribute vec3 inf;varying vec2 v;varying vec3 i,w;varying float z;void main(){v=uv;i=inf;w=position;vec4 p=modelViewMatrix*vec4(position,1.);z=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:`uniform float t,f;uniform vec3 m,o;varying vec2 v;varying vec3 i,w;varying float z;
    void main(){float c=smoothstep(.38,.24,abs(v.y)),h=exp(-v.y*v.y*7.)*(1.-abs(v.y));
      float vel=3.2+i.y*2.6,cic=7.+i.y*8.,cab=mod(t*vel+i.y*60.,cic),d=cab-v.x,p=i.z*step(0.,d)*exp(-d*.95);
      float ini=smoothstep(t*13.+3.,t*13.,length(w.xz));
      float q=exp(-dot(w.xz-m.xz,w.xz-m.xz)*.16)*f;
      float r=length(w.xz-o.xy)-(t-o.z)*11.,on=exp(-r*r*.7)*exp(-(t-o.z)*.9)*step(o.z,t);
      vec3 cor=vec3(.03,.2,.4)*c*.72+vec3(.05,.62,1.)*(p*(c*1.5+h*1.1)+q*(c*.9+h*.35)+on*(c*1.6+h))+vec3(.7,.95,1.)*pow(p,5.)*c*1.3;
      gl_FragColor=vec4(cor*mix(.55,1.,ini)*smoothstep(27.,12.,z),1.);}`});d.add(new Xt(W,dt));let lt=(N,k=.3,at=.9)=>new Tn({color:N,roughness:k,metalness:at}),yt=new Kt;function It(N,k,at){let ct=new Gs(N,k,at.length);at.forEach((gt,E)=>{yt.makeScale(gt[3]??1,gt[4]??1,gt[5]??1),gt[6]&&yt.premultiply(new Kt().makeRotationY(gt[6])),yt.setPosition(gt[0],gt[1],gt[2]),ct.setMatrixAt(E,yt)}),d.add(ct)}let Zt=new Ws(.055,.125,20);Zt.rotateX(-Math.PI/2),It(Zt,lt(5227504,.3,.8),R.map(N=>[N[0],.02,N[1]])),It(new Ki(1,1,1,2,.06),lt(726048,.42,.3),O.map(N=>[N[0],.17,N[1],N[2],.3,N[3]]));let q=[];O.forEach(N=>{let k=N[2]>N[3];for(let at=-4;at<=4;at++)for(let ct of[-1,1])q.push(k?[N[0]+at*.23,.05,N[1]+ct*(N[3]/2+.07),.09,.07,.2]:[N[0]+ct*(N[2]/2+.07),.05,N[1]+at*.23,.2,.07,.09])});let et=[],xt=[],ut=[];for(let N=0;N<900&&et.length<46;N++){let k=f(-15,15),at=f(-11,8);if((Math.abs(k)>4.3||Math.abs(at)>3)&&U(k,at,.26,.26)){et.push([k,0,at,f(.8,1.25),f(.7,1.2),0]),et.at(-1)[5]=et.at(-1)[3];for(let ct=-.4;ct<=.4;ct+=.2)for(let gt=-.4;gt<=.4;gt+=.2)C(k+ct,at+gt)}}for(let N=0;N<9e3&&xt.length<320;N++){let k=f(-17,17),at=f(-12,9),ct=u()<.5;if((Math.abs(k)>4||Math.abs(at)>2.7)&&U(k,at,.15,.15)){xt.push([k,.06,at,ct?.24:.15,.1,ct?.15:.24]);for(let gt of[-1,1])ut.push(ct?[k+gt*.15,.06,at,.07,.11,.16]:[k,.06,at+gt*.15,.16,.11,.07]);C(k,at)}}let Ct=new Zi(.27,.27,.62,28);Ct.translate(0,.31,0),It(Ct,lt(674964,.28,.75),et);let Pt=new Zi(.235,.235,.02,28);It(Pt,lt(13884388,.22,1),et.map(N=>[N[0],.62*N[4]+.008,N[2],N[3],1,N[3]]));let Lt=new Ge(1,1,1);It(Lt,lt(1055787,.5,.2),xt),It(Lt,lt(13029596,.25,1),[...ut,...q]);let te=new an;d.add(te);let zt=(N,k,at,ct,gt,E)=>{let J=new Xt(new Ki(N,k,at,5,ct),gt);return J.position.y=E,te.add(J),J};zt(h*2+.1,.2,w*2+.1,.08,lt(801902,.4,.55),.1);let ne=[];for(let N=0;N<20;N++)for(let k of[-1,1])ne.push([(N-9.5)*.33,.06,k*(w+.12),.13,.09,.34]);for(let N=0;N<12;N++)for(let k of[-1,1])ne.push([k*(h+.12),.06,(N-5.5)*.33,.34,.09,.13]);It(Lt,lt(14674162,.2,1),ne),zt(h*2-.42,.3,w*2-.42,.1,lt(12174545,.24,1),.32),zt(h*2-.62,.3,w*2-.62,.09,lt(463133,.36,.55),.345);let I=new Xt(new En(17,13),new Te({uniforms:tt,transparent:!0,depthWrite:!1,blending:ki,vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float t;varying vec2 v;void main(){vec2 q=max(abs(v)-vec2(${h},${w}),0.);float d=length(q);gl_FragColor=vec4(vec3(.02,.42,.85)*exp(-d*1.5)*(.62+.14*sin(t*1.6)),1.);}`}));I.rotation.x=-Math.PI/2,I.position.y=.03,d.add(I);let de=new Image;de.onload=()=>{let N=new Yi(de);N.colorSpace=Se,N.anisotropy=8;let k=5.7*de.height/de.width,at=new Xt(new En(5.7,k),new Te({uniforms:{...tt,mp:{value:N}},transparent:!0,toneMapped:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D mp;uniform float t;varying vec2 v;void main(){vec4 c=texture2D(mp,v);float s=v.x+v.y*.35-mod(t*.55,3.4)+.6;c.rgb=c.rgb*1.12+vec3(.55,.8,.95)*exp(-s*s*70.)*.55;gl_FragColor=c;
#include <colorspace_fragment>
}`}));at.rotation.x=-Math.PI/2,at.position.y=.502,te.add(at),e&&ot()},de.src=zp;let Dt,Rt,wt=0,Qt=Math.min(devicePixelRatio||1,1.75),Et=new Ht,A=new Ht,x=0;function F(){Dt=i.clientWidth,Rt=i.clientHeight,n.setPixelRatio(Qt),n.setSize(Dt,Rt,!1);let N=innerWidth<1001;a.aspect=Dt/Rt,a.fov=N?Math.min(66,2*Math.atan(5.3/11.6/a.aspect)*57.3):38,N?a.setViewOffset(Dt,Rt,0,Rt*.01,Dt,Rt):a.setViewOffset(Dt,Rt,-Dt*.222,Rt*.01,Dt,Rt),e&&ot()}let K=new qs,$=new Ve(new L(0,1,0),0),Q=new L;function vt(N){let k=i.getBoundingClientRect();return K.setFromCamera(new Ht((N.clientX-k.left)/Dt*2-1,1-(N.clientY-k.top)/Rt*2),a),K.ray.intersectPlane($,Q)?d.worldToLocal(Q):null}t.addEventListener("pointermove",N=>{Et.set(N.clientX/innerWidth*2-1,N.clientY/innerHeight*2-1);let k=vt(N);k&&(tt.m.value.copy(k),tt.f.value=1)}),t.addEventListener("pointerdown",N=>{if(N.target.closest("a"))return;let k=vt(N);k&&tt.o.value.set(k.x,k.z,tt.t.value)});function ot(){let N=tt.t.value;A.lerp(Et,.05),x=Math.min(1,scrollY/(Rt||1));let k=1-Math.pow(1-Math.min(1,N/2.2),3);d.rotation.y=-.2+A.x*.11+Math.sin(N*.22)*.035+(1-k)*.28,a.position.set(0,10.6-x*4+(1-k)*1.6,7.6+A.y*.7+x*1.5),a.lookAt(0,0,.1+x),c.position.lerp(Q.set(tt.m.value.x,1.5,tt.m.value.z).applyAxisAngle(new L(0,1,0),d.rotation.y),.12),n.render(s,a)}let pt=!0,Ot=0,nt=0,mt=0;function Tt(N){if(!pt){Ot=0;return}requestAnimationFrame(Tt);let k=Ot?N-Ot:16;Ot=N,tt.t.value+=Math.min(k,60)/1e3,tt.f.value*=.988,k<200&&tt.t.value>1.5&&(nt+=k,++mt===50&&(nt/mt>27&&Qt>.8&&(Qt=Math.max(.75,Qt*.75),F()),nt=mt=0)),ot()}addEventListener("resize",()=>{(innerWidth!==wt||innerWidth>1e3)&&(wt=innerWidth,F())}),wt=innerWidth,F(),ot(),i.classList.add("pronta"),window.__placa={u:tt,quadro:ot,gl:n},e?(tt.t.value=6,ot()):new IntersectionObserver(([N])=>{let k=pt;pt=N.isIntersecting,pt&&(!k||!Ot)&&requestAnimationFrame(Tt)}).observe(i)})();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
