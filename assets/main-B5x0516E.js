import{n as i,t as a}from"./index-CeWcettI.js";var e,t,n,r,o,s,c,l,u,d=1e3,f=1001,p=1002,m=1003,h=1004,g=1005,_=1006,v=1007,y=1008,b=1009,x=1010,S=1011,C=1012,w=1013,T=1014,E=1015,D=1016,O=1017,k=1018,A=1020,j=35902,M=35899,N=1021,P=1022,F=1023,ee=1026,te=1027,ne=1028,re=1029,ie=1030,ae=1031,oe=1033,se=33776,ce=33777,le=33778,ue=33779,de=35840,fe=35841,pe=35842,me=35843,he=36196,ge=37492,_e=37496,ve=37488,ye=37489,be=37490,xe=37491,Se=37808,Ce=37809,we=37810,Te=37811,Ee=37812,et=37813,tt=37814,nt=37815,rt=37816,it=37817,at=37818,ot=37819,st=37820,ct=37821,lt=36492,I=36494,ut=36495,dt=36283,ft=36284,L=36285,pt=36286,mt=2300,ht=2301,gt=2302,_t=2303,vt=2400,yt=2401,bt=2402,xt=3200,St=`srgb`,Ct=`srgb-linear`,wt=`linear`,Tt=`srgb`,Et=7680,en=35044,tn=35048,nn=`300 es`,rn=2e3;function an(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var on={};function sn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function cn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=cn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=cn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ln(...e){let t=e.join(` `);t in on||(on[t]=!0,R(...e))}var un={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},dn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},fn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),pn=Math.PI/180,mn=180/Math.PI;function hn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(fn[e&255]+fn[e>>8&255]+fn[e>>16&255]+fn[e>>24&255]+`-`+fn[t&255]+fn[t>>8&255]+`-`+fn[t>>16&15|64]+fn[t>>24&255]+`-`+fn[n&63|128]+fn[n>>8&255]+`-`+fn[n>>16&255]+fn[n>>24&255]+fn[r&255]+fn[r>>8&255]+fn[r>>16&255]+fn[r>>24&255]).toLowerCase()}function gn(e,t,n){return Math.max(t,Math.min(n,e))}function _n(e,t,n){return(1-n)*e+n*t}function vn(e){return 2**Math.floor(Math.log2(e))}function yn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}c=Symbol.iterator;var bn=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gn(this.x,e.x,t.x),this.y=gn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gn(this.x,e,t),this.y=gn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[c](){yield this.x,yield this.y}};e=bn,e.prototype.isVector2=!0;var xn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};l=Symbol.iterator;var B=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gn(this.x,e.x,t.x),this.y=gn(this.y,e.y,t.y),this.z=gn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gn(this.x,e,t),this.y=gn(this.y,e,t),this.z=gn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sn.copy(this).projectOnVector(e),this.sub(Sn)}reflect(e){return this.sub(Sn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[l](){yield this.x,yield this.y,yield this.z}};t=B,t.prototype.isVector3=!0;var Sn=new B,Cn=new xn,wn=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ln(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Tn.makeScale(e,t)),this}rotate(e){return ln(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Tn.makeRotation(-e)),this}translate(e,t){return ln(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Tn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};n=wn,n.prototype.isMatrix3=!0;var Tn=new wn,En=new wn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),er=new wn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),tr=function(){let e={enabled:!0,workingColorSpace:Ct,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=nr(e.r),e.g=nr(e.g),e.b=nr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=rr(e.r),e.g=rr(e.g),e.b=rr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?wt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ct]:{primaries:t,whitePoint:r,transfer:wt,toXYZ:En,fromXYZ:er,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:St},outputColorSpaceConfig:{drawingBufferColorSpace:St}},[St]:{primaries:t,whitePoint:r,transfer:Tt,toXYZ:En,fromXYZ:er,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:St}}}),e}();function nr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function rr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ir,ar=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ir===void 0&&(ir=an(`canvas`)),ir.width=e.width,ir.height=e.height;let t=ir.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ir}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=an(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=nr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(nr(t[e]/255)*255):t[e]=nr(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},or=0,sr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:or++}),this.uuid=hn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(cr(r[t].image)):e.push(cr(r[t]))}else e=cr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function cr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ar.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var lr=0,ur=new B,dr=class e extends dn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=f,i=f,a=_,o=y,s=F,c=b,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lr++}),this.uuid=hn(),this.name=``,this.source=new sr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new bn(0,0),this.repeat=new bn(1,1),this.center=new bn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ur).x}get height(){return this.source.getSize(ur).y}get depth(){return this.source.getSize(ur).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case d:e.x-=Math.floor(e.x);break;case f:e.x=e.x<0?0:1;break;case p:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case d:e.y-=Math.floor(e.y);break;case f:e.y=e.y<0?0:1;break;case p:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dr.DEFAULT_IMAGE=null,dr.DEFAULT_MAPPING=300,dr.DEFAULT_ANISOTROPY=1,u=Symbol.iterator;var fr=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=gn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gn(this.x,e.x,t.x),this.y=gn(this.y,e.y,t.y),this.z=gn(this.z,e.z,t.z),this.w=gn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gn(this.x,e,t),this.y=gn(this.y,e,t),this.z=gn(this.z,e,t),this.w=gn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[u](){yield this.x,yield this.y,yield this.z,yield this.w}};r=fr,r.prototype.isVector4=!0;var pr=class extends dn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new fr(0,0,e,t),this.scissorTest=!1,this.viewport=new fr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new dr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new sr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},mr=class extends pr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hr=class extends dr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=m,this.minFilter=m,this.wrapR=f,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},gr=class extends dr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=m,this.minFilter=m,this.wrapR=f,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},_r=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/vr.setFromMatrixColumn(e,0).length(),i=1/vr.setFromMatrixColumn(e,1).length(),a=1/vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(br,e,xr)}lookAt(e,t,n){let r=this.elements;return wr.subVectors(e,t),wr.lengthSq()===0&&(wr.z=1),wr.normalize(),Sr.crossVectors(n,wr),Sr.lengthSq()===0&&(Math.abs(n.z)===1?wr.x+=1e-4:wr.z+=1e-4,wr.normalize(),Sr.crossVectors(n,wr)),Sr.normalize(),Cr.crossVectors(wr,Sr),r[0]=Sr.x,r[4]=Cr.x,r[8]=wr.x,r[1]=Sr.y,r[5]=Cr.y,r[9]=wr.y,r[2]=Sr.z,r[6]=Cr.z,r[10]=wr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=vr.set(r[0],r[1],r[2]).length(),o=vr.set(r[4],r[5],r[6]).length(),s=vr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),yr.copy(this);let c=1/a,l=1/o,u=1/s;return yr.elements[0]*=c,yr.elements[1]*=c,yr.elements[2]*=c,yr.elements[4]*=l,yr.elements[5]*=l,yr.elements[6]*=l,yr.elements[8]*=u,yr.elements[9]*=u,yr.elements[10]*=u,t.setFromRotationMatrix(yr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=rn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=rn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};o=_r,o.prototype.isMatrix4=!0;var vr=new B,yr=new _r,br=new B(0,0,0),xr=new B(1,1,1),Sr=new B,Cr=new B,wr=new B,Tr=new _r,Er=new xn,ei=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(gn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-gn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(gn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-gn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(gn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-gn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Er.setFromEuler(this),this.setFromQuaternion(Er,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER=`XYZ`;var ti=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ni=0,ri=new B,ii=new xn,ai=new _r,oi=new B,si=new B,ci=new B,li=new xn,ui=new B(1,0,0),di=new B(0,1,0),fi=new B(0,0,1),pi={type:`added`},mi={type:`removed`},hi={type:`childadded`,child:null},gi={type:`childremoved`,child:null},_i=!0,vi=!0,yi=class e extends dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ni++}),this.uuid=hn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new ei,r=new xn,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _r},normalMatrix:{value:new wn}}),this.matrix=new _r,this.matrixWorld=new _r,this.matrixAutoUpdate=_i,this.matrixWorldAutoUpdate=vi,this.matrixWorldNeedsUpdate=!1,this.layers=new ti,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.multiply(ii),this}rotateOnWorldAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.premultiply(ii),this}rotateX(e){return this.rotateOnAxis(ui,e)}rotateY(e){return this.rotateOnAxis(di,e)}rotateZ(e){return this.rotateOnAxis(fi,e)}translateOnAxis(e,t){return ri.copy(e).applyQuaternion(this.quaternion),this.position.add(ri.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ui,e)}translateY(e){return this.translateOnAxis(di,e)}translateZ(e){return this.translateOnAxis(fi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oi.copy(e):oi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),si.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(si,oi,this.up):ai.lookAt(oi,si,this.up),this.quaternion.setFromRotationMatrix(ai),r&&(ai.extractRotation(r.matrixWorld),ii.setFromRotationMatrix(ai),this.quaternion.premultiply(ii.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pi),hi.child=e,this.dispatchEvent(hi),hi.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mi),gi.child=e,this.dispatchEvent(gi),gi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pi),hi.child=e,this.dispatchEvent(hi),hi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(si,e,ci),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(si,li,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ln(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),_i}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ln(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),_i=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ln(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),vi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ln(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),vi=e}};yi.DEFAULT_UP=new B(0,1,0);var bi=class extends yi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},xi={type:`move`},Si=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ci={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},wi={h:0,s:0,l:0},Ti={h:0,s:0,l:0};function Ei(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var V=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=tr.workingColorSpace){return this.r=e,this.g=t,this.b=n,tr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=tr.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=gn(t,0,1),n=gn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ei(i,r,e+1/3),this.g=Ei(i,r,e),this.b=Ei(i,r,e-1/3)}return tr.colorSpaceToWorking(this,r),this}setStyle(e,t=St){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){let n=Ci[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return tr.workingToColorSpace(ea.copy(this),e),Math.round(gn(ea.r*255,0,255))*65536+Math.round(gn(ea.g*255,0,255))*256+Math.round(gn(ea.b*255,0,255))}getHexString(e=St){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tr.workingColorSpace){tr.workingToColorSpace(ea.copy(this),t);let n=ea.r,r=ea.g,i=ea.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=tr.workingColorSpace){return tr.workingToColorSpace(ea.copy(this),t),e.r=ea.r,e.g=ea.g,e.b=ea.b,e}getStyle(e=St){tr.workingToColorSpace(ea.copy(this),e);let t=ea.r,n=ea.g,r=ea.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(Ti),wi.s===0&&(wi.h=Ti.h),Ti.s===0&&(Ti.h=wi.h);let n=_n(wi.h,Ti.h,t),r=_n(wi.s,Ti.s,t),i=_n(wi.l,Ti.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ea=new V;V.NAMES=Ci;var ta=class extends yi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},na=new B,ra=new B,ia=new B,aa=new B,oa=new B,sa=new B,ca=new B,la=new B,ua=new B,da=new B,fa=new fr,pa=new fr,ma=new fr,ha=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),na.subVectors(e,t),r.cross(na);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){na.subVectors(r,t),ra.subVectors(n,t),ia.subVectors(e,t);let a=na.dot(na),o=na.dot(ra),s=na.dot(ia),c=ra.dot(ra),l=ra.dot(ia),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,aa)!==null&&aa.x>=0&&aa.y>=0&&aa.x+aa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,aa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,aa.x),s.addScaledVector(a,aa.y),s.addScaledVector(o,aa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return fa.setScalar(0),pa.setScalar(0),ma.setScalar(0),fa.fromBufferAttribute(e,t),pa.fromBufferAttribute(e,n),ma.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(fa,i.x),a.addScaledVector(pa,i.y),a.addScaledVector(ma,i.z),a}static isFrontFacing(e,t,n,r){return na.subVectors(n,t),ra.subVectors(e,t),na.cross(ra).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return na.subVectors(this.c,this.b),ra.subVectors(this.a,this.b),na.cross(ra).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;oa.subVectors(r,n),sa.subVectors(i,n),la.subVectors(e,n);let s=oa.dot(la),c=sa.dot(la);if(s<=0&&c<=0)return t.copy(n);ua.subVectors(e,r);let l=oa.dot(ua),u=sa.dot(ua);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(oa,a);da.subVectors(e,i);let f=oa.dot(da),p=sa.dot(da);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(sa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ca.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ca,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(oa,a).addScaledVector(sa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ga=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(va.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(va.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=va.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,va):va.fromBufferAttribute(r,t),va.applyMatrix4(e.matrixWorld),this.expandByPoint(va);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ya.copy(e.boundingBox)),ya.applyMatrix4(e.matrixWorld),this.union(ya)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,va),va.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ea),eo.subVectors(this.max,Ea),ba.subVectors(e.a,Ea),xa.subVectors(e.b,Ea),Sa.subVectors(e.c,Ea),!io(ro,ba,xa,Sa,eo)))return!1;Ca.subVectors(xa,ba),wa.subVectors(Sa,xa),Ta.subVectors(ba,Sa);let t=[0,-Ca.z,Ca.y,0,-wa.z,wa.y,0,-Ta.z,Ta.y,Ca.z,0,-Ca.x,wa.z,0,-wa.x,Ta.z,0,-Ta.x,-Ca.y,Ca.x,0,-wa.y,wa.x,0,-Ta.y,Ta.x,0];return io(t,ba,xa,Sa,eo)?(to.crossVectors(Ca,wa),t=[to.x,to.y,to.z],io(t,ba,xa,Sa,eo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,va).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(va).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(_a[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_a[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_a[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_a[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_a[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_a[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_a[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_a[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_a)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_a=[new B,new B,new B,new B,new B,new B,new B,new B],va=new B,ya=new ga,ba=new B,xa=new B,Sa=new B,Ca=new B,wa=new B,Ta=new B,Ea=new B,eo=new B,to=new B,no=new B,ro=[1,0,0,0,1,0,0,0,1];function io(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){no.fromArray(e,a);let o=i.x*Math.abs(no.x)+i.y*Math.abs(no.y)+i.z*Math.abs(no.z),s=t.dot(no),c=n.dot(no),l=r.dot(no);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ao=new B,oo=new bn,so=0,co=class extends dn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:so++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=en,this.updateRanges=[],this.gpuType=E,this.version=0,this._normalizationScale=e===void 0?void 0:yn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXY(t,oo.x,oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix4(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyNormalMatrix(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.transformDirection(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=yn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=yn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},lo=class extends co{constructor(e,t,n){super(new Uint16Array(e),t,n)}},uo=class extends co{constructor(e,t,n){super(new Uint32Array(e),t,n)}},fo=class extends co{constructor(e,t,n){super(new Float32Array(e),t,n)}},po=new ga,mo=new B,ho=new B,go=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?po.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mo.subVectors(e,this.center);let t=mo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(mo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ho.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mo.copy(e.center).add(ho)),this.expandByPoint(mo.copy(e.center).sub(ho)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_o=0,vo=new _r,yo=new yi,bo=new B,xo=new ga,So=new ga,Co=new B,wo=new B,To=new B,Eo=class e extends dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_o++}),this.uuid=hn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?uo:lo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new wn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vo.makeRotationFromQuaternion(e),this.applyMatrix4(vo),this}rotateX(e){return vo.makeRotationX(e),this.applyMatrix4(vo),this}rotateY(e){return vo.makeRotationY(e),this.applyMatrix4(vo),this}rotateZ(e){return vo.makeRotationZ(e),this.applyMatrix4(vo),this}translate(e,t,n){return vo.makeTranslation(e,t,n),this.applyMatrix4(vo),this}scale(e,t,n){return vo.makeScale(e,t,n),this.applyMatrix4(vo),this}lookAt(e){return yo.lookAt(e),yo.updateMatrix(),this.applyMatrix4(yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bo).negate(),this.translate(bo.x,bo.y,bo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new fo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ga);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];xo.setFromBufferAttribute(n),this.morphTargetsRelative?(wo.addVectors(this.boundingBox.min,xo.min),To.addVectors(this.boundingBox.max,xo.max),this.boundingBox.expandByPoint(wo),this.boundingBox.expandByPoint(To)):(this.boundingBox.expandByPoint(xo.min),this.boundingBox.expandByPoint(xo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new go);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(xo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];So.setFromBufferAttribute(n),this.morphTargetsRelative?(wo.addVectors(xo.min,So.min),To.addVectors(xo.max,So.max),xo.expandByPoint(wo),xo.expandByPoint(To)):(xo.expandByPoint(So.min),xo.expandByPoint(So.max))}xo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Co.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Co));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Co.fromBufferAttribute(a,t),o&&(bo.fromBufferAttribute(e,t),Co.add(bo)),r=Math.max(r,n.distanceToSquared(Co))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new co(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new bn,p=new bn,m=new bn,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new co(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Co.fromBufferAttribute(e,t),Co.normalize(),e.setXYZ(t,Co.x,Co.y,Co.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new co(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},es=new B,ts=new B,ns=new wn,rs=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=es.subVectors(n,t).cross(ts.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(es),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ns.getNormalMatrix(e),r=this.coplanarPoint(es).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},is=0,as=class extends dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:is++}),this.uuid=hn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new V(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Et,this.stencilZFail=Et,this.stencilZPass=Et,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new V().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new rs().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new bn().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bn().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},os=new B,ss=new B,cs=new B,ls=new B,us=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ss.copy(e).add(t).multiplyScalar(.5),cs.copy(t).sub(e).normalize(),ls.copy(this.origin).sub(ss);let i=e.distanceTo(t)*.5,a=-this.direction.dot(cs),o=ls.dot(this.direction),s=-ls.dot(cs),c=ls.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ss).addScaledVector(cs,d),f}intersectSphere(e,t){if(e.radius<0)return null;os.subVectors(e.center,this.origin);let n=os.dot(this.direction),r=os.dot(os)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,te=T-P*D,ne=E-F*D,re=O-P*A,ie=k-F*A,ae=j-P*N,oe=M-F*N,se=ae*ie-oe*re,ce=te*oe-ne*ae,le=re*ne-ie*te;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=ee*(se*D+ce*A+le*N);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ds=class extends as{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fs=new _r,ps=new us,ms=new go,hs=new B,gs=new B,_s=new B,vs=new B,ys=new B,bs=new B,xs=new B,Ss=new bn,Cs=new bn,ws=new bn,Ts=new fr,Es=new fr,ec=new B,tc=new B,nc=class extends yi{constructor(e=new Eo,t=new ds){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Es.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Ts.fromBufferAttribute(a[e],t),o?Es.addScaledVector(Ts,r):Es.addScaledVector(Ts.sub(n),r))}n.add(Es)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ms.copy(n.boundingSphere),ms.applyMatrix4(i),ps.copy(e.ray).recast(e.near),ms.containsPoint(ps.origin)===!1&&(ps.intersectSphere(ms,hs)===null||ps.origin.distanceToSquared(hs)>(e.far-e.near)**2)||(fs.copy(i).invert(),ps.copy(e.ray).applyMatrix4(fs),(n.boundingBox===null||ps.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=rc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=rc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=rc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=rc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function rc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,gs),e.getVertexAttribute(`position`,c,_s),e.getVertexAttribute(`position`,l,vs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;tc.copy(s),tc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(tc);return c<n.near||c>n.far?null:{distance:c,point:tc.clone(),object:e}}(e,t,n,r,gs,_s,vs,ec);if(u){let t=new B;ha.getBarycoord(ec,gs,_s,vs,t),i&&(e.getVertexAttribute(`uv`,s,Ss),e.getVertexAttribute(`uv`,c,Cs),e.getVertexAttribute(`uv`,l,ws),u.uv=new bn().addScaledVector(Ss,t.x).addScaledVector(Cs,t.y).addScaledVector(ws,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Ss),e.getVertexAttribute(`uv1`,c,Cs),e.getVertexAttribute(`uv1`,l,ws),u.uv1=new bn().addScaledVector(Ss,t.x).addScaledVector(Cs,t.y).addScaledVector(ws,t.z)),o&&(e.getVertexAttribute(`normal`,s,ys),e.getVertexAttribute(`normal`,c,bs),e.getVertexAttribute(`normal`,l,xs),u.normal=new B().addScaledVector(ys,t.x).addScaledVector(bs,t.y).addScaledVector(xs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new B,materialIndex:0};ha.getNormal(gs,_s,vs,n.normal),u.face=n,u.barycoord=t}return u}var ic=class extends dr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=m,l=m,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ac=class extends co{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oc=new go,sc=new bn(.5,.5),cc=new B,lc=class{constructor(e=new rs,t=new rs,n=new rs,r=new rs,i=new rs,a=new rs){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=rn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oc)}intersectsSprite(e){return oc.center.set(0,0,0),oc.radius=.7071067811865476+sc.distanceTo(e.center),oc.applyMatrix4(e.matrixWorld),this.intersectsSphere(oc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(cc.x=r.normal.x>0?e.max.x:e.min.x,cc.y=r.normal.y>0?e.max.y:e.min.y,cc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(cc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uc=new _r,dc=class e{constructor(){this.coordinateSystem=rn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];uc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new lc),n[e].setFromProjectionMatrix(uc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new lc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},fc=class extends dr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pc=class extends dr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},mc=class extends dr{constructor(e,t,n=T,r,i,a,o=m,s=m,c,l=ee,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},hc=class extends mc{constructor(e,t=T,n=301,r,i,a=m,o=m,s,c=ee){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},gc=class extends dr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_c=class e extends Eo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new fo(c,3)),this.setAttribute(`normal`,new fo(l,3)),this.setAttribute(`uv`,new fo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},vc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new bn:new B);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new _r;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(gn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(gn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function yc(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var bc=new B,xc=new B,Sc=new yc,Cc=new yc,wc=new yc,Tc=class extends vc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(xc.subVectors(n[0],n[1]).add(n[0]),s=xc);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(bc.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=bc),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Sc.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),Cc.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),wc.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(Sc.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),Cc.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),wc.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(Sc.calc(o),Cc.calc(o),wc.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},Ec=class e extends Eo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new fo(p,3)),this.setAttribute(`normal`,new fo(m,3)),this.setAttribute(`uv`,new fo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function el(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(nl(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(nl(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function tl(e){let t={};for(let n=0;n<e.length;n++){let r=el(e[n]);for(let e in r)t[e]=r[e]}return t}function nl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function rl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:tr.workingColorSpace}var il={clone:el,merge:tl},al=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ol=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sl=class extends as{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=al,this.fragmentShader=ol,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=el(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new V().setHex(r.value);break;case`v2`:this.uniforms[n].value=new bn().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new fr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new wn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new _r().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},cl=class extends sl{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ll=class extends as{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=xt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ul=class extends as{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function fl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var pl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ml=class extends pl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vt,endingEnd:vt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case yt:i=e,o=2*t-n;break;case bt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case yt:a=e,s=2*n-t;break;case bt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},hl=class extends pl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},gl=class extends pl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_l=class extends pl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=bl(n,t,g,y,r);i[p]=vl(x,o,_,b,m)}return i}};function vl(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function yl(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function bl(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=vl(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=yl(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var xl=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=dl(t,this.TimeBufferType),this.values=dl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dl(e.times,Array),values:dl(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),fl(e.settings)&&(n.settings={inTangents:dl(e.settings.inTangents,Array),outTangents:dl(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _l(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mt:t=this.InterpolantFactoryMethodDiscrete;break;case ht:t=this.InterpolantFactoryMethodLinear;break;case gt:t=this.InterpolantFactoryMethodSmooth;break;case _t:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mt;case this.InterpolantFactoryMethodLinear:return ht;case this.InterpolantFactoryMethodSmooth:return gt;case this.InterpolantFactoryMethodBezier:return _t}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;fl(this.settings)&&(Sl(this.settings.inTangents,e),Sl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;fl(this.settings)&&(Cl(this.settings.inTangents,e),Cl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===gt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,fl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Sl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Cl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}xl.prototype.ValueTypeName=``,xl.prototype.TimeBufferType=Float32Array,xl.prototype.ValueBufferType=Float32Array,xl.prototype.DefaultInterpolation=ht;var wl=class extends xl{constructor(e,t,n){super(e,t,n)}};wl.prototype.ValueTypeName=`bool`,wl.prototype.ValueBufferType=Array,wl.prototype.DefaultInterpolation=mt,wl.prototype.InterpolantFactoryMethodLinear=void 0,wl.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends xl{constructor(e,t,n,r){super(e,t,n,r)}};Tl.prototype.ValueTypeName=`color`;var El=class extends xl{constructor(e,t,n,r){super(e,t,n,r)}};El.prototype.ValueTypeName=`number`;var eu=class extends pl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)xn.slerpFlat(i,0,a,c-o,a,c,s);return i}},tu=class extends xl{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new eu(this.times,this.values,this.getValueSize(),e)}};tu.prototype.ValueTypeName=`quaternion`,tu.prototype.InterpolantFactoryMethodSmooth=void 0;var nu=class extends xl{constructor(e,t,n){super(e,t,n)}};nu.prototype.ValueTypeName=`string`,nu.prototype.ValueBufferType=Array,nu.prototype.DefaultInterpolation=mt,nu.prototype.InterpolantFactoryMethodLinear=void 0,nu.prototype.InterpolantFactoryMethodSmooth=void 0;var ru=class extends xl{constructor(e,t,n,r){super(e,t,n,r)}};ru.prototype.ValueTypeName=`vector`;var iu=new B,au=new xn,ou=new B,su=class extends yi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new _r,this.projectionMatrix=new _r,this.projectionMatrixInverse=new _r,this.coordinateSystem=rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(iu,au,ou),ou.x===1&&ou.y===1&&ou.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(iu,au,ou.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(iu,au,ou),ou.x===1&&ou.y===1&&ou.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(iu,au,ou.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},cu=new B,lu=new bn,uu=new bn,du=class extends su{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mn*2*Math.atan(Math.tan(pn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cu.x,cu.y).multiplyScalar(-e/cu.z),cu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cu.x,cu.y).multiplyScalar(-e/cu.z)}getViewSize(e,t){return this.getViewBounds(e,lu,uu),t.subVectors(uu,lu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fu=class extends su{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pu=class extends Eo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},mu=-90,hu=1,gu=class extends yi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new du(mu,hu,e,t);r.layers=this.layers,this.add(r);let i=new du(mu,hu,e,t);i.layers=this.layers,this.add(i);let a=new du(mu,hu,e,t);a.layers=this.layers,this.add(a);let o=new du(mu,hu,e,t);o.layers=this.layers,this.add(o);let s=new du(mu,hu,e,t);s.layers=this.layers,this.add(s);let c=new du(mu,hu,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_u=class extends du{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},vu=RegExp(`[\\[\\]\\.:\\/]`,`g`),yu=`[^\\[\\]\\.:\\/]`,bu=`((?:WC+[\\/:])*)`.replace(`WC`,yu),xu=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,yu),Su=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,yu),Cu=RegExp(`^`+bu+`([^\\[\\]:\\/]+)?`+xu+Su+`$`),wu=[`material`,`materials`,`bones`,`map`],Tu=[`__proto__`,`constructor`,`prototype`],Eu=class{constructor(e,t,n){let r=n||ed.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ed=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(vu,``)}static parseTrackName(e){let t=Cu.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);wu.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Tu.includes(r)||Tu.includes(n.objectIndex)||Tu.includes(i)||Tu.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function td(e,t,n,r){let i=function(e){switch(e){case b:case x:return{byteLength:1,components:1};case C:case S:case D:return{byteLength:2,components:1};case O:case k:return{byteLength:2,components:4};case T:case w:case E:return{byteLength:4,components:1};case j:case M:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case N:return e*t;case ne:case re:return e*t/i.components*i.byteLength;case ie:case ae:return e*t*2/i.components*i.byteLength;case P:return e*t*3/i.components*i.byteLength;case F:case oe:return e*t*4/i.components*i.byteLength;case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:case me:return Math.max(e,16)*Math.max(t,8)/4;case de:case pe:return Math.max(e,8)*Math.max(t,8)/2;case he:case ge:case ve:case ye:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case _e:case be:case xe:case Se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ce:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case we:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case tt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case nt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case rt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case it:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case at:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ot:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case st:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ct:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case lt:case I:case ut:return Math.ceil(e/4)*Math.ceil(t/4)*16;case dt:case ft:return Math.ceil(e/4)*Math.ceil(t/4)*8;case L:case pt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}ed.Composite=Eu,ed.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ed.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ed.prototype.GetterByBindingType=[ed.prototype._getValue_direct,ed.prototype._getValue_array,ed.prototype._getValue_arrayElement,ed.prototype._getValue_toArray],ed.prototype.SetterByBindingTypeAndVersioning=[[ed.prototype._setValue_direct,ed.prototype._setValue_direct_setNeedsUpdate,ed.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ed.prototype._setValue_array,ed.prototype._setValue_array_setNeedsUpdate,ed.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ed.prototype._setValue_arrayElement,ed.prototype._setValue_arrayElement_setNeedsUpdate,ed.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ed.prototype._setValue_fromArray,ed.prototype._setValue_fromArray_setNeedsUpdate,ed.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],s=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},s.prototype.isMatrix2=!0,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function nd(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function rd(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var id={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},ad=class extends mr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new fc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _c(5,5,5),i=new sl({name:`CubemapFromEquirect`,uniforms:el(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new nc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=_),new gu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},od=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new gu(1,10,null),this._boxMesh=new nc(new _c(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ud(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ld(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ud(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ld(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sd(e,t,n){return new ad(e,{minFilter:y,generateMipmaps:t,type:D,colorSpace:Ct,depthBuffer:n})}function cd(e,t,n){return new sl({name:e,uniforms:t,vertexShader:id.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ld(e){return cd(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ud(e){return cd(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dd=256,fd=256,pd=512,md=class{constructor(e){this._cubeMapGenerator=new od(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(vn(6/i),16),dd),o=Math.min(2*a,fd),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=sd(a,!1,!1),n.texture.minFilter=_);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=cd(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(vn(n),fd),pd);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sd(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},H={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new wn},alphaMap:{value:null},alphaMapTransform:{value:new wn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wn}},envmap:{envMap:{value:null},envMapRotation:{value:new wn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wn},normalScale:{value:new bn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wn},alphaTest:{value:0},uvTransform:{value:new wn}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new bn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wn},alphaMap:{value:null},alphaMapTransform:{value:new wn},alphaTest:{value:0}}},hd={basic:{uniforms:tl([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:id.meshbasic_vert,fragmentShader:id.meshbasic_frag},lambert:{uniforms:tl([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:id.meshlambert_vert,fragmentShader:id.meshlambert_frag},phong:{uniforms:tl([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:id.meshphong_vert,fragmentShader:id.meshphong_frag},standard:{uniforms:tl([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:id.meshphysical_vert,fragmentShader:id.meshphysical_frag},toon:{uniforms:tl([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:new V(0)}}]),vertexShader:id.meshtoon_vert,fragmentShader:id.meshtoon_frag},matcap:{uniforms:tl([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:id.meshmatcap_vert,fragmentShader:id.meshmatcap_frag},points:{uniforms:tl([H.points,H.fog]),vertexShader:id.points_vert,fragmentShader:id.points_frag},dashed:{uniforms:tl([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:id.linedashed_vert,fragmentShader:id.linedashed_frag},depth:{uniforms:tl([H.common,H.displacementmap]),vertexShader:id.depth_vert,fragmentShader:id.depth_frag},normal:{uniforms:tl([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:id.meshnormal_vert,fragmentShader:id.meshnormal_frag},sprite:{uniforms:tl([H.sprite,H.fog]),vertexShader:id.sprite_vert,fragmentShader:id.sprite_frag},background:{uniforms:{uvTransform:{value:new wn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:id.background_vert,fragmentShader:id.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wn}},vertexShader:id.backgroundCube_vert,fragmentShader:id.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:id.cube_vert,fragmentShader:id.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:id.equirect_vert,fragmentShader:id.equirect_frag},distance:{uniforms:tl([H.common,H.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:id.distance_vert,fragmentShader:id.distance_frag},shadow:{uniforms:tl([H.lights,H.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:id.shadow_vert,fragmentShader:id.shadow_frag}};hd.physical={uniforms:tl([hd.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wn},clearcoatNormalScale:{value:new bn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new wn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wn},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wn},transmissionSamplerSize:{value:new bn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wn},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wn},anisotropyVector:{value:new bn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wn}}]),vertexShader:id.meshphysical_vert,fragmentShader:id.meshphysical_frag};var gd={r:0,b:0,g:0},_d=new _r,vd=new wn;vd.set(-1,0,0,0,1,0,0,0,1);function yd(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new md(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(gd,rl(e)),n.buffers.color.setClear(gd.r,gd.g,gd.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new nc(new _c(1,1,1),new sl({name:`BackgroundCubeMaterial`,uniforms:el(hd.backgroundCube.uniforms),vertexShader:hd.backgroundCube.vertexShader,fragmentShader:hd.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_d.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(vd),l.material.toneMapped=tr.getTransfer(i.colorSpace)!==Tt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new nc(new Ec(2,2),new sl({name:`BackgroundMaterial`,uniforms:el(hd.background.uniforms),vertexShader:hd.background.vertexShader,fragmentShader:hd.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=tr.getTransfer(i.colorSpace)!==Tt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function bd(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function xd(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Sd(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Cd(e){let t=this,n=null,r=0,i=!1,a=!1,o=new rs,s=new wn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var wd=256,Td=3,Ed=20,ef=256,tf=16,nf=3,rf=new B,af=new V,of=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new od(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=rf}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(af));let h=new gu(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wd,vn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?wd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sd(e,!1,!1),n=Math.log2(e)-Td;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sd(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=cd(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ef}u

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
	`),this._integrationMaterial=cd(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tf}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/tf);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-nf)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ef*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cd(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ed}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function sf(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new of(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new of(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new ad(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function cf(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ln(`WebGLRenderer: `+e+` extension not supported.`),t}}}function lf(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?uo:lo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function uf(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function df(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function ff(e,t,n){let r=new WeakMap,i=new fr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new hr(h,p,m,u);g.type=E,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new bn(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function pf(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var mf={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function hf(e,t,n,r,i,a){let o=new mr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Eo;u.setAttribute(`position`,new fo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new fo([0,2,0,0,2,0],2));let d=new cl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new nc(u,d),p=new fu(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new mr(t,n,{type:D,depthBuffer:!1,stencilBuffer:!1}),c=new mr(t,n,{type:D,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new mc(t,n),a===!0&&(l.format=te,l.type=A)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},tr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=mf[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var gf=new dr,_f=new mc(1,1),vf=new hc(1),yf=new hr,bf=new gr,xf=new fc,Sf=[],Cf=[],wf=new Float32Array(16),Tf=new Float32Array(9),Ef=new Float32Array(4);function ep(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Sf[i];if(a===void 0&&(a=new Float32Array(i),Sf[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function tp(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function np(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function rp(e,t){let n=Cf[t];n===void 0&&(n=new Int32Array(t),Cf[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ip(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ap(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(tp(n,t))return;e.uniform2fv(this.addr,t),np(n,t)}}function op(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(tp(n,t))return;e.uniform3fv(this.addr,t),np(n,t)}}function sp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(tp(n,t))return;e.uniform4fv(this.addr,t),np(n,t)}}function cp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(tp(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),np(n,t)}else{if(tp(n,r))return;Ef.set(r),e.uniformMatrix2fv(this.addr,!1,Ef),np(n,r)}}function lp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(tp(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),np(n,t)}else{if(tp(n,r))return;Tf.set(r),e.uniformMatrix3fv(this.addr,!1,Tf),np(n,r)}}function up(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(tp(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),np(n,t)}else{if(tp(n,r))return;wf.set(r),e.uniformMatrix4fv(this.addr,!1,wf),np(n,r)}}function dp(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function fp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(tp(n,t))return;e.uniform2iv(this.addr,t),np(n,t)}}function pp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(tp(n,t))return;e.uniform3iv(this.addr,t),np(n,t)}}function mp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(tp(n,t))return;e.uniform4iv(this.addr,t),np(n,t)}}function hp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function gp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(tp(n,t))return;e.uniform2uiv(this.addr,t),np(n,t)}}function _p(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(tp(n,t))return;e.uniform3uiv(this.addr,t),np(n,t)}}function vp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(tp(n,t))return;e.uniform4uiv(this.addr,t),np(n,t)}}function yp(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function bp(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?yp(_f):gf,n.setTexture2D(t||a,i)}function xp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||bf,i)}function Sp(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?yp(vf):xf,n.setTextureCube(t||a,i)}function Cp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||yf,i)}function wp(e,t){e.uniform1fv(this.addr,t)}function Tp(e,t){let n=ep(t,this.size,2);e.uniform2fv(this.addr,n)}function Ep(e,t){let n=ep(t,this.size,3);e.uniform3fv(this.addr,n)}function em(e,t){let n=ep(t,this.size,4);e.uniform4fv(this.addr,n)}function tm(e,t){let n=ep(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function nm(e,t){let n=ep(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function rm(e,t){let n=ep(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function im(e,t){e.uniform1iv(this.addr,t)}function am(e,t){e.uniform2iv(this.addr,t)}function om(e,t){e.uniform3iv(this.addr,t)}function sm(e,t){e.uniform4iv(this.addr,t)}function cm(e,t){e.uniform1uiv(this.addr,t)}function lm(e,t){e.uniform2uiv(this.addr,t)}function um(e,t){e.uniform3uiv(this.addr,t)}function dm(e,t){e.uniform4uiv(this.addr,t)}function fm(e,t,n){let r=this.cache,i=t.length,a=rp(n,i),o;tp(r,a)||(e.uniform1iv(this.addr,a),np(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?yp(_f):gf;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function pm(e,t,n){let r=this.cache,i=t.length,a=rp(n,i);tp(r,a)||(e.uniform1iv(this.addr,a),np(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||bf,a[e])}function mm(e,t,n){let r=this.cache,i=t.length,a=rp(n,i),o;tp(r,a)||(e.uniform1iv(this.addr,a),np(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?yp(vf):xf;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function hm(e,t,n){let r=this.cache,i=t.length,a=rp(n,i);tp(r,a)||(e.uniform1iv(this.addr,a),np(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||yf,a[e])}var gm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return ip;case 35664:return ap;case 35665:return op;case 35666:return sp;case 35674:return cp;case 35675:return lp;case 35676:return up;case 5124:case 35670:return dp;case 35667:case 35671:return fp;case 35668:case 35672:return pp;case 35669:case 35673:return mp;case 5125:return hp;case 36294:return gp;case 36295:return _p;case 36296:return vp;case 35678:case 36198:case 36298:case 36306:case 35682:return bp;case 35679:case 36299:case 36307:return xp;case 35680:case 36300:case 36308:case 36293:return Sp;case 36289:case 36303:case 36311:case 36292:return Cp}}(t.type)}},_m=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return wp;case 35664:return Tp;case 35665:return Ep;case 35666:return em;case 35674:return tm;case 35675:return nm;case 35676:return rm;case 5124:case 35670:return im;case 35667:case 35671:return am;case 35668:case 35672:return om;case 35669:case 35673:return sm;case 5125:return cm;case 36294:return lm;case 36295:return um;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return fm;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return hm}}(t.type)}},vm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ym=/(\w+)(\])?(\[|\.)?/g;function bm(e,t){e.seq.push(t),e.map[t.id]=t}function xm(e,t,n){let r=e.name,i=r.length;for(ym.lastIndex=0;;){let a=ym.exec(r),o=ym.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){bm(n,l===void 0?new gm(s,e,t):new _m(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new vm(s),bm(n,e)),n=e}}}var Sm=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);xm(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Cm(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var wm=37297,Tm=0,Em=new wn;function eh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var th={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},nh=new B;function rh(e){return e!==``}function ih(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ah(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var oh=/^[ \t]*#include +<([\w\d./]+)>/gm;function sh(e){return e.replace(oh,ch)}function ch(e,t){let n=id[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return sh(n)}var lh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uh(e){return e.replace(lh,dh)}function dh(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function fh(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ph={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},mh={302:`ENVMAP_MODE_REFRACTION`},hh={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function gh(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ph[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:mh[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:hh[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(rh).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(rh).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(rh).join(`
`)).length>0&&(g+=`
`)):(h=[fh(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(rh).join(`
`),g=[fh(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:id.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=th[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,id.colorspace_pars_fragment,function(e,t){let n=function(e){tr._getMatrix(Em,tr.workingColorSpace,e);let t=`mat3( ${Em.elements.map(e=>e.toFixed(4))} )`;switch(tr.getTransfer(e)){case wt:return[t,`LinearTransferOETF`];case Tt:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(tr.getLuminanceCoefficients(nh),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${nh.x.toFixed(4)}, ${nh.y.toFixed(4)}, ${nh.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(rh).join(`
`)),o=sh(o),o=ih(o,n),o=ah(o,n),s=sh(s),s=ih(s,n),s=ah(s,n),o=uh(o),s=uh(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Cm(i,i.VERTEX_SHADER,v),x=Cm(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=eh(i,b,`vertex`),n=eh(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Sm(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,wm)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Tm++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var _h=0,vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yh(e),t.set(e,n)),n}},yh=class{constructor(e){this.id=_h++,this.code=e,this.usedTimes=0}};function bh(e,t,n,r,i,a){let o=new ti,s=new vh,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=hd[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,ee=!!i.matcap,te=!!x,ne=te&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,et=_e&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ve&&!!i.transmissionMap,at=ve&&!!i.thicknessMap,ot=!!i.gradientMap,st=!!i.alphaMap,ct=i.alphaTest>0,lt=!!i.alphaHash,I=!!i.extensions,ut=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ut=e.toneMapping);let dt=ne?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ft={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:tr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:ee,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:ne,envMapMaxLod:ne?dt.length-1:null,envMapSize:ne?dt[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ve,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:lt,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:st&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||st),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&tr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&tr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:I&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(I&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=hd[t];n=il.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new gh(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function xh(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Sh(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ch(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wh(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Sh),r.length>1&&r.sort(t||Ch),i.length>1&&i.sort(t||Ch)}}}function Th(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new wh,e.set(t,[i])):n>=r.length?(i=new wh,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function Eh(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new V};break;case`SpotLight`:n={position:new B,direction:new B,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}var eg=0;function tg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ng(e){let t=new Eh,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bn};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bn,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new _r,o=new _r;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(tg);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=H.LTC_FLOAT_1,r.rectAreaLTC2=H.LTC_FLOAT_2):(r.rectAreaLTC1=H.LTC_HALF_1,r.rectAreaLTC2=H.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=eg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function rg(e){let t=new ng(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function ig(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new rg(e),t.set(n,[a])):r>=i.length?(a=new rg(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,og=`uniform sampler2D shadow_pass;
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
}`,sg=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],cg=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],lg=new _r,ug=new B,dg=new B;function fg(e,t,n){let r=new lc,i=new bn,a=new bn,o=new fr,s=new ll,c=new ul,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new sl({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bn},radius:{value:4}},vertexShader:ag,fragmentShader:og}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let h=new Eo;h.setAttribute(`position`,new co(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new nc(h,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=y!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=g,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new mr(i.x,i.y,{format:ie,type:D,minFilter:_,magFilter:_,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new mc(i.x,i.y,E),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ee,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=m,d.map.depthTexture.magFilter=m}else l.isPointLight?(d.map=new ad(i.x),d.map.depthTexture=new hc(i.x,T)):(d.map=new mr(i.x,i.y),d.map.depthTexture=new mc(i.x,i.y,T)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ee,this.type===1?(d.map.depthTexture.compareFunction=g?518:515,d.map.depthTexture.minFilter=_,d.map.depthTexture.magFilter=_):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=m,d.map.depthTexture.magFilter=m);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ug.setFromMatrixPosition(l.matrixWorld),e.position.copy(ug),dg.copy(e.position),dg.add(sg[t]),e.up.copy(cg[t]),e.lookAt(dg),e.updateMatrixWorld(),n.makeTranslation(-ug.x,-ug.y,-ug.z),lg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(lg,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(g);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new mr(i.x,i.y,{format:ie,type:D}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,g,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,g,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function pg(e,t){let n=new function(){let t=!1,n=new fr,r=null,i=new fr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=un[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),te=new fr().fromArray(F),ne=new fr().fromArray(ee);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),ae(e.CULL_FACE),le(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a=a||n,o=o||r,s=s||i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function mg(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new bn,u=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):an(`canvas`)}function D(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?wt:tr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ee(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,ee),F(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&b.delete(e)}function ie(t){t.removeEventListener(`dispose`,ne),F(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}let oe=0;function se(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=pe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=tr.getPrimaries(tr.workingColorSpace),r=o.colorSpace===``?null:tr.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ce(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=N(o,h),C;if(fe(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=M(o.format===te,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=we(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let le={[d]:e.REPEAT,[f]:e.CLAMP_TO_EDGE,[p]:e.MIRRORED_REPEAT},ue={[m]:e.NEAREST,[h]:e.NEAREST_MIPMAP_NEAREST,[g]:e.NEAREST_MIPMAP_LINEAR,[_]:e.LINEAR,[v]:e.LINEAR_MIPMAP_NEAREST,[y]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ln(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=m,s=s!==1003&&s!==1006&&a.mipmaps.length>0?h:m),e.texParameteri(n,e.TEXTURE_WRAP_S,le[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ee),P(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=pe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=tr.getPrimaries(tr.workingColorSpace),r=o.colorSpace===``?null:tr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=Ce(o,r);let f=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=j(o.internalFormat,f,p,o.normalized,o.colorSpace,o.isVideoTexture);fe(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,x=N(o,r);if(o.isDepthTexture)m=M(o.format===te,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],o.format!==1023){if(f!==null){if(_){if(y){if(o.layerUpdates.size>0){let r=td(h.width,h.height,o.format,o.type);for(let i of o.layerUpdates){let a=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,f,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),y){if(o.layerUpdates.size>0){let t=td(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,f,p,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),b.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=we(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);o.generateMipmaps=!1}else if(_){if(v){let t=we(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ge(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,xe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);Se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ce(i.depthTexture,0):se(i.depthTexture,0);let u=c.__webglTexture,d=xe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ve(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ve(i.__webglFramebuffer[0],t,0):ve(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),_e(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[];function xe(e){return Math.min(i.maxSamples,e.samples)}function Se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(tr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=oe;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),oe+=1,e},this.resetTextureUnits=function(){oe=0},this.getTextureUnits=function(){return oe},this.setTextureUnits=function(e){oe=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ce,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ge(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ye(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ne),P(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Se(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ge(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ge(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),fe(c,a),ge(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ge(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ge(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(be.length=0,be.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&be.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Se,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),b.clear()}}function hg(e,t){return{convert:function(n,r=``){let i,a=tr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var gg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_g=`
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

}`,vg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new gc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new sl({vertexShader:gg,fragmentShader:_g,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nc(new Ec(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yg=class extends dn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new vg,g={},_=t.getContextAttributes(),v=null,y=null,x=[],S=[],C=new bn,w=null,E=null,D=new du;D.viewport=new fr;let O=new du;O.viewport=new fr;let k=[D,O],j=new _u,M=null,N=null;function P(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,P),r.removeEventListener(`selectstart`,P),r.removeEventListener(`selectend`,P),r.removeEventListener(`squeeze`,P),r.removeEventListener(`squeezestart`,P),r.removeEventListener(`squeezeend`,P),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}M=null,N=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new Si,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new Si,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new Si,x[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,P),r.addEventListener(`selectstart`,P),r.addEventListener(`selectend`,P),r.addEventListener(`squeeze`,P),r.addEventListener(`squeezestart`,P),r.addEventListener(`squeezeend`,P),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,re),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?te:ee,a=_.stencil?A:T);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new mr(d.textureWidth,d.textureHeight,{format:F,type:b,depthTexture:new mc(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new mr(f.framebufferWidth,f.framebufferHeight,{format:F,type:b,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=O.near=D.near=t,j.far=O.far=D.far=n,(M!==j.near||N!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,N=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,O.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;ie(j,i);for(let e=0;e<a.length;e++)ie(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=mn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,j,i)},this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let ae=null,oe=new nd;oe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=k[n];o===void 0&&(o=new du,o.layers.enable(n),o.viewport=new fr,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new gc,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},bg=new _r,xg=new wn;xg.set(-1,0,0,0,1,0,0,0,1);function Sg(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(bg.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(xg),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,rl(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function Cg(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var wg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tg=null,Eg=class{constructor(e={}){let{canvas:t=function(){let e=an(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=b}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let h=p,g=new Set([oe,ae,re]),v=new Set([b,T,C,A,O,k]),x=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,j=null,M=[],N=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,ee=!1,te=null,ne=null,se=null,ce=null;this._outputColorSpace=St;let le=0,ue=0,de=null,fe=-1,pe=null,me=new fr,he=new fr,ge=null,_e=new V(0),ve=0,ye=t.width,be=t.height,xe=1,Se=null,Ce=null,we=new fr(0,0,ye,be),Te=new fr(0,0,ye,be),Ee=!1,et=new lc,tt=new dc,nt=!1,rt=!1,it=new _r,at=new B,ot=new fr,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return de===null?xe:1}let I=n;function ut(e,n){return t.getContext(e,n)}let dt,ft,L,pt,mt,ht,gt,_t,vt,yt,bt,xt,Ct,wt,Tt,Et,en,tn,nn,on,cn,ln,un;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,pn,!1),t.addEventListener(`webglcontextrestored`,mn,!1),t.addEventListener(`webglcontextcreationerror`,hn,!1),I===null){let t=`webgl2`;if((I=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),z(`WebGLRenderer: `+e.message),e}function dn(){dt=new cf(I),dt.init(),cn=new hg(I,dt),ft=new Sd(I,dt,e,cn),L=new pg(I,dt),ft.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),ne=I.createFramebuffer(),se=I.createFramebuffer(),ce=I.createFramebuffer(),pt=new df(I),mt=new xh,ht=new mg(I,dt,L,mt,ft,cn,pt),gt=new sf(F),_t=new rd(I),ln=new bd(I,_t),vt=new lf(I,_t,pt,ln),yt=new pf(I,vt,_t,ln,pt),tn=new ff(I,ft,ht),Tt=new Cd(mt),bt=new bh(F,gt,dt,ft,ln,Tt),xt=new Sg(F,mt),Ct=new Th,wt=new ig(dt),en=new yd(F,gt,L,yt,m,s),Et=new fg(F,yt,ft),un=new Cg(I,pt,ft,L),nn=new xd(I,dt,pt),on=new uf(I,dt,pt),pt.programs=bt.programs,F.capabilities=ft,F.extensions=dt,F.properties=mt,F.renderLists=Ct,F.shadowMap=Et,F.state=L,F.info=pt}h!==1009&&(P=new hf(h,t.width,t.height,o,r,i));let fn=new yg(F,I);function pn(e){e.preventDefault(),sn(`WebGLRenderer: Context Lost.`),ee=!0}function mn(){sn(`WebGLRenderer: Context Restored.`),ee=!1;let e=pt.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;dn(),pt.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function hn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gn(e){let t=e.target;t.removeEventListener(`dispose`,gn),function(e){(function(e){let t=mt.get(e).programs;t!==void 0&&(t.forEach(function(e){bt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&bt.releaseShaderCache(e)})(e),mt.remove(e)}(t)}function _n(e,t,n,r){te!==null&&e.isNodeMaterial&&te.setObject(r,e),nt===!0&&Tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,nr(e,t,r),e.side=0,e.needsUpdate=!0,nr(e,t,r),e.side=2):nr(e,t,r)}this.xr=fn,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&e!==xe&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,n,r=!0){fn.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ye=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ye=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(h===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),L.viewport(me.copy(we).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),L.scissor(he.copy(Te).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){L.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(de!==null){let t=de.texture.format;e=g.has(t)}if(e){let e=de.texture.type,t=v.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,I.clearBufferuiv(I.COLOR,0,x)):(S[0]=i,S[1]=a,S[2]=o,S[3]=r,I.clearBufferiv(I.COLOR,0,S))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),te=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),P!==null&&P.dispose(),en.dispose(),Ct.dispose(),wt.dispose(),ht.dispose(),mt.dispose(),gt.dispose(),yt.dispose(),vt.dispose(),ln.dispose(),un.dispose(),bt.dispose(),fn.dispose(),fn.removeEventListener(`sessionstart`,yn),fn.removeEventListener(`sessionend`,bn),xn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=st),ht.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=de===null?F.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:tr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=gt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(g=F.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=mt.get(r),x=j.state.lights;if(nt===!0&&(rt===!0||e!==pe)){let t=e===pe&&r.id===fe;Tt.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===l?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==Tt.numPlanes||b.numIntersection!==Tt.numIntersection)?S=!0:b.vertexAlphas===u&&b.vertexTangents===d&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===er(j.state.lightProbeGridArray)?(b.outputColorSpace!==s||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let T=b.currentProgram;(S===!0||C===!0)&&(T=C===!0?function(e,t,n,r,i){let a=mt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=nr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,g):nr(r,t,i),te&&r.isNodeMaterial&&te.onUpdateProgram(r,T,b));let E=!1,O=!1,k=!1,A=T.getUniforms(),M=b.uniforms;if(L.useProgram(T.program)&&(k=O=E=!0),r.id!==fe&&(fe=r.id,O=!0),E||pe!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,at.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,k=O=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,x.state.sunShadowMap,ht),x.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,x.state.directionalShadowMap,ht),x.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,x.state.spotShadowMap,ht),x.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,x.state.pointShadowMap,ht)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,ht))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,ht),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,ht),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,ht));let N=n.morphAttributes;if((N.position!==void 0||N.normal!==void 0||N.color!==void 0)&&tn.update(i,n,T),(O||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(M.envMapIntensity.value=t.environmentIntensity),M.dfgLUT!==void 0&&(M.dfgLUT.value=(Tg===null&&(Tg=new ic(wg,16,16,ie,D),Tg.name=`DFG_LUT`,Tg.minFilter=_,Tg.magFilter=_,Tg.wrapS=f,Tg.wrapT=f,Tg.generateMipmaps=!1,Tg.needsUpdate=!0),Tg)),O){if(A.setValue(I,`toneMappingExposure`,F.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(M,k),a&&r.fog===!0&&xt.refreshFogUniforms(M,a),xt.refreshMaterialUniforms(M,r,xe,be,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=w,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;M.probesSH.value=e.textures,M.probesMin.value=e.min,M.probesMax.value=e.max,M.probesResolution.value=e.resolution,M.probesIntensity.value=e.intensity}Sm.upload(I,rr(b),M,ht)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Sm.upload(I,rr(b),M,ht),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];un.update(n,T),un.bind(n,T)}}return T}(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=vt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,p=u.start*l,m=(u.start+u.count)*l;a!==null&&(p=Math.max(p,a.start*l),m=Math.min(m,(a.start+a.count)*l)),c===null?d!=null&&(p=Math.max(p,0),m=Math.min(m,d.count)):(p=Math.max(p,0),m=Math.min(m,c.count));let h=m-p;if(h<0||h===1/0)return;ln.setup(i,r,s,n,c);let g,v=nn;if(c!==null&&(g=_t.get(c),(v=on).setIndex(g)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*lt()),v.setMode(I.LINES)):v.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*lt()),i.isLineSegments?v.setMode(I.LINES):i.isLineLoop?v.setMode(I.LINE_LOOP):v.setMode(I.LINE_STRIP)}else i.isPoints?v.setMode(I.POINTS):i.isSprite&&v.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?_t.get(c).bytesPerElement:1,o=mt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),te!==null&&te.renderStart(e,t,n),j=wt.get(n),j.init(t),N.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),te!==null&&te.updateLights(j.state.lightsArray),rt=this.localClippingEnabled,(nt=Tt.init(this.clippingPlanes,rt))===!0&&Tt.setGlobalState(this.clippingPlanes,t),te!==null&&Et.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_n(o,n,t,e),r.add(o)}else _n(i,n,t,e),r.add(i)}}),j=N.pop(),te!==null&&te.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=mt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vn=null;function yn(){xn.stop()}function bn(){xn.start()}let xn=new nd;function Sn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let i=yt.update(e),a=e.material;a.visible&&E.push(e,i,a,n,ot.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=yt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&E.push(e,i,c,n,ot.z,s,t)}}else a.visible&&E.push(e,i,a,n,ot.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Sn(i[e],t,n,r)}function Cn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),nt===!0&&Tt.setGlobalState(F.clippingPlanes,n),r&&L.viewport(me.copy(r)),i.length>0&&Tn(i,t,n),a.length>0&&Tn(a,t,n),o.length>0&&Tn(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function wn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new mr(1,1,{generateMipmaps:!0,type:e?D:b,minFilter:y,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tr.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||me;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),c=F.getActiveCubeFace(),l=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(_e),(ve=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),ct&&en.render(n);let u=F.toneMapping;F.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),nt===!0&&Tt.setGlobalState(F.clippingPlanes,r),Tn(e,n,r),ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,En(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a))}F.setRenderTarget(s,c,l),F.setClearColor(_e,ve),d!==void 0&&(r.viewport=d),F.toneMapping=u}function Tn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&En(o,t,n,s,l,c)}}function En(e,t,n,r,i,a){te!==null&&i.isNodeMaterial&&te.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function er(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function nr(e,t,n){t.isScene!==!0&&(t=st);let r=mt.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=bt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=bt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ir(e,s),d}else s.uniforms=bt.getUniforms(e),te!==null&&e.isNodeMaterial&&te.build(e,n,s),e.onBeforeCompile(s,F),d=bt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Tt.uniform),ir(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=er(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function rr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Sm.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ir(e,t){let n=mt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ar(e){let t=mt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}xn.setAnimationLoop(function(e){vn&&vn(e)}),typeof self<`u`&&xn.setContext(self),this.setAnimationLoop=function(e){vn=e,fn.setAnimationLoop(e),e===null?xn.stop():xn.start()},fn.addEventListener(`sessionstart`,yn),fn.addEventListener(`sessionend`,bn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;te!==null&&te.renderStart(e,t);let n=fn.enabled===!0&&fn.isPresenting===!0,r=P!==null&&(de===null||n)&&P.begin(F,de);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),fn.enabled===!0&&fn.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(fn.cameraAutoUpdate===!0&&fn.updateCamera(t),t=fn.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,de),j=wt.get(e,N.length),j.init(t),j.state.textureUnits=ht.getTextureUnits(),N.push(j),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?tt.setFromArrayCamera(t):et.setFromProjectionMatrix(it,rn,t.reversedDepth),rt=this.localClippingEnabled,nt=Tt.init(this.clippingPlanes,rt),E=Ct.get(e,M.length),E.init(),M.push(E),this.info.render.frame++,fn.enabled===!0&&fn.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&Sn(e,t,-1/0,F.sortObjects)}Sn(e,t,0,F.sortObjects),E.finish(),te!==null&&te.updateLights(j.state.lightsArray),F.sortObjects===!0&&E.sort(Se,Ce),(ct=fn.enabled===!1||fn.isPresenting===!1||fn.hasDepthSensing()===!1)&&en.addToRenderList(E,e),this.info.autoReset===!0&&this.info.reset(),nt===!0&&Tt.beginShadows();let i=j.state.shadowsArray;if(Et.render(i,e,t),nt===!0&&Tt.endShadows(),(r&&P.hasRenderPass())===!1){let n=E.opaque,r=E.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wn(n,r,e,i[t]);ct&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Cn(E,e,n,n.viewport)}}else r.length>0&&wn(n,r,e,t),ct&&en.render(e),Cn(E,e,t)}de!==null&&ue===0&&(ht.updateMultisampleRenderTarget(de),ht.updateRenderTargetMipmap(de)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),ln.resetDefaultState(),fe=-1,pe=null,N.pop(),N.length>0?(j=N[N.length-1],ht.setTextureUnits(j.state.textureUnits),nt===!0&&Tt.setGlobalState(F.clippingPlanes,j.state.camera)):j=null,M.pop(),E=M.length>0?M[M.length-1]:null,te!==null&&te.renderEnd()},this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(e,t,n){let r=mt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),mt.get(e.texture).__webglTexture=t,mt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=mt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){de=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=mt.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,L.viewport(me),L.scissor(he),L.setScissorTest(ge),fe=-1;return}if(o.__webglFramebuffer===void 0)ht.setupRenderTarget(e);else if(o.__hasExternalTextures)ht.rebindTextures(e,mt.get(e.texture).__webglTexture,mt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&mt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ht.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=mt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ht.useMultisampledRTT(e)===!1?mt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else me.copy(we).multiplyScalar(xe).round(),he.copy(Te).multiplyScalar(xe).round(),ge=Ee;if(n!==0&&(r=ne),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(me),L.scissor(he),L.setScissorTest(ge),i){let r=mt.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=mt.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=mt.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}fe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=mt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=ar(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,cn.convert(c),cn.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=mt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=ar(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,cn.convert(u),cn.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ht.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=cn.convert(t.format),_=cn.convert(t.type),v;t.isData3DTexture?(ht.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ht.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(ht.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=mt.get(e),r=mt.get(t),h=mt.get(n.__renderTarget),g=mt.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||mt.has(e)){let n=mt.get(e),r=mt.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,se),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){mt.get(e).__webglFramebuffer===void 0&&ht.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ht.setTextureCube(e,0):e.isData3DTexture?ht.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ht.setTexture2DArray(e,0):ht.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){le=0,ue=0,de=null,L.reset(),ln.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tr._getDrawingBufferColorSpace(e),t.unpackColorSpace=tr._getUnpackColorSpace()}};function e_(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function t_(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var n_={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},r_={duration:.5,overwrite:!1,delay:0},i_,a_,o_,s_=1e8,c_=1/s_,l_=Math.PI*2,u_=l_/4,d_=0,f_=Math.sqrt,p_=Math.cos,m_=Math.sin,h_=function(e){return typeof e==`string`},g_=function(e){return typeof e==`function`},__=function(e){return typeof e==`number`},v_=function(e){return e===void 0},y_=function(e){return typeof e==`object`},b_=function(e){return e!==!1},x_=function(){return typeof window<`u`},S_=function(e){return g_(e)||h_(e)},C_=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},w_=Array.isArray,T_=/random\([^)]+\)/g,E_=/,\s*/g,e1=/(?:-?\.?\d|\.)+/gi,t1=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,n1=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,r1=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,i1=/[+-]=-?[.\d]+/,a1=/[^,'"\[\]\s]+/gi,o1=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,s1,c1,l1,u1,d1={},f1={},p1,m1=function(e){return(f1=y0(e,d1))&&d3},h1=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},g1=function(e,t){return!t&&console.warn(e)},_1=function(e,t){return e&&(d1[e]=t)&&f1&&(f1[e]=t)||d1},v1=function(){return 0},y1={suppressEvents:!0,isStart:!0,kill:!1},b1={suppressEvents:!0,kill:!1},x1={suppressEvents:!0},S1={},C1=[],w1={},T1,E1={},e0={},t0=30,n0=[],r0=``,i0=function(e){var t=e[0],n,r;if(y_(t)||g_(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=n0.length;r--&&!n0[r].targetTest(t););n=n0[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new x2(e[r],n)))||e.splice(r,1);return e},a0=function(e){return e._gsap||i0(ny(e))[0]._gsap},o0=function(e,t,n){return(n=e[t])&&g_(n)?e[t]():v_(n)&&e.getAttribute&&e.getAttribute(t)||n},s0=function(e,t){return(e=e.split(`,`)).forEach(t)||e},c0=function(e){return Math.round(e*1e5)/1e5||0},l0=function(e){return Math.round(e*1e7)/1e7||0},u0=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},d0=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},f0=function(){var e=C1.length,t=C1.slice(0),n,r;for(w1={},C1.length=0,n=0;n<e;n++)(r=t[n])&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},p0=function(e){return!!(e._initted||e._startAt||e.add)},m0=function(e,t,n,r){C1.length&&!a_&&f0(),e.render(t,n,r||!!(a_&&t<0&&p0(e))),C1.length&&!a_&&f0()},h0=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(a1).length<2?t:h_(e)?e.trim():e},g0=function(e){return e},_0=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},v0=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},y0=function(e,t){for(var n in t)e[n]=t[n];return e},b0=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=y_(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},x0=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},S0=function(e){var t=e.parent||s1,n=e.keyframes?v0(w_(e.keyframes)):_0;if(b_(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},C0=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},w0=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},T0=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},E0=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},ev=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},tv=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},nv=function(e,t,n,r){return e._startAt&&(a_?e._startAt.revert(b1):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},rv=function e(t){return!t||t._ts&&e(t.parent)},iv=function(e){return e._repeat?av(e._tTime,e=e.duration()+e._rDelay)*e:0},av=function(e,t){var n=Math.floor(e=l0(e/t));return e&&n===e?n-1:n},ov=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},sv=function(e){return e._end=l0(e._start+(e._tDur/Math.abs(e._ts||e._rts||c_)||0))},cv=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=l0(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),sv(e),n._dirty||ev(n,e)),e},lv=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=ov(e.rawTime(),t),!t._dur||Cv(0,t.totalDuration(),n)-t._tTime>c_)&&t.render(n,!0),ev(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-c_}},uv=function(e,t,n,r){return t.parent&&E0(t),t._start=l0((__(n)?n:!n&&mv(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==s1?bv(e,n,t):e._time)+t._delay),t._end=l0(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),w0(e,t,`_first`,`_last`,e._sort?`_start`:0),mv(t)||(e._recent=t),r||lv(e,t),e._ts<0&&cv(e,e._tTime),e},dv=function(e,t){return(d1.ScrollTrigger||h1(`scrollTrigger`,t))&&d1.ScrollTrigger.create(t,e)},fv=function(e,t,n,r,i){if(r4(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!a_&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&T1!==s2.frame)return C1.push(e),e._lazy=[i,r],1},pv=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},mv=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},hv=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&pv(e)&&(e._initted||!mv(e))||(e._ts<0||e._dp._ts<0)&&!mv(e))?0:1,o=e._rDelay,s=0,c,l,u;if(o&&e._repeat&&(s=Cv(0,e._tDur,t),l=av(s,o),e._yoyo&&l&1&&(a=1-a),l!==av(e._tTime,o)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||a_||r||e._zTime===c_||!t&&e._zTime){if(!e._initted&&fv(e,t,r,n,s))return;for(u=e._zTime,e._zTime=t||(n?c_:0),n||(n=t&&!u),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=s,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&nv(e,t,n,!0),e._onUpdate&&!n&&yy(e,`onUpdate`),s&&e._repeat&&!n&&e.parent&&yy(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&E0(e,1),!n&&!a_&&(yy(e,a?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},gv=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},_v=function(e,t,n,r){var i=e._repeat,a=l0(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:l0(a*(i+1)+e._rDelay*i):a,o>0&&!r&&cv(e,e._tTime=e._tDur*o),e.parent&&sv(e),n||ev(e.parent,e),e},vv=function(e){return e instanceof C2?ev(e):_v(e,e._dur)},yv={_start:0,endTime:v1,totalDuration:v1},bv=function e(t,n,r){var i=t.labels,a=t._recent||yv,o=t.duration()>=s_?a.endTime(!1):t._dur,s,c,l;return h_(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(w_(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},xv=function(e,t,n){var r=__(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=b_(s.vars.inherit)&&s.parent;a.immediateRender=b_(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new u4(t[0],a,t[i+1])},Sv=function(e,t){return e||e===0?t(e):t},Cv=function(e,t,n){return n<e?e:n>t?t:n},wv=function(e,t){return!h_(e)||!(t=o1.exec(e))?``:t[1]},Tv=function(e,t,n){return Sv(n,function(n){return Cv(e,t,n)})},Ev=[].slice,ey=function(e,t){return e&&y_(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&y_(e[0]))&&!e.nodeType&&e!==c1},ty=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return h_(e)&&!t||ey(e,1)?(r=n).push.apply(r,ny(e)):n.push(e)})||n},ny=function(e,t,n){return o_&&!t&&o_.selector?o_.selector(e):h_(e)&&!n&&(l1||!c2())?Ev.call((t||u1).querySelectorAll(e),0):w_(e)?ty(e,n):ey(e)?Ev.call(e,0):e?[e]:[]},ry=function(e){return e=ny(e)[0]||g1(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return ny(t,n.querySelectorAll?n:n===e?g1(`Invalid scope`)||u1.createElement(`div`):e)}},iy=function(e){return e.sort(function(){return .5-Math.random()})},ay=function(e){if(g_(e))return e;var t=y_(e)?e:{each:e},n=g2(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return h_(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,d){var f=(d||t).length,p=a[f],m,h,g,_,v,y,b,x,S;if(!p){if(!(S=t.grid===`auto`?0:(t.grid||[1,s_])[1])){for(b=-1e8;b<(b=d[S++].getBoundingClientRect().left)&&S<f;);S<f&&S--}for(p=a[f]=[],m=s?Math.min(S,f)*l-.5:r%S,h=S===s_?0:s?f*u/S-.5:r/S|0,b=0,x=s_,y=0;y<f;y++)g=y%S-m,_=h-(y/S|0),p[y]=v=c?Math.abs(c===`y`?_:g):f_(g*g+_*_),v>b&&(b=v),v<x&&(x=v);r===`random`&&iy(p),p.max=b-x,p.min=x,p.v=f=(parseFloat(t.amount)||parseFloat(t.each)*(S>f?f-1:c?c===`y`?f/S:S:Math.max(S,f/S))||0)*(r===`edges`?-1:1),p.b=f<0?i-f:i,p.u=wv(t.amount||t.each)||0,n=n&&f<0?h2(n):n}return f=(p[e]-p.min)/p.max||0,l0(p.b+(n?n(f):f)*p.v)+p.u}},oy=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=l0(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(__(n)?0:wv(n))}},sy=function(e,t){var n=w_(e),r,i;return!n&&y_(e)&&(r=n=e.radius||s_,e.values?(e=ny(e.values),(i=!__(e[0]))&&(r*=r)):e=oy(e.increment)),Sv(t,n?g_(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=s_,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||__(t)?s:s+wv(t)}:oy(e))},cy=function(e,t,n,r){return Sv(w_(e)?!t:n===!0?!!(n=0):!r,function(){return w_(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},ly=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},uy=function(e,t){return function(n){return e(parseFloat(n))+(t||wv(n))}},dy=function(e,t,n){return gy(e,t,0,1,n)},fy=function(e,t,n){return Sv(n,function(n){return e[~~t(n)]})},py=function e(t,n,r){var i=n-t;return w_(t)?fy(t,e(0,t.length),n):Sv(r,function(e){return(i+(e-t)%i)%i+t})},my=function e(t,n,r){var i=n-t,a=i*2;return w_(t)?fy(t,e(0,t.length-1),n):Sv(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},hy=function(e){return e.replace(T_,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(E_);return cy(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},gy=function(e,t,n,r,i){var a=t-e,o=r-n;return Sv(i,function(t){return n+((t-e)/a*o||0)})},_y=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=h_(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(w_(t)&&!w_(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=y0(w_(t)?[]:{},t));if(!u){for(c in n)T2.call(s,t,c,`get`,n[c]);a=function(e){return y4(e,s)||(o?t.p:t)}}}return Sv(r,a)},vy=function(e,t,n){var r=e.labels,i=s_,a,o,s;for(a in r)(o=r[a]-t)<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},yy=function(e,t,n){var r=e.vars,i=r[t],a=o_,o=e._ctx,s,c,l;if(i)return s=r[t+`Params`],c=r.callbackScope||e,n&&C1.length&&f0(),o&&(o_=o),l=s?i.apply(c,s):i.call(c),o_=a,l},by=function(e){return E0(e),e.scrollTrigger&&e.scrollTrigger.kill(!!a_),e.progress()<1&&yy(e,`onInterrupt`),e},xy,Sy=[],Cy=function(e){if(e){if(e=!e.name&&e.default||e,x_()||e.headless){var t=e.name,n=g_(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:v1,render:y4,add:T2,kill:x4,modifier:b4,rawVars:0},a={targetTest:0,get:0,getSetter:h4,aliases:{},register:0};if(c2(),e!==r){if(E1[t])return;_0(r,_0(x0(e,i),a)),y0(r.prototype,y0(i,x0(e,a))),E1[r.prop=t]=r,e.targetTest&&(n0.push(r),S1[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}_1(t,r),e.register&&e.register(d3,r,w4)}else Sy.push(e)}},wy=255,Ty={aqua:[0,wy,wy],lime:[0,wy,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,wy],navy:[0,0,128],white:[wy,wy,wy],olive:[128,128,0],yellow:[wy,wy,0],orange:[wy,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[wy,0,0],pink:[wy,192,203],cyan:[0,wy,wy],transparent:[wy,wy,wy,0]},Ey=function(e,t,n){return((e+=e<0?1:e>1?-1:0)*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*wy+.5|0},e2=function(e,t,n){var r=e?__(e)?[e>>16,e>>8&wy,e&wy]:0:Ty.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),Ty[e])r=Ty[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&wy,r&wy,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&wy,e&wy]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(e1),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=Ey(s+1/3,i,a),r[1]=Ey(s,i,a),r[2]=Ey(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(t1),n&&r.length<4&&(r[3]=1),r}else r=e.match(e1)||Ty.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/wy,a=r[1]/wy,o=r[2]/wy,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},t2=function(e){var t=[],n=[],r=-1;return e.split(r2).forEach(function(e){var i=e.match(n1)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},n2=function(e,t,n){var r=``,i=(e+r).match(r2),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=e2(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=t2(e),(s=n.c).join(r)!==l.c.join(r)))for(c=e.replace(r2,`1`).split(n1),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(r2),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},r2=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in Ty)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),i2=/hsl[a]?\(/,a2=function(e){var t=e.join(` `),n;if(r2.lastIndex=0,r2.test(t))return n=i2.test(t),e[1]=n2(e[1],n),e[0]=n2(e[0],n,t2(e[1])),!0},o2,s2=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,((_=y-o)>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?0:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){p1&&(!l1&&x_()&&(c1=l1=window,u1=c1.document||{},d1.gsap=d3,(c1.gsapVersions||(c1.gsapVersions=[])).push(d3.version),m1(f1||c1.GreenSockGlobals||!c1.gsap&&c1||{}),Sy.forEach(Cy)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},o2=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),o2=0,l=v1},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),c2(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s}}(),c2=function(){return!o2&&s2.wake()},l2={},u2=/^[\d.\-M][\d.\-,\s]/,d2=/["']/g,f2=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(d2,``).trim():+c,r=s.substr(o+1).trim();return t},p2=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},m2=function(e){var t=(e+``).split(`(`),n=l2[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[f2(t[1])]:p2(e).split(`,`).map(h0)):l2._CE&&u2.test(e)?l2._CE(``,e):n},h2=function(e){return function(t){return 1-e(1-t)}},g2=function(e,t){return e&&(g_(e)?e:l2[e]||m2(e))||t},_2=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return s0(e,function(e){for(var t in l2[e]=d1[e]=i,l2[a=e.toLowerCase()]=n,i)l2[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=l2[e+`.`+t]=i[t]}),i},v2=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},y2=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/l_*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*m_((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:v2(s);return a=l_/a,c.config=function(n,r){return e(t,n,r)},c},b2=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:v2(r);return i.config=function(n){return e(t,n)},i};s0(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;_2(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),l2.Linear.easeNone=l2.none=l2.Linear.easeIn,_2(`Elastic`,y2(`in`),y2(`out`),y2()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};_2(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),_2(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),_2(`Circ`,function(e){return-(f_(1-e*e)-1)}),_2(`Sine`,function(e){return e===1?1:-p_(e*u_)+1}),_2(`Back`,b2(`in`),b2(`out`),b2()),l2.SteppedEase=l2.steps=d1.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-c_;return function(e){return((r*Cv(0,a,e)|0)+i)*n}}},r_.ease=l2[`quad.out`],s0(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return r0+=e+`,`+e+`Params,`});var x2=function(e,t){this.id=d_++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:o0,this.set=t?t.getSetter:h4},S2=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,_v(this,+e.duration,1,1),this.data=e.data,o_&&(this._ctx=o_,o_.data.push(this)),o2||s2.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,_v(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(c2(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(cv(this,e),!n._dp||n.parent||lv(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&uv(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===c_||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),m0(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+iv(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+iv(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?av(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-c_?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?ov(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+e||0,this._ts=this._ps||e===-c_?0:this._rts;var i=this.totalDuration();return(r!==this._rts<0||n>0&&n<i)&&this.totalTime(Cv(-Math.abs(this._delay),i,n),t!==!1),sv(this),tv(this)},t.paused=function(e){if(!arguments.length)return this._ps;if(this._ps!==e){if(this._ps=e,e)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{c2(),this._ts=this._rts;var t=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==c_,r;if(n)for(this._tTime-=c_,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=t+c_){n=!1;break}r=r._next}this.totalTime(t,n)}}return this},t.startTime=function(e){if(arguments.length){this._start=l0(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&uv(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(b_(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?ov(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=x1);var t=a_;return a_=e,p0(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),a_=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,vv(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,vv(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(bv(this,e),b_(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,b_(t)),this._dur||(this._zTime=-c_),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-c_:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-c_,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-c_)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=g_(e)?e:g0,a=function(){var e=t.then;t.then=null,n&&n(),g_(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){by(this)},e}();_0(S2.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-c_,_prom:0,_ps:!1,_rts:1});var C2=function(e){t_(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=b_(t.sortChildren),s1&&uv(t.parent||s1,e_(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&dv(e_(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return xv(0,arguments,this),this},n.from=function(e,t,n){return xv(1,arguments,this),this},n.fromTo=function(e,t,n,r){return xv(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,S0(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new u4(e,t,bv(this,n),1),this},n.call=function(e,t,n){return uv(this,u4.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new u4(e,n,bv(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,S0(n).immediateRender=b_(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,S0(r).immediateRender=b_(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,a=this._dur,o=e<=0?0:l0(e),s=this._zTime<0!=e<0&&(this._initted||!a),c,l,u,d,f,p,m,h,g,_,v,y;if(this!==s1&&o>i&&e>=0&&(o=i),o!==this._tTime||n||s){if(r!==this._time&&a&&(o+=this._time-r,e+=this._time-r),c=o,g=this._start,h=this._ts,p=!h,s&&(a||(r=this._zTime),e||!t)&&(this._zTime=e),this._repeat){if(v=this._yoyo,f=a+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(f*100+e,t,n);if(c=l0(o%f),o===i?(d=this._repeat,c=a):(_=l0(o/f),(d=~~_)&&d===_&&(c=a,d--),c>a&&(c=a)),_=av(this._tTime,f),!r&&this._tTime&&_!==d&&this._tTime-_*f-this._dur<=0&&(_=d),v&&d&1&&(c=a-c,y=1),d!==_&&!this._lock){var b=v&&_&1,x=b===(v&&d&1);if(d<_&&(b=!b),r=b?0:o%a?a:o,this._lock=1,this.render(r||(y?0:l0(d*f)),t,!a)._lock=0,this._tTime=o,!t&&this.parent&&yy(this,`onRepeat`),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,_=d),r&&r!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(a=this._dur,i=this._tDur,x&&(this._lock=2,r=b?a:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=gv(this,l0(r),l0(c)))&&(o-=c-(c=m._start)),this._tTime=o,this._time=c,this._act=!!h,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&o&&a&&!t&&!_&&(yy(this,`onStart`),this._tTime!==o))return this;if(c>=r&&e>=0)for(l=this._first;l;){if(u=l._next,(l._act||c>=l._start)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(c-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(c-l._start)*l._ts,t,n),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=-c_);break}}l=u}else{l=this._last;for(var S=e<0?e:c;l;){if(u=l._prev,(l._act||S<=l._end)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(S-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(S-l._start)*l._ts,t,n||a_&&p0(l)),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=S?-c_:c_);break}}l=u}}if(m&&!t&&(this.pause(),m.render(c>=r?0:-c_)._zTime=c>=r?1:-1,this._ts))return this._start=g,sv(this),this.render(e,t,n);this._onUpdate&&!t&&yy(this,`onUpdate`,!0),(o===i&&this._tTime>=this.totalDuration()||!o&&r)&&(g!==this._start&&Math.abs(h)===Math.abs(this._ts)||this._lock||((e||!a)&&(o===i&&this._ts>0||!o&&this._ts<0)&&E0(this,1),t||e<0&&!r||!o&&!r&&i||(yy(this,o===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(o<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(__(t)||(t=bv(this,t,e)),!(e instanceof S2)){if(w_(e))return e.forEach(function(e){return n.add(e,t)}),this;if(h_(e))return this.addLabel(e,t);if(g_(e))e=u4.delayedCall(0,e);else return this}return this===e?this:uv(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-1e8);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof u4?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return h_(e)?this.removeLabel(e):g_(e)?this.killTweensOf(e):(e.parent===this&&T0(this,e),e===this._recent&&(this._recent=this._last),ev(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=l0(s2.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=bv(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=u4.delayedCall(0,t||v1,n);return r.data=`isPause`,this._hasPause=1,uv(this,r,bv(this,e))},n.removePause=function(e){var t=this._first;for(e=bv(this,e);t;)t._start===e&&t.data===`isPause`&&E0(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)t4!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=ny(e),i=this._first,a=__(t),o;i;)i instanceof u4?d0(i._targets,r)&&(a?(!t4||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t=t||{};var n=this,r=bv(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,c=i.immediateRender,l,u=u4.to(n,_0({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||c_,onStart:function(){if(n.pause(),!l){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());u._dur!==e&&_v(u,e,0,1).render(u._time,!0,!0),l=1}o&&o.apply(u,s||[])}},t));return c?u.render(0):u},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,_0({startAt:{time:bv(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),vy(this,bv(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),vy(this,bv(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+c_)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=l0(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return ev(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),ev(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=s_,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),(o=r._start)>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,uv(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=l0(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;_v(n,n===s1&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(s1._ts&&(m0(s1,ov(e,s1)),T1=s2.frame),s2.frame>=t0){t0+=n_.autoSleep||120;var t=s1._first;if((!t||!t._ts)&&n_.autoSleep&&s2._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||s2.sleep()}}},t}(S2);_0(C2.prototype,{_lock:0,_hasPause:0,_forcing:0});var w2=function(e,t,n,r,i,a,o){var s=new w4(this._pt,e,t,0,1,v4,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=hy(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(r1)||[];u=r1.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?u0(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=r1.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(i1.test(r)||g)&&(s.e=0),this._pt=s,s},T2=function(e,t,n,r,i,a,o,s,c,l){g_(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?g_(u)?c?e[t.indexOf(`set`)||!g_(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=g_(u)?c?p4:f4:d4,p;if(h_(r)&&(~r.indexOf(`random(`)&&(r=hy(r)),r.charAt(1)===`=`&&((p=u0(d,r)+(wv(d)||0))||p===0)&&(r=p)),!l||d!==r||n4)return!isNaN(d*r)&&r!==``?(p=new w4(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?_4:g4,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&h1(t,r),w2.call(this,e,t,d,r,f,s||n_.stringFilter,c))},E2=function(e,t,n,r,i){if(g_(e)&&(e=s4(e,i,t,n,r)),!y_(e)||e.style&&e.nodeType||w_(e)||C_(e))return h_(e)?s4(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=s4(e[o],i,t,n,r);return a},e4=function(e,t,n,r,i,a){var o,s,c,l;if(E1[e]&&(o=new E1[e]).init(i,o.rawVars?t[e]:E2(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new w4(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==xy))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},t4,n4,r4=function e(t,n,r){var i=t.vars,a=i.ease,o=i.startAt,s=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,p=i.autoRevert,m=t._dur,h=t._startAt,g=t._targets,_=t.parent,v=_&&_.data===`nested`?_.vars.targets:g,y=t._overwrite===`auto`&&!i_,b=t.timeline,x=i.easeReverse||d,S,C,w,T,E,D,O,k,A,j,M,N,P;if(!b||f&&a||(a=`none`),t._ease=g2(a,r_.ease),t._rEase=x&&(g2(x)||t._ease),t._from=!b&&!!i.runBackwards,t._from&&(t.ratio=1),!b||f&&!i.stagger){if(k=g[0]?a0(g[0]).harness:0,N=k&&i[k.prop],S=x0(i,S1),h&&(h._zTime<0&&h.progress(1),n<0&&u&&s&&!p?h.render(-1,!0):h.revert(u&&m?b1:y1),h._lazy=0),o){if(E0(t._startAt=u4.set(g,_0({data:`isStart`,overwrite:!1,parent:_,immediateRender:!0,lazy:!h&&b_(c),startAt:null,delay:0,onUpdate:l&&function(){return yy(t,`onUpdate`)},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(a_||!s&&!p)&&t._startAt.revert(b1),s&&m&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(u&&m&&!h){if(n&&(s=!1),w=_0({overwrite:!1,data:`isFromStart`,lazy:s&&!h&&b_(c),immediateRender:s,stagger:0,parent:_},S),N&&(w[k.prop]=N),E0(t._startAt=u4.set(g,w)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(a_?t._startAt.revert(b1):t._startAt.render(-1,!0)),t._zTime=n,!s)e(t._startAt,c_,c_);else if(!n)return}for(t._pt=t._ptCache=0,c=m&&b_(c)||c&&!m,C=0;C<g.length;C++){if(E=g[C],O=E._gsap||i0(g)[C]._gsap,t._ptLookup[C]=j={},w1[O.id]&&C1.length&&f0(),M=v===g?C:v.indexOf(E),k&&(A=new k).init(E,N||S,t,M,v)!==!1&&(t._pt=T=new w4(t._pt,E,A.name,0,1,A.render,A,0,A.priority),A._props.forEach(function(e){j[e]=T}),A.priority&&(D=1)),!k||N)for(w in S)E1[w]&&(A=e4(w,S,t,M,E,v))?A.priority&&(D=1):j[w]=T=T2.call(t,E,w,`get`,S[w],M,v,0,i.stringFilter);t._op&&t._op[C]&&t.kill(E,t._op[C]),y&&t._pt&&(t4=t,s1.killTweensOf(E,j,t.globalTime(n)),P=!t.parent,t4=0),t._pt&&c&&(w1[O.id]=1)}D&&C4(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!P,f&&n<=0&&b.render(s_,!0,!0)},i4=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if((l=d[f][t])&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return n4=1,e.vars[t]=`+=0`,r4(e,o),n4=0,s?g1(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=c0(n)+wv(u.e)),u.b&&(u.b=l.s+wv(u.b))},a4=function(e,t){var n=e[0]?a0(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=y0({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},o4=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(w_(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},s4=function(e,t,n,r,i){return g_(e)?e.call(t,n,r,i):h_(e)&&~e.indexOf(`random(`)?hy(e):e},c4=r0+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,l4={};s0(c4+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return l4[e]=1}),c4=c4.split(`,`);var u4=function(e){t_(t,e);function t(t,n,r,i){var a;typeof n==`number`&&(r.duration=n,n=r,r=null),a=e.call(this,i?n:S0(n))||this;var o=a.vars,s=o.duration,c=o.delay,l=o.immediateRender,u=o.stagger,d=o.overwrite,f=o.keyframes,p=o.defaults,m=o.scrollTrigger,h=n.parent||s1,g=(w_(t)||C_(t)?__(t[0]):`length`in n)?[t]:ny(t),_,v,y,b,x,S,C,w;if(a._targets=g.length?i0(g):g1(`GSAP target `+t+` not found. https://gsap.com`,!n_.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,f||u||S_(s)||S_(c)){n=a.vars;var T=n.easeReverse||n.yoyoEase;if((_=a.timeline=new C2({data:`nested`,defaults:p||{},targets:h&&h.data===`nested`?h.vars.targets:g})).kill(),_.parent=_._dp=e_(a),_._start=0,u||S_(s)||S_(c)){if(b=g.length,C=u&&ay(u),y_(u))for(x in u)~c4.indexOf(x)&&(w||(w={}),w[x]=u[x]);for(v=0;v<b;v++)y=x0(n,l4),y.stagger=0,T&&(y.easeReverse=T),w&&y0(y,w),S=g[v],y.duration=+s4(s,e_(a),v,S,g),y.delay=(+s4(c,e_(a),v,S,g)||0)-a._delay,!u&&b===1&&y.delay&&(a._delay=c=y.delay,a._start+=c,y.delay=0),_.to(S,y,C?C(v,S,g):0),_._ease=l2.none;_.duration()?s=c=0:a.timeline=0}else if(f){S0(_0(_.vars.defaults,{ease:`none`})),_._ease=g2(f.ease||n.ease||`none`);var E=0,D,O,k;if(w_(f))f.forEach(function(e){return _.to(g,e,`>`)}),_.duration();else{for(x in y={},f)x===`ease`||x===`easeEach`||o4(x,f[x],y,f.easeEach);for(x in y)for(D=y[x].sort(function(e,t){return e.t-t.t}),v=E=0;v<D.length;v++)O=D[v],k={ease:O.e,duration:(O.t-(v?D[v-1].t:0))/100*s},k[x]=O.v,_.to(g,k,E),E+=k.duration;_.duration()<s&&_.to({},{duration:s-_.duration()})}}s||a.duration(s=_.duration())}else a.timeline=0;return d===!0&&!i_&&(t4=e_(a),s1.killTweensOf(g),t4=0),uv(h,e_(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(l||!s&&!f&&a._start===l0(h._time)&&b_(l)&&rv(e_(a))&&h.data!==`nested`)&&(a._tTime=-c_,a.render(Math.max(0,-c)||0)),m&&dv(e_(a),m),a}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-c_&&!o?i:e<c_?0:e,c,l,u,d,f,p,m,h;if(!a)hv(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(c=s,h=this.timeline,this._repeat){if(d=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(d*100+e,t,n);if(c=l0(s%d),s===i?(u=this._repeat,c=a):(f=l0(s/d),(u=~~f)&&u===f?(c=a,u--):c>a&&(c=a)),(p=this._yoyo&&u&1)&&(c=a-c),f=av(this._tTime,d),c===r&&!n&&this._initted&&u===f)return this._tTime=s,this;u!==f&&this.vars.repeatRefresh&&!p&&!this._lock&&c!==d&&this._initted&&(this._lock=n=1,this.render(l0(d*u),!0).invalidate()._lock=0)}if(!this._initted){if(fv(this,o?e:c,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&u!==f))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var g=c<r;if(g!==this._inv){var _=g?r:a-r;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=_?(g?-1:1)/_:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((c-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(c/a);if(this._from&&(this.ratio=m=1-m),this._tTime=s,this._time=c,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!f&&(yy(this,`onStart`),this._tTime!==s))return this;for(l=this._pt;l;)l.r(m,l.d),l=l._next;h&&h.render(e<0?e:h._dur*h._ease(c/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&nv(this,e,t,n),yy(this,`onUpdate`)),this._repeat&&u!==f&&this.vars.onRepeat&&!t&&this.parent&&yy(this,`onRepeat`),s!==this._tDur&&s||this._tTime!==s||(o&&!this._onUpdate&&nv(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&E0(this,1),!t&&(!o||r)&&(s||r||p)&&(yy(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){o2||s2.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||r4(this,a),o=this._ease(a/this._dur),i4(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(cv(this,0),this.parent||w0(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?by(this):this.scrollTrigger&&this.scrollTrigger.kill(!!a_),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,t4&&t4.vars.overwrite!==!0)._first||by(this),this.parent&&n!==this.timeline.totalDuration()&&_v(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?ny(e):r,a=this._ptLookup,o=this._pt,s,c,l,u,d,f,p;if((!t||t===`all`)&&C0(r,i))return t===`all`&&(this._pt=0),by(this);for(s=this._op=this._op||[],t!==`all`&&(h_(t)&&(d={},s0(t,function(e){return d[e]=1}),t=d),t=a4(r,t)),p=r.length;p--;)if(~i.indexOf(r[p]))for(d in c=a[p],t===`all`?(s[p]=t,u=c,l={}):(l=s[p]=s[p]||{},u=t),u)(f=c&&c[d])&&(`kill`in f.d&&f.d.kill(d)!==!0||T0(this,f,`_pt`),delete c[d]),l!==`all`&&(l[d]=1);return this._initted&&!this._pt&&o&&by(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return xv(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return xv(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return s1.killTweensOf(e,t,n)},t}(S2);_0(u4.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),s0(`staggerTo,staggerFrom,staggerFromTo`,function(e){u4[e]=function(){var t=new C2,n=Ev.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var d4=function(e,t,n){return e[t]=n},f4=function(e,t,n){return e[t](n)},p4=function(e,t,n,r){return e[t](r.fp,n)},m4=function(e,t,n){return e.setAttribute(t,n)},h4=function(e,t){return g_(e[t])?f4:v_(e[t])&&e.setAttribute?m4:d4},g4=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},_4=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},v4=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},y4=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},b4=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},x4=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?T0(this,t,`_pt`):t.dep||(n=1),t=r;return!n},S4=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},C4=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},w4=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||g4,this.d=o||this,this.set=s||d4,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=S4,this.m=e,this.mt=n,this.tween=t},e}();s0(r0+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return S1[e]=1}),d1.TweenMax=d1.TweenLite=u4,d1.TimelineLite=d1.TimelineMax=C2,s1=new C2({sortChildren:!1,defaults:r_,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),n_.stringFilter=a2;var T4=[],E4={},e3=[],t3=0,n3=0,r3=function(e){return(E4[e]||e3).map(function(e){return e()})},i3=function(){var e=Date.now(),t=[];e-t3>2&&(r3(`matchMediaInit`),T4.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)(i=c1.matchMedia(n[a]).matches)&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),r3(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),t3=e,r3(`matchMedia`))},a3=function(){function e(e,t){this.selector=t&&ry(t),this.data=[],this._r=[],this.isReverted=!1,this.id=n3++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){g_(e)&&(n=t,t=e,e=g_);var r=this,i=function(){var e=o_,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=ry(n)),o_=r,a=t.apply(r,arguments),g_(a)&&r._r.push(a),o_=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===g_?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=o_;o_=null,e(this),o_=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof u4&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)(i=n.data[r]).data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)(i=n.data[r])instanceof C2?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof u4)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t){for(var r=T4.length;r--;)T4[r].id===this.id&&T4.splice(r,1);this._mqs&&this._mqs.forEach(function(e){return e.removeListener?e.removeListener(i3):e.removeEventListener(`change`,i3)}),this._mqs=null}},t.revert=function(e){this.kill(e||{})},e}(),o3=function(){function e(e){this.contexts=[],this.scope=e,o_&&o_.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){y_(e)||(e={matches:e});var r=new a3(0,n||this.scope),i=r.conditions={},a,o,s;for(o in o_&&!r.selector&&(r.selector=o_.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)o===`all`?s=1:(a=c1.matchMedia(e[o]))&&(T4.indexOf(r)<0&&T4.push(r),(i[o]=a.matches)&&(s=1),a.addListener?a.addListener(i3):a.addEventListener(`change`,i3),(r._mqs||(r._mqs=[])).push(a));return s&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),s3={registerPlugin:function(){[...arguments].forEach(function(e){return Cy(e)})},timeline:function(e){return new C2(e)},getTweensOf:function(e,t){return s1.getTweensOf(e,t)},getProperty:function(e,t,n,r){h_(e)&&(e=ny(e)[0]);var i=a0(e||{}).get,a=n?g0:h0;return n===`native`&&(n=``),e&&(t?a((E1[t]&&E1[t].get||i)(e,t,n,r)):function(t,n,r){return a((E1[t]&&E1[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if((e=ny(e)).length>1){var r=e.map(function(e){return d3.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=E1[t],o=a0(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;xy._pt=0,r.init(e,n?t+n:t,xy,0,[e]),r.render(1,r),xy._pt&&y4(1,xy)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=d3.to(e,_0((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return s1.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=g2(e.ease,r_.ease)),b0(r_,e||{})},config:function(e){return b0(n_,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!E1[e]&&!d1[e]&&g1(t+` effect requires `+e+` plugin.`)}),e0[t]=function(e,t,r){return n(ny(e),_0(t||{},i),r)},a&&(C2.prototype[t]=function(e,n,r){return this.add(e0[t](e,y_(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){l2[e]=g2(t)},parseEase:function(e,t){return arguments.length?g2(e,t):l2},getById:function(e){return s1.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new C2(e),r,i;for(n.smoothChildTiming=b_(e.smoothChildTiming),s1.remove(n),n._dp=0,n._time=n._tTime=s1._time,r=s1._first;r;)i=r._next,(t||!(!r._dur&&r instanceof u4&&r.vars.onComplete===r._targets[0]))&&uv(n,r,r._start-r._delay),r=i;return uv(s1,n,0),n},context:function(e,t){return e?new a3(e,t):o_},matchMedia:function(e){return new o3(e)},matchMediaRefresh:function(){return T4.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||i3()},addEventListener:function(e,t){var n=E4[e]||(E4[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=E4[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:py,wrapYoyo:my,distribute:ay,random:cy,snap:sy,normalize:dy,getUnit:wv,clamp:Tv,splitColor:e2,toArray:ny,selector:ry,mapRange:gy,pipe:ly,unitize:uy,interpolate:_y,shuffle:iy},install:m1,effects:e0,ticker:s2,updateRoot:C2.updateRoot,plugins:E1,globalTimeline:s1,core:{PropTween:w4,globals:_1,Tween:u4,Timeline:C2,Animation:S2,getCache:a0,_removeLinkedListItem:T0,reverting:function(){return a_},context:function(e){return e&&o_&&(o_.data.push(e),e._ctx=o_),o_},suppressOverwrites:function(e){return i_=e}}};s0(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return s3[e]=u4[e]}),s2.add(C2.updateRoot),xy=s3.to({},{duration:0});var c3=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},l3=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)(a=e._ptLookup[i][r])&&(a=a.d)&&(a._pt&&(a=c3(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},u3=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(h_(n)&&(r={},s0(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}l3(e,n)}}}},d3=s3.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)a_?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},u3(`roundProps`,oy),u3(`modifiers`),u3(`snap`,sy))||s3;u4.version=C2.version=d3.version=`3.15.1`,p1=1,x_()&&c2(),l2.Power0,l2.Power1,l2.Power2,l2.Power3,l2.Power4,l2.Linear,l2.Quad,l2.Cubic,l2.Quart,l2.Quint,l2.Strong,l2.Elastic,l2.Back,l2.SteppedEase,l2.Bounce,l2.Sine,l2.Expo,l2.Circ;var f3,p3,m3,h3,g3,_3,v3,y3=function(){return typeof window<`u`},b3={},x3=180/Math.PI,S3=Math.PI/180,C3=Math.atan2,w3=1e8,T3=/([A-Z])/g,E3=/(left|right|width|margin|padding|x)/i,e6=/[\s,\(]\S/,t6={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},n6=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},r6=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},i6=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},a6=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},o6=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},s6=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},c6=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},l6=function(e,t,n){return e.style[t]=n},u6=function(e,t,n){return e.style.setProperty(t,n)},d6=function(e,t,n){return e._gsap[t]=n},f6=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},p6=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},m6=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},h6=`transform`,g6=h6+`Origin`,_6=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in b3&&a){if(this.tfm=this.tfm||{},t!==`transform`)~(t=t6[t]||t).indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=lb(i,e)}):this.tfm[t]=o.x?o[t]:lb(i,t),t===g6&&(this.tfm.zOrigin=o.zOrigin);else return t6.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(h6)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(g6,n,``)),t=h6}(a||n)&&this.props.push(t,n,a[t])},v6=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},y6=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(T3,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),(i=v3())&&i.isStart||n[h6]||(v6(n),r.zOrigin&&n[g6]&&(n[g6]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},b6=function(e,t){var n={target:e,props:[],revert:y6,save:_6};return e._gsap||d3.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},x6,S6=function(e,t){var n=p3.createElementNS?p3.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):p3.createElement(e);return n&&n.style?n:p3.createElement(e)},C6=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(T3,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,T6(n)||n,1)||``},w6=`O,Moz,ms,Ms,Webkit`.split(`,`),T6=function(e,t,n){var r=(t||g3).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(w6[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?w6[i]:``)+e},E6=function(){y3()&&window.document&&(f3=window,p3=f3.document,m3=p3.documentElement,g3=S6(`div`)||{style:{}},S6(`div`),h6=T6(h6),g6=h6+`Origin`,g3.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,x6=!!T6(`perspective`),v3=d3.core.reverting,h3=1)},eb=function(e){var t=e.ownerSVGElement,n=S6(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),m3.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),m3.removeChild(n),i},tb=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},nb=function(e){var t,n;try{t=e.getBBox()}catch{t=eb(e),n=1}return t&&(t.width||t.height)||n||(t=eb(e)),t&&!t.width&&!t.x&&!t.y?{x:+tb(e,[`x`,`cx`,`x1`])||0,y:+tb(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},rb=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!nb(e))},ib=function(e,t){if(t){var n=e.style,r;t in b3&&t!==g6&&(t=h6),n.removeProperty?(((r=t.substr(0,2))===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(T3,`-$1`).toLowerCase())):n.removeAttribute(t)}},ab=function(e,t,n,r,i,a){var o=new w4(e._pt,t,n,0,1,a?c6:s6);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},ob={deg:1,rad:1,turn:1},sb={grid:1,flex:1},cb=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=g3.style,c=E3.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=i===`px`,f=i===`%`,p,m,h,g;if(i===o||!a||ob[i]||ob[o])return a;if(o!==`px`&&!d&&(a=e(t,n,r,`px`)),g=t.getCTM&&rb(t),(f||o===`%`)&&(b3[n]||~n.indexOf(`adius`)))return p=g?t.getBBox()[c?`width`:`height`]:t[u],c0(f?a/p*100:a/100*p);if(s[c?`width`:`height`]=100+(d?o:i),m=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,g&&(m=(t.ownerSVGElement||{}).parentNode),m&&m!==p3&&m.appendChild||(m=p3.body),(h=m._gsap)&&f&&h.width&&c&&h.time===s2.time&&!h.uncache)return c0(a/h.width*100);if(f&&(n===`height`||n===`width`)){var _=t.style[n];t.style[n]=100+i,p=t[u],_?t.style[n]=_:ib(t,n)}else(f||o===`%`)&&!sb[C6(m,`display`)]&&(s.position=C6(t,`position`)),m===t&&(s.position=`static`),m.appendChild(g3),p=g3[u],m.removeChild(g3),s.position=`absolute`;return c&&f&&(h=a0(m),h.time=s2.time,h.width=m[u]),c0(d?p*a/100:p&&a?100/p*a:0)},lb=function(e,t,n,r){var i;return h3||E6(),t in t6&&t!==`transform`&&~(t=t6[t]).indexOf(`,`)&&(t=t.split(`,`)[0]),b3[t]&&t!==`transform`?(i=xb(e,r),i=t===`transformOrigin`?i.svg?i.origin:Sb(C6(e,g6))+` `+i.zOrigin+`px`:i[t]):(!(i=e.style[t])||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=mb[t]&&mb[t](e,t,n)||C6(e,t)||o0(e,t)||+(t===`opacity`)),n&&!~(i+``).trim().indexOf(` `)?cb(e,t,i,n)+n:i},ub=function(e,t,n,r){if(!n||n===`none`){var i=T6(t,e,1),a=i&&C6(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=C6(e,`borderTopColor`))}var o=new w4(this._pt,e.style,t,0,1,v4),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y;if(o.b=n,o.e=r,n+=``,(r+=``).substring(0,6)===`var(--`&&(r=C6(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=C6(e,t)||r,m?e.style[t]=m:ib(e,t)),l=[n,r],a2(l),n=l[0],r=l[1],d=n.match(n1)||[],(r.match(n1)||[]).length){for(;u=n1.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=u0(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=n1.lastIndex-v.length,v||(v=v||n_.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=cb(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?c6:s6;return i1.test(r)&&(o.e=0),this._pt=o,o},db={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},fb=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=db[n]||n,t[1]=db[r]||r,t.join(` `)},pb=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],b3[o]&&(s=1,o=o===`transformOrigin`?g6:h6),ib(n,o);s&&(ib(n,h6),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,xb(n,1),a.uncache=1,v6(r)))}},mb={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new w4(e._pt,t,n,0,0,pb);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},hb=[1,0,0,1,0,0],gb={},_b=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},vb=function(e){var t=C6(e,h6);return _b(t)?hb:t.substr(7).match(t1).map(c0)},yb=function(e,t){var n=e._gsap||a0(e),r=e.style,i=vb(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,(i=[s.a,s.b,s.c,s.d,s.e,s.f]).join(`,`)===`1,0,0,1,0,0`?hb:i):(i===hb&&!e.offsetParent&&e!==m3&&!n.svg&&(s=r.display,r.display=`block`,(a=e.parentNode)&&(e.offsetParent||e.getBoundingClientRect().width)||(c=1,o=e.nextElementSibling,m3.appendChild(e)),i=vb(e),s?r.display=s:ib(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):m3.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},bb=function(e,t,n,r,i,a){var o=e._gsap,s=i||yb(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==hb&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=nb(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[g6]=`0px 0px`,a&&(ab(a,o,`xOrigin`,c,y),ab(a,o,`yOrigin`,l,b),ab(a,o,`xOffset`,u,o.xOffset),ab(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},xb=function(e,t){var n=e._gsap||new x2(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=getComputedStyle(e),o=C6(e,g6)||`0`,s=c=l=f=p=m=h=g=_=0,c,l,u=d=1,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,ee,te,ne;return n.svg=!!(e.getCTM&&rb(e)),a.translate&&((a.translate!==`none`||a.scale!==`none`||a.rotate!==`none`)&&(r[h6]=(a.translate===`none`?``:`translate3d(`+(a.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(a.rotate===`none`?``:`rotate(`+a.rotate+`) `)+(a.scale===`none`?``:`scale(`+a.scale.split(` `).join(`,`)+`) `)+(a[h6]===`none`?``:a[h6])),r.scale=r.rotate=r.translate=`none`),b=yb(e,n.svg),n.svg&&(n.uncache?(j=e.getBBox(),o=n.xOrigin-j.x+`px `+(n.yOrigin-j.y)+`px`,A=``):A=!t&&e.getAttribute(`data-svg-origin`),bb(e,A||o,!!A||n.originIsAbsolute,n.smooth!==!1,b)),v=n.xOrigin||0,y=n.yOrigin||0,b!==hb&&(w=b[0],T=b[1],E=b[2],D=b[3],s=O=b[4],c=k=b[5],b.length===6?(u=Math.sqrt(w*w+T*T),d=Math.sqrt(D*D+E*E),f=w||T?C3(T,w)*x3:0,(h=E||D?C3(E,D)*x3+f:0)&&(d*=Math.abs(Math.cos(h*S3))),n.svg&&(s-=v-(v*w+y*E),c-=y-(v*T+y*D))):(ne=b[6],ee=b[7],N=b[8],P=b[9],F=b[10],te=b[11],s=b[12],c=b[13],l=b[14],x=C3(ne,F),p=x*x3,x&&(S=Math.cos(-x),C=Math.sin(-x),A=O*S+N*C,j=k*S+P*C,M=ne*S+F*C,N=O*-C+N*S,P=k*-C+P*S,F=ne*-C+F*S,te=ee*-C+te*S,O=A,k=j,ne=M),x=C3(-E,F),m=x*x3,x&&(S=Math.cos(-x),C=Math.sin(-x),A=w*S-N*C,j=T*S-P*C,M=E*S-F*C,te=D*C+te*S,w=A,T=j,E=M),x=C3(T,w),f=x*x3,x&&(S=Math.cos(x),C=Math.sin(x),A=w*S+T*C,j=O*S+k*C,T=T*S-w*C,k=k*S-O*C,w=A,O=j),p&&Math.abs(p)+Math.abs(f)>359.9&&(p=f=0,m=180-m),u=c0(Math.sqrt(w*w+T*T+E*E)),d=c0(Math.sqrt(k*k+ne*ne)),x=C3(O,k),h=Math.abs(x)>2e-4?x*x3:0,_=te?1/(te<0?-te:te):0),n.svg&&(A=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!_b(C6(e,h6)),A&&e.setAttribute(`transform`,A))),Math.abs(h)>90&&Math.abs(h)<270&&(i?(u*=-1,h+=f<=0?180:-180,f+=f<=0?180:-180):(d*=-1,h+=h<=0?180:-180)),t=t||n.uncache,n.x=s-((n.xPercent=s&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-s)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+`px`,n.y=c-((n.yPercent=c&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-c)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+`px`,n.z=l+`px`,n.scaleX=c0(u),n.scaleY=c0(d),n.rotation=c0(f)+`deg`,n.rotationX=c0(p)+`deg`,n.rotationY=c0(m)+`deg`,n.skewX=h+`deg`,n.skewY=g+`deg`,n.transformPerspective=_+`px`,(n.zOrigin=parseFloat(o.split(` `)[2])||!t&&n.zOrigin||0)&&(r[g6]=Sb(o)),n.xOffset=n.yOffset=0,n.force3D=n_.force3D,n.renderTransform=n.svg?n8:x6?t8:wb,n.uncache=0,n},Sb=function(e){return(e=e.split(` `))[0]+` `+e[1]},Cb=function(e,t,n){var r=wv(t);return c0(parseFloat(t)+parseFloat(cb(e,`x`,n+`px`,r)))+r},wb=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,t8(e,t)},Tb=`0deg`,Eb=`0px`,e8=`) `,t8=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==Tb||l!==Tb)){var x=parseFloat(l)*S3,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*S3,w=Math.cos(x),a=Cb(_,a,S*w*-v),o=Cb(_,o,-Math.sin(x)*-v),s=Cb(_,s,C*w*-v+v)}h!==Eb&&(y+=`perspective(`+h+e8),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==Eb||o!==Eb||s!==Eb)&&(y+=s!==Eb||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+e8),c!==Tb&&(y+=`rotate(`+c+e8),l!==Tb&&(y+=`rotateY(`+l+e8),u!==Tb&&(y+=`rotateX(`+u+e8),(d!==Tb||f!==Tb)&&(y+=`skew(`+d+`, `+f+e8),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+e8),_.style[h6]=y||`translate(0, 0)`},n8=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),(l=parseFloat(l))&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=S3,c*=S3,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=S3,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=c0(b),x=c0(x),S=c0(S),C=c0(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=cb(f,`x`,a,`px`),y=cb(f,`y`,o,`px`)),(p||m||h||g)&&(v=c0(v+p-(p*b+m*S)+h),y=c0(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=c0(v+r/100*w.width),y=c0(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[h6]=w)},r8=function(e,t,n,r,i){var a=h_(i),o=parseFloat(i)*(a&&~i.indexOf(`rad`)?x3:1)-r,s=r+o+`deg`,c,l;return a&&((c=i.split(`_`)[1])===`short`&&(o%=360)!=o%180&&(o+=o<0?360:-360),c===`cw`&&o<0?o=(o+360*w3)%360-~~(o/360)*360:c===`ccw`&&o>0&&(o=(o-360*w3)%360-~~(o/360)*360)),e._pt=l=new w4(e._pt,t,n,r,o,r6),l.e=s,l.u=`deg`,e._props.push(n),l},i8=function(e,t){for(var n in t)e[n]=t[n];return e},a8=function(e,t,n){var r=i8({},n._gsap),i=n.style,a,o,s,c,l,u,d,f;for(o in r.svg?(s=n.getAttribute(`transform`),n.setAttribute(`transform`,``),i[h6]=t,a=xb(n,1),ib(n,h6),n.setAttribute(`transform`,s)):(s=getComputedStyle(n)[h6],i[h6]=t,a=xb(n,1),i[h6]=s),b3)s=r[o],c=a[o],s!==c&&`perspective,force3D,transformOrigin,svgOrigin`.indexOf(o)<0&&(d=wv(s),f=wv(c),l=d===f?parseFloat(s):cb(n,o,s,f),u=parseFloat(c),e._pt=new w4(e._pt,a,o,l,u-l,n6),e._pt.u=f||0,e._props.push(o));i8(a,r)};s0(`padding,margin,Width,Radius`,function(e,t){var n=`Right`,r=`Bottom`,i=`Left`,a=(t<3?[`Top`,n,r,i]:[`Top`+i,`Top`+n,r+n,r+i]).map(function(n){return t<2?e+n:`border`+n+e});mb[t>1?`border`+e:e]=function(e,t,n,r,i){var o,s;if(arguments.length<4)return o=a.map(function(t){return lb(e,t,n)}),(s=o.join(` `)).split(o[0]).length===5?o[0]:s;o=(r+``).split(` `),s={},a.forEach(function(e,t){return s[e]=o[t]=o[t]||o[(t-1)/2|0]}),e.init(t,s,i)}});var o8={name:`css`,register:E6,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;for(m in h3||E6(),this.styles=this.styles||b6(e),C=this.styles.props,this.tween=n,t)if(m!==`autoRound`&&(l=t[m],!(E1[m]&&e4(m,t,n,r,e,i)))){if(f=typeof l,p=mb[m],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=hy(l)),p)p(this,e,m,l,n)&&(S=1);else if(m.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(m)+``).trim(),l+=``,r2.lastIndex=0,r2.test(c)||(h=wv(c),(g=wv(l))?h!==g&&(c=cb(e,m,c,g)+g):h&&(l+=h)),this.add(o,`setProperty`,c,l,r,i,0,0,m),a.push(m),C.push(m,0,o[m]);else if(f!==`undefined`){if(s&&m in s?(c=typeof s[m]==`function`?s[m].call(n,r,e,i):s[m],h_(c)&&~c.indexOf(`random(`)&&(c=hy(c)),wv(c+``)||c===`auto`||(c+=n_.units[m]||wv(lb(e,m))||``),(c+``).charAt(1)===`=`&&(c=lb(e,m))):c=lb(e,m),d=parseFloat(c),(_=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2))&&(l=l.substr(2)),u=parseFloat(l),m in t6&&(m===`autoAlpha`&&(d===1&&lb(e,`visibility`)===`hidden`&&u&&(d=0),C.push(`visibility`,0,o.visibility),ab(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),m!==`scale`&&m!==`transform`&&~(m=t6[m]).indexOf(`,`)&&(m=m.split(`,`)[0])),v=m in b3){if(this.styles.save(m),w=l,f===`string`&&l.substring(0,6)===`var(--`){if((l=C6(e,l.substring(4,l.indexOf(`)`)))).substring(0,5)===`calc(`){var T=e.style.perspective;e.style.perspective=l,l=C6(e,`perspective`),T?e.style.perspective=T:ib(e,`perspective`)}u=parseFloat(l)}if(y||((b=e._gsap).renderTransform&&!t.parseTransform||xb(e,t.parseTransform),x=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new w4(this._pt,o,h6,0,1,b.renderTransform,b,0,-1),y.dep=1),m===`scale`)this._pt=new w4(this._pt,b,`scaleY`,b.scaleY,(_?u0(b.scaleY,_+u):u)-b.scaleY||0,n6),this._pt.u=0,a.push(`scaleY`,m),m+=`X`;else if(m===`transformOrigin`){C.push(g6,0,o[g6]),l=fb(l),b.svg?bb(e,l,0,x,0,this):((g=parseFloat(l.split(` `)[2])||0)!==b.zOrigin&&ab(this,b,`zOrigin`,b.zOrigin,g),ab(this,o,m,Sb(c),Sb(l)));continue}else if(m===`svgOrigin`){bb(e,l,1,x,0,this);continue}else if(m in gb){r8(this,b,m,d,_?u0(d,_+l):l);continue}else if(m===`smoothOrigin`){ab(this,b,`smooth`,b.smooth,l);continue}else if(m===`force3D`){b[m]=l;continue}else if(m===`transform`){a8(this,l,e);continue}}else m in o||(m=T6(m)||m);if(v||(u||u===0)&&(d||d===0)&&!e6.test(l)&&m in o)h=(c+``).substr((d+``).length),u||(u=0),g=wv(l)||(m in n_.units?n_.units[m]:h),h!==g&&(d=cb(e,m,c,g)),this._pt=new w4(this._pt,v?b:o,m,d,(_?u0(d,_+u):u)-d,!v&&(g===`px`||m===`zIndex`)&&t.autoRound!==!1?o6:n6),this._pt.u=g||0,v&&w!==l?(this._pt.b=c,this._pt.e=w,this._pt.r=a6):h!==g&&g!==`%`&&(this._pt.b=c,this._pt.r=i6);else if(m in o)ub.call(this,e,m,c,_?_+l:l);else if(m in e)this.add(e,m,c||e[m],_?_+l:l,r,i);else if(m!==`parseTransform`){h1(m,l);continue}v||(m in o?C.push(m,0,o[m]):typeof e[m]==`function`?C.push(m,2,e[m]()):C.push(m,1,c||e[m])),a.push(m)}}S&&C4(this)},render:function(e,t){if(t.tween._time||!v3())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:lb,aliases:t6,getSetter:function(e,t,n){var r=t6[t];return r&&r.indexOf(`,`)<0&&(t=r),t in b3&&t!==g6&&(e._gsap.x||lb(e,`x`))?n&&_3===n?t===`scale`?f6:d6:(_3=n||{})&&(t===`scale`?p6:m6):e.style&&!v_(e.style[t])?l6:~t.indexOf(`-`)?u6:h4(e,t)},core:{_removeProperty:ib,_getMatrix:yb}};d3.utils.checkPrefix=T6,d3.core.getStyleSaver=b6,(function(e,t,n,r){var i=s0(e+`,`+t+`,`+n,function(e){b3[e]=1});s0(t,function(e){n_.units[e]=`deg`,gb[e]=1}),t6[i[13]]=e+`,`+t,s0(r,function(e){var t=e.split(`:`);t6[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),s0(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){n_.units[e]=`px`}),d3.registerPlugin(o8);var s8=d3.registerPlugin(o8)||d3;s8.core.Tween;var c8={uTime:{value:0},uFlood:{value:0},uPx:{value:1},uPaper:{value:function(){let e=new Uint8Array(262144),t=new Float32Array(65536),n=7,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<t.length;e++)t[e]=r();let i=(e,n)=>t[(n+256)%256*256+(e+256)%256];for(let t=0;t<256;t++)for(let n=0;n<256;n++){let r=(i(n,t)+i(n+1,t)+i(n+2,t)+i(n-1,t))/4,a=(i(n,t)+i(n,t+1)+i(n+1,t+1))/3,o=Math.round(255*Math.min(1,Math.max(0,.5+(r-.5)*.9+(a-.5)*.7))),s=(t*256+n)*4;e[s]=o,e[s+1]=Math.round(i(n,t)*255),e[s+2]=o,e[s+3]=255}let a=new ic(e,256,256);return a.wrapS=a.wrapT=d,a.magFilter=a.minFilter=_,a.needsUpdate=!0,a}()},uRes:{value:new bn(1,1)},uTexel:{value:.001}},l8=`
precision highp float;
uniform float uTime,uFlood,uPx; uniform sampler2D uPaper; uniform vec2 uRes;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*noise(p);p=p*2.03+17.1;a*=.5;}return s;}
`,u8=`
vec3 finish(vec3 c){                                   // paper tooth, soft vignette, light flooding in
  float g=texture2D(uPaper,gl_FragCoord.xy/(256.*uPx)).r;
  c*=.957+.086*g;
  vec2 q=gl_FragCoord.xy/uRes-.5; c*=1.-.22*smoothstep(.32,.78,length(q*vec2(.8,1.)));
  vec3 lit=1.-(1.-c)*(1.-vec3(1.,.86,.66)*uFlood*.9);
  return mix(c,mix(lit,vec3(1.,.94,.83),uFlood*uFlood*.75),step(.0001,uFlood));
}`,d8=e=>new sl({transparent:!0,depthWrite:!1,depthTest:!1,...e,uniforms:{...c8,...e.uniforms},vertexShader:l8+e.vertexShader,fragmentShader:l8+u8+e.fragmentShader}),f8=`varying vec2 vUv;varying vec3 vP;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;function p8(e,t,n,r,i,a,o){let s=new nc(new Ec(1,1),a);return s.scale.set(n,r,1),s.position.set(e+n/2,t-r/2,i),s.renderOrder=o,s.frustumCulled=!1,s}var m8=class{constructor(){this.cam=new du,this.cam.matrixAutoUpdate=!1,this.x=0,this.y=0,this.z=6.3,this.zoom=1,this.rise=.3,this.px=0,this.py=0}resize(e,t){this.w=e,this.h=t;let n=e/t;this.H=Math.max(3.3+.32*Math.min(1,Math.max(0,n-.6)/.2),2/n),this.W=this.H*n}update(){let e=this.W/2*this.zoom,t=this.H*this.zoom,n=this.x+this.px,r=this.y+this.py;this.ex=n,this.ey=r,this.l=-e-n,this.r=e-n,this.b=-1.36+this.rise-r,this.t=this.b+t,this.cam.projectionMatrix.makePerspective(this.l*.01,this.r*.01,this.t*.01,this.b*.01,.05,60),this.cam.projectionMatrixInverse.copy(this.cam.projectionMatrix).invert(),this.cam.position.set(n,r,this.z),this.cam.updateMatrix(),this.cam.updateMatrixWorld(!0)}toScreen(e,t,n){let r=5/(this.z-n),i=(e-this.ex)*r,a=(t-this.ey)*r;return[(i-this.l)/(this.r-this.l)*this.w,(this.t-a)/(this.t-this.b)*this.h,r*this.w/(this.r-this.l)]}toWorld(e,t,n){let r=(this.z-n)/5;return[this.ex+(this.l+e/this.w*(this.r-this.l))*r,this.ey+(this.t-t/this.h*(this.t-this.b))*r]}};function h8(e){let t=new pc(e);return t.wrapS=t.wrapT=d,t.colorSpace=``,t.anisotropy=4,t}var g8=e=>`${e}px "Ms Madi","Tiro Devanagari Marathi",cursive`;function _8(e,t,n=.36){let r=1024,i=document.createElement(`canvas`),a=i.getContext(`2d`,{willReadFrequently:!0}),o=(e,t)=>{a.font=g8(t);let n=a.measureText(e);return{l:n.actualBoundingBoxLeft,w:n.actualBoundingBoxLeft+n.actualBoundingBoxRight,a:n.actualBoundingBoxAscent,d:n.actualBoundingBoxDescent}},s=e.includes(`
`)?e.split(`
`):function(e,t){let n=e.split(` `);if(n.length<2||t(e)<4.3)return[e];let r=n.slice(1).map((e,r)=>{let i=[n.slice(0,r+1).join(` `),n.slice(r+1).join(` `)];return{l:i,m:Math.max(t(i[0]),t(i[1])),and:/^(&|and|aani|आणि|व|और)$/i.test(n[r+1])}}),i=Math.min(...r.map(e=>e.m));return(r.find(e=>e.and&&e.m<i*1.4)||r.find(e=>e.m===i)).l}(e,e=>o(e,100).w/100),c=Math.min(300,279600/Math.max(...s.map(e=>o(e,300).w))),l=s.map(e=>o(e,c)),u=l[1]?l[0].d*.7+l[1].a+c*.04:0,d=l[l.length-1];i.width=r,i.height=Math.ceil(l[0].a+u+d.d+92);let f=i.height,p=r*f,m=[46+l[0].a,46+l[0].a+u],h=s.map((e,t)=>{a.fillStyle=`#000`,a.fillRect(0,0,r,f),a.font=g8(c),a.fillStyle=a.strokeStyle=`#fff`,a.lineWidth=Math.max(5,c*.026),a.lineJoin=a.lineCap=`round`;let n=(r-l[t].w)/2+l[t].l;a.strokeText(e,n,m[t]),a.fillText(e,n,m[t]);let i=a.getImageData(0,0,r,f).data,o=new Float32Array(p);for(let e=0;e<p;e++)o[e]=i[e*4]/255;return o}),g=new Float32Array(p),v=new Float32Array(p);for(let e=0;e<p;e++)g[e]=Math.max(h[0][e],h[1]?.[e]||0),v[e]=g[e]>.5?1e4:0;let b=1.414;for(let e=1;e<f-1;e++)for(let t=e*r+1,n=e*r+r-1;t<n;t++)v[t]&&(v[t]=Math.min(v[t],v[t-1]+1,v[t-r]+1,v[t-r-1]+b,v[t-r+1]+b));for(let e=f-2;e>0;e--)for(let t=e*r+r-2,n=e*r;t>n;t--)v[t]&&(v[t]=Math.min(v[t],v[t+1]+1,v[t+r]+1,v[t+r+1]+b,v[t+r-1]+b));let x=0;for(let e=0;e<p;e++)v[e]>x&&(x=v[e]);let S=new Float32Array(p),C=Float32Array.from(g);for(let e=0;e<2;e++){for(let e=0;e<f;e++){let t=0;for(let n=0;n<7;n++)t+=C[e*r+n];for(let n=0;n<r;n++)S[e*r+n]=t/15,t+=(n+7+1<r?C[e*r+n+7+1]:0)-(n-7>=0?C[e*r+n-7]:0)}for(let e=0;e<r;e++){let t=0;for(let n=0;n<7;n++)t+=S[n*r+e];for(let n=0;n<f;n++)C[n*r+e]=t/15,t+=(n+7+1<f?S[(n+7+1)*r+e]:0)-(n-7>=0?S[(n-7)*r+e]:0)}}let w=h.map(e=>{let t=new Float32Array(r).fill(-1),n=new Float32Array(r),i=r,a=0;for(let n=0;n<r;n++){let o=0,s=0;for(let t=0;t<f;t++){let i=e[t*r+n];o+=i,s+=i*t}o>2&&(t[n]=s/o,i=Math.min(i,n),a=Math.max(a,n))}let o=t[i];for(let e=0;e<r;e++)t[e]<0?t[e]=o:o=t[e];for(let e=0;e<r;e++){let r=0;for(let n=-9;n<=9;n++)r+=t[Math.min(1023,Math.max(0,e+n))];n[e]=r/19}return{u0:i/r,u1:a/r,line:n}}),T=new Uint8Array(p*4),E=l[1]?m[1]-l[1].a*.62:f+1;for(let e=0;e<f;e++)for(let t=0;t<r;t++){let n=e*r+t,i=((f-1-e)*r+t)*4,a=h[0][n],o=h[1]?.[n]||0;T[i]=g[n]*255,T[i+1]=Math.min(1,v[n]/Math.min(x,13))*255,T[i+2]=C[n]*255,T[i+3]=(a>.02||o>.02?o>a:e>E)?255:0}let D=new ic(T,r,f);D.magFilter=_,D.minFilter=y,D.generateMipmaps=!0,D.anisotropy=4,D.needsUpdate=!0;let O=Math.max(...w.map(e=>e.u1-e.u0))*r,k=Math.min(t/O,n/(c*.62)),A=r*k,j=f*k,M=w[0],N=w[1],P=N?(N.u1-N.u0)/(N.u1-N.u0+M.u1-M.u0):0,F=(e,t)=>{let n=e.u1+(e.u0-e.u1)*Math.min(1,Math.max(0,t));return[(n-.5)*A,(.5-e.line[Math.round(n*1023)]/f)*j]},ee=e=>(e-P)/(1-P),te=e=>e/P;return{tex:D,W:A,H:j,scale:k,cuts(e){let t=(e,t)=>e.u1+.01+(e.u0-e.u1-.02)*Math.min(1,Math.max(0,t));return[t(M,ee(e)),N?t(N,te(e)):0]},leave(e){if(!N)return F(M,e);let t=Math.min(1,Math.max(0,(e-P+.03)/.06)),n=t*t*(3-2*t),r=F(M,ee(e)),i=F(N,te(e));return[i[0]+(r[0]-i[0])*n,i[1]+(r[1]-i[1])*n]}}}var v8=`
attribute vec3 prev,next; attribute float side,s,w; uniform float uWidth,uBreeze,uTexel; uniform vec3 uOffset;
varying float vV,vS,vW;
vec3 sway(vec3 p){ return p+uBreeze*vec3(sin(uTime*.9+p.y*3.+p.x*2.),cos(uTime*.7+p.x*3.4),0.)*.006; }
void main(){
  mat4 M=modelMatrix; vec3 p=sway((M*vec4(position,1.)).xyz),a=sway((M*vec4(prev,1.)).xyz),b=sway((M*vec4(next,1.)).xyz); vec3 t=b-a; float L=length(t); t=L>1e-6?t/L:vec3(1,0,0);
  vec3 v=normalize(cameraPosition-p); vec3 n=cross(t,v); float nl=length(n); n=nl>1e-4?n/nl:vec3(0,1,0);
  float hw=max(w*uWidth*.5,1e-6), pad=uTexel*length(cameraPosition-p)*.75;       // one spare pixel for a clean edge
  vV=side*(hw+pad)/hw; vS=s; vW=w*uWidth;
  gl_Position=projectionMatrix*viewMatrix*vec4(p+n*side*(hw+pad)+uOffset,1.);
}`,y8=`
uniform float uHead,uTail,uTwist,uAlpha; uniform vec3 uDark,uMid,uHi; uniform float uMode; varying float vV,vS,vW;
void main(){
  if(vS>uHead||vS<uTail) discard;
  float e=clamp((1.-abs(vV))/fwidth(vV)+.5,0.,1.); if(e<=0.) discard; float v1=clamp(vV,-1.,1.);
  float cap=min(uHead-vS,vS-uTail)/max(vW*.5,1e-5);                         // rounded ends
  if(cap<1.&&v1*v1+(1.-cap)*(1.-cap)>1.) discard;
  if(uMode>.5){ gl_FragColor=vec4(uDark,uAlpha*(1.-abs(v1))*(1.-abs(v1))); return; }  // shadow
  float round_=sqrt(max(0.,1.-v1*v1));
  float tw=vS/uTwist+v1*.42; float f=fwidth(tw); float ply=.5+.5*sin(tw*6.2832);
  ply=mix(ply,.55,smoothstep(.25,.7,f));
  float l=round_*.75+.25*dot(normalize(vec2(v1,round_)),vec2(-.55,.83));
  vec3 c=mix(uDark,uMid,smoothstep(.15,.85,l)*(.55+.45*ply));
  c=mix(c,uHi,pow(max(0.,l),5.)*ply*.55);
  gl_FragColor=vec4(finish(c),e*uAlpha);
}`,b8={dark:new V(.4,.02,.13),mid:new V(.8,.07,.27),hi:new V(1,.55,.6)},x8=class{constructor(e,{width:t=.012,order:n=50,colors:r=b8,twist:i=.016,shadow:a=null,breeze:o=0}={}){this.n=e;let s=this.geo=new Eo,c=t=>new Float32Array(e*2*t);this.pos=c(3),this.prev=c(3),this.next=c(3),this.s=c(1),this.wd=c(1).fill(1);let l=c(1);for(let t=0;t<e;t++)l[t*2]=-1,l[t*2+1]=1;let u=(e,t,n)=>{let r=new co(t,n);r.setUsage(tn),s.setAttribute(e,r)};u(`position`,this.pos,3),u(`prev`,this.prev,3),u(`next`,this.next,3),u(`s`,this.s,1),u(`w`,this.wd,1),u(`side`,l,1);let d=[];for(let t=0;t<e-1;t++){let e=t*2;d.push(e,e+1,e+2,e+1,e+3,e+2)}if(s.setIndex(d),this.u={uWidth:{value:t},uTwist:{value:i},uHead:{value:1e9},uTail:{value:-1},uAlpha:{value:1},uBreeze:{value:o},uDark:{value:r.dark},uMid:{value:r.mid},uHi:{value:r.hi},uMode:{value:0},uOffset:{value:new B},uTexel:c8.uTexel},this.group=new bi,a){let e=d8({uniforms:{...this.u,uMode:{value:1},uWidth:{value:t*a.spread},uAlpha:{value:a.alpha},uDark:{value:new V(.3,.12,.1)},uOffset:{value:new B(...a.offset)}},vertexShader:v8,fragmentShader:y8,side:2}),r=new nc(s,e);r.renderOrder=n-1,r.frustumCulled=!1,this.group.add(r),this.shadow=e}this.mesh=new nc(s,d8({uniforms:this.u,vertexShader:v8,fragmentShader:y8,side:2})),this.mesh.renderOrder=n,this.mesh.frustumCulled=!1,this.group.add(this.mesh)}set(e,t,n=0){let r=this.n,i=n;for(let n=0;n<r;n++){let a=Math.max(n-1,0)*3,o=n*3,s=Math.min(n+1,r-1)*3;n&&(i+=Math.hypot(e[o]-e[o-3],e[o+1]-e[o-2],e[o+2]-e[o-1]));for(let r=0;r<2;r++){let c=(n*2+r)*3;for(let t=0;t<3;t++)this.pos[c+t]=e[o+t],this.prev[c+t]=e[a+t],this.next[c+t]=e[s+t];this.s[n*2+r]=i,t&&(this.wd[n*2+r]=t[n])}}for(let e of[`position`,`prev`,`next`,`s`,`w`])this.geo.attributes[e].needsUpdate=!0;return this.length=i,i}},U=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),W=(e,t,n)=>e+(t-e)*n,G=(e,t,n)=>{let r=U((n-e)/(t-e));return r*r*(3-2*r)},K=(e,t,n)=>[W(e[0],t[0],n),W(e[1],t[1],n),W(e[2],t[2],n)],S8=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],C8=(e,t)=>{if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<=e[n][0])return K(e[n-1][1],e[n][1],(t-e[n-1][0])/(e[n][0]-e[n-1][0]));return e[e.length-1][1]},q=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},w8=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return W(W(q(n,r),q(n+1,r),o),W(q(n,r+1),q(n+1,r+1),o),s)},T8=(e,t)=>w8(e,t)*.5+w8(e*2.03+17,t*2.03+5)*.25+w8(e*4.1+3,t*4.1+29)*.125+.0625,E8=e=>()=>(e=e*16807%0x7fffffff)/0x7fffffff;function J(e,t=12,n=!1){let r=e.length,i=[],a=t=>n?e[(t+r)%r]:e[U(t,0,r-1)];for(let e=0;e<(n?r:r-1);e++){let n=a(e-1),r=a(e),o=a(e+1),s=a(e+2);for(let e=0;e<t;e++){let a=e/t,c=a*a,l=c*a;i.push([0,1].map(e=>.5*(2*r[e]+(o[e]-n[e])*a+(2*n[e]-5*r[e]+4*o[e]-s[e])*c+(3*r[e]-n[e]-3*o[e]+s[e])*l)))}}return n||i.push(e[r-1].slice(0,2)),i}var ex=(e,t,n,r,i=0,a=40)=>Array.from({length:a},(o,s)=>{let c=s/a*Math.PI*2,l=Math.cos(c)*n,u=Math.sin(c)*r;return[e+l*Math.cos(i)-u*Math.sin(i),t+l*Math.sin(i)+u*Math.cos(i)]});function tx(e,t){let n=[],r=[0];for(let t=1;t<e.length;t++)r.push(r[t-1]+Math.hypot(e[t][0]-e[t-1][0],e[t][1]-e[t-1][1]));let i=r[r.length-1],a=Math.max(1,Math.round(i/t)),o=0;for(let t=0;t<=a;t++){let s=i*t/a;for(;o<e.length-2&&r[o+1]<s;)o++;let c=(s-r[o])/(r[o+1]-r[o]||1),l=Math.atan2(e[o+1][1]-e[o][1],e[o+1][0]-e[o][0]);n.push([W(e[o][0],e[o+1][0],c),W(e[o][1],e[o+1][1],c),l,s/i])}return n}function nx(e,t=[]){let n=1e9,r=-1e9,i=1e9,a=-1e9;for(let[t,o]of e)n=Math.min(n,t),r=Math.max(r,t),i=Math.min(i,o),a=Math.max(a,o);let o=Math.ceil((r-n)*260)+4,s=Math.ceil((a-i)*260)+4,c=new Uint8Array(o*s),l=[e,...t];for(let e=0;e<s;e++){let t=a-(e-2)/260,r=[];for(let e of l)for(let i=0,a=e.length-1;i<e.length;a=i++){let o=e[i],s=e[a];o[1]>t!=s[1]>t&&r.push((o[0]+(t-o[1])/(s[1]-o[1])*(s[0]-o[0])-n)*260+2)}r.sort((e,t)=>e-t);for(let t=0;t+1<r.length;t+=2)c.fill(1,e*o+Math.max(0,Math.ceil(r[t])),e*o+Math.min(o,Math.floor(r[t+1])+1))}return Object.assign((e,t)=>{let r=Math.round((e-n)*260+2),i=Math.round((a-t)*260+2);return r>=0&&i>=0&&r<o&&i<s&&c[i*o+r]===1},{box:[n,i,r,a],pts:e})}var rx=(e,t)=>Object.assign((n,r)=>n>=e[0]&&n<=e[2]&&r>=e[1]&&r<=e[3]&&t(n,r),{box:e}),ix=e=>typeof e==`function`?e:()=>e,ax=class{constructor(e,t,n,r,i=11){this.box=[e,t,n,r],this.n=0,this.cap=4096,this.a=new Float32Array(this.cap*4),this.b=new Float32Array(this.cap*4),this.c=new Float32Array(this.cap*3),this.flames=[],this.r=E8(i*7919+13),this.when=()=>.5}add(e,t,n,r,i,a,o=0,s=0,c){if(this.n===this.cap){this.cap*=2;for(let e of[`a`,`b`,`c`]){let t=this[e];this[e]=new Float32Array(this.cap*(e===`c`?3:4)),this[e].set(t)}}let l=this.n++;this.a.set([e,t,n,r],l*4),this.b.set([i,c??U(this.when(e,t)+(this.r()-.5)*.05,.01,.97),o,s],l*4),this.c.set(a,l*3)}fill(e,{dir:t=0,w:n=.014,len:r=.07,color:i,gloss:a=0,vary:o=.07,frame:s,under:c=1,tight:l=.78,wob:u=.05,deep:d=.82}){let[f,p,m,h]=e.box,g=ix(t),_=ix(i),v=this.r,y=(f+m)/2,b=(p+h)/2,x=s??g(y,b),S=Math.cos(x),C=Math.sin(x),w=Math.hypot(m-f,h-p)/2+r,T=(t,n,r,i)=>{let s=t*i,c=n*.62;for(let i=-w;i<w;i+=s){let l=v()*c;for(let d=-w+l;d<w;d+=c){let l=d+(v()-.5)*c*.5,f=i+(v()-.5)*s*.3,p=y+l*S-f*C,m=b+l*C+f*S;if(!e(p,m))continue;let h=g(p,m)+(v()-.5)*u*2,x=Math.cos(h),w=Math.sin(h),T=n*(.72+v()*.5),E=T/8,D=0,O=0;for(;D<T/2&&e(p+x*(D+E),m+w*(D+E));)D+=E;for(;O<T/2&&e(p-x*(O+E),m-w*(O+E));)O+=E;let k=Math.max(D+O,t*1.3),A=(D-O)/2,j=r*(1+(v()-.5)*2*o);this.add(p+x*A,m+w*A,h,k,t*(.9+v()*.25),S8(_(p,m),j),a)}}};return c&&T(n*2.1,r*1.1,d,.8),T(n,r,1,l),this}satin(e,t,{w:n=.012,color:r,gloss:i=0,lean:a=.25,vary:o=.06,step:s=.74}){let c=ix(t),l=ix(r),u=tx(e,n*s);for(let[e,t,r,s]of u){let u=c(s);u<.001||this.add(e,t,r+Math.PI/2-a,u*2,n*(.95+this.r()*.15),S8(l(s,e,t),1+(this.r()-.5)*2*o),i)}return this}line(e,{w:t=.01,len:n=.036,color:r,gloss:i=0,lean:a=.16,gap:o=.55,vary:s=.05}){let c=ix(r),l=ix(t);for(let[t,r,u,d]of tx(e,n*o))this.add(t,r,u+a,n,l(d),S8(c(d,t,r),1+(this.r()-.5)*2*s),i);return this}run(e,{w:t=.009,len:n=.03,color:r,gloss:i=0,gap:a=1.7}){let o=ix(r);for(let[r,s,c,l]of tx(e,n*a))this.add(r,s,c,n,t,o(l,r,s),i);return this}knot(e,t,n,r,i=0){this.add(e,t,this.r()*6.28,n*2,n*2,r,i,1)}sequin(e,t,n,r){this.add(e,t,this.r()*6.28,n*2,n*2,r,1,2)}leaf(e,t,n,r,i,a,o=.05){let s=Math.max(3,Math.round(r/.011));for(let c=0;c<s;c++){let l=(c+.5)/s,u=i*Math.sin(Math.PI*l**.8)+.004,d=e+Math.cos(n)*r*l,f=t+Math.sin(n)*r*l;for(let e of[-1,1]){let t=n+e*.75;this.add(d+Math.cos(t)*u*.55,f+Math.sin(t)*u*.55,t,u*1.35,.0125,S8(a,(e>0?1.12:.84)*(.94+this.r()*.12)),o)}}}marigold(e,t,n,r=0){let i=K([.9,.33,.05],[.96,.62,.06],r),a=K([.99,.6,.12],[1,.86,.3],r),o=this.r()*6.28;this.add(e,t,0,n*2,n*2,S8(i,.42),0,1);for(let r=0;r<4;r++){let s=r/3,c=n*W(.8,.2,s),l=Math.round(W(17,6,s));for(let u=0;u<l;u++){let d=o+r*.4+(u+(this.r()-.5)*.4)/l*Math.PI*2,f=.86+.2*Math.sin(d+.6);this.add(e+Math.cos(d)*c,t+Math.sin(d)*c,d+(this.r()-.5)*.5,n*W(.52,.34,s),n*W(.3,.24,s),S8(K(i,a,s*.85+this.r()*.2),f),.04)}}}bract(e,t,n,r=0,i=0){let a=K([.82,.07,.34],[.96,.36,.52],r);for(let r=0;r<3;r++){let o=i+r*2.094;for(let i=-3;i<=3;i++){let s=o+i*.2,c=n*(1-Math.abs(i)*.085);this.add(e+Math.cos(s)*c*.55,t+Math.sin(s)*c*.55,s,+c,n*.23,S8(a,.8+.3*q(r+e*9,i+t*9)+(i===0?-.12:0)),.05)}}this.knot(e,t,n*.16,[1,.93,.66])}parcel(){let e=this.n;return{box:this.box,n:e,a:this.a.slice(0,e*4),b:this.b.slice(0,e*4),c:this.c.slice(0,e*3),flames:this.flames}}};function ox(e,t,n){let[r,i,a,o]=t.box,s=Math.min(2048,Math.round((a-r)*n)),c=Math.min(2048,Math.round((o-i)*n)),l=new pu,u=t.n;l.setAttribute(`position`,new fo([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),l.setIndex([0,1,2,0,2,3]),l.instanceCount=u,l.setAttribute(`sa`,new ac(t.a,4)),l.setAttribute(`sb`,new ac(t.b,4)),l.setAttribute(`sc`,new ac(t.c,3));let d=new sl({glslVersion:nn,depthTest:!1,depthWrite:!1,blending:0,side:2,uniforms:{uBox:{value:new fr(r,i,a,o)}},vertexShader:sx,fragmentShader:cx}),f=new mr(s,c,{count:2,samples:4,depthBuffer:!1,generateMipmaps:!0,minFilter:y,magFilter:_,colorSpace:``});f.textures.forEach(e=>{e.anisotropy=4});let p=new nc(l,d);p.frustumCulled=!1;let m=new ta;m.add(p);let h=e.getRenderTarget(),g=new V,v=e.getClearAlpha();e.getClearColor(g),e.setRenderTarget(f),e.setClearColor(0,0),e.clear(),e.render(m,new su),e.setRenderTarget(h),e.setClearColor(g,v);{let t=e.getContext(),n=e.properties.get(f);n.__webglColorRenderbuffer?.forEach?.(e=>t.deleteRenderbuffer(e)),n.__webglMultisampledFramebuffer&&t.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer=[],n.__webglMultisampledFramebuffer=null,e.resetState()}return l.dispose(),d.dispose(),f.stitches=u,f}var sx=`
in vec4 sa,sb; in vec3 sc; uniform vec4 uBox; out vec2 vq; out vec3 vc; out vec4 vb; flat out vec3 vd;
void main(){ vq=position.xy; vc=sc; vb=sb; vd=vec3(sa.z,sa.w,sb.x); float c=cos(sa.z),s=sin(sa.z); vec2 h=vec2(sa.w*.5+(sb.w<.5?sb.x*.12:0.),sb.x*.5); vec2 p=position.xy*h; p=sa.xy+vec2(p.x*c-p.y*s,p.x*s+p.y*c);
  gl_Position=vec4((p-uBox.xy)/(uBox.zw-uBox.xy)*2.-1.,0.,1.); }`,cx=`
precision highp float; in vec2 vq; in vec3 vc; in vec4 vb; flat in vec3 vd; layout(location=0) out vec4 oA; layout(location=1) out vec4 oB;
void main(){
  float ang=vd.x,len=vd.y,w=vd.z,sh; vec2 q=vq;
  if(vb.w<.5){                                            // thread: a lit cylinder that dives into the cloth at each end
    float e=(1.-abs(q.x))*len/w; if(abs(q.y)>sqrt(clamp(e*1.5+.10,0.,1.))) discard; float r=sqrt(max(0.,1.-q.y*q.y));
    float ply=.5+.5*sin((q.x*len/w*1.9+q.y*1.1)*3.1416); sh=(.66+.40*r)*(.94+.09*ply*mix(1.,1.8,vb.z))*mix(.80,1.,smoothstep(0.,1.1,e))*(1.+.07*q.y);
  } else { float r=length(q); if(r>1.) discard; float a=atan(q.y,q.x); if(vb.w<1.5){ sh=(.48+.62*sqrt(1.-r*r*.92))*(.90+.13*sin(a*2.+r*9.)); ang=a+1.57; } else { sh=(r<.24?.35:.80+.35*smoothstep(1.,.75,r)); } }
  oA=vec4(vc*sh,1.); oB=vec4(.5+.5*cos(2.*ang),.5+.5*sin(2.*ang),clamp(vb.y+q.x*.012,0.,1.),vb.w>1.5?1.:vb.z*.8);
}`,lx={uSun:{value:new bn(0,.25)},uTilt:{value:new bn(0,0)},uTrace:{value:1}};function ux(e,t,n,r,{sway:i=``,water:a=0,shadow:o=0,parent:s,k:c=(5-n)/5,sheen:l=1,tint:u=null,trace:d=1,light:f=``,lights:p={}}={}){let[m,h,g,_]=e,v=g-m,y=_-h,b={tA:{value:t.textures[0]},tB:{value:t.textures[1]},uHead:{value:0},uSheen:{value:l},uBox:{value:new fr(m,h,v,y)},uSway:{value:1},uPoke:{value:0},uTurn:{value:0},uTail:{value:-1},uGive:{value:1},uTint:{value:u||new B(1,1,1)},uTx:{value:new bn(1/t.width,1/t.height)},...lx,uTrace:{value:d},...p},x=`uniform vec4 uBox; uniform float uSway,uPoke,uTurn; varying vec2 vUv,vP; varying vec3 vW; void main(){ vUv=uv; vec2 p=uBox.xy+uv*uBox.zw; vP=p; vec3 q=vec3(p,0.); ${i} vec4 w=modelMatrix*vec4(q,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,S=i?24:1,C=new Ec(1,1,S,S),w=new bi,T=(e,t,r=0,i=0)=>{let a=new nc(C,e);return a.scale.set(c,c,1),a.position.set(r,i,n),a.renderOrder=t,a.frustumCulled=!1,w.add(a),a},E={blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205};return o&&T(d8({...E,uniforms:{...b,uSh:{value:o}},vertexShader:x,fragmentShader:`uniform sampler2D tA,tB; uniform float uHead,uSh,uGive; varying vec2 vUv,vP; varying vec3 vW;
    void main(){ float a=texture2D(tA,vUv,3.6).a; float o=texture2D(tB,vUv,3.6).b/max(a,.02); a*=1.-smoothstep(uHead-.06,uHead+.02,o); gl_FragColor=vec4(vec3(.20,.05,.10)*a*uSh*uGive,a*uSh*uGive); }`}),r-.2,.022*c,-.034*c),T(d8({...E,uniforms:b,vertexShader:x,fragmentShader:`
    uniform sampler2D tA,tB; uniform float uHead,uSheen,uTrace,uTail,uGive; ${Object.keys(p).map(e=>`uniform ${p[e].value.isVector2?`vec2`:`float`} ${e};`).join(``)} uniform vec3 uTint; uniform vec2 uSun,uTilt,uTx; varying vec2 vUv,vP; varying vec3 vW;
    float lum(vec2 uv){ vec4 q=texture2D(tA,uv,1.5); return dot(q.rgb,vec3(.4,.5,.3))+q.a*.6; }
    void main(){
      vec2 uv=vUv; float t=uTime;
      ${a?`float dp=clamp(-vP.y/.55,0.,1.); vec2 wq=vec2(vP.x*9.,1./(dp*.9+.07)); float r1=noise(vec2(wq.x*.7+t*.22,wq.y*3.+t*.6)), r2=noise(vec2(wq.x*2.1-t*.3,wq.y*6.+t)); uv+=vec2((r1-.5)*.010+(r2-.5)*.004,(r1-.5)*.006)*(.3+dp);`:``}
      vec4 a=texture2D(tA,uv), b=texture2D(tB,uv); if(a.a<.004) discard; b/=a.a; vec3 c=a.rgb/a.a;
      float on=(1.-smoothstep(uHead-.003,uHead+.003,b.z))*smoothstep(uTail-.02,uTail+.02,b.z)*uGive;
      vec2 d2=b.xy*2.-1.; float th=.5*atan(d2.y,d2.x); vec2 T=vec2(cos(th),sin(th)); float gl=b.w;
      vec3 V=normalize(cameraPosition-vW); vec3 L=normalize(vec3((uSun-vP)*.55+uTilt*1.5+vec2(sin(t*.23)*.16,.35),1.)); vec3 Hf=normalize(L+V);
      float tl=dot(T,L.xy), hh=dot(T,Hf.xy); float dif=sqrt(max(0.,1.-tl*tl)); float s1=pow(max(0.,1.-hh*hh),26.), s2=pow(max(0.,1.-hh*hh),90.);
      float seq=step(.93,gl); float tw=hash(floor(vP*140.));
      vec3 k=c*(.80+.26*dif); k+=uSheen*c*s1*mix(.16,.30,gl); k+=uSheen*mix(vec3(1.,.90,.80)*.04,vec3(1.,.74,.34)*.26,gl)*s2;
      k*=mix(1.,.70+.30*dif,gl); k+=gl*(1.-seq)*vec3(1.,.74,.36)*.42*pow(max(0.,noise(vP*150.+uTilt*30.+t*.25)-.55)*2.2,3.);      // zari glint
      k+=seq*vec3(1.,.70,.32)*pow(.5+.5*sin(t*(.6+tw*2.2)+tw*50.+(uTilt.x+uTilt.y)*9.),10.)*.9;
      ${a?`k*=.90+.22*r1; k+=vec3(1.,.72,.36)*smoothstep(.62,.9,r2*.6+r1*.5)*exp(-pow((vP.x-uSun.x)*(3.6-dp*1.4),2.))*.45;`:``}
      k*=mix(uTint,vec3(1.),seq); ${f}
      float fresh=smoothstep(uHead-.07,uHead,b.z)*on*step(uHead,.985); k=mix(k,k*1.15+vec3(.55,.36,.14),fresh*.55);                 // just sewn, still catching the light
      // before a stitch lands, the pattern waits on the linen as a traced line
      float tr=0.; if(uHead<.99){ vec2 e=uTx*1.7; float ed=abs(lum(uv+vec2(e.x,0.))-lum(uv-vec2(e.x,0.)))+abs(lum(uv+vec2(0.,e.y))-lum(uv-vec2(0.,e.y))); tr=smoothstep(.14,.42,ed)*uTrace*(1.-on)*.40; }
      float A=a.a*on; vec3 col=finish(k)*A; col=col+finish(vec3(.42,.40,.58))*tr*(1.-A); gl_FragColor=vec4(col,A+tr*(1.-A));
    }`}),r),s&&s.add(w),{group:w,u:b,drop(){w.removeFromParent(),w.children.forEach(e=>e.material.dispose()),C.dispose()}}}var Y=Math.PI,dx=[.83,.53,.17],X=[.97,.74,.38],fx=[.56,.31,.09],px=[.96,.89,.76],mx=[.5,.055,.16],hx=[.27,.05,.14],gx=[.02,.255,.205],_x=e=>K(dx,X,.5+.5*Math.sin(e*40)),vx=(e,t=10)=>nx(J(e,t,!0)),yx=(e,t,n)=>{let r=Math.cos(2*e)*(1-n)+Math.cos(2*t)*n,i=Math.sin(2*e)*(1-n)+Math.sin(2*t)*n;return Math.atan2(i,r)/2},bx=[[0,[.88,.34,.34]],[.18,[.95,.46,.31]],[.42,[.97,.6,.36]],[.74,[.97,.75,.51]],[1.15,[.975,.855,.68]],[1.7,[.96,.8,.7]],[2.4,[.86,.6,.65]]],xx=[[-.6,1.62,.26,1],[.66,1.18,.22,-1],[.18,2.06,.2,1],[-.72,.86,.19,-1],[.58,1.86,.17,1]],Sx=(e,t)=>{for(let[n,r,i,a]of xx){let o=e-n,s=t-r,c=Math.exp(-(o*o+s*s)/(i*i))*2.6*a,l=Math.cos(c),u=Math.sin(c);e=n+o*l-s*u,t=r+o*u+s*l}return[e,t]},Cx=(e,t)=>{let n=C8(bx,t);[e,t]=Sx(e,t);let r=T8(e*.7+3,t*1.6),i=T8(e*1.15+r*1.4,t*4.4+r*1.1+2),a=G(.05,.3,t)*G(2.3,.9,t);n=K(n,[.93,.52,.5],G(.47,.56,i)*a*.52),n=K(n,[.72,.42,.55],G(.56,.66,i)*a*.4),n=K(n,[1,.93,.78],G(.43,.36,i)*a*.45);let o=Math.hypot(e-gx[0],t-gx[1]);return K(n,[1,.74,.34],Math.exp(-o*o*6)*.7)};function wx(e,t,n=-1.45){let r=[],i=.93+(e-.84),a=t=>{let n=Y*t;return[-Math.cos(n)*e,1.3+Math.sin(n)*i]};r.push([-e,n],[-e,.65],[-e,1.3]);for(let e=0;e<9;e++){let n=a(e/9),i=a((e+1)/9),o=Math.hypot(i[0]-n[0],i[1]-n[1]),s=-(i[1]-n[1])/o,c=(i[0]-n[0])/o;for(let l=1;l<=14;l++){let u=l/14,d=Math.sin(Y*u)*o*.3*t,f=e===4?(1-Math.abs(u*2-1))**2.2*.075:0;r.push(t?[n[0]+(i[0]-n[0])*u+s*d,n[1]+(i[1]-n[1])*u+c*d+f]:a((e+u)/9))}}return r.push([e,.65],[e,n]),r}var Tx=(e,t,n,r,i,a,o=7,s=Y/2)=>{for(let c=0;c<o;c++){let l=[0,o-1,1,o-2,2,o-3,3,4,5][c],u=s+(l-(o-1)/2)*.42,d=r*(1-Math.abs(l-(o-1)/2)*.09);for(let o=-2;o<=2;o++){let s=u+o*.13,c=d*(1-Math.abs(o)*.13);e.add(t+Math.cos(s)*c*.55,n+Math.sin(s)*c*.55,s,c*.95,r*.15,S8(K(i,a,.5+o*.2),.9+.2*q(l,o+t)),.08)}}},Ex=(e,t,n,r,i=Y/2)=>{Tx(e,t,n,r,[.93,.42,.52],[1,.8,.74],7,i),e.knot(t,n,r*.17,X,.9);for(let a of[-1,1])e.leaf(t,n,i+a*1.95,r*.75,r*.16,[.18,.42,.34])};function e5(e){let t=new ax(e<0?-1.2:.6,-.62,e<0?-.6:1.2,1.7,23+e);t.when=(e,t)=>.05+.88*U((t+.62)/2.3);let n=E8(100+e*37),r=[[[1.05,-.62],[.93,-.2],[1.02,.25],[.9,.7],[.98,1.15],[.93,1.6]],[[1,-.62],[1.06,0],[.9,.45],[1.04,.95],[.9,1.35]],[[.93,-.2],[.8,.02],[.75,0],[.72,-.12]],[[.9,.7],[.79,.86],[.73,.82],[.71,.7]],[[.98,1.15],[.84,1.3],[.78,1.26]]].map(t=>J(t.map(([t,n])=>[(t=>e*t)(t),n]),14)),i=[];return r.forEach((e,r)=>{t.line(e,{w:r<2?.014:.009,len:.04,color:[.3,.17,.12]}),tx(e,.04).forEach(([e,a,o],s)=>{let c=o+(s%2?1:-1)*(.8+n()*.5);if(t.leaf(e,a,c,.075+.045*n(),.021+.007*n(),K([.08,.28,.17],[.36,.52,.22],n())),n()>(r<2?.3:.12))for(let t=0;t<2;t++)i.push([e+(n()-.5)*.13,a+(n()-.5)*.1])})}),i.sort((e,t)=>e[1]-t[1]).forEach(([e,r])=>t.bract(e,r,.038+.017*n(),n(),n()*6)),t}var t5=(e,t,n,r=1)=>{for(let i=0;i<n.length-1;i++){let[a,o]=n[i],[s,c]=n[i+1],l=Math.max(1,Math.round(Math.abs(s-a)/.0085));for(let n=0;n<l;n++){let i=n/l,u=W(a,s,i),d=W(o,c,i),f=Math.max(1,Math.round(d*2/.05));for(let n=0;n<f;n++){let i=(n+.5)/f*2-1,a=.62+.42*Math.exp(-(((i+.35)*2.2)**2))+.22*Math.exp(-(((i-.8)*4)**2));e.add(t+i*d,u,(e.r()-.5)*.08,d*2/f+.008,.0115,S8(K(fx,X,a*.8),r*(.86+.16*a)),.95)}}}},n5=(e,t,n,r)=>{t5(e,t,[[n,.112],[n+.016,.108],[n+.03,.078],[n+.05,.04],[n+.075,.018]]);for(let i=0;i<5;i++){let a=n+.075+(r-.13)*i/5,o=(r-.13)/5;t5(e,t,[[a,.0135],[a+o*.55,.0135],[a+o*.68,.027],[a+o*.82,.03],[a+o,.0135]])}let i=n+r-.055;t5(e,t,[[i,.02],[i+.014,.06],[i+.03,.092],[i+.04,.096]]),t5(e,t,[[i+.04,.012],[i+.075,.018],[i+.1,.009],[i+.135,.002]]);for(let n of[-.078,-.028,.03,.08]){let r=t+n,a=i+.046;for(let t=-2;t<=2;t++)e.add(r+t*.0045,a+.022-Math.abs(t)*.004,Y/2-t*.12,.052-Math.abs(t)*.01,.0085,K([1,.97,.74],[1,.55,.14],Math.abs(t)/2.2),.3);e.flames.push([r,a+.02])}},r5=[.74,.46,.33],i5=[.95,.67,.46],a5=[.085,.038,.055],o5=[.8,.055,.27],s5=[.02,.36,.36],c5=[.1,.55,.42],l5={legs:[[-.02,-.8],[.44,-.8],[.6,-.9],[.685,-.995],[.66,-1.075],[.46,-1.115],[.2,-1.12],[-.02,-1.1]],torso:[[.115,-.228],[.055,-.275],[0,-.325],[-.012,-.47],[0,-.68],[-.03,-.93],[.16,-.97],[.4,-.95],[.425,-.8],[.415,-.58],[.425,-.42],[.372,-.312],[.285,-.262],[.215,-.228]],arm:[[.352,-.305],[.425,-.352],[.47,-.48],[.5,-.64],[.492,-.76],[.44,-.83],[.392,-.8],[.398,-.66],[.378,-.5]],neck:[[.105,-.155],[.232,-.155],[.222,-.25],[.165,-.275],[.11,-.25]],pheta:[[.052,-.118],[.04,-.06],[.066,.005],[.128,.04],[.205,.038],[.268,.002],[.294,-.06],[.282,-.118],[.225,-.142],[.168,-.15],[.108,-.142]],her:[[-.155,-.372],[-.225,-.4],[-.3,-.432],[-.33,-.5],[-.305,-.62],[-.25,-.735],[-.275,-.82],[.055,-.82],[.03,-.72],[.072,-.58],[.08,-.455],[.01,-.405],[-.055,-.372]],herArm:[[-.262,-.418],[-.318,-.44],[-.362,-.53],[-.392,-.66],[-.4,-.79],[-.42,-.9],[-.378,-.93],[-.345,-.86],[-.322,-.72],[-.292,-.58]],head:[[-.15,-.185],[-.142,-.105],[-.088,-.05],[-.02,-.052],[.03,-.105],[.036,-.185],[.006,-.262],[-.055,-.305],[-.115,-.278]],bun:[[-.168,-.268],[-.15,-.212],[-.09,-.192],[-.03,-.214],[-.012,-.272],[-.036,-.326],[-.092,-.346],[-.148,-.326]],sari:[[-.255,-.765],[-.1,-.745],[.045,-.765],[.105,-.88],[.12,-1.03],[.06,-1.135],[-.18,-1.185],[-.5,-1.205],[-.76,-1.165],[-.835,-1.095],[-.74,-1.01],[-.55,-.93],[-.38,-.85]],pallu:[[-.3,-.428],[-.235,-.395],[-.165,-.378],[-.12,-.46],[-.1,-.6],[-.085,-.78],[-.06,-.96],[-.07,-1.115],[-.22,-1.155],[-.385,-1.135],[-.372,-.98],[-.348,-.8],[-.335,-.62],[-.325,-.5]]},u5=`float hg=1.; q.x+=uSway*.006*sin(uTime*1.1+p.y*4.+p.x*3.); q.y+=uSway*.003*sin(uTime*1.4+p.x*9.);`;async function d5(e,t,n,r=()=>{}){let i=new bi,a={},o={uLamp:{value:0},uSunUp:{value:0}};lx.uSun.value.set(gx[0],gx[1]);let s=0,c=0,l=performance.now(),u=p8(-12,12,24,24,-10.4,d8({vertexShader:f8,fragmentShader:`varying vec2 vUv; varying vec3 vP;
    void main(){ vec2 p=vP.xy/3.08; vec2 t=p*vec2(230.,230.); vec2 f=fwidth(t); float w=(sin(t.x)*(1.-smoothstep(.25,.9,f.x))+sin(t.y)*(1.-smoothstep(.25,.9,f.y))); float sl=noise(vec2(p.x*7.,p.y*190.))*.5+noise(vec2(p.x*190.,p.y*7.))*.5;
      vec3 c=mix(vec3(.93,.80,.66),vec3(.99,.90,.77),smoothstep(-1.2,1.6,p.y)); c*=.95+.035*w+.07*(sl-.5); c+=vec3(.10,.06,.02)*exp(-dot(p-vec2(0.,.2),p-vec2(0.,.2))*1.2); gl_FragColor=vec4(finish(c),1.); }`}),0);i.add(u);let d={},f=async(o,l,u,f={})=>{let p=await n[`terrace/`+o];await r(),d[o]=Math.round(p.ms);let m=ox(e,p,Math.min(620,t*(f.fine||1)));s+=m.stitches,c+=m.width*m.height;let h=ux(p.box,m,l,u,{parent:i,...f});return a[o]=h.u.uHead,await new Promise(e=>setTimeout(e,16)),p};await f(`sky`,-10,1),await f(`shore`,-7,10,{fine:1.15,shadow:.35}),await f(`lake`,-6,11,{water:1,fine:1.05}),await f(`palms`,-2.4,14,{shadow:.45,sway:u5}),await f(`ledge`,-.42,18,{shadow:.5}),await f(`arch`,-.16,20,{shadow:.62}),await f(`vineL`,.04,23,{shadow:.5,sway:u5}),await f(`vineR`,.04,23,{shadow:.5,sway:u5}),await f(`floor`,-.04,25);let{flames:p}=await f(`couple`,0,26,{fine:1.2,shadow:.55,sheen:1.15});await f(`toran`,.16,29,{shadow:.55,sway:`float hg=clamp((3.05-p.y)*.55,0.,1.6); q.x+=uSway*hg*hg*(.012*sin(uTime*.9+p.x*4.)+.005*sin(uTime*1.9+p.y*3.)); q.z+=uSway*hg*.02*sin(uTime*.7+p.x*3.);`});let m=new bi;m.position.set(.56,2.3,.1),i.add(m),await f(`lantern`,0,28.2,{parent:m,k:1,fine:1.4});let h=new x8(2,{width:.008,order:28,colors:{dark:new V(.4,.24,.08),mid:new V(.88,.62,.22),hi:new V(1,.9,.6)},twist:.02});h.set([0,1.2,0,0,.03,0]),m.add(h.group);let g=[],_=[],v=[];for(let e=0;e<9;e++){let t=e*5;for(let t of[[0,0],[-1,1],[-.45,.35],[1,1],[.45,.35]])g.push(t[0],t[1],e),_.push(Math.abs(t[0]));v.push(t,t+2,t+1,t,t+3,t+4)}let y=new Eo;y.setAttribute(`position`,new fo(g,3)),y.setAttribute(`wing`,new fo(_,1)),y.setIndex(v);let b=new nc(y,d8({side:2,uniforms:{...o},vertexShader:`
    attribute float wing; varying float vA;
    void main(){ float i=position.z; float h=hash(vec2(i,3.)); float r=floor((i+1.)/2.); float sd=mod(i,2.)*2.-1.;
      float x=mod(uTime*.050+.35,3.6)-1.8; vec2 c=vec2(x-r*.055-h*.02, .62+.16*sin(uTime*.05+1.)-r*.028*sd*.7+h*.02+.10*x);
      float f=sin(uTime*(5.2+h*1.4)+h*6.28)*.5+.18; vec2 p=vec2(position.x,position.y*.10+wing*wing*f*.62)*.021*(1.-r*.05);
      vA=smoothstep(1.8,1.2,abs(x)); gl_Position=projectionMatrix*viewMatrix*vec4((c+p)*3.,-9.8,1.); }`,fragmentShader:`uniform float uSunUp;varying float vA;void main(){gl_FragColor=vec4(finish(vec3(.33,.14,.25)),.8*vA*uSunUp);}`}));b.frustumCulled=!1,b.renderOrder=5,i.add(b);let x=(e,t,n,r,i,a,s,c=31,l=0)=>{let u=p8(-r,r,r*2,r*2,0,d8({blending:2,uniforms:{uK:{value:i},uS:{value:a},...o},vertexShader:f8,fragmentShader:`uniform float uK,uS,uLamp,uSunUp;varying vec2 vUv;varying vec3 vP;void main(){vec2 q=vUv-.5;float d=length(q)*2.;float f=${l?`1.+.05*sin(uTime*.6)`:`.74+.26*noise(vec2(uTime*5.5,uS*9.))`};float a=pow(max(0.,1.-d),${l?`2.0`:`2.4`})*uK*f*${l?`uSunUp`:`uLamp`};${l?`float an=atan(q.y,q.x);a*=.80+.30*noise(vec2(an*5.+uTime*.05,uTime*.10));`:``}gl_FragColor=vec4(vec3(1.,.66,.28)*a,1.);}`}),c),d=new bi;d.position.set(e,t,n),d.add(u),s.add(d)};x(gx[0]*3,gx[1]*3,-9.9,2.4,.3,0,i,3,1),x(gx[0],gx[1]-.05,-.3,.75,.16,0,i,24.5,1),p.forEach((e,t)=>x(e[0],e[1],.02,.11,.42,t,i));for(let e of[-1,1])x(e*.865,-.48,.03,.42,.26,9+e,i);return x(0,-.16,.02,.34,.15,5,m),{group:i,U:o,heads:a,stats:{stitches:s,megapixels:+(c/1e6).toFixed(1),ms:Math.round(performance.now()-l),times:d},lamp:m,textures:[],update(e,t){m.rotation.z=Math.sin(e*.9)*.026+Math.sin(e*.53+1)*.016,t&&lx.uTilt.value.set(t[0],t[1])}}}var f5=(...e)=>nx(e),Z=Y/2,p5=[1,.94,.8],m5=[.16,.07,.16],h5=[.96,.52,.05],g5=[1,.8,.22],_5=[.12,.36,.18],v5=[.42,.62,.24],y5=(e,t,[n,r,i,a,o,s])=>{let c=a-n,l=o-r,u=U(((e-n)*c+(t-r)*l)/(c*c+l*l));return Math.hypot(e-n-c*u,t-r-l*u)-W(i,s,u)},b5=(e,t,[n,r,,i,a])=>{let o=i-n,s=a-r;return((e-n)*o+(t-r)*s)/(o*o+s*s)},x5=(e,t,n)=>{let r=U(.5+.5*(t-e)/n);return W(t,e,r)-n*r*(1-r)},S5=(e,t,n,r,i,a=22)=>Array.from({length:a+1},(o,s)=>{let c=s/a;return[W(e,n,c),W(t,r,c)-i*(1-(2*c-1)**2)]}),C5=(e,t,n,r,i,a,o={})=>e.fill(rx([t,n,r,i],()=>!0),{dir:Z,w:.0115,len:.05,color:a,wob:.03,...o}),w5=(e,t,n,r,i,a,o={})=>e.satin([[t,n],[r,i]],a,{w:.0105,lean:.3,color:_x,gloss:.95,...o}),T5=(e,t,n,r)=>tx(t,n*1.16).forEach(([t,i],a)=>{let o=r[a%r.length];if(o<0)for(let r=0;r<7;r++)e.knot(t+(e.r()-.5)*n,i+(e.r()-.5)*n,n*.24,[1,.97,.88]);else e.marigold(t+(e.r()-.5)*.006,i,n*(.62+e.r()*.1),o)}),E5=(e,t,n,r=o5,i=1)=>{e.knot(t,n,.016*i,X,.9);for(let a=-3;a<=3;a++)e.add(t+a*.0065*i,n-.045*i,Z+a*.05,.075*i,.0075*i,S8(r,.85+.3*e.r()),.2);e.knot(t,n-.012*i,.011*i,h5)},e7=(e,t,n,r=1)=>{for(let i=-2;i<=2;i++)e.add(t+i*.0045*r,n+(.022-Math.abs(i)*.004)*r,Z-i*.12,(.052-Math.abs(i)*.01)*r,.0085*r,K([1,.97,.74],[1,.55,.14],Math.abs(i)/2.2),.3);e.flames.push([t,n+.02*r,r])},t7=(e,t,n,r=.045)=>{e.fill(vx([[t-r,n+r*.3],[t-r*.62,n-r*.3],[t,n-r*.48],[t+r*.62,n-r*.3],[t+r,n+r*.3],[t,n+r*.14]],6),{dir:.05,w:.0088,len:.036,color:(e,t)=>K([.5,.17,.1],[.88,.42,.2],G(n-r*.5,n+r*.3,t))}),e.line([[t-r,n+r*.3],[t,n+r*.16],[t+r,n+r*.3]],{w:.0065,color:X,gloss:.9});for(let i of[-.5,0,.5])e.knot(t+i*r,n-r*.12,r*.09,p5);e7(e,t,n+r*.22,r/.05)},n7=(e,t,n,r,i,a,o)=>{for(let s of[-1,1])for(let[c,l]of[[.75,1],[-.55,.72]])for(let u=-3;u<=3;u++){let d=i+s*(c+u*.13),f=r*l*(1-Math.abs(u)*.09);e.add(t+Math.cos(d)*f*.55,n+Math.sin(d)*f*.55,d,f,r*.13,S8(K(a,o,Math.abs(u)/3),.9+.2*e.r()),.12)}e.line([[t-Math.cos(i)*r*.35,n-Math.sin(i)*r*.35],[t+Math.cos(i)*r*.45,n+Math.sin(i)*r*.45]],{w:.0085,len:.02,color:m5})},r7=(e,t,n,r,i)=>i%4==0?e.marigold(t,n,r*.95,e.r()):i%4==1?e.bract(t,n,r*1.1,e.r(),e.r()*6):i%4==2?Ex(e,t,n-r*.4,r*1.35,Z+(e.r()-.5)):e.bract(t,n,r*1.05,.9,e.r()*6),i7=(e,t,n,r,i=X)=>{for(let a=0;a<4;a++)e.add(t,n,a*Y/4+.2,r*(a%2?1.1:2),r*.22,i,.95)},a7=()=>{let e=new ax(-1.12,-.24,.02,.98,41);e.when=(e,t)=>.05+.88*U((t+.24)/1.2);let t=-.52;e.fill(vx([[-.88,-.135],[t,-.175],[-.16000000000000003,-.135],[-.17000000000000004,-.175],[t,-.21500000000000002],[-.87,-.175]],6),{dir:0,w:.01,len:.06,color:[.62,.07,.22],gloss:.1});for(let n of[-1,1]){let r=vx([[t,-.17],[t+n*.17,-.135],[t+n*.345,-.14500000000000002],[t+n*.315,-.015],[t+n*.16,.0049999999999999906],[t,-.05]],8);e.fill(r,{dir:n*.12,w:.0105,len:.07,vary:.03,color:(e,n)=>K([.8,.64,.5],[1,.96,.86],G(0,.1,Math.abs(e-t))*.8+.2*G(-.15000000000000002,-.020000000000000004,n))});for(let r=0;r<5;r++)e.run(J([[t+n*.05,-.122+r*.021],[t+n*.16,-.096+r*.02],[t+n*(.29-.05*q(r,n+2)),-.10600000000000001+r*.019]],6),{w:.0045,len:.016,gap:1.5,color:[.45,.3,.38]})}let n=[[-.2,.42,-.3],[-.1,.62,-.05],[.02,.5,.1],[.12,.66,.16],[.22,.36,.33],[-.02,.3,-.12],[.1,.28,.24]];n.forEach(([n,r,i],a)=>{let o=J([[t+n*.35,-.05],[t+n*.9,-.1+r*.5],[t+i*1.1,-.1+r]],12);e.line(o,{w:.0095,len:.032,color:K(_5,v5,q(a,3))}),tx(o,.075).forEach(([t,n,r],i)=>{i&&e.leaf(t,n,r+(i%2?.85:-.85),.075,.018,K(_5,v5,q(a,i)))})}),n.forEach(([,n,r],i)=>r7(e,t+r*1.1,-.1+n,[.06,.066,.058,.062,.052,.046,.044][i],[1,0,2,1,0,3,2][i])),n7(e,-.9,.56,.085,1.1,[.98,.66,.16],[.8,.24,.1]),n7(e,-.16,.8,.066,2.2,[.42,.24,.66],[.94,.52,.66]),n7(e,-.14,.22,.05,.7,[.06,.45,.5],[.6,.86,.72]);for(let n=0;n<26;n++){let r=-1.02+.98*q(n,11),i=.08+.86*q(n,12);Math.abs(r-t)>.1+.3*q(n,13)&&(n%3?e.sequin(r,i,.007+.004*q(n,14),n%2?X:[1,.62,.66]):i7(e,r,i,.018))}let r=-.97;e.fill(f5([-1.025,-.2],[-.9149999999999999,-.2],[-.9019999999999999,-.045],[-1.038,-.045]),{dir:Z,w:.0088,len:.045,color:(e,t)=>t>-.08?[.9,.82,.7]:K([.52,.22,.1],[.8,.45,.22],G(-.05,.03,e-r))});for(let t=-2;t<=2;t++)e.line([[r+t*.024,-.195],[r+t*.029,-.05]],{w:.0045,len:.02,color:[1,.9,.76],gloss:.5});for(let t of[-1,1])e.line(J([[r+t*.02,-.020000000000000004],[r+t*.02+.03,.03],[r+t*.02-.01,.09],[r+t*.02+.02,.14]],8),{w:.007,len:.026,color:[.98,.94,.88]});return e},o7=()=>{let e=new ax(-.02,-.24,1.12,.98,43);e.when=(e,t)=>.05+.88*U((t+.24)/1.2);let t=(t,n,r,i)=>{let a=f5(...t),o=t[1];e.fill(a,{dir:(e,t)=>e<o[0]+(o[1]-t)*.12?1.05:-1,frame:Z,w:.0115,len:.065,vary:.05,color:(e,t)=>{let a=e<o[0]+(o[1]-t)*.12+.012*Math.sin(t*60),s=o[1]-t,c=.1+.035*Math.sin(e*70)+.02*Math.sin(e*31);return i&&s<c?a?[1,.98,.93]:[.72,.76,.86]:a?K(r,[.98,.74,.52],.25*G(.4,0,s)):n}})};t([[.05,-.02],[.27,.42],[.52,-.02]],[.3,.42,.55],[.52,.66,.72],!0),t([[.56,-.02],[.86,.5],[1.08,-.02]],[.26,.38,.52],[.48,.62,.7],!0),t([[.18,-.1],[.58,.68],[.98,-.1]],[.13,.27,.42],[.24,.48,.56],!0),e.fill(rx([.02,-.2,1.1,0],(e,t)=>t<-.055+.03*Math.sin(e*7)&&t>-.185+.05*((e-.56)*1.5)**2),{dir:.12,w:.012,len:.06,color:(e,t)=>K([.1,.34,.24],[.42,.62,.3],w8(e*9,t*22))});let n=E8(6);for(let t=0;t<26;t++){let t=.08+.96*n(),r=-.15+.08*n();for(let i=0;i<4;i++)e.add(t,r+i*.017,0,.04-i*.0085,.013,S8([.05,.25,.2],.9+.5*n()))}e.line([[.58,.68],[.58,.86]],{w:.0085,color:[.42,.22,.12]}),e.fill(f5([.585,.86],[.7,.825],[.585,.785]),{dir:.1,w:.0085,len:.04,color:h5,gloss:.2});for(let[t,n,r]of[[.2,.6,.1],[.94,.7,.085],[.3,.86,.065]])for(let i=0;i<4;i++)e.satin([[t-r*(1-i*.18),n+i*.017],[t+r*(1-i*.22),n+i*.017]],.0085,{w:.01,lean:.5,color:S8([1,.98,.94],1-i*.02)});e.fill(f5([.95,.91],[.79,.925],[.83,.888]),{dir:.3,w:.0078,len:.035,color:[1,.98,.93]}),e.fill(f5([.95,.91],[.83,.884],[.84,.835]),{dir:.7,w:.0078,len:.035,color:[.7,.74,.84]}),e.run([[.76,.892],[.44,.835]],{w:.006,len:.02,gap:1.9,color:[.24,.42,.52]}),C5(e,.8350000000000001,-.2,1.0250000000000001,-.08500000000000002,(e,t)=>t>-.11500000000000002?[.74,.62,.5]:K([.15,.08,.13],[.34,.2,.22],w8(e*40,t*40)),{w:.0085,len:.035}),C5(e,.885,-.08500000000000002,.9600000000000001,-.05800000000000001,[.62,.5,.42],{w:.0085,len:.03});for(let[t,n]of[[.046,X],[.037,m5],[.024,[.2,.46,.56]],[.011,[.7,.9,.92]]])e.fill(vx(ex(.93,-.14500000000000002,t,t,0,14),3),{dir:(e,t)=>Math.atan2(t- -.14,e-.93)+Z,w:.0072,len:.024,color:n,gloss:n===X?.9:.25,under:0});return e.sequin(.998,-.1,.009,[1,.4,.3]),e},s7={D:[.24,.13,.1],M:[.6,.41,.28],T:[.8,.6,.42],W:[.98,.93,.85]},c7=(e,t)=>.05+.88*U((t+1.4)/1),l7=()=>{let e=new ax(-.72,-1.4,.78,-.4,47);e.when=c7;let t=vx([[-.3,-1.2],[-.34,-1.27],[-.28,-1.345],[.15,-1.37],[.58,-1.345],[.64,-1.27],[.6,-1.2],[.15,-1.155]],10);e.fill(t,{dir:e=>Z+(e-.15)*.8,w:.0115,len:.055,gloss:.18,color:(e,t)=>K([.42,.02,.18],[.92,.2,.42],G(-1.36,-1.17,t)*(.75+.25*Math.sin(e*34)))}),e.satin(J([[-.33,-1.265],[.15,-1.3],[.63,-1.265]],14),.012,{w:.0095,color:_x,gloss:.95});for(let t of[-.33,.63])E5(e,t,-1.275,h5,.9);for(let t=-3;t<=3;t++)e.leaf(.15+t*.115,-1.255+.012*Math.abs(t)*.2,Z,.042,.011,dx,.9);let{D:n,M:r,W:i}=s7,a=(e,t)=>{let i=Math.sin((t+.55)*62+Math.cos((e-.17)*9)*2.6+w8(e*12,t*12)*1.6),a=Math.exp(-(((e-.17)*18)**2));return K(K(r,[.8,.6,.42],.5*G(.06,.18,Math.abs(e-.17))+.25*w8(e*30,t*30)),n,U(G(.05,.75,i)*.85+a*.7))},o=J([[.36,-1.17],[.5,-1.205],[.615,-1.12],[.6,-.98],[.52,-.94],[.485,-1]],14);e.satin(o,e=>W(.046,.03,e),{w:.0095,lean:.35,vary:.09,color:e=>e>.9?i:K(r,n,G(-.2,.5,Math.sin(e*44)))});let s=vx([[-.075,-1.215],[-.095,-1.06],[-.045,-.9],[.045,-.795],[.17,-.76],[.295,-.795],[.385,-.9],[.435,-1.06],[.415,-1.215],[.17,-1.245]],12);e.fill(s,{dir:(e,t)=>Z+(e-.17)*1.5*G(-.75,-1.1,t),w:.0088,len:.052,vary:.09,wob:.12,color:a});for(let[t,n]of[[.055,-1.215],[.3,-1.215]])e.fill(vx(ex(t,n,.07,.036,0,12),3),{dir:.1,w:.0085,len:.034,color:i,vary:.05});e.satin(J([[-.02,-.97],[-.1,-.985],[-.185,-.955],[-.235,-.965]],10),e=>W(.048,.034,e),{w:.0088,lean:.3,vary:.08,color:e=>e>.66?i:K(r,n,G(0,.6,Math.sin(e*30)))});let c=-1.215,l=.128;e.fill(vx(ex(-.415,c,l,l,0,22),4),{dir:.5,w:.0105,len:.055,color:(e,t)=>K([.36,.01,.12],[.86,.1,.3],G(l,0,Math.hypot(e- -.415+.03,t-c-.04))),gloss:.1});for(let[t,n]of[[.55,6],[2.2,5],[1.35,4]])for(let r=0;r<n;r++){let i=(r-(n-1)/2)*.03,a=Math.sqrt(l*l-i*i)*.93,o=[];for(let e=-6;e<=6;e++){let n=e/6*a,r=i+.03*(1-(e/6)**2);o.push([-.415+n*Math.cos(t)-r*Math.sin(t),c+n*Math.sin(t)+r*Math.cos(t)])}e.line(o,{w:.0105,len:.034,color:e=>K([.62,.04,.2],[1,.42,.52],Math.sin(Y*e)*(.5+.5*q(r,t))),gloss:.12})}return e},u7=()=>{let e=new ax(-.14,-.84,.42,-.42,48),{D:t,M:n,W:r}=s7;e.when=c7;let i=.135;for(let r of[-1,1]){let a=r*.6+.16,o=i+Math.sin(-a)*-.118-.012,s=-.655+Math.cos(a)*.118;e.fill(f5([o-r*.052,s-.012],[o+r*.03,s+.09],[o+r*.05,s-.046]),{dir:Z-r*.4,w:.0082,len:.036,color:(e,r)=>Math.hypot(e-o,r-s-.018)<.024?[.93,.62,.56]:K(n,t,.55)})}e.fill(vx(ex(i,-.655,.146,.122,.1,20),4),{dir:(e,t)=>Math.atan2(t- -.655+.1,e-i),w:.0082,len:.044,vary:.09,color:(e,r)=>K(K(n,[.8,.6,.42],G(.05,.13,Math.abs(e-i))),t,G(.1,.8,Math.sin((e-i)*82))*G(-.7,-.6,r)*.9)}),e.satin(J([[.015,-.742],[.13,-.782],[.262,-.735]],10),.0125,{w:.0085,color:o5,gloss:.3}),e.sequin(.02,-.765,.014,X);for(let t of[-1,1])for(let n=0;n<3;n++)e.line([[i+t*.125,-.673-n*.012],[i+t*.215,-.645-n*.028]],{w:.0034,len:.022,color:r});return e},d7=e=>{let t=new ax(-.17,-.87,.44,-.4,61),{D:n,M:r,T:i,W:a}=s7,o=.135,s=-.64,c=[.17,.08,.09];t.when=()=>.5;for(let e of[-1,1]){let i=t=>vx(t.map(([t,n])=>[o+e*t,s+n]),8);t.fill(i([[.03,.112],[.085,.165],[.143,.205],[.158,.125],[.16,.03]]),{dir:Z-e*.45,w:.008,len:.036,vary:.09,color:(e,t)=>K(r,n,.35+.45*G(-.54,-.45,t))}),t.fill(i([[.066,.11],[.098,.145],[.132,.172],[.139,.12],[.136,.062]]),{dir:Z-e*.45,w:.0072,len:.03,color:(e,t)=>K([.8,.42,.42],[.97,.7,.64],G(-.5700000000000001,-.48,t))});for(let n=0;n<6;n++)t.add(o+e*(.074+n*.0075),-.534-n*.004,Z-e*(.15+n*.07),.042,.0055,S8(a,.94),0)}t.satin(J([[.017000000000000015,-.744],[.07500000000000001,-.784],[o,-.796],[.195,-.784],[.253,-.744]],10),.0145,{w:.0085,color:o5,gloss:.3});let l=vx((e=>[...e,...e.slice(1,-1).reverse().map(([e,t])=>[-e,t])].map(([e,t])=>[o+e,s+t]))([[0,.122],[.075,.12],[.14,.072],[.171,-.004],[.158,-.07],[.098,-.122],[0,-.142]]),10);t.fill(l,{dir:(e,t)=>Math.atan2(t-s+.036,e-o),w:.0076,len:.038,vary:.08,color:(e,t)=>{let c=Math.abs(e-o),l=t-s,u=Math.hypot(c-.068,(l-.01)*1.05),d=Math.max(G(1.12,.88,Math.hypot(c/.08,(l+.076)/.056)),G(.02,.008,c+Math.max(0,l)*.16)*G(.075,.03,l)),f=G(.15,.75,Math.cos(c*178))*G(.048,.078,l)*G(.1,.082,c),p=G(.1,.7,Math.sin(l*128+c*26+.4))*G(.112,.134,c)*G(.055,.02,l);return K(K(K(K(r,i,.35+.5*w8(e*30,t*30)),n,U(f+p*.85)*.9),[.93,.8,.62],.75*G(.064,.048,u)),a,d)}});for(let e of[-1,1]){t.line(J([[o+e*.108,-.634],[o+e*.132,-.628],[o+e*.156,-.614]],8),{w:.0085,len:.024,color:n});for(let n=0;n<3;n++)t.knot(o+e*(.03+n%2*.014),-.706-n*.01,.003,[.55,.36,.3]),t.line(J([[o+e*.052,-.706-n*.012],[o+e*.14,-.686-n*.026],[o+e*.232,-.68-n*.042]],8),{w:.0036,len:.024,color:[1,.98,.93]})}t.fill(vx([[.115,-.666],[o,-.662],[.155,-.666],[.14500000000000002,-.683],[o,-.6900000000000001],[.125,-.683]],6),{dir:Z,w:.0062,len:.02,color:(e,t)=>K([.78,.3,.36],[.98,.6,.6],G(-.686,-.666,t)),gloss:.1}),t.satin([[o,-.782],[o,-.793]],.006,{w:.007,color:dx,gloss:.9}),t.fill(vx(ex(o,-.811,.0205,.0205,0,14),3),{dir:0,w:.0066,len:.022,color:(e,t)=>K(fx,X,G(-.8300000000000001,-.798,t)),gloss:.9}),t.line([[.12000000000000001,-.813],[.15000000000000002,-.813]],{w:.0045,len:.012,color:c}),t.knot(o,-.8200000000000001,.0038,c);let u=e=>{let n=o+e*.068,r=-.63,i=(e,i,a)=>t.fill(vx(ex(n,r,e,i,0,16),3),{w:.0064,len:.02,under:1,wob:.03,...a});i(.0445,.0425,{dir:(e,t)=>Math.atan2(t-r,e-n)+Z,color:c,vary:.03}),i(.0365,.0355,{dir:(e,t)=>Math.atan2(t-r,e-n),color:(e,t)=>K([.93,.95,.42],[.2,.5,.22],G(.012,.037,Math.hypot(e-n,t-r+.01))),gloss:.12}),i(.0185,.027,{dir:Z,color:[.05,.03,.06],vary:.02}),t.knot(n-.0125,-.615,.0092,[1,1,.98]),t.knot(n+.011,-.643,.0048,[1,1,.98])};if(u(1),!e)u(-1);else{t.satin(J([[.10700000000000001,-.648],[.091,-.626],[.067,-.617],[.043000000000000003,-.626],[.027000000000000003,-.648]],10),e=>.0035+.0045*Math.sin(Y*e),{w:.0065,color:c,lean:.2,vary:.02});for(let[e,n,r]of[[-.04,-.008,2.75],[-.033,.006,2.45],[-.022,.014,2.15]])t.add(.067+e+Math.cos(r)*.01,-.636+n+Math.sin(r)*.01,r,.024,.0058,c);i7(t,-.061,-.528,.03),i7(t,-.097,-.5740000000000001,.013)}for(let n of[-1,1])t.line(J(e?[[o,-.6900000000000001],[o+n*.006,-.708],[o+n*.028,-.722],[o+n*.05,-.714],[o+n*.063,-.6940000000000001]]:[[o,-.6900000000000001],[o+n*.004,-.706],[o+n*.018,-.716],[o+n*.034,-.71]],8),{w:.0062,len:.015,color:[.34,.13,.14]});return t},f7=()=>d7(!1),p7=()=>d7(!0),m7=(e,t,n,r)=>{let i=(e+t)/2,a=(t-e)/2,o=r-a*1.05;return nx([[e,n],[e,o],...Array.from({length:13},(e,t)=>{let n=Y-Y*t/12;return[i+Math.cos(n)*a,o+Math.sin(n)*a*(1+.16*Math.exp(-(((n-Z)*3)**2)))]}),[t,o],[t,n]])},h7=(e,t,n,r,i,a=3,o=dx)=>{let s=m7(t,n,r,i),c=(t+n)/2;e.fill(s,{dir:Z,w:.009,len:.04,vary:.03,color:(e,t)=>((e,t,n,r,i)=>K([1,.93,.62],[.94,.48,.14],G(0,i,Math.hypot(e-n,t-r))))(e,t,c,W(r,i,.35),(i-r)*.85)});for(let o=1;o<a;o++)e.line([[W(t,n,o/a),r],[W(t,n,o/a),i-.03]],{w:.0052,len:.02,color:[.42,.16,.1]});e.satin([...s.pts,s.pts[0]].slice(0,-1),.0085,{w:.0085,color:o,gloss:o===dx?.9:.1})},g7=()=>{let e=new ax(-1.14,-.84,.02,.72,51),t=-.55;e.when=(e,t)=>.04+.9*U((t+.84)/1.5);let n=[.36,.14,.09],r=[.66,.32,.16],i=[.96,.77,.52];C5(e,-.97,-.06,-.13000000000000006,.3,(e,t)=>K(i,[.86,.56,.42],.6*G(.05,.28,t)+.2*w8(e*14,t*14)));for(let n of[-.27,0,.27])h7(e,t+n-.072,t+n+.072,0,.225,3,r);C5(e,-.98,-.065,-.12000000000000005,-.022,e=>K(n,r,.5+.5*Math.sin(e*160)),{w:.009});for(let t=0;t<30;t++)e.line([[-.97+t*.029,-.02],[-.97+t*.029,.032]],{w:.0075,len:.022,color:r});w5(e,-.98,.036,-.12000000000000005,.036,.008,{color:r,gloss:.1}),C5(e,-.97,-.6,-.13000000000000006,-.08,(e,n)=>K([.46,.17,.13],[.82,.42,.22],Math.exp(-(((e-t)*3.2)**2))*G(-.1,-.5,n))),h7(e,-.645,-.45500000000000007,-.6,-.2,1),e.fill(f5([-.632,-.6],[-.632,-.34],[-.5950000000000001,-.36],[-.5950000000000001,-.6]),{dir:Z,w:.009,len:.04,color:n}),e.fill(f5([-.468,-.6],[-.468,-.34],[-.505,-.36],[-.505,-.6]),{dir:Z,w:.009,len:.04,color:n});for(let n of[-.265,.265])h7(e,t+n-.055,t+n+.055,-.47,-.24,2,r);for(let i of[-.4,-.16,.16,.4]){C5(e,t+i-.02,-.6,t+i+.02,-.12,e=>K(n,r,G(.02,0,Math.abs(e-t-i+.006))),{w:.0085});for(let[n,a]of[[-.585,.034],[-.15,.036],[-.125,.052]])w5(e,t+i-a,n,t+i+a,n,.012,{color:r,gloss:.15});w5(e,t+i-.024,-.36,t+i+.024,-.36,.008)}let a=(t,n,r,i,a,o)=>{let s=f5([t,r],[i,o],[a,o],[n,r]),c=Math.round((o-r)/.026);e.fill(s,{dir:Z,w:.012,len:.05,color:[.42,.12,.09]});for(let s=0;s<c;s++){let l=s/c,u=W(r,o,l)+.012,d=W(t,i,l),f=W(n,a,l),p=Math.round((f-d)/.03);for(let t=0;t<p;t++)e.add(d+(t+.5+s%2*.5)*(f-d)/(p+.5),u,Z+(t/p-.5)*.35,.034,.024,S8(K([.72,.24,.13],[.95,.47,.24],q(t,s+3)),.92+.15*l))}w5(e,i-.02,o+.006,a+.02,o+.006,.012,{color:[.5,.15,.1],gloss:.05})};a(-1.08,-.020000000000000018,.285,-.8800000000000001,-.22000000000000003,.545),a(-1.06,-.040000000000000036,-.135,-.98,-.12000000000000005,-.055),e.knot(t,.575,.02,X,.95),e.leaf(t,.59,Z,.07,.013,dx,.95),C5(e,-1.05,-.7,-.050000000000000044,-.6,(e,t)=>{let n=Math.floor((t+.7)/.034),r=(e*11+n%2*.5)%1;return Math.abs(r)<.07?[.22,.13,.2]:K([.36,.26,.34],[.58,.44,.48],q(Math.floor(e*11+n%2*.5),n))},{dir:0,len:.045});for(let t=0;t<3;t++)w5(e,-.68-t*.03,-.625-t*.03,-.42000000000000004+t*.03,-.625-t*.03,.014,{color:[.76,.6,.56],gloss:.03});T5(e,S5(-.9500000000000001,-.165,-.7100000000000001,-.165,.045,8),.03,[.1,.9]),T5(e,S5(-.7100000000000001,-.165,-.39,-.165,.05,8),.03,[.1,.9]),T5(e,S5(-.39,-.165,-.15000000000000002,-.165,.045,8),.03,[.1,.9]),t5(e,-.985,[[-.77,.075],[-.75,.06],[-.72,.045],[-.64,.045],[-.61,.06],[-.595,.062]],.9);for(let t=0;t<30;t++){let n=Y*q(t,71),r=.1*q(t,72);e.leaf(-.985+Math.cos(n)*r,-.59+Math.sin(n)*r*1.5,n,.045,.013,K(_5,v5,q(t,73)))}return t7(e,-.983,-.7,.026),e},_7=()=>{let e=new ax(-.02,-.84,1.14,.72,53);e.when=(e,t)=>.04+.9*U((t+.84)/1.5);let t=[.95,.66,.42],n=[1,.84,.62],r=[.68,.36,.24],i=[.05,.42,.44];C5(e,.12000000000000005,-.6,.98,.3,(e,i)=>K(K(t,n,w8(e*9,i*9)),r,.55*G(.3,.43,Math.abs(e-.55))+.25*G(0,.3,i)));let a=(t,n,r)=>{C5(e,.11000000000000004,t-n,.99,t+n,r,{w:.01,len:.04});for(let r of[-n,n])w5(e,.10500000000000004,t+r,.9950000000000001,t+r,.0065);for(let r=0;r<15;r++){let i=.13000000000000006+r*.06;if(e.knot(i,t,n*.62,r%2?[.98,.72,.16]:[.98,.95,.88],.1),e.sequin(i,t,n*.42,[.92,.96,1]),r<14)for(let a of[-1,1])e.add(i+.03,t+a*n*.3,Z+a*.6,n*.9,.01,r%3?[1,.88,.4]:[.4,.8,.66])}};a(.275,.03,o5),a(-.115,.03,i);for(let r=0;r<9;r++){let i=.15000000000000002+r*.1;e.fill(f5([i-.045,.31],[i-.045,.335],[i-.025,.335],[i-.025,.36],[i,.385],[i+.025,.36],[i+.025,.335],[i+.045,.335],[i+.045,.31]),{dir:Z,w:.009,len:.035,color:K(t,n,r%2)})}let o=(t,r,i,a)=>{for(let a of[-.8,-.27,.27,.8])e.line([[t+a*i,r],[t+a*i,r+i*.8]],{w:.011,len:.03,color:n});e.fill(vx([[t-i*1.12,r+i*.78],[t-+i,r+i*1.25],[t-i*.55,r+i*1.68],[t,r+i*1.9],[t+i*.55,r+i*1.68],[t+i*1,r+i*1.25],[t+i*1.12,r+i*.78]],8),{dir:e=>Z-(e-t)/i*.7,w:.0095,len:.045,gloss:.12,color:e=>K(S8(a,.6),K(a,[1,.85,.65],.35),.5+.5*Math.sin((e-t)/i*11))}),w5(e,t-i*1.2,r+i*.8,t+i*1.2,r+i*.8,.01),e.knot(t,r+i*2,i*.12,X,.95),e.leaf(t,r+i*2.05,Z,i*.45,i*.09,dx,.95)};o(.55,.375,.115,i),o(.21500000000000002,.365,.07,o5),o(.885,.365,.07,o5);let s=(t,i,a,o)=>{e.fill(vx([[t-a*1.25,i+o],[t-a*.7,i+o+a*.55],[t,i+o+a*.85],[t+a*.7,i+o+a*.55],[t+a*1.25,i+o]],8),{dir:e=>Z-(e-t)/a*.6,w:.0092,len:.04,color:e=>K(r,n,.5+.5*Math.sin((e-t)/a*12))}),h7(e,t-a,t+a,i+.03,i+o-.012,3),C5(e,t-a*1.15,i-.032,t+a*1.15,i+.032,(e,t)=>K(r,n,.5+.5*Math.sin(e*130)*Math.cos(t*130)),{w:.0085,len:.03}),e.fill(f5([t-+a,i-.034],[t+a*1,i-.034],[t+a*.3,i-.095],[t-a*.3,i-.095]),{dir:Z,w:.0088,len:.03,color:r}),w5(e,t-a*1.25,i+o,t+a*1.25,i+o,.008)};s(.275,.005,.066,.165),s(.55,.005,.082,.18),s(.8250000000000001,.005,.066,.165),e.satin(m7(.4,.7000000000000001,-.6,-.165).pts,.02,{w:.0095,lean:.1,color:e=>Math.sin(e*150)>0?i:n}),h7(e,.43200000000000005,.668,-.6,-.215,1);for(let t of[-1,1]){e.fill(f5([.55+t*.108,-.6],[.55+t*.108,-.34],[.55+t*.06,-.36],[.55+t*.06,-.6]),{dir:Z,w:.009,len:.04,color:[.1,.3,.34]});for(let n=0;n<4;n++)e.knot(.55+t*.084,-.56+n*.055,.008,X,.9);h7(e,.55+t*.3-.06,.55+t*.3+.06,-.5,-.255,3,i);for(let n=0;n<5;n++){let r=.55+t*.215,a=-.55+n*.075;e.knot(r,a,.01,n%2?o5:i),e.sequin(r,a+.036,.0085,[.92,.96,1])}}C5(e,.050000000000000044,-.7,1.05,-.6,(e,n)=>K(r,t,q(Math.floor(e*14+(n>-.65?.5:0)),n>-.65?1:2)),{dir:0,len:.045});for(let t=0;t<3;t++)w5(e,.39-t*.03,-.625-t*.03,.7100000000000001+t*.03,-.625-t*.03,.014,{color:n,gloss:.03});for(let[t,n,r]of[[.965,-.735,.06],[1.045,-.75,.044],[.985,-.645,.036]]){e.fill(vx(ex(t,n,r,r*.86,0,14),4),{dir:0,w:.0088,len:.04,color:e=>K([.9,.46,.26],[.46,.16,.12],G(-r,r,e-t))}),w5(e,t-r*.55,n+r*.88,t+r*.55,n+r*.88,.009,{color:[.95,.6,.38],gloss:.05});for(let i=-2;i<=2;i++)e.knot(t+i*r*.34,n+r*.15,r*.11,p5)}return e},v7=()=>{let e=new ax(-1.14,-1.02,1.14,.66,57);e.when=(e,t)=>t<-.5?.05+.45*Math.min(1,Math.abs(e)):.55+.4*(e+1.1)/2.2;let t=(e,t)=>[0+Math.cos(e)*t,-.86+Math.sin(e)*t*.34];for(let[n,r,i]of[[.3,.013,p5],[.235,.024,[.98,.4,.14]],[.165,.026,o5],[.1,.026,g5],[.045,.03,[.1,.55,.5]]])e.satin([...Array(41)].map((e,r)=>t(r/40*2*Y,n)),r*.55,{w:.0092,lean:.4,color:i});for(let n=0;n<16;n++){let r=n/16*2*Y,[i,a]=t(r,.345);e.leaf(i,a,Math.atan2(Math.sin(r)*.34,Math.cos(r)),.055,.017,n%2?[.98,.52,.6]:g5),e.knot(...t(r,.268),.0075,p5)}for(let t of[-1,1])for(let n=0;n<6;n++)t7(e,t*(.42+n*.125),-.845-n%2*.022+.01*n,.04);T5(e,S5(-.24,.55,.24,.5,.2,24),.042,[.1,.1,.9,.9]);for(let[t,n]of[[-.12,.375],[0,.32],[.12,.355]]){for(let r of[-1,0,1])e.leaf(t,n-.015,-Z+r*.42,.095,.018,K([.16,.42,.2],[.5,.68,.28],.5+r*.3));e.marigold(t,n-.015,.03,.3)}return e},y7=[[.225,-.36,.06,.15,.075,.043],[.345,-.28,.066,.318,.3,.048],[.478,-.25,.068,.488,.395,.049],[.61,-.3,.067,.655,.275,.048],[.665,-.72,.088,.865,-.265,.052]],b7=(e,t)=>{let n=9;for(let r=0;r<4;r++)n=Math.min(n,y5(e,t,y7[r]));return x5(x5(x5(y5(e,t,[.44,-.9,.205,.42,-.5,.232]),y5(e,t,[.43,-1,.165,.43,-1.7,.15]),.1),n,.03),y5(e,t,y7[4]),.055)},x7=rx([-.96,-1.52,.96,.46],(e,t)=>b7(Math.abs(e),t)<0),S7=[-.655,-.702],C7=[.425,-.585],w7=()=>{let e=new ax(-.98,-1.52,.98,.48,61);e.when=(e,t)=>.04+.9*U((t+1.5)/1.95),e.fill(x7,{dir:(e,t)=>{let n=Math.sign(e)||1,r=Math.abs(e),i=9,a=Z;for(let e of y7){let n=y5(r,t,e);n<i&&(i=n,a=Math.atan2(e[4]-e[1],e[3]-e[0]))}return a=yx(a,Z,G(-.005,.06,i)),n>0?a:Y-a},frame:Z,w:.0108,len:.062,vary:.035,color:(e,t)=>{let n=Math.abs(e),r=-b7(n,t),i=K([.62,.32,.24],[.96,.7,.53],G(0,.055,r));i=K(i,[.99,.78,.62],.5*G(.05,.13,r)+.15*w8(e*14,t*14));for(let e=0;e<4;e++){let r=b5(n,t,y7[e]);if(y5(n,t,y7[e])<0&&r>0)for(let e of[.03,.38,.7])i=K(i,[.72,.38,.29],.55*Math.exp(-(((r-e)*60)**2)))}return K(i,[.7,.36,.28],.35*G(.1,.02,Math.hypot((n-.62)*.8,t+.78)-.1)*G(.02,.1,Math.hypot((n-.62)*.8,t+.78)))}});for(let t of[-1,1])for(let n=0;n<13;n++){let r=-1.135-n*.031,i=n%6==0;e.satin(Array.from({length:13},(e,n)=>{let i=n/6-1;return[t*.43+i*.168,r-.03*(1-i*i)]}),i?.0155:.0118,{w:.0088,lean:.12,gloss:i?.95:.55,color:e=>{let t=Math.exp(-(((e-.32)*7)**2));return i?K(fx,[1,.88,.55],.35+.65*t):K([.01,.24,.14],[.45,.92,.58],.18+.7*t)}})}return e},T7=()=>{let e=new ax(-.98,-1.52,.98,.48,63),t=[.33,.055,.045],n=[.5,.12,.06];e.when=(e,t)=>.04+.92*U(Math.hypot(Math.abs(e)-C7[0],t-C7[1])/1.08);let r=e.add.bind(e);e.add=(e,t,...n)=>{b7(Math.abs(e),t)<-.007&&r(e,t,...n)};let i=(n,r=.0088)=>e.line(n,{w:r,len:.026,color:t,vary:.08}),a=(n,r,i=.0068)=>e.knot(n,r,i,t),o=(r,i,a,o,s)=>e.leaf(r,i,a,o,s,K(t,n,.3),0),s=(e,t,n,r=40)=>Array.from({length:r+1},(i,a)=>[e+Math.cos(a/r*2*Y)*n,t+Math.sin(a/r*2*Y)*n]),c=(e,t,n,r,s=1)=>{let c=[];for(let i=0;i<=34;i++){let a=i/34,o=n*(.16+.84*a**.75),l=r+s*a*1.55*2*Y;c.push([e+Math.cos(l)*o,t+Math.sin(l)*o])}i(c);let l=c[c.length-1];for(let i=0;i<9;i++){let o=r+s*(.62+i/9*.9)*2*Y;a(e+Math.cos(o)*n*1.22,t+Math.sin(o)*n*1.22,.0056)}o(l[0],l[1],r+s*1.55*2*Y+s*1.2,n*.8,n*.17)};for(let r of[-1,1]){let l=r*C7[0],u=C7[1],d=e=>r*e,f=e=>r>0?e:Y-e;a(l,u,.026);for(let e=0;e<8;e++){let t=e/8*2*Y;o(l+Math.cos(t)*.036,u+Math.sin(t)*.036,t,.05,.0125)}if(i(s(l,u,.096)),i(s(l,u,.106),.006),r>0)for(let e=0;e<14;e++){let t=e/14*2*Y,n=[];for(let e=-5;e<=5;e++){let r=t+e/5*Y/14,i=.108+.034*Math.sqrt(1-(e/5)**2);n.push([l+Math.cos(r)*i,u+Math.sin(r)*i])}i(n,.0075),a(l+Math.cos(t)*.122,u+Math.sin(t)*.122,.006)}else for(let e=0;e<12;e++){let t=e/12*2*Y;for(let e of[-1,1])i([[l+Math.cos(t)*.108,u+Math.sin(t)*.108],[l+Math.cos(t+e*.16)*.13,u+Math.sin(t+e*.16)*.13],[l+Math.cos(t)*.156,u+Math.sin(t)*.156]],.0072);a(l+Math.cos(t)*.131,u+Math.sin(t)*.131,.0062),a(l+Math.cos(t+.26)*.14,u+Math.sin(t+.26)*.14,.0055)}i(s(l,u,.166));for(let e=0;e<18;e++){let t=(e+.5)/18*2*Y;o(l+Math.cos(t)*.172,u+Math.sin(t)*.172,t,.046,.012),a(l+Math.cos(t+Y/18)*.186,u+Math.sin(t+Y/18)*.186,.0058)}for(let s=0;s<5;s++){let c=y7[s],l=f(Math.atan2(c[4]-c[1],c[3]-c[0])),u=(e,t)=>{let n=W(c[2],c[5],e),r=c[3]-c[0],i=c[4]-c[1],a=Math.hypot(r,i);return[d(c[0]+r*e-i/a*t*n),c[1]+i*e+r/a*t*n]},p=Math.hypot(c[3]-c[0],c[4]-c[1]),m=rx([Math.min(d(c[3])-.09,d(c[3])+.09),c[4]-.2,Math.max(d(c[3])-.09,d(c[3])+.09),c[4]+.08],(e,t)=>y5(Math.abs(e),t,c)<-.006&&b5(Math.abs(e),t,c)>.78);e.fill(m,{dir:l,w:.0095,len:.036,color:(e,r)=>K(t,n,.5*w8(e*40,r*40)),under:1});let h=(e,t=.0085)=>i([-1,-.5,0,.5,1].map(t=>u(e+.014*(1-t*t),t*.96)),t);if(h(.755),h(.725,.0062),s<4){for(let e=-2;e<=2;e++)a(...u(.695,e*.36),.0055);h(.665,.0062)}let g=s===4?.3:.1,_=s===4?.7:.64;if((s+(r>0?0:1))%2){let e=[];for(let t=0;t<=30;t++){let n=W(g,_,t/30);e.push(u(n,.42*Math.sin(t/30*3*Y)))}i(e);for(let e=0;e<6;e++){let t=W(g,_,(e+.5)/6),n=e%2?1:-1;o(...u(t,-n*.1),l+n*.9,.04,.01),a(...u(t,n*.62),.0055)}}else for(let e=0;e<4;e++){let t=W(g,_,(e+.5)/4),n=(_-g)/4*.5;i([u(t-n,0),u(t,.62),u(t+n,0),u(t,-.62),u(t-n,0)],.0072),a(...u(t,0),.0085),a(...u(t+n,.62),.005),a(...u(t+n,-.62),.005)}if(s<4&&(h(.06,.0065),o(...u(-.1,0),f(Z),.05,.012)),p<0)return e}r>0&&c(d(.625),-.64,.046,.4,r),c(d(.245),-.79,.042,r>0?2.4:Y-2.4,-r),c(d(.59),-.845,.036,r>0?5.2:Y-5.2,r),i(J([...r>0?[[d(.6),-.7]]:[],[d(.67),-.6],[d(.72),-.52],[d(.73),-.46]],8));for(let e=r>0?0:2;e<4;e++){let t=-.68+e*.055;o(d(.625+e*.032),t,f(e%2?.1:2),.042,.01)}for(let e of[-.985,-.997,-1.085,-1.097])i([[d(.24),e+.012],[d(.43),e-.004],[d(.63),e+.012]],.0075);for(let e=0;e<12;e++){let t=.25+e*.033;i([[d(t),-1.075],[d(t+.033),-1.005]],.006),i([[d(t+.033),-1.075],[d(t),-1.005]],.006),a(d(t+.0165),-1.017,.005),a(d(t+.0165),-1.063,.005)}for(let e=0;e<9;e++)o(d(.255+e*.044),-.976,Z,.04,.012);o(d(.415),-.925,Z+.5,.07,.017),o(d(.415),-.925,Z-.5,.07,.017),o(d(.415),-.93,Z,.095,.017),a(d(.375),-.905,.007),a(d(.455),-.905,.007)}let[l,u]=S7;return i([[l-.04,u-.052],[l-.018,u+.004],[l,u+.056]],.0105),i([[l+.04,u-.052],[l+.018,u+.004],[l,u+.056]],.0105),i([[l-.024,u-.012],[l+.024,u-.012]],.0095),a(l-.052,u-.052,.007),a(l+.052,u-.052,.007),o(l,u+.06,Z,.03,.009),e},E7=()=>{let e=new ax(-1.14,-1.52,1.14,-.95,65);e.when=e=>.1+.8*Math.abs(e);for(let t of[-1,1])for(let n=0;n<26;n++){let r=t*(.66+.46*q(n,1)),i=-1.5+.36*q(n,2)*(.4+Math.abs(r)-.4);e.leaf(r,i,Z-t*.4+(q(n,3)-.5)*1.6,.12,.026,K([.05,.24,.14],[.4,.62,.26],q(n,4)))}for(let t of[-1,1])for(let n=0;n<15;n++)r7(e,t*(.7+.42*q(n,5)),-1.46+.26*q(n,6),.048+.018*q(n,7),n);for(let t=0;t<16;t++)r7(e,-.1+.2*q(t,8),-1.48+.26*q(t,9),.045,t+1);return e},e9=[.96,.66,.05],t9=[1,.86,.3],n9=[.76,.4,.03],r9=()=>{let e=new ax(-.98,-1.42,.98,-.44,71);e.when=(e,t)=>.04+.9*U((t+1.42)/1),t5(e,0,[[-1.36,.34],[-1.335,.36],[-1.31,.3],[-1.28,.27],[-1.25,.36],[-1.18,.55],[-1.08,.69],[-.96,.755],[-.86,.735],[-.8,.7],[-.775,.76]]);let t=-.735;e.fill(vx(ex(0,t,.755,.118,0,36),3),{dir:(e,n)=>Math.atan2((n-t)*6.4*6.4,e)+Z+.2,frame:0,w:.0115,len:.075,color:(e,n)=>{let r=Math.hypot(e,(n-t)*6.4);return K(K(t9,e9,.5+.5*Math.sin(r*26+Math.atan2(n-t,e)*2)),n9,G(.5,.76,r)*.7)},gloss:.08}),e.satin(((e,n=60)=>Array.from({length:n+1},(r,i)=>[Math.cos(i/n*2*Y)*e,t+Math.sin(i/n*2*Y)*e*.125/.8]))(.795),e=>.02+.008*Math.sin(e*2*Y+Y),{w:.0105,lean:.1,gloss:.95,color:e=>K(fx,[1,.88,.56],.35+.65*(.5+.5*Math.sin(e*4*Y+.8))**2)});for(let[t,n]of[[-.905,.735],[-1.075,.675]])e.line(Array.from({length:21},(e,r)=>{let i=r/10-1;return[i*n,t-.055*(1-i*i)]}),{w:.0095,color:X,gloss:1});for(let t=-6;t<=6;t++){let n=t/6.6,r=Math.sin(n*1.35)*.74,i=-.985-.055*(1-n*n),a=Math.cos(n*1.25);if(t%2)e.leaf(r,i-.045,Z,.085,.02*a+.004,[.62,.12,.1],.4),e.knot(r,i-.045,.01,X,.95);else{for(let t=0;t<6;t++)e.add(r+Math.cos(t*Y/3)*.022*a,i+Math.sin(t*Y/3)*.024,t*Y/3,.034,.013,[.66,.15,.1],.4);e.knot(r,i,.012,X,.95)}}for(let t of[-1,1]){let n=J([[t*.7,-.9],[t*.82,-.86],[t*.9,-.94],[t*.86,-1.05],[t*.72,-1.02]],12);e.satin(n,.02,{w:.01,color:e=>K(fx,X,.4+.6*Math.sin(e*Y)),gloss:.95}),e.knot(t*.715,-.905,.026,X,.95)}let n=E8(12);for(let r=0;r<17;r++){let i=r/17*2*Y+n(),a=.3+.36*n(),o=Math.cos(i)*a,s=t+Math.sin(i)*a*.15;r%4==3?e.bract(o,s,.045,.3,n()*6):e.marigold(o,s,.045+.018*n(),n())}for(let t=0;t<9;t++){let r=(t%2?1:-1)*(.62+.3*n()),i=-1.34+.07*n();e.marigold(r,i,.046+.02*n(),n()),t%3==0&&e.leaf(r,i,n()*6,.12,.026,K(_5,v5,n()))}return e},i9=()=>{let e=new ax(-1.12,-.8,1.12,.94,73);e.when=(e,t)=>.03+.9*U(Math.hypot(e*.8,t+.8)/1.65);let t=E8(33),n=(t,n,r,i)=>{for(let a=0;a<6;a++)e.leaf(t,n,i+a*Y/3,r,r*.36,a%2?[1,.99,.94]:[.94,.92,.84]);e.knot(t,n,r*.24,[.98,.84,.4])},r=(n,r,i,a)=>{let o=[[.96,.36,.04],[.99,.56,.04],[.86,.2,.06]][Math.floor(t()*3)];e.leaf(n-Math.cos(a)*i,r-Math.sin(a)*i,a,i*2,i*.55,o),e.leaf(n-Math.cos(a)*i*.5,r-Math.sin(a)*i*.5,a,i*1.1,i*.18,K(o,[1,.9,.5],.6))},i=[],a=(e,t,n)=>i.every(([r,i,a])=>Math.hypot(r-e,i-t)>(a+n)*1),o=[];for(let e=0;e<3800;e++){let e=t()*2-1,n=Math.sqrt(2*(.3+1.34*t()**.8)*Math.sqrt(1-e*e*.6)),r=n*(1+.36*Math.abs(e)),s=r*(.55+.45*t()),c=e*.5+e*(.24+.4*t())*s/r,l=-.8+n*s-s*s/2,u=U((l+.6)/1.28);if(l<-.56||l>.7||Math.abs(c)>1.04||t()<u*.72)continue;let d=t()+u*.22,f=d<.46?0:d<.66?1:d<.82?2:3,p=[.088,.052,.038,.026][f]*W(1.1,.52,u)*(.85+.3*t());a(c,l,p)&&(i.push([c,l,p]),o.push([c,l,p,f]))}for(let[i,a,s,c]of o)c===0?e.marigold(i,a,s,[.02,.45,.95][Math.floor(t()*3)]):c===1?n(i,a,s,t()*6):c===2?e.bract(i,a,s,t(),t()*6):r(i,a,s,t()*6);for(let n=0;n<420;n++){let n=Z+(t()+t()-1)*1.4,r=.35+1.25*Math.sqrt(t()),i=Math.cos(n)*r*.85,o=-.76+Math.sin(n)*r;o<.76&&Math.abs(i)<1.08&&a(i,o,.008)&&e.add(i,o,t()*6,.006+.009*t()*t(),.006+.005*t(),K([.9,.46,.01],[1,.7,.1],t()),0,1)}for(let r=0;r<2;r++)for(let i=0;i<13-r;i++){let a=(i-(12-r)/2)*.104,o=-.665+r*.075-a*a*.1+(t()-.5)*.016;e.marigold(a,o,.072+.01*t(),[.02,.95,.45,.02,.6][(i*2+r)%5]),(i+r)%3==1&&n(a+.05,o+.035,.04,t()*6)}return e},a9=()=>{let e=new ax(-1.14,-2.3,1.14,.06,75);return e.when=(e,t)=>.04+.9*U(-t/2.3),[[-1.06,-2.12],[-.97,-1.72],[-.885,-1.18],[-.8,-.62],[.8,-.7],[.885,-1.28],[.97,-1.84],[1.06,-2.12]].forEach(([t,n],r)=>{T5(e,[[t,.05],[t+.006,n*.5],[t,n]],.05,r%2?[.95,.95,.95,.95,-1]:[.08,.08,.08,.5,.9]),E5(e,t,n-.03,r%2?o5:[.98,.7,.1]),e.leaf(t,n-.01,-Z-.6,.07,.015,v5),e.leaf(t,n-.01,-Z+.6,.07,.015,_5)}),e},o9=[-.215,-.4,.375],s9=[.25,-.365,.315],c9=()=>{let e=new ax(-1.04,-1.34,1.04,.64,81);e.when=(e,t)=>{let n=Math.atan2(e,-(t+.38));return .05+.88*Math.abs(n)/Y};let t=E8(17),n=(e,t)=>[0+Math.cos(e)*.815*t,-.38+Math.sin(e)*.8*t];e.line(Array.from({length:80},(e,t)=>n(Z+.32+t/79*(2*Y-.64),1)),{w:.012,len:.04,color:[.3,.2,.1]});for(let t=0;t<130;t++){let r=Z+.3+q(t,1)*(2*Y-.6),[i,a]=n(r,.9+.2*q(t,2));e.leaf(i,a,r+(q(t,3)-.5)*2.4+(q(t,4)>.5?0:Y),.1+.05*q(t,5),.021,K([.06,.28,.2],[.46,.62,.34],q(t,6)))}for(let r=0;r<34;r++){let[i,a]=n(Z+.34+(r+.4*t())/34*(2*Y-.68),.95+.11*t());l9(e,i,a,.046+.034*Math.abs(Math.sin((r+.5)/34*Y)),r%5==0?[[.98,.9,.8],[.94,.66,.56]]:r%3==0?[[.98,.6,.58],[.74,.16,.3]]:[[.9,.2,.36],[.44,.02,.16]])}for(let r=0;r<70;r++){let[r,i]=n(Z+.3+t()*(2*Y-.6),.86+.28*t());for(let n=0;n<3;n++)e.knot(r+(t()-.5)*.024,i+(t()-.5)*.024,.0085,[1,.97,.9])}return e},l9=(e,t,n,r,[i,a])=>{e.knot(t,n,r,S8(a,.7));for(let o=0;o<4;o++){let s=o/3,c=r*W(.78,.16,s),l=Math.round(W(9,3,s)),u=e.r()*6.3;for(let o=0;o<l;o++){let d=u+o/l*2*Y;for(let o=-1;o<=1;o++)e.add(t+Math.cos(d+o*.16)*(c+o*o*-.04*r),n+Math.sin(d+o*.16)*(c-o*o*.04*r),d+Z+.35,r*W(.62,.34,s),r*.17,S8(K(i,a,U(s*.7+.25*(o+1)/2+.15*e.r())),.92+.16*e.r()),.08)}}},u9=()=>{let e=new ax(-.72,-.86,.72,.28,83);e.when=(e,t)=>.05+.85*U((e+.7)/1.4);let t=([e,t,n],r,i)=>Array.from({length:91},(a,o)=>{let s=W(r,i,o/90);return[e+Math.cos(s)*n,t+Math.sin(s)*n]}),n=(e,t=0)=>K(K([.42,.19,.05],dx,U(t+.65+.4*Math.sin(e-.6))),[1,.93,.66],Math.max(0,Math.sin(e-.75))**9*.95+.7*Math.max(0,Math.sin(e+2.2))**14),r=(r,i,a,o,s)=>{let[c,l,u]=r,d=e=>W(a,o,e),f=e=>[c,l,u+e];e.satin(t(f(-i*.95),a,o),i*.42,{w:.0088,lean:.05,gloss:.9,color:e=>S8(n(d(e)+Y),.62)}),e.satin(t(f(0),a,o),i*.72,{w:.0092,lean:.05,gloss:.95,color:e=>n(d(e))});for(let n of[-i*.7,i*.72])e.line(t(f(n),a,o),{w:.0085,len:.03,color:e=>K(X,[1,.96,.78],.5+.5*Math.sin(d(e)*2)),gloss:1});s?.(a,o)},i=(t,n)=>{let[r,i,a]=o9,o=Math.round(Math.abs(n-t)*9);for(let s=0;s<o;s++){let c=W(t,n,(s+.5)/o),l=r+Math.cos(c)*a,u=i+Math.sin(c)*a;if(s%3==0)for(let t=0;t<4;t++)e.add(l+Math.cos(c+t*Z)*.011,u+Math.sin(c+t*Z)*.011,c+t*Z,.018,.009,[.54,.22,.06],.8);else e.leaf(l-Math.cos(c)*.008,u-Math.sin(c)*.008,c+Z+(s%2?.7:-.7),.03,.0075,[.56,.24,.07],.8)}},[a,o,s]=o9,[c,l,u]=s9,d=Math.hypot(c-a,l-o),f=Math.atan2(l-o,c-a),p=Math.acos((d*d+s*s-u*u)/(2*d*s));r(o9,.044,.9,.9+2*Y,i),r(s9,.034,1.4,1.4+2*Y),r(o9,.044,f+p-.24,f+p+.24,i);let m=1.02,h=c+Math.cos(m)*(u+.1),g=l+Math.sin(m)*(u+.1);for(let t of[-1,1])for(let n=0;n<6;n++){let r=m+t*(.3+n*.105),i=.0165-n*.0012;e.knot(c+Math.cos(r)*u,l+Math.sin(r)*u,i*1.3,fx,.9),e.sequin(c+Math.cos(r)*u,l+Math.sin(r)*u,i,[.93,.97,1])}let _=.128,v=(e,t)=>[h+Math.cos(e+m)*t,g+Math.sin(e+m)*t];for(let t=0;t<6;t++){let n=Y+(t-2.5)*.36;e.line([[c+Math.cos(m)*u,l+Math.sin(m)*u],v(n,_*.98)],{w:.016,len:.03,color:X,gloss:1})}let y=[[.99,1,1],[.7,.84,.94],[.88,.94,.99],[.48,.64,.82],[.96,.9,.96],[.62,.78,.9]];for(let t=0;t<16;t++){let n=t/16*2*Y,r=(t+1)/16*2*Y,i=(n+r)/2;e.fill(f5(v(n,_),v(r,_),v(r,_*.6),v(n,_*.6)),{dir:i+m,w:.0076,len:.034,wob:.02,color:y[t*5%6],gloss:.2,vary:.02})}for(let t=0;t<8;t++){let n=t/8*2*Y,r=(t+1)/8*2*Y;e.fill(f5(v(n,_*.62),v(r,_*.62),v((n+r)/2,_*.3)),{dir:(n+r)/2+m+Z,w:.0074,len:.03,wob:.02,color:y[(t*3+1)%6],gloss:.2,vary:.02})}e.fill(f5(...Array.from({length:8},(e,t)=>v((t+.5)/8*2*Y,_*.42))),{dir:.5,w:.0076,len:.04,wob:.01,color:e=>K([1,1,1],[.8,.91,.98],G(h-.04,h+.05,e)),gloss:.2,vary:.02}),e.line(Array.from({length:41},(e,t)=>v(t/40*2*Y,_)),{w:.0065,len:.02,color:[1,1,1]});for(let t=0;t<6;t++){let[n,r]=v(t/6*2*Y+.5,_);e.knot(n,r,.017,X,1)}return e},d9=.16,f9=[0,-.86],p9=(e,t)=>[f9[0]+e*Math.cos(d9)-t*Math.sin(d9),f9[1]+e*Math.sin(d9)+t*Math.cos(d9)],m9=()=>{let e=new ax(-1.14,-1.24,1.14,1.1,91);e.when=(e,t)=>.03+.92*U(Math.hypot(e,t+.86)/1.95);let t=(t,n,r,i,a,o,s,c)=>{let l=e=>{let o=.16+(n-.16)*e,s=r*Math.sin(e*i*2*Y+a)*e**.75;return[Math.cos(t)*o-Math.sin(t)*s,-.82+Math.sin(t)*o+Math.cos(t)*s]},u=Array.from({length:261},(e,t)=>l(t/260)),d=e=>o*Math.sin(Y*U(.1+e*.88))**.6,f=e=>a+e*i*2*Y+.5,p=e=>Math.cos(f(e));e.satin(u,e=>Math.max(.006,d(e)*Math.abs(p(e))),{w:.0105,lean:.42,vary:.05,gloss:.3,color:e=>{let t=p(e),n=t>0?s:c;return K(S8(n,.6),n,G(.05,.75,Math.abs(t))*(.8+.2*Math.sin(f(e)*2+1)))}});for(let t of[-1,1]){let n=u.map(([e,n],r)=>{let[i,a]=[u[Math.max(0,r-1)],u[Math.min(260,r+1)]],o=Math.hypot(a[0]-i[0],a[1]-i[1])||1,s=t*d(r/260)*p(r/260)*.95;return[e-(a[1]-i[1])/o*s,n+(a[0]-i[0])/o*s]});e.satin(n,.0078,{w:.0086,color:_x,gloss:.95})}for(let t=12;t<250;t+=9){let n=t/260,r=p(n);if(Math.abs(r)<.45)continue;let[i,a]=u[t],o=Math.atan2(u[t+1][1]-a,u[t+1][0]-i);for(let t of[-.45,.45])e.leaf(i-Math.sin(o)*t*d(n)*r,a+Math.cos(o)*t*d(n)*r,o+Z,.022,.0065,X,.95)}};t(2.8,1.3,.17,1.05,.3,.088,[1,.72,.14],[.9,.34,.06]),t(.34,1.3,-.17,1.05,.3,.088,[.16,.74,.66],[.02,.36,.44]),t(2.16,1.66,.2,1.2,.9,.1,[.98,.26,.48],[.62,.02,.28]),t(.98,1.66,-.2,1.2,.9,.1,[.7,.4,.92],[.34,.12,.6]),t(1.57,1.58,.15,1.2,2.2,.092,[1,.46,.2],[.84,.1,.12]);let n=E8(8);for(let t=0;t<230;t++){let r=Z+(n()-.5)*3.5,i=.42+1.45*n(),a=Math.cos(r)*i*.74,o=-.86+Math.sin(r)*i;Math.abs(a)>1.08||o>1.06||(t%4==0?i7(e,a,o,.016+.014*n(),[[1,.86,.5],[1,.62,.72],[.62,.92,.88]][t%3]):e.sequin(a,o,.005+.007*n(),[X,[1,.6,.7],[.6,.95,.9],[.86,.72,1]][t%4]))}return e},h9=()=>{let e=new ax(-.8,-1.4,.82,-.34,93);e.when=(e,t)=>.04+.9*U((e+.8)/1.6);let t=p9,n=e=>.268-.075*(e/.48)**2,r=(e,n,r,i=40)=>Array.from({length:i+1},(a,o)=>t(...e(W(n,r,o/i))));for(let[t,n,r]of[[[-.66,-1.3],[.6,-.42],o5],[[.66,-1.3],[-.6,-.42],[.04,.46,.48]]]){e.satin([t,n],.024,{w:.01,lean:.5,gloss:.4,color:e=>Math.sin(e*70)>.35?X:Math.sin(e*70)<-.6?[1,.94,.84]:r});for(let[i,a]of[t,n])e.knot(i,a,.032,X,.95),E5(e,i,a-.02,r,1.1)}let i=nx([...r(e=>[e,n(e)],-.48,.48),...r(e=>[e,-n(e)],.48,-.48)]),a=(e,t)=>{let n=e-f9[0],r=t-f9[1];return[n*Math.cos(d9)+r*Math.sin(d9),-n*Math.sin(d9)+r*Math.cos(d9)]};e.fill(i,{dir:d9,w:.0115,len:.075,gloss:.16,vary:.05,color:(e,t)=>{let[r,i]=a(e,t),o=i/n(r);return K(K([.3,.02,.07],[.82,.12,.18],G(-1,.35,o)),[1,.62,.42],.55*Math.exp(-(((o-.48)*5)**2)))}});for(let i of[-.17,.17]){for(let[t,a,o,s]of[[0,.03,[.03,.36,.38],.2],[-.036,.0085,X,.95],[.036,.0085,X,.95]])e.satin(r(e=>[i+t+.03*(1-e*e)*Math.sign(i)*.8,e*n(i)],-.99,.99),a,{w:.0095,lean:.1,color:o,gloss:s});for(let r=-4;r<=4;r++){let a=r/4.6;e.sequin(...t(i+.03*(1-a*a)*Math.sign(i)*.8,a*n(i)),.012,[1,.9,.66])}}for(let n=-3;n<=3;n++){let r=n/3.7,[i,a]=t(0,r*.262);for(let t=0;t<6;t++)e.add(i+Math.cos(t*Y/3)*.018,a+Math.sin(t*Y/3)*.018*Math.cos(r),t*Y/3,.028,.012,n%2?X:[1,.62,.3],.5);e.knot(i,a,.009,p5)}let o=[];for(let e=0;e<=18;e++){let r=W(-.96,.96,e/18),i=e%2?.465:-.465;o.push(t(i,r*n(i)))}for(let t=0;t<o.length-1;t++)e.line([o[t],o[t+1]],{w:.01,len:.03,color:[.36,.14,.1]}),e.line([o[t],o[t+1]].map(([e,t])=>[e-.002,t+.004]),{w:.0078,len:.028,color:[1,.9,.72],gloss:.1});for(let t of[-1,1]){let n=t>0?.074:.04,i=e=>r(r=>[t*.48+Math.cos(r)*n*e,Math.sin(r)*.206*e],0,2*Y);e.fill(nx(i(1)),{dir:d9+Z,w:.0098,len:.05,color:(e,r)=>{let[i,o]=a(e,r),s=Math.hypot((i-t*.48)/n,o/.206);return s<.42?K([.1,.04,.08],[.34,.16,.18],G(.05,.4,s)):s<.5?[.6,.36,.26]:K([.99,.9,.74],[.86,.64,.48],G(.55,1,s))}}),e.satin(i(1.05),.021,{w:.0098,lean:.4,gloss:.5,color:e=>Math.sin(e*100)>0?o5:X})}let s=J([t(-.44,.2),[-.36,-.52],[0,-.43],[.36,-.42],t(.42,.21)],14);e.satin(s,.027,{w:.01,lean:.25,gloss:.3,color:e=>Math.sin(e*90)>.2?[.98,.7,.16]:o5});for(let t of[-1,1])e.line(tx(s,.02).map(([e,n,r])=>[e+Math.cos(r+Z)*t*.027,n+Math.sin(r+Z)*t*.027]),{w:.0075,color:X,gloss:1});for(let[r,i]of[[-.4,h5],[-.3,o5],[.3,[.06,.52,.52]],[.4,h5]]){let[a,o]=t(r,-n(r));E5(e,a,o-.012,i,1.25)}return e},g9=()=>{let e=new ax(-1.16,-1.02,1.16,.05,95);e.when=e=>.05+.9*(e+1.16)/2.32;let t=[[1,.86,.46],[1,.5,.42],[.98,.42,.68],[.5,.9,.84],[1,.72,.26]],n=0;for(let[r,i,a,o,s]of[[-1.15,-.16,.1,-.02,.1],[-.1,-.02,1.15,-.16,.1],[-1.15,-.62,-.66,-.02,.16],[.66,-.02,1.15,-.62,.16],[-1.15,-.94,-.8,-.3,.1],[.8,-.3,1.15,-.94,.1]]){let c=S5(r,i,a,o,s,24);e.line(c,{w:.0065,len:.03,color:[.42,.26,.38]}),tx(c,.082).forEach(([r,i],a)=>{let o=t[(n+a)%5];e.line([[r,i],[r,i-.02]],{w:.0085,len:.014,color:X,gloss:.8});for(let t=-2;t<=2;t++)e.add(r+t*.005,i-.042,Z-t*.1,.046-Math.abs(t)*.009,.008,K([1,.98,.84],o,.2+Math.abs(t)*.36),.1);e.sequin(r,i-.042,.008,[1,.97,.86]),e.flames.push([r,i-.042,.8,o])}),n+=3}return e},_9=()=>{let e=new ax(-1.2,-.76,1.2,1.22,101);e.when=(e,t)=>.04+.9*U(Math.hypot(e,t- -.1)/1.5);for(let t=0;t<64;t++){let n=t/64*2*Y,r=t%2,i=r?1.42:.96,a=r?.017:.01;e.satin([[0+Math.cos(n)*.5,-.1+Math.sin(n)*.5],[0+Math.cos(n)*i,-.1+Math.sin(n)*i]],e=>a*(.4+1.6*e),{w:.0115,lean:.5,gloss:r?.35:.7,vary:.05,color:e=>r?K([1,.74,.42],[.99,.86,.66],e):K([.98,.6,.34],[1,.82,.6],e)})}for(let t=.46;t>.01;t-=.0125){let n=t/.46,r=Math.max(5,Math.round(t*6.283/.042));for(let i=0;i<r;i++){let a=t*40+i/r*2*Y;e.add(0+Math.cos(a)*t,-.1+Math.sin(a)*t,a+Z,.049,.016,K([1,.95,.7],[1,.66,.3],n**1.6),.25)}}return e},v9=()=>{let e=new ax(-1.14,-1.44,1.14,1.08,103);e.when=(e,t)=>.03+.93*U((t+1.44)/2.5);let t=E8(21);for(let[t,n,r,i]of[[-1.42,-1.28,1.12,[.56,.05,.16]],[-1.28,-1.17,.96,[.74,.1,.2]]])C5(e,-r,t,r,n,(e,r)=>K(S8(i,.7),i,G(t,n,r)),{dir:0,w:.0125,len:.07}),w5(e,-r,n,r,n,.014);for(let t=-11;t<=11;t++)Tx(e,t*.098,-1.385,.052,[1,.86,.62],[.98,.56,.36],5),Math.abs(t)<10&&(e.knot(t*.098,-1.228,.0105,p5),e.leaf(t*.098+.049,-1.25,Z,.045,.012,dx,.95));let n=(t,n,r,i,a)=>{C5(e,t-i,n,t+i,r,(e,n)=>{let r=(e-t)/i,a=Math.sin((+n+r*.05)*42);return K(K([.42,.02,.12],[.88,.14,.26],G(-1,.2,r)*G(1.2,.3,r)),[1,.8,.42],a>.9?.9:0)},{w:.0105,len:.05,gloss:.12});for(let[a,o,s]of[[n+.02,1.7,.03],[n+.065,1.3,.014],[r-.03,1.8,.028],[r-.075,1.35,.014],[W(n,r,.5),1.25,.022]])w5(e,t-i*o,a,t+i*o,a,s);T5(e,Array.from({length:30},(e,a)=>[t+Math.sin(a*.72)*i*1.05,W(n+.13,r-.12,a/29)]),.036*a,[.1,.1,.9,.9])};n(-.5,-1.14,.4,.027,.85),n(.5,-1.14,.4,.027,.85);let r=(n,r)=>{e.satin([[n,-1.2],[n+r*.015,-.3]],e=>W(.044,.026,e),{w:.011,lean:.4,color:e=>K([.36,.52,.24],[.66,.76,.4],.5+.5*Math.sin(e*60))});for(let[i,a,o,s]of[[1.95,.66,-.34,.078],[1.15,.6,-.32,.074],[2.55,.52,-.42,.07],[.5,.44,-.44,.066],[1.58,.74,-.3,.07]]){let c=r>0?i:Y-i,l=[],u=n+r*.015,d=o,f=c,p=Math.cos(c)>=0?-1:1;for(let e=0;e<=14;e++)l.push([u,d]),f+=p*.095,u+=Math.cos(f)*a/14,d+=Math.sin(f)*a/14;let m=e=>s*Math.sin(Y*U(e*.94+.05))**.75;for(let[n,r,i,a]of tx(l,.0095))for(let o of[-1,1]){let s=m(a),c=i+o*1.15;e.add(n+Math.cos(c)*s*.5,r+Math.sin(c)*s*.5,c,s*1.02,.011,S8(K([.07,.34,.18],[.48,.7,.3],(o>0?.35:.68)+.25*Math.sin(a*40)),.92+.16*t()),.08)}e.line(l,{w:.0085,color:[.84,.88,.54]})}};r(-.93,-1),r(.93,1),n(-.76,-1.18,.46,.04,1),n(.76,-1.18,.46,.04,1);let i=e=>.46+.42*Math.cos(U(e/.94,-1,1)*Z)**.85+.05*Math.exp(-((e*9)**2));e.fill(rx([-.94,.44,.94,.96],(e,t)=>t<i(e)),{dir:(e,t)=>Math.atan2(1.15-t,-e*.9),frame:Z,w:.012,len:.075,gloss:.2,color:(e,t)=>{let n=Math.atan2(e,1.15-t);return Math.abs(Math.sin(n*15))<.1?X:K([.48,.02,.14],[.93,.18,.3],.5+.5*Math.sin(n*30+1))}}),e.satin(Array.from({length:61},(e,t)=>{let n=-.94+t/60*1.88;return[n,i(n)]}),.013,{w:.0095,color:_x,gloss:.95}),C5(e,-.95,.415,.95,.475,e=>K(dx,X,.5+.5*Math.sin(e*60)),{gloss:.9,w:.01});for(let t=-9;t<=9;t++)e.knot(t*.1,.445,.016,o5),e.sequin(t*.1+.05,.445,.011,[1,.96,.86]);for(let t=0;t<6;t++){let n=-.93+t*.31,r=n+.31,i=e=>(e-n)/.31,a=e=>.415-.155*Math.sin(Y*U(i(e)));e.fill(rx([n,.24,r,.415],(e,t)=>t>a(e)),{dir:(e,t)=>.9*(.5-i(e))*-1.6,frame:0,w:.0115,len:.06,gloss:.2,color:(e,t)=>K([.98,.7,.3],[1,.92,.7],.5+.5*Math.sin((.415-t)/(.02+.155*Math.sin(Y*U(i(e))))*13))}),e.satin(Array.from({length:15},(e,t)=>{let i=W(n,r,t/14);return[i,a(i)]}),.0095,{w:.009,color:o5,gloss:.3})}for(let t=0;t<7;t++){let n=-.93+t*.31,r=t===0||t===6?.42:t%2?.2:.27;Math.abs(n)>.05&&(T5(e,[[n,.42],[n,.42-r]],.04,[.1,.9,-1]),E5(e,n,.42-r-.028,o5,.9))}e.fill(vx(ex(0,.975,.05,.042,0,14),4),{dir:0,w:.0088,len:.04,gloss:.95,color:e=>K(fx,[1,.9,.58],G(.05,-.02,e))}),w5(e,-.03,1.015,.03,1.015,.009);for(let t of[-1,-.45,.45,1])e.leaf(0,1.015,Z+t*.85,.07,.014,v5);return e.knot(0,1.04,.024,[.52,.3,.14]),e},y9=()=>{let e=new ax(-.4,-1.36,.4,-.66,105);e.when=(e,t)=>.05+.9*U((t+1.36)/.7);for(let[t,n,r,i]of[[.21,.21,-1.32,-1.25],[.25,.25,-1.25,-1.19],[.29,.31,-1.19,-1.12]])e.fill(f5([-t,r],[t,r],[n,i],[-n,i]),{dir:0,w:.0105,len:.05,color:(e,t)=>{let n=e*16+(r<-1.27?.5:0);return Math.abs(n-Math.round(n))<.07?[.98,.84,.66]:K([.56,.16,.1],[.86,.36,.2],q(Math.round(n+.5),r*9))}});w5(e,-.31,-1.118,.31,-1.118,.012,{color:p5,gloss:.1});for(let t=-4;t<=4;t++)e.knot(t*.066,-1.155,.011,t%2?g5:p5);let t=(t,n,r,i,a,o)=>e.satin(J([[t,-1.12],[t+i*.3,-1.12+n*.35],[t-i*.2,-1.12+n*.7],[t+i,-1.12+n]],12),e=>r*Math.sin(Y*U(.16+e*.84))**.9,{w:.01,lean:Z-.25,vary:.06,color:e=>K(a,o,e),gloss:.05});for(let[e,n,r,i]of[[-.17,.2,.044,-.04],[.17,.22,.044,.05],[-.09,.32,.055,.03],[.09,.3,.055,-.04],[0,.42,.066,.03]])t(e,n,r,i,[.98,.44,.08],[.86,.16,.12]);for(let[e,n,r,i]of[[-.12,.18,.034,.02],[.12,.17,.034,-.02],[-.03,.29,.04,-.03],[.05,.25,.036,.03]])t(e,n,r,i,[1,.88,.42],[1,.58,.14]);return t(0,.16,.032,.01,[1,.99,.84],[1,.9,.5]),e.flames.push([0,-.98,5],[-.12,-1.04,2.6],[.12,-1.04,2.6]),e},b9=()=>{let e=new ax(-.5,-.54,.5,.5,111);e.when=(e,t)=>.04+.92*U(Math.hypot(e,t+.02)/.5);for(let t=0;t<34;t++){let n=t/34*2*Y+.05*q(t,2),r=(t%2?.46:.33)*(.92+.1*q(t,1)),i=Array.from({length:12},(e,t)=>{let i=W(.05,r,t/11);return[Math.cos(n)*i,Math.sin(n)*i-.2*i*i]});e.line(i,{w:e=>W(.0065,.012,e),len:.03,gap:.95,color:e=>K([1,.94,.8],[.94,.86,.9],e),gloss:.7});let a=i[11];if(e.sequin(a[0],a[1],.0125,[1,.96,.86]),t%2)for(let t of[-1,1])e.add(a[0]+Math.cos(n+t*.7)*.02,a[1]+Math.sin(n+t*.7)*.02,n+t*.7,.026,.0075,[1,.95,.86],.8)}for(let t=0;t<12;t++)e.add(Math.cos(t*Y/6)*.03,Math.sin(t*Y/6)*.03,t*Y/6,.034,.01,[1,1,.94],.6);return e},x9=()=>{let e=new ax(-1.14,-.6,1.14,-.02,113);e.when=(e,t)=>.05+.9*U(-t/.6);let t=E8(14);for(let[n,r,i]of[[-.1,-.06,.014],[.24,-.075,.015],[-.36,-.08,.015],[.52,-.105,.018],[-.66,-.12,.019],[.06,-.125,.019],[-.3,-.16,.022],[.36,-.175,.023],[.78,-.2,.024],[-.58,-.225,.026],[-.86,-.25,.027],[.6,-.285,.029]]){for(let a=0;a<6;a++)e.add(n+(t()-.5)*i*.8,r-i*(.9+a*.75),0,i*(1.7-a*.18),.0075,K([1,.8,.4],[.92,.42,.24],a/6),.7);Tx(e,n,r-i*.25,i*1.25,[.92,.34,.48],[1,.74,.7],7),e7(e,n,r+i*.25,i/.032)}return e},S9=[[.86,-.36],[.7,-.24],[.62,-.06],[.44,.06],[.22,.05],[.02,.12],[-.16,.24],[-.36,.27],[-.52,.34]],C9=e=>.66+.055*Math.sin(e*3.4+.6)+.03*Math.sin(e*8)-.18*G(.1,1.1,e),w9={found:{hers:a7,his:o7,cat:l7,head:u7,face:f7,wink:p7},families:{wada:g7,haveli:_7,yard:v7},mehendi:{hands:w7,henna:T7,jasmine:E7},engagement:{wreath:c9,rings:u9},sangeet:{swirls:m9,dhol:h9,lights:g9},haldi:{urli:r9,splash:i9,strings:a9},wedding:{dawn:_9,mandap:v9,havan:y9},reception:{burst:b9,floats:x9},venue:{map:()=>{let e=new ax(-1.12,-.56,1.12,.98,121);e.when=(e,t)=>.04+.9*U((1.1-e)/2.2);let t=e=>.125+.02*Math.sin(e*6);e.fill(rx([-1.12,.3,1.12,.92],(e,n)=>Math.abs(n-C9(e))<t(e)),{dir:e=>Math.atan2(C9(e+.02)-C9(e-.02),.04),frame:0,w:.012,len:.075,color:(e,n)=>{let r=(n-C9(e))/t(e);return K(K([.16,.46,.55],[.46,.74,.74],.5+.5*Math.sin(r*15+Math.sin(e*9)*1.4)),[.86,.94,.88],.7*G(.86,1,Math.abs(r)))}});for(let n of[-1,1])e.run(Array.from({length:60},(e,r)=>{let i=-1.1+r*.0373;return[i,C9(i)+n*(t(i)+.024)]}),{w:.0065,len:.022,gap:1.8,color:[.24,.52,.58]});for(let[t,n]of[[.3,1],[-.22,.8]]){let r=C9(t)-.01;e.fill(vx([[t-.07*n,r+.012],[t-.04*n,r-.02*n],[t+.04*n,r-.02*n],[t+.075*n,r+.016],[t,r+.004]],6),{dir:0,w:.0085,len:.04,color:[.5,.2,.12]}),e.line([[t,r],[t,r+.115*n]],{w:.007,color:[.4,.18,.12]}),e.fill(f5([t+.006,r+.112*n],[t+.07*n,r+.024],[t+.006,r+.02]),{dir:1.1,w:.0085,len:.04,color:[.98,.94,.84]}),e.fill(f5([t-.006,r+.1*n],[t-.05*n,r+.024],[t-.006,r+.02]),{dir:2,w:.0085,len:.04,color:[.95,.6,.26]})}let n=(t,n,r,i,a,o)=>{let s=e=>n+i*Math.max(0,Math.cos((e-t)/r*Z))**.8;e.fill(rx([t-r,n,t+r,n+i],(e,t)=>t<s(e)),{dir:e=>Z-(e-t)/r*.9,frame:Z,w:.0118,len:.06,vary:.06,color:(e,s)=>K(a,o,G(0,1,(s-n)/i)*.8+.2*Math.sin((e-t)/r*16))}),e.line(Array.from({length:24},(e,n)=>{let i=t-r*.985+n/23*r*1.97;return[i,s(i)]}),{w:.0075,color:K(o,g5,.45),gloss:.3})},r=[.05,.27,.2],i=[.36,.58,.3],a=[.12,.4,.3],o=[.58,.72,.36];n(-.8,-.1,.3,.2,a,o),n(-.42,-.16,.34,.26,r,i),n(.02,-.24,.34,.22,a,o),n(-.72,-.34,.36,.28,r,i),n(-.2,-.4,.36,.28,a,o),n(.28,-.44,.3,.24,r,i),n(-.52,-.54,.4,.24,a,o),n(.06,-.55,.36,.2,r,i);let s=E8(19);for(let t=0;t<24;t++){let t=-1+1.35*s(),n=-.5+.36*s(),r=.8+.6*s();e.line([[t,n-.02],[t,n+.02]],{w:.007,len:.02,color:[.4,.22,.14]});for(let i=0;i<12;i++){let i=s()*6.3,a=.026*r*Math.sqrt(s());e.add(t+Math.cos(i)*a,n+.038+Math.sin(i)*a,i,.022,.011,K([.03,.22,.16],[.54,.7,.3],s()))}}{let t=[.96,.68,.3];e.satin(J([[-.405,-.3],[-.33,-.292],[-.255,-.294]],8),.022,{w:.0075,lean:.2,color:t}),e.knot(-.23500000000000001,-.27999999999999997,.021,t);for(let n of[-.007,.012])e.add(-.23500000000000001+n,-.257,Z,.014,.009,t);for(let n of[-.068,-.045,.045,.066])e.line([[-.33+n,-.312],[-.33+n+.004,-.352]],{w:.0105,len:.02,color:S8(t,.92)});e.line(J([[-.405,-.292],[-.45,-.312],[-.475,-.27]],8),{w:.0085,len:.02,color:t});for(let t=0;t<15;t++)e.knot(-.4+.145*q(t,1),-.312+.032*q(t,2),.0042,m5);e.knot(-.22500000000000003,-.27599999999999997,.0035,m5)}let c=J(S9,14);e.satin(c,.031,{w:.0105,lean:.15,color:[.93,.8,.62],vary:.04});for(let t of[-1,1])e.line(tx(c,.02).map(([e,n,r])=>[e+Math.cos(r+Z)*t*.031,n+Math.sin(r+Z)*t*.031]),{w:.0075,color:[.56,.36,.28]});let l=(t,n,r,i,a)=>{C5(e,t-r,n,t+r,n+i,e=>K(S8(a,.82),a,G(-r,r,e-t)),{w:.009});for(let a=0;a<+Math.floor(i/.032);a++)for(let i=-1;i<=1;i++)(r>.03||i)&&e.add(t+i*r*.55,n+.02+a*.032,Z,.014,.01,[1,.92,.68],.3)};l(.7,-.5,.04,.13,[.94,.56,.44]),l(.8,-.52,.036,.09,[.52,.68,.7]),l(.9,-.51,.042,.115,[.96,.76,.46]),l(.98,-.3,.034,.16,[.7,.52,.66]),l(.89,-.22,.036,.12,[.95,.66,.52]),l(.8,-.1,.03,.13,[.5,.66,.68]),l(.6,-.42,.034,.08,[.98,.82,.56]);{let t=.092;for(let n=0;n<8;n++){let r=Z+n*Y/4,i=n%2?t*.6:t;for(let t of[-1,1])e.add(.8+Math.cos(r)*i*.5-Math.sin(r)*t*.0065,.3+Math.sin(r)*i*.5+Math.cos(r)*t*.0065,r,i*.98,.0125,t>0?o5:[1,.8,.7],.2)}e.line(ex(.8,.3,t*.66,t*.66,0,30),{w:.006,color:dx,gloss:.9}),e.knot(.8,.3,.014,X,.95)}return e},hall:()=>{let e=new ax(-.86,.3,-.18,.92,123),t=-.52,n=.375;e.when=(e,t)=>.05+.9*U((t-.3)/.6);let r=[1,.93,.8];C5(e,-.72,n,-.32,.565,(e,t)=>K([.96,.78,.62],r,G(n,.535,t))),h7(e,-.5760000000000001,-.464,n,.525,1);for(let i of[-1,1])h7(e,t+i*.128-.034,t+i*.128+.034,.405,.505,2),C5(e,t+i*.235-.038,n,t+i*.235+.038,.61,e=>K([.94,.74,.58],r,G(.04,-.03,e-t-i*.235)),{w:.0092}),h7(e,t+i*.235-.018,t+i*.235+.018,.505,.575,1);let i=(t,n,i,a)=>{e.fill(vx([[t-i,n],[t-i*1.08,n+i*.45],[t-i*.55,n+i*1.02],[t,n+i*1.32],[t+i*.55,n+i*1.02],[t+i*1.08,n+i*.45],[t+i,n]],8),{dir:e=>Z-(e-t)/i*.7,w:.0088,len:.04,gloss:.15,color:e=>K(S8(a,.6),K(a,r,.35),.5+.5*Math.sin((e-t)/i*10))}),w5(e,t-i*1.1,n,t+i*1.1,n,.009),e.knot(t,n+i*1.36,.009,X,.95),e.leaf(t,n+i*1.38,Z,i*.5,.007,dx,.95)};i(t,.58,.105,o5);for(let e of[-1,1])i(t+e*.235,.62,.046,[.05,.42,.44]);T5(e,S5(-.71,.56,t,.56,.035,8),.022,[.1,.9]),T5(e,S5(t,.56,-.33,.56,.035,8),.022,[.1,.9]);for(let n=0;n<16;n++){let r=n%2?1:-1,i=t+r*(.06+.24*q(n,1)),a=.363-.02*q(n,2);e.leaf(i,a,Z+r*q(n,3),.05,.012,K(_5,v5,q(n,4))),e.bract(i,a+.012,.018,q(n,5),n)}return e}}},T9=class{constructor(e=44){this.n=e,this.p=new Float32Array(e*3),this.q=new Float32Array(e*3),this.len=.62,this.anchor=[0,0,1.6],this.hand=null,this.acc=0,this.drain=0,this.ribbon=new x8(e,{width:.0135,order:52,shadow:{spread:2.6,alpha:.3,offset:[.016,-.022,-.03]}})}reset(e){this.anchor=e.slice(),this.drain=0;for(let t=0;t<this.n;t++){let n=t/(this.n-1),r=t*3;this.p[r]=this.q[r]=e[0]+Math.sin(n*5)*.035*n,this.p[r+1]=this.q[r+1]=e[1]-n*this.len,this.p[r+2]=this.q[r+2]=e[2]}this.draw()}step(e,t){this.acc=Math.min(this.acc+e,.05);let n=1/120,r=this.n,i=this.p,a=this.q,o=Math.max(this.len*(1-this.drain),1e-4)/(r-1);for(;this.acc>=n;){this.acc-=n;let e=t-this.acc;for(let t=1;t<r;t++){let o=t*3,s=t/r,c=(i[o]-a[o])*.985,l=(i[o+1]-a[o+1])*.985;a[o]=i[o],a[o+1]=i[o+1],i[o]+=c+(Math.sin(e*1.3+s*4)*.35+Math.sin(e*2.9+s*7)*.12)*s*n*n,i[o+1]+=l-4.6*n*n}for(let e=0;e<14;e++){if(i[0]=this.anchor[0],i[1]=this.anchor[1],this.hand){let e=(r-1)*3;i[e]+=(this.hand[0]-i[e])*.6,i[e+1]+=(this.hand[1]-i[e+1])*.6}for(let e=0;e<r-1;e++){let t=e*3,n=t+3,a=i[n]-i[t],s=i[n+1]-i[t+1],c=Math.hypot(a,s)||1e-6,l=(c-o)/c*.5,u=e===0?0:1,d=this.hand&&e===r-2?0:1;i[t]+=a*l*u*(d?1:2),i[t+1]+=s*l*u*(d?1:2),i[n]-=a*l*d*(u?1:2),i[n+1]-=s*l*d*(u?1:2)}}for(let e=2;e<r-1;e++){let t=e*3;for(let e=0;e<2;e++)i[t+e]+=((i[t-3+e]+i[t+3+e])/2-i[t+e])*.12}}this.draw()}tension(){return this.hand?Math.min(1,Math.hypot(this.hand[0]-this.anchor[0],this.hand[1]-this.anchor[1])/this.len):.12}draw(){for(let e=0;e<this.n;e++)this.p[e*3+2]=this.anchor[2];this.ribbon.set(this.p)}};function E9(e,{width:t=.0165,order:n=45,per:r=.008,...i}={}){let a=new Tc(e.map(e=>new B(e[0],e[1],e[2]||0)),!1,`centripetal`);a.arcLengthDivisions=1600;let o=a.getLength(),s=Math.max(8,Math.round(o/r)),c=a.getSpacedPoints(s-1),l=new Float32Array(s*3);c.forEach((e,t)=>l.set([e.x,e.y,e.z],t*3));let u=new x8(s,{width:t,order:n,twist:.021,shadow:{spread:2.4,alpha:.26,offset:[.01,-.015,0]},...i});return u.set(l),Object.assign(u,{total:u.length,at:e=>{let t=Math.min(s-1.001,Math.max(0,e/u.length*(s-1))),n=Math.floor(t),r=t-n;return[0,1,2].map(e=>l[n*3+e]+(l[n*3+3+e]-l[n*3+e])*r)},drop(){u.group.removeFromParent(),u.geo.dispose(),u.group.children.forEach(e=>e.material.dispose())}})}function eS(e=56){let t=new x8(14,{width:.018,order:e,twist:50,shadow:{spread:2,alpha:.25,offset:[.012,-.018,0]},colors:{dark:new V(.42,.24,.08),mid:new V(.93,.7,.34),hi:new V(1,.98,.86)}}),n=Float32Array.from({length:14},(e,t)=>{let n=t/13;return n<.12?.55+n*4:Math.max(.05,1.05*(1-((n-.12)/.88)**1.7))}),r=new Float32Array(42),i=-1.2;return{group:t.group,u:t.u,aim(e,a,o,s,c=.15){let l=Math.atan2(s,o);i+=Math.atan2(Math.sin(l-i),Math.cos(l-i))*.3;for(let t=0;t<14;t++){let n=c*t/13;r[t*3]=e+Math.cos(i)*n,r[t*3+1]=a+Math.sin(i)*n,r[t*3+2]=0}t.set(r,n)}}}var tS=e=>new B(...e),nS={blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205};function rS({top:e,bot:t,shot:n,gold:r=[1,.76,.4],buti:i=1,glow:a=[0,0,1,[0,0,0]],stars:o=0,linen:s=0},c){let l=5.9/5,u={uTopC:{value:tS(e)},uBotC:{value:tS(t)},uShot:{value:tS(n)},uGold:{value:tS(r)},uGlow:{value:new B(a[0],a[1],a[2])},uGlowC:{value:tS(a[3])},uButi:{value:i},uStars:{value:o},uLinen:{value:s},uTilt:c};return p8(-7*l,6*l,14*l,11*l,-.9,d8({uniforms:u,vertexShader:f8,fragmentShader:`
    uniform vec3 uTopC,uBotC,uShot,uGold,uGlow,uGlowC; uniform float uButi,uStars,uLinen; uniform vec2 uTilt; varying vec2 vUv; varying vec3 vP;
    float buti(vec2 g){ vec2 q=fract(g)-.5; float r=length(q)*2.,a=atan(q.y,q.x); float pet=smoothstep(.06,-.02,r-(.17+.11*cos(a*4.))); float dot_=smoothstep(.05,.0,abs(r-.40)-.012)*step(.55,cos(a*8.)); return max(pet*(1.-smoothstep(.05,.03,r)*.8),dot_); }
    void main(){ vec2 p=vP.xy/${l.toFixed(3)}; vec2 t=p*vec2(250.,250.),f=fwidth(t);
      float w=sin(t.x)*(1.-smoothstep(.3,1.,f.x)), v=sin(t.y)*(1.-smoothstep(.3,1.,f.y)); float slub=noise(vec2(p.x*6.,p.y*170.))*.6+noise(vec2(p.x*170.,p.y*6.))*.4;
      vec3 c=mix(uBotC,uTopC,smoothstep(-1.3,2.2,p.y)); float fold=noise(vec2(p.x*1.6+p.y*.35,p.y*.5)), sh=.5+.5*sin(p.x*2.1+p.y*.9+fold*3.+uTilt.x*3.5+uTilt.y*2.+uTime*.05);
      c=mix(c,uShot,sh*sh*.42*(1.-uLinen*.6)); c*=.99+.045*w*(1.-sh*.5)+.045*v*(.5+sh*.5)+.14*(slub-.5)+.10*(fold-.5);
      vec2 g=vec2(p.x,p.y)/vec2(.30,.30); vec2 o=vec2(step(1.,mod(floor(g.y),2.))*.5,0.); float b=buti(g+o)*uButi; float gl=.55+.45*sin(p.x*7.+p.y*5.+uTilt.x*9.+uTilt.y*6.+uTime*.2); c=mix(c,uGold*(.62+.55*gl),b*.62);
      vec2 d=(p-uGlow.xy)/uGlow.z; c+=uGlowC*exp(-dot(d,d));
      if(uStars>0.){ vec2 s=p*9.; vec2 i=floor(s); float h=hash(i+3.1); vec2 q=fract(s)-.5-vec2(hash(i+7.)-.5,hash(i+1.7)-.5)*.7; float tw=.55+.45*sin(uTime*(.6+h*2.)+h*40.); float st=smoothstep(.10,.0,length(q)*(1.6-h))*step(.62,h)*tw; float x4=max(smoothstep(.030,.0,abs(q.x))*smoothstep(.30,.0,abs(q.y)),smoothstep(.030,.0,abs(q.y))*smoothstep(.30,.0,abs(q.x)))*step(.93,h)*tw; c+=uStars*vec3(1.,.88,.66)*(st*.8+x4)*smoothstep(-.05,.9,p.y); }
      gl_FragColor=vec4(finish(c),1.); }`}),0)}var iS={crimson:[[.42,.02,.13],[.84,.08,.28],[1,.62,.62]],cream:[[.6,.38,.24],[1,.9,.7],[1,1,.94]],gold:[[.5,.25,.05],[.98,.74,.33],[1,.97,.8]]};function aS(e,t=`crimson`,n=1.5,r=.36){let i=_8(e,n,r),[a,o,s]=iS[t],c={uName:{value:i.tex},uCuts:{value:new bn(0,0)},uA:{value:tS(a)},uB:{value:tS(o)},uC:{value:tS(s)},uAsp:{value:i.W/i.H}},l=p8(-i.W/2,i.H/2,i.W,i.H,0,d8({...nS,uniforms:c,vertexShader:f8,fragmentShader:`uniform sampler2D uName; uniform vec2 uCuts; uniform vec3 uA,uB,uC; uniform float uAsp; varying vec2 vUv; varying vec3 vP;
    void main(){ vec4 N=texture2D(uName,vUv); float cut=mix(uCuts.x,uCuts.y,step(.5,N.a)); float on=1.-smoothstep(cut-.004,cut+.001,vUv.x);
      float st=(vP.x*.80+vP.y*.60)*560.,fs=fwidth(st),ply=.5+.5*sin(st); vec4 Q=texture2D(uName,vUv+vec2(-.006,.012*uAsp)); float cq=mix(uCuts.x,uCuts.y,step(.5,Q.a)), sd=Q.b*(1.-smoothstep(cq-.02,cq+.01,vUv.x))*.40;
      float dn=texture2D(uName,vUv+vec2(-.0022,.0022*uAsp)).g; float lit=clamp(.5+(N.g-dn)*2.6,0.,1.); vec3 c=mix(uA,uB,clamp(lit*.8+N.g*.25,0.,1.)); c*=.72+.42*mix(ply,.6,smoothstep(1.2,3.,fs)); c+=uC*pow(lit,6.)*ply*.35;
      float a=smoothstep(.35,.65,N.r)*on; gl_FragColor=vec4(finish(c)*a+vec3(.10,.02,.06)*sd*(1.-a),a+sd*(1.-a)); }`}),40),u=new bi;return u.add(l),{group:u,...i,sew(e){c.uCuts.value.set(...i.cuts(1-e))},edge(e){return i.leave(1-e)},drop(){u.removeFromParent(),i.tex.dispose(),l.material.dispose(),l.geometry.dispose()}}}function oS(e,{r:t=.11,k:n=.42,order:r=31}={}){let i=e.length,a=new pu,o=new Ec(2,2),s=new Float32Array(i*4),c=new Float32Array(i*3);a.index=o.index,a.attributes.position=o.attributes.position,e.forEach(([e,n,r=1,i=[1,.66,.28]],a)=>{s.set([e,n,t*r,a],a*4),c.set(i,a*3)}),a.setAttribute(`at`,new ac(s,4)),a.setAttribute(`col`,new ac(c,3)),a.instanceCount=i;let l={uK:{value:n},uLit:{value:0}},u=new nc(a,d8({blending:2,uniforms:l,vertexShader:`attribute vec4 at; attribute vec3 col; varying vec2 q; varying vec3 vc; varying float s; void main(){ q=position.xy; vc=col; s=at.w; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(at.xy+position.xy*at.z,.01,1.); }`,fragmentShader:`uniform float uK,uLit; varying vec2 q; varying vec3 vc; varying float s; void main(){ float d=length(q); float a=pow(max(0.,1.-d),2.4)*uK*(.74+.26*noise(vec2(uTime*5.5,s*9.)))*smoothstep(0.,1.,uLit*1.6-hash(vec2(s,2.))*.6); gl_FragColor=vec4(vc*a,1.); }`}));return u.frustumCulled=!1,u.renderOrder=r,{mesh:u,u:l,drop(){u.removeFromParent(),a.dispose(),u.material.dispose()}}}function sS(e=170){let t=new pu,n=new Ec(1,1),r=new Float32Array(e*4).map(()=>Math.random());t.index=n.index,t.attributes.position=n.attributes.position,t.setAttribute(`seed`,new ac(r,4)),t.instanceCount=e;let i={uAt:{value:new bn},uAge:{value:9},uA:{value:new B},uB:{value:new B},uSpread:{value:1},uSize:{value:1},uFall:{value:1},uSoft:{value:0}},a=new nc(t,d8({uniforms:i,side:2,vertexShader:`attribute vec4 seed; uniform vec2 uAt; uniform float uAge,uSpread,uSize,uFall; varying vec2 q; varying float vA,vS;
    void main(){ q=position.xy*2.; float a=seed.x*6.283,s=(.25+.95*seed.y)*uSpread,e=1.-exp(-uAge*2.6); vec2 v=vec2(cos(a)*s*.62,sin(a)*s*.62+.42*uSpread); vec2 p=uAt+v*e+vec2(sin(uAge*2.+seed.z*9.)*.03,-uFall*(.16+.12*seed.w)*uAge*uAge); float r=uAge*(2.+seed.z*4.)+seed.w*6.; float z=.022*uSize*(.45+seed.z);
      vec2 o=vec2(position.x*cos(r)-position.y*sin(r),position.x*sin(r)+position.y*cos(r))*z*vec2(1.,.55+.45*abs(cos(r*1.3))); vA=smoothstep(2.6,1.3,uAge)*step(0.,uAge); vS=seed.w; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(p+o,.25,1.); }`,fragmentShader:`uniform vec3 uA,uB; uniform float uSoft; varying vec2 q; varying float vA,vS; void main(){ float d=length(q); float a=mix(smoothstep(1.,.86,d),pow(max(0.,1.-d),1.5)*.75,uSoft)*vA; if(a<.01) discard; gl_FragColor=vec4(finish(mix(uA,uB,vS)*(.84+.3*(1.-d))),a); }`}));return a.frustumCulled=!1,a.renderOrder=58,a.visible=!1,{mesh:a,u:i,throw(e,t,n,r,{spread:o=1,size:s=1,fall:c=1,soft:l=0}={}){i.uAt.value.set(e,t),i.uA.value.set(...n),i.uB.value.set(...r),i.uSpread.value=o,i.uSize.value=s,i.uFall.value=c,i.uSoft.value=l,i.uAge.value=0,a.visible=!0},tick(e){a.visible&&(i.uAge.value+=e)>2.7&&(a.visible=!1)}}}function cS(e=18,t=4){let n=new pu,r=new Ec(1,1),i=new ac(new Float32Array(e*4).fill(-99),4);n.index=r.index,n.attributes.position=r.attributes.position,n.setAttribute(`at`,i),n.instanceCount=e;let a=new nc(n,d8({vertexShader:`attribute vec4 at; varying vec2 q; varying float vT,vS; void main(){ q=position.xy*2.; vT=uTime-at.z; vS=at.w; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(at.xy+position.xy*(.62+.30*at.w),0.,1.); }`,fragmentShader:`varying vec2 q; varying float vT,vS; void main(){ float a=atan(q.y,q.x),d=length(q),k=1.-exp(-vT*4.5); float arms=noise(vec2(a*2.6+vS*40.,vS*9.))*.55+noise(vec2(a*7.+vS*20.,d*3.))*.25; float r=k*(.34+arms*.62); float body=smoothstep(r,r*.25,d); float g=noise(q*34.+vS*60.)*.6+noise(q*90.+vS*20.)*.4; float al=clamp(body*(.55+.7*g)-.12,0.,.82); float fleck=step(.80,noise(q*46.+vS*11.))*smoothstep(1.,.35,d)*k*.55; al=max(al,fleck); if(al<.01||vT<0.) discard; gl_FragColor=vec4(finish(mix(vec3(.86,.36,.01),vec3(.98,.58,.03),g)),al); }`}));a.frustumCulled=!1,a.renderOrder=t;let o=0;return{mesh:a,land(t,n){i.setXYZW(o++%e,t,n,c8.uTime.value+.05,Math.random()),i.needsUpdate=!0}}}function lS(e=[1,.84,.46]){let t={uK:{value:1},uC:{value:tS(e)}},n=p8(-1,1,2,2,0,d8({blending:2,uniforms:t,vertexShader:f8,fragmentShader:`uniform float uK; uniform vec3 uC; varying vec2 vUv; varying vec3 vP; void main(){ vec2 q=vUv*2.-1.; float r=length(q),a=atan(q.y,q.x); float o=0.; for(int i=0;i<3;i++){ float R=uK-.13*float(i); if(R<=0.) continue; float n=floor(24.+R*60.); o+=smoothstep(.014,.004,abs(r-R))*smoothstep(.36,.26,abs(fract(a/6.2832*n+.25*float(i))-.5))*(1.-R)*(1.-.25*float(i)); } gl_FragColor=vec4(uC*o*1.3,1.); }`}),57),r=new bi;return r.add(n),r.visible=!1,{group:r,u:t}}var uS=(e,t,n)=>new B(e,t,n),dS={dark:new V(.02,.2,.17),mid:new V(.07,.56,.42),hi:new V(.75,1,.72)},fS=(e,t=.92)=>[e.right,[Math.min(t,e.right[0]+.14),e.right[1]+.02],[t,e.cy-e.H*.45],[t,Math.min(1.02,e.cy-e.H*.45-.14)]],pS=[.88,-.36,-1.33],mS=`float th=uTurn*1.05, nx=(p.x-.135)/.165, cl=clamp(nx,-1.,1.); q.x=.135+.165*(sin(clamp(asin(cl)+th,-1.5708,1.5708))+(nx-cl)*cos(th)); q.y-=.012*abs(uTurn); float an=uPoke*.15; vec2 pv=vec2(.135,-.775), dv=q.xy-pv; q.xy=pv+vec2(dv.x*cos(an)-dv.y*sin(an),dv.x*sin(an)+dv.y*cos(an));`,hS={found:{silk:{top:[.53,.78,.75],bot:[.86,.9,.76],shot:[.96,.92,.74],gold:[1,.96,.82],buti:.55,glow:[0,.2,1,[.1,.09,.04]]},tone:`crimson`,ink:`dark`,shade:[1,.99,.95],petals:.16,sun:[.1,.6],tall:.36,layers:[[`hers`,-.1,20,.9,2.6,{shadow:.4}],[`his`,-.1,20,.5,2.2,{shadow:.4}],[`cat`,.05,24,2.3,1.7,{shadow:.45,small:pS,sway:`float m=smoothstep(.38,.60,p.x)*smoothstep(-1.24,-1.02,p.y); q.x+=uSway*m*.030*sin(uTime*1.25); q.y+=uSway*m*.012*sin(uTime*1.25+1.); float ear=exp(-dot(p-vec2(-.20,-.965),p-vec2(-.20,-.965))*46.); q.y+=uPoke*ear*.085; q.x-=uPoke*ear*.03;`}],[`head`,.05,24.1,2.3,1.7,{shadow:.45,small:pS,sway:mS}]],extra:[`face`,`wink`],exit:-.1,roof:.9,thread:({t:e,a:t})=>[{order:45,pts:[...fS(e,.93),...t([[.8,.86],[.58,.72],[.52,.6],[.66,.51],[.49,.41],[.73,.31],[.43,.2],[.8,.09],[.36,0],[.16,.03],[.02,.085],[-.085,.2],[-.055,.295],[0,.25],[.055,.295],[.085,.2],[-.02,.085],[-.13,.06]])]},{order:19,pts:t([[-.13,.06],...((e,t,n,r)=>Array.from({length:r},(r,i)=>{let a=i*2.25+Math.sin(i*1.7)*.7,o=n*(.45+.55*Math.abs(Math.sin(i*2.3+.6)));return[e+Math.cos(a)*o*1.12,t+Math.sin(a)*o]}))(-.52,.34,.36,19),[-.9,.16],[-.94,-.2]])},{order:45,pts:t([[-.94,-.2],[-.93,-.55],[-.84,-.92],[-.5,-1.1]])},{order:45,pts:t([[-.4,-1.33],[-.22,-1.335],[-.11,-1.345],[-.1,-1.4]])}],touch:[.12,-.8],play:{hit:(e,t)=>e>-.6&&e<.65&&t<-.5,ready(e){e.nod?.kill(),e.nod=null;let t={small:pS,sway:mS,trace:0};e.face=e.cloth(`face`,.05,24.4,{...t,shadow:.45}),e.wink=e.cloth(`wink`,.05,24.5,t);for(let{u:t}of[e.face,e.wink])t.uHead.value=1,t.uGive.value=0},tap(e){let t=e.cloths.cat.u.uPoke,n=e.cloths.head.u,r=e.face.u,i=e.wink.u,a=[r.uPoke,i.uPoke],o=e.calm,s=e.nod;if(e.found||(e.found=!0,e.say(`hint`,`found`)),s?.isActive()){s.time()>s.labels.after&&s.time()<s.labels.back&&s.play(`wink`);return}e.sound.mew();let c=e.nod=e.gsap.timeline(),l=+!o;c.to(t,{value:1,duration:.1},0).to(t,{value:-.3,duration:.14}).to(t,{value:0,duration:.35,ease:`back.out(3)`}).fromTo(n.uTurn,{value:0},{value:l,duration:.17,ease:`power2.in`},.14).fromTo(r.uTurn,{value:-l},{value:0,duration:.3,ease:`back.out(1.6)`},.27).fromTo(r.uGive,{value:0},{value:1,duration:.05,ease:`none`},.26).set(n.uGive,{value:0},.36).add(`wink`,.86).to(a,{value:l,duration:.16,ease:`back.out(2)`},`wink`).to(i.uGive,{value:1,duration:.07,ease:`none`},`wink`).add(()=>e.puff.throw(-.1,-.64,[1,.72,.28],[1,.93,.62],{spread:.3,size:.42}),`wink+=0.05`).to(i.uGive,{value:0,duration:.09,ease:`none`},`wink+=0.62`).to(a,{value:0,duration:.42,ease:`power2.out`},`wink+=0.60`).add(`after`,`wink+=0.72`).add(`back`,`wink+=2.5`).to(r.uTurn,{value:-l,duration:.18,ease:`power2.in`},`back`).set(n.uGive,{value:1},`back+=0.12`).to(n.uTurn,{value:0,duration:.32,ease:`power2.out`},`back+=0.15`).to(r.uGive,{value:0,duration:.06,ease:`none`},`back+=0.14`)}}},families:{silk:{top:[.13,.12,.33],bot:[.42,.18,.38],shot:[.55,.26,.42],gold:[.9,.62,.48],buti:.28,glow:[0,-.1,.95,[.42,.16,.08]],stars:.9},tone:`gold`,ink:`light`,shade:[.66,.52,.66],petals:.12,sun:[0,-.4],tall:.36,layers:[[`wada`,-.25,20,.8,2.6,{shadow:.5,flip:1.12}],[`haveli`,-.25,20,.5,2.6,{shadow:.5,flip:-1.12}],[`yard`,0,24,2,2.4,{shadow:.35}]],lit:3,glows:[...[-.82,-.55,-.28].map(e=>[e,.1,1.4]),...[.275,.55,.825].map(e=>[e,.1,1.4]),[-.55,-.42,2.6],[.55,-.42,2.6]],exit:0,roof:.78,thread({t:e,a:t,flip:n}){let r=n?[[.57,.7],[.49,.63],[.4,.57],[.24,.53],[.12,.385],[0,.33],[-.12,.385],[-.24,.5],[-.42,.54],[-.57,.625],[-.63,.67],[-.57,.71],[-.5,.64],[-.42,.5]]:[[.55,.625],[.42,.52],[.24,.5],[.12,.385],[0,.33],[-.12,.385],[-.24,.55],[-.4,.6],[-.55,.6],[-.62,.66],[-.55,.7],[-.47,.64],[-.4,.5]];return[{order:45,pts:[...fS(e,.93),...t([[.86,.84],[.68,.74],r[0]])]},{order:23,pts:t(r)},{order:15,pts:t([r.at(-1),[-.2,.24],[.03,.02],[-.03,-.26],[.03,-.55],[0,-.7]])},{order:45,pts:t([[0,-.7],[0,-.86],[.02,-1.08],[0,-1.24],[0,-1.4]])}]}},mehendi:{silk:{top:[.04,.24,.17],bot:[.1,.36,.2],shot:[.42,.5,.14],gold:[.94,.76,.34],buti:.62,glow:[0,-.3,.9,[.16,.16,.03]]},tone:`gold`,ink:`light`,shade:[.74,.76,.62],petals:.14,sun:[0,.3],tall:.44,layers:[[`hands`,0,20,.5,2,{shadow:.45,fine:1.15}],[`henna`,0,21,2.4,3.4,{fine:1.3,trace:0}],[`jasmine`,.1,26,.9,1.8,{shadow:.4}]],exit:0,roof:.48,thread:({t:e,a:t})=>[{order:45,pts:[...fS(e,.92),...t([[.9,.62],[.7,.54],[.5,.46],[.46,.1],[.425,-.585]])]},{order:45,slow:1.5,pts:t([[.425,-.585],[.3,-.44],[.1,-.5],[-.1,-.6],[-.3,-.66],[-.425,-.585]])},{order:45,pts:t([[-.425,-.585],[-.26,-.78],[-.05,-.92],[.02,-1.12],[0,-1.4]])}],touch:S7,seek:!0,play:{ready(e){e.ring=lS(),e.ring.group.position.set(S7[0],S7[1],.02),e.ring.group.scale.setScalar(.62),e.art.add(e.ring.group)},hit:(e,t)=>t<.5,tap(e,t,n){if(Math.hypot(t-S7[0],n-S7[1])>.13)return e.sound.pluck(2,.12);e.ring.group.visible=!0,e.gsap.fromTo(e.ring.u.uK,{value:0},{value:1.35,duration:1.9,ease:`power2.out`}),e.sound.found(),navigator.vibrate?.([12,40,24]),e.puff.throw(S7[0],S7[1],[1,.8,.36],[1,.95,.72],{spread:.75,size:.62}),e.found||(e.found=!0,e.say(`hint`,`found`))}}},haldi:{silk:{top:[1,.7,.14],bot:[1,.88,.46],shot:[1,.92,.58],gold:[.96,.5,.06],buti:.42,glow:[0,0,.95,[.1,.14,.16]]},tone:`crimson`,ink:`dark`,shade:[1.03,.97,.78],petals:.2,sun:[0,.3],tall:.44,layers:[[`urli`,0,20,.5,1.9,{shadow:.42}],[`splash`,0,22,2.2,1.5,{shadow:.24,ease:`power3.out`}],[`strings`,.12,28,.6,2.6,{shadow:.35,pin:1,sway:`float hg=clamp(-p.y*.6,0.,1.5); q.x+=uSway*hg*hg*(.012*sin(uTime*.9+p.x*4.)+.005*sin(uTime*1.9+p.y*3.));`}]],exit:.42,roof:.74,thread:({t:e,a:t})=>[{order:23,pts:[...fS(e,.86),...t([[.8,.66],[.46,.44],[.12,.04],[.1,-.4],[0,-.72]])]},{order:19,pts:t([[0,-.72],[.4,-.7],[.78,-.74]])},{order:45,pts:t([[.78,-.76],[.89,-.9],[.8,-1.08],[.58,-1.24],[.44,-1.32],[.42,-1.4]])}],touch:[-.42,.26],play:{ready(e){e.pool=[0,1,2,3].map(()=>[sS(80),sS(60)]);for(let t of e.pool.flat())e.art.add(t.mesh);e.marks=cS(),e.art.add(e.marks.mesh),e.n=0},tick(e,t){for(let n of e.pool.flat())n.tick(t)},hit:()=>!0,tap(e,t,n){let[r,i]=e.pool[e.n++%4];r.throw(t,n,[.9,.28,.03],[1,.62,.05],{spread:1.25,size:1.5,fall:.8}),i.throw(t,n,[.92,.42,.02],[1,.64,.06],{spread:.8,size:9,fall:.1,soft:1}),e.marks.land(t,n),e.sound.toss(),navigator.vibrate?.(14)}}},engagement:{silk:{top:[.44,.05,.18],bot:[.66,.14,.28],shot:[.92,.38,.42],gold:[1,.72,.52],buti:.5,glow:[0,-.38,.75,[.34,.13,.1]]},tone:`gold`,ink:`light`,shade:[.94,.72,.72],petals:.34,sun:[.3,.2],tall:.44,layers:[[`wreath`,-.12,17,.4,2.8,{shadow:.45}],[`rings`,0,20,1.9,2,{shadow:.5,fine:1.25}]],exit:0,roof:.7,arc:[0,-.38,.965,.83],thread:({t:e,a:t})=>[{order:45,pts:[...fS(e,.93),...t([[.95,.36],[.82,.14],[.52,.14],[.24,.12],[.1,0],[.14,-.2]])]},{order:19,pts:t([[.14,-.2],[.1,-.32],[-.02,-.42],[-.16,-.46]])},{order:45,pts:t([[-.16,-.46],[-.3,-.54],[-.3,-.74],[-.14,-.98],[.02,-1.16],[0,-1.4]])}],touch:[.42,.03],play:{hit:(e,t)=>t<.3,tap(e,t,n){e.sound.shimmer(),e.puff.throw(.42,.02,[1,.97,.88],[1,.82,.46],{spread:.9,size:.5,fall:.5})}}},sangeet:{silk:{top:[.07,.04,.2],bot:[.24,.06,.3],shot:[.38,.1,.44],gold:[.8,.5,.86],buti:.3,glow:[0,-.7,1,[.34,.08,.22]],stars:.35},tone:`gold`,ink:`light`,shade:[.52,.4,.62],petals:.12,sun:[0,0],tall:.44,layers:[[`swirls`,-.15,18,.8,2.6,{shadow:.4,sheen:1.15,sway:`vec2 dd=p-vec2(0.,-.86); float d=length(dd); q.xy+=dd*(uSway*.012*sin(d*8.-uTime*2.2)+uPoke*.050*sin(d*10.-uTime*16.))*smoothstep(.1,.7,d);`}],[`dhol`,.05,24,.4,1.9,{shadow:.55,sway:`q.xy=mix(q.xy,vec2(0.,-.86)+(q.xy-vec2(0.,-.86))*1.035,uPoke);`}],[`lights`,-.3,14,.6,1.6,{pin:1}]],lit:1.8,exit:0,roof:.8,pad:.07,thread:({t:e,a:t})=>[{order:45,pts:[...fS(e,.92),...t([[.92,.56],[.86,.16],[.8,-.12],...Array.from({length:31},(e,t)=>{let n=t/30;return[.72-1.44*n,-.2+.2*Math.sin(n*Math.PI)*Math.sin(n*Math.PI)*(t%2?1:-1)*(.55+.45*Math.sin(t*1.3))]}),[-.84,-.3],[-.9,-.7],[-.8,-1.08],[-.4,-1.31],[-.06,-1.33],[0,-1.4]])]}],touch:[.02,-.8],play:{ready(e){e.ring=lS([1,.62,.72]),e.ring.group.position.set(0,-.86,.02),e.ring.group.scale.setScalar(1.9),e.art.add(e.ring.group),e.n=0},hit:(e,t)=>t<.6,tap(e,t){let n=t<.05;e.sound.dhol(n);for(let t of[`swirls`,`dhol`])e.gsap.fromTo(e.cloths[t].u.uPoke,{value:1},{value:0,duration:t===`dhol`?.28:.9,ease:`power2.out`,overwrite:!0});e.ring.group.visible=!0,e.gsap.fromTo(e.ring.u.uK,{value:.12},{value:1.35,duration:n?1.3:.9,ease:`power2.out`,overwrite:!0}),e.gsap.fromTo(e.glow.u.uK,{value:.95},{value:.42,duration:.6,overwrite:!0}),navigator.vibrate?.(n?22:10)}}},wedding:{silk:{top:[1,.83,.62],bot:[1,.64,.4],shot:[1,.9,.68],gold:[1,.96,.82],buti:.4,glow:[0,.1,1,[.14,.16,.12]]},tone:`crimson`,ink:`dark`,shade:[1.04,.98,.92],petals:.25,sun:[0,-.1],tall:.44,layers:[[`dawn`,-.6,8,.4,2.4,{trace:0}],[`mandap`,-.1,20,.9,3.4,{shadow:.5}],[`havan`,.02,24,3.2,1.2,{shadow:.35}]],lit:3.6,glowR:.1,roof:1.05,exit:.5,thread:({t:e,a:t})=>[{order:19,pts:[...fS(e,.94),...t([[.93,.8],[.72,.72],[.4,.8],[.1,.985],[0,.9],[.2,.5],[.48,.2],[.5,0]])]},{order:23,pts:t([[.5,0],...Array.from({length:23},(e,t)=>[.535+.05*Math.sin(t*1.25),-.06-t*.047]),[.5,-1.22],[.5,-1.4]])}],touch:[0,-.13],play:{ready(e){let t=[0,-.13],n=e=>[[-.55,.42],[-.4,.16],[-.25,.05],[-.13,.04],[0,.082],[.1,.112],[.17,.055],[.17,-.055],[.1,-.112],[0,-.082],[-.13,-.04],[-.25,-.05],[-.345,-.12],[-.368,-.185],[-.362,-.245]].map(([t,n])=>[e*t*1.28,n*1.28]),r=e.knot=new bi;r.position.set(t[0],t[1],.03),e.art.add(r);let i={width:.062,twist:.052,per:.01,shadow:{spread:1.7,alpha:.42,offset:[.012,-.02,0]}},a=E9(n(-1),{...i,order:32,colors:dS}),o=E9(n(1),{...i,order:34}),s=E9(n(-1),{...i,order:36,colors:dS,shadow:null}),c=E9(n(-1),{...i,order:36,colors:dS,shadow:null});for(let e of[a,o,s,c])r.add(e.group);let l=[0,0];{let e=[9,9];for(let t=0;t<=400;t++){let n=a.total*t/400,[r,i]=a.at(n);Math.abs(r)<e[i>0?0:1]&&Math.abs(i)<.2&&(e[i>0?0:1]=Math.abs(r),l[i>0?0:1]=n)}}e.tie=t=>{e.k=t;for(let e of[a,o])e.u.uHead.value=e.total*t;[s,c].forEach((e,n)=>{e.u.uTail.value=l[n]-.055,e.u.uHead.value=Math.min(a.total*t,l[n]+.055)})},e.tie(e.tied?1:e.late?.17:0)},late(e){e.gsap.to(e,{k:.17,duration:1.4,ease:`power2.out`,onUpdate:()=>e.tied||e.tie(Math.max(e.k,0))})},hold:!0,hit:(e,t)=>t<.45&&t>-.95,press(e,t){e.pressing=t&&!e.tied},tick(e,t){if(!e.pressing||e.tied)return;let n=e.k;e.tie(Math.min(1,e.k+t/2.1)),Math.floor(e.k*9)>Math.floor(n*9)&&(e.sound.pluck(Math.floor(e.k*9)+1,.24),navigator.vibrate?.(6)),e.k>=1&&this.done(e)},tap(e){e.tied||e.gsap.to(e,{k:1,duration:1.8,ease:`power1.inOut`,overwrite:!0,onUpdate:()=>e.tie(e.k),onComplete:()=>this.done(e)})},done(e){e.tied||(e.tied=!0,e.pressing=!1,e.tie(1),e.sound.shehnai(),navigator.vibrate?.([20,50,40]),e.gsap.fromTo(e.knot.scale,{x:1.1,y:1.1},{x:.96,y:.96,duration:.7,ease:`back.out(2.5)`}),e.puff.throw(0,.1,[.92,.16,.36],[1,.7,.24],{spread:1.5,size:1.5,fall:.55}),e.dust.throw(0,0,[1,.96,.84],[1,.86,.6],{spread:1.3,size:.5,fall:.6}),e.shower(),e.say(`prompt`,`tied`))}}},reception:{silk:{top:[.035,.045,.16],bot:[.2,.13,.36],shot:[.14,.12,.34],gold:[.6,.6,.9],buti:0,glow:[0,.05,.9,[.34,.15,.2]],stars:1.1},tone:`gold`,ink:`light`,shade:[.4,.36,.6],petals:.1,sun:[0,.5],tall:.44,layers:[[`terrace/shore`,-7,10,.3,1.8,{tint:uS(.42,.4,.74),fine:1.1}],[`terrace/lake`,-6,11,.5,1.8,{tint:uS(.34,.38,.78),water:1}],[`floats`,-6,12,2,2,{}],[`terrace/palms`,-2.4,14,.8,1.6,{tint:uS(.34,.44,.62),shadow:.3,sway:u5}],[`terrace/ledge`,-.42,18,1,1,{tint:uS(.6,.54,.84),shadow:.4}],[`terrace/floor`,-.04,25,1.1,1.4,{tint:uS(.62,.52,.8)}],[`terrace/couple`,0,26,1.2,2.4,{tint:uS(.86,.8,.98),shadow:.5,sheen:1.1,fine:1.15}]],lit:2.4,extra:[`burst`],roof:.42,still:!0,thread:({t:e,a:t})=>[{order:24,pts:[...fS(e,.93),...t([[.86,.42],[.46,.31],[-.2,.34],[-.68,.3],[-.88,.08],[-.8,-.26],[-.58,-.6],[-.22,-.86],[.018,-.985]])]},{order:45,pts:t([[.018,-.985],[.05,-1.1],[.02,-1.24],[.05,-1.4]])}],exit:.05,touch:e=>[-.42,Math.max(.46,(e.floor+.42)/2)],play:{ready(e){e.sky=[[1.25,.86,.46],[1.25,.5,.66],[.62,1.15,1.1],[1.2,1.1,.9],[.94,.7,1.28],[1.3,.64,.36]].map((t,n)=>{let r=e.cloth(`burst`,0,6+n*.01,{tint:uS(...t),trace:0,sheen:1.4});return r.u.uHead.value=0,r.busy=!1,r}),e.next=2.6,e.fire=(t,n,r=1,i=.5)=>{let a=e.sky.find(e=>!e.busy);a&&(a.busy=!0,a.group.position.set(t,n,0),a.group.scale.setScalar(r),a.group.rotation.z=Math.random()*.4-.2,a.u.uHead.value=0,a.u.uTail.value=-.1,e.gsap.timeline({onComplete(){a.busy=!1,a.u.uHead.value=0}}).to(a.u.uHead,{value:1,duration:.95,ease:`power3.out`},0).to(a.u.uTail,{value:1.1,duration:1.5,ease:`power1.in`},.75).to(a.group.position,{y:n-.07,duration:2.2,ease:`power1.in`},.2),e.sound.boom(i))}},hit:(e,t)=>t>-.5,tap(e,t,n){e.fire(t,Math.max(.35,n),.85+Math.random()*.5,1),navigator.vibrate?.(18)},tick(e,t,n){if(n&&!e.calm&&(e.next-=t)<0){e.next=.8+Math.random()*1.1;{let t=Math.max(.12,e.floor-.46);e.fire((Math.random()*2-1)*.72,.3+Math.random()*t,.55+Math.random()*.45*Math.min(1.3,t+.5),.22)}}}}},venue:{silk:{top:[.97,.88,.74],bot:[.98,.91,.79],shot:[1,.96,.88],gold:[.9,.7,.46],buti:.2,glow:[0,.3,1,[.03,.02,0]],linen:1},tone:`crimson`,ink:`dark`,shade:[1,.96,.9],petals:.1,sun:[0,.5],tall:.36,layers:[[`map`,-.04,20,.5,2.4,{shadow:.3}],[`hall`,.03,47,3.4,1.3,{shadow:.45,fine:1.3}]],exit:null,floats:!0,roof:1,thread:({t:e,a:t})=>[{order:45,pts:[...fS(e,.95),...t([[.99,.6],[.97,.1],[.95,-.2],...J(S9,4)])]}],play:{ready(e){e.ring=lS([.85,.12,.3]),e.ring.group.position.set(-.52,.42,.02),e.ring.group.scale.setScalar(.5),e.art.add(e.ring.group)},late(e){e.ring.group.visible=!0,e.gsap.fromTo(e.ring.u.uK,{value:0},{value:1.4,duration:2.2,ease:`power2.out`}),e.sound.found()}}}},gS=J([[0,-.66],[-.3,-.6],[-.6,-.5],[-.42,-.36],[-.1,-.42],[.2,-.5],[.56,-.52],[.6,-.3],[.42,-.1],[.14,-.2],[-.14,-.12],[-.42,-.06],[-.4,.14],[-.55,.3],[-.52,.56],[-.32,.46],[-.26,.66],[-.12,.76],[-.08,.92],[0,1.09],[.09,.9],[.13,.74],[.3,.66],[.5,.58],[.55,.34],[.4,.14],[.28,.36],[.14,.56],[-.02,.56],[-.03,.3],[-.045,.1],[.02,-.05],[.13,-.04],[.165,.04],[.115,.065]],10),_S=[.29,.455,.605,.745],vS=[0,.4],yS=[.085,.452],bS=Y/2,xS=[.86,.05,.16],SS=[.03,.44,.3],CS=[1,.96,.88],wS=[.13,.03,.05],TS=[[-.6,[.28,.08,.05]],[-.2,[.5,.2,.09]],[.15,[.74,.4,.17]],[.45,[.89,.6,.3]],[.7,[.95,.73,.43]],[.95,[.99,.86,.62]]],ES=[[-.55,[.2,0,.05]],[-.1,[.38,.01,.09]],[.35,[.62,.03,.14]],[.7,[.8,.1,.2]],[1,[.95,.32,.34]]],eC=[[-.55,[0,.14,.17]],[0,[.01,.28,.3]],[.45,[.04,.47,.46]],[.8,[.25,.7,.62]],[1,[.62,.9,.78]]],tC=e=>K(dx,[1,.84,.48],.5+.5*Math.sin(e*34));function nC(e,t=7){let n=e.length,r=t=>e[U(t,0,n-1)],i=[];for(let e=0;e<n-1;e++)for(let n=0;n<t;n++){let a=n/t,o=r(e-1),s=r(e),c=r(e+1),l=r(e+2);i.push([0,1,2].map(e=>.5*(2*s[e]+(c[e]-o[e])*a+(2*o[e]-5*s[e]+4*c[e]-l[e])*a*a+(3*s[e]-o[e]-3*c[e]+l[e])*a*a*a)))}i.push(e[n-1]);let a=i.slice(1).map((e,t)=>[...i[t],...e]),o=(e,t)=>{let n=9;for(let r of a){let i=y5(e,t,r);i<n&&(n=i)}return n};return o.dir=(e,t)=>{let n=9,r=0;for(let i of a){let a=y5(e,t,i);a<n&&(n=a,r=Math.atan2(i[4]-i[1],i[3]-i[0]))}return r},o.line=i,o.box=rC(i.map(e=>e.slice(0,2)),Math.max(...e.map(e=>e[2]))+.02),o}var rC=(e,t=.02)=>[Math.min(...e.map(e=>e[0]))-t,Math.min(...e.map(e=>e[1]))-t,Math.max(...e.map(e=>e[0]))+t,Math.max(...e.map(e=>e[1]))+t];function iC(e){let t=e.length,n=(n,r)=>{let i=9,a=1;for(let o=0,s=t-1;o<t;s=o++){let t=e[o],c=e[s],l=c[0]-t[0],u=c[1]-t[1],d=n-t[0],f=r-t[1],p=U((d*l+f*u)/(l*l+u*u||1)),m=d-l*p,h=f-u*p;i=Math.min(i,m*m+h*h),t[1]>r!=c[1]>r&&n<(c[0]-t[0])*(r-t[1])/(c[1]-t[1])+t[0]&&(a=-a)}return a*Math.sqrt(i)};return n.box=rC(e),n}var aC=e=>Object.assign((t,n)=>e(-t,n),{box:[-e.box[2],e.box[1],-e.box[0],e.box[3]],dir:e.dir&&((t,n)=>Y-e.dir(-t,n))}),oC=(e,t,n,r=.004)=>{let i=e(t+r,n)-e(t-r,n),a=e(t,n+r)-e(t,n-r),o=Math.hypot(i,a)||1;return[i/o,a/o]},sC=(e,t,n=.06,{lift:r=0,l:i=[-.4,.62]}={})=>(a,o)=>{let s=-e(a,o),[c,l]=oC(e,a,o),u=U(1-s/n);return C8(t,(i[0]*c+i[1]*l)*u+.66*Math.sqrt(1-u*u*.97)+r)},cC=(e,t)=>[e[0]*(1-.62*t),e[1]*(1-.8*t),e[2]*(1-.82*t)],lC=(e,t,n,r,i=.035,a=.42)=>(o,s)=>cC(e(o,s),a*G(i,-i*.4,t(o-n,s-r))),uC=(e,t,n)=>{let r=rx(t.box,(e,n)=>t(e,n)<0),i=n.color;return e.fill(r,{dir:.4,frame:.4,w:.0125,len:.034,under:0,tight:.62,vary:.02,color:(e,t)=>S8(i(e,t),.86)}),e.fill(r,{w:.0068,len:.044,vary:.025,wob:.035,under:0,tight:.66,...n})},dC=(e,t=0)=>(n,r)=>{let[i,a]=oC(e,n,r,.008);return Math.atan2(i,-a)+t};function fC(e,t=.0085,n=0){let[r,i,a,o]=e.box,s=Math.ceil((a-r)/t)+1,c=Math.ceil((o-i)/t)+1,l=new Float32Array(s*c),u=new Map,d=new Map;for(let a=0;a<c;a++)for(let o=0;o<s;o++)l[a*s+o]=e(r+o*t,i+a*t)-n;let f=(e,n,a)=>{let o=(n*s+e)*2+a;if(!u.has(o)){let c=l[n*s+e],d=c/(c-(a?l[(n+1)*s+e]:l[n*s+e+1]));u.set(o,a?[r+e*t,i+(n+d)*t]:[r+(e+d)*t,i+n*t])}return o},p=(e,t)=>{for(let[n,r]of[[e,t],[t,e]])d.has(n)||d.set(n,[]),d.get(n).push(r)};for(let e=0;e<c-1;e++)for(let t=0;t<s-1;t++){let n=l[e*s+t]<0,r=l[e*s+t+1]<0,i=l[(e+1)*s+t+1]<0,a=l[(e+1)*s+t]<0,o=[];n!==r&&o.push(f(t,e,0)),r!==i&&o.push(f(t+1,e,1)),i!==a&&o.push(f(t,e+1,0)),a!==n&&o.push(f(t,e,1)),o.length===2?p(o[0],o[1]):o.length===4&&(p(o[0],o[1]),p(o[2],o[3]))}let m=[],h=new Set;for(let e of d.keys()){if(h.has(e))continue;let t=[e];h.add(e);for(let n=e;;){let e=d.get(n).find(e=>!h.has(e));if(e===void 0)break;h.add(e),t.push(e),n=e}if(t.length>8){let n=t.map(e=>u.get(e));d.get(t[t.length-1]).includes(e)&&n.push(n[0]),m.push(n)}}return m}var pC=(e,t,{w:n=.0062,color:r=tC,keep:i,len:a=.024,gloss:o=.9}={})=>{for(let s of fC(t)){let t=[],c=()=>{t.length>3&&e.line(t,{w:n,len:a,color:r,gloss:o}),t=[]};for(let e of s)!i||i(e[0],e[1])?t.push(e):c();c()}},mC=(e,t,n,r,i)=>{e.knot(t,n,r*1.42,fx,.9),e.knot(t,n,r*1.18,X,1),e.knot(t,n,r*.86,i,.35),e.add(t-r*.28,n+r*.32,.6,r*.45,r*.24,[1,.86,.8],.3)},hC=(e,t,n,r=1.9,i=CS)=>tx(t,n*r).forEach(([t,r])=>{e.knot(t,r,n*1.12,[.52,.34,.22]),e.knot(t-n*.06,r+n*.08,n*.92,i,.25)}),gC=tx(gS,.05),_C=(e,t)=>{let n=9,r=0;for(let i of gC){let a=(e-i[0])**2+(t-i[1])**2;a<n&&(n=a,r=i[3])}return U(.02+.9*r+.16*Math.sqrt(n),.01,.97)};function vC(e,t,n,r){let i=iC(J([[t-r,n-r*.1],[t-r*.62,n-r*.62],[t+r*.62,n-r*.62],[t+r,n-r*.1],[t+r*.52,n+r*.55],[t+r*.1,n+r*1.25],[t-r*.1,n+r*1.25],[t-r*.52,n+r*.55]],5,!0));uC(e,i,{dir:e=>bS+(e-t)/r*.5,w:.0066,len:.026,color:sC(i,[[-.5,[.72,.52,.36]],[.1,[.92,.8,.62]],[.6,[.99,.93,.8]],[1,[1,.98,.9]]],r*.6)});for(let i of[-.55,0,.55])e.line(J([[t+i*r*.95,n-r*.45],[t+i*r*.92,n+r*.05],[t+i*r*.4,n+r*.7],[t,n+r*1.18]],4),{w:.003,len:.012,color:[.8,.62,.44]})}var yC=(e,t)=>y5(e,t,[-.05,-.125,.216,.05,-.125,.216]),bC=Object.assign((e,t)=>x5(yC(e,t),y5(e,t,[-.165,.15,.095,.165,.15,.095]),.1),{box:[-.3,-.36,.3,.28]}),xC=nC([[0,.44,.088],[-.003,.35,.075],[-.022,.25,.061],[-.046,.14,.051],[-.044,.03,.043],[.006,-.056,.037],[.086,-.078,.032],[.156,-.04,.027],[.172,.026,.0225],[.134,.062,.0185],[.1,.04,.015]],7),SC=(e,t)=>{let n=Math.abs(e);return x5(x5(Math.hypot(n-.066,t-.59)-.112,y5(n,t,[0,.5,.166,.018,.5,.152]),.06),y5(n,t,[.03,.44,.124,.022,.345,.082]),.06)},CC=Object.assign((e,t)=>x5(SC(e,t),xC(e,t),.045),{box:[-.23,-.13,.23,.72]}),wC=iC(J([[-.12,.64],[-.215,.712],[-.335,.706],[-.428,.628],[-.446,.52],[-.404,.424],[-.33,.34],[-.262,.262],[-.218,.25],[-.196,.3],[-.172,.372],[-.13,.42]],6,!0)),TC=(e,t,n,r,i,a=3,o=xS)=>{for(let o=0;o<a;o++){let s=(o-(a-1)/2)*.0145,c=t+Math.cos(r)*s,l=n+Math.sin(r)*s,u=r+bS,d=Array.from({length:9},(e,t)=>{let n=t/4-1;return[c+Math.cos(u)*n*i+Math.cos(r)*.006*(1-n*n),l+Math.sin(u)*n*i+Math.sin(r)*.006*(1-n*n)]});e.satin(d,.0068,{w:.0068,lean:.1,gloss:.95,color:e=>K(fx,[1,.88,.54],.25+.75*Math.exp(-(((e-.4)*4.2)**2)))})}o&&mC(e,t+Math.cos(r)*.004,n+Math.sin(r)*.004,i*.26,o)},EC=(e,t,n,r={})=>{uC(e,t,{dir:t.dir,w:.0074,len:.036,color:r.color||sC(t,TS,n,r)}),pC(e,t,{w:.005,color:[.7,.38,.16],gloss:.7,keep:r.keep})},ew=(e,t,n)=>{let r=Math.cos(2*e)*(1-n)+Math.cos(2*t)*n,i=Math.sin(2*e)*(1-n)+Math.sin(2*t)*n;return Math.atan2(i,r)/2},tw={invocation:{lamp:function(){let e=new ax(-.24,-.24,.24,.05,204),t=[[-.5,[.26,.1,.03]],[.1,[.52,.27,.07]],[.5,[.8,.51,.18]],[.85,[.98,.76,.38]],[1,[1,.9,.62]]];e.when=()=>.5,t5(e,0,[[-.216,.108],[-.204,.112],[-.194,.092],[-.18,.05],[-.166,.03],[-.152,.036],[-.14,.06]]),e.fill(rx([-.17,-.07,.17,0],(e,t)=>(e/.158)**2+((t+.034)/.024)**2<1),{dir:0,w:.007,len:.034,gloss:.4,color:(e,t)=>K([.16,.05,.02],[.46,.21,.05],G(-.03,-.055,t))});let n=iC(J([[-.196,.004],[-.15,-.036],[-.08,-.052],[0,-.057],[.08,-.052],[.15,-.036],[.196,.004],[.172,-.062],[.118,-.116],[.048,-.146],[-.048,-.146],[-.118,-.116],[-.172,-.062]],6,!0));uC(e,n,{dir:(e,t)=>Math.atan2(t-.1,e)+bS,frame:0,w:.0072,len:.034,gloss:.9,color:sC(n,t,.055)}),pC(e,n,{w:.0052,color:[1,.8,.42],gloss:1});for(let t=-4;t<=4;t++){let n=t*.034,r=-.094+.0022*t*t;for(let t=-1;t<=1;t++)e.add(n+t*.0055,r+.004-Math.abs(t)*.003,bS-t*.45,.026,.0062,K([.98,.72,.34],fx,Math.abs(t)*.4),.95);e.knot(n,r-.014,.0052,t%2?xS:CS,.4)}return hC(e,J([[-.108,-.116],[0,-.14],[.108,-.116]],10),.0046,2.1),e.line(J([[-.052,-.04],[-.018,-.026],[0,-.006],[.001,.01]],8),{w:.011,len:.02,color:e=>K([.98,.92,.8],[.34,.16,.08],G(.72,1,e))}),e},ganesh:function(){let e=new ax(-.86,-.72,.86,1.14,202);e.when=_C,function(e){for(let t of[-1,1])EC(e,nC([[t*.215,.165,.074],[t*.36,.108,.062],[t*.475,.128,.052],[t*.53,.225,.042],[t*.545,.318,.032]]),.045),TC(e,t*.374,.11,t<0?Y-.05:.05,.062,3,SS),TC(e,t*.541,.285,bS-t*.1,.037,3,null);let t=[[-.518,.237],[-.5820000000000001,.597]];e.satin(t,.0088,{w:.0075,lean:.15,gloss:.95,color:e=>K(dx,[1,.88,.54],.5+.5*Math.sin(e*26))});{let[n,r]=t[1];e.satin(J([[n,r],[n-.006,r+.045],[n-.01,r+.095]],6),e=>.017*(1-e)**.7+.002,{w:.0068,lean:.4,gloss:.95,color:tC}),e.satin(J([[n+.004,r+.018],[n+.052,r+.034],[n+.078,r+.002],[n+.058,r-.036]],7),e=>.0135*(1-e*.85)+.001,{w:.0066,lean:.4,gloss:.95,color:tC}),mC(e,n+.001,r+.012,.0115,xS),e.knot(t[0][0],t[0][1],.0145,X,1)}let n=J([[.548,.33199999999999996],[.5980000000000001,.427],[.6140000000000001,.522],[.554,.584],[.49200000000000005,.528],[.512,.432],[.552,.33199999999999996],[.5820000000000001,.26699999999999996],[.5640000000000001,.20199999999999999]],9);e.satin(n,.0092,{w:.0082,lean:.75,gloss:.25,color:e=>K([.62,.02,.16],[1,.36,.42],.5+.5*Math.sin(e*170))});for(let t of[-.01,0,.01])e.add(.5640000000000001+t*.7,.16999999999999998,bS+t*9,.062,.0074,[.86,.09,.26],.2);e.knot(.5640000000000001,.19999999999999998,.0125,X,1);for(let t of[-1,1]){let n=t*.547;EC(e,nC([[n,.31999999999999995,.033],[n,.362,.035]]),.03);for(let r=0;r<4;r++){let i=.32399999999999995+r*.0205,a=nC([[n-t*.03,i+.002,.0112],[n+t*.004,i+.005,.0122],[n+t*.03,i-.001,.0105]],3);uC(e,a,{dir:0,w:.0058,len:.022,color:sC(a,TS,.011,{lift:.08})}),pC(e,a,{w:.0032,len:.012,color:[.62,.3,.17],gloss:.2}),e.add(n-t*.031,i+.002,bS,.012,.0062,[.93,.36,.34],.1)}}}(e),function(e){for(let t of[-1,1]){let n=J([[.205,.225],[.3,.15],[.42,.01],[.545,-.105],[.64,-.185],[.655,-.29],[.585,-.36],[.59,-.455],[.68,-.5],[.765,-.44]].map(([e,n])=>[e*t,n]),12),r=e=>(.013+.04*Math.abs(Math.cos(e*7.2+.25)))*G(1.02,.9,e)+.002,i=e=>Math.cos(e*7.2+.25)<0;e.satin(n,r,{w:.0082,lean:.3,gloss:.12,vary:.04,color:e=>{let t=Math.abs(Math.cos(e*7.2+.25));return S8(C8(eC,(i(e)?.02:.32)+.42*t+.1*Math.sin(e*90)),.8)}});let a=tx(n,.008);for(let t of[-1,1])for(let[n,i]of[[1,.0066],[.76,.0042]])e.line(a.map(([e,i,a,o])=>[e+Math.cos(a+bS)*r(o)*t*n,i+Math.sin(a+bS)*r(o)*t*n]),{w:i,len:.018,color:tC,gloss:.95});for(let[t,a,o,s]of tx(n,.034))r(s)>.036&&!i(s)&&i7(e,t,a,.0092);let[o,s]=n[n.length-1];for(let n=-2;n<=2;n++)e.add(o+t*.02,s+.012+n*.004,t>0?.7+n*.16:Y-.7-n*.16,.046,.0062,X,.9)}}(e),function(e){for(let t of[wC,aC(wC)]){let n=t===wC?-1:1,r=n*.125,i=(e,t)=>Math.atan2(t-.505,e-r),a=sC(t,TS,.05);uC(e,t,{dir:i,frame:0,w:.008,len:.046,color:(e,o)=>{let s=-t(e,o),c=Math.hypot(e-r,o-.505),l=.5+.5*Math.sin(i(e,o)*13*n+c*5),u=a(e,o);return u=K(u,K([.52,.17,.11],[.86,.46,.27],l*.7+.3*G(.08,.3,c)),G(.03,.052,s)*.92),S8(u,.7+.34*G(.02,.15,c))}});for(let n of fC(t,.0085,-.036))e.line(n,{w:.0048,len:.018,color:[.96,.74,.44],gloss:.75});pC(e,t,{w:.007});for(let[n,r]of fC(t,.0085,-.018).entries())n||tx(r,.03).forEach(([t,n],r)=>e.knot(t,n,.0048,r%3?X:xS,.7))}}(e),function(e){let t=-.56,n=(t,n,r,i,a,o)=>{let s=Math.sign(r-n),c=Math.abs(r-n),l=t+a,u=iC(J([[t-i*.55,n],[t-i+a*.35,n+s*c*.42],[t-i*.45+a*.8,n+s*c*.82],[l,r],[t+i*.45+a*.8,n+s*c*.82],[t+i+a*.35,n+s*c*.42],[t+i*.55,n]],5,!0));uC(e,u,{dir:(e,n)=>bS+(e-t-a*.5)/i*.55*-s,w:.0084,len:.038,color:(e,s)=>{let c=U((s-n)/(r-n)),l=Math.abs(e-t-a*c)/i;return S8(C8(o,c*.9+l*l*.25),1.04-.16*l)}}),pC(e,u,{w:.0056,len:.02}),e.line(J([[t+a*.1,n+s*c*.12],[t+a*.4,n+s*c*.5],[t+a*.75,n+s*c*.8]],5),{w:.0045,len:.018,color:[1,.8,.56],gloss:.7})},r=[[0,[.38,.02,.1]],[.4,[.68,.11,.22]],[.8,[.9,.44,.42]],[1,[1,.8,.66]]],i=[[0,[.3,.01,.08]],[.45,[.58,.07,.18]],[.85,[.84,.34,.35]],[1,[.97,.68,.56]]],a=(e,t,r,i,a,o)=>{let s=Array.from({length:e},(t,n)=>(n+.5)/e*2-1).sort((e,t)=>Math.abs(t)-Math.abs(e));for(let e of s){let s=e*1.42,c=Math.sin(s)*.6*t,l=.072*a*(.42+.58*Math.cos(s));n(c,r+.03*(1-Math.cos(s)),i+(i>r?.045:.04)*(1-Math.cos(s)),l,Math.sin(s)*.045,o)}};a(12,1,t,-.425,1.12,r),a(13,.95,-.5650000000000001,-.672,1.02,i),a(11,.93,t,-.468,1.06,r);let o=(e,t)=>Array.from({length:41},(n,r)=>{let i=(r/40*2-1)*1.45;return[Math.sin(i)*.6*.95,e+t*(1-Math.cos(i))]});e.satin(o(t,.03),.0135,{w:.0082,lean:.4,gloss:.95,color:e=>K(fx,[1,.86,.5],.35+.6*Math.exp(-(((e-.36)*4)**2)))}),hC(e,o(t,.03),.0084,2.5)}(e),function(e){let t=(t,n={})=>{let r=sC(t,ES,n.r||.07);uC(e,t,{dir:(e,n)=>t.dir(e,n)+.1,w:.008,len:.046,gloss:.1,color:(e,i)=>{let a=.5+.5*Math.sin(t(e,i)*115+e*16+i*10+(n.p||0));return S8(r(e,i),.78+.36*a)}}),pC(e,t,{w:.0068})};for(let n of[1,-1]){let r=nC([[n*.06,-.345,.09],[n*.25,-.345,.106],[n*.42,-.385,.086],[n*.478,-.418,.066]]);t(r,{p:n}),tx(r.line.map(e=>e.slice(0,2)),.052).forEach(([t,n],r)=>{for(let r of[-.045,.02])i7(e,t+(r>0?.02:0),n+r,.0092)});let i=nC([[n*.472,-.44,.056],[n*.31,-.486,.053],[n*.13,-.506,.046],[n*-.02,-.508,.04]]);t(i,{r:.045,p:2});for(let t=0;t<6;t++){let[n,r]=i.line[4+t*2];Math.abs(n)>.09&&i7(e,n,r,.0092)}}for(let t of[1,-1]){let n=e=>t*e,r=iC(J([[n(.098),-.47],[n(.15),-.478],[n(.205),-.47],[n(.24),-.478],[n(.25),-.512],[n(.232),-.54],[n(.18),-.544],[n(.13),-.548],[n(.096),-.54]],5,!0));for(let t=0;t<5;t++){let r=-.478-t*.0148,i=.246+.007*Math.cos((t-1.2)*.8),a=t?.009:.0118,o=nC([[n(i),r,a],[n(i+.02-t*.0022),r+.001,a*.86]],2);uC(e,o,{dir:0,w:.005,len:.014,color:sC(o,TS,.009,{lift:.1})}),pC(e,o,{w:.003,len:.01,color:[.52,.22,.12],gloss:.2}),e.knot(n(i+.021-t*.0022),r+.001,.0044,[.8,.1,.16])}EC(e,r,.03),e.line(J([[n(.12),-.543],[n(.18),-.539],[n(.236),-.533]],6),{w:.007,len:.016,color:[.76,.07,.15]});for(let t of[0,.013,.026])e.satin([[n(.108+t),-.468],[n(.114+t),-.508],[n(.108+t),-.546]],.0058,{w:.006,gloss:.95,color:tC});hC(e,[[n(.15),-.476],[n(.155),-.508],[n(.15),-.542]],.005,2.1)}let n=-.33,r=-.64;for(let t=0;t<9;t++){let i=(t-4)/4,a=i*.03,o=i*.096,s=iC(J([[a-.006,n],[W(a,o,.45)-.009,W(n,r,.5)],[o-.015,r+.03*i*i],[o,-.65+.03*i*i],[o+.015,r+.03*i*i],[W(a,o,.45)+.009,W(n,r,.5)],[a+.006,n]],4,!0));uC(e,s,{dir:Math.atan2(-.31,o-a),w:.0074,len:.04,gloss:.15,color:(e,t)=>{let n=(t-r)/.31,i=(e-W(o,a,U(n)))/.015,s=G(.24,.19,n);return K(S8(C8(ES,.5-i*.55),1),K(dx,X,.5-i*.4),s)}}),pC(e,s,{w:.0044,len:.018,color:[.92,.6,.26]})}}(e);{let t=lC(sC(bC,TS,.125),xC,.016,-.022,.04,.46);t=lC(t,SC,0,-.045,.055,.46),uC(e,bC,{dir:(e,t)=>ew(dC(yC)(e,t),bS,G(-.02,.12,t)),frame:0,len:.05,color:(e,n)=>cC(t(e,n),.55*G(.12,.235,n)*G(.27,.16,Math.abs(e)))}),pC(e,bC,{w:.005,color:[.66,.34,.13],gloss:.8,keep:(e,t)=>t<.18})}let t=J([[-.252,-.205],[-.19,-.284],[-.095,-.334],[0,-.348],[.095,-.334],[.19,-.284],[.252,-.205]],9);return e.satin(t,.0135,{w:.0066,lean:.1,gloss:.95,color:e=>K(fx,[1,.87,.52],.3+.65*Math.abs(Math.sin(e*24)))}),tx(t,.044).forEach(([t,n],r)=>mC(e,t,n,.008,r%2?SS:xS)),function(e){EC(e,nC([[-.25,.155,.074],[-.352,.036,.063],[-.418,-.1,.052]]),.05),TC(e,-.346,.044,-2.1,.064,3,xS),EC(e,nC([[-.42,-.112,.051],[-.432,-.03,.045],[-.424,.06,.032]]),.04),EC(e,nC([[.25,.155,.074],[.352,.036,.063],[.414,-.092,.052]]),.05),TC(e,.346,.044,-1.05,.064,3,xS),EC(e,nC([[.418,-.098,.051],[.408,-.152,.047],[.37,-.188,.04],[.306,-.202,.031]]),.04)}(e),function(e){let t=(e,t,n,r=30)=>S5(-e,t,e,t,n,r);e.line(J([[-.185,.205],[-.15,.06],[-.04,-.14],[.1,-.285],[.15,-.312]],12),{w:.0052,len:.02,color:[1,.95,.8],gloss:.4}),tx(J([[-.236,.205],[-.232,.06],[-.18,-.11],[-.085,-.225],[0,-.262],[.085,-.225],[.18,-.11],[.232,.06],[.236,.205]],10),.0142).forEach(([t,n,r],i)=>{if(i%6>3)for(let i=-1;i<=1;i++)e.knot(t+Math.cos(r+bS)*i*.013+(e.r()-.5)*.005,n+Math.sin(r+bS)*i*.013,.008,i?[.93,.85,.7]:CS);else i%2==0&&e.marigold(t,n,.0222,i%6?.75:.15)}),function(e,t,n,r){for(let i=0;i<5;i++){let a=bS+i*2*Y/5+.3,o=Math.cos(a),s=Math.sin(a),c=(e,i)=>[t+(o*e-s*i)*r,n+(s*e+o*i)*r],l=iC(J([c(.04,0),c(.42,.36),c(.86,.4),c(1.02,.06),c(.92,-.32),c(.44,-.32)],5,!0));uC(e,l,{dir:(e,r)=>Math.atan2(r-n,e-t),frame:a,w:.006,len:.024,color:(e,a)=>S8(C8([[0,[.3,0,.04]],[.4,[.7,.02,.09]],[1,[.96,.2,.17]]],Math.hypot(e-t,a-n)/r),.9+.2*q(i,4))}),pC(e,l,{w:.003,len:.01,color:[.44,0,.06],gloss:.1})}e.line(J([[t,n],[.0156,-.26480000000000004],[.03432,-.25232]],6),{w:.0056,len:.012,color:[1,.78,.36],gloss:.4});for(let i=0;i<7;i++)e.knot(t+r*(.5+.26*q(i,1)),n+r*(.22+.24*q(i,2)),.0034,[1,.9,.46])}(e,0,-.27,.052);for(let t of[-1,0,1])for(let n of[-1,1])e.leaf(t*.018,-.312,-bS+t*.42+n*.11,.058,.005,K([.1,.34,.14],[.44,.64,.24],.5+t*.3));e.satin(t(.196,.228,.112),.0165,{w:.0068,lean:.1,gloss:.95,color:e=>K(fx,[1,.87,.52],.32+.6*Math.abs(Math.sin(e*30)))}),tx(t(.196,.228,.112),.036).forEach(([t,n],r)=>mC(e,t,n,.0088,r%2?xS:SS)),hC(e,t(.206,.216,.136),.0056,2),tx(t(.2,.205,.14),.036).forEach(([t,n])=>e.add(t,n-.01,bS,.017,.008,X,.95))}(e),function(e){let t=sC(CC,TS,.085),n=(e,t,n,r,i,a)=>Math.exp(-(((e-n)/i)**2)-((t-r)/a)**2),[r,i]=yS;uC(e,CC,{dir:(e,t)=>{let n=xC.dir(e,t);return ew(Math.atan2(t-.3,e||.001),n,G(.46,.34,t))},frame:bS,w:.0062,len:.044,color:(e,a)=>{let o=Math.abs(e),s=t(e,a);s=K(s,[.5,.19,.09],.5*n(o,a,r+.004,i+.004,.056,.03)),s=K(s,[.98,.8,.52],.45*n(o,a,.055,.56,.05,.05)+.3*n(o,a,0,.4,.03,.09)),s=K(s,[.9,.42,.24],.34*n(o,a,.112,.392,.034,.026));let c=.074+.02*G(.4,.32,a);return S8(s,1-.34*Math.exp(-(((o-c)/.011)**2))*G(.44,.385,a)*G(.26,.33,a))}}),pC(e,CC,{w:.005,color:[.66,.34,.13],gloss:.7});let a=xC.line;for(let t=10;t<a.length-5;t++){let[n,r,i]=a[t],[o,s]=a[t+1],c=Math.atan2(s-r,o-n),l=c+bS;r>.3&&t<20||e.line(Array.from({length:7},(e,t)=>{let a=t/3-1,o=i*.7;return[n+Math.cos(l)*a*o+Math.cos(c)*.01*(1-a*a),r+Math.sin(l)*a*o+Math.sin(c)*.01*(1-a*a)]}),{w:.003,len:.012,color:[.66,.36,.17],gloss:.1})}for(let t=5;t<17;t++){let[n,r,i]=a[t],[o,s]=a[t+1],c=Math.atan2(s-r,o-n)+bS;if(t%3==2){for(let t=0;t<5;t++){let i=t*2*Y/5+bS;e.knot(n+Math.cos(i)*.008,r+Math.sin(i)*.008,.0044,[.78,.05,.13])}e.knot(n,r,.0042,X,.9)}else for(let t of[-1,1])for(let[a,o]of[[.26,.0034],[.44,.0028]])e.knot(n+Math.cos(c)*t*i*a,r+Math.sin(c)*t*i*a-a*.012,o,[1,.94,.8])}}(e),function(e){let t=(t,n)=>{let r=n?[[t*.06,.366,.0165],[t*.088,.324,.015],[t*.124,.298,.011],[t*.164,.302,.005]]:[[t*.06,.366,.0165],[t*.082,.332,.015],[t*.096,.317,.0138]],i=nC(r,5);uC(e,i,{dir:i.dir,w:.0062,len:.026,gloss:.2,color:sC(i,[[-.5,[.62,.42,.28]],[.1,[.92,.78,.6]],[.55,[1,.97,.88]],[1,[1,1,.97]]],.017)}),pC(e,i,{w:.0036,len:.013,color:[.62,.36,.2],gloss:.2});let a=r[0],o=r[1],s=Math.atan2(o[1]-a[1],o[0]-a[0]);if(TC(e,W(a[0],o[0],.45),W(a[1],o[1],.45),s,.0195,2,null),!n){let t=r[2];TC(e,t[0],t[1],s,.0165,2,null),e.knot(t[0]+.012*Math.cos(s),t[1]+.012*Math.sin(s),.0105,X,1)}};t(-1,!0),t(1,!1);for(let t of[-1,1]){let n=nC([[t*.05,.384,.019],[t*.058,.374,.0192]],3);uC(e,n,{dir:bS+t*.6,w:.0056,len:.018,color:sC(n,TS,.024,{lift:-.14})}),pC(e,n,{w:.0036,len:.012,color:[.5,.2,.1],gloss:.2,keep:(e,t)=>t<.374&&Math.abs(e)>.046})}for(let t of[-1,1]){let[n,r]=yS,i=e=>t*(n+e);e.line(J([[i(-.052),r-.004],[i(-.028),r-.014],[i(.002),r-.018],[i(.032),r-.011],[i(.06),r+.006]],8),{w:e=>.0034+.004*Math.sin(Y*Math.min(1,e*1.05)),len:.014,color:wS,gloss:.2}),e.line(J([[i(-.044),r+.016],[i(-.016),r+.03],[i(.018),r+.03],[i(.06),r+.015]],8),{w:.0034,len:.013,color:[.46,.18,.09]}),e.line(J([[i(-.046),r+.04],[i(-.016),r+.058],[i(.026),r+.06],[i(.074),r+.04]],8),{w:e=>.0024+.0028*Math.sin(Y*e**.7),len:.014,color:[.44,.18,.08]}),e.line(J([[i(.018),.347],[i(.036),.35],[i(.054),.364],[i(.06),.38]],6),{w:.0036,len:.012,color:[.54,.22,.12]})}e.line(J([[-.04,.578],[-.032,.536],[0,.512],[.032,.536],[.04,.578]],8),{w:.0078,len:.016,color:[.98,.68,.18],gloss:.5}),e.satin([[0,.528],[0,.556],[0,.592]],e=>.01*Math.sin(Y*(e*.92+.06)**.62)+.001,{w:.0052,lean:.35,color:e=>K([.86,.04,.12],[.66,.01,.1],e),gloss:.15}),e.knot(0,.498,.0056,[.8,.04,.12])}(e),function(e){let t=[[-.5,[.3,.12,.03]],[.1,[.56,.3,.08]],[.5,[.78,.5,.17]],[.8,[.93,.68,.3]],[1,[1,.84,.5]]];t5(e,0,[[.93,.03],[.948,.046],[.97,.04],[.984,.02],[.996,.029],[1.01,.014],[1.044,.003]]),t5(e,0,[[.64,.15],[.72,.14],[.8,.11],[.87,.074],[.94,.034]],.72);let n=(n,r,i,a,o,s)=>{let c=Array.from({length:i},(e,t)=>((t+.5)/i*2-1)*1.36).sort((e,t)=>Math.abs(t)-Math.abs(e));for(let i of c){let c=.3+.7*Math.cos(i),l=Math.sin(i)*r,u=o*c,d=n-.016*Math.cos(i),f=Math.sin(i)*.018,p=iC(J([[l-u*.8,d],[l-u+f*.4,d+a*.38],[l-u*.5+f*.8,d+a*.74],[l+f,d+a],[l+u*.5+f*.8,d+a*.74],[l+u+f*.4,d+a*.38],[l+u*.8,d]],5,!0));uC(e,p,{dir:e=>bS-(e-l)/u*.5,frame:bS,w:.006,len:.024,gloss:.95,color:sC(p,t,.022)}),pC(e,p,{w:.0036,len:.012,color:[.98,.76,.38],gloss:1}),e.knot(l+f*.3,d+a*.4,.0135*c,fx,.9),e.knot(l+f*.3,d+a*.4,.01*c,s,.35)}hC(e,Array.from({length:21},(e,t)=>{let i=(t/10-1)*1.45;return[Math.sin(i)*r*1.02,n-.016*Math.cos(i)]}),.0054,2.05)};n(.88,.06,4,.082,.026,xS),n(.812,.092,5,.09,.03,SS),n(.738,.122,6,.098,.033,xS),n(.662,.148,7,.104,.035,SS);let r=(e,t,n)=>Array.from({length:25},(r,i)=>{let a=i/12-1;return[a*t,e-n*(1-a*a)]});e.satin(r(.664,.172,.034),.0215,{w:.0066,lean:.08,gloss:.95,color:e=>K(fx,[1,.87,.52],.25+.75*Math.exp(-(((e-.4)*3.2)**2)))}),hC(e,r(.64,.174,.034),.006,2),hC(e,r(.688,.172,.034),.005,2);for(let t=0;t<9;t++){let n=(t/8*2-1)*.9;mC(e,n*.172,.664-.034*(1-n*n),t===4?.0135:.0105,t===4||t%2?xS:SS)}for(let t=-3;t<=3;t++){let n=t*.034,r=.612+.0036*t*t;e.add(n,r-.006,bS,.016,.007,X,.95),e.knot(n,r-.018,.0046,CS,.3)}for(let t=0;t<=20;t++){let n=-Y*1.1+t/20*Y*1.2,r=.0082*Math.sin(Y*t/20)+.0012;e.add(0+Math.cos(n)*.026,1.086+Math.sin(n)*.026,n,r*2,.0054,[1,.96,.82],.9)}e.sequin(0,1.094,.0076,X);for(let t of[-1,1]){let n=t*.182;for(let t=0;t<10;t++){let r=t/10*2*Y;e.leaf(n+Math.cos(r)*.012,.66+Math.sin(r)*.012,r,.024,.0068,[.82,.54,.19],.95)}mC(e,n,.66,.0125,xS);let r=t*.196;e.line(J([[t*.184,.63],[t*.2,.52],[r,.41200000000000003]],8),{w:.005,len:.016,color:tC,gloss:.95}),mC(e,r,.392,.0165,xS),hC(e,ex(r,.392,.027,.027,0,20),.005,2.1);for(let t=-2;t<=2;t++)e.line([[r+t*.0098,.364],[r+t*.0105,.332+.005*t*t]],{w:.0038,len:.012,color:X,gloss:.9}),e.knot(r+t*.0105,.327+.005*t*t,.0054,CS,.3)}}(e),function(e){let t=-.42,n=.118,r=nC([[-.418,.096,.036],[t,.13799999999999998,.042]],4),i=[[-.034,.052,-.052,.112,.0118],[-.012,.062,-.018,.136,.0126],[.012,.061,.014,.134,.0126],[.034,.05,.044,.112,.0116]],a=nC([[-.39399999999999996,.102,.017],[-.366,.13599999999999998,.014],[-.36,.174,.0112]],4);for(let[r,a,o,s,c]of i){let i=nC([[t+r,n+a-.02,c+.001],[t+(r+o)/2,n+(a+s)/2,c],[t+o,n+s,c-.002]],4);uC(e,i,{dir:i.dir,w:.006,len:.026,color:sC(i,TS,.0125,{lift:.1})}),pC(e,i,{w:.0036,len:.013,color:[.62,.3,.17],gloss:.2}),e.knot(t+o,n+s+.002,.006,[.9,.26,.26])}let o=Object.assign((e,t)=>x5(r(e,t),a(e,t),.018),{box:[-.48,.04799999999999999,-.32999999999999996,.208],dir:r.dir});uC(e,o,{dir:bS,w:.0064,len:.028,color:sC(o,TS,.03,{lift:.06})}),pC(e,a,{w:.0036,len:.013,color:[.62,.3,.17],gloss:.2,keep:(e,t)=>r(e,t)>-.004});for(let t=0;t<8;t++){let n=t/8*2*Y+.2;e.add(-.418+Math.cos(n)*.013,.128+Math.sin(n)*.013,n,.017,.0084,t%2?[.84,.09,.2]:[.94,.26,.26],.05)}e.knot(-.418,.128,.0058,X,.9),TC(e,-.424,.062,1.5,.037,3,null)}(e),function(e){let t=.252,n=nC([[.322,-.198,.031],[.262,-.206,.029],[.205,-.192,.018]],5);vC(e,.216,-.118,.03),vC(e,.288,-.118,.03),vC(e,t,-.11,.033);let r=iC(J([[.16999999999999998,-.132],[.188,-.176],[.23,-.194],[.274,-.194],[.316,-.176],[.334,-.132],[t,-.142]],5,!0));uC(e,r,{dir:.03,w:.007,len:.026,gloss:.9,color:sC(r,[[-.5,[.44,.2,.06]],[.1,[.72,.42,.13]],[.55,[.96,.72,.34]],[1,[1,.93,.64]]],.035)}),e.satin(J([[.16799999999999998,-.132],[t,-.144],[.336,-.132]],8),.0062,{w:.0062,gloss:1,color:tC});for(let n=-2;n<=2;n++)e.knot(t+n*.024,-.164+.002*n*n,.0052,n%2?CS:xS,.5);EC(e,n,.028);for(let t=0;t<4;t++){let n=.212+t*.022,r=nC([[n,-.206,.0105],[n-.004,-.184,.01]],2);uC(e,r,{dir:bS,w:.0056,len:.018,color:sC(r,TS,.0095,{lift:.1})}),pC(e,r,{w:.0032,len:.012,color:[.62,.3,.17],gloss:.2})}TC(e,.332,-.2,.22,.035,3,null)}(e),function(e,t,n,r){let i=e=>e.map(([e,i,a])=>[t+e*r,n+i*r,a*r]),a=[[-.5,[.2,.1,.1]],[0,[.4,.23,.19]],[.5,[.66,.44,.34]],[.85,[.88,.68,.54]],[1,[.98,.84,.7]]];e.line(J(i([[.55,-.42,0],[1.05,-.5,0],[1.25,-.2,0],[1.02,.06,0],[1.22,.3,0]]).map(e=>e.slice(0,2)),10),{w:e=>.013-.008*e,len:.022,color:[.72,.46,.38]});let o=nC(i([[.32,-.3,.34],[.1,.02,.27],[-.1,.34,.19]])),s=nC(i([[-.1,.56,.215],[-.34,.64,.13],[-.52,.7,.055]]));for(let t of[o,s])uC(e,t,{dir:t.dir,w:.0072,len:.026,color:sC(t,a,.026)});for(let[i,a]of[[.06,.82],[-.14,.86]])e.knot(t+i*r,n+a*r,.13*r,[.42,.24,.2]),e.knot(t+i*r,n+a*r,.085*r,[.96,.62,.56]);e.knot(t-.27*r,-.5115,.034*r,wS,.4),e.knot(t-.55*r,-.51045,.034*r,[.9,.42,.42]);let c=nC(i([[-.02,.24,.075],[-.26,.2,.06],[-.4,.34,.05]]));uC(e,c,{dir:c.dir,w:.0068,len:.02,color:sC(c,a,.012,{lift:.12})}),vC(e,t-.45*r,-.5535,.19*r);let l=nC(i([[.12,-.6,.075],[-.18,-.62,.06]]));uC(e,l,{dir:0,w:.0068,len:.02,color:sC(l,a,.012,{lift:.1})}),e.satin(J(i([[-.26,.36,0],[-.1,.28,0],[.1,.36,0]]).map(e=>e.slice(0,2)),6),.008,{w:.007,color:tC,gloss:.95})}(e,.69,-.585,.105),e},halo:function(){let[e,t]=vS,n=new ax(-.9,t-.9,.9,t+.9,201);n.when=(n,r)=>.03+.92*U((Math.hypot(n-e,r-t)-.1)/.74);let r=(n,r)=>[e+Math.cos(n)*r,t+Math.sin(n)*r],i=(e,t=120)=>Array.from({length:t+1},(n,i)=>r(i/t*2*Y+.01,e)),a=(e,t=1)=>n=>K(fx,[1,.86,.5],.52+.46*Math.sin(n*2*Y*e+t));for(let e=0;e<120;e++){let t=e/120*2*Y,i=e%4;n.run([r(t,[.16,.33,.25,.33][i]),r(t,.452)],{w:i?.0046:.006,len:i?.014:.024,gap:i?2.05:1.5,gloss:.85,color:e=>K([.94,.7,.36],[.58,.28,.1],Math.abs(e-.3)*1.2)})}n.satin(i(.472),.0105,{w:.0078,lean:.5,gloss:.95,color:a(3)}),hC(n,i(.496),.0074,2.3);let o=(r,i,a,o,s)=>{let c=Math.cos(r),l=Math.sin(r),u=(n,r)=>[e+c*n-l*r,t+l*n+c*r],d=a-i,f=iC(J([u(i,0),u(i+d*.22,o*.86),u(i+d*.52,o*.92),u(i+d*.82,o*.4),u(a,0),u(i+d*.82,-o*.4),u(i+d*.52,-o*.92),u(i+d*.22,-o*.86)],5,!0));uC(n,f,{dir:(n,a)=>r+(-(n-e)*l+(a-t)*c)/o*.42*(1-1.6*((n-e)*c+(a-t)*l-i)/d),frame:r,len:.04,color:(n,r)=>{let a=((n-e)*c+(r-t)*l-i)/d,u=Math.abs(-(n-e)*l+(r-t)*c)/o;return S8(C8(s,a+u*u*.16),1.03-.14*u)}}),pC(n,f,{w:.0046,len:.018})};for(let e=0;e<32;e++)o((e+.5)/32*2*Y,.52,.65,.044,[[0,[.24,.01,.07]],[.5,[.46,.03,.14]],[1,[.76,.24,.26]]]);for(let e=0;e<32;e++)o(e/32*2*Y,.508,.622,.05,[[0,[.38,.02,.1]],[.35,[.66,.1,.21]],[.75,[.86,.38,.38]],[1,[.98,.76,.62]]]);n.satin(i(.672),.0052,{w:.0068,lean:.35,gloss:.95,color:a(5)});for(let e=0;e<64;e++)e%2&&n.sequin(...r(e/64*2*Y,.692),.0062,X);for(let e=0;e<64;e++){let t=e/64*2*Y,i=e%4;if(i%2){for(let e=0;e<3;e++)n.knot(...r(t,.714+e*.017),.0044-e*8e-4,X,.9);continue}let a=i?.1:.158,o=i?.0082:.0118;n.satin([r(t,.694),r(t,.694+a)],e=>o*Math.sin(Y*U(e,.004,.996)**.52)**.9+.0012,{w:.0072,lean:.55,gloss:.95,color:e=>K([.94,.74,.38],[.74,.38,.11],e)}),n.knot(...r(t,.694+a+.012),.005,X,1)}return n},eyes:function(){let e=new ax(-.17,.4,.17,.51,203),[t,n]=yS;e.when=(e,r)=>{let i=Math.abs(e)-t;return .04+.9*U((r-(n-.021+6*(i-.002)*(i-.002)))/.044)};for(let r of[-1,1]){let i=e=>r*(t+e),a=[[i(-.05),n-.005],[i(-.03),n+.0115],[i(.002),n+.018],[i(.032),n+.013],[i(.06),n+.005]],o=[[i(.034),n-.0115],[i(.004),n-.0185],[i(-.026),n-.0155]],s=iC(J([...a,...o],6,!0)),c=i(-.001),l=n+.001;e.fill(rx(s.box,(e,t)=>s(e,t)<.001),{dir:.1,w:.0048,len:.016,color:(e,t)=>K([.62,.36,.22],[.97,.86,.7],G(n+.017,n+.002,t)*G(-.001,-.007,s(e,t)))});for(let t=.0172;t>.0015;t-=.0021){let n=Math.max(4,Math.round(t*6.283/.0052)),r=t/.0172;for(let i=0;i<n;i++){let a=i/n*2*Y+t*90,o=c+Math.cos(a)*t,u=l+Math.sin(a)*t;s(o,u)<-5e-4&&e.add(o,u,a+bS,.007,.0036,r>.9?[.12,.03,.02]:r>.46?K([.26,.09,.03],[.72,.38,.12],G(.5,-.9,Math.sin(a))):[.045,.012,.018],.1)}}e.add(c-.005,l+.0062,.3,.0064,.0056,[1,.99,.94],0,1),e.add(c+.0052,l-.0062,.3,.0036,.0032,[.95,.72,.42],0,1),e.line(J(a,8),{w:e=>.0046+.0026*Math.sin(Y*e),len:.012,color:wS,gloss:.25}),e.line(J([[i(.056),n+.006],[i(.07),n+.011]],3),{w:.0036,len:.01,color:wS}),e.line(J([[i(-.05),n-.005],...o.slice().reverse(),[i(.058),n+.004]],6),{w:.003,len:.01,color:[.3,.09,.05]})}return e},row:function(){let e=new ax(-.84,-.07,.84,.03,205);e.when=e=>.04+.92*U((Math.abs(e)-.2)/.62);for(let t of _S)for(let n of[-1,1]){let r=n*t,i=iC(J([[r-.056,-.002],[r,-.018000000000000002],[r+.056,-.002],[r+.04,-.036],[r+.016,-.049999999999999996],[r-.016,-.049999999999999996],[r-.04,-.036]],5,!0));uC(e,i,{dir:.04,w:.0062,len:.024,color:sC(i,[[-.5,[.28,.07,.04]],[.2,[.56,.2,.1]],[.7,[.84,.42,.22]],[1,[.98,.62,.36]]],.022)}),pC(e,i,{w:.004,len:.014,color:X});for(let t of[-.022,0,.022])e.knot(r+t,-.027999999999999997+Math.abs(t)*.12,.0036,CS,.4);e.add(r,-.008,bS,.012,.0062,[.98,.9,.76])}return e}},terrace:{sky:function(){let e=new ax(-1.35,-.06,1.35,2.75,3);e.when=(e,t)=>.04+.9*U(Math.hypot((e-gx[0])*.8,t-gx[1])/2.4);let t=(e,t)=>{let n=e-gx[0],r=t-gx[1],i=Math.hypot(n,r),a=yx(.42*(T8(e*.8+5,t*1.5)-.5)*2+.16*Math.sin(e*2.4+t*2.1),Math.atan2(r,n)+Y/2,Math.exp(-i*i*3.2));for(let[n,r,i,o]of xx){let s=e-n,c=t-r,l=Math.hypot(s,c)/i;a=yx(a,Math.atan2(c,s)+Y/2-o*.35,Math.min(.96,1.35*Math.exp(-l*l*.9)))}return a};e.fill(rx([-1.35,-.06,1.35,2.75],()=>!0),{dir:t,frame:0,w:.014,len:.105,color:Cx,gloss:.02,vary:.035,wob:.07,deep:.93});for(let n=0;n<17;n++){let r=.42+n*.125+q(n,3)*.05,i=-1.3+q(n,7)*1.9,a=r,o=1,s=0,c=0,l=[];for(let e=0;e<14+q(n,1)*26&&c<5;e++){l.push([i,a]);let e=t(i,a),n=Math.sign(Math.cos(e)*o+Math.sin(e)*s)||1,r=Math.cos(e)*n,u=Math.sin(e)*n;c+=Math.acos(U(r*o+u*s,-1,1)),o=r,s=u,i+=o*.03,a+=s*.03}e.line(l,{w:.0065,len:.034,color:K([.96,.7,.4],[1,.88,.62],q(n,2)),gloss:.8})}let[n,r,i]=gx;for(let t=i;t>.008;t-=.0115){let a=t/i,o=Math.max(5,Math.round(t*6.283/.036)),s=t*40;for(let i=0;i<o;i++){let c=s+i/o*2*Y;e.add(n+Math.cos(c)*t,r+Math.sin(c)*t,c+Y/2,.043,.015,K([1,.9,.56],[.98,.45,.13],a**1.5),.3,0,.03+a*.05)}}for(let t=0;t<72;t++){let a=t/72*2*Y,o=t%2==0;if(r+Math.sin(a)*.3<0)continue;let s=i+.022,c=i+(o?.19+.05*q(t,2):.095);e.run([[n+Math.cos(a)*s,r+Math.sin(a)*s],[n+Math.cos(a)*c,r+Math.sin(a)*c]],{w:.0085,len:.034,gap:1.35,color:[1,.8,.38],gloss:.8})}return e},shore:function(){let e=new ax(-1.35,-.04,1.35,.6,5);e.when=e=>.05+.88*Math.abs(e)/1.35;let t=[[e=>.075+.075*w8(e*2.1+4,1)+.2*G(.22,.75,e)*G(1.5,.9,e)+.17*G(-.22,-.85,e)+.022*w8(e*13,3),[.7,.33,.44],[.9,.47,.42]],[e=>.035+.05*w8(e*2.7+11,7)+.11*G(-.35,-.9,e)+.07*G(.5,1,e)+.02*w8(e*15,9),[.56,.28,.45],[.78,.4,.46]],[e=>.018+.026*w8(e*3.4+23,2)+.055*G(.45,1,Math.abs(e))+.016*w8(e*18,5),[.29,.13,.32],[.52,.24,.4]]],n=(t,n,r,i,a,o)=>{let s=E8(o),c=t;for(;c<n;){let t=.026+s()*.034,n=r*(.35+.65*s())*(.55+.45*Math.cos((c-.25)*1.5)),o=c,l=K(i,a,s());c+=t*(.86+s()*.5),e.fill(rx([o,-.005,o+t,n],()=>!0),{dir:Y/2,w:.0105,len:.05,wob:.015,color:(e,n)=>K(S8(l,e-o>t*.6?1.18:.92),[.95,.52,.42],n/.3*.24),vary:.05}),e.satin([[o,n],[o+t,n]],.0045,{w:.01,lean:Y/2-.2,color:S8(l,1.35)}),s()>.6&&e.line([[o+t/2,n],[o+t/2,n+.03]],{w:.005,len:.02,color:S8(l,.9)});for(let r=.02;r<n-.012;r+=.0165)for(let n=o+.009;n<o+t-.005;n+=.0125)s()>.5&&e.add(n,r,0,.0085,.0085,s()>.25?[1,.8,.4]:[1,.93,.74],1,2)}},r=([t,n,r])=>{let i=e=>t(e);e.fill(rx([-1.35,-.02,1.35,.55],(e,t)=>t<i(e)),{dir:e=>Math.atan2(i(e+.03)-i(e-.03),.06)+.5*Math.sign(w8(e*7,3)-.5),frame:0,w:.0125,len:.062,vary:.07,color:(e,t)=>K(n,r,U(t/i(e))*.75+.25*w8(e*14,t*30))}),e.line(Array.from({length:90},(e,t)=>{let n=-1.35+t*.0304;return[n,i(n)]}),{w:.0075,len:.036,color:K(r,[1,.8,.52],.6),gloss:.45})};r(t[0]),n(-.75,.95,.185,[.56,.25,.42],[.68,.33,.43],5),r(t[1]),n(-.62,.88,.15,[.34,.14,.35],[.48,.21,.39],9),r(t[2]);for(let t=0;t<90;t++){let n=-1.3+2.6*q(t,41);e.add(n,.012+.014*q(t,5),0,.011,.011,q(t,6)>.3?[1,.76,.34]:[1,.92,.7],1,2)}return e},lake:function(){let e=new ax(-1.35,-.62,1.35,.012,7);e.when=(e,t)=>.05+.6*U(-t/.6)+.3*Math.abs(e)/1.35,e.fill(rx([-1.35,-.62,1.35,.01],()=>!0),{dir:(e,t)=>.07*Math.sin(e*9+t*40),frame:0,w:.0125,len:.088,vary:.07,gloss:.1,color:(e,t)=>{let n=U(-t/.5),r=K(Cx(e+.03*Math.sin(t*90),.05+n*.62),[.52,.27,.46],.3+.34*n),i=w8(e*5,t*44);return r=K(r,[.38,.19,.4],G(.55,.8,i)*.55),r=K(r,[1,.74,.52],G(.36,.18,i)*.35),r=K(r,[.34,.16,.34],G(.055,0,-t)*.75),K(r,[1,.77,.38],Math.exp(-(((e-gx[0])/(.13+n*.16))**2))*(.42+.45*w8(e*4,t*60)))}});let t=E8(77);for(let n=0;n<260;n++){let r=t()**.8,i=-.02-r*.55,a=gx[0]+(t()+t()+t()-1.5)*(.24+r*.42);n%3?e.add(a,i,.05*(t()-.5),.03+.05*t(),.0085,K([1,.8,.42],[1,.95,.76],t()),.9):e.add(a,i,0,.013,.013,[1,.9,.62],1,2)}for(let n=0;n<70;n++){let n=-1.2+2.4*t(),r=-.03-.09*t();e.add(n,r,Y/2,.02+.03*t(),.007,[1,.72,.36],.6)}return e.fill(vx([[-.575,-.097],[-.545,-.127],[-.47,-.129],[-.42,-.093],[-.47,-.109],[-.53,-.11]]),{dir:.05,w:.009,len:.05,color:[.2,.08,.17]}),e.line([[-.52,-.10500000000000001],[-.515,-.04000000000000001]],{w:.006,color:[.24,.1,.18]}),e.add(-.472,-.08900000000000001,0,.018,.018,[1,.88,.5],1,2),e},palms:function(){let e=new ax(-1.2,-.6,1.2,.86,9);e.when=(e,t)=>.1+.8*U((t+.6)/1.4);let t=(t,n,r,i,a)=>{let o=[],s=Math.cos(r)>=0?-1:1,c=t,l=n,u=r;for(let e=0;e<=12;e++)o.push([c,l]),u+=s*.115,c+=Math.cos(u)*i/12,l+=Math.sin(u)*i/12;let d=tx(o,.0125);for(let[t,n,r,i]of d)for(let o of[-1,1]){let s=.062*Math.sin(Y*U(i*.93+.05)**.7)+.012,c=r+o*(.95-i*.35)-.25*Math.sign(Math.cos(r))*.6;e.add(t+Math.cos(c)*s*.5,n+Math.sin(c)*s*.5,c,s,.0092,S8(K(a,[.93,.62,.28],o>0?.24:.02),.82+.36*q(t*50,i*9+o)),.1)}e.line(o,{w:.007,len:.03,color:K(a,[.95,.72,.35],.35)})},n=(n,r,i,a,o,s)=>{let c=[n+i,r+a],l=J([[n,r],[n+i*.25,r+a*.4],[n+i*.75,r+a*.8],c],8);e.satin(l,e=>W(.021,.012,e)*o,{w:.012,lean:.35,color:e=>K([.27,.12,.17],[.52,.25,.22],.5+.5*Math.sin(e*60))});let u=E8(s);for(let e=0;e<11;e++){let n=-.55+(Y+1.1)*(e+.3*u())/10.5;t(c[0],c[1],n,(.25+.07*u())*o,K([.07,.24,.22],[.13,.37,.28],u()))}for(let t=0;t<4;t++)e.knot(c[0]-.018+t*.012,c[1]-.016-t%2*.01,.011,[.52,.27,.13])};n(-.97,-.55,.2,.86,.95,5),n(.92,-.55,-.2,.72,.92,8),n(-.93,-.55,.05,.5,.8,12),n(.99,-.55,-.03,.98,.95,15);let r=E8(4);for(let t of[-1,1])for(let n=0;n<95;n++){let n=r(),i=t*(.5+.6*Math.sqrt(n)),a=-.58+r()*.24*(.35+n);e.leaf(i,a,Y/2+(r()-.5)*1.9,.06+.05*r(),.013,K([.05,.2,.19],[.2,.42,.24],r()*(.4+a+.6)))}return e},ledge:function(){let e=new ax(-1,-.7,1,-.36,15);return e.when=e=>.1+.8*Math.abs(e),e.fill(rx([-1,-.7,1,-.44],(e,t)=>{let n=(e+10)%.16/.16-.5,r=(t+.56)/.09;return!(Math.abs(n)*2.3+Math.abs(r)**1.7<.86)}),{dir:Y/2,w:.0115,len:.05,color:(e,t)=>K([.66,.4,.42],[.95,.77,.62],G(-.68,-.44,t)*.8+.2*w8(e*20,t*20))}),e.satin([[-1,-.418],[1,-.418]],.024,{w:.0125,lean:.1,color:e=>K([1,.87,.68],[.96,.73,.56],q(Math.floor(e*160),2)),gloss:.15}),e.line([[-1,-.392],[1,-.392]],{w:.0105,color:X,gloss:1}),e.line([[-1,-.446],[1,-.446]],{w:.0085,color:fx,gloss:.9}),e},arch:function(){let e=new ax(-1.3,-1.45,1.3,3.3,13);e.when=(e,t)=>.03+.92*U((t+1.45)/4.4);let t=nx([[-1.3,-1.45],[1.3,-1.45],[1.3,3.3],[-1.3,3.3]],[wx(.9,1)]);e.fill(t,{frame:Y/2,w:.0165,len:.085,vary:.05,gloss:.03,dir:(e,t)=>t<1.3?Y/2:yx(Y/2,Math.atan2(t-1.3,e),G(1.3,1.7,t)),color:(e,t)=>K(K(mx,[.62,.1,.19],w8(e*3,t*3)),hx,G(.95,1.3,Math.abs(e))*.6)});let n=wx(.885,1);e.satin(n,.036,{w:.0135,lean:.12,color:e=>K(px,[.98,.78,.62],.35+.3*Math.sin(e*300)),gloss:.12}),e.line(wx(.846,1),{w:.0135,len:.04,color:X,gloss:1}),e.line(wx(.853,1),{w:.009,len:.036,color:fx,gloss:.9}),e.satin(wx(.93,1),.0115,{w:.0105,lean:.5,color:_x,gloss:.9}),e.line(wx(.948,1),{w:.007,color:[.12,.34,.33]}),tx(n,.074).forEach(([t,n,r],i)=>{if(i%2)e.knot(t,n,.0125,[.78,.08,.26]);else for(let i of[0,1,2,3])e.add(t+Math.cos(r+i*Y/2+Y/4)*.012,n+Math.sin(r+i*Y/2+Y/4)*.012,r+i*Y/2+Y/4,.019,.0105,i%2?[.1,.36,.34]:[.16,.46,.4])}),tx(wx(.975,1),.027).forEach(([t,n])=>e.knot(t,n,.0078,[1,.95,.84],.2));for(let t of[-1,1]){let n=[];for(let e=-1.45;e<1.62;e+=.03)n.push([t*(1.115+.048*Math.sin(e*8.2)),e]);e.line(n,{w:.0105,len:.036,color:_x,gloss:.95});for(let n=-1.4,r=0;n<1.6;n+=.1915,r++){let i=t*(1.115+.048*Math.sin(n*8.2)),a=r%2?1:-1;r%2?Ex(e,i-t*a*.062,n,.072,Y/2+t*a*.5):(e.bract(i-t*a*.056,n,.045,.7,n*3),e.leaf(i,n-.05,Y/2+t*.9,.09,.019,[.17,.44,.36])),e.leaf(i,n+.03,Y/2+a*1,.085,.018,r%3?[.14,.38,.35]:dx,r%3?.1:.9)}let r=(t,n,r,i,a,o)=>{let s=[];for(let e=0;e<=70;e++){let c=e/70,l=r*(1-c)**.8+.02,u=i+a*c*o*2*Y;s.push([t+Math.cos(u)*l,n+Math.sin(u)*l])}e.line(s,{w:.0105,len:.034,color:_x,gloss:.95}),tx(s.slice(0,52),.085).forEach(([t,n,r],i)=>e.leaf(t,n,r+(i%2?.9:-.9),.07,.016,i%3==1?dx:[.15,.42,.36],i%3==1?.9:.1)),Ex(e,t,n-.03,.085,Y/2)};r(t*.9,2.4,.235,t>0?-1.2:Y+1.2,t,1.5),r(t*.4,2.66,.17,t>0?0:Y,-t,1.4),r(t*1.1,1.92,.155,t>0?2.4:Y-2.4,-t,1.3),r(t*.86,2.86,.15,.4,t,1.3)}Ex(e,0,2.52,.13);for(let t of[-1,1])e.leaf(0,2.5,Y/2+t*1.5,.17,.028,dx,.9);for(let t=0;t<3;t++)for(let n=-5;n<=5;n++){let r=(n+t%2*.5)*.24,i=2.98+t*.14;Math.abs(r)<1.25&&(e.leaf(r,i,Y/2,.05,.016,dx,.9),e.knot(r,i-.012,.009,[.95,.55,.55]))}return e},vineL:()=>e5(-1),vineR:()=>e5(1),floor:function(){let e=new ax(-1.3,-1.5,1.3,-.62,17);e.when=(e,t)=>.05+.85*U(1-(t+1.5)/.9),e.fill(rx([-1.3,-1.5,1.3,-.62],()=>!0),{dir:0,w:.0135,len:.075,wob:.02,vary:.06,color:(e,t)=>{let n=U((-.62-t)/.85);return K(K([.36,.07,.17],[.16,.035,.11],n),[.7,.24,.2],Math.exp(-(((e-gx[0])*1.8)**2))*(1-n)*.6)}});for(let[t,n]of[[-.7,.01],[-1.245,.012],[-1.385,.012]])e.satin([[-1.3,t],[1.3,t]],n,{w:.0115,lean:.4,color:_x,gloss:.9});for(let t=-8;t<=8;t++)Ex(e,t*.155,-1.345,.062);for(let t=-8;t<8;t++)e.leaf((t+.5)*.155,-1.35,Y/2,.07,.013,dx,.9),e.knot((t+.5)*.155,-1.272,.008,X,.9);for(let t=0;t<4;t++)for(let n=-7;n<=7;n++){let r=(n+t%2*.5)*.19,i=-.8-t*.115;e.leaf(r,i,Y/2,.036,.011,dx,.85),e.knot(r,i-.01,.0065,[.93,.4,.45])}return e},couple:function(){let e=new ax(-1.1,-1.36,1.1,.1,37),t=l5;e.when=(e,t)=>.05+.88*U(Math.hypot(e,(t+.95)*.9)/1.15);let n=(e,t)=>K(e,[1,.8,.46],t);n5(e,-.865,-1.2,.74),n5(e,.865,-1.2,.74);for(let[t,r,i]of[[-.66,.2,[.9,.52,.1]],[.69,.19,[.06,.32,.36]]]){e.fill(vx([[t-r,-1.01],[t-r-.02,-.915],[t-r,-.8200000000000001],[t,-.8],[t+r,-.8200000000000001],[t+r+.02,-.915],[t+r,-1.01],[t,-1.03]]),{dir:Y/2,w:.012,len:.06,gloss:.15,color:(e,t)=>n(S8(i,.55+.55*G(-1.03,-.8,t)),.45*G(-.8500000000000001,-.8,t))});for(let n of[-.62,.62])e.satin([[t+n*r,-1.02],[t+n*r*1.05,-.915],[t+n*r,-.81]],.017,{w:.0105,color:_x,gloss:.95});for(let n=0;n<5;n++)e.leaf(t-.08+n*.04,-.93,Y/2,.05,.012,dx,.9)}let r=((e,t,n,r)=>(i,a)=>K(e,t,(.5+.5*Math.sin(i*n+Math.sin(a*7+i*3)*r))*.75+.25*w8(i*20,a*8)))([.76,.53,.44],[1,.89,.72],34,1.2);e.fill(vx(t.legs),{dir:(e,t)=>yx(-.12,-.85,G(.25,.65,e)),frame:-.3,w:.0125,len:.075,color:(e,t)=>n(r(e+t*.9,t),.35*G(.45,.68,e)),vary:.05}),e.fill(vx(t.neck),{dir:Y/2,w:.009,len:.04,color:e=>K(r5,i5,G(.03,.065,Math.abs(e-.168)))});for(let t of[-1,1])e.fill(vx(ex(.168+t*.078,-.162,.013,.027,t*.12,10),3),{dir:Y/2,w:.008,len:.03,color:t>0?i5:[.92,.6,.42]});let i=vx([[.09,-.128],[.246,-.128],[.236,-.185],[.205,-.212],[.168,-.217],[.131,-.212],[.1,-.185]]);e.fill(i,{dir:e=>Y/2+(e-.168)*4,w:.0075,len:.036,color:e=>K(a5,[.42,.2,.12],G(.045,.08,Math.abs(e-.168))),gloss:.1}),e.fill(vx(t.torso),{dir:(e,t)=>Y/2+(e-.2)*.55*G(-.6,-.3,t),w:.0125,len:.072,color:(e,t)=>{let r=K([.8,.6,.5],[1,.945,.83],.3+.42*(.5+.5*Math.sin(e*40+Math.sin(t*5)*1.6+1.2*Math.sin(t*11+e*6)))*G(-.35,-.6,t)+.3*G(-.55,-.28,t));return n(r,.55*G(.33,.43,e)+.35*G(-.32,-.255,t))},vary:.04}),e.fill(vx(t.arm),{dir:(e,t)=>Y/2+.22*Math.sin(t*9),w:.0115,len:.055,color:(e,t)=>n(K([.8,.6,.5],[1,.95,.84],.2+G(.38,.49,e)*.65+.15*Math.sin(t*60+e*40)),.45*G(.44,.5,e)),vary:.05}),e.line(J([[.365,-.33],[.382,-.5],[.402,-.66],[.398,-.79]],8),{w:.0075,color:[.58,.36,.36]}),e.satin([[.392,-.792],[.447,-.822]],.012,{w:.0095,color:_x,gloss:.9}),e.satin(J([[.103,-.245],[.135,-.268],[.168,-.275],[.2,-.268],[.232,-.245]],8),.019,{w:.009,lean:.1,color:_x,gloss:.95});for(let t=0;t<6;t++)for(let n=0;n<5;n++){let r=.155+(n+t%2*.5)*.055,i=-.36-t*.092;r<.375&&(e.leaf(r,i,Y/2,.026,.008,dx,.95),e.knot(r,i-.006,.0052,o5))}for(let t=0;t<9;t++){let n=Y*(1.08+.84*t/8);e.leaf(.168+Math.cos(n)*.075,-.272+Math.sin(n)*.036,n,.034,.008,dx,.95)}let a=(e,t)=>(t+.055+(e-.168)*.42*Math.sign(Math.sin(1))+(e-.168)**2*2.4)*30,o=(e,t)=>{let r=a(e,t),i=r-Math.floor(r),o=K([.36,.01,.12],[.93,.13,.33],G(0,.55,i)*(1-.35*G(.75,1,i)));return n(i>.86?dx:o,.4*G(.085,.13,Math.hypot(e-.168,(t+.055)*1.25)))},s=J([[.19,-.105],[.205,-.2],[.238,-.34],[.262,-.49],[.268,-.63]],10);e.fill(vx(t.pheta),{dir:e=>Math.atan((e=>-(.42+(e-.168)*4.8)*.8)(e)),frame:-.3,w:.0098,len:.066,color:o,gloss:.22,vary:.05,wob:.03}),e.fill(vx(ex(.172,-.072,.04,.03,.5,14),3),{dir:(e,t)=>Math.atan2(t+.072,e-.172)+Y/2,w:.009,len:.032,color:(e,t)=>K([.98,.26,.42],[.5,.02,.16],G(.01,.04,Math.hypot(e-.172,t+.072))),gloss:.3}),e.satin(s,e=>.02+.034*e**.8,{w:.0105,lean:.05,color:e=>Math.sin(e*46)>.72||e>.9?dx:K([.58,.02,.17],[.96,.17,.36],.5+.5*Math.sin(e*17+1)),gloss:.45});for(let t of[-1,1])e.line(tx(s,.02).map(([e,n,r,i])=>[e+Math.cos(r+Y/2)*t*(.02+.034*i**.8),n+Math.sin(r+Y/2)*t*(.02+.034*i**.8)]),{w:.0075,color:X,gloss:1});for(let t=-5;t<=5;t++)e.add(.268+t*.0098,-.658,Y/2,.05,.0065,t%2?X:o5,.8);e.fill(vx(t.sari),{dir:(e,t)=>yx(Math.atan2(t+.58,e+.1),-.04,G(-.45,-.85,e)*.7),frame:.5,w:.012,len:.085,gloss:.2,vary:.05,color:(e,t)=>{let r=Math.atan2(t+.56,e+.09),i=.5+.5*Math.sin(r*23+Math.sin(e*9)*1.1);return n(K(S8(s5,.42),K(s5,c5,.55),i),.3*G(-1.1,-.86,t)*G(-.2,-.6,e))}});let c=J([[.125,-1.04],[.06,-1.135],[-.18,-1.182],[-.5,-1.2],[-.76,-1.16],[-.832,-1.095]],12);e.satin(c,.034,{w:.011,lean:.12,color:e=>K(o5,[.95,.25,.42],.5+.5*Math.sin(e*190)),gloss:.35});for(let t of[-.03,.03])e.satin(c.map(([e,n],r)=>{let i=c[Math.min(r+1,c.length-1)],a=c[Math.max(r-1,0)],o=Math.atan2(i[1]-a[1],i[0]-a[0])+Y/2;return[e+Math.cos(o)*t,n+Math.sin(o)*t]}),.0095,{w:.0095,lean:.4,color:_x,gloss:.95});tx(c,.047).forEach(([t,n])=>e.knot(t,n,.0085,X,.95));for(let n=0;n<46;n++){let r=2.75+1.9*q(n,1),i=.16+.52*q(n,2),a=-.1+Math.cos(r)*i*1.15,o=-.64+Math.sin(r)*i*.86;vx.sari??(vx.sari=nx(J(t.sari,10,!0))),vx.sari(a,o)&&o>-1.12&&e.leaf(a,o,r+Y,.024,.0085,dx,.95)}e.fill(vx(t.her),{dir:e=>Y/2+(e+.11)*.5,w:.0095,len:.05,color:(e,t)=>n(K(r5,i5,.35+.4*G(-.62,-.38,t)+.25*w8(e*18,t*14)),.35*G(-.24,-.33,e)),vary:.035}),e.line(J([[-.108,-.45],[-.112,-.56],[-.108,-.71]],8),{w:.0085,len:.03,color:[.6,.33,.25]});let l=nx(J(t.her,10,!0),[J([[-.195,-.352],[-.015,-.352],[.018,-.44],[-.01,-.545],[-.105,-.582],[-.195,-.545],[-.222,-.44]],10,!0)]);e.fill(rx([-.335,-.66,.085,-.365],(e,t)=>l(e,t)),{dir:e=>Y/2+(e+.11)*.9,w:.0102,len:.05,gloss:.25,color:(e,t)=>n(K([.42,.01,.17],[.92,.12,.38],.35+.35*Math.sin(e*55)+.3*G(-.62,-.42,t)),.35*G(-.26,-.33,e))}),e.satin(J([[-.225,-.392],[-.226,-.45],[-.198,-.548],[-.105,-.588],[-.006,-.548],[.022,-.445],[.006,-.402]],10),.0105,{w:.0088,color:_x,gloss:.95}),e.satin([[-.302,-.655],[-.11,-.668],[.055,-.652]],.01,{w:.009,color:_x,gloss:.95});for(let t of[-1,1]){e.line(J([[-.105+t*.112,-.415],[-.105+t*.05,-.432],[-.103,-.44]],6),{w:.0068,len:.024,color:X,gloss:.9}),e.line(J([[-.103,-.44],[-.103+t*.02,-.5],[-.103+t*.013,-.555]],6),{w:.006,len:.024,color:X,gloss:.9});for(let n=-1;n<=1;n++)e.add(-.103+t*.013+n*.006,-.575,Y/2+n*.12,.034,.0068,o5,.4)}e.fill(vx(t.herArm),{dir:(e,t)=>Y/2+.16,w:.0092,len:.048,vary:.035,color:(e,t)=>n(K(r5,i5,.5),.55*G(-.34,-.39,e+(t+.6)*-.1))});let u=vx(t.herArm);e.fill(rx([-.42,-.625,-.25,-.41],u),{dir:Y/2+.3,w:.01,len:.045,gloss:.25,color:(e,t)=>n(K([.5,.01,.19],[.95,.15,.4],.5+.5*Math.sin(e*70+t*20)),.4*G(-.32,-.38,e))}),e.satin([[-.395,-.632],[-.303,-.622]],.011,{w:.0085,color:_x,gloss:.95});for(let t=0;t<7;t++)e.satin([[-.408-t*.0016,-.8-t*.0125],[-.334-t*.0022,-.796-t*.0125]],.0056,{w:.0082,lean:.05,color:t%3==0?X:[.05,.5,.28],gloss:t%3==0?1:.5});let d=vx(t.pallu);e.fill(d,{dir:(e,t)=>Y/2+.1*Math.sin(t*6)-(e+.2)*.35,w:.0112,len:.08,gloss:.22,vary:.05,color:(e,t)=>{let r=.5+.5*Math.sin(e*62+Math.sin(t*6)*1.4);return n(K(S8(s5,.5),K(s5,c5,.75),r),.35*G(-.55,-.4,t)+.2*G(-.3,-.36,e))}}),e.fill(rx([-.4,-1.16,-.04,-.93],d),{dir:Y/2,w:.0108,len:.05,gloss:.95,color:(e,t)=>_x(e*2+t*3)});for(let t of[-.925,-.948,-1.105])e.satin([[-.372-(t+.925)*-.05,t],[-.064,t+.006]],.0088,{w:.0095,lean:.1,color:o5,gloss:.3});for(let t=0;t<4;t++){let n=-.325+t*.076;Tx(e,n,-1.065,.058,[.02,.36,.4],[.1,.62,.5],7),e.knot(n,-1.065,.01,o5),e.leaf(n+.038,-1.035,Y/2,.045,.01,o5)}for(let[t,n]of[[0,5],[6,13]]){let n=J(t===0?[[-.168,-.382],[-.122,-.46],[-.102,-.6],[-.087,-.78],[-.066,-.93]]:[[-.3,-.432],[-.326,-.5],[-.336,-.62],[-.348,-.8],[-.366,-.93]],10);e.satin(n,.0165,{w:.0098,lean:.12,color:_x,gloss:.95}),e.line(n.map(([e,n])=>[e+(t===0?-.021:.021),n]),{w:.0085,color:o5,gloss:.3})}for(let t=0;t<6;t++)for(let n=0;n<3;n++){let r=-.278+(n+t%2*.5)*.058+t*.006,i=-.485-t*.074;r<-.13&&d(r,i)&&e.leaf(r,i,Y/2,.026,.009,dx,.95)}let f=[-.09,-.268];e.fill(vx(t.neck.map(([e,t])=>[e-.273,t-.128])),{dir:Y/2,w:.009,len:.042,color:e=>K(r5,i5,G(-.115,-.155,e)*.9+.1)}),e.fill(vx(ex(-.15,-.198,.013,.026,-.15,10),3),{dir:Y/2,w:.008,len:.03,color:i5}),e.sequin(-.156,-.228,.0085,X),e.sequin(-.157,-.246,.0065,X),e.fill(vx(t.head),{dir:(e,t)=>yx(Math.atan2(t-f[1],e-f[0]),Y/2+(e+.06)*3,.25),frame:Y/2,w:.0072,len:.066,gloss:.16,vary:.1,color:(e,t)=>{let r=Math.exp(-(((Math.hypot(e+.06,t+.2)-.105)*26)**2));return n(K(a5,[.5,.24,.15],.45*r),.55*G(.105,.135,Math.hypot(e+.058,t+.185)))}}),e.line(J([[-.136,-.25],[-.152,-.185],[-.142,-.105],[-.088,-.05],[-.02,-.052],[.03,-.105],[.037,-.185],[.01,-.258]],10),{w:.0125,len:.05,lean:.06,color:e=>K(a5,[.4,.18,.11],.5+.5*Math.sin(e*30)),gloss:.1}),e.fill(vx(t.bun),{dir:(e,t)=>Math.atan2(t-f[1],e-f[0])+Y/2+.35,frame:0,w:.0075,len:.05,gloss:.18,vary:.12,color:(e,t)=>{let n=Math.hypot(e-f[0],t-f[1]);return K(a5,[.46,.22,.14],.5*(.5+.5*Math.sin(n*190))**2*(.4+.6*G(-.29,-.21,t)))}});let p=(t,n,r,i,a)=>{for(let o=0;o<r;o++){let s=o/r*2*Y+t*9;e.knot(f[0]+Math.cos(s)*t,f[1]+Math.sin(s)*n,i*(.9+.25*q(o,t*99)),typeof a==`function`?a(o):a)}};p(.079,.075,29,.0104,[.97,.9,.8]),p(.068,.064,26,.0104,[1,.97,.9]),p(.074,.07,11,.0098,e=>e%2?[.98,.52,.58]:[1,.98,.92]);let m=J([[.072,-.262],[.052,-.36],[.098,-.52],[.112,-.7],[.078,-.87],[.03,-.965]],12),h=e=>W(.04,.026,e);e.satin(m,h,{w:.0105,lean:.08,gloss:.35,color:e=>K([.52,.015,.16],[.95,.14,.34],.5+.5*Math.sin(e*30))});for(let t of[-1,1])e.satin(tx(m,.02).map(([e,n,r,i])=>[e+Math.cos(r+Y/2)*t*h(i)*.86,n+Math.sin(r+Y/2)*t*h(i)*.86]),.0078,{w:.0088,color:_x,gloss:.95});let g=J([[-.085,-.885],[-.045,-.945],[.01,-.982]],8);e.satin(g,.026,{w:.01,gloss:.3,color:e=>K(s5,c5,.5+.5*Math.sin(e*26))});for(let[t,n,r,i]of[[-.052,-.125,s5,.3],[.058,-.13,o5,.35]]){let a=J([[.018,-.985],[.018+t*.5,-.985+n*.55],[.018+t,-.985+n]],8);e.satin(a,e=>.016+.02*e,{w:.01,gloss:i,color:e=>e>.8?dx:K(S8(r,.75),K(r,[1,.6,.6],.25),.5+.5*Math.sin(e*22))});for(let r=-3;r<=3;r++)e.add(.018+t+r*.01,-.985+n-.022,Y/2+r*.06,.036,.0062,X,.9)}e.fill(vx(ex(.018,-.985,.04,.034,.3,14),3),{dir:(e,t)=>Math.atan2(t+.985,e-.018)+Y/2+.5,w:.0098,len:.04,gloss:.4,color:(e,t)=>K([1,.3,.44],[.5,.01,.15],G(.005,.04,Math.hypot(e-.018,t+.985)))}),e.line(ex(.018,-.985,.04,.034,.3,20).slice(2,13),{w:.0085,color:X,gloss:1});let _=(t,n=.0078)=>e.line(J(t,8),{w:n,len:.03,color:[1,.86,.54],gloss:.85});return _([[.292,-.266],[.372,-.312],[.426,-.352],[.47,-.47],[.5,-.63]]),_([[.046,-.085],[.066,.004],[.128,.04],[.205,.038],[.268,.002],[.293,-.06]]),_([[-.3,-.43],[-.36,-.53],[-.392,-.66],[-.402,-.78]]),_([[-.15,-.18],[-.14,-.105],[-.088,-.05],[-.022,-.053]],.006),e},toran:function(){let e=new ax(-1.2,.72,1.2,3.3,19);e.when=(e,t)=>.04+.9*U((3.3-t)/2.55);let t=E8(31),n=(n,r,i)=>{tx(n,r*1.18).forEach(([n,a],o)=>{let s=i[o%i.length];if(s<0)for(let i=0;i<7;i++)e.knot(n+(t()-.5)*r,a+(t()-.5)*r,r*.24,[1,.97,.88]);else e.marigold(n+(t()-.5)*.006,a,r*(.62+t()*.1),s)})},r=(n,r)=>{e.knot(n,r,.016,X,.9);for(let i=-3;i<=3;i++)e.add(n+i*.0065,r-.045,Y/2+i*.05,.075,.007,S8([.78,.07,.26],.85+.3*t()),.2);e.knot(n,r-.012,.012,[.95,.5,.1])},i=(e,t,n,r)=>Array.from({length:21},(i,a)=>{let o=a/20;return[W(e,t,o),n-r*(1-(2*o-1)**2)]});for(let[e,t]of[[-1.14,-.4],[-.4,.4],[.4,1.14]])n(i(e,t,2.8,e===-.4?.16:.24),.056,[.15,.15,.85]);[[-1.12,.86],[-1.03,1.36],[-.945,1.8],[.945,1.8],[1.03,1.36],[1.12,.86]].forEach(([e,t],i)=>{let a=[[e,3.28],[e+.004,2.2],[e,t]];n(a,.05,i%3==1?[.95,.95,.95,-1,-1]:[.1,.1,.45,.9,-1]),r(e,t-.035)});for(let t of[-.4,.4]){n([[t,3.28],[t,2.62]],.05,[.9,.1,-1]);for(let n of[-1,0,1])e.leaf(t,2.63,-Y/2+n*.42,.15,.026,K([.16,.4,.18],[.36,.56,.22],.5+n*.3));e.marigold(t,2.63,.042,.2)}return e},lantern:function(){let e=new ax(-.16,-.36,.16,.1,29);e.when=(e,t)=>.1+.8*U((.1-t)/.46),e.fill(nx([[-.062,-.075],[.062,-.075],[.078,-.235],[-.078,-.235]]),{dir:Y/2,w:.0105,len:.05,color:(e,t)=>K([1,.9,.58],[.94,.44,.1],U(Math.hypot(e*11,(t+.17)*9))),gloss:0});for(let t of[-1,-.34,.34,1])e.line([[t*.062,-.075],[t*.078,-.235]],{w:.0095,len:.03,color:X,gloss:1});for(let t of[-.115,-.19])e.line([[-.07,t],[0,t-.008],[.07,t]],{w:.006,len:.024,color:dx,gloss:1});t5(e,0,[[.045,.006],[.03,.018],[.018,.01],[-.01,.032],[-.04,.058],[-.064,.08],[-.078,.086]]),t5(e,0,[[-.235,.09],[-.25,.074],[-.268,.036],[-.284,.015],[-.3,.022],[-.318,.005]]);for(let t=-3;t<=3;t++)e.sequin(t*.024,-.262-(3-Math.abs(t))*.004,.0065,X);return e}},...w9},nw=Object.entries(tw).flatMap(([e,t])=>Object.keys(t).map(t=>[e,t])),rw=(e,t)=>{let n=performance.now(),r=tw[e][t]().parcel();return{id:e+`/`+t,...r,ms:performance.now()-n}};typeof WorkerGlobalScope<`u`&&self instanceof WorkerGlobalScope&&(self.onmessage=e=>{let t=new Set(e.data);for(let[e,n]of nw)if(t.has(e+`/`+n)){let t=rw(e,n);self.postMessage(t,[t.a.buffer,t.b.buffer,t.c.buffer])}});var iw=-1.36,aw=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),ow=(e=16)=>new Promise(t=>setTimeout(t,e)),sw=e=>{let t=new Set(Object.keys(tw.terrace).map(e=>`terrace/`+e));for(let{art:n}of e)for(let e of[...hS[n].layers.map(e=>e[0]),...hS[n].extra||[]])t.add(e.includes(`/`)?e:n+`/`+e);return[...t]},cw=class{constructor({renderer:e,sewn:t,couple:n,ui:r,sound:i,calm:a,home:o,petals:s}){Object.assign(this,{renderer:e,sewn:t,couple:n,ui:r,sound:i,calm:a,home:o,petals:s}),this.p=0,this.to=0,this.on=!1,this.seam=function(){let e=p8(-7,0,14,.17,0,d8({vertexShader:f8,fragmentShader:`varying vec2 vUv; varying vec3 vP;
    void main(){ float y=vUv.y,x=vP.x/.17; float th=.5+.5*sin(vP.x*620.+y*22.), sheen=.72+.28*sin(vP.x*9.+uTime*.3+y*3.); vec3 g=mix(vec3(.55,.29,.07),vec3(1.,.80,.42),sheen*(.62+.38*th));
      vec2 q=vec2(fract(x)-.5,(y-.5)); vec3 rani=vec3(.70,.04,.24)*(.8+.3*th),pea=vec3(.02,.36,.37)*(.8+.4*th); vec3 c=mix(rani,g,step(.36,abs(y-.5)));
      float r=length(q*vec2(1.,1.)),a=atan(q.y,q.x); float lotus_=step(r,.235+.055*cos(a*6.)); c=mix(c,g,lotus_*step(.105,r)); c=mix(c,pea,step(r,.105)); vec2 e=vec2(fract(x+.5)-.5,q.y); c=mix(c,g,step(abs(e.x)*1.3+abs(e.y),.115)); c=mix(c,vec3(.30,.02,.10),step(abs(abs(y-.5)-.36),.018)); c=mix(c,rani,step(abs(abs(y-.5)-.43),.014));
      c*=.80+.20*smoothstep(0.,.10,min(y,1.-y)); gl_FragColor=vec4(finish(c),1.); }`}),30),t=p8(-7,0,14,.09,0,d8({vertexShader:f8,fragmentShader:`varying vec2 vUv;varying vec3 vP;void main(){gl_FragColor=vec4(.12,.02,.07,.34*vUv.y*vUv.y);}`}),29.5),n=new bi;return t.position.y=-.045,e.position.y=.085,n.add(t,e),Object.assign(n,{h:.17})}(),this.needle=eS(),this.stops=[null,...n.scenes.map((e,t)=>({i:t+1,copy:e,def:hS[e.art],state:`none`,played:!1}))],this.n=this.stops.length,this.eye=new m8,this.eye.z=5,this.eye.rise=0,this.build()}build(){let e=(e,t,n,r)=>{let i=document.createElement(e);return t&&(i.className=t),n&&(i.textContent=n),r?.append(i),i};for(let t of this.stops.slice(1)){let n=t.copy,r=t.page=e(`section`,`page ink-${t.def.ink}`,``,this.ui);r.dataset.art=n.art,r.inert=!0,t.boxes=[],e(`h2`,`sr`,n.title.replace(`
`,` `),r);let i=t.words=e(`div`,`words`,``,r);if(n.when){let[r,a,o,s,c]=n.when;e(`p`,`sr`,`${r} ${a} ${o}, ${s} ${c}`,i);let l=t.when=e(`p`,`when`,``,i);l.setAttribute(`aria-hidden`,`true`);let u=e(`span`,`day`,``,l);e(`b`,r.length>8?`long`:``,r,u),e(`i`,``,o,u),t.boxes.push(e(`span`,`num`,String(a),l));let d=e(`span`,`time`,``,l);e(`b`,``,s,d),e(`i`,``,c,d)}if(n.also){t.also=e(`p`,n.also.length>1?`also two`:`also`,``,i);for(let[r,i]of n.also){let n=e(`span`,``,``,t.also);e(`i`,``,r+` `,n),e(`b`,``,i+` `,n)}}if(n.home){t.house=e(`p`,`home`,``,i),e(`b`,``,n.home.name,t.house);for(let r of n.home.address.split(`
`))e(`span`,``,r+` `,t.house);t.reply=e(`p`,`acts`,``,i);let r=this.couple.venue;for(let[n,i,a]of[[r.rsvp,uw(r),`tag rsvp`],[r.directions,r.maps,`tag`]])Object.assign(e(`a`,a,n,t.reply),{href:i,target:`_blank`,rel:`noopener`})}n.sub&&(t.sub=e(`p`,`sub`,n.sub,i));let a=n.art===`families`?e(`div`,`pair`,``,i):r;a!==r&&(t.pair=a);for(let r of[`left`,`right`])if(n[r]){let i=t[r]=e(`div`,`note ${r}`,``,a);n[r].forEach((t,n)=>{if(!Array.isArray(t))return e(n?`span`:`strong`,``,t,i);let r=e(`span`,`with`,``,i);e(`i`,``,t[0]+` `,r),r.append(t[1])}),t.pair&&t.boxes.push(i.firstElementChild)}n.hint&&(t.hint=e(`p`,`hint`,n.hint,n.art===`found`?r:i)),n.prompt&&(t.prompt=e(`button`,`knot`,n.prompt,r),t.prompt.addEventListener(`click`,e=>{e.detail===0&&t.def.play.tap(t)})),n.arc&&this.arc(t,r),t.def.touch&&(t.touch=e(`div`,n.prompt?`touch hold`:`touch`,``,r),t.touch.setAttribute(`aria-hidden`,`true`),t.touch.innerHTML=lw),n.art===`venue`&&this.venue(t,r,e)}this.nav=e(`nav`,`stitches`,``,this.ui),this.nav.setAttribute(`aria-label`,`Scenes`),this.dots=this.stops.map((t,n)=>{let r=e(`button`,``,``,this.nav);return r.setAttribute(`aria-label`,t?t.copy.title.replace(`
`,` `):this.couple.title),r.addEventListener(`click`,()=>this.go(n)),r}),this.next=e(`button`,`follow`,``,this.ui),this.cueText=e(`span`,``,this.couple.copy.follow,this.next),this.next.insertAdjacentHTML(`beforeend`,`<svg viewBox="0 0 28 26" aria-hidden="true"><path d="M14 1C10 6 18 9 14 15"/><path d="M6 13Q10 20 14 23Q18 20 22 13"/></svg>`),this.next.addEventListener(`click`,()=>this.go(Math.round(this.to)+1))}arc(e,t){let[,,n,r]=e.def.arc,i=Math.sin(r)*n*100,a=-Math.cos(r)*n*100,o=[...e.copy.arc],s=e.arc=document.createElement(`div`);s.className=`arc`,t.append(s),s.innerHTML=`<svg viewBox="-100 -100 200 200" role="img" aria-label="${e.copy.arc}"><path id="arc-${e.i}" fill="none" d="M${-i} ${a}A${n*100} ${n*100} 0 0 1 ${i} ${a}"/><text><textPath href="#arc-${e.i}" startOffset="50%" text-anchor="middle">${o.map((e,t)=>`<tspan style="transition-delay:${(t*.055).toFixed(2)}s">${e}</tspan>`).join(``)}</textPath></text></svg>`}venue(e,t,n){let r=this.couple.venue,i=this.couple.event,a=e.place=n(`div`,`place`,``,t);n(`strong`,``,r.name,a),n(`span`,``,r.address,a),n(`span`,`on`,r.on,a);let o=n(`div`,`acts`,``,a),s=(e,t,r={})=>{let i=n(`a`,`tag`,e,o);return i.href=t,Object.assign(i,r),i};r.whatsapp&&(s(r.rsvp,uw(r),{target:`_blank`,rel:`noopener`}).classList.add(`rsvp`),n(`span`,`call`,r.call,o)),s(r.directions,r.maps,{target:`_blank`,rel:`noopener`});let c=e=>e.replace(/[,;]/g,`\\$&`),l=[`BEGIN:VCALENDAR`,`VERSION:2.0`,`PRODID:-//One Thread//EN`,`BEGIN:VTIMEZONE`,`TZID:Asia/Kolkata`,`BEGIN:STANDARD`,`DTSTART:19700101T000000`,`TZOFFSETFROM:+0530`,`TZOFFSETTO:+0530`,`END:STANDARD`,`END:VTIMEZONE`,`BEGIN:VEVENT`,`UID:${i.start}@one-thread`,`DTSTAMP:20270101T000000Z`,`DTSTART;TZID=Asia/Kolkata:${i.start}`,`SUMMARY:${c(i.title)}`,`LOCATION:${c(r.name+`, `+r.address)}`,`DESCRIPTION:${c(i.note)}`,`END:VEVENT`,`END:VCALENDAR`].join(`\r
`);s(r.calendar,URL.createObjectURL(new Blob([l],{type:`text/calendar`})),{download:`wedding.ics`}),e.labels=[[r.from,.7,-.545],[r.at,-.8,.275],[r.road,.42,.245]].map(([e,r,i])=>{let a=n(`span`,`mark`,e,t);return a.at=[r,i],a}),e.again=n(`button`,`again`,this.couple.copy.again,t),e.again.addEventListener(`click`,()=>this.onAgain?.())}resize(e,t,n,r){this.w=e,this.h=t,this.unit=n,this.eye.resize(e,t),this.eye.update(),this.T=iw+this.eye.H,this.density=Math.max(300,n*r*1.1),this.span=t+this.seam.h*n,this.wide=t<430&&e>t,this.ui.classList.toggle(`sideways`,this.wide);for(let e of this.stops)e&&(e.aside=this.wide&&!e.boxes.length,e.page.classList.toggle(`aside`,e.aside)),e?.title&&this.dress(e);this.words()}async prepare(e){let t=this.stops[e];return!t||t.state!==`none`?t?.wait:(t.state=`making`,t.wait=(async()=>{let n=t.def,r=t.scene=new ta;r.add(rS(n.silk,lx.uTilt)),t.cloths={},t.pinned=[],t.rts={},t.gsap=s8,t.sound=this.sound,t.calm=this.calm,t.art=new bi,r.add(t.art),t.puff=sS(),t.dust=sS(90),t.art.add(t.puff.mesh,t.dust.mesh),t.shower=()=>this.shower(),t.say=(e,n)=>this.say(t,e,n),t.title=aS(t.copy.title,n.tone,1.46,n.tall),r.add(t.title.group),t.nums=t.boxes.map(e=>{let i=t.pair?aS(e.textContent,`cream`,.8,.148):aS(e.textContent,n.tone,.5,.36);return r.add(i.group),i}),this.dress(t);let i=[],a=[];t.cloth=(e,n,i,a={})=>{let o=t.rts[e],s=ux(o.box,o.rt,n,i,{parent:a.pin?r:t.art,...a});if(a.small){let[e,t,n]=a.small,r=s.group.scale.x;s.group.scale.multiplyScalar(e),s.group.position.x+=t*r*(1-e),s.group.position.y+=n*r*(1-e)}return s};let o=async(e,n=1)=>{let r=e.includes(`/`)?e:t.copy.art+`/`+e,i=await this.sewn[r];return t.rts[e]={box:i.box,rt:ox(this.renderer,i,Math.min(620,this.density*n))},await ow(),i};for(let e of n.extra||[])await o(e);for(let[e,r,s,c,l,u={}]of n.layers){let n=await o(e,u.fine),c=t.cloth(e,r,s,u);t.cloths[e]=c,u.pin&&t.pinned.push(c.group),t.copy.flip&&u.flip&&(c.group.position.x+=u.flip*(5-r)/5);for(let e of n.flames||[])(u.pin?a:i).push(e)}for(let e of n.glows||[])i.push([...e,[1,.62,.24]]);t.lights=[[i,!1],[a,!0]].filter(([e])=>e.length).map(([e,i])=>{let a=oS(e,{r:n.glowR||.11,order:31});return(i?r:t.art).add(a.mesh),i&&t.pinned.push(a.mesh),a}),t.glow=t.lights[0],n.play?.ready?.(t),this.dress(t),await this.renderer.compileAsync(r,this.eye.cam),t.state=`ready`,t.waiting?(t.waiting=!1,this.play(t)):t.played&&this.finish(t),Math.abs(e-this.to)>1&&this.release(e)})())}release(e){let t=this.stops[e];if(t&&t.state===`ready`){t.tl?.kill();for(let e of[this.needle.group,this.seam])e.parent===t.scene&&e.removeFromParent();for(let e in t.rts)t.rts[e].rt.dispose();t.scene.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.dispose())}),t.title.tex.dispose(),t.nums.forEach(e=>e.tex.dispose()),t.scene=t.title=t.nums=t.art=t.threads=null,t.cloths={},t.state=`none`,t.wait=null}}fit(e){let t=this.T,n=this.unit,r=e.def,i=e.title,a=e.aside,o=aw((t-1.94)/.45),s=1.36,c=1,l=1,u=0,d=0,f=t=>(c=t,e.words.style.setProperty(`--k`,t.toFixed(3)),d=a?0:e.words.offsetHeight/n);i.k=dw(.86,1,o);let p=t-dw(.17,.26,o)-(r.pad||0)*o,m=p-i.H*i.k,h=()=>m-.03-.06-((r.roof+s)*l-s);if(f(1),r.floats){let t=.19+(a?0:e.place.offsetHeight/n);l=aw((m-.03-d+s-t)/1.66,.56,1),a&&(l=.92),u=((a?m:m-.03-d)+(iw+(a?.12:t)))/2-.19*l-s*l+s}else if(a)r.still||(l=aw((m-.06+s)/(r.roof+s),.7,1));else{let e=e=>{!r.still&&h()<d&&(l=aw((m-.03-.06-d+s)/(r.roof+s),e,1))};e(.75);for(let e=0;e<2&&h()<d;e++)f(aw(c*h()/d,.88,1));e(.66)}let g=r.floats||a?0:Math.max(0,h()-d),_=Math.min(.26,g*.24);p-=_,m-=_,i.cy=p-i.H*i.k/2,i.group.scale.set(i.k,i.k,1),i.group.position.set(0,i.cy,0),e.head0=m-.03-(e.pair?Math.max(0,h()-d):Math.min(.08,g*.1)),e.floor=e.head0-d,e.q=l,e.at=(e,t)=>[e*l,(t+s)*l-s+u],e.un=(e,t)=>[e/l,(t-u+s)/l-s],e.art.scale.set(l,l,1),e.art.position.y=s*l-s+u}dress(e){this.fit(e);let t=e.title,n=t.edge(0),r=t.edge(1),i=this.T,a=this.seam.h;t.left=[n[0]*t.k,t.cy+n[1]*t.k],t.right=[r[0]*t.k,t.cy+r[1]*t.k];for(let t of e.pinned)t.position.y=i;e.threads?.forEach(e=>e.drop());let o=this.stops[e.i-1],s=o?o.def.exit*(o.q||1):.06,c=Math.min(t.left[0]-.1,-.6),l=i-t.left[1];e.threads=[{order:45,pts:[[s,i+a+.02],[s*.8,i+.02],[dw(s,c,.55),i-.2*l],[c,i-.46*l],[c-.02,i-.78*l],t.left]},...e.def.thread({t:{left:t.left,right:t.right,cy:t.cy,H:t.H*t.k},a:t=>t.map(([t,n])=>e.at(t,n)),flip:e.copy.flip})].map(t=>{let n=E9(t.pts,{order:t.order});return n.slow=t.slow||1,e.scene.add(n.group),n.u.uHead.value=e.played?1e9:0,n}),e.outLen=e.threads.slice(1).reduce((e,t)=>e+t.total,0),e.head&&this.lay(e),this.words()}lay(e){let t=e.head,[n,...r]=e.threads;n.u.uHead.value=t.in>=1?1e9:n.total*t.in,e.title.sew(t.sew),e.nums.forEach((n,r)=>n.sew(aw(t.num*(1+.6*(e.nums.length-1))-r*.6)));let i=e.outLen*t.out,a=null;for(let e of r)e.u.uHead.value=i>=e.total?1e9:Math.max(0,i),i>0&&i<e.total&&(a=[e,i]),i-=e.total;let o=this.needle,s=(t,n,r,i)=>{o.group.parent!==e.scene&&e.scene.add(o.group),o.group.visible=!0,o.aim(t,n,r,i)};if(t.in>0&&t.in<1){let e=n.total*t.in,r=n.at(e),i=n.at(e-.04);s(r[0],r[1],r[0]-i[0],r[1]-i[1])}else if(t.sew>0&&t.sew<1){let n=e.title.edge(t.sew),r=e.title.k,i=Math.sin(t.sew*150);s(n[0]*r,e.title.cy+n[1]*r+i*.022,.75,.55*Math.cos(t.sew*150)-.1)}else if(a){let e=a[0].at(a[1]),t=a[0].at(a[1]-.04);s(e[0],e[1],e[0]-t[0],e[1]-t[1])}else o.group.parent===e.scene&&(o.group.visible=!1)}play(e){if(e.played)return;e.played=!0;let t=e.def,n=e.head={in:0,sew:0,num:0,out:0},r=e.copy.title.includes(`
`)?2.1:1.35,i=.85+r,a=Math.min(5.2,1+e.outLen*.62);if(this.calm)return this.finish(e);let o=e.tl=s8.timeline({onUpdate:()=>this.lay(e)}),s=(e,t)=>e&&o.add(()=>e.classList.add(`on`),t);o.to(n,{in:1,duration:.95,ease:`power1.inOut`},0).to(n,{sew:1,duration:r,ease:`sine.inOut`},.85).to(n,{num:1,duration:.95,ease:`sine.inOut`},.85+r*.72).to(n,{out:1,duration:a,ease:`sine.inOut`},i-.05);for(let t=0;t<6;t++)o.add(()=>this.sound.pluck(2+(t*2+e.i)%8,.13),.85+r*t/6);for(let[n,,,r,i,a={}]of t.layers)o.fromTo(e.cloths[n].u.uHead,{value:0},{value:1,duration:i,ease:a.ease||`sine.inOut`},r+.35);e.lights.forEach(e=>o.fromTo(e.u.uLit,{value:0},{value:1,duration:1.6,ease:`none`},t.lit||2.4)),s(e.when,.85+r*.55),s(e.also,i),s(e.house,i),s(e.reply,i+.5),s(e.sub,i+(e.when?.1:-.5)),s(e.left,i+.1),s(e.right,i+.4),s(e.arc,i+.5),s(e.prompt,i+1.4),s(e.hint,i+1.5),o.add(()=>this.point(e),i+(t.seek?11:2.2)),e.labels?.forEach((e,t)=>s(e,i+.6+t*.5)),s(e.place,i+.8),s(e.again,i+a),o.add(()=>{e.late=!0,t.play?.late?.(e)},i+Math.min(a,2.6)),o.add(()=>{e.done=!0,this.cue()},i+Math.min(3.4,a*.86)),o.add(()=>this.prepare(e.i+1),Math.max(i+1,3.6))}finish(e){e.head={in:1,sew:1,num:1,out:1},e.done=!0,this.lay(e);for(let t in e.cloths)e.cloths[t].u.uHead.value=1;e.lights.forEach(e=>{e.u.uLit.value=1});for(let t of fw(e))t.classList.add(`on`);e.def.seek||this.point(e),e.late||(e.late=!0,e.def.play?.late?.(e)),this.calm&&this.prepare(e.i+1),this.cue()}point(e,t=!e.tried){e.touch?.classList.toggle(`on`,t)}tried(e){(!e.def.seek||e.found)&&(e.tried=!0,this.point(e))}say(e,t,n){let r=e[t];r.classList.remove(`on`),setTimeout(()=>{r.textContent=e.copy[n],r.tagName===`BUTTON`&&(r.disabled=!0),r.classList.add(`told`),r.setAttribute(`aria-live`,`polite`),r.classList.add(`on`)},this.calm?0:450)}shower(){let e=this.petals.u;s8.to(e.uAmount,{value:1,duration:.6}),s8.to(e.uAmount,{value:.35,duration:5,delay:4})}words(){let e=this.unit,t=t=>this.w/2+t*e,n=t=>(this.T-t)*e,r=(e,[r,i],a=0)=>{e&&(e.style.transform=`translate(${t(r).toFixed(1)}px,${n(i).toFixed(1)}px) translate(-50%,${a}%)`)};for(let t of this.stops){if(!t?.title)continue;let n=t.aside,i=t.q;t.page.style.setProperty(`--q`,i.toFixed(3)),r(t.words,n?[-1-(this.w/2/e-1)/2,this.T-this.h/e/2]:[0,t.head0],n?-50:0);let a=+t.words.style.getPropertyValue(`--k`)||1,o=t.words.offsetWidth/2;if(t.nums.forEach((n,r)=>{let i=t.boxes[r];n.group.scale.set(a,a,1),n.group.position.set((i.offsetLeft+i.offsetWidth/2-o)/e,t.head0-(i.offsetTop+i.offsetHeight/2)/e,0)}),!t.pair){let i=1+(this.w/2/e-1)/2,a=t=>this.T-this.h/e*t;r(t.left,n?[-i,a(.66)]:t.at(-.51,-.235)),r(t.right,n?[i,a(.36)]:t.at(.53,-.235)),t.copy.art===`found`&&(r(t.hint,n?[i,a(.72)]:t.at(-.5,-.72)),n&&r(t.words,[-i,a(.36)]))}if(r(t.prompt,t.at(0,-.5)),t.touch){let e=t.def.touch;r(t.touch,t.at(...typeof e==`function`?e(t):e))}t.labels?.forEach(e=>r(e,t.at(...e.at))),t.arc&&(r(t.arc,t.at(t.def.arc[0],t.def.arc[1]),-50),t.arc.style.width=2*e*i+`px`),t.place&&(n?r(t.place,[1+(this.w/2/e-1)/2,this.T-this.h/e/2],-50):r(t.place,[0,-1.1900000000000002+t.place.offsetHeight/e]))}}cue(){let e=Math.round(this.to),t=this.stops[e],n=!!(this.on&&e<this.n-1&&(e===0||t.done)&&Math.abs(this.p-e)<.02);this.next.classList.toggle(`on`,n),this.next.classList.toggle(`first`,e===0),this.cueText.textContent=this.couple.copy[e?`next`:`follow`],this.next.tabIndex=n?0:-1,this.next.setAttribute(`aria-label`,e<this.n-1?`${this.cueText.textContent}: ${this.stops[e+1].copy.title.replace(`
`,` `)}`:``)}begin(){this.on=!0,this.nav.classList.add(`on`),this.cue(),this.mark(0),this.prepare(1)}mark(e){this.dots.forEach((t,n)=>{t.classList.toggle(`here`,n===e),n===e?t.setAttribute(`aria-current`,`step`):t.removeAttribute(`aria-current`)}),this.nav.classList.toggle(`away`,e===this.n-1),this.stops.forEach((t,n)=>{t&&(t.page.inert=n!==e)})}go(e,t=!1){if(e=aw(e,0,this.n-1),!this.on)return;let n=Math.abs(e-this.p);this.to=e,this.next.classList.remove(`on`),s8.killTweensOf(this,`p`);let r=this.stops[e];if(r&&(this.prepare(e),!r.played)){let t=()=>{this.to===e&&(r.state===`ready`?this.play(r):r.waiting=!0)};this.calm?t():s8.delayedCall(n>.4?.55:.2,t)}n>.05&&this.sound.cloth(.35),this.sound.scene(r?.copy.art,!r||r.def.ink===`light`),s8.to(this,{p:e,duration:this.calm?.01:(t?.75:1.25)*(.6+.4*Math.min(2,n)),ease:t?`power3.out`:`power2.inOut`,onComplete:()=>this.arrive(e)}),this.mark(e),s8.to(this.petals.u.uAmount,{value:e?r.def.petals:.25,duration:2})}arrive(e){for(let t=1;t<this.n;t++)Math.abs(t-e)>1&&this.release(t);this.stops[e-1]&&this.prepare(e-1),(this.stops[e]?.done||e===0)&&this.prepare(e+1),this.cue()}down(e,t,n=!1){if(!this.on)return!1;s8.killTweensOf(this,`p`),this.drag={x:e,y:t,y0:t,p:this.p,t:performance.now(),v:0,ly:t,lt:performance.now(),far:0};let r=this.stops[Math.round(this.p)],i=this.world(e,t);return r?.state===`ready`&&r.def.play?.hold&&(n||r.def.play.hit(...r.un(...i)))&&Math.abs(this.p-r.i)<.02&&(this.drag.hold=r,r.def.play.press(r,!0),this.point(r,!1)),!0}move(e,t){let n=this.drag;if(!n)return;let r=performance.now(),i=t-n.y0;if(n.far=Math.max(n.far,Math.hypot(e-n.x,i)),n.v=n.v*.6+.4*(t-n.ly)/Math.max(1,r-n.lt),n.ly=t,n.lt=r,n.hold){Math.abs(i)>46&&!n.hold.tied&&(n.hold.def.play.press(n.hold,!1),this.point(n.hold),n.hold=null,n.y0=t);return}if(n.far<8)return;let a=n.p-i/this.span,o=Math.max(0,Math.round(n.p)-1),s=Math.min(this.n-1,Math.round(n.p)+1);a<0&&(a*=.3),a>this.n-1&&(a=this.n-1+(a-this.n+1)*.3),this.p=aw(a,o-.3,s+.3),this.p>Math.round(n.p)&&this.prepare(Math.round(n.p)+1),this.next.classList.remove(`on`)}up(){let e=this.drag;if(!e)return;this.drag=null;let t=Math.round(e.p),n=this.stops[t];if(e.hold){let t=performance.now()-e.t<260;e.hold.def.play.press(e.hold,!1),t&&e.hold.def.play.tap(e.hold),e.hold.tried=t||e.hold.tied,this.point(e.hold);return}if(e.far<8){if(n?.state===`ready`&&n.def.play?.tap&&!n.def.play.hold){let t=n.hint?.classList.contains(`on`)&&n.hint.getBoundingClientRect(),r=t&&e.x>t.left&&e.x<t.right&&e.y>t.top&&e.y<t.bottom,i=n.def.touch;if(r&&n.def.seek)this.point(n);else{let t=r?typeof i==`function`?i(n):i:n.un(...this.world(e.x,e.y));n.def.play.hit(...t)&&(n.def.play.tap(n,...t),this.tried(n))}}Math.abs(this.p-t)>.001&&this.go(t,!0);return}let r=this.p-t,i=Math.abs(e.v)>.35?-Math.sign(e.v):0;this.go(i?Math.sign(r)===i||Math.abs(r)<.02?t+i:t:Math.abs(r)>.18?t+Math.sign(r):t,!0)}wheel(e){let t=performance.now();t-(this.wt||0)>260&&(this.wa=0),this.wt=t,t<(this.wx||0)||(this.wa=(this.wa||0)+e,Math.abs(this.wa)>60&&(this.wx=t+1150,this.go(Math.round(this.to)+Math.sign(this.wa)),this.wa=0))}world(e,t){return[(e-this.w/2)/this.unit,this.T-t/this.unit]}reset(){this.on=!1,this.p=this.to=0,this.nav.classList.remove(`on`),this.next.classList.remove(`on`);for(let e of this.stops)if(e){e.tl?.kill(),this.release(e.i),e.played=e.done=e.found=e.tied=e.late=e.waiting=e.tried=!1,this.point(e,!1),e.head=null,e.page.style.visibility=`hidden`,e.page.inert=!0;for(let t of fw(e))t.classList.remove(`on`);e.hint&&(e.hint.textContent=e.copy.hint,e.hint.classList.remove(`told`)),e.prompt&&(e.prompt.textContent=e.copy.prompt,e.prompt.disabled=!1)}}shade(e){let t=aw(Math.floor(this.p),0,this.n-1),n=aw(this.p-t),r=e=>this.stops[e]?.def.shade||[1,1,1],i=r(t),a=r(Math.min(this.n-1,t+1));e.set(i[0]+(a[0]-i[0])*n,i[1]+(a[1]-i[1])*n,i[2]+(a[2]-i[2])*n)}tick(e,t,n){this.eye.px=n.px,this.eye.py=n.py;for(let e of this.stops)e?.state===`ready`&&Math.abs(this.p-e.i)<1&&(e.puff.tick(t),e.dust.tick(t),e.def.play?.tick?.(e,t,Math.abs(this.p-e.i)<.3&&e.done))}render(){let e=this.renderer,t=Math.floor(this.p),n=this.p-t,r=this.span,i=n*r,a=this.eye.H+this.seam.h,o=(e,t)=>{let n=this.stops[e];n?(n.page.style.transform=`translate3d(0,${t.toFixed(1)}px,0)`,n.page.style.visibility=`visible`):this.ui.parentElement.style.setProperty(`--lift`,t.toFixed(1)+`px`)};for(let e of this.stops)e&&e.i!==t&&!(n>5e-4&&e.i===t+1)&&(e.page.style.visibility=`hidden`);t>0&&this.ui.parentElement.style.setProperty(`--lift`,-this.h*2+`px`);let s=(r,i,a,o)=>{let s=this.stops[r];if(o-a<.5)return;if(e.setScissor(0,a,this.w,o-a),e.setScissorTest(!0),!s){this.home(i,i*.22);return}if(!s.scene)return;let c=this.eye;c.rise=i,c.y=i*.22,c.update(),lx.uSun.value.set(...s.def.sun),n>5e-4&&r===t+1?(s.scene.add(this.seam),this.seam.position.y=this.T):this.seam.parent===s.scene&&this.seam.removeFromParent(),e.render(s.scene,c.cam)};e.autoClear=!1,e.setScissorTest(!1),e.clear(),o(t,-i),s(t,-n*a,i,this.h),n>5e-4&&t+1<this.n&&(o(t+1,r-i),s(t+1,(1-n)*a,0,Math.min(this.h,i))),e.setScissorTest(!1),e.autoClear=!0}},lw=`<i></i><svg viewBox="0 0 24 24"><path d="M8.2 12.6V4.3a1.8 1.8 0 0 1 3.6 0V10.4a1.7 1.7 0 0 1 3.3.5v.5a1.7 1.7 0 0 1 3.2.6v.6a1.6 1.6 0 0 1 2.9.9V15.6a6 6 0 0 1-6 6h-1.9a6 6 0 0 1-4.9-2.5L4.6 14.9a1.75 1.75 0 0 1 2.7-2.2l.9 1z"/></svg>`,uw=e=>`https://wa.me/${e.whatsapp}?text=${encodeURIComponent(e.rsvpText)}`,dw=(e,t,n)=>e+(t-e)*n,fw=e=>[e.when,e.also,e.house,e.reply,e.sub,e.left,e.right,e.arc,e.prompt,e.hint,e.place,e.again,...e.labels||[]].filter(Boolean);function pw(e,t){let n=document.createElement(`canvas`);n.width=n.height=128;let r=n.getContext(`2d`);r.translate(64,64),t&&(r.shadowBlur=0),r.beginPath(),r.moveTo(0,54),r.bezierCurveTo(-46,30,-44,-26,0,-56),r.bezierCurveTo(44,-26,46,30,0,54),r.closePath();let i=r.createLinearGradient(0,54,0,-56);i.addColorStop(0,`#ffb7a0`),i.addColorStop(.35,`#ee3b72`),i.addColorStop(1,`#c41657`),r.fillStyle=i,r.fill(),r.lineWidth=2.4,r.strokeStyle=`#a01449`,r.stroke(),r.lineWidth=1.6,r.strokeStyle=`rgba(110,15,55,.6)`;for(let e of[-26,-13,0,13,26])r.beginPath(),r.moveTo(0,50),r.quadraticCurveTo(e*.9,10,e*.75,-36+Math.abs(e)*.5),r.stroke();let a=r.getImageData(0,0,128,128).data,o=new Uint8Array(a.length);for(let e=0;e<128;e++)for(let t=0;t<128;t++){let n=(e*128+t)*4,r=((127-e)*128+t)*4,i=a[n+3]>200;o[r]=i?a[n]:214,o[r+1]=i?a[n+1]:42,o[r+2]=i?a[n+2]:98,o[r+3]=a[n+3]}let s=new ic(o,128,128);s.magFilter=_,s.minFilter=y,s.generateMipmaps=!0,s.needsUpdate=!0,s.colorSpace=``;let c=new pu,l=new Ec(1,1,3,3);c.index=l.index,c.attributes.position=l.attributes.position,c.attributes.uv=l.attributes.uv;let u=new Float32Array(e*4),d=t?91:17,f=()=>(d=d*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<u.length;e++)u[e]=f();c.setAttribute(`seed`,new ac(u,4)),c.instanceCount=e;let p={map:{value:s},uAmount:{value:0},uGust:{value:0},uTravel:{value:0},uSpan:{value:1.4}},m=new nc(c,d8({side:2,uniforms:p,vertexShader:`
    attribute vec4 seed; uniform float uAmount,uGust,uTravel,uSpan; varying vec2 vUv; varying float vL,vA,vB,vH;
    mat3 rot(vec3 a){vec3 s=sin(a),c=cos(a);return mat3(c.y*c.z,c.y*s.z,-s.y,s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y,c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y);}
    void main(){ vUv=uv; float t=uTime*(.05+.05*seed.y)+uTravel*(.35+.5*seed.w)+seed.x*7.; float life=fract(t); float id=floor(t);
      float h=hash(vec2(id,seed.z*31.)); vec3 c;
      c.y=2.6-4.4*life; c.x=(h*2.-1.)*uSpan+sin(life*9.+seed.z*6.)*.13+uTravel*.05;
      c.z=${t?`1.7+seed.w*1.9`:`-1.6+seed.w*2.6`};
      vec3 a=vec3(uTime*(.7+seed.x)+seed.y*6.,uTime*(.5+seed.z)+seed.w*6.,life*8.+seed.x*6.); mat3 R=rot(a);
      vec3 p=position; p.z+=(p.x*p.x*1.3-p.y*p.y*.5)*.9; float size=${t?`.055`:`.040`}*(.65+.7*seed.y); vec3 n=R*vec3(0.,0.,1.);
      vL=.88+.22*abs(n.z)+.08*n.x; vA=step(seed.z,uAmount)*smoothstep(0.,.05,life)*smoothstep(1.,.92,life); vH=seed.w; vB=${t?`smoothstep(1.7,3.4,c.z)`:`0.`};
      gl_Position=projectionMatrix*viewMatrix*vec4(c+R*p*size,1.); }`,fragmentShader:`uniform sampler2D map;varying vec2 vUv;varying float vL,vA,vB,vH;void main(){vec4 c=texture2D(map,vUv,vB*4.);if(vA*c.a<.01)discard;vec3 k=mix(c.rgb,c.rgb*vec3(1.05,1.25,.9)+vec3(.05,.08,0.),vH*.5);gl_FragColor=vec4(finish(k*vL),c.a*vA*mix(1.,.62,vB));}`}));return m.frustumCulled=!1,m.renderOrder=t?60:32,{mesh:m,u:p}}var mw=[`lamp`,`ganesh`,`halo`,`eyes`,`row`].map(e=>`invocation/`+e),hw=-.985,gw=-.69,_w=1.262,vw=.4,yw={dark:new V(.42,.2,.05),mid:new V(.96,.68,.28),hi:new V(1,.97,.8)},bw=e=>({value:e}),xw=e=>document.getElementById(e),Sw=e=>{let t=5.9/5;return p8(-8*t,7*t,16*t,14*t,-.9,d8({uniforms:e,vertexShader:f8,fragmentShader:`
  uniform float uFire,uGrow,uDay,uRays,uBreath,uTipK; uniform vec2 uAt,uHeart,uTip; varying vec2 vUv; varying vec3 vP;
  float buti(vec2 g){ vec2 q=fract(g)-.5; float r=length(q)*2.,a=atan(q.y,q.x); float pet=smoothstep(.06,-.02,r-(.15+.10*cos(a*4.))); return max(pet*(1.-smoothstep(.05,.03,r)*.8),smoothstep(.05,.0,abs(r-.38)-.010)*step(.55,cos(a*8.))); }
  void main(){ vec2 p=vP.xy/${t.toFixed(3)}; vec2 t=p*250.,f=fwidth(t); float w=sin(t.x)*(1.-smoothstep(.3,1.,f.x)),v=sin(t.y)*(1.-smoothstep(.3,1.,f.y)); float slub=noise(vec2(p.x*6.,p.y*170.))*.6+noise(vec2(p.x*170.,p.y*6.))*.4;
    float fold=noise(vec2(p.x*1.5+p.y*.4,p.y*.45)), sh=.5+.5*sin(p.x*1.9+p.y*.8+fold*3.4+uTime*.06); vec3 c=mix(vec3(.225,.020,.070),vec3(.42,.050,.125),sh*sh); c*=.98+.07*w*(1.-sh*.5)+.07*v*(.5+sh*.5)+.22*(slub-.5)+.16*(fold-.5);
    vec2 g=p/.34; float b=buti(g+vec2(step(1.,mod(floor(g.y),2.))*.5,0.)); c=mix(c,vec3(.86,.55,.22)*(.45+.55*sin(p.x*7.+p.y*5.+uTime*.2)*.5+.3),b*.42);
    vec2 d=p-uAt; float r=length(d*vec2(1.,.86)), fl=.95+.05*noise(vec2(uTime*5.,2.)); float pool=uFire*fl*(exp(-r*r*5.)*.42+exp(-r*1.5/max(.05,uGrow))*.66);
    vec2 e=p-uHeart; float q=length(e), hal=uDay*(exp(-q*q*1.15)*1.05+.20); vec3 lit=c*(vec3(.17,.13,.17)+pool*vec3(1.02,1.22,.80)+hal*vec3(1.0,.92,.78)); vec2 tp=p-uTip; float tq=dot(tp,tp), tip=uTipK*(exp(-tq*11.)+.35*exp(-tq*2.6)); lit+=c*tip*vec3(.52,.95,.60)+vec3(.80,.49,.18)*exp(-tq*17.)*uTipK*.22;
    lit+=vec3(.86,.48,.16)*exp(-r*r*7.)*uFire*fl*.17; lit+=vec3(.95,.46,.17)*exp(-q*q*2.0)*uDay*.26*(1.+uBreath);
    float an=atan(e.y,e.x); float ray=noise(vec2(an*9.+uTime*.07,3.))*.6+noise(vec2(an*23.-uTime*.05,8.))*.4; lit+=vec3(.95,.68,.33)*smoothstep(.42,.86,ray)*exp(-q*.95)*smoothstep(.35,.85,q)*uRays*.42;
    gl_FragColor=vec4(finish(lit),1.); }`}),0)},Cw=`uniform float uLit,uSeed,uEmber,uGust; varying vec2 vUv; varying vec3 vP;
  void main(){ float x=(vUv.x-.5)*2., y=vUv.y, t=uTime; float n1=noise(vec2(t*1.5+uSeed*7.,y*1.6-t*1.1)), n2=noise(vec2(t*3.7+uSeed*3.,y*3.-t*2.6)); float h=max(.001,uLit)*(.80+.13*noise(vec2(t*2.3,uSeed*5.))); float k=(y-.05)/h;
    x+=((n1-.5)*.85+(n2-.5)*.30)*k*k*smoothstep(0.,.4,k)+uGust*k*k*.8; float w=.44*pow(max(k,0.),.46)*pow(max(0.,1.-k),.80)*1.75*sqrt(uLit); float d=abs(x)/max(w,.001), a=smoothstep(1.,.86,d)*step(0.,k)*step(k,1.)*smoothstep(0.,.08,uLit);
    float core=(1.-d*d)*(1.-.55*k); vec3 c=mix(vec3(.93,.25,.05),vec3(1.,.60,.16),smoothstep(.05,.42,core)); c=mix(c,vec3(1.,.90,.55),smoothstep(.34,.74,core)); c=mix(c,vec3(1.,.985,.90),smoothstep(.70,.95,core)); c=mix(vec3(.36,.30,.62),c,smoothstep(.0,.13,k+core*.05));
    float st=(x/max(w,.02))*9.+k*2.2; c*=.90+.16*(.5+.5*sin(st*3.1416))*(1.-smoothstep(1.2,2.6,fwidth(st)*3.14)); vec2 em=vec2((vUv.x-.5)*2.,(y-.055)*2.6); float gl=exp(-dot(em,em)*160.)*uEmber*(1.-smoothstep(0.,.2,uLit)); float hz=exp(-dot(em,em)*22.)*uEmber*.35*(1.-smoothstep(0.,.2,uLit));
    vec3 o=c*a+vec3(1.,.42,.12)*(gl+hz); gl_FragColor=vec4(o,clamp(a+gl,0.,1.)); }`,ww={blending:5,blendSrc:201,blendDst:205},Tw=(e,t,n,r,i)=>{let a={uLit:bw(0),uSeed:bw(r),uEmber:bw(0),uGust:bw(0)};return{mesh:p8(e-.15*n,t+.46*n,.3*n,.48*n,.02,d8({...ww,uniforms:a,vertexShader:f8,fragmentShader:Cw}),i),u:a}},Ew=class{constructor({renderer:e,sewn:t,copy:n,sound:r,calm:i,density:a}){Object.assign(this,{renderer:e,sewn:t,copy:n,sound:r,calm:i,density:a}),this.scene=new ta,this.eye=new m8,this.eye.z=5,this.eye.rise=i?0:-.98,this.art=new bi,this.base=new bi,this.base.position.y=hw,this.state=`dark`,this.S={head:0,needle:0,sew:0,words:0,look:0,chase:0},this.u={uFire:bw(0),uGrow:bw(.3),uDay:bw(0),uRays:bw(0),uBreath:bw(0),uAt:bw(new bn(0,-.905)),uHeart:bw(new bn(0,.9)),uTip:bw(new bn),uTipK:bw(0),uOpen:bw(0)},this.idle=Promise.resolve(),this.dawn=new Promise(e=>{this.rise=e}),xw(`shloka`).textContent=n.shloka,xw(`bless`).textContent=n.bless,xw(`light`).textContent=n.light,xw(`skip`).textContent=n.skip,xw(`light`).onclick=()=>this.light(),xw(`skip`).onclick=()=>this.skip()}busy(e){e?this.idle=new Promise(e=>{this.free=e}):this.free?.()}async lay(e,t,n={}){let r=await this.sewn[`invocation/`+e];if(this.gone)return;let i=ox(this.renderer,r,this.density*(n.fine||1)),{uFire:a,uDay:o,uAt:s,uTip:c,uTipK:l}=this.u,u=ux(r.box,i,0,t,{trace:0,lights:{uFire:a,uDay:o,uAt:s,uTip:c,uTipK:l},light:`vec2 tp=vW.xy-uTip; float tq=dot(tp,tp); k*=mix(vec3(.20,.14,.15)+uFire*vec3(1.08,.76,.50)*(exp(-length((vW.xy-uAt)*vec2(1.,.9))*.95)*.98+.16)+uTipK*vec3(1.06,.84,.56)*(exp(-tq*10.)*.95+exp(-tq*2.2)*.42),vec3(1.07,1.01,.93),uDay);`,...n});return this[e]=u,(this.rts||(this.rts=[])).push(i),u}async prepare(){this.scene.add(Sw(this.u),this.art,this.base,(e=>p8(-6,8,12,14,.2,d8({...ww,uniforms:e,vertexShader:f8,fragmentShader:`uniform float uOpen; uniform vec2 uHeart; varying vec2 vUv; varying vec3 vP; void main(){ if(uOpen<.001) discard; vec2 e=vP.xy-uHeart; float an=atan(e.y,e.x), q=length(e); float ray=noise(vec2(an*7.+uTime*.10,3.))*.6+noise(vec2(an*19.-uTime*.08,8.))*.4; q*=1.12-.34*ray*smoothstep(.1,.9,q); float R=uOpen*6.2; float a=smoothstep(R,R*.42-.35,q); a=mix(a*a,a,uOpen); vec3 c=mix(vec3(1.,.80,.46),vec3(1.,.94,.83),smoothstep(.25,.85,a)); gl_FragColor=vec4(c*a,a); }`}),62))(this.u)),await this.lay(`lamp`,34,{parent:this.base,shadow:.4}),this.lamp.u.uHead.value=1.02,this.fire=Tw(0,0,1,1,36),this.base.add(this.fire.mesh),this.dust=function(e){let t=new pu,n=new Ec(2,2),r=new Float32Array(360);t.index=n.index,t.attributes.position=n.attributes.position;let i=23;for(let e=0;e<r.length;e++)r[e]=(i=i*16807%0x7fffffff)/0x7fffffff;t.setAttribute(`seed`,new ac(r,4)),t.instanceCount=e;let a={uK:bw(0),uUp:bw(0),uAt:bw(new bn),uHeart:bw(new bn),uDay:bw(0)},o=new nc(t,d8({blending:2,uniforms:a,vertexShader:`attribute vec4 seed; uniform float uK,uUp,uDay; uniform vec2 uAt,uHeart; varying vec2 q; varying float vK; void main(){ q=position.xy; float l=fract(seed.x+uTime*(.035+.05*seed.y)+uUp*(.3+.5*seed.w)); float a=seed.z*6.283; vec2 lo=uAt+vec2((seed.z-.5)*(.16+1.5*l)+sin(l*9.+a)*.07,.10+l*2.6); vec2 hi=uHeart+vec2(cos(a),sin(a))*(.35+1.05*l)+vec2(sin(uTime*.3+a)*.05,0.); vec2 c=mix(lo,hi,uDay*step(.35,seed.w)); vK=uK*smoothstep(0.,.08,l)*pow(1.-l,1.3)*(.45+.55*sin(uTime*(1.+seed.y*3.)+a)); gl_Position=projectionMatrix*viewMatrix*vec4(c+position.xy*(.0045+.0085*seed.y*seed.y),.10+seed.w*.5,1.); }`,fragmentShader:`varying vec2 q; varying float vK; void main(){ float d=length(q); gl_FragColor=vec4(vec3(1.,.74,.36)*max(0.,vK)*(smoothstep(1.,.0,d)*.55+smoothstep(.35,.1,d)),1.); }`}));return o.frustumCulled=!1,o.renderOrder=44,{mesh:o,u:a}}(90),this.dust.u.uAt.value=this.u.uAt.value,this.dust.u.uHeart.value=this.u.uHeart.value,this.scene.add(this.dust.mesh),this.glow=oS([[0,.13,1]],{r:.62,k:.32,order:37}),this.base.add(this.glow.mesh),this.spark=oS([[0,0,1,[1,.8,.44]]],{r:.17,k:.85,order:47}),this.spark.u.uLit.value=0,this.scene.add(this.spark.mesh),this.fire.u.uEmber.value=1,this.calm||(this.eye.zoom=.86),this.baked=this.rest(),this.baked.catch(e=>{console.error(e),this.skip()})}async rest(){let e=()=>new Promise(e=>setTimeout(e,20));await this.lay(`ganesh`,20,{parent:this.art,shadow:.62,sheen:1.1}),await e(),await this.lay(`halo`,10,{parent:this.art,shadow:.4,sheen:1.15}),await e(),await this.lay(`eyes`,22,{parent:this.art}),await this.lay(`row`,33,{parent:this.base,shadow:.35,fine:.8}),await e(),this.gone||(this.flames=_S.flatMap((e,t)=>[-1,1].map(n=>{let r=Tw(n*e,-.008,.46,t*2+(n+1)/2+3,35);return this.base.add(r.mesh),r})),this.small=oS(_S.flatMap(e=>[-1,1].map(t=>[t*e,.05,1])),{r:.2,k:.34,order:37}),this.base.add(this.small.mesh),this.title=aS(this.copy.shloka.replace(/ ॥$/,` ॥`).replace(/ /g,`\xA0`),`gold`,1.5,.32),this.title.sew(0),this.scene.add(this.title.group),this.needle=eS(48),this.needle.u.uAlpha.value=0,this.art.add(this.needle.group),this.pin=eS(48),this.pin.u.uAlpha.value=0,this.scene.add(this.pin.group),this.petals=pw(46,!1),this.scene.add(this.petals.mesh),this.ready=!0,this.resize(this.eye.w,this.eye.h),await this.renderer.compileAsync(this.scene,this.eye.cam))}resize(e,t){let n=this.eye;n.resize(e,t),n.update(),this.T=-1.36+n.H;let r=this.T+1.36-1.952-1.08,i=this.T-Math.max(.05,r*.42)-_w;this.y=i,this.art.position.y=i,this.u.uHeart.value.y=i+vw;let a=i+gw;this.words=(a+-.605)/2+.075,this.title&&(this.title.group.position.y=this.words,this.petals.u.uSpan.value=Math.max(1.2,n.W/2)),this.unit=t/n.H,this.place()}place(){let e=this.eye,t=(t,n)=>{xw(t).style.top=`0`,xw(t).style.transform=`translateY(${e.toScreen(0,n,0)[1].toFixed(1)}px)`};t(`light`,-.365),t(`bless`,this.words-.155)}light(){if(this.state!==`dark`)return;this.state=`lit`,clearTimeout(this.wait),document.getElementById(`ui`).dataset.lamp=`lit`;let{u:e,sound:t,S:n}=this,r=this.fire.u;t.strike(),navigator.vibrate?.(12),this.tl=s8.timeline().to(r.uLit,{value:1,duration:.9,ease:`back.out(1.8)`},0).to(e.uFire,{value:1,duration:1.4,ease:`power2.out`},0).to(e.uGrow,{value:1,duration:2.6,ease:`power2.out`},.05).to(this.glow.u.uLit,{value:1,duration:1},0).to(this.dust.u.uK,{value:1,duration:1.6},.2),this.baked.then(()=>{this.state===`lit`&&this.ready&&this.sew()})}sew(){let{u:e,S:t,eye:n,sound:r,calm:i}=this;if(i)return this.still();this.busy(!0);let a=hw-this.y,o=gS[0],s=[[0,a+.12],[.012,a+.2],[.1,a+.36],[-.05,eT(a+.36,o[1],.55)],...gS.filter((e,t)=>t%4==0||t===gS.length-1)],c=this.thread=E9(s,{order:46,width:.015,colors:yw});c.u.uHead.value=0,this.art.add(c.group);let l=9;for(let e=0;e<c.total*.4;e+=.01){let t=c.at(e),n=Math.hypot(t[0]-o[0],t[1]-o[1]);n<l&&(l=n,this.from=e)}let u=c.total,d=0,f=this.tl=s8.timeline({defaults:{overwrite:`auto`}});f.to(t,{needle:1,duration:.3},.1).to(n,{rise:0,zoom:1,duration:3.4,ease:`power2.inOut`},.15).to(t,{head:this.from,duration:1.15,ease:`power1.in`},.1).to(t,{head:u,duration:6.4,ease:`sine.inOut`,onUpdate:()=>{let e=Math.floor((t.head-this.from)/(u-this.from)*12);for(;d<e;)r.pluck(d++,.15)}},1.2).to(e.uDay,{value:.34,duration:5.4,ease:`sine.in`},2.2).to(t,{sew:1,duration:.8,ease:`power1.in`},7.3500000000000005).to(t,{needle:0,duration:.25},7.6000000000000005).to(t,{chase:1,duration:1,ease:`power2.in`},7.300000000000001).to(this.halo.u.uHead,{value:1.02,duration:2.8,ease:`sine.inOut`},5.4),f.add(()=>{r.ghanta(1),navigator.vibrate?.(20)},9).to(t,{look:1,duration:1.5,ease:`sine.inOut`},9).to(e.uDay,{value:1,duration:2.2,ease:`sine.out`},9.1).to(e.uRays,{value:1,duration:2.4},9.1).to(this.dust.u.uDay,{value:1,duration:2.5},9).to(e.uBreath,{value:.45,duration:.7,ease:`power2.out`},9.1).to(e.uBreath,{value:0,duration:2.2,ease:`sine.inOut`},9.9).to(this.row.u.uHead,{value:1.02,duration:.9,ease:`sine.inOut`},8.1).to(this.petals.u.uAmount,{value:.75,duration:1.4},9.3).add(()=>r.shimmer(),9.35).add(()=>{this.busy(!1)},10.5),this.flames.forEach((e,t)=>f.to(e.u.uLit,{value:1,duration:.7,ease:`back.out(1.8)`},9.15+Math.floor(t/2)*.16)),f.to(this.small.u.uLit,{value:1,duration:1.2},9.2),f.to(t,{words:1,duration:1.9,ease:`sine.inOut`},9.8).fromTo(`#bless`,{opacity:0},{opacity:1,duration:1},11.4).add(()=>this.day(),14)}still(){let{u:e}=this,t=[`ganesh`,`halo`,`eyes`,`row`].map(e=>this[e].u);for(let e of t)e.uHead.value=1.02,e.uGive.value=0;this.title.sew(1),this.title.group.visible=!1,this.tl=s8.timeline().to(t.map(e=>e.uGive),{value:1,duration:1.8,ease:`sine.inOut`},0).to(e.uDay,{value:1,duration:2.2,ease:`sine.inOut`},.3).to([this.small.u.uLit,...this.flames.map(e=>e.u.uLit)],{value:1,duration:1.2},1).set(this.title.group,{visible:!0},2).to(`#bless`,{opacity:1,duration:1},2).add(()=>this.day(),7)}day(){this.state!==`dawn`&&(this.state=`dawn`,this.busy(!1),xw(`ui`).dataset.lamp=`dawn`,this.calm?(document.body.classList.remove(`lit`),setTimeout(this.rise,1300)):(this.sound.dawn(),this.tl=s8.timeline().to(this.u.uRays,{value:2.4,duration:1.2,ease:`power2.in`},0).to(this.u.uBreath,{value:2.2,duration:1.2,ease:`power2.in`},0).to(`#bless`,{opacity:0,duration:.7},.1).to(this.dust.u.uUp,{value:`+=.5`,duration:1.5,ease:`power2.in`},0).to(c8.uFlood,{value:.42,duration:1.7,ease:`power2.in`},0).to(this.u.uOpen,{value:1,duration:1.75,ease:`power2.in`},.15).add(this.rise,1.92)))}skip(){this.state!==`dawn`&&(this.state===`dark`&&this.light(),this.gone=!this.ready,this.tl?.kill(),this.state=`lit`,this.day())}end(){this.gone=!0;for(let e of[`lamp`,`ganesh`,`halo`,`eyes`,`row`])this[e]?.drop();this.rts?.forEach(e=>e.dispose()),this.title?.drop(),this.thread?.drop(),this.glow.drop(),this.spark.drop(),this.small?.drop(),this.scene.traverse(e=>{e.geometry?.dispose(),e.material?.dispose?.()})}arm(){this.wait=setTimeout(()=>this.light(),7500),setTimeout(()=>{xw(`ui`).dataset.skip=`on`},2600)}tick(e,t){let{eye:n,S:r,u:i}=this,a=+!this.calm;n.px+=(t.x*.05+Math.sin(e*.31)*.012*a-n.px)*.05,n.py+=(-t.y*.025+Math.sin(e*.23)*.008*a-n.py)*.05,n.update(),lx.uSun.value.set(0,vw),lx.uTilt.value.set(t.x,-t.y),this.state===`dark`&&(this.fire.u.uEmber.value=.75+.35*Math.sin(e*2.4)),this.state!==`dawn`&&this.place(),c8.uTexel.value=(n.r-n.l)/this.renderer.domElement.width/5;let o=this.thread;if(o&&!this.gone){let e=o.total-this.from,t=Math.max(0,(r.head-this.from)/e),n=r.head>this.from?.02+.92*t-.012:0;this.ganesh.u.uHead.value=n+(1.02-n)*r.sew;let a=Math.max(0,r.head-1.25);if(o.u.uHead.value=r.head,o.u.uTail.value=a+(o.total-a)*r.chase,o.group.visible=r.head>.01&&r.chase<1,this.needle.group.visible=r.needle>.02,this.needle.group.visible){let e=o.at(r.head),t=o.at(Math.min(o.total,r.head+.02)),n=o.at(Math.max(0,r.head-.02));this.needle.aim(e[0],e[1],t[0]-n[0],t[1]-n[1],.15),this.needle.u.uAlpha.value=r.needle,i.uTip.value.set(e[0],e[1]+this.y),this.spark.mesh.position.set(e[0],e[1]+this.y,0)}i.uTipK.value=r.needle*(1-.35*i.uDay.value),this.spark.u.uLit.value=r.needle,this.eyes.u.uHead.value=r.look*1.02,this.title.sew(r.words);let s=r.words,c=s>.005&&s<.995;if(this.pin.group.visible=c,c){let[e,t]=this.title.edge(s),n=this.title.group.position;this.pin.aim(e+n.x,t+n.y,1,.35,.1),this.pin.u.uAlpha.value=1}}}render(){this.renderer.render(this.scene,this.eye.cam)}},eT=(e,t,n)=>e+(t-e)*n,tT=146.83,nT=[0,2,4,6,7,9,11],rT=e=>tT*2**((nT[(e%7+7)%7]+12*Math.floor(e/7))/12),iT=[-1,1,2,3,5,6,8,9,10,12,13,15],aT=class{constructor(){this.on=!0,this.built=!1,this.solo=!1}prepare(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=0;let n=t.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=3;let r=t.createGain();r.gain.value=2.3,this.master.connect(n).connect(r).connect(t.destination),this.wet=t.createConvolver(),this.wet.buffer=this.hall(2.8);let i=t.createGain();i.gain.value=.5,this.wet.connect(i).connect(this.master),this.bus=t.createGain(),this.bus.connect(this.master),this.bus.connect(this.wet),this.built=!0,this.tanpura(),this.evening(),this.setOn(this.on),document.addEventListener(`visibilitychange`,()=>{this.woken&&(document.hidden?(this.tape?.pause(),t.suspend()):(t.resume(),this.roll()))})}}unlock(){this.prepare(),this.ctx&&this.ctx.state!==`running`&&(this.woken=!0,this.ctx.resume()?.catch?.(()=>{})),this.bless(),this.solo&&this.tape?.paused&&this.roll()}load(e,{level:t=.6}={}){let n=this.tape=new Audio;n.preload=`auto`,n.loop=!0,n.src=e,this.level=t,n.addEventListener(`error`,()=>{this.tape=null,this.solo=!1,this.setOn(this.on)})}bless(){let e=this.tape;if(e&&!e.blessed&&this.ctx){if(e.blessed=!0,!this.reel)try{this.reel=this.ctx.createGain(),this.reel.gain.value=0,this.ctx.createMediaElementSource(e).connect(this.reel).connect(this.ctx.destination)}catch{this.reel=null}e.play()?.then?.(()=>{!this.solo||!this.on?(e.pause(),this.solo||(e.currentTime=0)):this.roll()}).catch(()=>{e.blessed=!1})}}start(){this.tape&&!this.solo&&(this.solo=!0,clearInterval(this.groove),this.setOn(this.on),this.roll())}roll(){let e=this.tape;e&&this.solo&&this.on&&!document.hidden&&e.blessed&&(clearTimeout(this.rest),e.play()?.then?.(()=>this.solo&&this.on&&this.reel?.gain.setTargetAtTime(this.level,this.ctx.currentTime,.45)).catch(()=>{e.blessed=!1}))}stop(){if(!this.solo)return;this.solo=!1;let e=this.tape;this.reel?.gain.setTargetAtTime(0,this.ctx.currentTime,.7),clearTimeout(this.rest),this.rest=setTimeout(()=>{!this.solo&&e&&(e.pause(),e.currentTime=0)},2600),setTimeout(()=>this.solo||this.setOn(this.on),1500)}setOn(e){if(this.on=e,!this.built)return;let t=this.ctx.currentTime,n=e&&!this.solo;this.master.gain.setTargetAtTime(n?.85:0,t,n?.5:.08),this.solo&&(e?this.roll():(this.reel?.gain.setTargetAtTime(0,t,.08),clearTimeout(this.rest),this.rest=setTimeout(()=>this.on||this.tape?.pause(),500)))}get ready(){return this.built&&!this.solo}noise(e){let t=this.ctx,n=t.createBuffer(1,e*t.sampleRate,t.sampleRate),r=n.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;return n}hall(e){let t=this.ctx,n=e*t.sampleRate,r=t.createBuffer(2,n,t.sampleRate);for(let e=0;e<2;e++){let t=r.getChannelData(e),i=0;for(let e=0;e<n;e++){let r=(1-e/n)**3.2;i+=(Math.random()*2-1-i)*(.55-.42*e/n),t[e]=i*r}}return r}string(e,t,n,r){let i=this.ctx,a=i.sampleRate,o=Math.floor(t*a),s=i.createBuffer(1,o,a),c=s.getChannelData(0),l=a/e-.5,u=Math.floor(l),d=l-u,f=new Float32Array(u+1),p=0;for(let e=0;e<=u;e++)p+=(Math.random()*2-1-p)*n,f[e]=p;let m=0,h=0,g=0;for(let e=0;e<o;e++){let t=f[m],n=(m+1)%(u+1),i=t*d+f[n]*(1-d);f[m]=r*(.5*i+.5*h),h=i,c[e]=i,g=Math.max(g,Math.abs(i)),m=n}let _=1/(g||1);for(let e=0;e<o;e++)c[e]*=_*Math.min(1,e/60)*Math.min(1,(o-e)/(a*.2));return s}play(e,t,n,r=0,i=this.bus){let a=this.ctx,o=a.createBufferSource(),s=a.createGain();if(o.buffer=e,s.gain.value=n,o.connect(s),a.createStereoPanner){let e=a.createStereoPanner();e.pan.value=r,s.connect(e).connect(i)}else s.connect(i);return o.start(t),o}tanpura(){let e=this.ctx,t=[[tT*.75,0],[tT,.2],[tT,-.2],[tT/2,0]].map(([e,t])=>[this.string(e,6,.42,.9992),t]),n=this.drone=e.createGain();n.gain.value=0;let r=e.createBiquadFilter();r.type=`peaking`,r.frequency.value=1500,r.Q.value=.7,r.gain.value=7,n.connect(r).connect(this.bus),n.gain.setTargetAtTime(.15,e.currentTime,1.6);let i=e.currentTime+.1,a=0,o=()=>{for(;i<e.currentTime+1.2;){let[e,r]=t[a%4];this.play(e,i,a%4==3?.95:.7,r,n),i+=a%4==3?1.55:1.05,a++}};o(),this.timer=setInterval(()=>{e.state===`running`&&!document.hidden&&!this.solo&&(i<e.currentTime&&(i=e.currentTime+.05),o())},400)}evening(){let e=this.ctx,t=e.createBufferSource();t.buffer=this.noise(4),t.loop=!0;let n=e.createBiquadFilter();n.type=`lowpass`,n.frequency.value=420;let r=this.water=e.createGain();r.gain.value=.012;let i=e.createOscillator(),a=e.createGain();i.frequency.value=.13,a.gain.value=.006,i.connect(a).connect(r.gain),i.start(),t.connect(n).connect(r).connect(this.master),t.start();let o=e.createOscillator();o.frequency.value=4350;let s=e.createGain();s.gain.value=0;let c=e.createOscillator();c.type=`square`,c.frequency.value=17;let l=e.createGain();l.gain.value=.0016;let u=e.createOscillator();u.frequency.value=.42;let d=e.createGain();d.gain.value=.0014,c.connect(l).connect(s.gain);let f=this.crickets=e.createGain();f.gain.value=.25,u.connect(d).connect(s.gain),o.connect(s).connect(f).connect(this.master),o.start(),c.start(),u.start()}pluck(e,t=.3,n=0){var r;if(!this.ready)return;let i=rT(iT[Math.min(e,iT.length-1)])*2;this.cache||(this.cache={});let a=(r=this.cache)[i]||(r[i]=this.string(i,2.6,.72,.9965)),o=this.ctx.currentTime+n;this.play(a,o,t,(e%2?1:-1)*.25),this.play(a,o+.012,t*.35,(e%2?-1:1)*.4)}cloth(e=1){if(!this.ready)return;let t=this.ctx,n=t.currentTime,r=t.createBufferSource();r.buffer=this.noise(3);let i=t.createBiquadFilter();i.type=`bandpass`,i.Q.value=.55,i.frequency.setValueAtTime(260,n),i.frequency.exponentialRampToValueAtTime(1500,n+.75),i.frequency.exponentialRampToValueAtTime(330,n+2.4);let a=t.createGain();a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(.26*e,n+.6),a.gain.exponentialRampToValueAtTime(1e-4,n+2.6),r.connect(i).connect(a).connect(this.bus),r.start(n),r.stop(n+2.8),e<1||(this.crickets?.gain.setTargetAtTime(1,n+.8,.6),this.water?.gain.setTargetAtTime(.034,n+.5,.8))}bansuri(e=0){if(!this.ready)return;let t=this.ctx,n=t.currentTime+e,r=t.createGain();r.gain.value=0;let i=t.createOscillator(),a=t.createOscillator(),o=t.createGain(),s=t.createBiquadFilter();i.type=`sine`,a.type=`triangle`,o.gain.value=.28,s.type=`lowpass`,s.frequency.value=2300;let c=t.createBufferSource();c.buffer=this.noise(3),c.loop=!0;let l=t.createBiquadFilter();l.type=`bandpass`,l.Q.value=1.6;let u=t.createGain();u.gain.value=.1,c.connect(l).connect(u).connect(r),i.connect(s),a.connect(o).connect(s),s.connect(r),r.connect(this.bus),r.connect(this.wet);let d=t.createOscillator(),f=t.createGain();d.frequency.value=4.9,f.gain.value=0,d.connect(f),f.connect(i.frequency),f.connect(a.frequency);let p=n;for(let[e,t,n]of[[6,.55,.6],[8,.55,.75],[9,1.5,1],[10,.7,.85],[11,1.5,1],[10,.4,.8],[9,.9,.9],[8,.7,.75],[7,2.8,.85]]){let o=rT(e)*2;for(let e of[i.frequency,a.frequency,l.frequency])e.setTargetAtTime(o,p,.045);r.gain.setTargetAtTime(.085*n,p,.09),f.gain.setTargetAtTime(t>.8?o*.0075:0,p+.35,.25),r.gain.setTargetAtTime(.06*n,p+t*.75,.12),p+=t}r.gain.setTargetAtTime(0,p-.6,.45);for(let e of[i,a,d,c])e.start(n),e.stop(p+2)}scene(e,t){if(!this.ready)return;let n=this.ctx.currentTime;if(this.crickets.gain.setTargetAtTime(t?.8:.1,n,.8),this.water.gain.setTargetAtTime(!e||e===`reception`?.03:.006,n,.8),clearInterval(this.groove),e!==`sangeet`)return;let r=[1,0,2,2,0,2,1,2],i=n+2.2,a=0;this.groove=setInterval(()=>{let e=this.ctx;if(!(e.state!==`running`||document.hidden))for(i<e.currentTime&&(i=e.currentTime+.1);i<e.currentTime+.6;){let t=r[a%8];t&&this.dhol(t===1,i-e.currentTime,a%8?.1:.15),i+=.29*(a%2?.92:1.08),a++}},200)}tone(e,t,n,r,i,a=this.bus){let o=this.ctx,s=o.createOscillator(),c=o.createGain();return s.type=e,i.forEach(([e,n],r)=>r?s.frequency.exponentialRampToValueAtTime(e,t+n):s.frequency.setValueAtTime(e,t)),c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(r,t+Math.min(.02,n*.2)),c.gain.exponentialRampToValueAtTime(1e-4,t+n),s.connect(c).connect(a),s.start(t),s.stop(t+n+.05),s}hiss(e,t,n,r,i,a,o=.8,s=.01){let c=this.ctx,l=c.createBufferSource(),u=c.createBiquadFilter(),d=c.createGain();l.buffer=this.grain||(this.grain=this.noise(2)),u.type=r,u.Q.value=o,u.frequency.setValueAtTime(i,e),u.frequency.exponentialRampToValueAtTime(a,e+t),d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(n,e+s),d.gain.exponentialRampToValueAtTime(1e-4,e+t),l.connect(u).connect(d).connect(this.bus),l.start(e,Math.random()),l.stop(e+t+.05)}mew(){if(!this.ready)return;let e=this.ctx,t=e.currentTime+.05,n=e.createBiquadFilter(),r=.92+Math.random()*.2;n.type=`bandpass`,n.Q.value=2.2,n.frequency.setValueAtTime(900,t),n.frequency.exponentialRampToValueAtTime(2300,t+.14),n.frequency.exponentialRampToValueAtTime(1e3,t+.5),n.connect(this.bus),this.tone(`sawtooth`,t,.52,.13,[[560*r,0],[880*r,.13],[800*r,.28],[520*r,.5]],n),this.tone(`triangle`,t,.48,.05,[[560*r,0],[880*r,.13],[800*r,.28],[520*r,.5]])}found(){[5,7,9,11].forEach((e,t)=>this.pluck(e,.24,t*.085))}toss(){if(!this.ready)return;let e=this.ctx.currentTime;this.hiss(e,.42,.16,`bandpass`,500,1900,.7,.09),this.tone(`sine`,e+.03,.16,.14,[[190,0],[85,.14]]),this.pluck(4+Math.floor(Math.random()*7),.1,.05)}bell(e,t,n=0,r=1){if(!this.ready)return;let i=this.ctx.currentTime+.03+n;for(let[n,a,o]of[[.5,.3,6.8],[1,.52,5.4],[1.19,.2,3.9],[1.5,.13,3],[2,.36,3.3],[2.67,.13,2],[3.01,.1,1.5],[4.17,.06,.8]])for(let s of[.9985,1.0015])this.tone(`sine`,i,o*r,t*a*.5,[[e*n*s,0]]);this.hiss(i,.05,t*.16,`bandpass`,3400,2200,1.4,.002)}ghanta(e=1){this.bell(tT*2,.34*e),this.bell(tT*3,.1*e,.02,.7)}strike(){if(!this.ready)return;let e=this.ctx.currentTime+.02;this.hiss(e,.55,.1,`bandpass`,700,2600,.8,.12),this.bell(tT*4,.13,.22,.6)}dawn(){this.ready&&(this.hiss(this.ctx.currentTime,2.4,.07,`lowpass`,300,1500,.4,1.3),this.bell(tT*4,.09,.5,.7))}shimmer(){if(!this.ready)return;let e=this.ctx.currentTime;[13,15,17,18,20].forEach((t,n)=>{let r=rT(t)*2;this.tone(`sine`,e+n*.06,1.7,.05,[[r,0]]),this.tone(`sine`,e+n*.06,.8,.018,[[r*2.76,0]])})}dhol(e,t=0,n=.42){if(!this.ready)return;let r=this.ctx.currentTime+t;e?(this.tone(`sine`,r,.46,n,[[128,0],[62,.12],[52,.42]]),this.tone(`triangle`,r,.1,n*.35,[[260,0],[120,.08]]),this.hiss(r,.05,n*.25,`lowpass`,900,300)):(this.tone(`triangle`,r,.13,n*.55,[[430,0],[330,.1]]),this.hiss(r,.08,n*.6,`bandpass`,2600,1500,1.4,.003))}boom(e=.5){if(!this.ready)return;let t=this.ctx.currentTime;this.tone(`sine`,t,.7,.24*e,[[95,0],[38,.5]]),this.hiss(t,.8,.16*e,`lowpass`,900,140,.5);for(let n=0;n<9;n++)this.hiss(t+.35+Math.random()*.9,.04,.05*e,`highpass`,3200,5200,.7,.002)}shehnai(){if(!this.ready)return;let e=this.ctx,t=e.currentTime+.12,n=e.createGain();n.gain.value=0,n.connect(this.bus),n.connect(this.wet);let r=e.createBiquadFilter(),i=e.createBiquadFilter(),a=e.createGain();r.type=i.type=`bandpass`,r.frequency.value=1150,i.frequency.value=2700,r.Q.value=1.1,i.Q.value=2.2,r.connect(a),i.connect(a),a.connect(n);let o=e.createOscillator(),s=e.createOscillator(),c=e.createGain();o.type=`sawtooth`,o.connect(r),o.connect(i),s.frequency.value=5.6,s.connect(c),c.gain.value=0,c.connect(o.frequency);let l=t;for(let[e,t]of[[7,.26],[8,.26],[9,.52],[11,.26],[12,.26],[14,1.15],[13,.22],[12,.22],[11,.44],[9,.3],[8,.3],[7,1.7]]){let r=rT(e)*2;o.frequency.setTargetAtTime(r,l,.028),n.gain.setTargetAtTime(.115,l,.05),n.gain.setTargetAtTime(.08,l+t*.7,.08),c.gain.setTargetAtTime(t>.5?r*.011:r*.003,l+.1,.12),l+=t}n.gain.setTargetAtTime(0,l-.5,.28);for(let e of[o,s])e.start(t),e.stop(l+1.5);this.dhol(!0,.1),this.dhol(!0,.64),this.dhol(!1,.9),this.dhol(!0,1.16)}},oT=e=>document.getElementById(e),sT=oT(`ui`),cT=i.copy,lT=new URLSearchParams(location.search),uT=matchMedia(`(prefers-reduced-motion: reduce)`).matches||lT.has(`calm`),dT=cT.stitched;oT(`for`).textContent=cT.for,oT(`guest`).textContent=`${cT.for} ${dT}`,oT(`p1`).textContent=cT.prompt,oT(`p2`).textContent=cT.action,oT(`above`).textContent=cT.above,oT(`names`).textContent=i.title,oT(`below`).textContent=cT.below;{let e=oT(`date`).firstElementChild;e.textContent=cT.date,e.dateTime=cT.dateISO}var fT=new Eg({canvas:oT(`world`),antialias:!0,powerPreference:`high-performance`,alpha:!1});fT.outputColorSpace=Ct,fT.setClearColor(0xf0c49c),fT.sortObjects=!0;var pT=new ta,mT=new ta,Q=new m8,hT=new aT,gT=Math.min(devicePixelRatio||1,2),$={state:`loading`,pull:0,head:0,tail:0,needle:0,needleLen:.15,tug:0,text:0},_T=null,vT,yT,bT,xT=!1,ST,CT,wT,TT,ET,eE,tE,nE,rE=null,iE=0,aE=!1,oE=195,sE=()=>Math.max(1.2,Q.W/2*1.02)+.09*Math.min(1,vT?.p||0);function cE(){let e=innerWidth,t=innerHeight;if(fT.setPixelRatio(gT),fT.setSize(e,t,!1),Q.resize(e,t),Q.update(),oE=t/Q.H,sT.style.setProperty(`--u`,oE.toFixed(1)+`px`),c8.uPx.value=gT,c8.uRes.value.set(e*gT,t*gT),_T?.resize(e,t),!ST)return;ST.u.uW.value=sE();let[,n]=function(){let e=Q.z,t=Q.zoom,n=Q.rise;Q.z=6.3,Q.zoom=1,Q.rise=.3,Q.update();let[,r]=Q.toWorld(0,innerHeight*.405,1.5);return Q.z=e,Q.zoom=t,Q.rise=n,Q.update(),[0,r]}();ST.u.uNameBox.value.set(0,n,CT.W,CT.H),$.state===`sewn`&&wT.reset(lE()),vT?.resize(e,t,oE,gT),uE()}function lE(){let[e,t]=CT.leave($.pull),n=ST.u.uNameBox.value;return[n.x+e,n.y+t,1.6]}function uE(){let e=Math.min(1.35,Math.max(.55,oE/195)),t=(e,t)=>{oT(e).style.top=`0`,oT(e).style.transform=`translateY(${t.toFixed(1)}px)`};if($.state===`sewn`||$.state===`loading`){let n=ST.u.uNameBox.value,r=Q.toScreen(0,n.y+CT.H/2,1.5),i=Q.toScreen(0,n.y-CT.H/2,1.5);t(`for`,r[1]-34*e);let a=Q.toScreen(0,n.y+CT.leave(0)[1]-.62,1.6)[1];t(`pull`,Math.max(i[1]+44*e,a+12,innerHeight*.575))}if(TT&&$.text>0){let n=Q.toScreen(0,TT.top*TT.k,TT.z),r=Q.toScreen(0,TT.bottom*TT.k,TT.z);t(`above`,n[1]-41*e),t(`below`,r[1]+14*e),t(`date`,r[1]+46*e)}}var dE=null,fE=null,pE=()=>ST.u.uCuts.value.set(...CT.cuts($.pull));function mE(e){$.pull=Math.min(1,e),pE(),wT.len=.62+$.pull*1.25;let t=Math.floor($.pull*11);for(;iE<t;)hT.pluck(iE++,.26),navigator.vibrate?.(5);$.pull>=1&&$.state===`sewn`&&aE&&EE()}var hE=e=>{if(hT.unlock(),$.state===`invoking`){e.target.closest?.(`button`)||_T?.light();return}if($.state===`written`&&e.isPrimary!==!1){let t=!!e.target.closest?.(`.knot`);(t||!e.target.closest?.(`button,a`))&&(fE=e.pointerId,vT.down(e.clientX,e.clientY,t));return}if(e.target.closest?.(`.sound`)||$.state!==`sewn`||$.resew)return;let[t,n]=Q.toScreen(...lE());dE={id:e.pointerId,x:e.clientX,y:e.clientY,far:Math.hypot(e.clientX-t,e.clientY-n),t:performance.now(),moved:0},wT.hand=Q.toWorld(e.clientX,e.clientY,1.6)},gE=e=>{if(function(e){(e.pointerType===`mouse`||$.state===`written`)&&(yE.x=e.clientX/innerWidth*2-1,yE.y=e.clientY/innerHeight*2-1)}(e),fE===e.pointerId)return vT.move(e.clientX,e.clientY);if(!dE||e.pointerId!==dE.id||$.state!==`sewn`)return;let[t,n]=Q.toScreen(...lE()),r=Math.hypot(e.clientX-t,e.clientY-n);if(dE.moved+=Math.hypot(e.clientX-dE.x,e.clientY-dE.y),dE.x=e.clientX,dE.y=e.clientY,wT.hand=Q.toWorld(e.clientX,e.clientY,1.6),r>dE.far){let e=(r-dE.far)/Math.min(innerHeight*.36,320);dE.far=r,mE($.pull+e)}},_E=e=>{if(hT.unlock(),fE===e.pointerId)return fE=null,vT.up();if(!dE||e.pointerId!==dE.id)return;let t=dE.moved<8&&performance.now()-dE.t<350;dE=null,wT&&(wT.hand=null),t&&$.state===`sewn`&&vE()};function vE(){if($.auto||$.resew)return;let e=lE(),t={k:0},n=$.pull;$.auto=!0,wT.hand=[e[0],e[1]-wT.len*.95],s8.to(t,{k:1,duration:1.7,ease:`power1.inOut`,onUpdate(){let e=lE();wT.hand&&(wT.hand=[e[0]+.12*t.k,e[1]-(.6+1.1*t.k)]),mE(n+(1-n)*t.k)},onComplete(){wT.hand=null,$.auto=!1}})}addEventListener(`pointerdown`,hE),addEventListener(`pointermove`,gE),addEventListener(`pointerup`,_E),addEventListener(`pointercancel`,_E),document.addEventListener(`touchmove`,e=>e.preventDefault(),{passive:!1}),addEventListener(`touchend`,()=>hT.unlock()),oT(`pull`).addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),hT.unlock(),$.state===`sewn`&&vE())}),oT(`sound`).addEventListener(`click`,()=>{hT.unlock(),hT.setOn(!hT.on),oT(`sound`).setAttribute(`aria-pressed`,hT.on)}),addEventListener(`wheel`,e=>{$.state===`written`&&!e.ctrlKey&&vT.wheel(e.deltaY*(e.deltaMode?30:1))},{passive:!0}),addEventListener(`contextmenu`,e=>{e.target.closest?.(`a`)||e.preventDefault()}),addEventListener(`keydown`,e=>{if($.state!==`written`||e.metaKey||e.ctrlKey||e.altKey)return;let t=e.target.closest?.(`button,a`),n={ArrowDown:1,ArrowRight:1,PageDown:1,ArrowUp:-1,ArrowLeft:-1,PageUp:-1}[e.key]||(e.key===` `&&!t?e.shiftKey?-1:1:0);n?(e.preventDefault(),e.repeat||vT.go(Math.round(vT.to)+n)):e.key===`Home`?vT.go(0):e.key===`End`&&vT.go(vT.n-1)});var yE={x:0,y:0},bE=null;addEventListener(`deviceorientation`,e=>{e.gamma==null||uT||(bE||(bE=[e.gamma,e.beta]),yE.x=Math.max(-1,Math.min(1,(e.gamma-bE[0])/22)),yE.y=Math.max(-1,Math.min(1,(e.beta-bE[1])/26)))});function xE(e){$.state=e,e===`sewn`&&(document.querySelector(`meta[name=theme-color]`).content=`#e9b48f`),sT.dataset.state=e,oT(`pull`).tabIndex=e===`sewn`?0:-1,e===`written`&&(oT(`pull`).blur(),SE(!0),vT.begin(),s8.fromTo(yT.u.uHead,{value:0},{value:yT.total,duration:uT?.01:1.5,ease:`sine.inOut`}))}function SE(e){xT=e,(e?mT:pT).add(ST.group),(e?mT:bT).add(tE.mesh)}function CE(e,t){let n=Q.rise,r=Q.y;Q.rise=e,Q.y=t,Q.update(),lx.uSun.value.set(gx[0],gx[1]),fT.render(pT,Q.cam),Q.rise=n,Q.y=r,Q.update()}var wE={sky:[.75,4.3],shore:[1.3,2.3],lake:[1.7,2.3],palms:[2.2,1.9],ledge:[2.5,1.2],couple:[2.4,3.2],floor:[2.7,1.9],arch:[2.6,3.9],vineL:[3.6,2.9],vineR:[3.8,2.9],toran:[4.4,2.6],lantern:[6.2,1]},TE=e=>{for(let t of Object.values(ET.heads))t.value=e;ET.U.uSunUp.value=ET.U.uLamp.value=e};function EE(){xE(`opening`),wT.hand=null,dE=null,hT.start();let e=lE();rE={x:e[0],y:e[1]};let t=[0,e[1]-.05,1.56];TT&&(pT.remove(TT.ribbon.group,TT.needle.group),TT.ribbon.geo.dispose()),TT=function(e,t){let n=e=>(e-712)*.0012100000000000001,r=e=>(1.74-e/1e3*1.1)*1.1,i=e.p.length/3,a=new Tc([t,[.06,-.02,1.15],[-.34,-.62,.9],[-.05,-.92,.75],[.52,-.55,.55],[.66,.02,.1],[.3,.42,-.9],[-.42,.4,-1.7],[-.92,.78,-1.5],[-.62,1.22,-.9],[-.5,1.44,-.55],[n(e.p[0]),r(e.p[1]),-.5],[n(e.p[9]),r(e.p[10]),-.5]].map(e=>new B(...e)).slice(0,-1),!1,`centripetal`),o=[],s=[],c=a.getSpacedPoints(420);for(let e=0;e<420;e++)o.push(c[e].x,c[e].y,c[e].z),s.push(.62);for(let t=0;t<i;t++){let i=Math.min(1,t/26);o.push(n(e.p[t*3]),r(e.p[t*3+1]),-.5+Math.sin(t*.008)*.012),s.push(.62+(e.p[t*3+2]-.62)*i)}for(let e=0;e<30;e++)for(let e=404;e<425;e++)for(let t=0;t<3;t++){let n=e*3+t;o[n]+=((o[n-3]+o[n+3])/2-o[n])*.5}let l=o.length/3,u=new x8(l,{width:.0178,order:33,twist:.021,breeze:1});u.set(o,s);let d=new Float32Array(l);for(let e=1;e<l;e++)d[e]=d[e-1]+Math.hypot(o[e*3]-o[e*3-3],o[e*3+1]-o[e*3-2],o[e*3+2]-o[e*3-1]);let f=e=>{let t=0,n=l-1;for(;n-t>1;){let r=t+n>>1;d[r]<=e?t=r:n=r}let r=Math.min(1,Math.max(0,(e-d[t])/(d[n]-d[t]||1)));return[0,1,2].map(e=>o[t*3+e]+(o[n*3+e]-o[t*3+e])*r)},p=new x8(14,{width:.017,order:34,twist:50,colors:{dark:new V(.42,.24,.08),mid:new V(.93,.7,.34),hi:new V(1,.98,.86)}}),m=Float32Array.from({length:14},(e,t)=>{let n=t/13;return n<.12?.55+n*4:Math.max(.05,1.05*(1-((n-.12)/.88)**1.7))}),h=new Float32Array(42),g=null;return{ribbon:u,needle:p,total:d[l-1],hookAt:d[420]+.004,top:1.76,bottom:1.74-.87*1.1,z:-.5,k:1.1,point(e,t=.15){let n=f(e),r=f(Math.max(0,e-.05)),i=new B(n[0]-r[0],n[1]-r[1],n[2]-r[2]).normalize();g=g?g.lerp(i,.35).normalize():i;for(let e=0;e<14;e++)for(let r=0;r<3;r++)h[e*3+r]=n[r]+g.getComponent(r)*t*e/13;return p.set(h,m),n}}}(i.lettering,t),pT.add(TT.ribbon.group,TT.needle.group);let n=ST.u,r=TT.hookAt,a=TT.total;hT.pluck(11,.34),hT.pluck(8,.18,.09),navigator.vibrate?.(18),nE=s8.timeline({defaults:{overwrite:`auto`}}),uT?(TE(1),n.uOpen.value=1,Q.z=5,Q.rise=0,$.head=a+.1,$.tail=r,eD(),xE(`written`),s8.fromTo(`.reveal > *`,{opacity:0},{opacity:1,duration:1}),$.text=1):(function(e){for(let[t,[n,r]]of Object.entries(wE))e.fromTo(ET.heads[t],{value:0},{value:1,duration:r,ease:`sine.inOut`},n);e.fromTo(ET.U.uSunUp,{value:0},{value:1,duration:2.4,ease:`sine.inOut`},1.1).fromTo(ET.U.uLamp,{value:0},{value:1,duration:1.3,ease:`power2.out`},5.9)}(nE),nE.to(rE,{x:t[0],y:t[1],duration:.34,ease:`back.out(2.2)`},0).add(()=>{hT.cloth(),eD()},.26).to(wT,{drain:1,duration:1.05,ease:`power2.in`},.28).to(n.uOpen,{value:1,duration:3.1,ease:`power2.out`},.3).to(n.uWind,{value:2.6,duration:.8,ease:`power2.out`},.3).to(n.uWind,{value:1.15,duration:3.4,ease:`sine.inOut`},1.2).to(c8.uFlood,{value:.8,duration:.75,ease:`power2.in`},.25).to(c8.uFlood,{value:0,duration:2.3,ease:`power2.out`},1).to(Q,{z:3.95,duration:3.1,ease:`power2.inOut`},.15).to(Q,{zoom:.82,rise:0,duration:2.8,ease:`sine.inOut`},.3).to(eE.u.uAmount,{value:.95,duration:1.2},.7).to(eE.u.uTravel,{value:`+=2.2`,duration:5,ease:`power3.out`},.5).to(tE.u.uAmount,{value:.9,duration:1},.6).to(tE.u.uTravel,{value:`+=2.6`,duration:4.6,ease:`power3.out`},.5).to($,{needle:1,duration:.2},.45).to($,{head:r,duration:4,ease:`sine.inOut`},.42).add(()=>hT.bansuri(),2.9).to(Q,{z:5,duration:4,ease:`sine.inOut`},3.5).to(Q,{zoom:1,duration:4,ease:`sine.inOut`},3.5).to($,{head:a,duration:6.6,ease:`sine.inOut`},4.3).to(eE.u.uAmount,{value:.42,duration:4},7).to(tE.u.uAmount,{value:.25,duration:4},6).to($,{needleLen:0,duration:.5,ease:`power2.in`},10.6).to($,{needle:0,duration:.3},10.8).set($,{text:1},8.6).fromTo(`#above`,{opacity:0},{opacity:1,duration:1.3,ease:`sine.out`},8.7).fromTo(`#below`,{opacity:0},{opacity:1,duration:1.3,ease:`sine.out`},10.7).fromTo(`#date`,{opacity:0},{opacity:1,duration:1.3,ease:`sine.out`},11.3).add(()=>xE(`written`),12))}var eD=()=>{ET.group.visible=!0,eE.mesh.visible=tE.mesh.visible=!0,uT&&(eE.u.uAmount.value=0)};function tD(){nE?.kill();let e=ST.u;s8.killTweensOf([Q,$,e.uOpen,e.uWind,tE.u.uAmount]),xE(`closing`),fE=null,hT.stop(),hT.cloth(.8),hT.scene(null,!1),s8.timeline().to(e.uOpen,{value:0,duration:2,ease:`power2.inOut`},.1).to(e.uShade.value,{x:1,y:1,z:1,duration:1.8},.1).to(Q,{z:6.3,zoom:1,rise:.3,duration:2.2,ease:`power2.inOut`},0).to([eE.u.uAmount,tE.u.uAmount],{value:0,duration:1},0).to(e.uWind,{value:1,duration:1},1).add(()=>{vT.reset(),SE(!1),yT.u.uHead.value=0,s8.set(`.reveal > *`,{opacity:0}),sT.style.setProperty(`--lift`,`0px`),$.text=0,$.head=$.tail=0,$.needle=0,$.needleLen=.15,rE=null,oT(`for`).style.opacity=``,ET.group.visible=eE.mesh.visible=tE.mesh.visible=!1,TE(0),nD()})}function nD(e=0){$.resew=!0,iE=0,$.pull=1,pE(),xE(`sewn`),wT.drain=0,wT.len=.62,wT.reset(lE()),uE(),s8.to($,{pull:0,duration:uT?.01:e?2:1.5,delay:e,ease:`power1.inOut`,onUpdate(){pE(),wT.len=.62},onComplete(){$.resew=!1}})}async function rD(){await uD;let e=_T;_T=null,nD(uT?0:.9),e.end(),document.body.classList.add(`lit`),uT?c8.uFlood.value=0:s8.fromTo(c8.uFlood,{value:1.15},{value:0,duration:2.6,ease:`power1.out`})}var iD=0,aD=0,oD=null,sD=!1;function cD(e){let t=e/1e3,n=Math.min(.05,Math.max(.001,t-iD));if(iD=t,function(e,t){if(c8.uTime.value=e,_T)return _T.tick(e,yE),_T.render();let n=1-Math.exp(-t*3.2),r=$.state===`sewn`?.035:.1,i=+!uT;if(Q.px+=(yE.x*r+Math.sin(e*.31)*.012*i-Q.px)*n,Q.py+=(-yE.y*r*.45+Math.sin(e*.23)*.008*i-Q.py)*n,Q.update(),ST){let n=rE?[rE.x,rE.y,1.6]:lE();wT.anchor[0]=n[0],wT.anchor[1]=n[1],wT.step(t,e),wT.ribbon.group.visible=wT.drain<.985&&$.state!==`written`&&$.state!==`closing`;let r=wT.p,i=r[6]-r[0],a=r[7]-r[1],o=Math.hypot(i,a)||1,s=$.state===`sewn`?wT.tension():0;$.tug+=((dE||$.auto?s**4:.05)-$.tug)*Math.min(1,t*9),ST.u.uTug.value.set(n[0],n[1],$.tug),ST.u.uTugDir.value.set(i/o,a/o)}if(TT){let e=TT.ribbon.u;e.uHead.value=$.head,e.uTail.value=$.state===`closing`?Math.max($.tail,TT.hookAt):Math.min(TT.hookAt,Math.max(0,$.head-(.9+1.7*Math.min(1,$.head/TT.hookAt)))),TT.ribbon.group.visible=$.head>.01,TT.needle.group.visible=$.needle>.02&&$.needleLen>.004,TT.needle.group.visible&&(TT.point($.head,$.needleLen),TT.needle.u.uAlpha.value=$.needle),$.text>0&&!(vT?.p>=1)&&uE()}if(c8.uTexel.value=(Q.r-Q.l)/(innerWidth*gT)/5,ET?.update(e,[yE.x,-yE.y]),!xT)return fT.render(pT,Q.cam);$.state===`written`&&(vT.shade(ST.u.uShade.value),ST.u.uW.value=sE()),vT.tick(e,t,Q),vT.render(),fT.autoClear=!1,fT.clearDepth(),fT.render(mT,Q.cam),fT.autoClear=!0}(t,n),!($.state===`loading`||t<4||sD)){if(n>.024&&n<.049?aD++:aD=Math.max(0,aD-.5),oD){if(--oD.left)return;aD>30&&(gT=oD.from,sD=!0,cE()),oD=null,aD=0}else aD>45&&gT>1.05&&(oD={from:gT,left:60},gT=Math.max(1,gT-.35),aD=0,cE())}}var lD,uD=new Promise(e=>{lD=e});addEventListener(`resize`,cE),oT(`world`).addEventListener(`webglcontextrestored`,()=>location.reload());var dD=async function(){let e=function(e){let t={},n={};for(let r of e)t[r]=new Promise(e=>{n[r]=e});let r=async()=>{let{sewOne:e,PAGES:t}=await a(async()=>{let{sewOne:e,PAGES:t}=await import(`./sew.worker-CjxFY6x7.js`);return{sewOne:e,PAGES:t}},[]);for(let[r,i]of t)n[r+`/`+i]&&(n[r+`/`+i](e(r,i)),await new Promise(e=>setTimeout(e,30)))};try{let t=new Worker(new URL(`/avani-weds-ashutosh/assets/sew.worker-Bh7O0AQk.js`,``+import.meta.url),{type:`module`}),i=e.length;t.onmessage=e=>{n[e.data.id]?.(e.data),--i||t.terminate()},t.onerror=()=>{t.terminate(),r()},t.postMessage(e)}catch{r()}return t}([...mw,...sw(i.scenes)]);await Promise.all([document.fonts.load(`200px "Ms Madi"`,dT),document.fonts.load(`20px "Tiro Devanagari Marathi"`),document.fonts.load(`italic 20px "Tiro Devanagari Marathi"`),document.fonts.load(`200px "Tiro Devanagari Marathi"`,cT.shloka)]);let t=e=>new Promise(t=>setTimeout(t,e)),n=()=>_T?.idle;cE(),_T=new Ew({renderer:fT,sewn:e,copy:cT,sound:hT,calm:uT,density:Math.min(700,Math.max(380,oE*gT*1.3))}),cE(),await _T.prepare(),_T.dawn.then(rD),xE(`invoking`),document.body.classList.add(`lit`),fT.setAnimationLoop(cD),_T.arm(),await t(60),CT=_8(dT,1.28),ST=function(e){let t=function(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`);t.fillStyle=`#000`,t.fillRect(0,0,512,512);let n=(e,n,r)=>{t.save(),t.translate(e,n),t.scale(r*.92,.92),t.strokeStyle=t.fillStyle=`#fff`,t.lineCap=`round`,t.lineWidth=3.4,t.beginPath(),t.moveTo(0,62),t.bezierCurveTo(-6,34,10,18,2,-8),t.stroke();for(let[e,n,r,i]of[[-1.05,32,-1,34],[.95,32,1,20],[-.9,25,2,6]])t.save(),t.translate(r,i),t.rotate(e),t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(-11,-n*.55,0,-n),t.quadraticCurveTo(11,-n*.55,0,0),t.fill(),t.restore();t.translate(2,-30);for(let e=0;e<3;e++)t.save(),t.rotate(e*2.094),t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-21,-10,-15,-31,0,-36),t.bezierCurveTo(15,-31,21,-10,0,0),t.fill(),t.globalCompositeOperation=`destination-out`,t.lineWidth=2.6,t.beginPath(),t.moveTo(0,-6),t.lineTo(0,-26),t.stroke(),t.restore();t.restore()},r=(e,n,r,i)=>{t.save(),t.strokeStyle=t.fillStyle=`#fff`,t.lineCap=`round`,t.translate(e,n),t.scale(r*i,i),t.rotate(-.12);let a=()=>{t.beginPath(),t.moveTo(6,-66),t.bezierCurveTo(36,-62,44,-32,32,-14),t.bezierCurveTo(56,10,46,60,4,62),t.bezierCurveTo(-40,62,-50,14,-26,-12),t.bezierCurveTo(-12,-28,8,-32,5,-48),t.bezierCurveTo(4,-57,-4,-60,6,-66),t.closePath()};t.lineWidth=7,a(),t.stroke(),t.save(),t.translate(3,20),t.scale(.52,.52),t.lineWidth=9,a(),t.stroke(),t.restore();for(let e=0;e<5;e++){let n=e*1.257;t.beginPath(),t.arc(3+Math.cos(n)*8,32+Math.sin(n)*8,4.6,0,7),t.fill()}for(let e=0;e<9;e++){let n=.15+e*.34;t.beginPath(),t.arc(4+Math.cos(n)*58,14+Math.sin(n)*60,4.2,0,7),t.fill()}t.restore()};return r(128,134,1,.98),r(384,390,-1,.98),t.save(),t.translate(384,128),t.scale(.5,.5),t.translate(-384,-128),n(384,128,1),t.restore(),t.save(),t.translate(128,384),t.scale(.5,.5),t.translate(-128,-384),n(128,384,-1),t.restore(),h8(e)}(),n=function(){let e=document.createElement(`canvas`);e.width=512,e.height=512;let t=e.getContext(`2d`);t.fillStyle=`#000`,t.fillRect(0,0,512,512),t.fillStyle=t.strokeStyle=`#fff`;let n=e=>{for(let[n,r]of[[4,10],[22,4],[196,4],[210,8],[226,3]])t.fillRect(e+n,0,r,512)};n(0),n(256);for(let e=0;e<4;e++){let n=e*128+64;t.save(),t.translate(110,n),t.beginPath(),t.moveTo(-64,44),t.quadraticCurveTo(-58,-30,0,-54),t.quadraticCurveTo(58,-30,64,44),t.closePath(),t.fill(),t.globalCompositeOperation=`destination-out`,t.lineWidth=5,t.beginPath(),t.moveTo(-46,40),t.quadraticCurveTo(-42,-18,0,-38),t.quadraticCurveTo(42,-18,46,40),t.stroke(),t.globalCompositeOperation=`source-over`,t.beginPath(),t.arc(0,-52,7,0,7),t.fill(),t.fillRect(-66,50,132,5),t.restore()}for(let e=0;e<4;e++){let t=e*128+64;for(let e=0;e<12;e++){let n=e*.5236,i=46+e%3;r(366+Math.cos(n)*i,t+Math.sin(n)*i,7.5)}for(let e=0;e<6;e++)r(366+Math.cos(e*1.047)*22,t+Math.sin(e*1.047)*22,6.5);r(366,t,6),r(302,t+64,6),r(430,t+64,6)}function r(e,n,r){t.lineWidth=6,t.beginPath(),t.arc(e,n%512,r,0,7),t.stroke()}return h8(e)}(),r=new bi,i={uOpen:{value:0},uWind:{value:1},uW:{value:1.2},uTop:{value:3.2},uBot:{value:-2.1},uTieY:{value:-.15},uPull:{value:0},uEdge:{value:new B(.4,.7,.62)},uTug:{value:new B(0,9,0)},uTugDir:{value:new bn},uShadow:{value:e},uButi:{value:t},uBorder:{value:n},uName:{value:null},uNameBox:{value:new fr(0,.5,1,.4)},uCuts:{value:new bn(1,1)},uDawn:{value:0},uShade:{value:new B(1,1,1)}},a=[-1,1].map(e=>{let t=new nc(new Ec(1,1,150,56),d8({uniforms:{...i,uSide:{value:e}},vertexShader:`
uniform float uOpen,uSide,uW,uWind,uTop,uBot,uTieY,uPull; uniform vec3 uEdge; uniform vec3 uTug; uniform vec2 uTugDir;
varying vec2 vC; varying vec3 vN,vP; varying float vComp,vU;
vec3 cloth(vec2 q,out float comp){
  float y=mix(uBot,uTop,q.y);
  float lag=.55*(1.-q.y)+.12*sin(q.y*5.+uSide); float o=clamp(uOpen*(1.+.67)-lag,0.,1.); o=o*o*(3.-2.*o);
  float up=smoothstep(uTieY,uTop,y), dn=smoothstep(uTieY,uBot,y);
  float e=mix(uEdge.y,uEdge.x,pow(up,1.5)); e=mix(e,uEdge.z,dn);
  e*=o; float w1=uW-e; comp=w1/uW;
  float n=q.x*uW;
  float x=e+q.x*w1;
  float sq=sqrt(max(0.,1.-comp*comp));
  float amp=.012+.085*sq;
  float ph=n*15.+sin(y*1.1+uSide*2.)*.7+uSide;
  float z=amp*(sin(ph)+.38*sin(ph*2.17+1.3+y*.5)+.18*sin(ph*3.9-y));
  float free=1.15-q.y;
  z+=uWind*free*(.035*sin(n*2.2+uTime*.85+y*1.3)+.016*sin(n*5.1-uTime*1.3+y*2.1));
  z+=.30*sin(3.1416*o)*free*(1.-q.x*.6);                                    // cloth billows as it is let go
  x+=.02*uWind*sin(uTime*.7+y*2.3)*(1.-q.x)*o;
  vec3 p=vec3(uSide*x,y,z);
  float g=exp(-dot(p.xy-uTug.xy,p.xy-uTug.xy)*26.)*uTug.z;                  // where the thread tugs the weave
  p.xy+=uTugDir*g*.055; p.z+=g*.06;
  return p;
}
void main(){
  float comp,c2; vec2 q=uv; vec3 p=cloth(q,comp),a=cloth(q+vec2(.004,0.),c2),b=cloth(q+vec2(0.,.006),c2);
  vec3 n=normalize(cross(a-p,b-p)); if(n.z<0.) n=-n;
  vN=n; vComp=comp; vU=uv.x; vC=vec2(uSide*uv.x*uW,mix(uBot,uTop,uv.y));
  vec4 w=modelMatrix*vec4(p,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w;
}`,fragmentShader:`
uniform sampler2D uShadow,uButi,uBorder,uName; uniform vec4 uNameBox; uniform vec2 uCuts; uniform float uSide,uOpen,uW,uDawn; uniform vec3 uShade;
varying vec2 vC; varying vec3 vN,vP; varying float vComp,vU;
void main(){
  // --- light coming through from the terrace
  vec2 w=vP.xy; float gust=sin(uTime*.6)*.012;
  vec2 suv=vec2((w.x*.94+1.17+gust*(w.y+1.))/2.4,((w.y+.10)*.94+1.5)/4.4); vec4 S=texture2D(uShadow,suv);
  float shade=mix(S.g,S.r,.85);
  float sun=exp(-dot((w-vec2(-.12,.02))*vec2(1.,.8),(w-vec2(-.12,.02))*vec2(1.,.8))*1.15);
  vec3 glow=mix(vec3(.93,.60,.47),vec3(.99,.83,.64),smoothstep(-.5,1.7,w.y)); glow=mix(glow,vec3(1.,.86,.58),sun*.85);
  float face=abs(vN.z); float thin=mix(.52,1.,smoothstep(.25,1.,face));
  float layers=mix(1.,.62,smoothstep(.95,.35,vComp));                        // gathered cloth is thicker
  float key=.5+.5*dot(vN,normalize(vec3(-.45,.35,.82)));
  float side=.5+.5*dot(vN,normalize(vec3(-uSide,.05,.35)));                   // sunset spilling round the opened edge
  float l=(1.-.62*shade*(1.-.55*uOpen))*thin*layers; l=clamp(l*mix(1.,.74+.62*side,.35+.65*uOpen)+.05*key,0.,1.15);
  vec3 lit=vec3(1.,.955,.885)*glow*1.05, deep=mix(vec3(.47,.235,.235),vec3(.60,.315,.255),smoothstep(-1.2,1.4,w.y));
  vec3 col=mix(deep,lit,smoothstep(.02,1.02,l)); col+=vec3(.10,.035,.02)*smoothstep(.25,.55,l)*smoothstep(.95,.55,l);   // warm bleed where cloth doubles
  // --- weave
  vec2 th=vC*vec2(430.,430.); vec2 fw=fwidth(th); float wv=(sin(th.x)*(1.-smoothstep(.45,1.3,fw.x))+sin(th.y)*(1.-smoothstep(.45,1.3,fw.y)))*.5;
  col*=1.+.04*wv; col*=.98+.04*noise(vC*vec2(9.,160.));
  // --- woven buti, denser cloth so they read as soft silhouettes with a sheen
  vec2 bt=vC/.52+vec2(.25,.12); float b=texture2D(uButi,bt).r*smoothstep(.10,.13,abs(vC.x));
  col*=1.-.15*b*vec3(.8,1.05,1.1); col+=vec3(1.,.93,.8)*b*.05*key;
  // --- borders along the seam
  float bx=abs(vC.x)/.098; if(bx<1.){ float u=(uSide<0.?0.:.5)+bx*.5; float g=texture2D(uBorder,vec2(u,vC.y/.196)).r;
    float sheen=.55+.45*sin(vC.y*420.); vec3 gold=mix(vec3(.74,.40,.18),vec3(1.,.80,.44),key*.55+.35*(1.-shade))*(.86+.14*sheen);
    col=mix(col,gold*thin*(1.-.3*shade),g*.72); }
  float edge=vU*uW; col*=mix(.80,1.,smoothstep(0.,.006,edge));
  // --- the guest's name
  vec2 nq=(vC-uNameBox.xy)/uNameBox.zw+.5;
  if(nq.x>0.&&nq.x<1.&&nq.y>0.&&nq.y<1.){
    vec4 N=texture2D(uName,nq); float cut=mix(uCuts.x,uCuts.y,step(.5,N.a)); float on=1.-smoothstep(cut-.004,cut+.001,nq.x);
    float st=(vC.x*.80+vC.y*.60)*560.; float fs=fwidth(st); float ply=.5+.5*sin(st);
    float sd=texture2D(uName,nq+vec2(-.006,.012*uNameBox.z/uNameBox.w)).b*(1.-smoothstep(cut-.02,cut+.01,nq.x));
    col*=1.-.42*sd*(1.-N.r*on);
    float dn=texture2D(uName,nq+vec2(-.0022,.0022*uNameBox.z/uNameBox.w)).g; float lit=clamp(.5+(N.g-dn)*2.6,0.,1.);
    vec3 silk=mix(vec3(.42,.02,.13),vec3(.84,.08,.28),clamp(lit*.8+N.g*.25,0.,1.)); silk*=.72+.42*mix(ply,.6,smoothstep(1.2,3.,fs));
    silk+=vec3(1.,.62,.62)*pow(lit,6.)*ply*.35;
    float a=smoothstep(.35,.65,N.r)*on; col=mix(col,silk,a);
    float hole=smoothstep(.93,1.,ply)*smoothstep(.75,.35,N.g)*step(.4,N.r)*(1.-on); col*=1.-.40*hole; col*=1.-.05*N.r*(1.-on);
  }
  gl_FragColor=vec4(finish(col*uShade),1.);
}`,side:2,depthTest:!0,depthWrite:!0}));return t.frustumCulled=!1,t.renderOrder=40,r.add(t),t});return r.position.z=1.5,{group:r,u:i,panels:a}}(function(){let e=document.createElement(`canvas`);e.width=240,e.height=440;let t=e.getContext(`2d`,{willReadFrequently:!0}),n=e=>{t.beginPath(),e.forEach((e,n)=>t[n?`lineTo`:`moveTo`]((e[0]+1.2)*100,(2.9-e[1])*100)),t.closePath()};t.fillStyle=`#ddd`,t.fillRect(0,0,240,440),t.fillStyle=`#000`,n(wx(.84,1,-1.5)),t.fill(),t.fillStyle=`#fff`;for(let e of Object.keys(l5))n(J(l5[e],8,!0)),t.fill();t.fillRect(0,390,240,440);for(let e of[-.9,.9])t.fillRect((e+1.19)*100,336,3,80),t.fillRect((e+1.11)*100,336,18,4);for(let[e,n]of[[-.66,.21],[.69,.2]])t.beginPath(),t.ellipse((e+1.2)*100,382,n*100,12,0,0,7),t.fill();let r=t.getImageData(0,0,240,440).data,i=new Float32Array(105600);for(let e=0;e<i.length;e++)i[e]=r[e*4]/255;let a=(e,t)=>{let n=e;for(let e=0;e<3;e++){let e=new Float32Array(105600),r=new Float32Array(105600);for(let r=0;r<440;r++)for(let i=0;i<240;i++){let a=0;for(let e=-t;e<=t;e++)a+=n[r*240+Math.min(239,Math.max(0,i+e))];e[r*240+i]=a/(2*t+1)}for(let n=0;n<440;n++)for(let i=0;i<240;i++){let a=0;for(let r=-t;r<=t;r++)a+=e[Math.min(439,Math.max(0,n+r))*240+i];r[n*240+i]=a/(2*t+1)}n=r}return n},o=a(i,1),s=a(i,5),c=new Uint8Array(422400);for(let e=0;e<440;e++)for(let t=0;t<240;t++){let n=((439-e)*240+t)*4,r=e*240+t;c[n]=o[r]*255,c[n+1]=s[r]*255,c[n+3]=255}let l=new ic(c,240,440);return l.magFilter=l.minFilter=_,l.needsUpdate=!0,l}()),ST.u.uName.value=CT.tex,pE(),pT.add(ST.group),wT=new T9,pT.add(wT.ribbon.group),cE(),wT.reset(lE()),_T||(xE(`sewn`),cE(),document.body.classList.add(`lit`),fT.setAnimationLoop(cD)),lD(),setTimeout(()=>hT.prepare(),700),i.music&&hT.load(`/avani-weds-ashutosh/`+i.music.src,i.music),ET=await d5(fT,Math.max(300,oE*gT*1.1),e,n),eE=pw(70,!1),tE=pw(16,!0),eE.u.uSpan.value=Math.max(1.3,Q.W/2),bT=new bi,yT=E9([[.018,-.985],[.05,-1.08],[0,-1.2],[.05,-1.3],[.06,-1.42]],{order:45}),yT.u.uHead.value=0,ET.group.add(yT.group),bT.add(ET.group,eE.mesh,tE.mesh),await fT.compileAsync(bT,Q.cam,pT),ET.group.visible=eE.mesh.visible=tE.mesh.visible=!1,pT.add(bT),vT=new cw({renderer:fT,sewn:e,couple:i,ui:oT(`scenes`),sound:hT,calm:uT,home:CE,petals:tE}),vT.onAgain=tD,vT.resize(innerWidth,innerHeight,oE,gT),aE=!0,$.pull>=1&&!$.resew&&$.state===`sewn`?EE():(await t(400),await n(),vT.prepare(1))}();export{nw as n,rw as r,dD as started,tw as t};