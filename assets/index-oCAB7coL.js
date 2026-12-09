(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(r){if(r.ep)return;r.ep=!0;const i=n(r);fetch(r.href,i)}})();/**
* @vue/shared v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Tc(t){const e=Object.create(null);for(const n of t.split(","))e[n]=1;return n=>n in e}const de={},Mn=[],Rt=()=>{},tf=()=>!1,ho=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&(t.charCodeAt(2)>122||t.charCodeAt(2)<97),fo=t=>t.startsWith("onUpdate:"),Oe=Object.assign,Sc=(t,e)=>{const n=t.indexOf(e);n>-1&&t.splice(n,1)},Sm=Object.prototype.hasOwnProperty,re=(t,e)=>Sm.call(t,e),U=Array.isArray,pn=t=>Cs(t)==="[object Map]",Oi=t=>Cs(t)==="[object Set]",Zl=t=>Cs(t)==="[object Date]",j=t=>typeof t=="function",be=t=>typeof t=="string",ot=t=>typeof t=="symbol",he=t=>t!==null&&typeof t=="object",nf=t=>(he(t)||j(t))&&j(t.then)&&j(t.catch),sf=Object.prototype.toString,Cs=t=>sf.call(t),Cm=t=>Cs(t).slice(8,-1),rf=t=>Cs(t)==="[object Object]",po=t=>be(t)&&t!=="NaN"&&t[0]!=="-"&&""+parseInt(t,10)===t,Xs=Tc(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Am=1e4,go=t=>{let e=Object.create(null),n=0;return(s=>{const r=e[s];return r!==void 0?r:(++n>Am&&(e=Object.create(null),n=1),e[s]=t(s))})},km=/-\w/g,mt=go(t=>t.replace(km,e=>e.slice(1).toUpperCase())),Dm=/\B([A-Z])/g,Xn=go(t=>t.replace(Dm,"-$1").toLowerCase()),of=go(t=>t.charAt(0).toUpperCase()+t.slice(1)),ia=go(t=>t?`on${of(t)}`:""),kt=(t,e)=>!Object.is(t,e),wi=(t,...e)=>{for(let n=0;n<t.length;n++)t[n](...e)},af=(t,e,n,s=!1)=>{Object.defineProperty(t,e,{configurable:!0,enumerable:!1,writable:s,value:n})},Cc=t=>{const e=parseFloat(t);return isNaN(e)?t:e};let eu;const mo=()=>eu||(eu=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function As(t){if(U(t)){const e={};for(let n=0;n<t.length;n++){const s=t[n],r=be(s)?xm(s):As(s);if(r)for(const i in r)e[i]=r[i]}return e}else if(be(t)||he(t))return t}const Rm=/;(?![^(]*\))/g,Nm=/:([^]+)/,Om=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function xm(t){const e={};return t.replace(Om,n=>n.startsWith("/*")?"":n).split(Rm).forEach(n=>{if(n){const s=n.split(Nm);s.length>1&&(e[s[0].trim()]=s[1].trim())}}),e}function Ac(t){let e="";if(be(t))e=t;else if(U(t))for(let n=0;n<t.length;n++){const s=Ac(t[n]);s&&(e+=s+" ")}else if(he(t))for(const n in t)t[n]&&(e+=n+" ");return e.trim()}const Pm="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",Mm=Tc(Pm);function cf(t){return!!t||t===""}function Lm(t,e,n){if(t.length!==e.length)return!1;let s=!0;for(let r=0;s&&r<t.length;r++)s=ps(t[r],e[r],n);return s}function tu(t,e,n){if(t.size!==e.size)return!1;const s=Array.from(e),r=new Uint8Array(s.length);for(const i of t){let o=-1;for(let a=0;a<s.length;a++)if(!r[a]&&ps(i,s[a],n)){o=a;break}if(o<0)return!1;r[o]=1}return!0}function Um(t,e,n){let s=pn(t),r=pn(e);if(s||r||(s=Oi(t),r=Oi(e),s||r))return s&&r?tu(t,e,n):!1;const i=Object.keys(t).length,o=Object.keys(e).length;if(i!==o)return!1;for(const a in t){const c=re(t,a),l=re(e,a);if(c&&!l||!c&&l||!ps(t[a],e[a],n))return!1}return su(t)===su(e)}function nu(t,e,n,s){n||(n=[new Map,new Map]);const[r,i]=n;if(r.has(t)||i.has(e))return r.get(t)===e&&i.get(e)===t;r.set(t,e),i.set(e,t);const o=s(t,e,n);return r.delete(t),i.delete(e),o}function ps(t,e,n){if(t===e)return!0;let s=Zl(t),r=Zl(e);return s||r?s&&r?t.getTime()===e.getTime():!1:(s=ot(t),r=ot(e),s||r?t===e:(s=U(t),r=U(e),s||r?s&&r?nu(t,e,n,Lm):!1:(s=he(t),r=he(e),s||r?!s||!r?!1:nu(t,e,n,Um):String(t)===String(e))))}function su(t){return Object.getPrototypeOf(t)===null&&t[Symbol.toPrimitive]==null&&typeof t.toString!="function"&&typeof t.valueOf!="function"?Cs(t):String(t)}const lf=t=>!!(t&&t.__v_isRef===!0),Nn=t=>be(t)?t:t==null?"":U(t)||he(t)&&(t.toString===sf||!j(t.toString))?lf(t)?Nn(t.value):JSON.stringify(t,uf,2):String(t),uf=(t,e)=>lf(e)?uf(t,e.value):pn(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((n,[s,r],i)=>(n[oa(s,i)+" =>"]=r,n),{})}:Oi(e)?{[`Set(${e.size})`]:[...e.values()].map(n=>oa(n))}:ot(e)?oa(e):he(e)&&!U(e)&&!rf(e)?String(e):e,oa=(t,e="")=>{var n;return ot(t)?`Symbol(${(n=t.description)!=null?n:e})`:t};/**
* @vue/reactivity v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let ke;class kc{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&ke&&(ke.active?(this.parent=ke,this.index=(ke.scopes||(ke.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,n;if(this.scopes){const s=this.scopes.slice();for(e=0,n=s.length;e<n;e++)s[e].pause()}for(e=0,n=this.effects.length;e<n;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,n;if(this.scopes){const r=this.scopes.slice();for(e=0,n=r.length;e<n;e++)r[e].resume()}const s=this.effects.slice();for(e=0,n=s.length;e<n;e++)s[e].resume()}}run(e){if(this._active){const n=ke;try{return ke=this,e()}finally{ke=n}}}on(){++this._on===1&&(this.prevScope=ke,ke=this)}off(){if(this._on>0&&--this._on===0){if(ke===this)ke=this.prevScope;else{let e=ke;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let n,s;for(n=0,s=this.effects.length;n<s;n++)this.effects[n].stop();for(this.effects.length=0,n=0,s=this.cleanups.length;n<s;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const r=this.scopes.slice();for(n=0,s=r.length;n<s;n++)r[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0}}}function hf(t){return new kc(t)}function Dc(){return ke}function ff(t,e=!1){ke&&(ke.active?ke.cleanups.push(t):t())}let ge;const aa=new WeakSet;class df{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,ke&&(ke.active?ke.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,aa.has(this)&&(aa.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||gf(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,ru(this),mf(this);const e=ge,n=yt;ge=this,yt=!0;try{return this.fn()}finally{yf(this),ge=e,yt=n,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Oc(e);this.deps=this.depsTail=void 0,ru(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?aa.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){La(this)&&this.run()}get dirty(){return La(this)}}let pf=0,Js,Zs;function gf(t,e=!1){if(t.flags|=8,e){t.next=Zs,Zs=t;return}t.next=Js,Js=t}function Rc(){pf++}function Nc(){if(--pf>0)return;if(Zs){let e=Zs;for(Zs=void 0;e;){const n=e.next;e.next=void 0,e.flags&=-9,e=n}}let t;for(;Js;){let e=Js;for(Js=void 0;e;){const n=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(s){t||(t=s)}e=n}}if(t)throw t}function mf(t){for(let e=t.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function yf(t){let e,n=t.depsTail,s=n;for(;s;){const r=s.prevDep;s.version===-1?(s===n&&(n=r),Oc(s),Fm(s)):e=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=r}t.deps=e,t.depsTail=n}function La(t){for(let e=t.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(vf(e.dep.computed)||e.dep.version!==e.version))return!0;return!!t._dirty}function vf(t){if(t.flags&4&&!(t.flags&16)||(t.flags&=-17,t.globalVersion===fr)||(t.globalVersion=fr,!t.isSSR&&t.flags&128&&(!t.deps&&!t._dirty||!La(t))))return;t.flags|=2;const e=t.dep,n=ge,s=yt;ge=t,yt=!0;try{mf(t);const r=t.fn(t._value);(e.version===0||kt(r,t._value))&&(t.flags|=128,t._value=r,e.version++)}catch(r){throw e.version++,r}finally{ge=n,yt=s,yf(t),t.flags&=-3}}function Oc(t,e=!1){const{dep:n,prevSub:s,nextSub:r}=t;if(s&&(s.nextSub=r,t.prevSub=void 0),r&&(r.prevSub=s,t.nextSub=void 0),n.subs===t&&(n.subs=s,!s&&n.computed)){n.computed.flags&=-5;for(let i=n.computed.deps;i;i=i.nextDep)Oc(i,!0)}!e&&!--n.sc&&n.map&&n.map.delete(n.key)}function Fm(t){const{prevDep:e,nextDep:n}=t;e&&(e.nextDep=n,t.prevDep=void 0),n&&(n.prevDep=e,t.nextDep=void 0)}let yt=!0;const _f=[];function Pt(){_f.push(yt),yt=!1}function Mt(){const t=_f.pop();yt=t===void 0?!0:t}function ru(t){const{cleanup:e}=t;if(t.cleanup=void 0,e){const n=ge;ge=void 0;try{e()}finally{ge=n}}}let fr=0;class Vm{constructor(e,n){this.sub=e,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class xc{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!ge||!yt||ge===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==ge)n=this.activeLink=new Vm(ge,this),ge.deps?(n.prevDep=ge.depsTail,ge.depsTail.nextDep=n,ge.depsTail=n):ge.deps=ge.depsTail=n,wf(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const s=n.nextDep;s.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=s),n.prevDep=ge.depsTail,n.nextDep=void 0,ge.depsTail.nextDep=n,ge.depsTail=n,ge.deps===n&&(ge.deps=s)}return n}trigger(e){this.version++,fr++,this.notify(e)}notify(e){Rc();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{Nc()}}}function wf(t){if(t.dep.sc++,t.sub.flags&4){const e=t.dep.computed;if(e&&!t.dep.subs){e.flags|=20;for(let s=e.deps;s;s=s.nextDep)wf(s)}const n=t.dep.subs;n!==t&&(t.prevSub=n,n&&(n.nextSub=t)),t.dep.subs=t}}const xi=new WeakMap,Bn=Symbol(""),Ua=Symbol(""),gs=Symbol("");function Fe(t,e,n){if(yt&&ge){let s=xi.get(t);s||xi.set(t,s=new Map);let r=s.get(n);r||(s.set(n,r=new xc),r.map=s,r.key=n),r.track()}}function qt(t,e,n,s,r,i){const o=xi.get(t);if(!o){fr++;return}const a=c=>{c&&c.trigger()};if(Rc(),e==="clear")o.forEach(a);else{const c=U(t),l=c&&po(n);if(c&&n==="length"){const u=Number(s);o.forEach((h,p)=>{(p==="length"||p===gs||!ot(p)&&p>=u)&&a(h)})}else switch((n!==void 0||o.has(void 0))&&a(o.get(n)),l&&a(o.get(gs)),e){case"add":c?l&&a(o.get("length")):(a(o.get(Bn)),pn(t)&&a(o.get(Ua)));break;case"delete":c||(a(o.get(Bn)),pn(t)&&a(o.get(Ua)));break;case"set":pn(t)&&a(o.get(Bn));break}}Nc()}function $m(t,e){const n=xi.get(t);return n&&n.get(e)}function ns(t){const e=ee(t);return e===t||(Fe(e,"iterate",gs),tt(t))?e:_t(t)?vt(t)?e.map(n=>En(at(n))):e.map(En):e.map(at)}function yo(t){return Fe(t=ee(t),"iterate",gs),t}const Bm=t=>En(at(t));function Bt(t){return _t(t)?vt(t)?Bm:En:at}const jm={__proto__:null,[Symbol.iterator](){return ca(this,Symbol.iterator,Bt(this))},concat(...t){return ns(this).concat(...t.map(e=>U(e)?ns(e):e))},entries(){const t=Bt(this);return ca(this,"entries",e=>(e[1]=t(e[1]),e))},every(t,e){return Vt(this,"every",t,e,void 0,arguments)},filter(t,e){return Vt(this,"filter",t,e,n=>n.map(Bt(this)),arguments)},find(t,e){return Vt(this,"find",t,e,n=>Bt(this)(n),arguments)},findIndex(t,e){return Vt(this,"findIndex",t,e,void 0,arguments)},findLast(t,e){return Vt(this,"findLast",t,e,n=>Bt(this)(n),arguments)},findLastIndex(t,e){return Vt(this,"findLastIndex",t,e,void 0,arguments)},forEach(t,e){return Vt(this,"forEach",t,e,void 0,arguments)},includes(...t){return la(this,"includes",t)},indexOf(...t){return la(this,"indexOf",t)},join(t){return ns(this).join(t)},lastIndexOf(...t){return la(this,"lastIndexOf",t)},map(t,e){return Vt(this,"map",t,e,void 0,arguments)},pop(){return Fs(this,"pop")},push(...t){return Fs(this,"push",t)},reduce(t,...e){return ou(this,"reduce",t,e)},reduceRight(t,...e){return ou(this,"reduceRight",t,e)},shift(){return Fs(this,"shift")},some(t,e){return Vt(this,"some",t,e,void 0,arguments)},splice(...t){return Fs(this,"splice",t)},toReversed(){return ns(this).toReversed()},toSorted(t){return ns(this).toSorted(t)},toSpliced(...t){return ns(this).toSpliced(...t)},unshift(...t){return Fs(this,"unshift",t)},values(){return ca(this,"values",Bt(this))}};function ca(t,e,n){const s=yo(t),r=s[e],i=r.call(s);if(s!==t&&!tt(t)){if(i[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(i));return o.next=()=>iu(i.next(),n),r!==Ef[e]&&Object.defineProperties(o,{return:{get(){const a=i.return;return typeof a=="function"?a.bind(i):a}},throw:{get(){const a=i.throw;return typeof a=="function"?a.bind(i):a}}}),o}i._next=i.next,i.next=()=>iu(i._next(),n)}return i}function iu(t,e){return t.done||(t.value=e(t.value)),t}const Ef=Array.prototype;function Vt(t,e,n,s,r,i){const o=yo(t),a=o!==t&&!tt(t),c=o[e];if(c!==Ef[e]){const h=c.apply(t,i);return a?at(h):h}let l=n;if(o!==t)if(a){const h=Bt(t);l=function(p,g){return n.call(this,h(p),g,t)}}else n.length>2&&(l=function(h,p){return n.call(this,h,p,t)});const u=c.call(o,l,s);return a&&r?r(u):u}function ou(t,e,n,s){const r=yo(t),i=r!==t&&!tt(t);let o=n,a=!1;if(r!==t)if(i){const l=Bt(t);a=s.length===0,o=function(u,h,p){return a&&(a=!1,u=l(u)),n.call(this,u,l(h),p,t)}}else n.length>3&&(o=function(l,u,h){return n.call(this,l,u,h,t)});const c=r[e](o,...s);return a?Bt(t)(c):c}function la(t,e,n){const s=ee(t);Fe(s,"iterate",gs);const r=s[e](...n);return(r===-1||r===!1)&&_o(n[0])?(n[0]=ee(n[0]),s[e](...n)):r}function Fs(t,e,n=[]){Pt(),Rc();const s=ee(t)[e].apply(t,n);return Nc(),Mt(),s}const qm=Tc("__proto__,__v_isRef,__isVue"),If=new Set(Object.getOwnPropertyNames(Symbol).filter(t=>t!=="arguments"&&t!=="caller").map(t=>Symbol[t]).filter(ot));function Hm(t){ot(t)||(t=String(t));const e=ee(this);return Fe(e,"has",t),e.hasOwnProperty(t)}class bf{constructor(e=!1,n=!1){this._isReadonly=e,this._isShallow=n}get(e,n,s){if(n==="__v_skip")return e.__v_skip;const r=this._isReadonly,i=this._isShallow;if(n==="__v_isReactive")return!r;if(n==="__v_isReadonly")return r;if(n==="__v_isShallow")return i;if(n==="__v_raw")return s===(r?i?ey:Af:i?Cf:Sf).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(s)?e:void 0;const o=U(e);if(!r){let c;if(o&&(c=jm[n]))return c;if(n==="hasOwnProperty")return Hm}const a=Reflect.get(e,n,Ee(e)?e:s);if((ot(n)?If.has(n):qm(n))||(r||Fe(e,"get",n),i))return a;if(Ee(a)){const c=o&&po(n)?a:a.value;return r&&he(c)?Va(c):c}return he(a)?r?Va(a):vo(a):a}}class Tf extends bf{constructor(e=!1){super(!1,e)}set(e,n,s,r){let i=e[n];const o=U(e)&&po(n);if(!this._isShallow){const l=_t(i);if(!tt(s)&&!_t(s)&&(i=ee(i),s=ee(s)),!o&&Ee(i)&&!Ee(s))return l||(i.value=s),!0}const a=o?Number(n)<e.length:re(e,n),c=Reflect.set(e,n,s,Ee(e)?e:r);return e===ee(r)&&c&&(a?kt(s,i)&&qt(e,"set",n,s):qt(e,"add",n,s)),c}deleteProperty(e,n){const s=re(e,n);e[n];const r=Reflect.deleteProperty(e,n);return r&&s&&qt(e,"delete",n,void 0),r}has(e,n){const s=Reflect.has(e,n);return(!ot(n)||!If.has(n))&&Fe(e,"has",n),s}ownKeys(e){return Fe(e,"iterate",U(e)?"length":Bn),Reflect.ownKeys(e)}}class Km extends bf{constructor(e=!1){super(!0,e)}set(e,n){return!0}deleteProperty(e,n){return!0}}const Wm=new Tf,zm=new Km,Gm=new Tf(!0);const Fa=t=>t,ai=t=>Reflect.getPrototypeOf(t);function Qm(t,e,n){return function(...s){const r=this.__v_raw,i=ee(r),o=pn(i),a=t==="entries"||t===Symbol.iterator&&o,c=t==="keys"&&o,l=r[t](...s),u=n?Fa:e?En:at;return!e&&Fe(i,"iterate",c?Ua:Bn),Oe(Object.create(l),{next(){const{value:h,done:p}=l.next();return p?{value:h,done:p}:{value:a?[u(h[0]),u(h[1])]:u(h),done:p}}})}}function ci(t){return function(...e){return t==="delete"?!1:t==="clear"?void 0:this}}function Ym(t,e){const n={get(r){const i=this.__v_raw,o=ee(i),a=ee(r);t||(kt(r,a)&&Fe(o,"get",r),Fe(o,"get",a));const{has:c}=ai(o),l=e?Fa:t?En:at;if(c.call(o,r))return l(i.get(r));if(c.call(o,a))return l(i.get(a));i!==o&&i.get(r)},get size(){const r=this.__v_raw;return!t&&Fe(ee(r),"iterate",Bn),r.size},has(r){const i=this.__v_raw,o=ee(i),a=ee(r);return t||(kt(r,a)&&Fe(o,"has",r),Fe(o,"has",a)),r===a?i.has(r):i.has(r)||i.has(a)},forEach(r,i){const o=this,a=o.__v_raw,c=ee(a),l=e?Fa:t?En:at;return!t&&Fe(c,"iterate",Bn),a.forEach((u,h)=>r.call(i,l(u),l(h),o))}};return Oe(n,t?{add:ci("add"),set:ci("set"),delete:ci("delete"),clear:ci("clear")}:{add(r){const i=ee(this),o=ai(i),a=ee(r),c=!e&&!tt(r)&&!_t(r)?a:r;return o.has.call(i,c)||kt(r,c)&&o.has.call(i,r)||kt(a,c)&&o.has.call(i,a)||(i.add(c),qt(i,"add",c,c)),this},set(r,i){!e&&!tt(i)&&!_t(i)&&(i=ee(i));const o=ee(this),{has:a,get:c}=ai(o);let l=a.call(o,r);l||(r=ee(r),l=a.call(o,r));const u=c.call(o,r);return o.set(r,i),l?kt(i,u)&&qt(o,"set",r,i):qt(o,"add",r,i),this},delete(r){const i=ee(this),{has:o,get:a}=ai(i);let c=o.call(i,r);c||(r=ee(r),c=o.call(i,r)),a&&a.call(i,r);const l=i.delete(r);return c&&qt(i,"delete",r,void 0),l},clear(){const r=ee(this),i=r.size!==0,o=r.clear();return i&&qt(r,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(r=>{n[r]=Qm(r,t,e)}),n}function Pc(t,e){const n=Ym(t,e);return(s,r,i)=>r==="__v_isReactive"?!t:r==="__v_isReadonly"?t:r==="__v_isShallow"?e:r==="__v_raw"?s:Reflect.get(re(n,r)&&r in s?n:s,r,i)}const Xm={get:Pc(!1,!1)},Jm={get:Pc(!1,!0)},Zm={get:Pc(!0,!1)};const Sf=new WeakMap,Cf=new WeakMap,Af=new WeakMap,ey=new WeakMap;function ty(t){switch(t){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function vo(t){return _t(t)?t:Mc(t,!1,Wm,Xm,Sf)}function ny(t){return Mc(t,!1,Gm,Jm,Cf)}function Va(t){return Mc(t,!0,zm,Zm,Af)}function Mc(t,e,n,s,r){if(!he(t)||t.__v_raw&&!(e&&t.__v_isReactive)||t.__v_skip||!Object.isExtensible(t))return t;const i=r.get(t);if(i)return i;const o=ty(Cm(t));if(o===0)return t;const a=new Proxy(t,o===2?s:n);return r.set(t,a),a}function vt(t){return _t(t)?vt(t.__v_raw):!!(t&&t.__v_isReactive)}function _t(t){return!!(t&&t.__v_isReadonly)}function tt(t){return!!(t&&t.__v_isShallow)}function _o(t){return t?!!t.__v_raw:!1}function ee(t){const e=t&&t.__v_raw;return e?ee(e):t}function Lc(t){return!re(t,"__v_skip")&&Object.isExtensible(t)&&af(t,"__v_skip",!0),t}const at=t=>he(t)?vo(t):t,En=t=>he(t)?Va(t):t;function Ee(t){return t?t.__v_isRef===!0:!1}function sy(t){return ry(t,!1)}function ry(t,e){return Ee(t)?t:new iy(t,e)}class iy{constructor(e,n){this.dep=new xc,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?e:ee(e),this._value=n?e:at(e),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(e){const n=this._rawValue,s=this.__v_isShallow||tt(e)||_t(e);e=s?e:ee(e),kt(e,n)&&(this._rawValue=e,this._value=s?e:at(e),this.dep.trigger())}}function se(t){return Ee(t)?t.value:t}const oy={get:(t,e,n)=>e==="__v_raw"?t:se(Reflect.get(t,e,n)),set:(t,e,n,s)=>{const r=t[e];return Ee(r)&&!Ee(n)?(r.value=n,!0):Reflect.set(t,e,n,s)}};function kf(t){return vt(t)?t:new Proxy(t,oy)}function ay(t){const e=U(t)?new Array(t.length):{};for(const n in t)e[n]=ly(t,n);return e}class cy{constructor(e,n,s){this._object=e,this._defaultValue=s,this.__v_isRef=!0,this._value=void 0,this._key=ot(n)?n:String(n),this._raw=ee(e);let r=!0,i=e;if(!U(e)||ot(this._key)||!po(this._key))do r=!_o(i)||tt(i);while(r&&(i=i.__v_raw));this._shallow=r}get value(){let e=this._object[this._key];return this._shallow&&(e=se(e)),this._value=e===void 0?this._defaultValue:e}set value(e){if(this._shallow&&Ee(this._raw[this._key])){const n=this._object[this._key];if(Ee(n)){n.value=e;return}}this._object[this._key]=e}get dep(){return $m(this._raw,this._key)}}function ly(t,e,n){return new cy(t,e,n)}class uy{constructor(e,n,s){this.fn=e,this.setter=n,this._value=void 0,this.dep=new xc(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=fr-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=s}notify(){if(this.flags|=16,!(this.flags&8)&&ge!==this)return gf(this,!0),!0}get value(){const e=this.dep.track();return vf(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function hy(t,e,n=!1){let s,r;return j(t)?s=t:(s=t.get,r=t.set),new uy(s,r,n)}const li={},Pi=new WeakMap;let On;function fy(t,e=!1,n=On){if(n){let s=Pi.get(n);s||Pi.set(n,s=[]),s.push(t)}}function dy(t,e,n=de){const{immediate:s,deep:r,once:i,scheduler:o,augmentJob:a,call:c,onStop:l}=n,u=H=>r?H:tt(H)||r===!1||r===0?St(H,1):St(H);let h,p,g,y,b=!1,D=!1;if(Ee(t)?(p=()=>t.value,b=tt(t)):vt(t)?(p=()=>u(t),b=!0):U(t)?(D=!0,b=t.some(H=>vt(H)||tt(H)),p=()=>t.map(H=>{if(Ee(H))return H.value;if(vt(H))return u(H);if(j(H))return c?c(H,2):H()})):j(t)?e?p=c?()=>c(t,2):t:p=()=>{if(g){Pt();try{g()}finally{Mt()}}const H=On;On=h;try{return c?c(t,3,[y]):t(y)}finally{On=H}}:p=Rt,e&&r){const H=p,ce=r===!0?1/0:r;p=()=>St(H(),D?ce+1:ce)}const V=Dc(),x=()=>{h.stop(),V&&V.active&&Sc(V.effects,h)};let Q=!1;if(i&&e){const H=e;e=(...ce)=>{Q=!0;try{return H(...ce)}finally{x()}}}let Y=D?new Array(t.length).fill(li):li;const te=H=>{if(!(Q||!(h.flags&1)||!h.dirty&&!H))if(e){const ce=h.run();if(H||r||b||(D?ce.some((z,W)=>kt(z,Y[W])):kt(ce,Y))){const z=On;Pt();try{g&&g(),On=h;const W=[ce,Y===li?void 0:D&&Y[0]===li?[]:Y,y];Y=ce,c?c(e,3,W):e(...W)}finally{On=z,Mt()}}}else h.run()};return a&&a(te),h=new df(p),h.scheduler=o?()=>o(te,!1):te,y=H=>fy(H,!1,h),g=h.onStop=()=>{const H=Pi.get(h);if(H){if(c)c(H,4);else for(const ce of H)ce();Pi.delete(h)}},l&&(h.onStop=()=>{g(),l()}),e?s?te(!0):Y=h.run():o?o(te.bind(null,!0),!0):h.run(),x.pause=h.pause.bind(h),x.resume=h.resume.bind(h),x.stop=x,x}function St(t,e=1/0,n){if(e<=0||!he(t)||t.__v_skip||(n=n||new Map,(n.get(t)||0)>=e))return t;if(n.set(t,e),e--,Ee(t))St(t.value,e,n);else if(U(t))if(vt(t)&&!_t(t)&&!tt(t)){const s=ee(t);Fe(s,"iterate",gs);for(let r=0;r<s.length;r++){const i=s[r];St(Ee(i)?i:at(i),e,n)}}else for(let s=0;s<t.length;s++)St(t[s],e,n);else if(Oi(t)||pn(t))t.forEach(s=>{St(s,e,n)});else if(rf(t)){for(const r in t)St(t[r],e,n);const s=ee(t);for(const r of Object.getOwnPropertySymbols(s))Object.prototype.propertyIsEnumerable.call(s,r)&&St(t[r],e,n)}return t}/**
* @vue/runtime-core v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Pr(t,e,n,s){try{return s?t(...s):t()}catch(r){wo(r,e,n)}}function wt(t,e,n,s){if(j(t)){const r=Pr(t,e,n,s);return r&&nf(r)&&r.catch(i=>{wo(i,e,n,void 0,!0)}),r}if(U(t)){const r=[];for(let i=0;i<t.length;i++)r.push(wt(t[i],e,n,s));return r}}function wo(t,e,n,s=!0,r=!1){const i=e?e.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:a}=e&&e.appContext.config||de;if(e){let c=e.parent;const l=e.proxy,u=`https://vuejs.org/error-reference/#runtime-${n}`;for(;c;){const h=c.ec;if(h&&!c.isUnmounted&&(!r||c.scope.active)){for(let p=0;p<h.length;p++)if(h[p](t,l,u)===!1)return}c=c.parent}if(o){Pt(),Pr(o,null,10,[t,l,u]),Mt();return}}py(t,n,i,s,a)}function py(t,e,n,s=!0,r=!1){if(r)throw t;console.error(t)}const Xe=[];let gt=-1;const Ct=[];let cn=null,is=0;const Df=Promise.resolve();let Mi=null;function Rf(t){const e=Mi||Df;return t?e.then(this?t.bind(this):t):e}function gy(t){let e=gt+1,n=Xe.length;for(;e<n;){const s=e+n>>>1,r=Xe[s],i=dr(r);i<t||i===t&&r.flags&2?e=s+1:n=s}return e}function Uc(t){if(!(t.flags&1)){const e=dr(t),n=Xe[Xe.length-1];!n||!(t.flags&2)&&e>=dr(n)?Xe.push(t):Xe.splice(gy(e),0,t),t.flags|=1,Nf()}}function Nf(){Mi||(Mi=Df.then(Pf))}function my(t){if(!U(t))cn&&t.id===-1?cn.splice(is+1,0,t):t.flags&1||(Ct.push(t),t.flags|=1);else for(let e=0;e<t.length;e++)Ct.push(t[e]);Nf()}function Of(t,e,n,s=gt+1){for(;s<Xe.length;s++){const r=Xe[s];if(r&&r.flags&2){if(t&&r.id!==t.uid||e!==void 0&&!(r.id>=e))continue;Xe.splice(s,1),s=t?s-1:gt,r.flags&4&&(r.flags&=-2),r(),r.flags&4||(r.flags&=-2)}}}function xf(t,e,n=0){if(Ct.length){let s=Ct,r=0;if(e){s=[];for(let o=0;o<Ct.length;o++){const a=Ct[o];(a.i!==void 0?!a.i||a.i.uid<n:e.has(a))?Ct[r++]=a:s.push(a)}}const i=[...new Set(s)].sort((o,a)=>dr(o)-dr(a));if(Ct.length=r,cn){for(let o=0;o<i.length;o++)cn.push(i[o]);return}for(cn=i,is=0;is<cn.length;is++){const o=cn[is];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}cn=null,is=0}}let ua=!1;function yy(t,e){if(ua){t();return}const n=e===void 0?void 0:new Set(Ct);t(),ua=!0;try{Of(void 0,e),xf(void 0,n,e)}finally{ua=!1}}const dr=t=>t.id==null?t.flags&2?-1:1/0:t.id;function Pf(t){try{for(gt=0;gt<Xe.length;gt++){const e=Xe[gt];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),Pr(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;gt<Xe.length;gt++){const e=Xe[gt];e&&(e.flags&=-2)}gt=-1,Xe.length=0,xf(),Mi=null,(Xe.length||Ct.length)&&Pf()}}let He=null,Mf=null;function Li(t){const e=He;return He=t,Mf=t&&t.type.__scopeId||null,e}function Hs(t,e=He,n){if(!e||t._n)return t;const s=(...r)=>{s._d&&yu(-1);const i=Li(e),o=Gt.length;let a;try{a=t(...r)}finally{for(let c=Gt.length;c>o;c--)Bc();Li(i),s._d&&yu(1)}return a};return s._n=!0,s._c=!0,s._d=!0,s}function Vs(t,e){if(He===null)return t;const n=So(He),s=t.dirs||(t.dirs=[]);for(let r=0;r<e.length;r++){let[i,o,a,c=de]=e[r];i&&(j(i)&&(i={mounted:i,updated:i}),i.deep&&St(o),s.push({dir:i,instance:n,value:o,oldValue:void 0,arg:a,modifiers:c}))}return t}function Dn(t,e,n,s){let r=t;if(s==="beforeMount")t._mount=t;else if(s==="beforeUpdate"){const a=e&&e._mount;a&&(a._latest=t,t._mount=a)}else if(s==="mounted"){const a=t._latest;t._mount=t._latest=void 0,a&&(r=a,a._mount=void 0)}const i=r.dirs,o=e&&e.dirs;for(let a=0;a<i.length;a++){let c=i[a];o?c.oldValue=o[a].value:s==="mounted"&&c.oldValue!==void 0&&(c=Oe({},c,{oldValue:void 0}));let l=c.dir[s];l&&(Pt(),wt(l,n,8,[t.el,c,r,e]),Mt())}}function vy(t,e){if(Je){let n=Je.provides;const s=Je.parent&&Je.parent.provides;s===n&&(n=Je.provides=Object.create(s)),n[t]=e}}function er(t,e,n=!1){const s=cd();if(s||jn){let r=jn?jn._context.provides:s?s.parent==null||s.ce?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;if(r&&t in r)return r[t];if(arguments.length>1)return n&&j(e)?e.call(s&&s.proxy):e}}function _y(){return!!(cd()||jn)}const wy=Symbol.for("v-scx"),Ey=()=>er(wy);function Ei(t,e,n){return Lf(t,e,n)}function Lf(t,e,n=de){const{immediate:s,deep:r,flush:i,once:o}=n,a=Oe({},n),c=e&&s||!e&&i!=="post";let l;if(yr){if(i==="sync"){const y=Ey();l=y.__watcherHandles||(y.__watcherHandles=[])}else if(!c){const y=()=>{};return y.stop=Rt,y.resume=Rt,y.pause=Rt,y}}let u=Je,h;if(u&&Dc()!==u.scope)if(u.scope.active){const y=u.scope.run(()=>new kc);y.run(()=>ff(()=>Promise.resolve().then(()=>{u=null,h&&(h.i=null)}))),a.onStop=()=>y.stop()}else u=null;a.call=(y,b,D)=>wt(y,u,b,D);let p=!1;i==="post"?a.scheduler=y=>{y.i=u,Ye(y,u&&u.suspense)}:i!=="sync"&&(p=!0,a.scheduler=(y,b)=>{b?y():Uc(y)}),a.augmentJob=y=>{h=y,e&&(y.flags|=4),p&&(y.flags|=2,u&&(y.id=u.uid,y.i=u))};const g=dy(t,e,a);return yr&&(l?l.push(g):c&&g()),g}function Iy(t,e,n){const s=this.proxy,r=be(t)?t.includes(".")?Uf(s,t):()=>s[t]:t.bind(s,s);let i;j(e)?i=e:(i=e.handler,n=e);const o=Lr(this),a=Lf(r,i.bind(s),n);return o(),a}function Uf(t,e){const n=e.split(".");return()=>{let s=t;for(let r=0;r<n.length&&s;r++)s=s[n[r]];return s}}const by=Symbol("_vte"),Eo=t=>t.__isTeleport,ha=Symbol("_leaveCb");function Ty(t){let e=t[0];if(t.length>1){for(const n of t)if(n.type!==ft){e=n;break}}return e}function Ff(t){if(!Fc(t))return Eo(t.type)&&t.children?Ty(t.children):t;if(t.component)return t.component.subTree;const{shapeFlag:e,children:n}=t;if(n){if(e&16)return n[0];if(e&32&&j(n.default))return n.default()}}function tr(t,e){if(t.shapeFlag&6&&t.component){t.transition=e;const n=t.component.subTree;tr(Eo(n.type)&&Ff(n)||n,e)}else if(t.shapeFlag&128){const n=t.suspense;if(n){const s=n.isHydrating?n.pendingBranch:n.activeBranch;s&&tr(s,e.clone(s))}else t.ssContent.transition=e.clone(t.ssContent),t.ssFallback.transition=e.clone(t.ssFallback)}else if(t.transition=e,t.type===ve&&U(t.children)){const n=Wf(t.children,!1);n&&tr(n,e)}}function $a(t){if(t.component)return $a(t.component.subTree);if(t.type===ve){const e=U(t.children)&&Wf(t.children,!1);return e?$a(e):void 0}if(t.type!==ft)return t}function Mr(t,e){return j(t)?Oe({name:t.name},e,{setup:t}):t}function Vf(t){t.ids=[t.ids[0]+t.ids[2]+++"-",0,0]}function au(t,e){let n;return!!((n=Object.getOwnPropertyDescriptor(t,e))&&!n.configurable)}const Ui=new WeakMap;function nr(t,e,n,s,r=!1){if(U(t)){t.forEach((b,D)=>nr(b,e&&(U(e)?e[D]:e),n,s,r));return}if(ls(s)&&!r){s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&nr(t,e,n,s.component.subTree);return}const i=s.shapeFlag&4?So(s.component):s.el,o=r?null:i,{i:a,r:c}=t,l=e&&e.r,u=a.refs===de?a.refs={}:a.refs,h=a.setupState,p=ee(h),g=h===de?tf:b=>au(u,b)?!1:re(p,b),y=(b,D)=>!(D&&au(u,D));if(l!=null&&l!==c){if(cu(e),be(l))u[l]=null,g(l)&&(h[l]=null);else if(Ee(l)){const b=e;y(l,b.k)&&(l.value=null),b.k&&(u[b.k]=null)}}if(j(c))Pr(c,a,12,[o,u]);else{const b=be(c),D=Ee(c);if(b||D){const V=()=>{if(t.f){const x=b?g(c)?h[c]:u[c]:y()||!t.k?c.value:u[t.k];if(r)U(x)&&Sc(x,i);else if(U(x))x.includes(i)||x.push(i);else if(b)u[c]=[i],g(c)&&(h[c]=u[c]);else{const Q=[i];y(c,t.k)&&(c.value=Q),t.k&&(u[t.k]=Q)}}else b?(u[c]=o,g(c)&&(h[c]=o)):D&&(y(c,t.k)&&(c.value=o),t.k&&(u[t.k]=o))};if(o){const x=()=>{V(),Ui.delete(t)};x.id=-1,Ui.set(t,x),Ye(x,n)}else cu(t),V()}}}function cu(t){const e=Ui.get(t);e&&(e.flags|=8,Ui.delete(t))}mo().requestIdleCallback;mo().cancelIdleCallback;const ls=t=>!!t.type.__asyncLoader,Fc=t=>t.type.__isKeepAlive;function Sy(t,e){$f(t,"a",e)}function Cy(t,e){$f(t,"da",e)}function $f(t,e,n=Je){const s=t.__wdc||(t.__wdc=()=>{let r=n;for(;r;){if(r.isDeactivated)return;r=r.parent}return t()});if(pr(e,s,n),n){let r=n.parent;for(;r&&r.parent;)Fc(r.parent.vnode)&&Ay(s,e,n,r),r=r.parent}}function Ay(t,e,n,s){const r=pr(e,t,s,!0),i=pr("um",()=>Sc(s[e],r),n);i.flags=16}function pr(t,e,n=Je,s=!1){if(n){const r=n[t]||(n[t]=[]),i=e.__weh||(e.__weh=(...o)=>{Pt();const a=Lr(n),c=wt(e,n,t,o);return a(),Mt(),c});return s?r.unshift(i):r.push(i),i}}const nn=t=>(e,n=Je)=>{(!yr||t==="sp")&&pr(t,(...s)=>e(...s),n)},ky=nn("bm"),Dy=nn("m"),Ry=nn("bu"),Ny=nn("u"),Oy=nn("bum"),xy=nn("um"),Py=nn("sp"),My=nn("rtg"),Ly=nn("rtc");function Uy(t,e=Je){pr("ec",t,e)}const Fy=Symbol.for("v-ndc");function ln(t,e,n,s){let r;const i=n,o=U(t);if(o||be(t)){const a=o&&vt(t);let c=!1,l=!1;a&&(c=!tt(t),l=_t(t),t=yo(t)),r=new Array(t.length);for(let u=0,h=t.length;u<h;u++)r[u]=e(c?l?En(at(t[u])):at(t[u]):t[u],u,void 0,i)}else if(typeof t=="number")if(!Number.isInteger(t)||t<0)r=[];else{r=new Array(t);for(let a=0;a<t;a++)r[a]=e(a+1,a,void 0,i)}else if(he(t))if(t[Symbol.iterator])r=Array.from(t,(a,c)=>e(a,c,void 0,i));else{const a=Object.keys(t);r=new Array(a.length);for(let c=0,l=a.length;c<l;c++){const u=a[c];r[c]=e(t[u],u,c,i)}}else r=[];return r}function Ii(t,e,n,s,r,i){if(n==null&&(n={}),He.ce||He.parent&&ls(He.parent)&&He.parent.ce){const l=n,u=Object.keys(l).length>0;return e!=="default"&&(l.name=e),ie(),un(ve,null,[it("slot",l,s)],u?-2:64)}let o=t[e];o&&o._c&&(o._d=!1);const a=Gt.length;ie();let c;try{const l=o&&Bf(o(n)),u=n.key||i||l&&l.key;c=un(ve,{key:(u&&!ot(u)?u:`_${e}`)+(!l&&s?"_fb":"")},l||(s?s():[]),l&&t._===1?64:-2)}catch(l){for(let u=Gt.length;u>a;u--)Bc();throw l}finally{o&&o._c&&(o._d=!0)}return!r&&c.scopeId&&(c.slotScopeIds=[c.scopeId+"-s"]),c}function Bf(t){return t.some(e=>To(e)?!(e.type===ft||e.type===ve&&!Bf(e.children)):!0)?t:null}const Ba=t=>t?ld(t)?So(t):Ba(t.parent):null,sr=Oe(Object.create(null),{$:t=>t,$el:t=>t.vnode.el,$data:t=>t.data,$props:t=>t.props,$attrs:t=>t.attrs,$slots:t=>t.slots,$refs:t=>t.refs,$parent:t=>Ba(t.parent),$root:t=>Ba(t.root),$host:t=>t.ce,$emit:t=>t.emit,$options:t=>qf(t),$forceUpdate:t=>t.f||(t.f=()=>{Uc(t.update)}),$nextTick:t=>t.n||(t.n=Rf.bind(t.proxy)),$watch:t=>Iy.bind(t)}),fa=(t,e)=>t!==de&&!t.__isScriptSetup&&re(t,e),Vy={get({_:t},e){if(e==="__v_skip")return!0;const{ctx:n,setupState:s,data:r,props:i,accessCache:o,type:a,appContext:c}=t;if(e[0]!=="$"){const p=o[e];if(p!==void 0)switch(p){case 1:return s[e];case 2:return r[e];case 4:return n[e];case 3:return i[e]}else{if(fa(s,e))return o[e]=1,s[e];if(r!==de&&re(r,e))return o[e]=2,r[e];if(re(i,e))return o[e]=3,i[e];if(n!==de&&re(n,e))return o[e]=4,n[e];ja&&(o[e]=0)}}const l=sr[e];let u,h;if(l)return e==="$attrs"&&Fe(t.attrs,"get",""),l(t);if((u=a.__cssModules)&&(u=u[e]))return u;if(n!==de&&re(n,e))return o[e]=4,n[e];if(h=c.config.globalProperties,re(h,e))return h[e]},set({_:t},e,n){const{data:s,setupState:r,ctx:i}=t;return fa(r,e)?(r[e]=n,!0):s!==de&&re(s,e)?(s[e]=n,!0):re(t.props,e)||e[0]==="$"&&e.slice(1)in t?!1:(i[e]=n,!0)},has({_:{data:t,setupState:e,accessCache:n,ctx:s,appContext:r,props:i,type:o}},a){let c;return!!(n[a]||t!==de&&a[0]!=="$"&&re(t,a)||fa(e,a)||re(i,a)||re(s,a)||re(sr,a)||re(r.config.globalProperties,a)||(c=o.__cssModules)&&c[a])},defineProperty(t,e,n){return n.get!=null?t._.accessCache[e]=0:re(n,"value")&&this.set(t,e,n.value,null),Reflect.defineProperty(t,e,n)}};function lu(t){return U(t)?t.reduce((e,n)=>(e[n]=null,e),{}):t}let ja=!0;function $y(t){const e=qf(t),n=t.proxy,s=t.ctx;ja=!1,e.beforeCreate&&uu(e.beforeCreate,t,"bc");const{data:r,computed:i,methods:o,watch:a,provide:c,inject:l,created:u,beforeMount:h,mounted:p,beforeUpdate:g,updated:y,activated:b,deactivated:D,beforeDestroy:V,beforeUnmount:x,destroyed:Q,unmounted:Y,render:te,renderTracked:H,renderTriggered:ce,errorCaptured:z,serverPrefetch:W,expose:Ie,inheritAttrs:ut,components:Et,directives:rn,filters:Ms}=e;if(l&&By(l,s,null),o)for(const X in o){const pe=o[X];j(pe)&&(s[X]=pe.bind(n))}if(r){const X=r.call(n,n);he(X)&&(t.data=vo(X))}if(ja=!0,i)for(const X in i){const pe=i[X],An=j(pe)?pe.bind(n,n):j(pe.get)?pe.get.bind(n,n):Rt,ii=!j(pe)&&j(pe.set)?pe.set.bind(n):Rt,kn=fd({get:An,set:ii});Object.defineProperty(s,X,{enumerable:!0,configurable:!0,get:()=>kn.value,set:dt=>kn.value=dt})}if(a)for(const X in a)jf(a[X],s,n,X);if(c){const X=j(c)?c.call(n):c;Reflect.ownKeys(X).forEach(pe=>{vy(pe,X[pe])})}u&&uu(u,t,"c");function Se(X,pe){U(pe)?pe.forEach(An=>X(An.bind(n))):pe&&X(pe.bind(n))}if(Se(ky,h),Se(Dy,p),Se(Ry,g),Se(Ny,y),Se(Sy,b),Se(Cy,D),Se(Uy,z),Se(Ly,H),Se(My,ce),Se(Oy,x),Se(xy,Y),Se(Py,W),U(Ie))if(Ie.length){const X=t.exposed||(t.exposed={});Ie.forEach(pe=>{Object.defineProperty(X,pe,{get:()=>n[pe],set:An=>n[pe]=An,enumerable:!0})})}else t.exposed||(t.exposed={});te&&t.render===Rt&&(t.render=te),ut!=null&&(t.inheritAttrs=ut),Et&&(t.components=Et),rn&&(t.directives=rn),W&&Vf(t)}function By(t,e,n=Rt){U(t)&&(t=qa(t));for(const s in t){const r=t[s];let i;he(r)?"default"in r?i=er(r.from||s,r.default,!0):i=er(r.from||s):i=er(r),Ee(i)?Object.defineProperty(e,s,{enumerable:!0,configurable:!0,get:()=>i.value,set:o=>i.value=o}):e[s]=i}}function uu(t,e,n){wt(U(t)?t.map(s=>s.bind(e.proxy)):t.bind(e.proxy),e,n)}function jf(t,e,n,s){let r=s.includes(".")?Uf(n,s):()=>n[s];if(be(t)){const i=e[t];j(i)&&Ei(r,i)}else if(j(t))Ei(r,t.bind(n));else if(he(t))if(U(t))t.forEach(i=>jf(i,e,n,s));else{const i=j(t.handler)?t.handler.bind(n):e[t.handler];j(i)&&Ei(r,i,t)}}function qf(t){const e=t.type,{mixins:n,extends:s}=e,{mixins:r,optionsCache:i,config:{optionMergeStrategies:o}}=t.appContext,a=i.get(e);let c;return a?c=a:!r.length&&!n&&!s?c=e:(c={},r.length&&r.forEach(l=>Fi(c,l,o,!0)),Fi(c,e,o)),he(e)&&i.set(e,c),c}function Fi(t,e,n,s=!1){const{mixins:r,extends:i}=e;i&&Fi(t,i,n,!0),r&&r.forEach(o=>Fi(t,o,n,!0));for(const o in e)if(!(s&&o==="expose")){const a=jy[o]||n&&n[o];t[o]=a?a(t[o],e[o]):e[o]}return t}const jy={data:hu,props:fu,emits:fu,methods:Ks,computed:Ks,beforeCreate:Qe,created:Qe,beforeMount:Qe,mounted:Qe,beforeUpdate:Qe,updated:Qe,beforeDestroy:Qe,beforeUnmount:Qe,destroyed:Qe,unmounted:Qe,activated:Qe,deactivated:Qe,errorCaptured:Qe,serverPrefetch:Qe,components:Ks,directives:Ks,watch:Hy,provide:hu,inject:qy};function hu(t,e){return e?t?function(){return Oe(j(t)?t.call(this,this):t,j(e)?e.call(this,this):e)}:e:t}function qy(t,e){return Ks(qa(t),qa(e))}function qa(t){if(U(t)){const e={};for(let n=0;n<t.length;n++)e[t[n]]=t[n];return e}return t}function Qe(t,e){return t?[...new Set([].concat(t,e))]:e}function Ks(t,e){return t?Oe(Object.create(null),t,e):e}function fu(t,e){return t?U(t)&&U(e)?[...new Set([...t,...e])]:Oe(Object.create(null),lu(t),lu(e??{})):e}function Hy(t,e){if(!t)return e;if(!e)return t;const n=Oe(Object.create(null),t);for(const s in e)n[s]=Qe(t[s],e[s]);return n}function Hf(){return{app:null,config:{isNativeTag:tf,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Ky=0;function Wy(t,e){return function(s,r=null){j(s)||(s=Oe({},s)),r!=null&&!he(r)&&(r=null);const i=Hf(),o=new WeakSet,a=[];let c=!1;const l=i.app={_uid:Ky++,_component:s,_props:r,_container:null,_context:i,_instance:null,version:bv,get config(){return i.config},set config(u){},use(u,...h){return o.has(u)||(u&&j(u.install)?(o.add(u),u.install(l,...h)):j(u)&&(o.add(u),u(l,...h))),l},mixin(u){return i.mixins.includes(u)||i.mixins.push(u),l},component(u,h){return h?(i.components[u]=h,l):i.components[u]},directive(u,h){return h?(i.directives[u]=h,l):i.directives[u]},mount(u,h,p){if(!c){const g=l._ceVNode||it(s,r);return g.appContext=i,p===!0?p="svg":p===!1&&(p=void 0),t(g,u,p),c=!0,l._container=u,u.__vue_app__=l,So(g.component)}},onUnmount(u){a.push(u)},unmount(){c&&(wt(a,l._instance,16),t(null,l._container),delete l._container.__vue_app__)},provide(u,h){return i.provides[u]=h,l},runWithContext(u){const h=jn;jn=l;try{return u()}finally{jn=h}}};return l}}let jn=null;const zy=(t,e)=>e==="modelValue"||e==="model-value"?t.modelModifiers:t[`${e}Modifiers`]||t[`${mt(e)}Modifiers`]||t[`${Xn(e)}Modifiers`];function Gy(t,e,...n){if(t.isUnmounted)return;const s=t.vnode.props||de;let r=n;const i=e.startsWith("update:"),o=i&&zy(s,e.slice(7));o&&(o.trim&&(r=n.map(u=>be(u)?u.trim():u)),o.number&&(r=r.map(Cc)));let a,c=s[a=ia(e)]||s[a=ia(mt(e))];!c&&i&&(c=s[a=ia(Xn(e))]),c&&wt(c,t,6,r);const l=s[a+"Once"];if(l){if(!t.emitted)t.emitted={};else if(t.emitted[a])return;t.emitted[a]=!0,wt(l,t,6,r)}}const Qy=new WeakMap;function Kf(t,e,n=!1){const s=n?Qy:e.emitsCache,r=s.get(t);if(r!==void 0)return r;const i=t.emits;let o={},a=!1;if(!j(t)){const c=l=>{const u=Kf(l,e,!0);u&&(a=!0,Oe(o,u))};!n&&e.mixins.length&&e.mixins.forEach(c),t.extends&&c(t.extends),t.mixins&&t.mixins.forEach(c)}return!i&&!a?(he(t)&&s.set(t,null),null):(U(i)?i.forEach(c=>o[c]=null):Oe(o,i),he(t)&&s.set(t,o),o)}function Io(t,e){return!t||!ho(e)?!1:(e=e.slice(2),e=e==="Once"?e:e.replace(/Once$/,""),re(t,e[0].toLowerCase()+e.slice(1))||re(t,Xn(e))||re(t,e))}function du(t){const{type:e,vnode:n,proxy:s,withProxy:r,propsOptions:[i],slots:o,attrs:a,emit:c,render:l,renderCache:u,props:h,data:p,setupState:g,ctx:y,inheritAttrs:b}=t,D=Li(t);let V,x;try{if(n.shapeFlag&4){const Y=r||s,te=Y;V=At(l.call(te,Y,u,h,g,p,y)),x=a}else{const Y=e;V=At(Y.length>1?Y(h,{attrs:a,slots:o,emit:c}):Y(h,null)),x=e.props?a:Yy(a)}}catch(Y){Gt.length=0,wo(Y,t,1),V=it(ft)}let Q=V;if(x&&b!==!1){const Y=Object.keys(x),{shapeFlag:te}=Q;Y.length&&te&7&&(i&&Y.some(fo)&&(x=Xy(x,i)),Q=ms(Q,x,!1,!0))}if(n.dirs&&(Q=ms(Q,null,!1,!0),Q.dirs=Q.dirs?Q.dirs.concat(n.dirs):n.dirs),n.transition){const Y=Eo(Q.type)&&Ff(Q)||Q;tr(Y,n.transition)}return V=Q,Li(D),V}function Wf(t,e=!0){let n;for(let s=0;s<t.length;s++){const r=t[s];if(To(r)){if(r.type!==ft||r.children==="v-if"){if(n)return;n=r}}else return}return n}const Yy=t=>{let e;for(const n in t)(n==="class"||n==="style"||ho(n))&&((e||(e={}))[n]=t[n]);return e},Xy=(t,e)=>{const n={};for(const s in t)(!fo(s)||!(s.slice(9)in e))&&(n[s]=t[s]);return n};function Jy(t,e,n){const{props:s,children:r,component:i}=t,{props:o,children:a,patchFlag:c}=e,l=i.emitsOptions;if(e.dirs||e.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return s?pu(s,o,l):!!o;if(c&8){const u=e.dynamicProps;for(let h=0;h<u.length;h++){const p=u[h];if(zf(o,s,p)&&!Io(l,p))return!0}}}else return(r||a)&&(!a||!a.$stable)?!0:s===o?!1:s?o?pu(s,o,l):!0:!!o;return!1}function pu(t,e,n){const s=Object.keys(e);if(s.length!==Object.keys(t).length)return!0;for(let r=0;r<s.length;r++){const i=s[r];if(!re(t,i)||zf(e,t,i)&&!Io(n,i))return!0}return!1}function zf(t,e,n){const s=t[n],r=e[n];return n==="style"&&he(s)&&he(r)?!ps(s,r):s!==r}function Zy({vnode:t,parent:e,suspense:n},s){for(;e;){const r=e.subTree;if(r.suspense&&r.suspense.activeBranch===t&&(r.suspense.vnode.el=r.el=s,t=r),r===t)(t=e.vnode).el=s,e=e.parent;else break}n&&n.activeBranch===t&&(n.vnode.el=s)}const Gf={},Qf=()=>Object.create(Gf),Yf=t=>Object.getPrototypeOf(t)===Gf;function ev(t,e,n,s=!1){const r={},i=Qf();t.propsDefaults=Object.create(null),Xf(t,e,r,i);for(const o in t.propsOptions[0])o in r||(r[o]=void 0);n?t.props=s?r:ny(r):t.type.props?t.props=r:t.props=i,t.attrs=i}function tv(t,e,n,s){const{props:r,attrs:i,vnode:{patchFlag:o}}=t,a=ee(r),[c]=t.propsOptions;let l=!1;if((s||o>0)&&!(o&16)){if(o&8){const u=t.vnode.dynamicProps;for(let h=0;h<u.length;h++){let p=u[h];if(Io(t.emitsOptions,p))continue;const g=e[p];if(c)if(re(i,p))g!==i[p]&&(i[p]=g,l=!0);else{const y=mt(p);r[y]=Ha(c,a,y,g,t,!1)}else g!==i[p]&&(i[p]=g,l=!0)}}}else{Xf(t,e,r,i)&&(l=!0);let u;for(const h in a)(!e||!re(e,h)&&((u=Xn(h))===h||!re(e,u)))&&(c?n&&(n[h]!==void 0||n[u]!==void 0)&&(r[h]=Ha(c,a,h,void 0,t,!0)):delete r[h]);if(i!==a)for(const h in i)(!e||!re(e,h))&&(delete i[h],l=!0)}l&&qt(t.attrs,"set","")}function Xf(t,e,n,s){const[r,i]=t.propsOptions;let o=!1,a;if(e)for(let c in e){if(Xs(c))continue;const l=e[c];let u;r&&re(r,u=mt(c))?!i||!i.includes(u)?n[u]=l:(a||(a={}))[u]=l:Io(t.emitsOptions,c)||(!(c in s)||l!==s[c])&&(s[c]=l,o=!0)}if(i){const c=ee(n),l=a||de;for(let u=0;u<i.length;u++){const h=i[u];n[h]=Ha(r,c,h,l[h],t,!re(l,h))}}return o}function Ha(t,e,n,s,r,i){const o=t[n];if(o!=null){const a=re(o,"default");if(a&&s===void 0){const c=o.default;if(o.type!==Function&&!o.skipFactory&&j(c)){const{propsDefaults:l}=r;if(n in l)s=l[n];else{const u=Lr(r);s=l[n]=c.call(null,e),u()}}else s=c;r.ce&&r.ce._setProp(n,s)}o[0]&&(i&&!a?s=!1:o[1]&&(s===""||s===Xn(n))&&(s=!0))}return s}const nv=new WeakMap;function Jf(t,e,n=!1){const s=n?nv:e.propsCache,r=s.get(t);if(r)return r;const i=t.props,o={},a=[];let c=!1;if(!j(t)){const u=h=>{c=!0;const[p,g]=Jf(h,e,!0);Oe(o,p),g&&a.push(...g)};!n&&e.mixins.length&&e.mixins.forEach(u),t.extends&&u(t.extends),t.mixins&&t.mixins.forEach(u)}if(!i&&!c)return he(t)&&s.set(t,Mn),Mn;if(U(i))for(let u=0;u<i.length;u++){const h=mt(i[u]);gu(h)&&(o[h]=de)}else if(i)for(const u in i){const h=mt(u);if(gu(h)){const p=i[u],g=o[h]=U(p)||j(p)?{type:p}:Oe({},p),y=g.type;let b=!1,D=!0;if(U(y))for(let V=0;V<y.length;++V){const x=y[V],Q=j(x)&&x.name;if(Q==="Boolean"){b=!0;break}else Q==="String"&&(D=!1)}else b=j(y)&&y.name==="Boolean";g[0]=b,g[1]=D,(b||re(g,"default"))&&a.push(h)}}const l=[o,a];return he(t)&&s.set(t,l),l}function gu(t){return t[0]!=="$"&&!Xs(t)}const Vc=t=>t==="_"||t==="_ctx"||t==="$stable",$c=t=>U(t)?t.map(At):[At(t)],sv=(t,e,n)=>{if(e._n)return e;const s=Hs((...r)=>$c(e(...r)),n);return s._c=!1,s},Zf=(t,e,n)=>{const s=t._ctx;for(const r in t){if(Vc(r))continue;const i=t[r];if(j(i))e[r]=sv(r,i,s);else if(i!=null){const o=$c(i);e[r]=()=>o}}},ed=(t,e)=>{const n=$c(e);t.slots.default=()=>n},td=(t,e,n)=>{for(const s in e)(n||!Vc(s))&&(t[s]=e[s])},rv=(t,e,n)=>{const s=t.slots=Qf();if(t.vnode.shapeFlag&32){const r=e._;r?(td(s,e,n),n&&af(s,"_",r,!0)):Zf(e,s)}else e&&ed(t,e)},iv=(t,e,n)=>{const{vnode:s,slots:r}=t;let i=!0,o=de;if(s.shapeFlag&32){const a=e._;a?n&&a===1?i=!1:td(r,e,n):(i=!e.$stable,Zf(e,r)),o=e}else e&&(ed(t,e),o={default:1});if(i)for(const a in r)!Vc(a)&&o[a]==null&&delete r[a]},Ye=hv;function ov(t){return av(t)}function av(t,e){const n=mo();n.__VUE__=!0;const{insert:s,remove:r,patchProp:i,createElement:o,createText:a,createComment:c,setText:l,setElementText:u,parentNode:h,nextSibling:p,setScopeId:g=Rt,insertStaticContent:y}=t,b=(f,d,m,I=null,v=null,w=null,A=void 0,C=null,S=!!d.dynamicChildren)=>{if(f===d)return;f&&!$s(f,d)&&(I=oi(f),dt(f,v,w,!0),f=null),d.patchFlag===-2&&(S=!1,d.dynamicChildren=null),d.dynamicChildren&&f&&f.dynamicChildren&&f.dynamicChildren.hasOnce&&(d.dynamicChildren===Mn&&(d.dynamicChildren=[]),d.dynamicChildren.hasOnce=!0);const{type:_,ref:O,shapeFlag:k}=d;switch(_){case bo:D(f,d,m,I);break;case ft:V(f,d,m,I);break;case pa:f==null&&x(d,m,I,A);break;case ve:Et(f,d,m,I,v,w,A,C,S);break;default:k&1?te(f,d,m,I,v,w,A,C,S):k&6?rn(f,d,m,I,v,w,A,C,S):(k&64||k&128)&&_.process(f,d,m,I,v,w,A,C,S,Us)}O!=null&&v?nr(O,f&&f.ref,w,d||f,!d):O==null&&f&&f.ref!=null&&nr(f.ref,null,w,f,!0)},D=(f,d,m,I)=>{if(f==null)s(d.el=a(d.children),m,I);else{const v=d.el=f.el;d.children!==f.children&&l(v,d.children)}},V=(f,d,m,I)=>{f==null?s(d.el=c(d.children||""),m,I):d.el=f.el},x=(f,d,m,I)=>{[f.el,f.anchor]=y(f.children,d,m,I,f.el,f.anchor)},Q=({el:f,anchor:d},m,I)=>{let v;for(;f&&f!==d;)v=p(f),s(f,m,I),f=v;s(d,m,I)},Y=({el:f,anchor:d})=>{let m;for(;f&&f!==d;)m=p(f),r(f),f=m;r(d)},te=(f,d,m,I,v,w,A,C,S)=>{if(d.type==="svg"?A="svg":d.type==="math"&&(A="mathml"),f==null)H(d,m,I,v,w,A,C,S);else{const _=f.el&&f.el._isVueCE?f.el:null;try{_&&_._beginPatch(),W(f,d,v,w,A,C,S)}finally{_&&_._endPatch()}}},H=(f,d,m,I,v,w,A,C)=>{let S,_;const{props:O,shapeFlag:k,transition:M,dirs:F}=f;if(S=f.el=o(f.type,w,O&&O.is,O),k&8?u(S,f.children):k&16&&z(f.children,S,null,I,v,da(f,w),A,C),F&&Dn(f,null,I,"created"),ce(S,f,f.scopeId,A,I),O){for(const fe in O)fe!=="value"&&!Xs(fe)&&i(S,fe,null,O[fe],w,I);"value"in O&&i(S,"value",null,O.value,w),(_=O.onVnodeBeforeMount)&&Tt(_,I,f)}F&&Dn(f,null,I,"beforeMount");const ne=cv(v,M);ne?M.beforeEnter(S):M&&!M.persisted&&(S[uv]=!0),s(S,d,m),((_=O&&O.onVnodeMounted)||ne||F)&&Ye(()=>{try{_&&Tt(_,I,f),ne&&M.enter(S),F&&Dn(f,null,I,"mounted")}finally{}},v)},ce=(f,d,m,I,v)=>{if(m&&g(f,m),I)for(let w=0;w<I.length;w++)g(f,I[w]);if(v){let w=v.subTree;if(d===w||rd(w.type)&&(w.ssContent===d||w.ssFallback===d)){const A=v.vnode;ce(f,A,A.scopeId,A.slotScopeIds,v.parent)}}},z=(f,d,m,I,v,w,A,C,S=0)=>{for(let _=S;_<f.length;_++){const O=f[_]=C?jt(f[_]):At(f[_]);b(null,O,d,m,I,v,w,A,C)}},W=(f,d,m,I,v,w,A)=>{const C=d.el=f.el;let{patchFlag:S,dynamicChildren:_,dirs:O}=d;S|=f.patchFlag&16;const k=f.props||de,M=d.props||de;let F;if(m&&Rn(m,!1),(F=M.onVnodeBeforeUpdate)&&Tt(F,m,d,f),O&&Dn(d,f,m,"beforeUpdate"),m&&Rn(m,!0),_&&(!f.dynamicChildren||f.dynamicChildren.length!==_.length)&&(S=0,A=!1,_=null),(k.innerHTML&&M.innerHTML==null||k.textContent&&M.textContent==null)&&u(C,""),_?Ie(f.dynamicChildren,_,C,m,I,da(d,v),w):A||pe(f,d,C,null,m,I,da(d,v),w,!1),S>0){if(S&16)ut(C,k,M,m,v);else if(S&2&&k.class!==M.class&&i(C,"class",null,M.class,v),S&4&&i(C,"style",k.style,M.style,v),S&8){const ne=d.dynamicProps;for(let fe=0;fe<ne.length;fe++){const ue=ne[fe],Ce=k[ue],Le=M[ue];(Le!==Ce||ue==="value")&&i(C,ue,Ce,Le,v,m)}}S&1&&f.children!==d.children&&u(C,d.children)}else!A&&_==null&&ut(C,k,M,m,v);((F=M.onVnodeUpdated)||O)&&Ye(()=>{F&&Tt(F,m,d,f),O&&Dn(d,f,m,"updated")},I)},Ie=(f,d,m,I,v,w,A)=>{for(let C=0;C<d.length;C++){const S=f[C],_=d[C],O=S.el||rr(S),k=O&&(S.type===ve||!$s(S,_)||S.shapeFlag&198)?h(O):m;b(S,_,k,null,I,v,w,A,!0)}},ut=(f,d,m,I,v)=>{if(d!==m){if(d!==de)for(const w in d)!Xs(w)&&!(w in m)&&i(f,w,d[w],null,v,I);for(const w in m){if(Xs(w))continue;const A=m[w],C=d[w];A!==C&&w!=="value"&&i(f,w,C,A,v,I)}"value"in m&&i(f,"value",d.value,m.value,v)}},Et=(f,d,m,I,v,w,A,C,S)=>{const _=d.el=f?f.el:a(""),O=d.anchor=f?f.anchor:a("");let{patchFlag:k,dynamicChildren:M,slotScopeIds:F}=d;F&&(C=C?C.concat(F):F),f==null?(s(_,m,I),s(O,m,I),z(d.children||[],m,O,v,w,A,C,S)):k>0&&k&64&&M&&f.dynamicChildren&&f.dynamicChildren.length===M.length?(Ie(f.dynamicChildren,M,m,v,w,A,C),(d.key!=null||v&&d===v.subTree)&&nd(f,d,!0)):pe(f,d,m,O,v,w,A,C,S)},rn=(f,d,m,I,v,w,A,C,S)=>{d.slotScopeIds=C,f==null?d.shapeFlag&512?v.ctx.activate(d,m,I,A,S):Ms(d,m,I,v,w,A,S):ri(f,d,S)},Ms=(f,d,m,I,v,w,A)=>{const C=f.component=yv(f,I,v);if(Fc(f)&&(C.ctx.renderer=Us),vv(C,!1,A),C.asyncDep){if(v&&v.registerDep(C,Se,A,w),!f.el){const S=C.subTree=it(ft);V(null,S,d,m),f.placeholder=S.el}}else Se(C,f,d,m,v,w,A)},ri=(f,d,m)=>{const I=d.component=f.component;if(Jy(f,d,m))if(I.asyncDep&&!I.asyncResolved){d.el=f.el,d.placeholder=f.placeholder,X(I,d,m);return}else I.next=d,I.update();else d.el=f.el,d.placeholder=f.placeholder,I.vnode=d},Se=(f,d,m,I,v,w,A)=>{const C=()=>{if(f.isMounted){let{next:k,bu:M,u:F,parent:ne,vnode:fe}=f;{const It=sd(f);if(It){k&&(k.el=fe.el,X(f,k,A)),It.asyncDep.then(()=>{const Ft=()=>{f.job.flags&8||(v&&v.pendingBranch?Ye(Ft,v):_())};Ft.flags=48,Ye(Ft,v)});return}}let ue=k,Ce;Rn(f,!1),k?(k.el=fe.el,X(f,k,A)):k=fe,M&&wi(M),(Ce=k.props&&k.props.onVnodeBeforeUpdate)&&Tt(Ce,ne,k,fe),Rn(f,!0);const Le=du(f),pt=f.subTree;f.subTree=Le,b(pt,Le,h(pt.el||rr(pt)),oi(pt),f,v,w),k.el=Le.el,ue===null&&Zy(f,Le.el),F&&Ye(F,v),(Ce=k.props&&k.props.onVnodeUpdated)&&Ye(()=>Tt(Ce,ne,k,fe),v)}else{let k;const{el:M,props:F}=d,{bm:ne,m:fe,parent:ue,root:Ce,type:Le}=f,pt=ls(d);Rn(f,!1),ne&&wi(ne),!pt&&(k=F&&F.onVnodeBeforeMount)&&Tt(k,ue,d),Rn(f,!0);{Ce.ce&&Ce.ce._hasShadowRoot()&&Ce.ce._injectChildStyle(Le,f.parent?f.parent.type:void 0);const It=f.subTree=du(f);b(null,It,m,I,f,v,w),d.el=It.el}if(fe&&Ye(fe,v),!pt&&(k=F&&F.onVnodeMounted)){const It=d;Ye(()=>Tt(k,ue,It),v)}(d.shapeFlag&256||ue&&ls(ue.vnode)&&ue.vnode.shapeFlag&256)&&f.a&&Ye(f.a,v),f.isMounted=!0,d=m=I=null}};f.scope.on();const S=f.effect=new df(C);f.scope.off();const _=f.update=S.run.bind(S),O=f.job=S.runIfDirty.bind(S);O.i=f,O.id=f.uid,S.scheduler=()=>Uc(O),Rn(f,!0),_()},X=(f,d,m)=>{d.component=f;const I=f.vnode.props;f.vnode=d,f.next=null,tv(f,d.props,I,m),iv(f,d.children,m),Pt(),Of(f),Mt()},pe=(f,d,m,I,v,w,A,C,S=!1)=>{const _=f&&f.children,O=f?f.shapeFlag:0,k=d.children,{patchFlag:M,shapeFlag:F}=d;if(M>0){if(M&128){ii(_,k,m,I,v,w,A,C,S);return}else if(M&256){An(_,k,m,I,v,w,A,C,S);return}}F&8?(O&16&&Ls(_,v,w),k!==_&&u(m,k)):O&16?F&16?ii(_,k,m,I,v,w,A,C,S):Ls(_,v,w,!0):(O&8&&u(m,""),F&16&&z(k,m,I,v,w,A,C,S))},An=(f,d,m,I,v,w,A,C,S)=>{f=f||Mn,d=d||Mn;const _=f.length,O=d.length,k=Math.min(_,O);let M;for(M=0;M<k;M++){const F=d[M]=S?jt(d[M]):At(d[M]);b(f[M],F,m,null,v,w,A,C,S)}_>O?Ls(f,v,w,!0,!1,k):z(d,m,I,v,w,A,C,S,k)},ii=(f,d,m,I,v,w,A,C,S)=>{let _=0;const O=d.length;let k=f.length-1,M=O-1;for(;_<=k&&_<=M;){const F=f[_],ne=d[_]=S?jt(d[_]):At(d[_]);if($s(F,ne))b(F,ne,m,null,v,w,A,C,S);else break;_++}for(;_<=k&&_<=M;){const F=f[k],ne=d[M]=S?jt(d[M]):At(d[M]);if($s(F,ne))b(F,ne,m,null,v,w,A,C,S);else break;k--,M--}if(_>k){if(_<=M){const F=M+1,ne=F<O?d[F].el:I;for(;_<=M;)b(null,d[_]=S?jt(d[_]):At(d[_]),m,ne,v,w,A,C,S),_++}}else if(_>M)for(;_<=k;)dt(f[_],v,w,!0),_++;else{const F=_,ne=_,fe=new Map;for(_=ne;_<=M;_++){const st=d[_]=S?jt(d[_]):At(d[_]);st.key!=null&&fe.set(st.key,_)}let ue,Ce=0;const Le=M-ne+1;let pt=!1,It=0;const Ft=new Array(Le);for(_=0;_<Le;_++)Ft[_]=0;for(_=F;_<=k;_++){const st=f[_];if(Ce>=Le){dt(st,v,w,!0);continue}let bt;if(st.key!=null)bt=fe.get(st.key);else for(ue=ne;ue<=M;ue++)if(Ft[ue-ne]===0&&$s(st,d[ue])){bt=ue;break}bt===void 0?dt(st,v,w,!0):(Ft[bt-ne]=_+1,bt>=It?It=bt:pt=!0,b(st,d[bt],m,null,v,w,A,C,S),Ce++)}const Yl=pt?lv(Ft):Mn;for(ue=Yl.length-1,_=Le-1;_>=0;_--){const st=ne+_,bt=d[st],Xl=d[st+1],Jl=st+1<O?Xl.el||rr(Xl):I;Ft[_]===0?b(null,bt,m,Jl,v,w,A,C,S):pt&&(ue<0||_!==Yl[ue]?kn(bt,m,Jl,2):ue--)}}},kn=(f,d,m,I,v=null)=>{const{el:w,type:A,transition:C,children:S,shapeFlag:_}=f;if(_&6){kn(f.component.subTree,d,m,I);return}if(_&128){f.suspense.move(d,m,I);return}if(_&64){A.move(f,d,m,Us);return}if(A===ve){s(w,d,m);for(let k=0;k<S.length;k++)kn(S[k],d,m,I);s(f.anchor,d,m);return}if(A===pa){Q(f,d,m);return}if(I!==2&&_&1&&C)if(I===0)C.persisted&&!w[ha]?s(w,d,m):(C.beforeEnter(w),s(w,d,m),Ye(()=>C.enter(w),v));else{const{leave:k,delayLeave:M,afterLeave:F}=C,ne=()=>{f.ctx.isUnmounted?r(w):s(w,d,m)},fe=()=>{const ue=w._isLeaving||!!w[ha];w._isLeaving&&w[ha](!0),C.persisted&&!ue?ne():k(w,()=>{ne(),F&&F()})};M?M(w,ne,fe):fe()}else s(w,d,m)},dt=(f,d,m,I=!1,v=!1)=>{const{type:w,props:A,ref:C,children:S,dynamicChildren:_,shapeFlag:O,patchFlag:k,dirs:M,cacheIndex:F,memo:ne}=f;if((k===-2||_&&_.hasOnce)&&(v=!1),C!=null&&(Pt(),nr(C,null,m,f,!0),Mt()),F!=null&&(!f.ctx||f.ctx===d)&&(d.renderCache[F]=void 0),O&256&&d.ctx.deactivate(f))return;const fe=O&1&&M,ue=!ls(f);let Ce;if(ue&&(Ce=A&&A.onVnodeBeforeUnmount)&&Tt(Ce,d,f),O&6)Tm(f.component,m,I);else{if(O&128){f.suspense.unmount(m,I);return}fe&&Dn(f,null,d,"beforeUnmount"),O&64?f.type.remove(f,d,m,Us,I):_&&!_.hasOnce&&(w!==ve||k>0&&k&64)?Ls(_,d,m,!1,!0):(w===ve&&k&384||!v&&O&16)&&Ls(S,d,m),I&&zl(f)}const Le=ne!=null&&F==null;(ue&&(Ce=A&&A.onVnodeUnmounted)||fe||Le)&&Ye(()=>{Ce&&Tt(Ce,d,f),fe&&Dn(f,null,d,"unmounted"),Le&&(f.el=null)},m)},zl=f=>{const{type:d,el:m,anchor:I,transition:v}=f,w=d===ve;if(w&&!v){Gl(m,I);return}if(d===pa){Y(f),v&&!v.persisted&&v.afterLeave&&v.afterLeave();return}const A=w?$a(f):f,C=()=>{w?h(m)&&Gl(m,I):r(m),v&&!v.persisted&&v.afterLeave&&v.afterLeave()};if(A&&A.shapeFlag&1&&v&&!v.persisted){const{leave:S,delayLeave:_}=v,O=A.el,k=()=>S(O,C);_?_(O,C,k):k()}else C()},Gl=(f,d)=>{let m;for(;f!==d;)m=p(f),r(f),f=m;r(d)},Tm=(f,d,m)=>{const{bum:I,scope:v,job:w,subTree:A,um:C,m:S,a:_}=f;mu(S),mu(_),I&&wi(I),v.stop(),w?(w.flags|=8,dt(A,f,d,m)):A&&(A.transition=f.vnode.transition,dt(A,f,d,m)),C&&Ye(C,d);const O=()=>{f.isUnmounted=!0};O.flags=16,Ye(O,d)},Ls=(f,d,m,I=!1,v=!1,w=0)=>{for(let A=w;A<f.length;A++)dt(f[A],d,m,I,v)},oi=f=>{if(f.shapeFlag&6)return oi(f.component.subTree);if(f.shapeFlag&128)return f.suspense.next();const d=p(f.anchor||f.el),m=d&&d[by];return m?p(m):d},Ql=(f,d,m)=>{const I=f&&d._vnode?void 0:f&&f.component?f.component.uid:mv();yy(()=>{f==null?d._vnode&&dt(d._vnode,null,null,!0):b(d._vnode||null,f,d,null,null,null,m),d._vnode=f},I)},Us={p:b,um:dt,m:kn,r:zl,mt:Ms,mc:z,pc:pe,pbc:Ie,n:oi,o:t};return{render:Ql,hydrate:void 0,createApp:Wy(Ql)}}function da({type:t,props:e},n){return n==="svg"&&t==="foreignObject"||n==="mathml"&&t==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:n}function Rn({effect:t,job:e},n){n?(t.flags|=32,e.flags|=4):(t.flags&=-33,e.flags&=-5)}function cv(t,e){return(!t||t&&!t.pendingBranch)&&e&&!e.persisted}function nd(t,e,n=!1){const s=t.children,r=e.children;if(U(s)&&U(r))for(let i=0;i<s.length;i++){const o=s[i];let a=r[i];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=r[i]=jt(r[i]),a.el=o.el),!n&&a.patchFlag!==-2&&nd(o,a)),a.type===bo&&(a.patchFlag===-1&&(a=r[i]=jt(a)),a.el=o.el),a.type===ft&&!a.el&&(a.el=o.el)}}function lv(t){const e=t.slice(),n=[0];let s,r,i,o,a;const c=t.length;for(s=0;s<c;s++){const l=t[s];if(l!==0){if(r=n[n.length-1],t[r]<l){e[s]=r,n.push(s);continue}for(i=0,o=n.length-1;i<o;)a=i+o>>1,t[n[a]]<l?i=a+1:o=a;l<t[n[i]]&&(i>0&&(e[s]=n[i-1]),n[i]=s)}}for(i=n.length,o=n[i-1];i-- >0;)n[i]=o,o=e[o];return n}function sd(t){const e=t.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:sd(e)}function mu(t){if(t)for(let e=0;e<t.length;e++)t[e].flags|=8}function rr(t){if(t.placeholder)return t.placeholder;const e=t.component;if(e)return rr(e.subTree);const n=t.suspense;return n&&n.activeBranch?rr(n.activeBranch):null}const rd=t=>t.__isSuspense,uv=Symbol("_deferredEnter");function hv(t,e){e&&e.pendingBranch?U(t)?e.effects.push(...t):e.effects.push(t):my(t)}const ve=Symbol.for("v-fgt"),bo=Symbol.for("v-txt"),ft=Symbol.for("v-cmt"),pa=Symbol.for("v-stc"),Gt=[];let rt=null;function ie(t=!1){Gt.push(rt=t?null:[])}function Bc(){Gt.pop(),rt=Gt[Gt.length-1]||null}let gr=1;function yu(t,e=!1){gr+=t,t<0&&rt&&e&&(rt.hasOnce=!0)}function id(t){return t.dynamicChildren=gr>0?rt||Mn:null,Bc(),gr>0&&rt&&rt.push(t),t}function we(t,e,n,s,r,i){return id(le(t,e,n,s,r,i,!0))}function un(t,e,n,s,r){return id(it(t,e,n,s,r,!0))}function To(t){return t?t.__v_isVNode===!0:!1}function $s(t,e){return t.type===e.type&&t.key===e.key}const od=({key:t})=>t??null,bi=({ref:t,ref_key:e,ref_for:n})=>(typeof t=="number"&&(t=""+t),t!=null?be(t)||Ee(t)||j(t)?{i:He,r:t,k:e,f:!!n}:t:null);function le(t,e=null,n=null,s=0,r=null,i=t===ve?0:1,o=!1,a=!1){const c={__v_isVNode:!0,__v_skip:!0,type:t,props:e,key:e&&od(e),ref:e&&bi(e),scopeId:Mf,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:i,patchFlag:s,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:He};return a?($i(c,n),i&128&&t.normalize(c)):n&&(c.shapeFlag|=be(n)?8:16),gr>0&&!o&&rt&&(c.patchFlag>0||i&6)&&c.patchFlag!==32&&rt.push(c),c}const it=fv;function fv(t,e=null,n=null,s=0,r=null,i=!1){if((!t||t===Fy)&&(t=ft),To(t)){const a=ms(t,e,!0);return n&&$i(a,n),gr>0&&!i&&rt&&(a.shapeFlag&6?rt[rt.indexOf(t)]=a:rt.push(a)),a.patchFlag=-2,a}if(Iv(t)&&(t=t.__vccOpts),e){e=dv(e);let{class:a,style:c}=e;a&&!be(a)&&(e.class=Ac(a)),he(c)&&(_o(c)&&!U(c)&&(c=Oe({},c)),e.style=As(c))}const o=be(t)?1:rd(t)?128:Eo(t)?64:he(t)?4:j(t)?2:0;return le(t,e,n,s,r,o,i,!0)}function dv(t){return t?_o(t)?Oe({},t):Yf(t)?Oe({},t[hd]||t):t:null}function ms(t,e,n=!1,s=!1){const{props:r,ref:i,patchFlag:o,children:a,transition:c}=t,l=e?pv(r||{},e):r,u={__v_isVNode:!0,__v_skip:!0,type:t.type,props:l,key:l&&od(l),ref:e&&e.ref?n&&i?U(i)?i.concat(bi(e)):[i,bi(e)]:bi(e):i,scopeId:t.scopeId,slotScopeIds:t.slotScopeIds,children:a,target:t.target,targetStart:t.targetStart,targetAnchor:t.targetAnchor,staticCount:t.staticCount,shapeFlag:t.shapeFlag,patchFlag:e&&t.type!==ve?o===-1?16:o|16:o,dynamicProps:t.dynamicProps,dynamicChildren:t.dynamicChildren,appContext:t.appContext,dirs:t.dirs,transition:c,component:t.component,suspense:t.suspense,ssContent:t.ssContent&&ms(t.ssContent),ssFallback:t.ssFallback&&ms(t.ssFallback),placeholder:t.placeholder,el:t.el,anchor:t.anchor,ctx:t.ctx,ce:t.ce,cacheIndex:t.cacheIndex};return c&&s&&tr(u,c.clone(u)),u}function os(t=" ",e=0){return it(bo,null,t,e)}function Vi(t="",e=!1){return e?(ie(),un(ft,null,t)):it(ft,null,t)}function At(t){return t==null||typeof t=="boolean"?it(ft):U(t)?it(ve,null,t.slice()):To(t)?jt(t):it(bo,null,String(t))}function jt(t){return t.el===null&&t.patchFlag!==-1||t.memo?t:ms(t)}function $i(t,e){let n=0;const{shapeFlag:s}=t;if(e==null)e=null;else if(U(e))n=16;else if(typeof e=="object")if(s&65){const r=e.default;r&&(r._c&&(r._d=!1),$i(t,r()),r._c&&(r._d=!0));return}else{n=32;const r=e._;!r&&!Yf(e)?e._ctx=He:r===3&&He&&(He.slots._===1?e._=1:(e._=2,t.patchFlag|=1024))}else if(j(e)){if(s&65){$i(t,{default:e});return}e={default:e,_ctx:He},n=32}else e=String(e),s&64?(n=16,e=[os(e)]):n=8;t.children=e,t.shapeFlag|=n}function pv(...t){const e={};for(let n=0;n<t.length;n++){const s=t[n];for(const r in s)if(r==="class")e.class!==s.class&&(e.class=Ac([e.class,s.class]));else if(r==="style")e.style=As([e.style,s.style]);else if(ho(r)){const i=e[r],o=s[r];o&&i!==o&&!(U(i)&&i.includes(o))?e[r]=i?[].concat(i,o):o:o==null&&i==null&&!fo(r)&&(e[r]=o)}else r!==""&&(e[r]=s[r])}return e}function Tt(t,e,n,s=null){wt(t,e,7,[n,s])}const gv=Hf();let ad=0;function mv(){return ad}function yv(t,e,n){const s=t.type,r=(e?e.appContext:t.appContext)||gv,i={uid:ad++,vnode:t,type:s,parent:e,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new kc(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(r.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Jf(s,r),emitsOptions:Kf(s,r),emit:null,emitted:null,propsDefaults:de,inheritAttrs:s.inheritAttrs,ctx:de,data:de,props:de,attrs:de,slots:de,refs:de,setupState:de,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return i.ctx={_:i},i.root=e?e.root:i,i.emit=Gy.bind(null,i),t.ce&&t.ce(i),i}let Je=null;const cd=()=>Je||He;let Bi,mr;{const t=mo(),e=(n,s)=>{let r;return(r=t[n])||(r=t[n]=[]),r.push(s),i=>{r.length>1?r.forEach(o=>o(i)):r[0](i)}};Bi=e("__VUE_INSTANCE_SETTERS__",n=>Je=n),mr=e("__VUE_SSR_SETTERS__",n=>yr=n)}const Lr=t=>{const e=Je;return Bi(t),t.scope.on(),()=>{t.scope.off(),Bi(e)}},vu=()=>{Je&&Je.scope.off(),Bi(null)};function ld(t){return t.vnode.shapeFlag&4}let yr=!1;function vv(t,e=!1,n=!1){e&&mr(e);const{props:s,children:r}=t.vnode,i=ld(t);ev(t,s,i,e),rv(t,r,n||e);const o=i?_v(t,e):void 0;return e&&mr(!1),o}function _v(t,e){const n=t.type;t.accessCache=Object.create(null),t.proxy=new Proxy(t.ctx,Vy);const{setup:s}=n;if(s){Pt();const r=t.setupContext=s.length>1?Ev(t):null,i=Lr(t),o=Pr(s,t,0,[t.props,r]),a=nf(o);if(Mt(),i(),(a||t.sp)&&!ls(t)&&Vf(t),a){if(o.then(vu,vu),e)return o.then(c=>{mr(!0);try{_u(t,c,e)}finally{mr(!1)}}).catch(c=>{wo(c,t,0,void 0,!0),t.ssrRender=(l,u)=>u("<!---->")});t.asyncDep=o}else _u(t,o)}else ud(t)}function _u(t,e,n){j(e)?t.type.__ssrInlineRender?t.ssrRender=e:t.render=e:he(e)&&(t.setupState=kf(e)),ud(t)}function ud(t,e,n){const s=t.type;t.render||(t.render=s.render||Rt);{const r=Lr(t);Pt();try{$y(t)}finally{Mt(),r()}}}const hd=Symbol(),wv={get(t,e){return Fe(t,"get",""),e===hd?t:t[e]}};function Ev(t){const e=n=>{t.exposed=n||{}};return{attrs:new Proxy(t.attrs,wv),slots:t.slots,emit:t.emit,expose:e}}function So(t){return t.exposed?t.exposeProxy||(t.exposeProxy=new Proxy(kf(Lc(t.exposed)),{get(e,n){if(n in e)return e[n];if(n in sr)return sr[n](t)},has(e,n){return n in e||n in sr}})):t.proxy}function Iv(t){return j(t)&&"__vccOpts"in t}const fd=(t,e)=>hy(t,e,yr),bv="3.5.47";/**
* @vue/runtime-dom v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ka;const wu=typeof window<"u"&&window.trustedTypes;if(wu)try{Ka=wu.createPolicy("vue",{createHTML:t=>t})}catch{}const dd=Ka?t=>Ka.createHTML(t):t=>t,Tv="http://www.w3.org/2000/svg",Sv="http://www.w3.org/1998/Math/MathML",$t=typeof document<"u"?document:null,Eu=$t&&$t.createElement("template"),Cv={insert:(t,e,n)=>{e.insertBefore(t,n||null)},remove:t=>{const e=t.parentNode;e&&e.removeChild(t)},createElement:(t,e,n,s)=>{const r=e==="svg"?$t.createElementNS(Tv,t):e==="mathml"?$t.createElementNS(Sv,t):n?$t.createElement(t,{is:n}):$t.createElement(t);return t==="select"&&s&&s.multiple!=null&&r.setAttribute("multiple",s.multiple),r},createText:t=>$t.createTextNode(t),createComment:t=>$t.createComment(t),setText:(t,e)=>{t.nodeValue=e},setElementText:(t,e)=>{t.textContent=e},parentNode:t=>t.parentNode,nextSibling:t=>t.nextSibling,querySelector:t=>$t.querySelector(t),setScopeId(t,e){t.setAttribute(e,"")},insertStaticContent(t,e,n,s,r,i){const o=n?n.previousSibling:e.lastChild;if(r&&(r===i||r.nextSibling))for(;e.insertBefore(r.cloneNode(!0),n),!(r===i||!(r=r.nextSibling)););else{Eu.innerHTML=dd(s==="svg"?`<svg>${t}</svg>`:s==="mathml"?`<math>${t}</math>`:t);const a=Eu.content;if(s==="svg"||s==="mathml"){const c=a.firstChild;for(;c.firstChild;)a.appendChild(c.firstChild);a.removeChild(c)}e.insertBefore(a,n)}return[o?o.nextSibling:e.firstChild,n?n.previousSibling:e.lastChild]}},Av=Symbol("_vtc");function kv(t,e,n){const s=t[Av];s&&(e=(e?[e,...s]:[...s]).join(" ")),e==null?t.removeAttribute("class"):n?t.setAttribute("class",e):t.className=e}const Iu=Symbol("_vod"),Dv=Symbol("_vsh"),Rv=Symbol(""),Nv=/(?:^|;)\s*display\s*:/;function Ov(t,e,n){const s=t.style,r=be(n);let i=!1;if(n&&!r){if(e)if(be(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();n[a]==null&&Ws(s,a,"")}else for(const o in e)n[o]==null&&Ws(s,o,"");for(const o in n){o==="display"&&(i=!0);const a=n[o];a!=null?Pv(t,o,!be(e)&&e?e[o]:void 0,a)||Ws(s,o,a):Ws(s,o,"")}}else if(r){if(e!==n){const o=s[Rv];o&&(n+=";"+o),s.cssText=n,i=Nv.test(n)}}else e&&t.removeAttribute("style");Iu in t&&((!r||e!==n)&&(t[Iu]=i?s.display:""),t[Dv]&&(s.display="none"))}const ui=/\s*!important$/;function Ws(t,e,n){if(U(n))n.forEach(s=>Ws(t,e,s));else if(n==null&&(n=""),e.startsWith("--"))ui.test(n)?t.setProperty(e,n.replace(ui,""),"important"):t.setProperty(e,n);else{const s=xv(t,e);ui.test(n)?t.setProperty(Xn(s),n.replace(ui,""),"important"):t[s]=n}}const bu=["Webkit","Moz","ms"],ga={};function xv(t,e){const n=ga[e];if(n)return n;let s=mt(e);if(s!=="filter"&&s in t)return ga[e]=s;s=of(s);for(let r=0;r<bu.length;r++){const i=bu[r]+s;if(i in t)return ga[e]=i}return e}function Pv(t,e,n,s){return t.tagName==="TEXTAREA"&&(e==="width"||e==="height")&&be(s)&&n===s}const Tu="http://www.w3.org/1999/xlink";function Su(t,e,n,s,r,i=Mm(e)){s&&e.startsWith("xlink:")?n==null?t.removeAttributeNS(Tu,e.slice(6,e.length)):t.setAttributeNS(Tu,e,n):n==null||i&&!cf(n)?t.removeAttribute(e):t.setAttribute(e,i?"":ot(n)?String(n):n)}function Cu(t,e,n,s,r){if(e==="innerHTML"||e==="textContent"){n!=null&&(t[e]=e==="innerHTML"?dd(n):n);return}const i=t.tagName;if(e==="value"&&i!=="PROGRESS"&&!i.includes("-")){const a=i==="OPTION"?t.getAttribute("value")||"":t.value,c=n==null?t.type==="checkbox"?"on":"":String(n);(a!==c||!("_value"in t))&&(t.value=c),n==null&&t.removeAttribute(e),t._value=n;return}let o=!1;if(n===""||n==null){const a=typeof t[e];a==="boolean"?n=cf(n):n==null&&a==="string"?(n="",o=!0):a==="number"&&(n=0,o=!0)}try{t[e]=n}catch{}o&&t.removeAttribute(r||e)}function Pn(t,e,n,s){t.addEventListener(e,n,s)}function Mv(t,e,n,s){t.removeEventListener(e,n,s)}const Au=Symbol("_vei");function Lv(t,e,n,s,r=null){const i=t[Au]||(t[Au]={}),o=i[e];if(s&&o)o.value=s;else{const[a,c]=Vv(e);if(s){const l=i[e]=jv(s,r);Pn(t,a,l,c)}else o&&(Mv(t,a,o,c),i[e]=void 0)}}const Uv=/(Once|Passive|Capture)$/,Fv=/^on:?(?:Once|Passive|Capture)$/;function Vv(t){let e,n;for(;(n=t.match(Uv))&&!Fv.test(t);)e||(e={}),t=t.slice(0,t.length-n[1].length),e[n[1].toLowerCase()]=!0;return[t[2]===":"?t.slice(3):Xn(t.slice(2)),e]}let ma=0;const $v=Promise.resolve(),Bv=()=>ma||($v.then(()=>ma=0),ma=Date.now());function jv(t,e){const n=s=>{if(!s._vts)s._vts=Date.now();else if(s._vts<=n.attached)return;const r=n.value;if(U(r)){const i=s.stopImmediatePropagation;s.stopImmediatePropagation=()=>{i.call(s),s._stopped=!0};const o=r.slice(),a=[s];for(let c=0;c<o.length&&!s._stopped;c++){const l=o[c];l&&wt(l,e,5,a)}}else wt(r,e,5,[s])};return n.value=t,n.attached=Bv(),n}const ku=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&t.charCodeAt(2)>96&&t.charCodeAt(2)<123,qv=(t,e,n,s,r,i)=>{const o=r==="svg";e==="class"?kv(t,s,o):e==="style"?Ov(t,n,s):ho(e)?fo(e)||Lv(t,e,n,s,i):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):Hv(t,e,s,o))?(Cu(t,e,s),!t.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&Su(t,e,s,o,i,e!=="value")):t._isVueCE&&(Kv(t,e)||t._def.__asyncLoader&&(/[A-Z]/.test(e)||!be(s)))?Cu(t,mt(e),s,i,e):(e==="true-value"?t._trueValue=s:e==="false-value"&&(t._falseValue=s),Su(t,e,s,o))};function Hv(t,e,n,s){if(s)return!!(e==="innerHTML"||e==="textContent"||e in t&&ku(e)&&j(n));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&t.tagName==="IFRAME"||e==="form"||e==="list"&&t.tagName==="INPUT"||e==="type"&&t.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const r=t.tagName;if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE")return!1}return ku(e)&&be(n)?!1:e in t}function Kv(t,e){const n=t._def.props;if(!n)return!1;const s=mt(e);return Array.isArray(n)?n.some(r=>mt(r)===s):Object.keys(n).some(r=>mt(r)===s)}const ji=t=>{const e=t.props["onUpdate:modelValue"]||!1;return U(e)?n=>wi(e,n):e};function Wv(t){t.target.composing=!0}function Du(t){const e=t.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const Ln=Symbol("_assign"),hi=Symbol("_initialValue");function ya(t,e,n){return e&&(t=t.trim()),n&&(t=Cc(t)),t}const zv={created(t,{modifiers:{lazy:e,trim:n,number:s}},r){t.parentNode&&(t.type==="text"?t[hi]=t.defaultValue.replace(/[\r\n]/g,""):t.type==="textarea"&&(t[hi]=t.defaultValue.replace(/\r\n?/g,`
`))),t[Ln]=ji(r);const i=s||r.props&&r.props.type==="number";Pn(t,e?"change":"input",o=>{o.target.composing||t[Ln](ya(t.value,n,i))}),(n||i)&&Pn(t,"change",()=>{t.value=ya(t.value,n,i)}),e||(Pn(t,"compositionstart",Wv),Pn(t,"compositionend",Du),Pn(t,"change",Du))},mounted(t,{value:e,modifiers:{trim:n,number:s}}){const r=e??"",i=t[hi];delete t[hi],i!==void 0&&(t.type==="text"||t.type==="textarea")&&t.value!==i?t[Ln](ya(t.value,n,s)):t.value=r},beforeUpdate(t,{value:e,oldValue:n,modifiers:{lazy:s,trim:r,number:i}},o){if(t[Ln]=ji(o),t.composing)return;const a=(i||t.type==="number")&&!/^0\d/.test(t.value)?Cc(t.value):t.value,c=e??"";if(a===c)return;const l=t.getRootNode();(l instanceof Document||l instanceof ShadowRoot)&&l.activeElement===t&&t.type!=="range"&&(s&&e===n||r&&t.value.trim()===c)||(t.value=c)}},fi={created(t,{value:e},n){t.checked=ps(e,n.props.value),t[Ln]=ji(n),Pn(t,"change",()=>{t[Ln](Gv(t))})},beforeUpdate(t,{value:e,oldValue:n},s){t[Ln]=ji(s),e!==n&&(t.checked=ps(e,s.props.value))}};function Gv(t){return"_value"in t?t._value:t.value}const Qv=Oe({patchProp:qv},Cv);let Ru;function Yv(){return Ru||(Ru=ov(Qv))}const Xv=((...t)=>{const e=Yv().createApp(...t),{mount:n}=e;return e.mount=s=>{const r=Zv(s);if(!r)return;const i=e._component;!j(i)&&!i.render&&!i.template&&(i.template=r.innerHTML),r.nodeType===1&&(r.textContent="");const o=n(r,!1,Jv(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),o},e});function Jv(t){if(t instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&t instanceof MathMLElement)return"mathml"}function Zv(t){return be(t)?document.querySelector(t):t}/*!
 * pinia v3.0.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let pd;const Co=t=>pd=t,gd=Symbol();function Wa(t){return t&&typeof t=="object"&&Object.prototype.toString.call(t)==="[object Object]"&&typeof t.toJSON!="function"}var ir;(function(t){t.direct="direct",t.patchObject="patch object",t.patchFunction="patch function"})(ir||(ir={}));function e_(){const t=hf(!0),e=t.run(()=>sy({}));let n=[],s=[];const r=Lc({install(i){Co(r),r._a=i,i.provide(gd,r),i.config.globalProperties.$pinia=r,s.forEach(o=>n.push(o)),s=[]},use(i){return this._a?n.push(i):s.push(i),this},_p:n,_a:null,_e:t,_s:new Map,state:e});return r}const md=()=>{};function Nu(t,e,n,s=md){t.add(e);const r=()=>{t.delete(e)&&s()};return!n&&Dc()&&ff(r),r}function ss(t,...e){t.forEach(n=>{n(...e)})}const t_=t=>t(),Ou=Symbol(),va=Symbol();function za(t,e){t instanceof Map&&e instanceof Map?e.forEach((n,s)=>t.set(s,n)):t instanceof Set&&e instanceof Set&&e.forEach(t.add,t);for(const n in e){if(!e.hasOwnProperty(n))continue;const s=e[n],r=t[n];Wa(r)&&Wa(s)&&t.hasOwnProperty(n)&&!Ee(s)&&!vt(s)?t[n]=za(r,s):t[n]=s}return t}const n_=Symbol();function s_(t){return!Wa(t)||!Object.prototype.hasOwnProperty.call(t,n_)}const{assign:an}=Object;function r_(t){return!!(Ee(t)&&t.effect)}function i_(t,e,n,s){const{state:r,actions:i,getters:o}=e,a=n.state.value[t];let c;function l(){a||(n.state.value[t]=r?r():{});const u=ay(n.state.value[t]);return an(u,i,Object.keys(o||{}).reduce((h,p)=>(h[p]=Lc(fd(()=>{Co(n);const g=n._s.get(t);return o[p].call(g,g)})),h),{}))}return c=yd(t,l,e,n,s,!0),c}function yd(t,e,n={},s,r,i){let o;const a=an({actions:{}},n),c={deep:!0};let l,u,h=new Set,p=new Set,g;const y=s.state.value[t];!i&&!y&&(s.state.value[t]={});let b;function D(z){let W;l=u=!1,typeof z=="function"?(z(s.state.value[t]),W={type:ir.patchFunction,storeId:t,events:g}):(za(s.state.value[t],z),W={type:ir.patchObject,payload:z,storeId:t,events:g});const Ie=b=Symbol();Rf().then(()=>{b===Ie&&(l=!0)}),u=!0,ss(h,W,s.state.value[t])}const V=i?function(){const{state:W}=n,Ie=W?W():{};this.$patch(ut=>{an(ut,Ie)})}:md;function x(){o.stop(),h.clear(),p.clear(),s._s.delete(t)}const Q=(z,W="")=>{if(Ou in z)return z[va]=W,z;const Ie=function(){Co(s);const ut=Array.from(arguments),Et=new Set,rn=new Set;function Ms(X){Et.add(X)}function ri(X){rn.add(X)}ss(p,{args:ut,name:Ie[va],store:te,after:Ms,onError:ri});let Se;try{Se=z.apply(this&&this.$id===t?this:te,ut)}catch(X){throw ss(rn,X),X}return Se instanceof Promise?Se.then(X=>(ss(Et,X),X)).catch(X=>(ss(rn,X),Promise.reject(X))):(ss(Et,Se),Se)};return Ie[Ou]=!0,Ie[va]=W,Ie},Y={_p:s,$id:t,$onAction:Nu.bind(null,p),$patch:D,$reset:V,$subscribe(z,W={}){const Ie=Nu(h,z,W.detached,()=>ut()),ut=o.run(()=>Ei(()=>s.state.value[t],Et=>{(W.flush==="sync"?u:l)&&z({storeId:t,type:ir.direct,events:g},Et)},an({},c,W)));return Ie},$dispose:x},te=vo(Y);s._s.set(t,te);const ce=(s._a&&s._a.runWithContext||t_)(()=>s._e.run(()=>(o=hf()).run(()=>e({action:Q}))));for(const z in ce){const W=ce[z];if(Ee(W)&&!r_(W)||vt(W))i||(y&&s_(W)&&(Ee(W)?W.value=y[z]:za(W,y[z])),s.state.value[t][z]=W);else if(typeof W=="function"){const Ie=Q(W,z);ce[z]=Ie,a.actions[z]=W}}return an(te,ce),an(ee(te),ce),Object.defineProperty(te,"$state",{get:()=>s.state.value[t],set:z=>{D(W=>{an(W,z)})}}),s._p.forEach(z=>{an(te,o.run(()=>z({store:te,app:s._a,pinia:s,options:a})))}),y&&i&&n.hydrate&&n.hydrate(te.$state,y),l=!0,u=!0,te}/*! #__NO_SIDE_EFFECTS__ */function o_(t,e,n){let s;const r=typeof e=="function";s=r?n:e;function i(o,a){const c=_y();return o=o||(c?er(gd,null):null),o&&Co(o),o=pd,o._s.has(t)||(r?yd(t,e,s,o):i_(t,s,o)),o._s.get(t)}return i.$id=t,i}function a_(t,e){if(t==null)return;let n=t;for(let s=0;s<e.length;s++){if(n===void 0||n[e[s]]===void 0)return;if(n===null||n[e[s]]===null)return null;n=n[e[s]]}return n}function jc(t,e,n){if(n.length===0)return e;const s=n[0];return n.length>1&&(e=jc(typeof t!="object"||t===null||!Object.prototype.hasOwnProperty.call(t,s)?Number.isInteger(Number(n[1]))?[]:{}:t[s],e,Array.prototype.slice.call(n,1))),Number.isInteger(Number(s))&&Array.isArray(t)?t.slice()[s]:Object.assign({},t,{[s]:e})}function vd(t,e){if(t==null||e.length===0)return t;if(e.length===1){if(t==null)return t;if(Number.isInteger(e[0])&&Array.isArray(t))return Array.prototype.slice.call(t,0).splice(e[0],1);const n={};for(const s in t)n[s]=t[s];return delete n[e[0]],n}if(t[e[0]]==null){if(Number.isInteger(e[0])&&Array.isArray(t))return Array.prototype.concat.call([],t);const n={};for(const s in t)n[s]=t[s];return n}return jc(t,vd(t[e[0]],Array.prototype.slice.call(e,1)),[e[0]])}function _d(t,e){return e.map(n=>n.split(".")).map(n=>[n,a_(t,n)]).filter(n=>n[1]!==void 0).reduce((n,s)=>jc(n,s[1],s[0]),{})}function wd(t,e){return e.map(n=>n.split(".")).reduce((n,s)=>vd(n,s),t)}function xu(t,{storage:e,serializer:n,key:s,debug:r,pick:i,omit:o,beforeHydrate:a,afterHydrate:c},l,u=!0){try{u&&(a==null||a(l));const h=e.getItem(s);if(h){const p=n.deserialize(h),g=i?_d(p,i):p,y=o?wd(g,o):g;t.$patch(y)}u&&(c==null||c(l))}catch(h){r&&console.error("[pinia-plugin-persistedstate]",h)}}function Pu(t,{storage:e,serializer:n,key:s,debug:r,pick:i,omit:o}){try{const a=i?_d(t,i):t,c=o?wd(a,o):a,l=n.serialize(c);e.setItem(s,l)}catch(a){r&&console.error("[pinia-plugin-persistedstate]",a)}}function c_(t,e){return typeof t=="function"?t(e):typeof t=="string"?t:e}function l_(t,e,n){const{pinia:s,store:r,options:{persist:i=n}}=t;if(!i)return;// v8 ignore if -- @preserve
if(!(r.$id in s.state.value)){const a=s._s.get(r.$id.replace("__hot:",""));a&&Promise.resolve().then(()=>a.$persist());return}const o=(Array.isArray(i)?i:i===!0?[{}]:[i]).map(e);r.$hydrate=({runHooks:a=!0}={})=>{o.forEach(c=>{xu(r,c,t,a)})},r.$persist=()=>{o.forEach(a=>{Pu(r.$state,a)})},o.forEach(a=>{xu(r,a,t),r.$subscribe((c,l)=>Pu(l,a),{detached:!0})})}function u_(t={}){return function(e){l_(e,n=>{const s=c_(n.key,e.store.$id);return{key:(t.key?t.key:r=>r)(s),debug:n.debug??t.debug??!1,serializer:n.serializer??t.serializer??{serialize:r=>JSON.stringify(r),deserialize:r=>JSON.parse(r)},storage:n.storage??t.storage??window.localStorage,beforeHydrate:n.beforeHydrate??t.beforeHydrate,afterHydrate:n.afterHydrate??t.afterHydrate,pick:n.pick,omit:n.omit}},t.auto??!1)}}var h_=u_();const Jn=(t,e)=>{const n=t.__vccOpts||t;for(const[s,r]of e)n[s]=r;return n},f_={},d_={class:"carafe"};function p_(t,e){return ie(),we("div",d_,[Ii(t.$slots,"top",{},void 0,!0),Ii(t.$slots,"mid",{},void 0,!0),Ii(t.$slots,"bottom",{},void 0,!0)])}const g_=Jn(f_,[["render",p_],["__scopeId","data-v-8709b092"]]),m_={},y_={class:"mug"};function v_(t,e){return ie(),we("div",y_,[Ii(t.$slots,"default")])}const __=Jn(m_,[["render",v_]]),Mu=["Hot","Cold"];var Lu={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ed=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let r=t.charCodeAt(s);r<128?e[n++]=r:r<2048?(e[n++]=r>>6|192,e[n++]=r&63|128):(r&64512)===55296&&s+1<t.length&&(t.charCodeAt(s+1)&64512)===56320?(r=65536+((r&1023)<<10)+(t.charCodeAt(++s)&1023),e[n++]=r>>18|240,e[n++]=r>>12&63|128,e[n++]=r>>6&63|128,e[n++]=r&63|128):(e[n++]=r>>12|224,e[n++]=r>>6&63|128,e[n++]=r&63|128)}return e},w_=function(t){const e=[];let n=0,s=0;for(;n<t.length;){const r=t[n++];if(r<128)e[s++]=String.fromCharCode(r);else if(r>191&&r<224){const i=t[n++];e[s++]=String.fromCharCode((r&31)<<6|i&63)}else if(r>239&&r<365){const i=t[n++],o=t[n++],a=t[n++],c=((r&7)<<18|(i&63)<<12|(o&63)<<6|a&63)-65536;e[s++]=String.fromCharCode(55296+(c>>10)),e[s++]=String.fromCharCode(56320+(c&1023))}else{const i=t[n++],o=t[n++];e[s++]=String.fromCharCode((r&15)<<12|(i&63)<<6|o&63)}}return e.join("")},Id={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let r=0;r<t.length;r+=3){const i=t[r],o=r+1<t.length,a=o?t[r+1]:0,c=r+2<t.length,l=c?t[r+2]:0,u=i>>2,h=(i&3)<<4|a>>4;let p=(a&15)<<2|l>>6,g=l&63;c||(g=64,o||(p=64)),s.push(n[u],n[h],n[p],n[g])}return s.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(Ed(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):w_(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let r=0;r<t.length;){const i=n[t.charAt(r++)],a=r<t.length?n[t.charAt(r)]:0;++r;const l=r<t.length?n[t.charAt(r)]:64;++r;const h=r<t.length?n[t.charAt(r)]:64;if(++r,i==null||a==null||l==null||h==null)throw Error();const p=i<<2|a>>4;if(s.push(p),l!==64){const g=a<<4&240|l>>2;if(s.push(g),h!==64){const y=l<<6&192|h;s.push(y)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}},E_=function(t){const e=Ed(t);return Id.encodeByteArray(e,!0)},qi=function(t){return E_(t).replace(/\./g,"")},bd=function(t){try{return Id.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ze(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function I_(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(ze())}function b_(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function T_(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function S_(){const t=ze();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function C_(){return typeof indexedDB=="object"}function A_(){return new Promise((t,e)=>{try{let n=!0;const s="validate-browser-context-for-indexeddb-analytics-module",r=self.indexedDB.open(s);r.onsuccess=()=>{r.result.close(),n||self.indexedDB.deleteDatabase(s),t(!0)},r.onupgradeneeded=()=>{n=!1},r.onerror=()=>{var i;e(((i=r.error)===null||i===void 0?void 0:i.message)||"")}}catch(n){e(n)}})}function k_(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const D_=()=>k_().__FIREBASE_DEFAULTS__,R_=()=>{if(typeof process>"u"||typeof Lu>"u")return;const t=Lu.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},N_=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&bd(t[1]);return e&&JSON.parse(e)},qc=()=>{try{return D_()||R_()||N_()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},Td=t=>{var e,n;return(n=(e=qc())===null||e===void 0?void 0:e.emulatorHosts)===null||n===void 0?void 0:n[t]},O_=t=>{const e=Td(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),s]:[e.substring(0,n),s]},x_=()=>{var t;return(t=qc())===null||t===void 0?void 0:t.config},Sd=t=>{var e;return(e=qc())===null||e===void 0?void 0:e[`_${t}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class P_{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,s)=>{n?this.reject(n):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,s))}}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function M_(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},s=e||"demo-project",r=t.iat||0,i=t.sub||t.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${s}`,aud:s,iat:r,exp:r+3600,auth_time:r,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}}},t);return[qi(JSON.stringify(n)),qi(JSON.stringify(o)),""].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const L_="FirebaseError";class sn extends Error{constructor(e,n,s){super(n),this.code=e,this.customData=s,this.name=L_,Object.setPrototypeOf(this,sn.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Ur.prototype.create)}}class Ur{constructor(e,n,s){this.service=e,this.serviceName=n,this.errors=s}create(e,...n){const s=n[0]||{},r=`${this.service}/${e}`,i=this.errors[e],o=i?U_(i,s):"Error",a=`${this.serviceName}: ${o} (${r}).`;return new sn(r,a,s)}}function U_(t,e){return t.replace(F_,(n,s)=>{const r=e[s];return r!=null?String(r):`<${s}?>`})}const F_=/\{\$([^}]+)}/g;function V_(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function Hi(t,e){if(t===e)return!0;const n=Object.keys(t),s=Object.keys(e);for(const r of n){if(!s.includes(r))return!1;const i=t[r],o=e[r];if(Uu(i)&&Uu(o)){if(!Hi(i,o))return!1}else if(i!==o)return!1}for(const r of s)if(!n.includes(r))return!1;return!0}function Uu(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fr(t){const e=[];for(const[n,s]of Object.entries(t))Array.isArray(s)?s.forEach(r=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(r))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}function $_(t,e){const n=new B_(t,e);return n.subscribe.bind(n)}class B_{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,s){let r;if(e===void 0&&n===void 0&&s===void 0)throw new Error("Missing Observer.");j_(e,["next","error","complete"])?r=e:r={next:e,error:n,complete:s},r.next===void 0&&(r.next=_a),r.error===void 0&&(r.error=_a),r.complete===void 0&&(r.complete=_a);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?r.error(this.finalError):r.complete()}catch{}}),this.observers.push(r),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function j_(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function _a(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ct(t){return t&&t._delegate?t._delegate:t}class Wn{constructor(e,n,s){this.name=e,this.instanceFactory=n,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xn="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class q_{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const s=new P_;if(this.instancesDeferred.set(n,s),this.isInitialized(n)||this.shouldAutoInitialize())try{const r=this.getOrInitializeService({instanceIdentifier:n});r&&s.resolve(r)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){var n;const s=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),r=(n=e==null?void 0:e.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(s)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:s})}catch(i){if(r)return null;throw i}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(K_(e))try{this.getOrInitializeService({instanceIdentifier:xn})}catch{}for(const[n,s]of this.instancesDeferred.entries()){const r=this.normalizeInstanceIdentifier(n);try{const i=this.getOrInitializeService({instanceIdentifier:r});s.resolve(i)}catch{}}}}clearInstance(e=xn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=xn){return this.instances.has(e)}getOptions(e=xn){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const r=this.getOrInitializeService({instanceIdentifier:s,options:n});for(const[i,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(i);s===a&&o.resolve(r)}return r}onInit(e,n){var s;const r=this.normalizeInstanceIdentifier(n),i=(s=this.onInitCallbacks.get(r))!==null&&s!==void 0?s:new Set;i.add(e),this.onInitCallbacks.set(r,i);const o=this.instances.get(r);return o&&e(o,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,n){const s=this.onInitCallbacks.get(n);if(s)for(const r of s)try{r(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:H_(e),options:n}),this.instances.set(e,s),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=xn){return this.component?this.component.multipleInstances?e:xn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function H_(t){return t===xn?void 0:t}function K_(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class W_{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new q_(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var oe;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(oe||(oe={}));const z_={debug:oe.DEBUG,verbose:oe.VERBOSE,info:oe.INFO,warn:oe.WARN,error:oe.ERROR,silent:oe.SILENT},G_=oe.INFO,Q_={[oe.DEBUG]:"log",[oe.VERBOSE]:"log",[oe.INFO]:"info",[oe.WARN]:"warn",[oe.ERROR]:"error"},Y_=(t,e,...n)=>{if(e<t.logLevel)return;const s=new Date().toISOString(),r=Q_[e];if(r)console[r](`[${s}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Hc{constructor(e){this.name=e,this._logLevel=G_,this._logHandler=Y_,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in oe))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?z_[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,oe.DEBUG,...e),this._logHandler(this,oe.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,oe.VERBOSE,...e),this._logHandler(this,oe.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,oe.INFO,...e),this._logHandler(this,oe.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,oe.WARN,...e),this._logHandler(this,oe.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,oe.ERROR,...e),this._logHandler(this,oe.ERROR,...e)}}const X_=(t,e)=>e.some(n=>t instanceof n);let Fu,Vu;function J_(){return Fu||(Fu=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Z_(){return Vu||(Vu=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Cd=new WeakMap,Ga=new WeakMap,Ad=new WeakMap,wa=new WeakMap,Kc=new WeakMap;function ew(t){const e=new Promise((n,s)=>{const r=()=>{t.removeEventListener("success",i),t.removeEventListener("error",o)},i=()=>{n(gn(t.result)),r()},o=()=>{s(t.error),r()};t.addEventListener("success",i),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&Cd.set(n,t)}).catch(()=>{}),Kc.set(e,t),e}function tw(t){if(Ga.has(t))return;const e=new Promise((n,s)=>{const r=()=>{t.removeEventListener("complete",i),t.removeEventListener("error",o),t.removeEventListener("abort",o)},i=()=>{n(),r()},o=()=>{s(t.error||new DOMException("AbortError","AbortError")),r()};t.addEventListener("complete",i),t.addEventListener("error",o),t.addEventListener("abort",o)});Ga.set(t,e)}let Qa={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return Ga.get(t);if(e==="objectStoreNames")return t.objectStoreNames||Ad.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return gn(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function nw(t){Qa=t(Qa)}function sw(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const s=t.call(Ea(this),e,...n);return Ad.set(s,e.sort?e.sort():[e]),gn(s)}:Z_().includes(t)?function(...e){return t.apply(Ea(this),e),gn(Cd.get(this))}:function(...e){return gn(t.apply(Ea(this),e))}}function rw(t){return typeof t=="function"?sw(t):(t instanceof IDBTransaction&&tw(t),X_(t,J_())?new Proxy(t,Qa):t)}function gn(t){if(t instanceof IDBRequest)return ew(t);if(wa.has(t))return wa.get(t);const e=rw(t);return e!==t&&(wa.set(t,e),Kc.set(e,t)),e}const Ea=t=>Kc.get(t);function iw(t,e,{blocked:n,upgrade:s,blocking:r,terminated:i}={}){const o=indexedDB.open(t,e),a=gn(o);return s&&o.addEventListener("upgradeneeded",c=>{s(gn(o.result),c.oldVersion,c.newVersion,gn(o.transaction))}),n&&o.addEventListener("blocked",()=>n()),a.then(c=>{i&&c.addEventListener("close",()=>i()),r&&c.addEventListener("versionchange",()=>r())}).catch(()=>{}),a}const ow=["get","getKey","getAll","getAllKeys","count"],aw=["put","add","delete","clear"],Ia=new Map;function $u(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Ia.get(e))return Ia.get(e);const n=e.replace(/FromIndex$/,""),s=e!==n,r=aw.includes(n);if(!(n in(s?IDBIndex:IDBObjectStore).prototype)||!(r||ow.includes(n)))return;const i=async function(o,...a){const c=this.transaction(o,r?"readwrite":"readonly");let l=c.store;return s&&(l=l.index(a.shift())),(await Promise.all([l[n](...a),r&&c.done]))[0]};return Ia.set(e,i),i}nw(t=>({...t,get:(e,n,s)=>$u(e,n)||t.get(e,n,s),has:(e,n)=>!!$u(e,n)||t.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cw{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(lw(n)){const s=n.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(n=>n).join(" ")}}function lw(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Ya="@firebase/app",Bu="0.8.4";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zn=new Hc("@firebase/app"),uw="@firebase/app-compat",hw="@firebase/analytics-compat",fw="@firebase/analytics",dw="@firebase/app-check-compat",pw="@firebase/app-check",gw="@firebase/auth",mw="@firebase/auth-compat",yw="@firebase/database",vw="@firebase/database-compat",_w="@firebase/functions",ww="@firebase/functions-compat",Ew="@firebase/installations",Iw="@firebase/installations-compat",bw="@firebase/messaging",Tw="@firebase/messaging-compat",Sw="@firebase/performance",Cw="@firebase/performance-compat",Aw="@firebase/remote-config",kw="@firebase/remote-config-compat",Dw="@firebase/storage",Rw="@firebase/storage-compat",Nw="@firebase/firestore",Ow="@firebase/firestore-compat",xw="firebase",Pw="9.14.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xa="[DEFAULT]",Mw={[Ya]:"fire-core",[uw]:"fire-core-compat",[fw]:"fire-analytics",[hw]:"fire-analytics-compat",[pw]:"fire-app-check",[dw]:"fire-app-check-compat",[gw]:"fire-auth",[mw]:"fire-auth-compat",[yw]:"fire-rtdb",[vw]:"fire-rtdb-compat",[_w]:"fire-fn",[ww]:"fire-fn-compat",[Ew]:"fire-iid",[Iw]:"fire-iid-compat",[bw]:"fire-fcm",[Tw]:"fire-fcm-compat",[Sw]:"fire-perf",[Cw]:"fire-perf-compat",[Aw]:"fire-rc",[kw]:"fire-rc-compat",[Dw]:"fire-gcs",[Rw]:"fire-gcs-compat",[Nw]:"fire-fst",[Ow]:"fire-fst-compat","fire-js":"fire-js",[xw]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ki=new Map,Ja=new Map;function Lw(t,e){try{t.container.addComponent(e)}catch(n){zn.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function ys(t){const e=t.name;if(Ja.has(e))return zn.debug(`There were multiple attempts to register component ${e}.`),!1;Ja.set(e,t);for(const n of Ki.values())Lw(n,t);return!0}function Wc(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Uw={"no-app":"No Firebase App '{$appName}' has been created - call Firebase App.initializeApp()","bad-app-name":"Illegal App name: '{$appName}","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."},mn=new Ur("app","Firebase",Uw);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fw{constructor(e,n,s){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new Wn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw mn.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vr=Pw;function kd(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const s=Object.assign({name:Xa,automaticDataCollectionEnabled:!1},e),r=s.name;if(typeof r!="string"||!r)throw mn.create("bad-app-name",{appName:String(r)});if(n||(n=x_()),!n)throw mn.create("no-options");const i=Ki.get(r);if(i){if(Hi(n,i.options)&&Hi(s,i.config))return i;throw mn.create("duplicate-app",{appName:r})}const o=new W_(r);for(const c of Ja.values())o.addComponent(c);const a=new Fw(n,s,o);return Ki.set(r,a),a}function Dd(t=Xa){const e=Ki.get(t);if(!e&&t===Xa)return kd();if(!e)throw mn.create("no-app",{appName:t});return e}function yn(t,e,n){var s;let r=(s=Mw[t])!==null&&s!==void 0?s:t;n&&(r+=`-${n}`);const i=r.match(/\s|\//),o=e.match(/\s|\//);if(i||o){const a=[`Unable to register library "${r}" with version "${e}":`];i&&a.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&o&&a.push("and"),o&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),zn.warn(a.join(" "));return}ys(new Wn(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vw="firebase-heartbeat-database",$w=1,vr="firebase-heartbeat-store";let ba=null;function Rd(){return ba||(ba=iw(Vw,$w,{upgrade:(t,e)=>{switch(e){case 0:t.createObjectStore(vr)}}}).catch(t=>{throw mn.create("idb-open",{originalErrorMessage:t.message})})),ba}async function Bw(t){var e;try{return(await Rd()).transaction(vr).objectStore(vr).get(Nd(t))}catch(n){if(n instanceof sn)zn.warn(n.message);else{const s=mn.create("idb-get",{originalErrorMessage:(e=n)===null||e===void 0?void 0:e.message});zn.warn(s.message)}}}async function ju(t,e){var n;try{const r=(await Rd()).transaction(vr,"readwrite");return await r.objectStore(vr).put(e,Nd(t)),r.done}catch(s){if(s instanceof sn)zn.warn(s.message);else{const r=mn.create("idb-set",{originalErrorMessage:(n=s)===null||n===void 0?void 0:n.message});zn.warn(r.message)}}}function Nd(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jw=1024,qw=720*60*60*1e3;class Hw{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new Ww(n),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){const n=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=qu();if(this._heartbeatsCache===null&&(this._heartbeatsCache=await this._heartbeatsCachePromise),!(this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(r=>r.date===s)))return this._heartbeatsCache.heartbeats.push({date:s,agent:n}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(r=>{const i=new Date(r.date).valueOf();return Date.now()-i<=qw}),this._storage.overwrite(this._heartbeatsCache)}async getHeartbeatsHeader(){if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache===null||this._heartbeatsCache.heartbeats.length===0)return"";const e=qu(),{heartbeatsToSend:n,unsentEntries:s}=Kw(this._heartbeatsCache.heartbeats),r=qi(JSON.stringify({version:2,heartbeats:n}));return this._heartbeatsCache.lastSentHeartbeatDate=e,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}}function qu(){return new Date().toISOString().substring(0,10)}function Kw(t,e=jw){const n=[];let s=t.slice();for(const r of t){const i=n.find(o=>o.agent===r.agent);if(i){if(i.dates.push(r.date),Hu(n)>e){i.dates.pop();break}}else if(n.push({agent:r.agent,dates:[r.date]}),Hu(n)>e){n.pop();break}s=s.slice(1)}return{heartbeatsToSend:n,unsentEntries:s}}class Ww{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return C_()?A_().then(()=>!0).catch(()=>!1):!1}async read(){return await this._canUseIndexedDBPromise?await Bw(this.app)||{heartbeats:[]}:{heartbeats:[]}}async overwrite(e){var n;if(await this._canUseIndexedDBPromise){const r=await this.read();return ju(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var n;if(await this._canUseIndexedDBPromise){const r=await this.read();return ju(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function Hu(t){return qi(JSON.stringify({version:2,heartbeats:t})).length}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zw(t){ys(new Wn("platform-logger",e=>new cw(e),"PRIVATE")),ys(new Wn("heartbeat",e=>new Hw(e),"PRIVATE")),yn(Ya,Bu,t),yn(Ya,Bu,"esm2017"),yn("fire-js","")}zw("");var Gw=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},N,zc=zc||{},B=Gw||self;function Wi(){}function Ao(t){var e=typeof t;return e=e!="object"?e:t?Array.isArray(t)?"array":e:"null",e=="array"||e=="object"&&typeof t.length=="number"}function ko(t){var e=typeof t;return e=="object"&&t!=null||e=="function"}function Qw(t,e,n){return t.call.apply(t.bind,arguments)}function Yw(t,e,n){if(!t)throw Error();if(2<arguments.length){var s=Array.prototype.slice.call(arguments,2);return function(){var r=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(r,s),t.apply(e,r)}}return function(){return t.apply(e,arguments)}}function Ke(t,e,n){return Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?Ke=Qw:Ke=Yw,Ke.apply(null,arguments)}function di(t,e){var n=Array.prototype.slice.call(arguments,1);return function(){var s=n.slice();return s.push.apply(s,arguments),t.apply(this,s)}}function Be(t,e){function n(){}n.prototype=e.prototype,t.X=e.prototype,t.prototype=new n,t.prototype.constructor=t,t.Wb=function(s,r,i){for(var o=Array(arguments.length-2),a=2;a<arguments.length;a++)o[a-2]=arguments[a];return e.prototype[r].apply(s,o)}}function Sn(){this.s=this.s,this.o=this.o}var Xw=0;Sn.prototype.s=!1;Sn.prototype.na=function(){!this.s&&(this.s=!0,this.M(),Xw!=0)};Sn.prototype.M=function(){if(this.o)for(;this.o.length;)this.o.shift()()};const Od=Array.prototype.indexOf?function(t,e){return Array.prototype.indexOf.call(t,e,void 0)}:function(t,e){if(typeof t=="string")return typeof e!="string"||e.length!=1?-1:t.indexOf(e,0);for(let n=0;n<t.length;n++)if(n in t&&t[n]===e)return n;return-1};function Gc(t){const e=t.length;if(0<e){const n=Array(e);for(let s=0;s<e;s++)n[s]=t[s];return n}return[]}function Ku(t,e){for(let n=1;n<arguments.length;n++){const s=arguments[n];if(Ao(s)){const r=t.length||0,i=s.length||0;t.length=r+i;for(let o=0;o<i;o++)t[r+o]=s[o]}else t.push(s)}}function We(t,e){this.type=t,this.g=this.target=e,this.defaultPrevented=!1}We.prototype.h=function(){this.defaultPrevented=!0};var Jw=(function(){if(!B.addEventListener||!Object.defineProperty)return!1;var t=!1,e=Object.defineProperty({},"passive",{get:function(){t=!0}});try{B.addEventListener("test",Wi,e),B.removeEventListener("test",Wi,e)}catch{}return t})();function zi(t){return/^[\s\xa0]*$/.test(t)}var Wu=String.prototype.trim?function(t){return t.trim()}:function(t){return/^[\s\xa0]*([\s\S]*?)[\s\xa0]*$/.exec(t)[1]};function Ta(t,e){return t<e?-1:t>e?1:0}function Do(){var t=B.navigator;return t&&(t=t.userAgent)?t:""}function Dt(t){return Do().indexOf(t)!=-1}function Qc(t){return Qc[" "](t),t}Qc[" "]=Wi;function Zw(t){var e=nE;return Object.prototype.hasOwnProperty.call(e,9)?e[9]:e[9]=t(9)}var eE=Dt("Opera"),vs=Dt("Trident")||Dt("MSIE"),xd=Dt("Edge"),Za=xd||vs,Pd=Dt("Gecko")&&!(Do().toLowerCase().indexOf("webkit")!=-1&&!Dt("Edge"))&&!(Dt("Trident")||Dt("MSIE"))&&!Dt("Edge"),tE=Do().toLowerCase().indexOf("webkit")!=-1&&!Dt("Edge");function Md(){var t=B.document;return t?t.documentMode:void 0}var Gi;e:{var Sa="",Ca=(function(){var t=Do();if(Pd)return/rv:([^\);]+)(\)|;)/.exec(t);if(xd)return/Edge\/([\d\.]+)/.exec(t);if(vs)return/\b(?:MSIE|rv)[: ]([^\);]+)(\)|;)/.exec(t);if(tE)return/WebKit\/(\S+)/.exec(t);if(eE)return/(?:Version)[ \/]?(\S+)/.exec(t)})();if(Ca&&(Sa=Ca?Ca[1]:""),vs){var Aa=Md();if(Aa!=null&&Aa>parseFloat(Sa)){Gi=String(Aa);break e}}Gi=Sa}var nE={};function sE(){return Zw(function(){let t=0;const e=Wu(String(Gi)).split("."),n=Wu("9").split("."),s=Math.max(e.length,n.length);for(let o=0;t==0&&o<s;o++){var r=e[o]||"",i=n[o]||"";do{if(r=/(\d*)(\D*)(.*)/.exec(r)||["","","",""],i=/(\d*)(\D*)(.*)/.exec(i)||["","","",""],r[0].length==0&&i[0].length==0)break;t=Ta(r[1].length==0?0:parseInt(r[1],10),i[1].length==0?0:parseInt(i[1],10))||Ta(r[2].length==0,i[2].length==0)||Ta(r[2],i[2]),r=r[3],i=i[3]}while(t==0)}return 0<=t})}var ec;if(B.document&&vs){var zu=Md();ec=zu||parseInt(Gi,10)||void 0}else ec=void 0;var rE=ec;function _r(t,e){if(We.call(this,t?t.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,t){var n=this.type=t.type,s=t.changedTouches&&t.changedTouches.length?t.changedTouches[0]:null;if(this.target=t.target||t.srcElement,this.g=e,e=t.relatedTarget){if(Pd){e:{try{Qc(e.nodeName);var r=!0;break e}catch{}r=!1}r||(e=null)}}else n=="mouseover"?e=t.fromElement:n=="mouseout"&&(e=t.toElement);this.relatedTarget=e,s?(this.clientX=s.clientX!==void 0?s.clientX:s.pageX,this.clientY=s.clientY!==void 0?s.clientY:s.pageY,this.screenX=s.screenX||0,this.screenY=s.screenY||0):(this.clientX=t.clientX!==void 0?t.clientX:t.pageX,this.clientY=t.clientY!==void 0?t.clientY:t.pageY,this.screenX=t.screenX||0,this.screenY=t.screenY||0),this.button=t.button,this.key=t.key||"",this.ctrlKey=t.ctrlKey,this.altKey=t.altKey,this.shiftKey=t.shiftKey,this.metaKey=t.metaKey,this.pointerId=t.pointerId||0,this.pointerType=typeof t.pointerType=="string"?t.pointerType:iE[t.pointerType]||"",this.state=t.state,this.i=t,t.defaultPrevented&&_r.X.h.call(this)}}Be(_r,We);var iE={2:"touch",3:"pen",4:"mouse"};_r.prototype.h=function(){_r.X.h.call(this);var t=this.i;t.preventDefault?t.preventDefault():t.returnValue=!1};var Ro="closure_listenable_"+(1e6*Math.random()|0),oE=0;function aE(t,e,n,s,r){this.listener=t,this.proxy=null,this.src=e,this.type=n,this.capture=!!s,this.ha=r,this.key=++oE,this.ba=this.ea=!1}function No(t){t.ba=!0,t.listener=null,t.proxy=null,t.src=null,t.ha=null}function Yc(t,e,n){for(const s in t)e.call(n,t[s],s,t)}function Ld(t){const e={};for(const n in t)e[n]=t[n];return e}const Gu="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function Ud(t,e){let n,s;for(let r=1;r<arguments.length;r++){s=arguments[r];for(n in s)t[n]=s[n];for(let i=0;i<Gu.length;i++)n=Gu[i],Object.prototype.hasOwnProperty.call(s,n)&&(t[n]=s[n])}}function Oo(t){this.src=t,this.g={},this.h=0}Oo.prototype.add=function(t,e,n,s,r){var i=t.toString();t=this.g[i],t||(t=this.g[i]=[],this.h++);var o=nc(t,e,s,r);return-1<o?(e=t[o],n||(e.ea=!1)):(e=new aE(e,this.src,i,!!s,r),e.ea=n,t.push(e)),e};function tc(t,e){var n=e.type;if(n in t.g){var s=t.g[n],r=Od(s,e),i;(i=0<=r)&&Array.prototype.splice.call(s,r,1),i&&(No(e),t.g[n].length==0&&(delete t.g[n],t.h--))}}function nc(t,e,n,s){for(var r=0;r<t.length;++r){var i=t[r];if(!i.ba&&i.listener==e&&i.capture==!!n&&i.ha==s)return r}return-1}var Xc="closure_lm_"+(1e6*Math.random()|0),ka={};function Fd(t,e,n,s,r){if(Array.isArray(e)){for(var i=0;i<e.length;i++)Fd(t,e[i],n,s,r);return null}return n=Bd(n),t&&t[Ro]?t.N(e,n,ko(s)?!!s.capture:!1,r):cE(t,e,n,!1,s,r)}function cE(t,e,n,s,r,i){if(!e)throw Error("Invalid event type");var o=ko(r)?!!r.capture:!!r,a=Zc(t);if(a||(t[Xc]=a=new Oo(t)),n=a.add(e,n,s,o,i),n.proxy)return n;if(s=lE(),n.proxy=s,s.src=t,s.listener=n,t.addEventListener)Jw||(r=o),r===void 0&&(r=!1),t.addEventListener(e.toString(),s,r);else if(t.attachEvent)t.attachEvent($d(e.toString()),s);else if(t.addListener&&t.removeListener)t.addListener(s);else throw Error("addEventListener and attachEvent are unavailable.");return n}function lE(){function t(n){return e.call(t.src,t.listener,n)}const e=uE;return t}function Vd(t,e,n,s,r){if(Array.isArray(e))for(var i=0;i<e.length;i++)Vd(t,e[i],n,s,r);else s=ko(s)?!!s.capture:!!s,n=Bd(n),t&&t[Ro]?(t=t.i,e=String(e).toString(),e in t.g&&(i=t.g[e],n=nc(i,n,s,r),-1<n&&(No(i[n]),Array.prototype.splice.call(i,n,1),i.length==0&&(delete t.g[e],t.h--)))):t&&(t=Zc(t))&&(e=t.g[e.toString()],t=-1,e&&(t=nc(e,n,s,r)),(n=-1<t?e[t]:null)&&Jc(n))}function Jc(t){if(typeof t!="number"&&t&&!t.ba){var e=t.src;if(e&&e[Ro])tc(e.i,t);else{var n=t.type,s=t.proxy;e.removeEventListener?e.removeEventListener(n,s,t.capture):e.detachEvent?e.detachEvent($d(n),s):e.addListener&&e.removeListener&&e.removeListener(s),(n=Zc(e))?(tc(n,t),n.h==0&&(n.src=null,e[Xc]=null)):No(t)}}}function $d(t){return t in ka?ka[t]:ka[t]="on"+t}function uE(t,e){if(t.ba)t=!0;else{e=new _r(e,this);var n=t.listener,s=t.ha||t.src;t.ea&&Jc(t),t=n.call(s,e)}return t}function Zc(t){return t=t[Xc],t instanceof Oo?t:null}var Da="__closure_events_fn_"+(1e9*Math.random()>>>0);function Bd(t){return typeof t=="function"?t:(t[Da]||(t[Da]=function(e){return t.handleEvent(e)}),t[Da])}function Me(){Sn.call(this),this.i=new Oo(this),this.P=this,this.I=null}Be(Me,Sn);Me.prototype[Ro]=!0;Me.prototype.removeEventListener=function(t,e,n,s){Vd(this,t,e,n,s)};function $e(t,e){var n,s=t.I;if(s)for(n=[];s;s=s.I)n.push(s);if(t=t.P,s=e.type||e,typeof e=="string")e=new We(e,t);else if(e instanceof We)e.target=e.target||t;else{var r=e;e=new We(s,t),Ud(e,r)}if(r=!0,n)for(var i=n.length-1;0<=i;i--){var o=e.g=n[i];r=pi(o,s,!0,e)&&r}if(o=e.g=t,r=pi(o,s,!0,e)&&r,r=pi(o,s,!1,e)&&r,n)for(i=0;i<n.length;i++)o=e.g=n[i],r=pi(o,s,!1,e)&&r}Me.prototype.M=function(){if(Me.X.M.call(this),this.i){var t=this.i,e;for(e in t.g){for(var n=t.g[e],s=0;s<n.length;s++)No(n[s]);delete t.g[e],t.h--}}this.I=null};Me.prototype.N=function(t,e,n,s){return this.i.add(String(t),e,!1,n,s)};Me.prototype.O=function(t,e,n,s){return this.i.add(String(t),e,!0,n,s)};function pi(t,e,n,s){if(e=t.i.g[String(e)],!e)return!0;e=e.concat();for(var r=!0,i=0;i<e.length;++i){var o=e[i];if(o&&!o.ba&&o.capture==n){var a=o.listener,c=o.ha||o.src;o.ea&&tc(t.i,o),r=a.call(c,s)!==!1&&r}}return r&&!s.defaultPrevented}var el=B.JSON.stringify;function hE(){var t=Hd;let e=null;return t.g&&(e=t.g,t.g=t.g.next,t.g||(t.h=null),e.next=null),e}class fE{constructor(){this.h=this.g=null}add(e,n){const s=jd.get();s.set(e,n),this.h?this.h.next=s:this.g=s,this.h=s}}var jd=new class{constructor(t,e){this.i=t,this.j=e,this.h=0,this.g=null}get(){let t;return 0<this.h?(this.h--,t=this.g,this.g=t.next,t.next=null):t=this.i(),t}}(()=>new dE,t=>t.reset());class dE{constructor(){this.next=this.g=this.h=null}set(e,n){this.h=e,this.g=n,this.next=null}reset(){this.next=this.g=this.h=null}}function pE(t){B.setTimeout(()=>{throw t},0)}function qd(t,e){sc||gE(),rc||(sc(),rc=!0),Hd.add(t,e)}var sc;function gE(){var t=B.Promise.resolve(void 0);sc=function(){t.then(mE)}}var rc=!1,Hd=new fE;function mE(){for(var t;t=hE();){try{t.h.call(t.g)}catch(n){pE(n)}var e=jd;e.j(t),100>e.h&&(e.h++,t.next=e.g,e.g=t)}rc=!1}function xo(t,e){Me.call(this),this.h=t||1,this.g=e||B,this.j=Ke(this.lb,this),this.l=Date.now()}Be(xo,Me);N=xo.prototype;N.ca=!1;N.R=null;N.lb=function(){if(this.ca){var t=Date.now()-this.l;0<t&&t<.8*this.h?this.R=this.g.setTimeout(this.j,this.h-t):(this.R&&(this.g.clearTimeout(this.R),this.R=null),$e(this,"tick"),this.ca&&(tl(this),this.start()))}};N.start=function(){this.ca=!0,this.R||(this.R=this.g.setTimeout(this.j,this.h),this.l=Date.now())};function tl(t){t.ca=!1,t.R&&(t.g.clearTimeout(t.R),t.R=null)}N.M=function(){xo.X.M.call(this),tl(this),delete this.g};function nl(t,e,n){if(typeof t=="function")n&&(t=Ke(t,n));else if(t&&typeof t.handleEvent=="function")t=Ke(t.handleEvent,t);else throw Error("Invalid listener argument");return 2147483647<Number(e)?-1:B.setTimeout(t,e||0)}function Kd(t){t.g=nl(()=>{t.g=null,t.i&&(t.i=!1,Kd(t))},t.j);const e=t.h;t.h=null,t.m.apply(null,e)}class yE extends Sn{constructor(e,n){super(),this.m=e,this.j=n,this.h=null,this.i=!1,this.g=null}l(e){this.h=arguments,this.g?this.i=!0:Kd(this)}M(){super.M(),this.g&&(B.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function wr(t){Sn.call(this),this.h=t,this.g={}}Be(wr,Sn);var Qu=[];function Wd(t,e,n,s){Array.isArray(n)||(n&&(Qu[0]=n.toString()),n=Qu);for(var r=0;r<n.length;r++){var i=Fd(e,n[r],s||t.handleEvent,!1,t.h||t);if(!i)break;t.g[i.key]=i}}function zd(t){Yc(t.g,function(e,n){this.g.hasOwnProperty(n)&&Jc(e)},t),t.g={}}wr.prototype.M=function(){wr.X.M.call(this),zd(this)};wr.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};function Po(){this.g=!0}Po.prototype.Aa=function(){this.g=!1};function vE(t,e,n,s,r,i){t.info(function(){if(t.g)if(i)for(var o="",a=i.split("&"),c=0;c<a.length;c++){var l=a[c].split("=");if(1<l.length){var u=l[0];l=l[1];var h=u.split("_");o=2<=h.length&&h[1]=="type"?o+(u+"="+l+"&"):o+(u+"=redacted&")}}else o=null;else o=i;return"XMLHTTP REQ ("+s+") [attempt "+r+"]: "+e+`
`+n+`
`+o})}function _E(t,e,n,s,r,i,o){t.info(function(){return"XMLHTTP RESP ("+s+") [ attempt "+r+"]: "+e+`
`+n+`
`+i+" "+o})}function as(t,e,n,s){t.info(function(){return"XMLHTTP TEXT ("+e+"): "+EE(t,n)+(s?" "+s:"")})}function wE(t,e){t.info(function(){return"TIMEOUT: "+e})}Po.prototype.info=function(){};function EE(t,e){if(!t.g)return e;if(!e)return null;try{var n=JSON.parse(e);if(n){for(t=0;t<n.length;t++)if(Array.isArray(n[t])){var s=n[t];if(!(2>s.length)){var r=s[1];if(Array.isArray(r)&&!(1>r.length)){var i=r[0];if(i!="noop"&&i!="stop"&&i!="close")for(var o=1;o<r.length;o++)r[o]=""}}}}return el(n)}catch{return e}}var Zn={},Yu=null;function Mo(){return Yu=Yu||new Me}Zn.Pa="serverreachability";function Gd(t){We.call(this,Zn.Pa,t)}Be(Gd,We);function Er(t){const e=Mo();$e(e,new Gd(e))}Zn.STAT_EVENT="statevent";function Qd(t,e){We.call(this,Zn.STAT_EVENT,t),this.stat=e}Be(Qd,We);function Ze(t){const e=Mo();$e(e,new Qd(e,t))}Zn.Qa="timingevent";function Yd(t,e){We.call(this,Zn.Qa,t),this.size=e}Be(Yd,We);function $r(t,e){if(typeof t!="function")throw Error("Fn must not be null and must be a function");return B.setTimeout(function(){t()},e)}var Lo={NO_ERROR:0,mb:1,zb:2,yb:3,tb:4,xb:5,Ab:6,Ma:7,TIMEOUT:8,Db:9},Xd={rb:"complete",Nb:"success",Na:"error",Ma:"abort",Fb:"ready",Gb:"readystatechange",TIMEOUT:"timeout",Bb:"incrementaldata",Eb:"progress",ub:"downloadprogress",Vb:"uploadprogress"};function sl(){}sl.prototype.h=null;function Xu(t){return t.h||(t.h=t.i())}function Jd(){}var Br={OPEN:"a",qb:"b",Na:"c",Cb:"d"};function rl(){We.call(this,"d")}Be(rl,We);function il(){We.call(this,"c")}Be(il,We);var ic;function Uo(){}Be(Uo,sl);Uo.prototype.g=function(){return new XMLHttpRequest};Uo.prototype.i=function(){return{}};ic=new Uo;function jr(t,e,n,s){this.l=t,this.j=e,this.m=n,this.U=s||1,this.S=new wr(this),this.O=IE,t=Za?125:void 0,this.T=new xo(t),this.H=null,this.i=!1,this.s=this.A=this.v=this.K=this.F=this.V=this.B=null,this.D=[],this.g=null,this.C=0,this.o=this.u=null,this.Y=-1,this.I=!1,this.N=0,this.L=null,this.$=this.J=this.Z=this.P=!1,this.h=new Zd}function Zd(){this.i=null,this.g="",this.h=!1}var IE=45e3,oc={},Qi={};N=jr.prototype;N.setTimeout=function(t){this.O=t};function ac(t,e,n){t.K=1,t.v=Vo(Xt(e)),t.s=n,t.P=!0,ep(t,null)}function ep(t,e){t.F=Date.now(),qr(t),t.A=Xt(t.v);var n=t.A,s=t.U;Array.isArray(s)||(s=[String(s)]),cp(n.i,"t",s),t.C=0,n=t.l.H,t.h=new Zd,t.g=Dp(t.l,n?e:null,!t.s),0<t.N&&(t.L=new yE(Ke(t.La,t,t.g),t.N)),Wd(t.S,t.g,"readystatechange",t.ib),e=t.H?Ld(t.H):{},t.s?(t.u||(t.u="POST"),e["Content-Type"]="application/x-www-form-urlencoded",t.g.da(t.A,t.u,t.s,e)):(t.u="GET",t.g.da(t.A,t.u,null,e)),Er(),vE(t.j,t.u,t.A,t.m,t.U,t.s)}N.ib=function(t){t=t.target;const e=this.L;e&&Kt(t)==3?e.l():this.La(t)};N.La=function(t){try{if(t==this.g)e:{const u=Kt(this.g);var e=this.g.Ea();const h=this.g.aa();if(!(3>u)&&(u!=3||Za||this.g&&(this.h.h||this.g.fa()||th(this.g)))){this.I||u!=4||e==7||(e==8||0>=h?Er(3):Er(2)),Fo(this);var n=this.g.aa();this.Y=n;t:if(tp(this)){var s=th(this.g);t="";var r=s.length,i=Kt(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Un(this),or(this);var o="";break t}this.h.i=new B.TextDecoder}for(e=0;e<r;e++)this.h.h=!0,t+=this.h.i.decode(s[e],{stream:i&&e==r-1});s.splice(0,r),this.h.g+=t,this.C=0,o=this.h.g}else o=this.g.fa();if(this.i=n==200,_E(this.j,this.u,this.A,this.m,this.U,u,n),this.i){if(this.Z&&!this.J){t:{if(this.g){var a,c=this.g;if((a=c.g?c.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!zi(a)){var l=a;break t}}l=null}if(n=l)as(this.j,this.m,n,"Initial handshake response via X-HTTP-Initial-Response"),this.J=!0,cc(this,n);else{this.i=!1,this.o=3,Ze(12),Un(this),or(this);break e}}this.P?(np(this,u,o),Za&&this.i&&u==3&&(Wd(this.S,this.T,"tick",this.hb),this.T.start())):(as(this.j,this.m,o,null),cc(this,o)),u==4&&Un(this),this.i&&!this.I&&(u==4?Sp(this.l,this):(this.i=!1,qr(this)))}else n==400&&0<o.indexOf("Unknown SID")?(this.o=3,Ze(12)):(this.o=0,Ze(13)),Un(this),or(this)}}}catch{}finally{}};function tp(t){return t.g?t.u=="GET"&&t.K!=2&&t.l.Da:!1}function np(t,e,n){let s=!0,r;for(;!t.I&&t.C<n.length;)if(r=bE(t,n),r==Qi){e==4&&(t.o=4,Ze(14),s=!1),as(t.j,t.m,null,"[Incomplete Response]");break}else if(r==oc){t.o=4,Ze(15),as(t.j,t.m,n,"[Invalid Chunk]"),s=!1;break}else as(t.j,t.m,r,null),cc(t,r);tp(t)&&r!=Qi&&r!=oc&&(t.h.g="",t.C=0),e!=4||n.length!=0||t.h.h||(t.o=1,Ze(16),s=!1),t.i=t.i&&s,s?0<n.length&&!t.$&&(t.$=!0,e=t.l,e.g==t&&e.$&&!e.K&&(e.j.info("Great, no buffering proxy detected. Bytes received: "+n.length),fl(e),e.K=!0,Ze(11))):(as(t.j,t.m,n,"[Invalid Chunked Response]"),Un(t),or(t))}N.hb=function(){if(this.g){var t=Kt(this.g),e=this.g.fa();this.C<e.length&&(Fo(this),np(this,t,e),this.i&&t!=4&&qr(this))}};function bE(t,e){var n=t.C,s=e.indexOf(`
`,n);return s==-1?Qi:(n=Number(e.substring(n,s)),isNaN(n)?oc:(s+=1,s+n>e.length?Qi:(e=e.substr(s,n),t.C=s+n,e)))}N.cancel=function(){this.I=!0,Un(this)};function qr(t){t.V=Date.now()+t.O,sp(t,t.O)}function sp(t,e){if(t.B!=null)throw Error("WatchDog timer not null");t.B=$r(Ke(t.gb,t),e)}function Fo(t){t.B&&(B.clearTimeout(t.B),t.B=null)}N.gb=function(){this.B=null;const t=Date.now();0<=t-this.V?(wE(this.j,this.A),this.K!=2&&(Er(),Ze(17)),Un(this),this.o=2,or(this)):sp(this,this.V-t)};function or(t){t.l.G==0||t.I||Sp(t.l,t)}function Un(t){Fo(t);var e=t.L;e&&typeof e.na=="function"&&e.na(),t.L=null,tl(t.T),zd(t.S),t.g&&(e=t.g,t.g=null,e.abort(),e.na())}function cc(t,e){try{var n=t.l;if(n.G!=0&&(n.g==t||lc(n.h,t))){if(!t.J&&lc(n.h,t)&&n.G==3){try{var s=n.Fa.g.parse(e)}catch{s=null}if(Array.isArray(s)&&s.length==3){var r=s;if(r[0]==0){e:if(!n.u){if(n.g)if(n.g.F+3e3<t.F)Ji(n),jo(n);else break e;hl(n),Ze(18)}}else n.Ba=r[1],0<n.Ba-n.T&&37500>r[2]&&n.L&&n.A==0&&!n.v&&(n.v=$r(Ke(n.cb,n),6e3));if(1>=hp(n.h)&&n.ja){try{n.ja()}catch{}n.ja=void 0}}else Fn(n,11)}else if((t.J||n.g==t)&&Ji(n),!zi(e))for(r=n.Fa.g.parse(e),e=0;e<r.length;e++){let l=r[e];if(n.T=l[0],l=l[1],n.G==2)if(l[0]=="c"){n.I=l[1],n.ka=l[2];const u=l[3];u!=null&&(n.ma=u,n.j.info("VER="+n.ma));const h=l[4];h!=null&&(n.Ca=h,n.j.info("SVER="+n.Ca));const p=l[5];p!=null&&typeof p=="number"&&0<p&&(s=1.5*p,n.J=s,n.j.info("backChannelRequestTimeoutMs_="+s)),s=n;const g=t.g;if(g){const y=g.g?g.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(y){var i=s.h;i.g||y.indexOf("spdy")==-1&&y.indexOf("quic")==-1&&y.indexOf("h2")==-1||(i.j=i.l,i.g=new Set,i.h&&(ol(i,i.h),i.h=null))}if(s.D){const b=g.g?g.g.getResponseHeader("X-HTTP-Session-Id"):null;b&&(s.za=b,_e(s.F,s.D,b))}}n.G=3,n.l&&n.l.xa(),n.$&&(n.P=Date.now()-t.F,n.j.info("Handshake RTT: "+n.P+"ms")),s=n;var o=t;if(s.sa=kp(s,s.H?s.ka:null,s.V),o.J){fp(s.h,o);var a=o,c=s.J;c&&a.setTimeout(c),a.B&&(Fo(a),qr(a)),s.g=o}else bp(s);0<n.i.length&&qo(n)}else l[0]!="stop"&&l[0]!="close"||Fn(n,7);else n.G==3&&(l[0]=="stop"||l[0]=="close"?l[0]=="stop"?Fn(n,7):ul(n):l[0]!="noop"&&n.l&&n.l.wa(l),n.A=0)}}Er(4)}catch{}}function TE(t){if(t.W&&typeof t.W=="function")return t.W();if(typeof Map<"u"&&t instanceof Map||typeof Set<"u"&&t instanceof Set)return Array.from(t.values());if(typeof t=="string")return t.split("");if(Ao(t)){for(var e=[],n=t.length,s=0;s<n;s++)e.push(t[s]);return e}e=[],n=0;for(s in t)e[n++]=t[s];return e}function SE(t){if(t.oa&&typeof t.oa=="function")return t.oa();if(!t.W||typeof t.W!="function"){if(typeof Map<"u"&&t instanceof Map)return Array.from(t.keys());if(!(typeof Set<"u"&&t instanceof Set)){if(Ao(t)||typeof t=="string"){var e=[];t=t.length;for(var n=0;n<t;n++)e.push(n);return e}e=[],n=0;for(const s in t)e[n++]=s;return e}}}function rp(t,e){if(t.forEach&&typeof t.forEach=="function")t.forEach(e,void 0);else if(Ao(t)||typeof t=="string")Array.prototype.forEach.call(t,e,void 0);else for(var n=SE(t),s=TE(t),r=s.length,i=0;i<r;i++)e.call(void 0,s[i],n&&n[i],t)}var ip=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function CE(t,e){if(t){t=t.split("&");for(var n=0;n<t.length;n++){var s=t[n].indexOf("="),r=null;if(0<=s){var i=t[n].substring(0,s);r=t[n].substring(s+1)}else i=t[n];e(i,r?decodeURIComponent(r.replace(/\+/g," ")):"")}}}function qn(t,e){if(this.g=this.s=this.j="",this.m=null,this.o=this.l="",this.h=!1,t instanceof qn){this.h=e!==void 0?e:t.h,Yi(this,t.j),this.s=t.s,this.g=t.g,Xi(this,t.m),this.l=t.l,e=t.i;var n=new Ir;n.i=e.i,e.g&&(n.g=new Map(e.g),n.h=e.h),Ju(this,n),this.o=t.o}else t&&(n=String(t).match(ip))?(this.h=!!e,Yi(this,n[1]||"",!0),this.s=zs(n[2]||""),this.g=zs(n[3]||"",!0),Xi(this,n[4]),this.l=zs(n[5]||"",!0),Ju(this,n[6]||"",!0),this.o=zs(n[7]||"")):(this.h=!!e,this.i=new Ir(null,this.h))}qn.prototype.toString=function(){var t=[],e=this.j;e&&t.push(Gs(e,Zu,!0),":");var n=this.g;return(n||e=="file")&&(t.push("//"),(e=this.s)&&t.push(Gs(e,Zu,!0),"@"),t.push(encodeURIComponent(String(n)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),n=this.m,n!=null&&t.push(":",String(n))),(n=this.l)&&(this.g&&n.charAt(0)!="/"&&t.push("/"),t.push(Gs(n,n.charAt(0)=="/"?DE:kE,!0))),(n=this.i.toString())&&t.push("?",n),(n=this.o)&&t.push("#",Gs(n,NE)),t.join("")};function Xt(t){return new qn(t)}function Yi(t,e,n){t.j=n?zs(e,!0):e,t.j&&(t.j=t.j.replace(/:$/,""))}function Xi(t,e){if(e){if(e=Number(e),isNaN(e)||0>e)throw Error("Bad port number "+e);t.m=e}else t.m=null}function Ju(t,e,n){e instanceof Ir?(t.i=e,OE(t.i,t.h)):(n||(e=Gs(e,RE)),t.i=new Ir(e,t.h))}function _e(t,e,n){t.i.set(e,n)}function Vo(t){return _e(t,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),t}function zs(t,e){return t?e?decodeURI(t.replace(/%25/g,"%2525")):decodeURIComponent(t):""}function Gs(t,e,n){return typeof t=="string"?(t=encodeURI(t).replace(e,AE),n&&(t=t.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),t):null}function AE(t){return t=t.charCodeAt(0),"%"+(t>>4&15).toString(16)+(t&15).toString(16)}var Zu=/[#\/\?@]/g,kE=/[#\?:]/g,DE=/[#\?]/g,RE=/[#\?@]/g,NE=/#/g;function Ir(t,e){this.h=this.g=null,this.i=t||null,this.j=!!e}function Cn(t){t.g||(t.g=new Map,t.h=0,t.i&&CE(t.i,function(e,n){t.add(decodeURIComponent(e.replace(/\+/g," ")),n)}))}N=Ir.prototype;N.add=function(t,e){Cn(this),this.i=null,t=ks(this,t);var n=this.g.get(t);return n||this.g.set(t,n=[]),n.push(e),this.h+=1,this};function op(t,e){Cn(t),e=ks(t,e),t.g.has(e)&&(t.i=null,t.h-=t.g.get(e).length,t.g.delete(e))}function ap(t,e){return Cn(t),e=ks(t,e),t.g.has(e)}N.forEach=function(t,e){Cn(this),this.g.forEach(function(n,s){n.forEach(function(r){t.call(e,r,s,this)},this)},this)};N.oa=function(){Cn(this);const t=Array.from(this.g.values()),e=Array.from(this.g.keys()),n=[];for(let s=0;s<e.length;s++){const r=t[s];for(let i=0;i<r.length;i++)n.push(e[s])}return n};N.W=function(t){Cn(this);let e=[];if(typeof t=="string")ap(this,t)&&(e=e.concat(this.g.get(ks(this,t))));else{t=Array.from(this.g.values());for(let n=0;n<t.length;n++)e=e.concat(t[n])}return e};N.set=function(t,e){return Cn(this),this.i=null,t=ks(this,t),ap(this,t)&&(this.h-=this.g.get(t).length),this.g.set(t,[e]),this.h+=1,this};N.get=function(t,e){return t?(t=this.W(t),0<t.length?String(t[0]):e):e};function cp(t,e,n){op(t,e),0<n.length&&(t.i=null,t.g.set(ks(t,e),Gc(n)),t.h+=n.length)}N.toString=function(){if(this.i)return this.i;if(!this.g)return"";const t=[],e=Array.from(this.g.keys());for(var n=0;n<e.length;n++){var s=e[n];const i=encodeURIComponent(String(s)),o=this.W(s);for(s=0;s<o.length;s++){var r=i;o[s]!==""&&(r+="="+encodeURIComponent(String(o[s]))),t.push(r)}}return this.i=t.join("&")};function ks(t,e){return e=String(e),t.j&&(e=e.toLowerCase()),e}function OE(t,e){e&&!t.j&&(Cn(t),t.i=null,t.g.forEach(function(n,s){var r=s.toLowerCase();s!=r&&(op(this,s),cp(this,r,n))},t)),t.j=e}var xE=class{constructor(t,e){this.h=t,this.g=e}};function lp(t){this.l=t||PE,B.PerformanceNavigationTiming?(t=B.performance.getEntriesByType("navigation"),t=0<t.length&&(t[0].nextHopProtocol=="hq"||t[0].nextHopProtocol=="h2")):t=!!(B.g&&B.g.Ga&&B.g.Ga()&&B.g.Ga().$b),this.j=t?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}var PE=10;function up(t){return t.h?!0:t.g?t.g.size>=t.j:!1}function hp(t){return t.h?1:t.g?t.g.size:0}function lc(t,e){return t.h?t.h==e:t.g?t.g.has(e):!1}function ol(t,e){t.g?t.g.add(e):t.h=e}function fp(t,e){t.h&&t.h==e?t.h=null:t.g&&t.g.has(e)&&t.g.delete(e)}lp.prototype.cancel=function(){if(this.i=dp(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const t of this.g.values())t.cancel();this.g.clear()}};function dp(t){if(t.h!=null)return t.i.concat(t.h.D);if(t.g!=null&&t.g.size!==0){let e=t.i;for(const n of t.g.values())e=e.concat(n.D);return e}return Gc(t.i)}function al(){}al.prototype.stringify=function(t){return B.JSON.stringify(t,void 0)};al.prototype.parse=function(t){return B.JSON.parse(t,void 0)};function ME(){this.g=new al}function LE(t,e,n){const s=n||"";try{rp(t,function(r,i){let o=r;ko(r)&&(o=el(r)),e.push(s+i+"="+encodeURIComponent(o))})}catch(r){throw e.push(s+"type="+encodeURIComponent("_badmap")),r}}function UE(t,e){const n=new Po;if(B.Image){const s=new Image;s.onload=di(gi,n,s,"TestLoadImage: loaded",!0,e),s.onerror=di(gi,n,s,"TestLoadImage: error",!1,e),s.onabort=di(gi,n,s,"TestLoadImage: abort",!1,e),s.ontimeout=di(gi,n,s,"TestLoadImage: timeout",!1,e),B.setTimeout(function(){s.ontimeout&&s.ontimeout()},1e4),s.src=t}else e(!1)}function gi(t,e,n,s,r){try{e.onload=null,e.onerror=null,e.onabort=null,e.ontimeout=null,r(s)}catch{}}function Hr(t){this.l=t.ac||null,this.j=t.jb||!1}Be(Hr,sl);Hr.prototype.g=function(){return new $o(this.l,this.j)};Hr.prototype.i=(function(t){return function(){return t}})({});function $o(t,e){Me.call(this),this.D=t,this.u=e,this.m=void 0,this.readyState=cl,this.status=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.v=new Headers,this.h=null,this.C="GET",this.B="",this.g=!1,this.A=this.j=this.l=null}Be($o,Me);var cl=0;N=$o.prototype;N.open=function(t,e){if(this.readyState!=cl)throw this.abort(),Error("Error reopening a connection");this.C=t,this.B=e,this.readyState=1,br(this)};N.send=function(t){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const e={headers:this.v,method:this.C,credentials:this.m,cache:void 0};t&&(e.body=t),(this.D||B).fetch(new Request(this.B,e)).then(this.Wa.bind(this),this.ga.bind(this))};N.abort=function(){this.response=this.responseText="",this.v=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Kr(this)),this.readyState=cl};N.Wa=function(t){if(this.g&&(this.l=t,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=t.headers,this.readyState=2,br(this)),this.g&&(this.readyState=3,br(this),this.g)))if(this.responseType==="arraybuffer")t.arrayBuffer().then(this.Ua.bind(this),this.ga.bind(this));else if(typeof B.ReadableStream<"u"&&"body"in t){if(this.j=t.body.getReader(),this.u){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.A=new TextDecoder;pp(this)}else t.text().then(this.Va.bind(this),this.ga.bind(this))};function pp(t){t.j.read().then(t.Ta.bind(t)).catch(t.ga.bind(t))}N.Ta=function(t){if(this.g){if(this.u&&t.value)this.response.push(t.value);else if(!this.u){var e=t.value?t.value:new Uint8Array(0);(e=this.A.decode(e,{stream:!t.done}))&&(this.response=this.responseText+=e)}t.done?Kr(this):br(this),this.readyState==3&&pp(this)}};N.Va=function(t){this.g&&(this.response=this.responseText=t,Kr(this))};N.Ua=function(t){this.g&&(this.response=t,Kr(this))};N.ga=function(){this.g&&Kr(this)};function Kr(t){t.readyState=4,t.l=null,t.j=null,t.A=null,br(t)}N.setRequestHeader=function(t,e){this.v.append(t,e)};N.getResponseHeader=function(t){return this.h&&this.h.get(t.toLowerCase())||""};N.getAllResponseHeaders=function(){if(!this.h)return"";const t=[],e=this.h.entries();for(var n=e.next();!n.done;)n=n.value,t.push(n[0]+": "+n[1]),n=e.next();return t.join(`\r
`)};function br(t){t.onreadystatechange&&t.onreadystatechange.call(t)}Object.defineProperty($o.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(t){this.m=t?"include":"same-origin"}});var FE=B.JSON.parse;function Te(t){Me.call(this),this.headers=new Map,this.u=t||null,this.h=!1,this.C=this.g=null,this.H="",this.m=0,this.j="",this.l=this.F=this.v=this.D=!1,this.B=0,this.A=null,this.J=gp,this.K=this.L=!1}Be(Te,Me);var gp="",VE=/^https?$/i,$E=["POST","PUT"];N=Te.prototype;N.Ka=function(t){this.L=t};N.da=function(t,e,n,s){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.H+"; newUri="+t);e=e?e.toUpperCase():"GET",this.H=t,this.j="",this.m=0,this.D=!1,this.h=!0,this.g=this.u?this.u.g():ic.g(),this.C=this.u?Xu(this.u):Xu(ic),this.g.onreadystatechange=Ke(this.Ha,this);try{this.F=!0,this.g.open(e,String(t),!0),this.F=!1}catch(i){eh(this,i);return}if(t=n||"",n=new Map(this.headers),s)if(Object.getPrototypeOf(s)===Object.prototype)for(var r in s)n.set(r,s[r]);else if(typeof s.keys=="function"&&typeof s.get=="function")for(const i of s.keys())n.set(i,s.get(i));else throw Error("Unknown input type for opt_headers: "+String(s));s=Array.from(n.keys()).find(i=>i.toLowerCase()=="content-type"),r=B.FormData&&t instanceof B.FormData,!(0<=Od($E,e))||s||r||n.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[i,o]of n)this.g.setRequestHeader(i,o);this.J&&(this.g.responseType=this.J),"withCredentials"in this.g&&this.g.withCredentials!==this.L&&(this.g.withCredentials=this.L);try{vp(this),0<this.B&&((this.K=BE(this.g))?(this.g.timeout=this.B,this.g.ontimeout=Ke(this.qa,this)):this.A=nl(this.qa,this.B,this)),this.v=!0,this.g.send(t),this.v=!1}catch(i){eh(this,i)}};function BE(t){return vs&&sE()&&typeof t.timeout=="number"&&t.ontimeout!==void 0}N.qa=function(){typeof zc<"u"&&this.g&&(this.j="Timed out after "+this.B+"ms, aborting",this.m=8,$e(this,"timeout"),this.abort(8))};function eh(t,e){t.h=!1,t.g&&(t.l=!0,t.g.abort(),t.l=!1),t.j=e,t.m=5,mp(t),Bo(t)}function mp(t){t.D||(t.D=!0,$e(t,"complete"),$e(t,"error"))}N.abort=function(t){this.g&&this.h&&(this.h=!1,this.l=!0,this.g.abort(),this.l=!1,this.m=t||7,$e(this,"complete"),$e(this,"abort"),Bo(this))};N.M=function(){this.g&&(this.h&&(this.h=!1,this.l=!0,this.g.abort(),this.l=!1),Bo(this,!0)),Te.X.M.call(this)};N.Ha=function(){this.s||(this.F||this.v||this.l?yp(this):this.fb())};N.fb=function(){yp(this)};function yp(t){if(t.h&&typeof zc<"u"&&(!t.C[1]||Kt(t)!=4||t.aa()!=2)){if(t.v&&Kt(t)==4)nl(t.Ha,0,t);else if($e(t,"readystatechange"),Kt(t)==4){t.h=!1;try{const a=t.aa();e:switch(a){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var e=!0;break e;default:e=!1}var n;if(!(n=e)){var s;if(s=a===0){var r=String(t.H).match(ip)[1]||null;if(!r&&B.self&&B.self.location){var i=B.self.location.protocol;r=i.substr(0,i.length-1)}s=!VE.test(r?r.toLowerCase():"")}n=s}if(n)$e(t,"complete"),$e(t,"success");else{t.m=6;try{var o=2<Kt(t)?t.g.statusText:""}catch{o=""}t.j=o+" ["+t.aa()+"]",mp(t)}}finally{Bo(t)}}}}function Bo(t,e){if(t.g){vp(t);const n=t.g,s=t.C[0]?Wi:null;t.g=null,t.C=null,e||$e(t,"ready");try{n.onreadystatechange=s}catch{}}}function vp(t){t.g&&t.K&&(t.g.ontimeout=null),t.A&&(B.clearTimeout(t.A),t.A=null)}function Kt(t){return t.g?t.g.readyState:0}N.aa=function(){try{return 2<Kt(this)?this.g.status:-1}catch{return-1}};N.fa=function(){try{return this.g?this.g.responseText:""}catch{return""}};N.Sa=function(t){if(this.g){var e=this.g.responseText;return t&&e.indexOf(t)==0&&(e=e.substring(t.length)),FE(e)}};function th(t){try{if(!t.g)return null;if("response"in t.g)return t.g.response;switch(t.J){case gp:case"text":return t.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in t.g)return t.g.mozResponseArrayBuffer}return null}catch{return null}}N.Ea=function(){return this.m};N.Oa=function(){return typeof this.j=="string"?this.j:String(this.j)};function _p(t){let e="";return Yc(t,function(n,s){e+=s,e+=":",e+=n,e+=`\r
`}),e}function ll(t,e,n){e:{for(s in n){var s=!1;break e}s=!0}s||(n=_p(n),typeof t=="string"?n!=null&&encodeURIComponent(String(n)):_e(t,e,n))}function Bs(t,e,n){return n&&n.internalChannelParams&&n.internalChannelParams[t]||e}function wp(t){this.Ca=0,this.i=[],this.j=new Po,this.ka=this.sa=this.F=this.V=this.g=this.za=this.D=this.ia=this.o=this.S=this.s=null,this.ab=this.U=0,this.Za=Bs("failFast",!1,t),this.L=this.v=this.u=this.m=this.l=null,this.Y=!0,this.pa=this.Ba=this.T=-1,this.Z=this.A=this.C=0,this.Xa=Bs("baseRetryDelayMs",5e3,t),this.bb=Bs("retryDelaySeedMs",1e4,t),this.$a=Bs("forwardChannelMaxRetries",2,t),this.ta=Bs("forwardChannelRequestTimeoutMs",2e4,t),this.ra=t&&t.xmlHttpFactory||void 0,this.Da=t&&t.Zb||!1,this.J=void 0,this.H=t&&t.supportsCrossDomainXhr||!1,this.I="",this.h=new lp(t&&t.concurrentRequestLimit),this.Fa=new ME,this.O=t&&t.fastHandshake||!1,this.N=t&&t.encodeInitMessageHeaders||!1,this.O&&this.N&&(this.N=!1),this.Ya=t&&t.Xb||!1,t&&t.Aa&&this.j.Aa(),t&&t.forceLongPolling&&(this.Y=!1),this.$=!this.O&&this.Y&&t&&t.detectBufferingProxy||!1,this.ja=void 0,this.P=0,this.K=!1,this.la=this.B=null}N=wp.prototype;N.ma=8;N.G=1;function ul(t){if(Ep(t),t.G==3){var e=t.U++,n=Xt(t.F);_e(n,"SID",t.I),_e(n,"RID",e),_e(n,"TYPE","terminate"),Wr(t,n),e=new jr(t,t.j,e,void 0),e.K=2,e.v=Vo(Xt(n)),n=!1,B.navigator&&B.navigator.sendBeacon&&(n=B.navigator.sendBeacon(e.v.toString(),"")),!n&&B.Image&&(new Image().src=e.v,n=!0),n||(e.g=Dp(e.l,null),e.g.da(e.v)),e.F=Date.now(),qr(e)}Ap(t)}function jo(t){t.g&&(fl(t),t.g.cancel(),t.g=null)}function Ep(t){jo(t),t.u&&(B.clearTimeout(t.u),t.u=null),Ji(t),t.h.cancel(),t.m&&(typeof t.m=="number"&&B.clearTimeout(t.m),t.m=null)}function qo(t){up(t.h)||t.m||(t.m=!0,qd(t.Ja,t),t.C=0)}function jE(t,e){return hp(t.h)>=t.h.j-(t.m?1:0)?!1:t.m?(t.i=e.D.concat(t.i),!0):t.G==1||t.G==2||t.C>=(t.Za?0:t.$a)?!1:(t.m=$r(Ke(t.Ja,t,e),Cp(t,t.C)),t.C++,!0)}N.Ja=function(t){if(this.m)if(this.m=null,this.G==1){if(!t){this.U=Math.floor(1e5*Math.random()),t=this.U++;const r=new jr(this,this.j,t,void 0);let i=this.s;if(this.S&&(i?(i=Ld(i),Ud(i,this.S)):i=this.S),this.o!==null||this.N||(r.H=i,i=null),this.O)e:{for(var e=0,n=0;n<this.i.length;n++){t:{var s=this.i[n];if("__data__"in s.g&&(s=s.g.__data__,typeof s=="string")){s=s.length;break t}s=void 0}if(s===void 0)break;if(e+=s,4096<e){e=n;break e}if(e===4096||n===this.i.length-1){e=n+1;break e}}e=1e3}else e=1e3;e=Ip(this,r,e),n=Xt(this.F),_e(n,"RID",t),_e(n,"CVER",22),this.D&&_e(n,"X-HTTP-Session-Id",this.D),Wr(this,n),i&&(this.N?e="headers="+encodeURIComponent(String(_p(i)))+"&"+e:this.o&&ll(n,this.o,i)),ol(this.h,r),this.Ya&&_e(n,"TYPE","init"),this.O?(_e(n,"$req",e),_e(n,"SID","null"),r.Z=!0,ac(r,n,null)):ac(r,n,e),this.G=2}}else this.G==3&&(t?nh(this,t):this.i.length==0||up(this.h)||nh(this))};function nh(t,e){var n;e?n=e.m:n=t.U++;const s=Xt(t.F);_e(s,"SID",t.I),_e(s,"RID",n),_e(s,"AID",t.T),Wr(t,s),t.o&&t.s&&ll(s,t.o,t.s),n=new jr(t,t.j,n,t.C+1),t.o===null&&(n.H=t.s),e&&(t.i=e.D.concat(t.i)),e=Ip(t,n,1e3),n.setTimeout(Math.round(.5*t.ta)+Math.round(.5*t.ta*Math.random())),ol(t.h,n),ac(n,s,e)}function Wr(t,e){t.ia&&Yc(t.ia,function(n,s){_e(e,s,n)}),t.l&&rp({},function(n,s){_e(e,s,n)})}function Ip(t,e,n){n=Math.min(t.i.length,n);var s=t.l?Ke(t.l.Ra,t.l,t):null;e:{var r=t.i;let i=-1;for(;;){const o=["count="+n];i==-1?0<n?(i=r[0].h,o.push("ofs="+i)):i=0:o.push("ofs="+i);let a=!0;for(let c=0;c<n;c++){let l=r[c].h;const u=r[c].g;if(l-=i,0>l)i=Math.max(0,r[c].h-100),a=!1;else try{LE(u,o,"req"+l+"_")}catch{s&&s(u)}}if(a){s=o.join("&");break e}}}return t=t.i.splice(0,n),e.D=t,s}function bp(t){t.g||t.u||(t.Z=1,qd(t.Ia,t),t.A=0)}function hl(t){return t.g||t.u||3<=t.A?!1:(t.Z++,t.u=$r(Ke(t.Ia,t),Cp(t,t.A)),t.A++,!0)}N.Ia=function(){if(this.u=null,Tp(this),this.$&&!(this.K||this.g==null||0>=this.P)){var t=2*this.P;this.j.info("BP detection timer enabled: "+t),this.B=$r(Ke(this.eb,this),t)}};N.eb=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.L=!1,this.K=!0,Ze(10),jo(this),Tp(this))};function fl(t){t.B!=null&&(B.clearTimeout(t.B),t.B=null)}function Tp(t){t.g=new jr(t,t.j,"rpc",t.Z),t.o===null&&(t.g.H=t.s),t.g.N=0;var e=Xt(t.sa);_e(e,"RID","rpc"),_e(e,"SID",t.I),_e(e,"CI",t.L?"0":"1"),_e(e,"AID",t.T),_e(e,"TYPE","xmlhttp"),Wr(t,e),t.o&&t.s&&ll(e,t.o,t.s),t.J&&t.g.setTimeout(t.J);var n=t.g;t=t.ka,n.K=1,n.v=Vo(Xt(e)),n.s=null,n.P=!0,ep(n,t)}N.cb=function(){this.v!=null&&(this.v=null,jo(this),hl(this),Ze(19))};function Ji(t){t.v!=null&&(B.clearTimeout(t.v),t.v=null)}function Sp(t,e){var n=null;if(t.g==e){Ji(t),fl(t),t.g=null;var s=2}else if(lc(t.h,e))n=e.D,fp(t.h,e),s=1;else return;if(t.G!=0){if(t.pa=e.Y,e.i)if(s==1){n=e.s?e.s.length:0,e=Date.now()-e.F;var r=t.C;s=Mo(),$e(s,new Yd(s,n)),qo(t)}else bp(t);else if(r=e.o,r==3||r==0&&0<t.pa||!(s==1&&jE(t,e)||s==2&&hl(t)))switch(n&&0<n.length&&(e=t.h,e.i=e.i.concat(n)),r){case 1:Fn(t,5);break;case 4:Fn(t,10);break;case 3:Fn(t,6);break;default:Fn(t,2)}}}function Cp(t,e){let n=t.Xa+Math.floor(Math.random()*t.bb);return t.l||(n*=2),n*e}function Fn(t,e){if(t.j.info("Error code "+e),e==2){var n=null;t.l&&(n=null);var s=Ke(t.kb,t);n||(n=new qn("//www.google.com/images/cleardot.gif"),B.location&&B.location.protocol=="http"||Yi(n,"https"),Vo(n)),UE(n.toString(),s)}else Ze(2);t.G=0,t.l&&t.l.va(e),Ap(t),Ep(t)}N.kb=function(t){t?(this.j.info("Successfully pinged google.com"),Ze(2)):(this.j.info("Failed to ping google.com"),Ze(1))};function Ap(t){if(t.G=0,t.la=[],t.l){const e=dp(t.h);(e.length!=0||t.i.length!=0)&&(Ku(t.la,e),Ku(t.la,t.i),t.h.i.length=0,Gc(t.i),t.i.length=0),t.l.ua()}}function kp(t,e,n){var s=n instanceof qn?Xt(n):new qn(n,void 0);if(s.g!="")e&&(s.g=e+"."+s.g),Xi(s,s.m);else{var r=B.location;s=r.protocol,e=e?e+"."+r.hostname:r.hostname,r=+r.port;var i=new qn(null,void 0);s&&Yi(i,s),e&&(i.g=e),r&&Xi(i,r),n&&(i.l=n),s=i}return n=t.D,e=t.za,n&&e&&_e(s,n,e),_e(s,"VER",t.ma),Wr(t,s),s}function Dp(t,e,n){if(e&&!t.H)throw Error("Can't create secondary domain capable XhrIo object.");return e=n&&t.Da&&!t.ra?new Te(new Hr({jb:!0})):new Te(t.ra),e.Ka(t.H),e}function Rp(){}N=Rp.prototype;N.xa=function(){};N.wa=function(){};N.va=function(){};N.ua=function(){};N.Ra=function(){};function Zi(){if(vs&&!(10<=Number(rE)))throw Error("Environmental error: no available transport.")}Zi.prototype.g=function(t,e){return new lt(t,e)};function lt(t,e){Me.call(this),this.g=new wp(e),this.l=t,this.h=e&&e.messageUrlParams||null,t=e&&e.messageHeaders||null,e&&e.clientProtocolHeaderRequired&&(t?t["X-Client-Protocol"]="webchannel":t={"X-Client-Protocol":"webchannel"}),this.g.s=t,t=e&&e.initMessageHeaders||null,e&&e.messageContentType&&(t?t["X-WebChannel-Content-Type"]=e.messageContentType:t={"X-WebChannel-Content-Type":e.messageContentType}),e&&e.ya&&(t?t["X-WebChannel-Client-Profile"]=e.ya:t={"X-WebChannel-Client-Profile":e.ya}),this.g.S=t,(t=e&&e.Yb)&&!zi(t)&&(this.g.o=t),this.A=e&&e.supportsCrossDomainXhr||!1,this.v=e&&e.sendRawJson||!1,(e=e&&e.httpSessionIdParam)&&!zi(e)&&(this.g.D=e,t=this.h,t!==null&&e in t&&(t=this.h,e in t&&delete t[e])),this.j=new Ds(this)}Be(lt,Me);lt.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.H=!0);var t=this.g,e=this.l,n=this.h||void 0;Ze(0),t.V=e,t.ia=n||{},t.L=t.Y,t.F=kp(t,null,t.V),qo(t)};lt.prototype.close=function(){ul(this.g)};lt.prototype.u=function(t){var e=this.g;if(typeof t=="string"){var n={};n.__data__=t,t=n}else this.v&&(n={},n.__data__=el(t),t=n);e.i.push(new xE(e.ab++,t)),e.G==3&&qo(e)};lt.prototype.M=function(){this.g.l=null,delete this.j,ul(this.g),delete this.g,lt.X.M.call(this)};function Np(t){rl.call(this);var e=t.__sm__;if(e){e:{for(const n in e){t=n;break e}t=void 0}(this.i=t)&&(t=this.i,e=e!==null&&t in e?e[t]:void 0),this.data=e}else this.data=t}Be(Np,rl);function Op(){il.call(this),this.status=1}Be(Op,il);function Ds(t){this.g=t}Be(Ds,Rp);Ds.prototype.xa=function(){$e(this.g,"a")};Ds.prototype.wa=function(t){$e(this.g,new Np(t))};Ds.prototype.va=function(t){$e(this.g,new Op)};Ds.prototype.ua=function(){$e(this.g,"b")};Zi.prototype.createWebChannel=Zi.prototype.g;lt.prototype.send=lt.prototype.u;lt.prototype.open=lt.prototype.m;lt.prototype.close=lt.prototype.close;Lo.NO_ERROR=0;Lo.TIMEOUT=8;Lo.HTTP_ERROR=6;Xd.COMPLETE="complete";Jd.EventType=Br;Br.OPEN="a";Br.CLOSE="b";Br.ERROR="c";Br.MESSAGE="d";Me.prototype.listen=Me.prototype.N;Te.prototype.listenOnce=Te.prototype.O;Te.prototype.getLastError=Te.prototype.Oa;Te.prototype.getLastErrorCode=Te.prototype.Ea;Te.prototype.getStatus=Te.prototype.aa;Te.prototype.getResponseJson=Te.prototype.Sa;Te.prototype.getResponseText=Te.prototype.fa;Te.prototype.send=Te.prototype.da;Te.prototype.setWithCredentials=Te.prototype.Ka;var qE=function(){return new Zi},HE=function(){return Mo()},Ra=Lo,KE=Xd,WE=Zn,sh={sb:0,vb:1,wb:2,Pb:3,Ub:4,Rb:5,Sb:6,Qb:7,Ob:8,Tb:9,PROXY:10,NOPROXY:11,Mb:12,Ib:13,Jb:14,Hb:15,Kb:16,Lb:17,ob:18,nb:19,pb:20},zE=Hr,mi=Jd,GE=Te;const rh="@firebase/firestore";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class je{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}je.UNAUTHENTICATED=new je(null),je.GOOGLE_CREDENTIALS=new je("google-credentials-uid"),je.FIRST_PARTY=new je("first-party-uid"),je.MOCK_USER=new je("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Rs="9.14.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Gn=new Hc("@firebase/firestore");function ih(){return Gn.logLevel}function P(t,...e){if(Gn.logLevel<=oe.DEBUG){const n=e.map(dl);Gn.debug(`Firestore (${Rs}): ${t}`,...n)}}function Jt(t,...e){if(Gn.logLevel<=oe.ERROR){const n=e.map(dl);Gn.error(`Firestore (${Rs}): ${t}`,...n)}}function uc(t,...e){if(Gn.logLevel<=oe.WARN){const n=e.map(dl);Gn.warn(`Firestore (${Rs}): ${t}`,...n)}}function dl(t){if(typeof t=="string")return t;try{return e=t,JSON.stringify(e)}catch{return t}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function q(t="Unexpected state"){const e=`FIRESTORE (${Rs}) INTERNAL ASSERTION FAILED: `+t;throw Jt(e),new Error(e)}function me(t,e){t||q()}function K(t,e){return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const E={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class R extends sn{constructor(e,n){super(e,n),this.code=e,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vn{constructor(){this.promise=new Promise(((e,n)=>{this.resolve=e,this.reject=n}))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xp{constructor(e,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class QE{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,n){e.enqueueRetryable((()=>n(je.UNAUTHENTICATED)))}shutdown(){}}class YE{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,n){this.changeListener=n,e.enqueueRetryable((()=>n(this.token.user)))}shutdown(){this.changeListener=null}}class XE{constructor(e){this.t=e,this.currentUser=je.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,n){let s=this.i;const r=c=>this.i!==s?(s=this.i,n(c)):Promise.resolve();let i=new vn;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new vn,e.enqueueRetryable((()=>r(this.currentUser)))};const o=()=>{const c=i;e.enqueueRetryable((async()=>{await c.promise,await r(this.currentUser)}))},a=c=>{P("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.auth.addAuthTokenListener(this.o),o()};this.t.onInit((c=>a(c))),setTimeout((()=>{if(!this.auth){const c=this.t.getImmediate({optional:!0});c?a(c):(P("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new vn)}}),0),o()}getToken(){const e=this.i,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then((s=>this.i!==e?(P("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):s?(me(typeof s.accessToken=="string"),new xp(s.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.auth.removeAuthTokenListener(this.o)}u(){const e=this.auth&&this.auth.getUid();return me(e===null||typeof e=="string"),new je(e)}}class JE{constructor(e,n,s,r){this.h=e,this.l=n,this.m=s,this.g=r,this.type="FirstParty",this.user=je.FIRST_PARTY,this.p=new Map}I(){return this.g?this.g():(me(!(typeof this.h!="object"||this.h===null||!this.h.auth||!this.h.auth.getAuthHeaderValueForFirstParty)),this.h.auth.getAuthHeaderValueForFirstParty([]))}get headers(){this.p.set("X-Goog-AuthUser",this.l);const e=this.I();return e&&this.p.set("Authorization",e),this.m&&this.p.set("X-Goog-Iam-Authorization-Token",this.m),this.p}}class ZE{constructor(e,n,s,r){this.h=e,this.l=n,this.m=s,this.g=r}getToken(){return Promise.resolve(new JE(this.h,this.l,this.m,this.g))}start(e,n){e.enqueueRetryable((()=>n(je.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class eI{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class tI{constructor(e){this.T=e,this.forceRefresh=!1,this.appCheck=null,this.A=null}start(e,n){const s=i=>{i.error!=null&&P("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const o=i.token!==this.A;return this.A=i.token,P("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?n(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable((()=>s(i)))};const r=i=>{P("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.appCheck.addTokenListener(this.o)};this.T.onInit((i=>r(i))),setTimeout((()=>{if(!this.appCheck){const i=this.T.getImmediate({optional:!0});i?r(i):P("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((n=>n?(me(typeof n.token=="string"),this.A=n.token,new eI(n.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.appCheck.removeTokenListener(this.o)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nI(t){const e=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(n);else for(let s=0;s<t;s++)n[s]=Math.floor(256*Math.random());return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pp{static R(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=Math.floor(256/e.length)*e.length;let s="";for(;s.length<20;){const r=nI(40);for(let i=0;i<r.length;++i)s.length<20&&r[i]<n&&(s+=e.charAt(r[i]%e.length))}return s}}function ae(t,e){return t<e?-1:t>e?1:0}function _s(t,e,n){return t.length===e.length&&t.every(((s,r)=>n(s,e[r])))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Re{constructor(e,n){if(this.seconds=e,this.nanoseconds=n,n<0)throw new R(E.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new R(E.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(e<-62135596800)throw new R(E.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new R(E.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}static now(){return Re.fromMillis(Date.now())}static fromDate(e){return Re.fromMillis(e.getTime())}static fromMillis(e){const n=Math.floor(e/1e3),s=Math.floor(1e6*(e-1e3*n));return new Re(n,s)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}_compareTo(e){return this.seconds===e.seconds?ae(this.nanoseconds,e.nanoseconds):ae(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){const e=this.seconds- -62135596800;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class G{constructor(e){this.timestamp=e}static fromTimestamp(e){return new G(e)}static min(){return new G(new Re(0,0))}static max(){return new G(new Re(253402300799,999999999))}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tr{constructor(e,n,s){n===void 0?n=0:n>e.length&&q(),s===void 0?s=e.length-n:s>e.length-n&&q(),this.segments=e,this.offset=n,this.len=s}get length(){return this.len}isEqual(e){return Tr.comparator(this,e)===0}child(e){const n=this.segments.slice(this.offset,this.limit());return e instanceof Tr?e.forEach((s=>{n.push(s)})):n.push(e),this.construct(n)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}forEach(e){for(let n=this.offset,s=this.limit();n<s;n++)e(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,n){const s=Math.min(e.length,n.length);for(let r=0;r<s;r++){const i=e.get(r),o=n.get(r);if(i<o)return-1;if(i>o)return 1}return e.length<n.length?-1:e.length>n.length?1:0}}class ye extends Tr{construct(e,n,s){return new ye(e,n,s)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}static fromString(...e){const n=[];for(const s of e){if(s.indexOf("//")>=0)throw new R(E.INVALID_ARGUMENT,`Invalid segment (${s}). Paths must not contain // in them.`);n.push(...s.split("/").filter((r=>r.length>0)))}return new ye(n)}static emptyPath(){return new ye([])}}const sI=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class qe extends Tr{construct(e,n,s){return new qe(e,n,s)}static isValidIdentifier(e){return sI.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),qe.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)==="__name__"}static keyField(){return new qe(["__name__"])}static fromServerFormat(e){const n=[];let s="",r=0;const i=()=>{if(s.length===0)throw new R(E.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(s),s=""};let o=!1;for(;r<e.length;){const a=e[r];if(a==="\\"){if(r+1===e.length)throw new R(E.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const c=e[r+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new R(E.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);s+=c,r+=2}else a==="`"?(o=!o,r++):a!=="."||o?(s+=a,r++):(i(),r++)}if(i(),o)throw new R(E.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new qe(n)}static emptyPath(){return new qe([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class L{constructor(e){this.path=e}static fromPath(e){return new L(ye.fromString(e))}static fromName(e){return new L(ye.fromString(e).popFirst(5))}static empty(){return new L(ye.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ye.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,n){return ye.comparator(e.path,n.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new L(new ye(e.slice()))}}function rI(t,e){const n=t.toTimestamp().seconds,s=t.toTimestamp().nanoseconds+1,r=G.fromTimestamp(s===1e9?new Re(n+1,0):new Re(n,s));return new In(r,L.empty(),e)}function iI(t){return new In(t.readTime,t.key,-1)}class In{constructor(e,n,s){this.readTime=e,this.documentKey=n,this.largestBatchId=s}static min(){return new In(G.min(),L.empty(),-1)}static max(){return new In(G.max(),L.empty(),-1)}}function oI(t,e){let n=t.readTime.compareTo(e.readTime);return n!==0?n:(n=L.comparator(t.documentKey,e.documentKey),n!==0?n:ae(t.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const aI="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class cI{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function zr(t){if(t.code!==E.FAILED_PRECONDITION||t.message!==aI)throw t;P("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class T{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((n=>{this.isDone=!0,this.result=n,this.nextCallback&&this.nextCallback(n)}),(n=>{this.isDone=!0,this.error=n,this.catchCallback&&this.catchCallback(n)}))}catch(e){return this.next(void 0,e)}next(e,n){return this.callbackAttached&&q(),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(n,this.error):this.wrapSuccess(e,this.result):new T(((s,r)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(s,r)},this.catchCallback=i=>{this.wrapFailure(n,i).next(s,r)}}))}toPromise(){return new Promise(((e,n)=>{this.next(e,n)}))}wrapUserFunction(e){try{const n=e();return n instanceof T?n:T.resolve(n)}catch(n){return T.reject(n)}}wrapSuccess(e,n){return e?this.wrapUserFunction((()=>e(n))):T.resolve(n)}wrapFailure(e,n){return e?this.wrapUserFunction((()=>e(n))):T.reject(n)}static resolve(e){return new T(((n,s)=>{n(e)}))}static reject(e){return new T(((n,s)=>{s(e)}))}static waitFor(e){return new T(((n,s)=>{let r=0,i=0,o=!1;e.forEach((a=>{++r,a.next((()=>{++i,o&&i===r&&n()}),(c=>s(c)))})),o=!0,i===r&&n()}))}static or(e){let n=T.resolve(!1);for(const s of e)n=n.next((r=>r?T.resolve(r):s()));return n}static forEach(e,n){const s=[];return e.forEach(((r,i)=>{s.push(n.call(this,r,i))})),this.waitFor(s)}static mapArray(e,n){return new T(((s,r)=>{const i=e.length,o=new Array(i);let a=0;for(let c=0;c<i;c++){const l=c;n(e[l]).next((u=>{o[l]=u,++a,a===i&&s(o)}),(u=>r(u)))}}))}static doWhile(e,n){return new T(((s,r)=>{const i=()=>{e()===!0?n().next((()=>{i()}),r):s()};i()}))}}function Gr(t){return t.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pl{constructor(e,n){this.previousValue=e,n&&(n.sequenceNumberHandler=s=>this.ut(s),this.ct=s=>n.writeSequenceNumber(s))}ut(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ct&&this.ct(e),e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function oh(t){let e=0;for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}function Ns(t,e){for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e(n,t[n])}function Mp(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */pl.at=-1;class xe{constructor(e,n){this.comparator=e,this.root=n||Ue.EMPTY}insert(e,n){return new xe(this.comparator,this.root.insert(e,n,this.comparator).copy(null,null,Ue.BLACK,null,null))}remove(e){return new xe(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Ue.BLACK,null,null))}get(e){let n=this.root;for(;!n.isEmpty();){const s=this.comparator(e,n.key);if(s===0)return n.value;s<0?n=n.left:s>0&&(n=n.right)}return null}indexOf(e){let n=0,s=this.root;for(;!s.isEmpty();){const r=this.comparator(e,s.key);if(r===0)return n+s.left.size;r<0?s=s.left:(n+=s.left.size+1,s=s.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((n,s)=>(e(n,s),!1)))}toString(){const e=[];return this.inorderTraversal(((n,s)=>(e.push(`${n}:${s}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new yi(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new yi(this.root,e,this.comparator,!1)}getReverseIterator(){return new yi(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new yi(this.root,e,this.comparator,!0)}}class yi{constructor(e,n,s,r){this.isReverse=r,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=n?s(e.key,n):1,n&&r&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const n={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Ue{constructor(e,n,s,r,i){this.key=e,this.value=n,this.color=s??Ue.RED,this.left=r??Ue.EMPTY,this.right=i??Ue.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,n,s,r,i){return new Ue(e??this.key,n??this.value,s??this.color,r??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,s){let r=this;const i=s(e,r.key);return r=i<0?r.copy(null,null,null,r.left.insert(e,n,s),null):i===0?r.copy(null,n,null,null,null):r.copy(null,null,null,null,r.right.insert(e,n,s)),r.fixUp()}removeMin(){if(this.left.isEmpty())return Ue.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,n){let s,r=this;if(n(e,r.key)<0)r.left.isEmpty()||r.left.isRed()||r.left.left.isRed()||(r=r.moveRedLeft()),r=r.copy(null,null,null,r.left.remove(e,n),null);else{if(r.left.isRed()&&(r=r.rotateRight()),r.right.isEmpty()||r.right.isRed()||r.right.left.isRed()||(r=r.moveRedRight()),n(e,r.key)===0){if(r.right.isEmpty())return Ue.EMPTY;s=r.right.min(),r=r.copy(s.key,s.value,null,null,r.right.removeMin())}r=r.copy(null,null,null,null,r.right.remove(e,n))}return r.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Ue.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Ue.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw q();const e=this.left.check();if(e!==this.right.check())throw q();return e+(this.isRed()?0:1)}}Ue.EMPTY=null,Ue.RED=!0,Ue.BLACK=!1;Ue.EMPTY=new class{constructor(){this.size=0}get key(){throw q()}get value(){throw q()}get color(){throw q()}get left(){throw q()}get right(){throw q()}copy(t,e,n,s,r){return this}insert(t,e,n){return new Ue(t,e)}remove(t,e){return this}isEmpty(){return!0}inorderTraversal(t){return!1}reverseTraversal(t){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ne{constructor(e){this.comparator=e,this.data=new xe(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((n,s)=>(e(n),!1)))}forEachInRange(e,n){const s=this.data.getIteratorFrom(e[0]);for(;s.hasNext();){const r=s.getNext();if(this.comparator(r.key,e[1])>=0)return;n(r.key)}}forEachWhile(e,n){let s;for(s=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();s.hasNext();)if(!e(s.getNext().key))return}firstAfterOrEqual(e){const n=this.data.getIteratorFrom(e);return n.hasNext()?n.getNext().key:null}getIterator(){return new ah(this.data.getIterator())}getIteratorFrom(e){return new ah(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let n=this;return n.size<e.size&&(n=e,e=this),e.forEach((s=>{n=n.add(s)})),n}isEqual(e){if(!(e instanceof Ne)||this.size!==e.size)return!1;const n=this.data.getIterator(),s=e.data.getIterator();for(;n.hasNext();){const r=n.getNext().key,i=s.getNext().key;if(this.comparator(r,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((n=>{e.push(n)})),e}toString(){const e=[];return this.forEach((n=>e.push(n))),"SortedSet("+e.toString()+")"}copy(e){const n=new Ne(this.comparator);return n.data=e,n}}class ah{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nt{constructor(e){this.fields=e,e.sort(qe.comparator)}static empty(){return new Nt([])}unionWith(e){let n=new Ne(qe.comparator);for(const s of this.fields)n=n.add(s);for(const s of e)n=n.add(s);return new Nt(n.toArray())}covers(e){for(const n of this.fields)if(n.isPrefixOf(e))return!0;return!1}isEqual(e){return _s(this.fields,e.fields,((n,s)=>n.isEqual(s)))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ge{constructor(e){this.binaryString=e}static fromBase64String(e){const n=atob(e);return new Ge(n)}static fromUint8Array(e){const n=(function(s){let r="";for(let i=0;i<s.length;++i)r+=String.fromCharCode(s[i]);return r})(e);return new Ge(n)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return e=this.binaryString,btoa(e);var e}toUint8Array(){return(function(e){const n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return n})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ae(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Ge.EMPTY_BYTE_STRING=new Ge("");const lI=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function bn(t){if(me(!!t),typeof t=="string"){let e=0;const n=lI.exec(t);if(me(!!n),n[1]){let r=n[1];r=(r+"000000000").substr(0,9),e=Number(r)}const s=new Date(t);return{seconds:Math.floor(s.getTime()/1e3),nanos:e}}return{seconds:De(t.seconds),nanos:De(t.nanos)}}function De(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function ws(t){return typeof t=="string"?Ge.fromBase64String(t):Ge.fromUint8Array(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Lp(t){var e,n;return((n=(((e=t==null?void 0:t.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||n===void 0?void 0:n.stringValue)==="server_timestamp"}function Up(t){const e=t.mapValue.fields.__previous_value__;return Lp(e)?Up(e):e}function Sr(t){const e=bn(t.mapValue.fields.__local_write_time__.timestampValue);return new Re(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uI{constructor(e,n,s,r,i,o,a,c){this.databaseId=e,this.appId=n,this.persistenceKey=s,this.host=r,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=a,this.useFetchStreams=c}}class Cr{constructor(e,n){this.projectId=e,this.database=n||"(default)"}static empty(){return new Cr("","")}get isDefaultDatabase(){return this.database==="(default)"}isEqual(e){return e instanceof Cr&&e.projectId===this.projectId&&e.database===this.database}}function Ho(t){return t==null}function eo(t){return t===0&&1/t==-1/0}function hI(t){return typeof t=="number"&&Number.isInteger(t)&&!eo(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vi={mapValue:{}};function Qn(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?Lp(t)?4:fI(t)?9007199254740991:10:q()}function Lt(t,e){if(t===e)return!0;const n=Qn(t);if(n!==Qn(e))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return Sr(t).isEqual(Sr(e));case 3:return(function(s,r){if(typeof s.timestampValue=="string"&&typeof r.timestampValue=="string"&&s.timestampValue.length===r.timestampValue.length)return s.timestampValue===r.timestampValue;const i=bn(s.timestampValue),o=bn(r.timestampValue);return i.seconds===o.seconds&&i.nanos===o.nanos})(t,e);case 5:return t.stringValue===e.stringValue;case 6:return(function(s,r){return ws(s.bytesValue).isEqual(ws(r.bytesValue))})(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return(function(s,r){return De(s.geoPointValue.latitude)===De(r.geoPointValue.latitude)&&De(s.geoPointValue.longitude)===De(r.geoPointValue.longitude)})(t,e);case 2:return(function(s,r){if("integerValue"in s&&"integerValue"in r)return De(s.integerValue)===De(r.integerValue);if("doubleValue"in s&&"doubleValue"in r){const i=De(s.doubleValue),o=De(r.doubleValue);return i===o?eo(i)===eo(o):isNaN(i)&&isNaN(o)}return!1})(t,e);case 9:return _s(t.arrayValue.values||[],e.arrayValue.values||[],Lt);case 10:return(function(s,r){const i=s.mapValue.fields||{},o=r.mapValue.fields||{};if(oh(i)!==oh(o))return!1;for(const a in i)if(i.hasOwnProperty(a)&&(o[a]===void 0||!Lt(i[a],o[a])))return!1;return!0})(t,e);default:return q()}}function Ar(t,e){return(t.values||[]).find((n=>Lt(n,e)))!==void 0}function Es(t,e){if(t===e)return 0;const n=Qn(t),s=Qn(e);if(n!==s)return ae(n,s);switch(n){case 0:case 9007199254740991:return 0;case 1:return ae(t.booleanValue,e.booleanValue);case 2:return(function(r,i){const o=De(r.integerValue||r.doubleValue),a=De(i.integerValue||i.doubleValue);return o<a?-1:o>a?1:o===a?0:isNaN(o)?isNaN(a)?0:-1:1})(t,e);case 3:return ch(t.timestampValue,e.timestampValue);case 4:return ch(Sr(t),Sr(e));case 5:return ae(t.stringValue,e.stringValue);case 6:return(function(r,i){const o=ws(r),a=ws(i);return o.compareTo(a)})(t.bytesValue,e.bytesValue);case 7:return(function(r,i){const o=r.split("/"),a=i.split("/");for(let c=0;c<o.length&&c<a.length;c++){const l=ae(o[c],a[c]);if(l!==0)return l}return ae(o.length,a.length)})(t.referenceValue,e.referenceValue);case 8:return(function(r,i){const o=ae(De(r.latitude),De(i.latitude));return o!==0?o:ae(De(r.longitude),De(i.longitude))})(t.geoPointValue,e.geoPointValue);case 9:return(function(r,i){const o=r.values||[],a=i.values||[];for(let c=0;c<o.length&&c<a.length;++c){const l=Es(o[c],a[c]);if(l)return l}return ae(o.length,a.length)})(t.arrayValue,e.arrayValue);case 10:return(function(r,i){if(r===vi.mapValue&&i===vi.mapValue)return 0;if(r===vi.mapValue)return 1;if(i===vi.mapValue)return-1;const o=r.fields||{},a=Object.keys(o),c=i.fields||{},l=Object.keys(c);a.sort(),l.sort();for(let u=0;u<a.length&&u<l.length;++u){const h=ae(a[u],l[u]);if(h!==0)return h;const p=Es(o[a[u]],c[l[u]]);if(p!==0)return p}return ae(a.length,l.length)})(t.mapValue,e.mapValue);default:throw q()}}function ch(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return ae(t,e);const n=bn(t),s=bn(e),r=ae(n.seconds,s.seconds);return r!==0?r:ae(n.nanos,s.nanos)}function us(t){return hc(t)}function hc(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?(function(s){const r=bn(s);return`time(${r.seconds},${r.nanos})`})(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?ws(t.bytesValue).toBase64():"referenceValue"in t?(n=t.referenceValue,L.fromName(n).toString()):"geoPointValue"in t?`geo(${(e=t.geoPointValue).latitude},${e.longitude})`:"arrayValue"in t?(function(s){let r="[",i=!0;for(const o of s.values||[])i?i=!1:r+=",",r+=hc(o);return r+"]"})(t.arrayValue):"mapValue"in t?(function(s){const r=Object.keys(s.fields||{}).sort();let i="{",o=!0;for(const a of r)o?o=!1:i+=",",i+=`${a}:${hc(s.fields[a])}`;return i+"}"})(t.mapValue):q();var e,n}function lh(t,e){return{referenceValue:`projects/${t.projectId}/databases/${t.database}/documents/${e.path.canonicalString()}`}}function fc(t){return!!t&&"integerValue"in t}function gl(t){return!!t&&"arrayValue"in t}function uh(t){return!!t&&"nullValue"in t}function hh(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function Ti(t){return!!t&&"mapValue"in t}function ar(t){if(t.geoPointValue)return{geoPointValue:Object.assign({},t.geoPointValue)};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:Object.assign({},t.timestampValue)};if(t.mapValue){const e={mapValue:{fields:{}}};return Ns(t.mapValue.fields,((n,s)=>e.mapValue.fields[n]=ar(s))),e}if(t.arrayValue){const e={arrayValue:{values:[]}};for(let n=0;n<(t.arrayValue.values||[]).length;++n)e.arrayValue.values[n]=ar(t.arrayValue.values[n]);return e}return Object.assign({},t)}function fI(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue==="__max__"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ht{constructor(e){this.value=e}static empty(){return new ht({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let n=this.value;for(let s=0;s<e.length-1;++s)if(n=(n.mapValue.fields||{})[e.get(s)],!Ti(n))return null;return n=(n.mapValue.fields||{})[e.lastSegment()],n||null}}set(e,n){this.getFieldsMap(e.popLast())[e.lastSegment()]=ar(n)}setAll(e){let n=qe.emptyPath(),s={},r=[];e.forEach(((o,a)=>{if(!n.isImmediateParentOf(a)){const c=this.getFieldsMap(n);this.applyChanges(c,s,r),s={},r=[],n=a.popLast()}o?s[a.lastSegment()]=ar(o):r.push(a.lastSegment())}));const i=this.getFieldsMap(n);this.applyChanges(i,s,r)}delete(e){const n=this.field(e.popLast());Ti(n)&&n.mapValue.fields&&delete n.mapValue.fields[e.lastSegment()]}isEqual(e){return Lt(this.value,e.value)}getFieldsMap(e){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let s=0;s<e.length;++s){let r=n.mapValue.fields[e.get(s)];Ti(r)&&r.mapValue.fields||(r={mapValue:{fields:{}}},n.mapValue.fields[e.get(s)]=r),n=r}return n.mapValue.fields}applyChanges(e,n,s){Ns(n,((r,i)=>e[r]=i));for(const r of s)delete e[r]}clone(){return new ht(ar(this.value))}}function Fp(t){const e=[];return Ns(t.fields,((n,s)=>{const r=new qe([n]);if(Ti(s)){const i=Fp(s.mapValue).fields;if(i.length===0)e.push(r);else for(const o of i)e.push(r.child(o))}else e.push(r)})),new Nt(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ve{constructor(e,n,s,r,i,o){this.key=e,this.documentType=n,this.version=s,this.readTime=r,this.data=i,this.documentState=o}static newInvalidDocument(e){return new Ve(e,0,G.min(),G.min(),ht.empty(),0)}static newFoundDocument(e,n,s){return new Ve(e,1,n,G.min(),s,0)}static newNoDocument(e,n){return new Ve(e,2,n,G.min(),ht.empty(),0)}static newUnknownDocument(e,n){return new Ve(e,3,n,G.min(),ht.empty(),2)}convertToFoundDocument(e,n){return this.version=e,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=ht.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=ht.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=G.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof Ve&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new Ve(this.key,this.documentType,this.version,this.readTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dI{constructor(e,n=null,s=[],r=[],i=null,o=null,a=null){this.path=e,this.collectionGroup=n,this.orderBy=s,this.filters=r,this.limit=i,this.startAt=o,this.endAt=a,this.ht=null}}function fh(t,e=null,n=[],s=[],r=null,i=null,o=null){return new dI(t,e,n,s,r,i,o)}function ml(t){const e=K(t);if(e.ht===null){let n=e.path.canonicalString();e.collectionGroup!==null&&(n+="|cg:"+e.collectionGroup),n+="|f:",n+=e.filters.map((s=>{return(r=s).field.canonicalString()+r.op.toString()+us(r.value);var r})).join(","),n+="|ob:",n+=e.orderBy.map((s=>(function(r){return r.field.canonicalString()+r.dir})(s))).join(","),Ho(e.limit)||(n+="|l:",n+=e.limit),e.startAt&&(n+="|lb:",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map((s=>us(s))).join(",")),e.endAt&&(n+="|ub:",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map((s=>us(s))).join(",")),e.ht=n}return e.ht}function pI(t){let e=t.path.canonicalString();return t.collectionGroup!==null&&(e+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(e+=`, filters: [${t.filters.map((n=>{return`${(s=n).field.canonicalString()} ${s.op} ${us(s.value)}`;var s})).join(", ")}]`),Ho(t.limit)||(e+=", limit: "+t.limit),t.orderBy.length>0&&(e+=`, orderBy: [${t.orderBy.map((n=>(function(s){return`${s.field.canonicalString()} (${s.dir})`})(n))).join(", ")}]`),t.startAt&&(e+=", startAt: ",e+=t.startAt.inclusive?"b:":"a:",e+=t.startAt.position.map((n=>us(n))).join(",")),t.endAt&&(e+=", endAt: ",e+=t.endAt.inclusive?"a:":"b:",e+=t.endAt.position.map((n=>us(n))).join(",")),`Target(${e})`}function yl(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let r=0;r<t.orderBy.length;r++)if(!II(t.orderBy[r],e.orderBy[r]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let r=0;r<t.filters.length;r++)if(n=t.filters[r],s=e.filters[r],n.op!==s.op||!n.field.isEqual(s.field)||!Lt(n.value,s.value))return!1;var n,s;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!ph(t.startAt,e.startAt)&&ph(t.endAt,e.endAt)}function dc(t){return L.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}class et extends class{}{constructor(e,n,s){super(),this.field=e,this.op=n,this.value=s}static create(e,n,s){return e.isKeyField()?n==="in"||n==="not-in"?this.lt(e,n,s):new gI(e,n,s):n==="array-contains"?new vI(e,s):n==="in"?new _I(e,s):n==="not-in"?new wI(e,s):n==="array-contains-any"?new EI(e,s):new et(e,n,s)}static lt(e,n,s){return n==="in"?new mI(e,s):new yI(e,s)}matches(e){const n=e.data.field(this.field);return this.op==="!="?n!==null&&this.ft(Es(n,this.value)):n!==null&&Qn(this.value)===Qn(n)&&this.ft(Es(n,this.value))}ft(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return q()}}dt(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}}class gI extends et{constructor(e,n,s){super(e,n,s),this.key=L.fromName(s.referenceValue)}matches(e){const n=L.comparator(e.key,this.key);return this.ft(n)}}class mI extends et{constructor(e,n){super(e,"in",n),this.keys=Vp("in",n)}matches(e){return this.keys.some((n=>n.isEqual(e.key)))}}class yI extends et{constructor(e,n){super(e,"not-in",n),this.keys=Vp("not-in",n)}matches(e){return!this.keys.some((n=>n.isEqual(e.key)))}}function Vp(t,e){var n;return(((n=e.arrayValue)===null||n===void 0?void 0:n.values)||[]).map((s=>L.fromName(s.referenceValue)))}class vI extends et{constructor(e,n){super(e,"array-contains",n)}matches(e){const n=e.data.field(this.field);return gl(n)&&Ar(n.arrayValue,this.value)}}class _I extends et{constructor(e,n){super(e,"in",n)}matches(e){const n=e.data.field(this.field);return n!==null&&Ar(this.value.arrayValue,n)}}class wI extends et{constructor(e,n){super(e,"not-in",n)}matches(e){if(Ar(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=e.data.field(this.field);return n!==null&&!Ar(this.value.arrayValue,n)}}class EI extends et{constructor(e,n){super(e,"array-contains-any",n)}matches(e){const n=e.data.field(this.field);return!(!gl(n)||!n.arrayValue.values)&&n.arrayValue.values.some((s=>Ar(this.value.arrayValue,s)))}}class to{constructor(e,n){this.position=e,this.inclusive=n}}class cr{constructor(e,n="asc"){this.field=e,this.dir=n}}function II(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}function dh(t,e,n){let s=0;for(let r=0;r<t.position.length;r++){const i=e[r],o=t.position[r];if(i.field.isKeyField()?s=L.comparator(L.fromName(o.referenceValue),n.key):s=Es(o,n.data.field(i.field)),i.dir==="desc"&&(s*=-1),s!==0)break}return s}function ph(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let n=0;n<t.position.length;n++)if(!Lt(t.position[n],e.position[n]))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qr{constructor(e,n=null,s=[],r=[],i=null,o="F",a=null,c=null){this.path=e,this.collectionGroup=n,this.explicitOrderBy=s,this.filters=r,this.limit=i,this.limitType=o,this.startAt=a,this.endAt=c,this._t=null,this.wt=null,this.startAt,this.endAt}}function bI(t,e,n,s,r,i,o,a){return new Qr(t,e,n,s,r,i,o,a)}function vl(t){return new Qr(t)}function gh(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function $p(t){return t.explicitOrderBy.length>0?t.explicitOrderBy[0].field:null}function Bp(t){for(const e of t.filters)if(e.dt())return e.field;return null}function jp(t){return t.collectionGroup!==null}function kr(t){const e=K(t);if(e._t===null){e._t=[];const n=Bp(e),s=$p(e);if(n!==null&&s===null)n.isKeyField()||e._t.push(new cr(n)),e._t.push(new cr(qe.keyField(),"asc"));else{let r=!1;for(const i of e.explicitOrderBy)e._t.push(i),i.field.isKeyField()&&(r=!0);if(!r){const i=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";e._t.push(new cr(qe.keyField(),i))}}}return e._t}function Zt(t){const e=K(t);if(!e.wt)if(e.limitType==="F")e.wt=fh(e.path,e.collectionGroup,kr(e),e.filters,e.limit,e.startAt,e.endAt);else{const n=[];for(const i of kr(e)){const o=i.dir==="desc"?"asc":"desc";n.push(new cr(i.field,o))}const s=e.endAt?new to(e.endAt.position,e.endAt.inclusive):null,r=e.startAt?new to(e.startAt.position,e.startAt.inclusive):null;e.wt=fh(e.path,e.collectionGroup,n,e.filters,e.limit,s,r)}return e.wt}function pc(t,e,n){return new Qr(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,n,t.startAt,t.endAt)}function Ko(t,e){return yl(Zt(t),Zt(e))&&t.limitType===e.limitType}function qp(t){return`${ml(Zt(t))}|lt:${t.limitType}`}function gc(t){return`Query(target=${pI(Zt(t))}; limitType=${t.limitType})`}function _l(t,e){return e.isFoundDocument()&&(function(n,s){const r=s.key.path;return n.collectionGroup!==null?s.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(r):L.isDocumentKey(n.path)?n.path.isEqual(r):n.path.isImmediateParentOf(r)})(t,e)&&(function(n,s){for(const r of n.explicitOrderBy)if(!r.field.isKeyField()&&s.data.field(r.field)===null)return!1;return!0})(t,e)&&(function(n,s){for(const r of n.filters)if(!r.matches(s))return!1;return!0})(t,e)&&(function(n,s){return!(n.startAt&&!(function(r,i,o){const a=dh(r,i,o);return r.inclusive?a<=0:a<0})(n.startAt,kr(n),s)||n.endAt&&!(function(r,i,o){const a=dh(r,i,o);return r.inclusive?a>=0:a>0})(n.endAt,kr(n),s))})(t,e)}function TI(t){return t.collectionGroup||(t.path.length%2==1?t.path.lastSegment():t.path.get(t.path.length-2))}function Hp(t){return(e,n)=>{let s=!1;for(const r of kr(t)){const i=SI(r,e,n);if(i!==0)return i;s=s||r.field.isKeyField()}return 0}}function SI(t,e,n){const s=t.field.isKeyField()?L.comparator(e.key,n.key):(function(r,i,o){const a=i.data.field(r),c=o.data.field(r);return a!==null&&c!==null?Es(a,c):q()})(t.field,e,n);switch(t.dir){case"asc":return s;case"desc":return-1*s;default:return q()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kp(t,e){if(t.gt){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:eo(e)?"-0":e}}function Wp(t){return{integerValue:""+t}}function CI(t,e){return hI(e)?Wp(e):Kp(t,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wo{constructor(){this._=void 0}}function AI(t,e,n){return t instanceof no?(function(s,r){const i={fields:{__type__:{stringValue:"server_timestamp"},__local_write_time__:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return r&&(i.fields.__previous_value__=r),{mapValue:i}})(n,e):t instanceof Dr?Gp(t,e):t instanceof Rr?Qp(t,e):(function(s,r){const i=zp(s,r),o=mh(i)+mh(s.yt);return fc(i)&&fc(s.yt)?Wp(o):Kp(s.It,o)})(t,e)}function kI(t,e,n){return t instanceof Dr?Gp(t,e):t instanceof Rr?Qp(t,e):n}function zp(t,e){return t instanceof so?fc(n=e)||(function(s){return!!s&&"doubleValue"in s})(n)?e:{integerValue:0}:null;var n}class no extends Wo{}class Dr extends Wo{constructor(e){super(),this.elements=e}}function Gp(t,e){const n=Yp(e);for(const s of t.elements)n.some((r=>Lt(r,s)))||n.push(s);return{arrayValue:{values:n}}}class Rr extends Wo{constructor(e){super(),this.elements=e}}function Qp(t,e){let n=Yp(e);for(const s of t.elements)n=n.filter((r=>!Lt(r,s)));return{arrayValue:{values:n}}}class so extends Wo{constructor(e,n){super(),this.It=e,this.yt=n}}function mh(t){return De(t.integerValue||t.doubleValue)}function Yp(t){return gl(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}function DI(t,e){return t.field.isEqual(e.field)&&(function(n,s){return n instanceof Dr&&s instanceof Dr||n instanceof Rr&&s instanceof Rr?_s(n.elements,s.elements,Lt):n instanceof so&&s instanceof so?Lt(n.yt,s.yt):n instanceof no&&s instanceof no})(t.transform,e.transform)}class RI{constructor(e,n){this.version=e,this.transformResults=n}}class Qt{constructor(e,n){this.updateTime=e,this.exists=n}static none(){return new Qt}static exists(e){return new Qt(void 0,e)}static updateTime(e){return new Qt(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Si(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}class zo{}function Xp(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new Zp(t.key,Qt.none()):new Yr(t.key,t.data,Qt.none());{const n=t.data,s=ht.empty();let r=new Ne(qe.comparator);for(let i of e.fields)if(!r.has(i)){let o=n.field(i);o===null&&i.length>1&&(i=i.popLast(),o=n.field(i)),o===null?s.delete(i):s.set(i,o),r=r.add(i)}return new es(t.key,s,new Nt(r.toArray()),Qt.none())}}function NI(t,e,n){t instanceof Yr?(function(s,r,i){const o=s.value.clone(),a=vh(s.fieldTransforms,r,i.transformResults);o.setAll(a),r.convertToFoundDocument(i.version,o).setHasCommittedMutations()})(t,e,n):t instanceof es?(function(s,r,i){if(!Si(s.precondition,r))return void r.convertToUnknownDocument(i.version);const o=vh(s.fieldTransforms,r,i.transformResults),a=r.data;a.setAll(Jp(s)),a.setAll(o),r.convertToFoundDocument(i.version,a).setHasCommittedMutations()})(t,e,n):(function(s,r,i){r.convertToNoDocument(i.version).setHasCommittedMutations()})(0,e,n)}function lr(t,e,n,s){return t instanceof Yr?(function(r,i,o,a){if(!Si(r.precondition,i))return o;const c=r.value.clone(),l=_h(r.fieldTransforms,a,i);return c.setAll(l),i.convertToFoundDocument(i.version,c).setHasLocalMutations(),null})(t,e,n,s):t instanceof es?(function(r,i,o,a){if(!Si(r.precondition,i))return o;const c=_h(r.fieldTransforms,a,i),l=i.data;return l.setAll(Jp(r)),l.setAll(c),i.convertToFoundDocument(i.version,l).setHasLocalMutations(),o===null?null:o.unionWith(r.fieldMask.fields).unionWith(r.fieldTransforms.map((u=>u.field)))})(t,e,n,s):(function(r,i,o){return Si(r.precondition,i)?(i.convertToNoDocument(i.version).setHasLocalMutations(),null):o})(t,e,n)}function OI(t,e){let n=null;for(const s of t.fieldTransforms){const r=e.data.field(s.field),i=zp(s.transform,r||null);i!=null&&(n===null&&(n=ht.empty()),n.set(s.field,i))}return n||null}function yh(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!(function(n,s){return n===void 0&&s===void 0||!(!n||!s)&&_s(n,s,((r,i)=>DI(r,i)))})(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}class Yr extends zo{constructor(e,n,s,r=[]){super(),this.key=e,this.value=n,this.precondition=s,this.fieldTransforms=r,this.type=0}getFieldMask(){return null}}class es extends zo{constructor(e,n,s,r,i=[]){super(),this.key=e,this.data=n,this.fieldMask=s,this.precondition=r,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function Jp(t){const e=new Map;return t.fieldMask.fields.forEach((n=>{if(!n.isEmpty()){const s=t.data.field(n);e.set(n,s)}})),e}function vh(t,e,n){const s=new Map;me(t.length===n.length);for(let r=0;r<n.length;r++){const i=t[r],o=i.transform,a=e.data.field(i.field);s.set(i.field,kI(o,a,n[r]))}return s}function _h(t,e,n){const s=new Map;for(const r of t){const i=r.transform,o=n.data.field(r.field);s.set(r.field,AI(i,o,e))}return s}class Zp extends zo{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class xI extends zo{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class PI{constructor(e){this.count=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ae,Z;function MI(t){switch(t){default:return q();case E.CANCELLED:case E.UNKNOWN:case E.DEADLINE_EXCEEDED:case E.RESOURCE_EXHAUSTED:case E.INTERNAL:case E.UNAVAILABLE:case E.UNAUTHENTICATED:return!1;case E.INVALID_ARGUMENT:case E.NOT_FOUND:case E.ALREADY_EXISTS:case E.PERMISSION_DENIED:case E.FAILED_PRECONDITION:case E.ABORTED:case E.OUT_OF_RANGE:case E.UNIMPLEMENTED:case E.DATA_LOSS:return!0}}function eg(t){if(t===void 0)return Jt("GRPC error has no .code"),E.UNKNOWN;switch(t){case Ae.OK:return E.OK;case Ae.CANCELLED:return E.CANCELLED;case Ae.UNKNOWN:return E.UNKNOWN;case Ae.DEADLINE_EXCEEDED:return E.DEADLINE_EXCEEDED;case Ae.RESOURCE_EXHAUSTED:return E.RESOURCE_EXHAUSTED;case Ae.INTERNAL:return E.INTERNAL;case Ae.UNAVAILABLE:return E.UNAVAILABLE;case Ae.UNAUTHENTICATED:return E.UNAUTHENTICATED;case Ae.INVALID_ARGUMENT:return E.INVALID_ARGUMENT;case Ae.NOT_FOUND:return E.NOT_FOUND;case Ae.ALREADY_EXISTS:return E.ALREADY_EXISTS;case Ae.PERMISSION_DENIED:return E.PERMISSION_DENIED;case Ae.FAILED_PRECONDITION:return E.FAILED_PRECONDITION;case Ae.ABORTED:return E.ABORTED;case Ae.OUT_OF_RANGE:return E.OUT_OF_RANGE;case Ae.UNIMPLEMENTED:return E.UNIMPLEMENTED;case Ae.DATA_LOSS:return E.DATA_LOSS;default:return q()}}(Z=Ae||(Ae={}))[Z.OK=0]="OK",Z[Z.CANCELLED=1]="CANCELLED",Z[Z.UNKNOWN=2]="UNKNOWN",Z[Z.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Z[Z.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Z[Z.NOT_FOUND=5]="NOT_FOUND",Z[Z.ALREADY_EXISTS=6]="ALREADY_EXISTS",Z[Z.PERMISSION_DENIED=7]="PERMISSION_DENIED",Z[Z.UNAUTHENTICATED=16]="UNAUTHENTICATED",Z[Z.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Z[Z.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Z[Z.ABORTED=10]="ABORTED",Z[Z.OUT_OF_RANGE=11]="OUT_OF_RANGE",Z[Z.UNIMPLEMENTED=12]="UNIMPLEMENTED",Z[Z.INTERNAL=13]="INTERNAL",Z[Z.UNAVAILABLE=14]="UNAVAILABLE",Z[Z.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Os{constructor(e,n){this.mapKeyFn=e,this.equalsFn=n,this.inner={},this.innerSize=0}get(e){const n=this.mapKeyFn(e),s=this.inner[n];if(s!==void 0){for(const[r,i]of s)if(this.equalsFn(r,e))return i}}has(e){return this.get(e)!==void 0}set(e,n){const s=this.mapKeyFn(e),r=this.inner[s];if(r===void 0)return this.inner[s]=[[e,n]],void this.innerSize++;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return void(r[i]=[e,n]);r.push([e,n]),this.innerSize++}delete(e){const n=this.mapKeyFn(e),s=this.inner[n];if(s===void 0)return!1;for(let r=0;r<s.length;r++)if(this.equalsFn(s[r][0],e))return s.length===1?delete this.inner[n]:s.splice(r,1),this.innerSize--,!0;return!1}forEach(e){Ns(this.inner,((n,s)=>{for(const[r,i]of s)e(r,i)}))}isEmpty(){return Mp(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const LI=new xe(L.comparator);function en(){return LI}const tg=new xe(L.comparator);function Qs(...t){let e=tg;for(const n of t)e=e.insert(n.key,n);return e}function ng(t){let e=tg;return t.forEach(((n,s)=>e=e.insert(n,s.overlayedDocument))),e}function Vn(){return ur()}function sg(){return ur()}function ur(){return new Os((t=>t.toString()),((t,e)=>t.isEqual(e)))}const UI=new xe(L.comparator),FI=new Ne(L.comparator);function J(...t){let e=FI;for(const n of t)e=e.add(n);return e}const VI=new Ne(ae);function rg(){return VI}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Go{constructor(e,n,s,r,i){this.snapshotVersion=e,this.targetChanges=n,this.targetMismatches=s,this.documentUpdates=r,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,n,s){const r=new Map;return r.set(e,Xr.createSynthesizedTargetChangeForCurrentChange(e,n,s)),new Go(G.min(),r,rg(),en(),J())}}class Xr{constructor(e,n,s,r,i){this.resumeToken=e,this.current=n,this.addedDocuments=s,this.modifiedDocuments=r,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,n,s){return new Xr(s,n,J(),J(),J())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ci{constructor(e,n,s,r){this.Tt=e,this.removedTargetIds=n,this.key=s,this.Et=r}}class ig{constructor(e,n){this.targetId=e,this.At=n}}class og{constructor(e,n,s=Ge.EMPTY_BYTE_STRING,r=null){this.state=e,this.targetIds=n,this.resumeToken=s,this.cause=r}}class wh{constructor(){this.Rt=0,this.bt=Ih(),this.Pt=Ge.EMPTY_BYTE_STRING,this.vt=!1,this.Vt=!0}get current(){return this.vt}get resumeToken(){return this.Pt}get St(){return this.Rt!==0}get Dt(){return this.Vt}Ct(e){e.approximateByteSize()>0&&(this.Vt=!0,this.Pt=e)}xt(){let e=J(),n=J(),s=J();return this.bt.forEach(((r,i)=>{switch(i){case 0:e=e.add(r);break;case 2:n=n.add(r);break;case 1:s=s.add(r);break;default:q()}})),new Xr(this.Pt,this.vt,e,n,s)}Nt(){this.Vt=!1,this.bt=Ih()}kt(e,n){this.Vt=!0,this.bt=this.bt.insert(e,n)}Ot(e){this.Vt=!0,this.bt=this.bt.remove(e)}Mt(){this.Rt+=1}Ft(){this.Rt-=1}$t(){this.Vt=!0,this.vt=!0}}class $I{constructor(e){this.Bt=e,this.Lt=new Map,this.Ut=en(),this.qt=Eh(),this.Kt=new Ne(ae)}Gt(e){for(const n of e.Tt)e.Et&&e.Et.isFoundDocument()?this.Qt(n,e.Et):this.jt(n,e.key,e.Et);for(const n of e.removedTargetIds)this.jt(n,e.key,e.Et)}Wt(e){this.forEachTarget(e,(n=>{const s=this.zt(n);switch(e.state){case 0:this.Ht(n)&&s.Ct(e.resumeToken);break;case 1:s.Ft(),s.St||s.Nt(),s.Ct(e.resumeToken);break;case 2:s.Ft(),s.St||this.removeTarget(n);break;case 3:this.Ht(n)&&(s.$t(),s.Ct(e.resumeToken));break;case 4:this.Ht(n)&&(this.Jt(n),s.Ct(e.resumeToken));break;default:q()}}))}forEachTarget(e,n){e.targetIds.length>0?e.targetIds.forEach(n):this.Lt.forEach(((s,r)=>{this.Ht(r)&&n(r)}))}Yt(e){const n=e.targetId,s=e.At.count,r=this.Xt(n);if(r){const i=r.target;if(dc(i))if(s===0){const o=new L(i.path);this.jt(n,o,Ve.newNoDocument(o,G.min()))}else me(s===1);else this.Zt(n)!==s&&(this.Jt(n),this.Kt=this.Kt.add(n))}}te(e){const n=new Map;this.Lt.forEach(((i,o)=>{const a=this.Xt(o);if(a){if(i.current&&dc(a.target)){const c=new L(a.target.path);this.Ut.get(c)!==null||this.ee(o,c)||this.jt(o,c,Ve.newNoDocument(c,e))}i.Dt&&(n.set(o,i.xt()),i.Nt())}}));let s=J();this.qt.forEach(((i,o)=>{let a=!0;o.forEachWhile((c=>{const l=this.Xt(c);return!l||l.purpose===2||(a=!1,!1)})),a&&(s=s.add(i))})),this.Ut.forEach(((i,o)=>o.setReadTime(e)));const r=new Go(e,n,this.Kt,this.Ut,s);return this.Ut=en(),this.qt=Eh(),this.Kt=new Ne(ae),r}Qt(e,n){if(!this.Ht(e))return;const s=this.ee(e,n.key)?2:0;this.zt(e).kt(n.key,s),this.Ut=this.Ut.insert(n.key,n),this.qt=this.qt.insert(n.key,this.ne(n.key).add(e))}jt(e,n,s){if(!this.Ht(e))return;const r=this.zt(e);this.ee(e,n)?r.kt(n,1):r.Ot(n),this.qt=this.qt.insert(n,this.ne(n).delete(e)),s&&(this.Ut=this.Ut.insert(n,s))}removeTarget(e){this.Lt.delete(e)}Zt(e){const n=this.zt(e).xt();return this.Bt.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}Mt(e){this.zt(e).Mt()}zt(e){let n=this.Lt.get(e);return n||(n=new wh,this.Lt.set(e,n)),n}ne(e){let n=this.qt.get(e);return n||(n=new Ne(ae),this.qt=this.qt.insert(e,n)),n}Ht(e){const n=this.Xt(e)!==null;return n||P("WatchChangeAggregator","Detected inactive target",e),n}Xt(e){const n=this.Lt.get(e);return n&&n.St?null:this.Bt.se(e)}Jt(e){this.Lt.set(e,new wh),this.Bt.getRemoteKeysForTarget(e).forEach((n=>{this.jt(e,n,null)}))}ee(e,n){return this.Bt.getRemoteKeysForTarget(e).has(n)}}function Eh(){return new xe(L.comparator)}function Ih(){return new xe(L.comparator)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const BI={asc:"ASCENDING",desc:"DESCENDING"},jI={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"};class qI{constructor(e,n){this.databaseId=e,this.gt=n}}function ro(t,e){return t.gt?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function ag(t,e){return t.gt?e.toBase64():e.toUint8Array()}function HI(t,e){return ro(t,e.toTimestamp())}function Yt(t){return me(!!t),G.fromTimestamp((function(e){const n=bn(e);return new Re(n.seconds,n.nanos)})(t))}function wl(t,e){return(function(n){return new ye(["projects",n.projectId,"databases",n.database])})(t).child("documents").child(e).canonicalString()}function cg(t){const e=ye.fromString(t);return me(hg(e)),e}function mc(t,e){return wl(t.databaseId,e.path)}function Na(t,e){const n=cg(e);if(n.get(1)!==t.databaseId.projectId)throw new R(E.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+n.get(1)+" vs "+t.databaseId.projectId);if(n.get(3)!==t.databaseId.database)throw new R(E.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+n.get(3)+" vs "+t.databaseId.database);return new L(lg(n))}function yc(t,e){return wl(t.databaseId,e)}function KI(t){const e=cg(t);return e.length===4?ye.emptyPath():lg(e)}function vc(t){return new ye(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function lg(t){return me(t.length>4&&t.get(4)==="documents"),t.popFirst(5)}function bh(t,e,n){return{name:mc(t,e),fields:n.value.mapValue.fields}}function WI(t,e){let n;if("targetChange"in e){e.targetChange;const s=(function(c){return c==="NO_CHANGE"?0:c==="ADD"?1:c==="REMOVE"?2:c==="CURRENT"?3:c==="RESET"?4:q()})(e.targetChange.targetChangeType||"NO_CHANGE"),r=e.targetChange.targetIds||[],i=(function(c,l){return c.gt?(me(l===void 0||typeof l=="string"),Ge.fromBase64String(l||"")):(me(l===void 0||l instanceof Uint8Array),Ge.fromUint8Array(l||new Uint8Array))})(t,e.targetChange.resumeToken),o=e.targetChange.cause,a=o&&(function(c){const l=c.code===void 0?E.UNKNOWN:eg(c.code);return new R(l,c.message||"")})(o);n=new og(s,r,i,a||null)}else if("documentChange"in e){e.documentChange;const s=e.documentChange;s.document,s.document.name,s.document.updateTime;const r=Na(t,s.document.name),i=Yt(s.document.updateTime),o=new ht({mapValue:{fields:s.document.fields}}),a=Ve.newFoundDocument(r,i,o),c=s.targetIds||[],l=s.removedTargetIds||[];n=new Ci(c,l,a.key,a)}else if("documentDelete"in e){e.documentDelete;const s=e.documentDelete;s.document;const r=Na(t,s.document),i=s.readTime?Yt(s.readTime):G.min(),o=Ve.newNoDocument(r,i),a=s.removedTargetIds||[];n=new Ci([],a,o.key,o)}else if("documentRemove"in e){e.documentRemove;const s=e.documentRemove;s.document;const r=Na(t,s.document),i=s.removedTargetIds||[];n=new Ci([],i,r,null)}else{if(!("filter"in e))return q();{e.filter;const s=e.filter;s.targetId;const r=s.count||0,i=new PI(r),o=s.targetId;n=new ig(o,i)}}return n}function zI(t,e){let n;if(e instanceof Yr)n={update:bh(t,e.key,e.value)};else if(e instanceof Zp)n={delete:mc(t,e.key)};else if(e instanceof es)n={update:bh(t,e.key,e.data),updateMask:sb(e.fieldMask)};else{if(!(e instanceof xI))return q();n={verify:mc(t,e.key)}}return e.fieldTransforms.length>0&&(n.updateTransforms=e.fieldTransforms.map((s=>(function(r,i){const o=i.transform;if(o instanceof no)return{fieldPath:i.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(o instanceof Dr)return{fieldPath:i.field.canonicalString(),appendMissingElements:{values:o.elements}};if(o instanceof Rr)return{fieldPath:i.field.canonicalString(),removeAllFromArray:{values:o.elements}};if(o instanceof so)return{fieldPath:i.field.canonicalString(),increment:o.yt};throw q()})(0,s)))),e.precondition.isNone||(n.currentDocument=(function(s,r){return r.updateTime!==void 0?{updateTime:HI(s,r.updateTime)}:r.exists!==void 0?{exists:r.exists}:q()})(t,e.precondition)),n}function GI(t,e){return t&&t.length>0?(me(e!==void 0),t.map((n=>(function(s,r){let i=s.updateTime?Yt(s.updateTime):Yt(r);return i.isEqual(G.min())&&(i=Yt(r)),new RI(i,s.transformResults||[])})(n,e)))):[]}function QI(t,e){return{documents:[yc(t,e.path)]}}function YI(t,e){const n={structuredQuery:{}},s=e.path;e.collectionGroup!==null?(n.parent=yc(t,s),n.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(n.parent=yc(t,s.popLast()),n.structuredQuery.from=[{collectionId:s.lastSegment()}]);const r=(function(c){if(c.length===0)return;const l=c.map((u=>(function(h){if(h.op==="=="){if(hh(h.value))return{unaryFilter:{field:rs(h.field),op:"IS_NAN"}};if(uh(h.value))return{unaryFilter:{field:rs(h.field),op:"IS_NULL"}}}else if(h.op==="!="){if(hh(h.value))return{unaryFilter:{field:rs(h.field),op:"IS_NOT_NAN"}};if(uh(h.value))return{unaryFilter:{field:rs(h.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:rs(h.field),op:eb(h.op),value:h.value}}})(u)));return l.length===1?l[0]:{compositeFilter:{op:"AND",filters:l}}})(e.filters);r&&(n.structuredQuery.where=r);const i=(function(c){if(c.length!==0)return c.map((l=>(function(u){return{field:rs(u.field),direction:ZI(u.dir)}})(l)))})(e.orderBy);i&&(n.structuredQuery.orderBy=i);const o=(function(c,l){return c.gt||Ho(l)?l:{value:l}})(t,e.limit);var a;return o!==null&&(n.structuredQuery.limit=o),e.startAt&&(n.structuredQuery.startAt={before:(a=e.startAt).inclusive,values:a.position}),e.endAt&&(n.structuredQuery.endAt=(function(c){return{before:!c.inclusive,values:c.position}})(e.endAt)),n}function XI(t){let e=KI(t.parent);const n=t.structuredQuery,s=n.from?n.from.length:0;let r=null;if(s>0){me(s===1);const u=n.from[0];u.allDescendants?r=u.collectionId:e=e.child(u.collectionId)}let i=[];n.where&&(i=ug(n.where));let o=[];n.orderBy&&(o=n.orderBy.map((u=>(function(h){return new cr(cs(h.field),(function(p){switch(p){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(h.direction))})(u))));let a=null;n.limit&&(a=(function(u){let h;return h=typeof u=="object"?u.value:u,Ho(h)?null:h})(n.limit));let c=null;n.startAt&&(c=(function(u){const h=!!u.before,p=u.values||[];return new to(p,h)})(n.startAt));let l=null;return n.endAt&&(l=(function(u){const h=!u.before,p=u.values||[];return new to(p,h)})(n.endAt)),bI(e,r,o,i,a,"F",c,l)}function JI(t,e){const n=(function(s,r){switch(r){case 0:return null;case 1:return"existence-filter-mismatch";case 2:return"limbo-document";default:return q()}})(0,e.purpose);return n==null?null:{"goog-listen-tags":n}}function ug(t){return t?t.unaryFilter!==void 0?[nb(t)]:t.fieldFilter!==void 0?[tb(t)]:t.compositeFilter!==void 0?t.compositeFilter.filters.map((e=>ug(e))).reduce(((e,n)=>e.concat(n))):q():[]}function ZI(t){return BI[t]}function eb(t){return jI[t]}function rs(t){return{fieldPath:t.canonicalString()}}function cs(t){return qe.fromServerFormat(t.fieldPath)}function tb(t){return et.create(cs(t.fieldFilter.field),(function(e){switch(e){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return q()}})(t.fieldFilter.op),t.fieldFilter.value)}function nb(t){switch(t.unaryFilter.op){case"IS_NAN":const e=cs(t.unaryFilter.field);return et.create(e,"==",{doubleValue:NaN});case"IS_NULL":const n=cs(t.unaryFilter.field);return et.create(n,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const s=cs(t.unaryFilter.field);return et.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const r=cs(t.unaryFilter.field);return et.create(r,"!=",{nullValue:"NULL_VALUE"});default:return q()}}function sb(t){const e=[];return t.fields.forEach((n=>e.push(n.canonicalString()))),{fieldPaths:e}}function hg(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rb{constructor(e,n,s,r){this.batchId=e,this.localWriteTime=n,this.baseMutations=s,this.mutations=r}applyToRemoteDocument(e,n){const s=n.mutationResults;for(let r=0;r<this.mutations.length;r++){const i=this.mutations[r];i.key.isEqual(e.key)&&NI(i,e,s[r])}}applyToLocalView(e,n){for(const s of this.baseMutations)s.key.isEqual(e.key)&&(n=lr(s,e,n,this.localWriteTime));for(const s of this.mutations)s.key.isEqual(e.key)&&(n=lr(s,e,n,this.localWriteTime));return n}applyToLocalDocumentSet(e,n){const s=sg();return this.mutations.forEach((r=>{const i=e.get(r.key),o=i.overlayedDocument;let a=this.applyToLocalView(o,i.mutatedFields);a=n.has(r.key)?null:a;const c=Xp(o,a);c!==null&&s.set(r.key,c),o.isValidDocument()||o.convertToNoDocument(G.min())})),s}keys(){return this.mutations.reduce(((e,n)=>e.add(n.key)),J())}isEqual(e){return this.batchId===e.batchId&&_s(this.mutations,e.mutations,((n,s)=>yh(n,s)))&&_s(this.baseMutations,e.baseMutations,((n,s)=>yh(n,s)))}}class El{constructor(e,n,s,r){this.batch=e,this.commitVersion=n,this.mutationResults=s,this.docVersions=r}static from(e,n,s){me(e.mutations.length===s.length);let r=UI;const i=e.mutations;for(let o=0;o<i.length;o++)r=r.insert(i[o].key,s[o].version);return new El(e,n,s,r)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ib{constructor(e,n){this.largestBatchId=e,this.mutation=n}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hn{constructor(e,n,s,r,i=G.min(),o=G.min(),a=Ge.EMPTY_BYTE_STRING){this.target=e,this.targetId=n,this.purpose=s,this.sequenceNumber=r,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=a}withSequenceNumber(e){return new Hn(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken)}withResumeToken(e,n){return new Hn(this.target,this.targetId,this.purpose,this.sequenceNumber,n,this.lastLimboFreeSnapshotVersion,e)}withLastLimboFreeSnapshotVersion(e){return new Hn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ob{constructor(e){this.re=e}}function ab(t){const e=XI({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?pc(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cb{constructor(){this.Ye=new lb}addToCollectionParentIndex(e,n){return this.Ye.add(n),T.resolve()}getCollectionParents(e,n){return T.resolve(this.Ye.getEntries(n))}addFieldIndex(e,n){return T.resolve()}deleteFieldIndex(e,n){return T.resolve()}getDocumentsMatchingTarget(e,n){return T.resolve(null)}getIndexType(e,n){return T.resolve(0)}getFieldIndexes(e,n){return T.resolve([])}getNextCollectionGroupToUpdate(e){return T.resolve(null)}getMinOffset(e,n){return T.resolve(In.min())}getMinOffsetFromCollectionGroup(e,n){return T.resolve(In.min())}updateCollectionGroup(e,n,s){return T.resolve()}updateIndexEntries(e,n){return T.resolve()}}class lb{constructor(){this.index={}}add(e){const n=e.lastSegment(),s=e.popLast(),r=this.index[n]||new Ne(ye.comparator),i=!r.has(s);return this.index[n]=r.add(s),i}has(e){const n=e.lastSegment(),s=e.popLast(),r=this.index[n];return r&&r.has(s)}getEntries(e){return(this.index[e]||new Ne(ye.comparator)).toArray()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Is{constructor(e){this.bn=e}next(){return this.bn+=2,this.bn}static Pn(){return new Is(0)}static vn(){return new Is(-1)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ub{constructor(){this.changes=new Os((e=>e.toString()),((e,n)=>e.isEqual(n))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,n){this.assertNotApplied(),this.changes.set(e,Ve.newInvalidDocument(e).setReadTime(n))}getEntry(e,n){this.assertNotApplied();const s=this.changes.get(n);return s!==void 0?T.resolve(s):this.getFromCache(e,n)}getEntries(e,n){return this.getAllFromCache(e,n)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hb{constructor(e,n){this.overlayedDocument=e,this.mutatedFields=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fb{constructor(e,n,s,r){this.remoteDocumentCache=e,this.mutationQueue=n,this.documentOverlayCache=s,this.indexManager=r}getDocument(e,n){let s=null;return this.documentOverlayCache.getOverlay(e,n).next((r=>(s=r,this.getBaseDocument(e,n,s)))).next((r=>(s!==null&&lr(s.mutation,r,Nt.empty(),Re.now()),r)))}getDocuments(e,n){return this.remoteDocumentCache.getEntries(e,n).next((s=>this.getLocalViewOfDocuments(e,s,J()).next((()=>s))))}getLocalViewOfDocuments(e,n,s=J()){const r=Vn();return this.populateOverlays(e,r,n).next((()=>this.computeViews(e,n,r,s).next((i=>{let o=Qs();return i.forEach(((a,c)=>{o=o.insert(a,c.overlayedDocument)})),o}))))}getOverlayedDocuments(e,n){const s=Vn();return this.populateOverlays(e,s,n).next((()=>this.computeViews(e,n,s,J())))}populateOverlays(e,n,s){const r=[];return s.forEach((i=>{n.has(i)||r.push(i)})),this.documentOverlayCache.getOverlays(e,r).next((i=>{i.forEach(((o,a)=>{n.set(o,a)}))}))}computeViews(e,n,s,r){let i=en();const o=ur(),a=ur();return n.forEach(((c,l)=>{const u=s.get(l.key);r.has(l.key)&&(u===void 0||u.mutation instanceof es)?i=i.insert(l.key,l):u!==void 0&&(o.set(l.key,u.mutation.getFieldMask()),lr(u.mutation,l,u.mutation.getFieldMask(),Re.now()))})),this.recalculateAndSaveOverlays(e,i).next((c=>(c.forEach(((l,u)=>o.set(l,u))),n.forEach(((l,u)=>{var h;return a.set(l,new hb(u,(h=o.get(l))!==null&&h!==void 0?h:null))})),a)))}recalculateAndSaveOverlays(e,n){const s=ur();let r=new xe(((o,a)=>o-a)),i=J();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,n).next((o=>{for(const a of o)a.keys().forEach((c=>{const l=n.get(c);if(l===null)return;let u=s.get(c)||Nt.empty();u=a.applyToLocalView(l,u),s.set(c,u);const h=(r.get(a.batchId)||J()).add(c);r=r.insert(a.batchId,h)}))})).next((()=>{const o=[],a=r.getReverseIterator();for(;a.hasNext();){const c=a.getNext(),l=c.key,u=c.value,h=sg();u.forEach((p=>{if(!i.has(p)){const g=Xp(n.get(p),s.get(p));g!==null&&h.set(p,g),i=i.add(p)}})),o.push(this.documentOverlayCache.saveOverlays(e,l,h))}return T.waitFor(o)})).next((()=>s))}recalculateAndSaveOverlaysForDocumentKeys(e,n){return this.remoteDocumentCache.getEntries(e,n).next((s=>this.recalculateAndSaveOverlays(e,s)))}getDocumentsMatchingQuery(e,n,s){return(function(r){return L.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0})(n)?this.getDocumentsMatchingDocumentQuery(e,n.path):jp(n)?this.getDocumentsMatchingCollectionGroupQuery(e,n,s):this.getDocumentsMatchingCollectionQuery(e,n,s)}getNextDocuments(e,n,s,r){return this.remoteDocumentCache.getAllFromCollectionGroup(e,n,s,r).next((i=>{const o=r-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,n,s.largestBatchId,r-i.size):T.resolve(Vn());let a=-1,c=i;return o.next((l=>T.forEach(l,((u,h)=>(a<h.largestBatchId&&(a=h.largestBatchId),i.get(u)?T.resolve():this.getBaseDocument(e,u,h).next((p=>{c=c.insert(u,p)}))))).next((()=>this.populateOverlays(e,l,i))).next((()=>this.computeViews(e,c,l,J()))).next((u=>({batchId:a,changes:ng(u)})))))}))}getDocumentsMatchingDocumentQuery(e,n){return this.getDocument(e,new L(n)).next((s=>{let r=Qs();return s.isFoundDocument()&&(r=r.insert(s.key,s)),r}))}getDocumentsMatchingCollectionGroupQuery(e,n,s){const r=n.collectionGroup;let i=Qs();return this.indexManager.getCollectionParents(e,r).next((o=>T.forEach(o,(a=>{const c=(function(l,u){return new Qr(u,null,l.explicitOrderBy.slice(),l.filters.slice(),l.limit,l.limitType,l.startAt,l.endAt)})(n,a.child(r));return this.getDocumentsMatchingCollectionQuery(e,c,s).next((l=>{l.forEach(((u,h)=>{i=i.insert(u,h)}))}))})).next((()=>i))))}getDocumentsMatchingCollectionQuery(e,n,s){let r;return this.remoteDocumentCache.getAllFromCollection(e,n.path,s).next((i=>(r=i,this.documentOverlayCache.getOverlaysForCollection(e,n.path,s.largestBatchId)))).next((i=>{i.forEach(((a,c)=>{const l=c.getKey();r.get(l)===null&&(r=r.insert(l,Ve.newInvalidDocument(l)))}));let o=Qs();return r.forEach(((a,c)=>{const l=i.get(a);l!==void 0&&lr(l.mutation,c,Nt.empty(),Re.now()),_l(n,c)&&(o=o.insert(a,c))})),o}))}getBaseDocument(e,n,s){return s===null||s.mutation.type===1?this.remoteDocumentCache.getEntry(e,n):T.resolve(Ve.newInvalidDocument(n))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class db{constructor(e){this.It=e,this.Zn=new Map,this.ts=new Map}getBundleMetadata(e,n){return T.resolve(this.Zn.get(n))}saveBundleMetadata(e,n){var s;return this.Zn.set(n.id,{id:(s=n).id,version:s.version,createTime:Yt(s.createTime)}),T.resolve()}getNamedQuery(e,n){return T.resolve(this.ts.get(n))}saveNamedQuery(e,n){return this.ts.set(n.name,(function(s){return{name:s.name,query:ab(s.bundledQuery),readTime:Yt(s.readTime)}})(n)),T.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pb{constructor(){this.overlays=new xe(L.comparator),this.es=new Map}getOverlay(e,n){return T.resolve(this.overlays.get(n))}getOverlays(e,n){const s=Vn();return T.forEach(n,(r=>this.getOverlay(e,r).next((i=>{i!==null&&s.set(r,i)})))).next((()=>s))}saveOverlays(e,n,s){return s.forEach(((r,i)=>{this.ue(e,n,i)})),T.resolve()}removeOverlaysForBatchId(e,n,s){const r=this.es.get(s);return r!==void 0&&(r.forEach((i=>this.overlays=this.overlays.remove(i))),this.es.delete(s)),T.resolve()}getOverlaysForCollection(e,n,s){const r=Vn(),i=n.length+1,o=new L(n.child("")),a=this.overlays.getIteratorFrom(o);for(;a.hasNext();){const c=a.getNext().value,l=c.getKey();if(!n.isPrefixOf(l.path))break;l.path.length===i&&c.largestBatchId>s&&r.set(c.getKey(),c)}return T.resolve(r)}getOverlaysForCollectionGroup(e,n,s,r){let i=new xe(((l,u)=>l-u));const o=this.overlays.getIterator();for(;o.hasNext();){const l=o.getNext().value;if(l.getKey().getCollectionGroup()===n&&l.largestBatchId>s){let u=i.get(l.largestBatchId);u===null&&(u=Vn(),i=i.insert(l.largestBatchId,u)),u.set(l.getKey(),l)}}const a=Vn(),c=i.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach(((l,u)=>a.set(l,u))),!(a.size()>=r)););return T.resolve(a)}ue(e,n,s){const r=this.overlays.get(s.key);if(r!==null){const o=this.es.get(r.largestBatchId).delete(s.key);this.es.set(r.largestBatchId,o)}this.overlays=this.overlays.insert(s.key,new ib(n,s));let i=this.es.get(n);i===void 0&&(i=J(),this.es.set(n,i)),this.es.set(n,i.add(s.key))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Il{constructor(){this.ns=new Ne(Pe.ss),this.rs=new Ne(Pe.os)}isEmpty(){return this.ns.isEmpty()}addReference(e,n){const s=new Pe(e,n);this.ns=this.ns.add(s),this.rs=this.rs.add(s)}us(e,n){e.forEach((s=>this.addReference(s,n)))}removeReference(e,n){this.cs(new Pe(e,n))}hs(e,n){e.forEach((s=>this.removeReference(s,n)))}ls(e){const n=new L(new ye([])),s=new Pe(n,e),r=new Pe(n,e+1),i=[];return this.rs.forEachInRange([s,r],(o=>{this.cs(o),i.push(o.key)})),i}fs(){this.ns.forEach((e=>this.cs(e)))}cs(e){this.ns=this.ns.delete(e),this.rs=this.rs.delete(e)}ds(e){const n=new L(new ye([])),s=new Pe(n,e),r=new Pe(n,e+1);let i=J();return this.rs.forEachInRange([s,r],(o=>{i=i.add(o.key)})),i}containsKey(e){const n=new Pe(e,0),s=this.ns.firstAfterOrEqual(n);return s!==null&&e.isEqual(s.key)}}class Pe{constructor(e,n){this.key=e,this._s=n}static ss(e,n){return L.comparator(e.key,n.key)||ae(e._s,n._s)}static os(e,n){return ae(e._s,n._s)||L.comparator(e.key,n.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gb{constructor(e,n){this.indexManager=e,this.referenceDelegate=n,this.mutationQueue=[],this.ws=1,this.gs=new Ne(Pe.ss)}checkEmpty(e){return T.resolve(this.mutationQueue.length===0)}addMutationBatch(e,n,s,r){const i=this.ws;this.ws++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new rb(i,n,s,r);this.mutationQueue.push(o);for(const a of r)this.gs=this.gs.add(new Pe(a.key,i)),this.indexManager.addToCollectionParentIndex(e,a.key.path.popLast());return T.resolve(o)}lookupMutationBatch(e,n){return T.resolve(this.ys(n))}getNextMutationBatchAfterBatchId(e,n){const s=n+1,r=this.ps(s),i=r<0?0:r;return T.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return T.resolve(this.mutationQueue.length===0?-1:this.ws-1)}getAllMutationBatches(e){return T.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,n){const s=new Pe(n,0),r=new Pe(n,Number.POSITIVE_INFINITY),i=[];return this.gs.forEachInRange([s,r],(o=>{const a=this.ys(o._s);i.push(a)})),T.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,n){let s=new Ne(ae);return n.forEach((r=>{const i=new Pe(r,0),o=new Pe(r,Number.POSITIVE_INFINITY);this.gs.forEachInRange([i,o],(a=>{s=s.add(a._s)}))})),T.resolve(this.Is(s))}getAllMutationBatchesAffectingQuery(e,n){const s=n.path,r=s.length+1;let i=s;L.isDocumentKey(i)||(i=i.child(""));const o=new Pe(new L(i),0);let a=new Ne(ae);return this.gs.forEachWhile((c=>{const l=c.key.path;return!!s.isPrefixOf(l)&&(l.length===r&&(a=a.add(c._s)),!0)}),o),T.resolve(this.Is(a))}Is(e){const n=[];return e.forEach((s=>{const r=this.ys(s);r!==null&&n.push(r)})),n}removeMutationBatch(e,n){me(this.Ts(n.batchId,"removed")===0),this.mutationQueue.shift();let s=this.gs;return T.forEach(n.mutations,(r=>{const i=new Pe(r.key,n.batchId);return s=s.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,r.key)})).next((()=>{this.gs=s}))}An(e){}containsKey(e,n){const s=new Pe(n,0),r=this.gs.firstAfterOrEqual(s);return T.resolve(n.isEqual(r&&r.key))}performConsistencyCheck(e){return this.mutationQueue.length,T.resolve()}Ts(e,n){return this.ps(e)}ps(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}ys(e){const n=this.ps(e);return n<0||n>=this.mutationQueue.length?null:this.mutationQueue[n]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mb{constructor(e){this.Es=e,this.docs=new xe(L.comparator),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,n){const s=n.key,r=this.docs.get(s),i=r?r.size:0,o=this.Es(n);return this.docs=this.docs.insert(s,{document:n.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,s.path.popLast())}removeEntry(e){const n=this.docs.get(e);n&&(this.docs=this.docs.remove(e),this.size-=n.size)}getEntry(e,n){const s=this.docs.get(n);return T.resolve(s?s.document.mutableCopy():Ve.newInvalidDocument(n))}getEntries(e,n){let s=en();return n.forEach((r=>{const i=this.docs.get(r);s=s.insert(r,i?i.document.mutableCopy():Ve.newInvalidDocument(r))})),T.resolve(s)}getAllFromCollection(e,n,s){let r=en();const i=new L(n.child("")),o=this.docs.getIteratorFrom(i);for(;o.hasNext();){const{key:a,value:{document:c}}=o.getNext();if(!n.isPrefixOf(a.path))break;a.path.length>n.length+1||oI(iI(c),s)<=0||(r=r.insert(c.key,c.mutableCopy()))}return T.resolve(r)}getAllFromCollectionGroup(e,n,s,r){q()}As(e,n){return T.forEach(this.docs,(s=>n(s)))}newChangeBuffer(e){return new yb(this)}getSize(e){return T.resolve(this.size)}}class yb extends ub{constructor(e){super(),this.Yn=e}applyChanges(e){const n=[];return this.changes.forEach(((s,r)=>{r.isValidDocument()?n.push(this.Yn.addEntry(e,r)):this.Yn.removeEntry(s)})),T.waitFor(n)}getFromCache(e,n){return this.Yn.getEntry(e,n)}getAllFromCache(e,n){return this.Yn.getEntries(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vb{constructor(e){this.persistence=e,this.Rs=new Os((n=>ml(n)),yl),this.lastRemoteSnapshotVersion=G.min(),this.highestTargetId=0,this.bs=0,this.Ps=new Il,this.targetCount=0,this.vs=Is.Pn()}forEachTarget(e,n){return this.Rs.forEach(((s,r)=>n(r))),T.resolve()}getLastRemoteSnapshotVersion(e){return T.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return T.resolve(this.bs)}allocateTargetId(e){return this.highestTargetId=this.vs.next(),T.resolve(this.highestTargetId)}setTargetsMetadata(e,n,s){return s&&(this.lastRemoteSnapshotVersion=s),n>this.bs&&(this.bs=n),T.resolve()}Dn(e){this.Rs.set(e.target,e);const n=e.targetId;n>this.highestTargetId&&(this.vs=new Is(n),this.highestTargetId=n),e.sequenceNumber>this.bs&&(this.bs=e.sequenceNumber)}addTargetData(e,n){return this.Dn(n),this.targetCount+=1,T.resolve()}updateTargetData(e,n){return this.Dn(n),T.resolve()}removeTargetData(e,n){return this.Rs.delete(n.target),this.Ps.ls(n.targetId),this.targetCount-=1,T.resolve()}removeTargets(e,n,s){let r=0;const i=[];return this.Rs.forEach(((o,a)=>{a.sequenceNumber<=n&&s.get(a.targetId)===null&&(this.Rs.delete(o),i.push(this.removeMatchingKeysForTargetId(e,a.targetId)),r++)})),T.waitFor(i).next((()=>r))}getTargetCount(e){return T.resolve(this.targetCount)}getTargetData(e,n){const s=this.Rs.get(n)||null;return T.resolve(s)}addMatchingKeys(e,n,s){return this.Ps.us(n,s),T.resolve()}removeMatchingKeys(e,n,s){this.Ps.hs(n,s);const r=this.persistence.referenceDelegate,i=[];return r&&n.forEach((o=>{i.push(r.markPotentiallyOrphaned(e,o))})),T.waitFor(i)}removeMatchingKeysForTargetId(e,n){return this.Ps.ls(n),T.resolve()}getMatchingKeysForTargetId(e,n){const s=this.Ps.ds(n);return T.resolve(s)}containsKey(e,n){return T.resolve(this.Ps.containsKey(n))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _b{constructor(e,n){this.Vs={},this.overlays={},this.Ss=new pl(0),this.Ds=!1,this.Ds=!0,this.referenceDelegate=e(this),this.Cs=new vb(this),this.indexManager=new cb,this.remoteDocumentCache=(function(s){return new mb(s)})((s=>this.referenceDelegate.xs(s))),this.It=new ob(n),this.Ns=new db(this.It)}start(){return Promise.resolve()}shutdown(){return this.Ds=!1,Promise.resolve()}get started(){return this.Ds}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let n=this.overlays[e.toKey()];return n||(n=new pb,this.overlays[e.toKey()]=n),n}getMutationQueue(e,n){let s=this.Vs[e.toKey()];return s||(s=new gb(n,this.referenceDelegate),this.Vs[e.toKey()]=s),s}getTargetCache(){return this.Cs}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ns}runTransaction(e,n,s){P("MemoryPersistence","Starting transaction:",e);const r=new wb(this.Ss.next());return this.referenceDelegate.ks(),s(r).next((i=>this.referenceDelegate.Os(r).next((()=>i)))).toPromise().then((i=>(r.raiseOnCommittedEvent(),i)))}Ms(e,n){return T.or(Object.values(this.Vs).map((s=>()=>s.containsKey(e,n))))}}class wb extends cI{constructor(e){super(),this.currentSequenceNumber=e}}class bl{constructor(e){this.persistence=e,this.Fs=new Il,this.$s=null}static Bs(e){return new bl(e)}get Ls(){if(this.$s)return this.$s;throw q()}addReference(e,n,s){return this.Fs.addReference(s,n),this.Ls.delete(s.toString()),T.resolve()}removeReference(e,n,s){return this.Fs.removeReference(s,n),this.Ls.add(s.toString()),T.resolve()}markPotentiallyOrphaned(e,n){return this.Ls.add(n.toString()),T.resolve()}removeTarget(e,n){this.Fs.ls(n.targetId).forEach((r=>this.Ls.add(r.toString())));const s=this.persistence.getTargetCache();return s.getMatchingKeysForTargetId(e,n.targetId).next((r=>{r.forEach((i=>this.Ls.add(i.toString())))})).next((()=>s.removeTargetData(e,n)))}ks(){this.$s=new Set}Os(e){const n=this.persistence.getRemoteDocumentCache().newChangeBuffer();return T.forEach(this.Ls,(s=>{const r=L.fromPath(s);return this.Us(e,r).next((i=>{i||n.removeEntry(r,G.min())}))})).next((()=>(this.$s=null,n.apply(e))))}updateLimboDocument(e,n){return this.Us(e,n).next((s=>{s?this.Ls.delete(n.toString()):this.Ls.add(n.toString())}))}xs(e){return 0}Us(e,n){return T.or([()=>T.resolve(this.Fs.containsKey(n)),()=>this.persistence.getTargetCache().containsKey(e,n),()=>this.persistence.Ms(e,n)])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tl{constructor(e,n,s,r){this.targetId=e,this.fromCache=n,this.Si=s,this.Di=r}static Ci(e,n){let s=J(),r=J();for(const i of n.docChanges)switch(i.type){case 0:s=s.add(i.doc.key);break;case 1:r=r.add(i.doc.key)}return new Tl(e,n.fromCache,s,r)}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Eb{constructor(){this.xi=!1}initialize(e,n){this.Ni=e,this.indexManager=n,this.xi=!0}getDocumentsMatchingQuery(e,n,s,r){return this.ki(e,n).next((i=>i||this.Oi(e,n,r,s))).next((i=>i||this.Mi(e,n)))}ki(e,n){if(gh(n))return T.resolve(null);let s=Zt(n);return this.indexManager.getIndexType(e,s).next((r=>r===0?null:(n.limit!==null&&r===1&&(n=pc(n,null,"F"),s=Zt(n)),this.indexManager.getDocumentsMatchingTarget(e,s).next((i=>{const o=J(...i);return this.Ni.getDocuments(e,o).next((a=>this.indexManager.getMinOffset(e,s).next((c=>{const l=this.Fi(n,a);return this.$i(n,l,o,c.readTime)?this.ki(e,pc(n,null,"F")):this.Bi(e,l,n,c)}))))})))))}Oi(e,n,s,r){return gh(n)||r.isEqual(G.min())?this.Mi(e,n):this.Ni.getDocuments(e,s).next((i=>{const o=this.Fi(n,i);return this.$i(n,o,s,r)?this.Mi(e,n):(ih()<=oe.DEBUG&&P("QueryEngine","Re-using previous result from %s to execute query: %s",r.toString(),gc(n)),this.Bi(e,o,n,rI(r,-1)))}))}Fi(e,n){let s=new Ne(Hp(e));return n.forEach(((r,i)=>{_l(e,i)&&(s=s.add(i))})),s}$i(e,n,s,r){if(e.limit===null)return!1;if(s.size!==n.size)return!0;const i=e.limitType==="F"?n.last():n.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(r)>0)}Mi(e,n){return ih()<=oe.DEBUG&&P("QueryEngine","Using full collection scan to execute query:",gc(n)),this.Ni.getDocumentsMatchingQuery(e,n,In.min())}Bi(e,n,s,r){return this.Ni.getDocumentsMatchingQuery(e,s,r).next((i=>(n.forEach((o=>{i=i.insert(o.key,o)})),i)))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ib{constructor(e,n,s,r){this.persistence=e,this.Li=n,this.It=r,this.Ui=new xe(ae),this.qi=new Os((i=>ml(i)),yl),this.Ki=new Map,this.Gi=e.getRemoteDocumentCache(),this.Cs=e.getTargetCache(),this.Ns=e.getBundleCache(),this.Qi(s)}Qi(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new fb(this.Gi,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Gi.setIndexManager(this.indexManager),this.Li.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(n=>e.collect(n,this.Ui)))}}function bb(t,e,n,s){return new Ib(t,e,n,s)}async function fg(t,e){const n=K(t);return await n.persistence.runTransaction("Handle user change","readonly",(s=>{let r;return n.mutationQueue.getAllMutationBatches(s).next((i=>(r=i,n.Qi(e),n.mutationQueue.getAllMutationBatches(s)))).next((i=>{const o=[],a=[];let c=J();for(const l of r){o.push(l.batchId);for(const u of l.mutations)c=c.add(u.key)}for(const l of i){a.push(l.batchId);for(const u of l.mutations)c=c.add(u.key)}return n.localDocuments.getDocuments(s,c).next((l=>({ji:l,removedBatchIds:o,addedBatchIds:a})))}))}))}function Tb(t,e){const n=K(t);return n.persistence.runTransaction("Acknowledge batch","readwrite-primary",(s=>{const r=e.batch.keys(),i=n.Gi.newChangeBuffer({trackRemovals:!0});return(function(o,a,c,l){const u=c.batch,h=u.keys();let p=T.resolve();return h.forEach((g=>{p=p.next((()=>l.getEntry(a,g))).next((y=>{const b=c.docVersions.get(g);me(b!==null),y.version.compareTo(b)<0&&(u.applyToRemoteDocument(y,c),y.isValidDocument()&&(y.setReadTime(c.commitVersion),l.addEntry(y)))}))})),p.next((()=>o.mutationQueue.removeMutationBatch(a,u)))})(n,s,e,i).next((()=>i.apply(s))).next((()=>n.mutationQueue.performConsistencyCheck(s))).next((()=>n.documentOverlayCache.removeOverlaysForBatchId(s,r,e.batch.batchId))).next((()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(s,(function(o){let a=J();for(let c=0;c<o.mutationResults.length;++c)o.mutationResults[c].transformResults.length>0&&(a=a.add(o.batch.mutations[c].key));return a})(e)))).next((()=>n.localDocuments.getDocuments(s,r)))}))}function dg(t){const e=K(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(n=>e.Cs.getLastRemoteSnapshotVersion(n)))}function Sb(t,e){const n=K(t),s=e.snapshotVersion;let r=n.Ui;return n.persistence.runTransaction("Apply remote event","readwrite-primary",(i=>{const o=n.Gi.newChangeBuffer({trackRemovals:!0});r=n.Ui;const a=[];e.targetChanges.forEach(((u,h)=>{const p=r.get(h);if(!p)return;a.push(n.Cs.removeMatchingKeys(i,u.removedDocuments,h).next((()=>n.Cs.addMatchingKeys(i,u.addedDocuments,h))));let g=p.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.has(h)?g=g.withResumeToken(Ge.EMPTY_BYTE_STRING,G.min()).withLastLimboFreeSnapshotVersion(G.min()):u.resumeToken.approximateByteSize()>0&&(g=g.withResumeToken(u.resumeToken,s)),r=r.insert(h,g),(function(y,b,D){return y.resumeToken.approximateByteSize()===0||b.snapshotVersion.toMicroseconds()-y.snapshotVersion.toMicroseconds()>=3e8?!0:D.addedDocuments.size+D.modifiedDocuments.size+D.removedDocuments.size>0})(p,g,u)&&a.push(n.Cs.updateTargetData(i,g))}));let c=en(),l=J();if(e.documentUpdates.forEach((u=>{e.resolvedLimboDocuments.has(u)&&a.push(n.persistence.referenceDelegate.updateLimboDocument(i,u))})),a.push(Cb(i,o,e.documentUpdates).next((u=>{c=u.Wi,l=u.zi}))),!s.isEqual(G.min())){const u=n.Cs.getLastRemoteSnapshotVersion(i).next((h=>n.Cs.setTargetsMetadata(i,i.currentSequenceNumber,s)));a.push(u)}return T.waitFor(a).next((()=>o.apply(i))).next((()=>n.localDocuments.getLocalViewOfDocuments(i,c,l))).next((()=>c))})).then((i=>(n.Ui=r,i)))}function Cb(t,e,n){let s=J(),r=J();return n.forEach((i=>s=s.add(i))),e.getEntries(t,s).next((i=>{let o=en();return n.forEach(((a,c)=>{const l=i.get(a);c.isFoundDocument()!==l.isFoundDocument()&&(r=r.add(a)),c.isNoDocument()&&c.version.isEqual(G.min())?(e.removeEntry(a,c.readTime),o=o.insert(a,c)):!l.isValidDocument()||c.version.compareTo(l.version)>0||c.version.compareTo(l.version)===0&&l.hasPendingWrites?(e.addEntry(c),o=o.insert(a,c)):P("LocalStore","Ignoring outdated watch update for ",a,". Current version:",l.version," Watch version:",c.version)})),{Wi:o,zi:r}}))}function Ab(t,e){const n=K(t);return n.persistence.runTransaction("Get next mutation batch","readonly",(s=>(e===void 0&&(e=-1),n.mutationQueue.getNextMutationBatchAfterBatchId(s,e))))}function kb(t,e){const n=K(t);return n.persistence.runTransaction("Allocate target","readwrite",(s=>{let r;return n.Cs.getTargetData(s,e).next((i=>i?(r=i,T.resolve(r)):n.Cs.allocateTargetId(s).next((o=>(r=new Hn(e,o,0,s.currentSequenceNumber),n.Cs.addTargetData(s,r).next((()=>r)))))))})).then((s=>{const r=n.Ui.get(s.targetId);return(r===null||s.snapshotVersion.compareTo(r.snapshotVersion)>0)&&(n.Ui=n.Ui.insert(s.targetId,s),n.qi.set(e,s.targetId)),s}))}async function _c(t,e,n){const s=K(t),r=s.Ui.get(e),i=n?"readwrite":"readwrite-primary";try{n||await s.persistence.runTransaction("Release target",i,(o=>s.persistence.referenceDelegate.removeTarget(o,r)))}catch(o){if(!Gr(o))throw o;P("LocalStore",`Failed to update sequence numbers for target ${e}: ${o}`)}s.Ui=s.Ui.remove(e),s.qi.delete(r.target)}function Th(t,e,n){const s=K(t);let r=G.min(),i=J();return s.persistence.runTransaction("Execute query","readonly",(o=>(function(a,c,l){const u=K(a),h=u.qi.get(l);return h!==void 0?T.resolve(u.Ui.get(h)):u.Cs.getTargetData(c,l)})(s,o,Zt(e)).next((a=>{if(a)return r=a.lastLimboFreeSnapshotVersion,s.Cs.getMatchingKeysForTargetId(o,a.targetId).next((c=>{i=c}))})).next((()=>s.Li.getDocumentsMatchingQuery(o,e,n?r:G.min(),n?i:J()))).next((a=>(Db(s,TI(e),a),{documents:a,Hi:i})))))}function Db(t,e,n){let s=t.Ki.get(e)||G.min();n.forEach(((r,i)=>{i.readTime.compareTo(s)>0&&(s=i.readTime)})),t.Ki.set(e,s)}class Sh{constructor(){this.activeTargetIds=rg()}er(e){this.activeTargetIds=this.activeTargetIds.add(e)}nr(e){this.activeTargetIds=this.activeTargetIds.delete(e)}tr(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class Rb{constructor(){this.Lr=new Sh,this.Ur={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,n,s){}addLocalQueryTarget(e){return this.Lr.er(e),this.Ur[e]||"not-current"}updateQueryState(e,n,s){this.Ur[e]=n}removeLocalQueryTarget(e){this.Lr.nr(e)}isLocalQueryTarget(e){return this.Lr.activeTargetIds.has(e)}clearQueryState(e){delete this.Ur[e]}getAllActiveQueryTargets(){return this.Lr.activeTargetIds}isActiveQueryTarget(e){return this.Lr.activeTargetIds.has(e)}start(){return this.Lr=new Sh,Promise.resolve()}handleUserChange(e,n,s){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nb{qr(e){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ch{constructor(){this.Kr=()=>this.Gr(),this.Qr=()=>this.jr(),this.Wr=[],this.zr()}qr(e){this.Wr.push(e)}shutdown(){window.removeEventListener("online",this.Kr),window.removeEventListener("offline",this.Qr)}zr(){window.addEventListener("online",this.Kr),window.addEventListener("offline",this.Qr)}Gr(){P("ConnectivityMonitor","Network connectivity changed: AVAILABLE");for(const e of this.Wr)e(0)}jr(){P("ConnectivityMonitor","Network connectivity changed: UNAVAILABLE");for(const e of this.Wr)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ob={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xb{constructor(e){this.Hr=e.Hr,this.Jr=e.Jr}Yr(e){this.Xr=e}Zr(e){this.eo=e}onMessage(e){this.no=e}close(){this.Jr()}send(e){this.Hr(e)}so(){this.Xr()}io(e){this.eo(e)}ro(e){this.no(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pb extends class{constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const n=e.ssl?"https":"http";this.oo=n+"://"+e.host,this.uo="projects/"+this.databaseId.projectId+"/databases/"+this.databaseId.database+"/documents"}get co(){return!1}ao(e,n,s,r,i){const o=this.ho(e,n);P("RestConnection","Sending: ",o,s);const a={};return this.lo(a,r,i),this.fo(e,o,a,s).then((c=>(P("RestConnection","Received: ",c),c)),(c=>{throw uc("RestConnection",`${e} failed with error: `,c,"url: ",o,"request:",s),c}))}_o(e,n,s,r,i,o){return this.ao(e,n,s,r,i)}lo(e,n,s){e["X-Goog-Api-Client"]="gl-js/ fire/"+Rs,e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),n&&n.headers.forEach(((r,i)=>e[i]=r)),s&&s.headers.forEach(((r,i)=>e[i]=r))}ho(e,n){const s=Ob[e];return`${this.oo}/v1/${n}:${s}`}}{constructor(e){super(e),this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams}fo(e,n,s,r){return new Promise(((i,o)=>{const a=new GE;a.setWithCredentials(!0),a.listenOnce(KE.COMPLETE,(()=>{var l;try{switch(a.getLastErrorCode()){case Ra.NO_ERROR:const u=a.getResponseJson();P("Connection","XHR received:",JSON.stringify(u)),i(u);break;case Ra.TIMEOUT:P("Connection",'RPC "'+e+'" timed out'),o(new R(E.DEADLINE_EXCEEDED,"Request time out"));break;case Ra.HTTP_ERROR:const h=a.getStatus();if(P("Connection",'RPC "'+e+'" failed with status:',h,"response text:",a.getResponseText()),h>0){let p=a.getResponseJson();Array.isArray(p)&&(p=p[0]);const g=(l=p)===null||l===void 0?void 0:l.error;if(g&&g.status&&g.message){const y=(function(b){const D=b.toLowerCase().replace(/_/g,"-");return Object.values(E).indexOf(D)>=0?D:E.UNKNOWN})(g.status);o(new R(y,g.message))}else o(new R(E.UNKNOWN,"Server responded with status "+a.getStatus()))}else o(new R(E.UNAVAILABLE,"Connection failed."));break;default:q()}}finally{P("Connection",'RPC "'+e+'" completed.')}}));const c=JSON.stringify(r);a.send(n,"POST",c,s,15)}))}wo(e,n,s){const r=[this.oo,"/","google.firestore.v1.Firestore","/",e,"/channel"],i=qE(),o=HE(),a={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling};this.useFetchStreams&&(a.xmlHttpFactory=new zE({})),this.lo(a.initMessageHeaders,n,s),a.encodeInitMessageHeaders=!0;const c=r.join("");P("Connection","Creating WebChannel: "+c,a);const l=i.createWebChannel(c,a);let u=!1,h=!1;const p=new xb({Hr:y=>{h?P("Connection","Not sending because WebChannel is closed:",y):(u||(P("Connection","Opening WebChannel transport."),l.open(),u=!0),P("Connection","WebChannel sending:",y),l.send(y))},Jr:()=>l.close()}),g=(y,b,D)=>{y.listen(b,(V=>{try{D(V)}catch(x){setTimeout((()=>{throw x}),0)}}))};return g(l,mi.EventType.OPEN,(()=>{h||P("Connection","WebChannel transport opened.")})),g(l,mi.EventType.CLOSE,(()=>{h||(h=!0,P("Connection","WebChannel transport closed"),p.io())})),g(l,mi.EventType.ERROR,(y=>{h||(h=!0,uc("Connection","WebChannel transport errored:",y),p.io(new R(E.UNAVAILABLE,"The operation could not be completed")))})),g(l,mi.EventType.MESSAGE,(y=>{var b;if(!h){const D=y.data[0];me(!!D);const V=D,x=V.error||((b=V[0])===null||b===void 0?void 0:b.error);if(x){P("Connection","WebChannel received error:",x);const Q=x.status;let Y=(function(H){const ce=Ae[H];if(ce!==void 0)return eg(ce)})(Q),te=x.message;Y===void 0&&(Y=E.INTERNAL,te="Unknown error status: "+Q+" with message "+x.message),h=!0,p.io(new R(Y,te)),l.close()}else P("Connection","WebChannel received:",D),p.ro(D)}})),g(o,WE.STAT_EVENT,(y=>{y.stat===sh.PROXY?P("Connection","Detected buffering proxy"):y.stat===sh.NOPROXY&&P("Connection","Detected no buffering proxy")})),setTimeout((()=>{p.so()}),0),p}}function Oa(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qo(t){return new qI(t,!0)}class pg{constructor(e,n,s=1e3,r=1.5,i=6e4){this.Hs=e,this.timerId=n,this.mo=s,this.yo=r,this.po=i,this.Io=0,this.To=null,this.Eo=Date.now(),this.reset()}reset(){this.Io=0}Ao(){this.Io=this.po}Ro(e){this.cancel();const n=Math.floor(this.Io+this.bo()),s=Math.max(0,Date.now()-this.Eo),r=Math.max(0,n-s);r>0&&P("ExponentialBackoff",`Backing off for ${r} ms (base delay: ${this.Io} ms, delay with jitter: ${n} ms, last attempt: ${s} ms ago)`),this.To=this.Hs.enqueueAfterDelay(this.timerId,r,(()=>(this.Eo=Date.now(),e()))),this.Io*=this.yo,this.Io<this.mo&&(this.Io=this.mo),this.Io>this.po&&(this.Io=this.po)}Po(){this.To!==null&&(this.To.skipDelay(),this.To=null)}cancel(){this.To!==null&&(this.To.cancel(),this.To=null)}bo(){return(Math.random()-.5)*this.Io}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gg{constructor(e,n,s,r,i,o,a,c){this.Hs=e,this.vo=s,this.Vo=r,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=a,this.listener=c,this.state=0,this.So=0,this.Do=null,this.Co=null,this.stream=null,this.xo=new pg(e,n)}No(){return this.state===1||this.state===5||this.ko()}ko(){return this.state===2||this.state===3}start(){this.state!==4?this.auth():this.Oo()}async stop(){this.No()&&await this.close(0)}Mo(){this.state=0,this.xo.reset()}Fo(){this.ko()&&this.Do===null&&(this.Do=this.Hs.enqueueAfterDelay(this.vo,6e4,(()=>this.$o())))}Bo(e){this.Lo(),this.stream.send(e)}async $o(){if(this.ko())return this.close(0)}Lo(){this.Do&&(this.Do.cancel(),this.Do=null)}Uo(){this.Co&&(this.Co.cancel(),this.Co=null)}async close(e,n){this.Lo(),this.Uo(),this.xo.cancel(),this.So++,e!==4?this.xo.reset():n&&n.code===E.RESOURCE_EXHAUSTED?(Jt(n.toString()),Jt("Using maximum backoff delay to prevent overloading the backend."),this.xo.Ao()):n&&n.code===E.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.qo(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Zr(n)}qo(){}auth(){this.state=1;const e=this.Ko(this.So),n=this.So;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([s,r])=>{this.So===n&&this.Go(s,r)}),(s=>{e((()=>{const r=new R(E.UNKNOWN,"Fetching auth token failed: "+s.message);return this.Qo(r)}))}))}Go(e,n){const s=this.Ko(this.So);this.stream=this.jo(e,n),this.stream.Yr((()=>{s((()=>(this.state=2,this.Co=this.Hs.enqueueAfterDelay(this.Vo,1e4,(()=>(this.ko()&&(this.state=3),Promise.resolve()))),this.listener.Yr())))})),this.stream.Zr((r=>{s((()=>this.Qo(r)))})),this.stream.onMessage((r=>{s((()=>this.onMessage(r)))}))}Oo(){this.state=5,this.xo.Ro((async()=>{this.state=0,this.start()}))}Qo(e){return P("PersistentStream",`close with error: ${e}`),this.stream=null,this.close(4,e)}Ko(e){return n=>{this.Hs.enqueueAndForget((()=>this.So===e?n():(P("PersistentStream","stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class Mb extends gg{constructor(e,n,s,r,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",n,s,r,o),this.It=i}jo(e,n){return this.connection.wo("Listen",e,n)}onMessage(e){this.xo.reset();const n=WI(this.It,e),s=(function(r){if(!("targetChange"in r))return G.min();const i=r.targetChange;return i.targetIds&&i.targetIds.length?G.min():i.readTime?Yt(i.readTime):G.min()})(e);return this.listener.Wo(n,s)}zo(e){const n={};n.database=vc(this.It),n.addTarget=(function(r,i){let o;const a=i.target;return o=dc(a)?{documents:QI(r,a)}:{query:YI(r,a)},o.targetId=i.targetId,i.resumeToken.approximateByteSize()>0?o.resumeToken=ag(r,i.resumeToken):i.snapshotVersion.compareTo(G.min())>0&&(o.readTime=ro(r,i.snapshotVersion.toTimestamp())),o})(this.It,e);const s=JI(this.It,e);s&&(n.labels=s),this.Bo(n)}Ho(e){const n={};n.database=vc(this.It),n.removeTarget=e,this.Bo(n)}}class Lb extends gg{constructor(e,n,s,r,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",n,s,r,o),this.It=i,this.Jo=!1}get Yo(){return this.Jo}start(){this.Jo=!1,this.lastStreamToken=void 0,super.start()}qo(){this.Jo&&this.Xo([])}jo(e,n){return this.connection.wo("Write",e,n)}onMessage(e){if(me(!!e.streamToken),this.lastStreamToken=e.streamToken,this.Jo){this.xo.reset();const n=GI(e.writeResults,e.commitTime),s=Yt(e.commitTime);return this.listener.Zo(s,n)}return me(!e.writeResults||e.writeResults.length===0),this.Jo=!0,this.listener.tu()}eu(){const e={};e.database=vc(this.It),this.Bo(e)}Xo(e){const n={streamToken:this.lastStreamToken,writes:e.map((s=>zI(this.It,s)))};this.Bo(n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ub extends class{}{constructor(e,n,s,r){super(),this.authCredentials=e,this.appCheckCredentials=n,this.connection=s,this.It=r,this.nu=!1}su(){if(this.nu)throw new R(E.FAILED_PRECONDITION,"The client has already been terminated.")}ao(e,n,s){return this.su(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([r,i])=>this.connection.ao(e,n,s,r,i))).catch((r=>{throw r.name==="FirebaseError"?(r.code===E.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),r):new R(E.UNKNOWN,r.toString())}))}_o(e,n,s,r){return this.su(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([i,o])=>this.connection._o(e,n,s,i,o,r))).catch((i=>{throw i.name==="FirebaseError"?(i.code===E.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new R(E.UNKNOWN,i.toString())}))}terminate(){this.nu=!0}}class Fb{constructor(e,n){this.asyncQueue=e,this.onlineStateHandler=n,this.state="Unknown",this.iu=0,this.ru=null,this.ou=!0}uu(){this.iu===0&&(this.cu("Unknown"),this.ru=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.ru=null,this.au("Backend didn't respond within 10 seconds."),this.cu("Offline"),Promise.resolve()))))}hu(e){this.state==="Online"?this.cu("Unknown"):(this.iu++,this.iu>=1&&(this.lu(),this.au(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.cu("Offline")))}set(e){this.lu(),this.iu=0,e==="Online"&&(this.ou=!1),this.cu(e)}cu(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}au(e){const n=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.ou?(Jt(n),this.ou=!1):P("OnlineStateTracker",n)}lu(){this.ru!==null&&(this.ru.cancel(),this.ru=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vb{constructor(e,n,s,r,i){this.localStore=e,this.datastore=n,this.asyncQueue=s,this.remoteSyncer={},this.fu=[],this.du=new Map,this._u=new Set,this.wu=[],this.mu=i,this.mu.qr((o=>{s.enqueueAndForget((async()=>{ts(this)&&(P("RemoteStore","Restarting streams for network reachability change."),await(async function(a){const c=K(a);c._u.add(4),await Jr(c),c.gu.set("Unknown"),c._u.delete(4),await Yo(c)})(this))}))})),this.gu=new Fb(s,r)}}async function Yo(t){if(ts(t))for(const e of t.wu)await e(!0)}async function Jr(t){for(const e of t.wu)await e(!1)}function mg(t,e){const n=K(t);n.du.has(e.targetId)||(n.du.set(e.targetId,e),Al(n)?Cl(n):xs(n).ko()&&Sl(n,e))}function yg(t,e){const n=K(t),s=xs(n);n.du.delete(e),s.ko()&&vg(n,e),n.du.size===0&&(s.ko()?s.Fo():ts(n)&&n.gu.set("Unknown"))}function Sl(t,e){t.yu.Mt(e.targetId),xs(t).zo(e)}function vg(t,e){t.yu.Mt(e),xs(t).Ho(e)}function Cl(t){t.yu=new $I({getRemoteKeysForTarget:e=>t.remoteSyncer.getRemoteKeysForTarget(e),se:e=>t.du.get(e)||null}),xs(t).start(),t.gu.uu()}function Al(t){return ts(t)&&!xs(t).No()&&t.du.size>0}function ts(t){return K(t)._u.size===0}function _g(t){t.yu=void 0}async function $b(t){t.du.forEach(((e,n)=>{Sl(t,e)}))}async function Bb(t,e){_g(t),Al(t)?(t.gu.hu(e),Cl(t)):t.gu.set("Unknown")}async function jb(t,e,n){if(t.gu.set("Online"),e instanceof og&&e.state===2&&e.cause)try{await(async function(s,r){const i=r.cause;for(const o of r.targetIds)s.du.has(o)&&(await s.remoteSyncer.rejectListen(o,i),s.du.delete(o),s.yu.removeTarget(o))})(t,e)}catch(s){P("RemoteStore","Failed to remove targets %s: %s ",e.targetIds.join(","),s),await io(t,s)}else if(e instanceof Ci?t.yu.Gt(e):e instanceof ig?t.yu.Yt(e):t.yu.Wt(e),!n.isEqual(G.min()))try{const s=await dg(t.localStore);n.compareTo(s)>=0&&await(function(r,i){const o=r.yu.te(i);return o.targetChanges.forEach(((a,c)=>{if(a.resumeToken.approximateByteSize()>0){const l=r.du.get(c);l&&r.du.set(c,l.withResumeToken(a.resumeToken,i))}})),o.targetMismatches.forEach((a=>{const c=r.du.get(a);if(!c)return;r.du.set(a,c.withResumeToken(Ge.EMPTY_BYTE_STRING,c.snapshotVersion)),vg(r,a);const l=new Hn(c.target,a,1,c.sequenceNumber);Sl(r,l)})),r.remoteSyncer.applyRemoteEvent(o)})(t,n)}catch(s){P("RemoteStore","Failed to raise snapshot:",s),await io(t,s)}}async function io(t,e,n){if(!Gr(e))throw e;t._u.add(1),await Jr(t),t.gu.set("Offline"),n||(n=()=>dg(t.localStore)),t.asyncQueue.enqueueRetryable((async()=>{P("RemoteStore","Retrying IndexedDB access"),await n(),t._u.delete(1),await Yo(t)}))}function wg(t,e){return e().catch((n=>io(t,n,e)))}async function Xo(t){const e=K(t),n=Tn(e);let s=e.fu.length>0?e.fu[e.fu.length-1].batchId:-1;for(;qb(e);)try{const r=await Ab(e.localStore,s);if(r===null){e.fu.length===0&&n.Fo();break}s=r.batchId,Hb(e,r)}catch(r){await io(e,r)}Eg(e)&&Ig(e)}function qb(t){return ts(t)&&t.fu.length<10}function Hb(t,e){t.fu.push(e);const n=Tn(t);n.ko()&&n.Yo&&n.Xo(e.mutations)}function Eg(t){return ts(t)&&!Tn(t).No()&&t.fu.length>0}function Ig(t){Tn(t).start()}async function Kb(t){Tn(t).eu()}async function Wb(t){const e=Tn(t);for(const n of t.fu)e.Xo(n.mutations)}async function zb(t,e,n){const s=t.fu.shift(),r=El.from(s,e,n);await wg(t,(()=>t.remoteSyncer.applySuccessfulWrite(r))),await Xo(t)}async function Gb(t,e){e&&Tn(t).Yo&&await(async function(n,s){if(r=s.code,MI(r)&&r!==E.ABORTED){const i=n.fu.shift();Tn(n).Mo(),await wg(n,(()=>n.remoteSyncer.rejectFailedWrite(i.batchId,s))),await Xo(n)}var r})(t,e),Eg(t)&&Ig(t)}async function Ah(t,e){const n=K(t);n.asyncQueue.verifyOperationInProgress(),P("RemoteStore","RemoteStore received new credentials");const s=ts(n);n._u.add(3),await Jr(n),s&&n.gu.set("Unknown"),await n.remoteSyncer.handleCredentialChange(e),n._u.delete(3),await Yo(n)}async function Qb(t,e){const n=K(t);e?(n._u.delete(2),await Yo(n)):e||(n._u.add(2),await Jr(n),n.gu.set("Unknown"))}function xs(t){return t.pu||(t.pu=(function(e,n,s){const r=K(e);return r.su(),new Mb(n,r.connection,r.authCredentials,r.appCheckCredentials,r.It,s)})(t.datastore,t.asyncQueue,{Yr:$b.bind(null,t),Zr:Bb.bind(null,t),Wo:jb.bind(null,t)}),t.wu.push((async e=>{e?(t.pu.Mo(),Al(t)?Cl(t):t.gu.set("Unknown")):(await t.pu.stop(),_g(t))}))),t.pu}function Tn(t){return t.Iu||(t.Iu=(function(e,n,s){const r=K(e);return r.su(),new Lb(n,r.connection,r.authCredentials,r.appCheckCredentials,r.It,s)})(t.datastore,t.asyncQueue,{Yr:Kb.bind(null,t),Zr:Gb.bind(null,t),tu:Wb.bind(null,t),Zo:zb.bind(null,t)}),t.wu.push((async e=>{e?(t.Iu.Mo(),await Xo(t)):(await t.Iu.stop(),t.fu.length>0&&(P("RemoteStore",`Stopping write stream with ${t.fu.length} pending writes`),t.fu=[]))}))),t.Iu}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kl{constructor(e,n,s,r,i){this.asyncQueue=e,this.timerId=n,this.targetTimeMs=s,this.op=r,this.removalCallback=i,this.deferred=new vn,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((o=>{}))}static createAndSchedule(e,n,s,r,i){const o=Date.now()+s,a=new kl(e,n,o,r,i);return a.start(s),a}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new R(E.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Dl(t,e){if(Jt("AsyncQueue",`${e}: ${t}`),Gr(t))return new R(E.UNAVAILABLE,`${e}: ${t}`);throw t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hs{constructor(e){this.comparator=e?(n,s)=>e(n,s)||L.comparator(n.key,s.key):(n,s)=>L.comparator(n.key,s.key),this.keyedMap=Qs(),this.sortedSet=new xe(this.comparator)}static emptySet(e){return new hs(e.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const n=this.keyedMap.get(e);return n?this.sortedSet.indexOf(n):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((n,s)=>(e(n),!1)))}add(e){const n=this.delete(e.key);return n.copy(n.keyedMap.insert(e.key,e),n.sortedSet.insert(e,null))}delete(e){const n=this.get(e);return n?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(n)):this}isEqual(e){if(!(e instanceof hs)||this.size!==e.size)return!1;const n=this.sortedSet.getIterator(),s=e.sortedSet.getIterator();for(;n.hasNext();){const r=n.getNext().key,i=s.getNext().key;if(!r.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach((n=>{e.push(n.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,n){const s=new hs;return s.comparator=this.comparator,s.keyedMap=e,s.sortedSet=n,s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kh{constructor(){this.Tu=new xe(L.comparator)}track(e){const n=e.doc.key,s=this.Tu.get(n);s?e.type!==0&&s.type===3?this.Tu=this.Tu.insert(n,e):e.type===3&&s.type!==1?this.Tu=this.Tu.insert(n,{type:s.type,doc:e.doc}):e.type===2&&s.type===2?this.Tu=this.Tu.insert(n,{type:2,doc:e.doc}):e.type===2&&s.type===0?this.Tu=this.Tu.insert(n,{type:0,doc:e.doc}):e.type===1&&s.type===0?this.Tu=this.Tu.remove(n):e.type===1&&s.type===2?this.Tu=this.Tu.insert(n,{type:1,doc:s.doc}):e.type===0&&s.type===1?this.Tu=this.Tu.insert(n,{type:2,doc:e.doc}):q():this.Tu=this.Tu.insert(n,e)}Eu(){const e=[];return this.Tu.inorderTraversal(((n,s)=>{e.push(s)})),e}}class bs{constructor(e,n,s,r,i,o,a,c,l){this.query=e,this.docs=n,this.oldDocs=s,this.docChanges=r,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=a,this.excludesMetadataChanges=c,this.hasCachedResults=l}static fromInitialDocuments(e,n,s,r,i){const o=[];return n.forEach((a=>{o.push({type:0,doc:a})})),new bs(e,n,hs.emptySet(n),o,s,r,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Ko(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const n=this.docChanges,s=e.docChanges;if(n.length!==s.length)return!1;for(let r=0;r<n.length;r++)if(n[r].type!==s[r].type||!n[r].doc.isEqual(s[r].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yb{constructor(){this.Au=void 0,this.listeners=[]}}class Xb{constructor(){this.queries=new Os((e=>qp(e)),Ko),this.onlineState="Unknown",this.Ru=new Set}}async function bg(t,e){const n=K(t),s=e.query;let r=!1,i=n.queries.get(s);if(i||(r=!0,i=new Yb),r)try{i.Au=await n.onListen(s)}catch(o){const a=Dl(o,`Initialization of query '${gc(e.query)}' failed`);return void e.onError(a)}n.queries.set(s,i),i.listeners.push(e),e.bu(n.onlineState),i.Au&&e.Pu(i.Au)&&Rl(n)}async function Tg(t,e){const n=K(t),s=e.query;let r=!1;const i=n.queries.get(s);if(i){const o=i.listeners.indexOf(e);o>=0&&(i.listeners.splice(o,1),r=i.listeners.length===0)}if(r)return n.queries.delete(s),n.onUnlisten(s)}function Jb(t,e){const n=K(t);let s=!1;for(const r of e){const i=r.query,o=n.queries.get(i);if(o){for(const a of o.listeners)a.Pu(r)&&(s=!0);o.Au=r}}s&&Rl(n)}function Zb(t,e,n){const s=K(t),r=s.queries.get(e);if(r)for(const i of r.listeners)i.onError(n);s.queries.delete(e)}function Rl(t){t.Ru.forEach((e=>{e.next()}))}class Sg{constructor(e,n,s){this.query=e,this.vu=n,this.Vu=!1,this.Su=null,this.onlineState="Unknown",this.options=s||{}}Pu(e){if(!this.options.includeMetadataChanges){const s=[];for(const r of e.docChanges)r.type!==3&&s.push(r);e=new bs(e.query,e.docs,e.oldDocs,s,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let n=!1;return this.Vu?this.Du(e)&&(this.vu.next(e),n=!0):this.Cu(e,this.onlineState)&&(this.xu(e),n=!0),this.Su=e,n}onError(e){this.vu.error(e)}bu(e){this.onlineState=e;let n=!1;return this.Su&&!this.Vu&&this.Cu(this.Su,e)&&(this.xu(this.Su),n=!0),n}Cu(e,n){if(!e.fromCache)return!0;const s=n!=="Offline";return(!this.options.Nu||!s)&&(!e.docs.isEmpty()||e.hasCachedResults||n==="Offline")}Du(e){if(e.docChanges.length>0)return!0;const n=this.Su&&this.Su.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!n)&&this.options.includeMetadataChanges===!0}xu(e){e=bs.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Vu=!0,this.vu.next(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cg{constructor(e){this.key=e}}class Ag{constructor(e){this.key=e}}class eT{constructor(e,n){this.query=e,this.Uu=n,this.qu=null,this.hasCachedResults=!1,this.current=!1,this.Ku=J(),this.mutatedKeys=J(),this.Gu=Hp(e),this.Qu=new hs(this.Gu)}get ju(){return this.Uu}Wu(e,n){const s=n?n.zu:new kh,r=n?n.Qu:this.Qu;let i=n?n.mutatedKeys:this.mutatedKeys,o=r,a=!1;const c=this.query.limitType==="F"&&r.size===this.query.limit?r.last():null,l=this.query.limitType==="L"&&r.size===this.query.limit?r.first():null;if(e.inorderTraversal(((u,h)=>{const p=r.get(u),g=_l(this.query,h)?h:null,y=!!p&&this.mutatedKeys.has(p.key),b=!!g&&(g.hasLocalMutations||this.mutatedKeys.has(g.key)&&g.hasCommittedMutations);let D=!1;p&&g?p.data.isEqual(g.data)?y!==b&&(s.track({type:3,doc:g}),D=!0):this.Hu(p,g)||(s.track({type:2,doc:g}),D=!0,(c&&this.Gu(g,c)>0||l&&this.Gu(g,l)<0)&&(a=!0)):!p&&g?(s.track({type:0,doc:g}),D=!0):p&&!g&&(s.track({type:1,doc:p}),D=!0,(c||l)&&(a=!0)),D&&(g?(o=o.add(g),i=b?i.add(u):i.delete(u)):(o=o.delete(u),i=i.delete(u)))})),this.query.limit!==null)for(;o.size>this.query.limit;){const u=this.query.limitType==="F"?o.last():o.first();o=o.delete(u.key),i=i.delete(u.key),s.track({type:1,doc:u})}return{Qu:o,zu:s,$i:a,mutatedKeys:i}}Hu(e,n){return e.hasLocalMutations&&n.hasCommittedMutations&&!n.hasLocalMutations}applyChanges(e,n,s){const r=this.Qu;this.Qu=e.Qu,this.mutatedKeys=e.mutatedKeys;const i=e.zu.Eu();i.sort(((l,u)=>(function(h,p){const g=y=>{switch(y){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return q()}};return g(h)-g(p)})(l.type,u.type)||this.Gu(l.doc,u.doc))),this.Ju(s);const o=n?this.Yu():[],a=this.Ku.size===0&&this.current?1:0,c=a!==this.qu;return this.qu=a,i.length!==0||c?{snapshot:new bs(this.query,e.Qu,r,i,e.mutatedKeys,a===0,c,!1,!!s&&s.resumeToken.approximateByteSize()>0),Xu:o}:{Xu:o}}bu(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Qu:this.Qu,zu:new kh,mutatedKeys:this.mutatedKeys,$i:!1},!1)):{Xu:[]}}Zu(e){return!this.Uu.has(e)&&!!this.Qu.has(e)&&!this.Qu.get(e).hasLocalMutations}Ju(e){e&&(e.addedDocuments.forEach((n=>this.Uu=this.Uu.add(n))),e.modifiedDocuments.forEach((n=>{})),e.removedDocuments.forEach((n=>this.Uu=this.Uu.delete(n))),this.current=e.current)}Yu(){if(!this.current)return[];const e=this.Ku;this.Ku=J(),this.Qu.forEach((s=>{this.Zu(s.key)&&(this.Ku=this.Ku.add(s.key))}));const n=[];return e.forEach((s=>{this.Ku.has(s)||n.push(new Ag(s))})),this.Ku.forEach((s=>{e.has(s)||n.push(new Cg(s))})),n}tc(e){this.Uu=e.Hi,this.Ku=J();const n=this.Wu(e.documents);return this.applyChanges(n,!0)}ec(){return bs.fromInitialDocuments(this.query,this.Qu,this.mutatedKeys,this.qu===0,this.hasCachedResults)}}class tT{constructor(e,n,s){this.query=e,this.targetId=n,this.view=s}}class nT{constructor(e){this.key=e,this.nc=!1}}class sT{constructor(e,n,s,r,i,o){this.localStore=e,this.remoteStore=n,this.eventManager=s,this.sharedClientState=r,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.sc={},this.ic=new Os((a=>qp(a)),Ko),this.rc=new Map,this.oc=new Set,this.uc=new xe(L.comparator),this.cc=new Map,this.ac=new Il,this.hc={},this.lc=new Map,this.fc=Is.vn(),this.onlineState="Unknown",this.dc=void 0}get isPrimaryClient(){return this.dc===!0}}async function rT(t,e){const n=pT(t);let s,r;const i=n.ic.get(e);if(i)s=i.targetId,n.sharedClientState.addLocalQueryTarget(s),r=i.view.ec();else{const o=await kb(n.localStore,Zt(e));n.isPrimaryClient&&mg(n.remoteStore,o);const a=n.sharedClientState.addLocalQueryTarget(o.targetId);s=o.targetId,r=await iT(n,e,s,a==="current",o.resumeToken)}return r}async function iT(t,e,n,s,r){t._c=(h,p,g)=>(async function(y,b,D,V){let x=b.view.Wu(D);x.$i&&(x=await Th(y.localStore,b.query,!1).then((({documents:te})=>b.view.Wu(te,x))));const Q=V&&V.targetChanges.get(b.targetId),Y=b.view.applyChanges(x,y.isPrimaryClient,Q);return Rh(y,b.targetId,Y.Xu),Y.snapshot})(t,h,p,g);const i=await Th(t.localStore,e,!0),o=new eT(e,i.Hi),a=o.Wu(i.documents),c=Xr.createSynthesizedTargetChangeForCurrentChange(n,s&&t.onlineState!=="Offline",r),l=o.applyChanges(a,t.isPrimaryClient,c);Rh(t,n,l.Xu);const u=new tT(e,n,o);return t.ic.set(e,u),t.rc.has(n)?t.rc.get(n).push(e):t.rc.set(n,[e]),l.snapshot}async function oT(t,e){const n=K(t),s=n.ic.get(e),r=n.rc.get(s.targetId);if(r.length>1)return n.rc.set(s.targetId,r.filter((i=>!Ko(i,e)))),void n.ic.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(s.targetId),n.sharedClientState.isActiveQueryTarget(s.targetId)||await _c(n.localStore,s.targetId,!1).then((()=>{n.sharedClientState.clearQueryState(s.targetId),yg(n.remoteStore,s.targetId),wc(n,s.targetId)})).catch(zr)):(wc(n,s.targetId),await _c(n.localStore,s.targetId,!0))}async function aT(t,e,n){const s=gT(t);try{const r=await(function(i,o){const a=K(i),c=Re.now(),l=o.reduce(((p,g)=>p.add(g.key)),J());let u,h;return a.persistence.runTransaction("Locally write mutations","readwrite",(p=>{let g=en(),y=J();return a.Gi.getEntries(p,l).next((b=>{g=b,g.forEach(((D,V)=>{V.isValidDocument()||(y=y.add(D))}))})).next((()=>a.localDocuments.getOverlayedDocuments(p,g))).next((b=>{u=b;const D=[];for(const V of o){const x=OI(V,u.get(V.key).overlayedDocument);x!=null&&D.push(new es(V.key,x,Fp(x.value.mapValue),Qt.exists(!0)))}return a.mutationQueue.addMutationBatch(p,c,D,o)})).next((b=>{h=b;const D=b.applyToLocalDocumentSet(u,y);return a.documentOverlayCache.saveOverlays(p,b.batchId,D)}))})).then((()=>({batchId:h.batchId,changes:ng(u)})))})(s.localStore,e);s.sharedClientState.addPendingMutation(r.batchId),(function(i,o,a){let c=i.hc[i.currentUser.toKey()];c||(c=new xe(ae)),c=c.insert(o,a),i.hc[i.currentUser.toKey()]=c})(s,r.batchId,n),await Zr(s,r.changes),await Xo(s.remoteStore)}catch(r){const i=Dl(r,"Failed to persist write");n.reject(i)}}async function kg(t,e){const n=K(t);try{const s=await Sb(n.localStore,e);e.targetChanges.forEach(((r,i)=>{const o=n.cc.get(i);o&&(me(r.addedDocuments.size+r.modifiedDocuments.size+r.removedDocuments.size<=1),r.addedDocuments.size>0?o.nc=!0:r.modifiedDocuments.size>0?me(o.nc):r.removedDocuments.size>0&&(me(o.nc),o.nc=!1))})),await Zr(n,s,e)}catch(s){await zr(s)}}function Dh(t,e,n){const s=K(t);if(s.isPrimaryClient&&n===0||!s.isPrimaryClient&&n===1){const r=[];s.ic.forEach(((i,o)=>{const a=o.view.bu(e);a.snapshot&&r.push(a.snapshot)})),(function(i,o){const a=K(i);a.onlineState=o;let c=!1;a.queries.forEach(((l,u)=>{for(const h of u.listeners)h.bu(o)&&(c=!0)})),c&&Rl(a)})(s.eventManager,e),r.length&&s.sc.Wo(r),s.onlineState=e,s.isPrimaryClient&&s.sharedClientState.setOnlineState(e)}}async function cT(t,e,n){const s=K(t);s.sharedClientState.updateQueryState(e,"rejected",n);const r=s.cc.get(e),i=r&&r.key;if(i){let o=new xe(L.comparator);o=o.insert(i,Ve.newNoDocument(i,G.min()));const a=J().add(i),c=new Go(G.min(),new Map,new Ne(ae),o,a);await kg(s,c),s.uc=s.uc.remove(i),s.cc.delete(e),Nl(s)}else await _c(s.localStore,e,!1).then((()=>wc(s,e,n))).catch(zr)}async function lT(t,e){const n=K(t),s=e.batch.batchId;try{const r=await Tb(n.localStore,e);Rg(n,s,null),Dg(n,s),n.sharedClientState.updateMutationState(s,"acknowledged"),await Zr(n,r)}catch(r){await zr(r)}}async function uT(t,e,n){const s=K(t);try{const r=await(function(i,o){const a=K(i);return a.persistence.runTransaction("Reject batch","readwrite-primary",(c=>{let l;return a.mutationQueue.lookupMutationBatch(c,o).next((u=>(me(u!==null),l=u.keys(),a.mutationQueue.removeMutationBatch(c,u)))).next((()=>a.mutationQueue.performConsistencyCheck(c))).next((()=>a.documentOverlayCache.removeOverlaysForBatchId(c,l,o))).next((()=>a.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(c,l))).next((()=>a.localDocuments.getDocuments(c,l)))}))})(s.localStore,e);Rg(s,e,n),Dg(s,e),s.sharedClientState.updateMutationState(e,"rejected",n),await Zr(s,r)}catch(r){await zr(r)}}function Dg(t,e){(t.lc.get(e)||[]).forEach((n=>{n.resolve()})),t.lc.delete(e)}function Rg(t,e,n){const s=K(t);let r=s.hc[s.currentUser.toKey()];if(r){const i=r.get(e);i&&(n?i.reject(n):i.resolve(),r=r.remove(e)),s.hc[s.currentUser.toKey()]=r}}function wc(t,e,n=null){t.sharedClientState.removeLocalQueryTarget(e);for(const s of t.rc.get(e))t.ic.delete(s),n&&t.sc.wc(s,n);t.rc.delete(e),t.isPrimaryClient&&t.ac.ls(e).forEach((s=>{t.ac.containsKey(s)||Ng(t,s)}))}function Ng(t,e){t.oc.delete(e.path.canonicalString());const n=t.uc.get(e);n!==null&&(yg(t.remoteStore,n),t.uc=t.uc.remove(e),t.cc.delete(n),Nl(t))}function Rh(t,e,n){for(const s of n)s instanceof Cg?(t.ac.addReference(s.key,e),hT(t,s)):s instanceof Ag?(P("SyncEngine","Document no longer in limbo: "+s.key),t.ac.removeReference(s.key,e),t.ac.containsKey(s.key)||Ng(t,s.key)):q()}function hT(t,e){const n=e.key,s=n.path.canonicalString();t.uc.get(n)||t.oc.has(s)||(P("SyncEngine","New document in limbo: "+n),t.oc.add(s),Nl(t))}function Nl(t){for(;t.oc.size>0&&t.uc.size<t.maxConcurrentLimboResolutions;){const e=t.oc.values().next().value;t.oc.delete(e);const n=new L(ye.fromString(e)),s=t.fc.next();t.cc.set(s,new nT(n)),t.uc=t.uc.insert(n,s),mg(t.remoteStore,new Hn(Zt(vl(n.path)),s,2,pl.at))}}async function Zr(t,e,n){const s=K(t),r=[],i=[],o=[];s.ic.isEmpty()||(s.ic.forEach(((a,c)=>{o.push(s._c(c,e,n).then((l=>{if((l||n)&&s.isPrimaryClient&&s.sharedClientState.updateQueryState(c.targetId,l!=null&&l.fromCache?"not-current":"current"),l){r.push(l);const u=Tl.Ci(c.targetId,l);i.push(u)}})))})),await Promise.all(o),s.sc.Wo(r),await(async function(a,c){const l=K(a);try{await l.persistence.runTransaction("notifyLocalViewChanges","readwrite",(u=>T.forEach(c,(h=>T.forEach(h.Si,(p=>l.persistence.referenceDelegate.addReference(u,h.targetId,p))).next((()=>T.forEach(h.Di,(p=>l.persistence.referenceDelegate.removeReference(u,h.targetId,p)))))))))}catch(u){if(!Gr(u))throw u;P("LocalStore","Failed to update sequence numbers: "+u)}for(const u of c){const h=u.targetId;if(!u.fromCache){const p=l.Ui.get(h),g=p.snapshotVersion,y=p.withLastLimboFreeSnapshotVersion(g);l.Ui=l.Ui.insert(h,y)}}})(s.localStore,i))}async function fT(t,e){const n=K(t);if(!n.currentUser.isEqual(e)){P("SyncEngine","User change. New user:",e.toKey());const s=await fg(n.localStore,e);n.currentUser=e,(function(r,i){r.lc.forEach((o=>{o.forEach((a=>{a.reject(new R(E.CANCELLED,i))}))})),r.lc.clear()})(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(e,s.removedBatchIds,s.addedBatchIds),await Zr(n,s.ji)}}function dT(t,e){const n=K(t),s=n.cc.get(e);if(s&&s.nc)return J().add(s.key);{let r=J();const i=n.rc.get(e);if(!i)return r;for(const o of i){const a=n.ic.get(o);r=r.unionWith(a.view.ju)}return r}}function pT(t){const e=K(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=kg.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=dT.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=cT.bind(null,e),e.sc.Wo=Jb.bind(null,e.eventManager),e.sc.wc=Zb.bind(null,e.eventManager),e}function gT(t){const e=K(t);return e.remoteStore.remoteSyncer.applySuccessfulWrite=lT.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=uT.bind(null,e),e}class mT{constructor(){this.synchronizeTabs=!1}async initialize(e){this.It=Qo(e.databaseInfo.databaseId),this.sharedClientState=this.gc(e),this.persistence=this.yc(e),await this.persistence.start(),this.localStore=this.Ic(e),this.gcScheduler=this.Tc(e,this.localStore),this.indexBackfillerScheduler=this.Ec(e,this.localStore)}Tc(e,n){return null}Ec(e,n){return null}Ic(e){return bb(this.persistence,new Eb,e.initialUser,this.It)}yc(e){return new _b(bl.Bs,this.It)}gc(e){return new Rb}async terminate(){this.gcScheduler&&this.gcScheduler.stop(),await this.sharedClientState.shutdown(),await this.persistence.shutdown()}}class yT{async initialize(e,n){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(n),this.remoteStore=this.createRemoteStore(n),this.eventManager=this.createEventManager(n),this.syncEngine=this.createSyncEngine(n,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=s=>Dh(this.syncEngine,s,1),this.remoteStore.remoteSyncer.handleCredentialChange=fT.bind(null,this.syncEngine),await Qb(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return new Xb}createDatastore(e){const n=Qo(e.databaseInfo.databaseId),s=(r=e.databaseInfo,new Pb(r));var r;return(function(i,o,a,c){return new Ub(i,o,a,c)})(e.authCredentials,e.appCheckCredentials,s,n)}createRemoteStore(e){return n=this.localStore,s=this.datastore,r=e.asyncQueue,i=a=>Dh(this.syncEngine,a,0),o=Ch.C()?new Ch:new Nb,new Vb(n,s,r,i,o);var n,s,r,i,o}createSyncEngine(e,n){return(function(s,r,i,o,a,c,l){const u=new sT(s,r,i,o,a,c);return l&&(u.dc=!0),u})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,n)}terminate(){return(async function(e){const n=K(e);P("RemoteStore","RemoteStore shutting down."),n._u.add(5),await Jr(n),n.mu.shutdown(),n.gu.set("Unknown")})(this.remoteStore)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Og(t,e,n){if(!n)throw new R(E.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function vT(t,e,n,s){if(e===!0&&s===!0)throw new R(E.INVALID_ARGUMENT,`${t} and ${n} cannot be used together.`)}function Nh(t){if(!L.isDocumentKey(t))throw new R(E.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function Oh(t){if(L.isDocumentKey(t))throw new R(E.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${t} has ${t.length}.`)}function Jo(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{const e=(function(n){return n.constructor?n.constructor.name:null})(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":q()}function _n(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new R(E.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=Jo(t);throw new R(E.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${n}`)}}return t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xh=new Map;class Ph{constructor(e){var n;if(e.host===void 0){if(e.ssl!==void 0)throw new R(E.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host="firestore.googleapis.com",this.ssl=!0}else this.host=e.host,this.ssl=(n=e.ssl)===null||n===void 0||n;if(this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,e.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new R(E.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.useFetchStreams=!!e.useFetchStreams,vT("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling)}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zo{constructor(e,n,s,r){this._authCredentials=e,this._appCheckCredentials=n,this._databaseId=s,this._app=r,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Ph({}),this._settingsFrozen=!1}get app(){if(!this._app)throw new R(E.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!==void 0}_setSettings(e){if(this._settingsFrozen)throw new R(E.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Ph(e),e.credentials!==void 0&&(this._authCredentials=(function(n){if(!n)return new QE;switch(n.type){case"gapi":const s=n.client;return new ZE(s,n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new R(E.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask||(this._terminateTask=this._terminate()),this._terminateTask}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(e){const n=xh.get(e);n&&(P("ComponentProvider","Removing Datastore"),xh.delete(e),n.terminate())})(this),Promise.resolve()}}function _T(t,e,n,s={}){var r;const i=(t=_n(t,Zo))._getSettings();if(i.host!=="firestore.googleapis.com"&&i.host!==e&&uc("Host has been set in both settings() and useEmulator(), emulator host will be used"),t._setSettings(Object.assign(Object.assign({},i),{host:`${e}:${n}`,ssl:!1})),s.mockUserToken){let o,a;if(typeof s.mockUserToken=="string")o=s.mockUserToken,a=je.MOCK_USER;else{o=M_(s.mockUserToken,(r=t._app)===null||r===void 0?void 0:r.options.projectId);const c=s.mockUserToken.sub||s.mockUserToken.user_id;if(!c)throw new R(E.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");a=new je(c)}t._authCredentials=new YE(new xp(o,a))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nt{constructor(e,n,s){this.converter=n,this._key=s,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new wn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new nt(this.firestore,e,this._key)}}class Ps{constructor(e,n,s){this.converter=n,this._query=s,this.type="query",this.firestore=e}withConverter(e){return new Ps(this.firestore,e,this._query)}}class wn extends Ps{constructor(e,n,s){super(e,n,vl(s)),this._path=s,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new nt(this.firestore,null,new L(e))}withConverter(e){return new wn(this.firestore,e,this._path)}}function js(t,e,...n){if(t=ct(t),Og("collection","path",e),t instanceof Zo){const s=ye.fromString(e,...n);return Oh(s),new wn(t,null,s)}{if(!(t instanceof nt||t instanceof wn))throw new R(E.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const s=t._path.child(ye.fromString(e,...n));return Oh(s),new wn(t.firestore,null,s)}}function wT(t,e,...n){if(t=ct(t),arguments.length===1&&(e=Pp.R()),Og("doc","path",e),t instanceof Zo){const s=ye.fromString(e,...n);return Nh(s),new nt(t,null,new L(s))}{if(!(t instanceof nt||t instanceof wn))throw new R(E.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const s=t._path.child(ye.fromString(e,...n));return Nh(s),new nt(t.firestore,t instanceof wn?t.converter:null,new L(s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xg{constructor(e){this.observer=e,this.muted=!1}next(e){this.observer.next&&this.Rc(this.observer.next,e)}error(e){this.observer.error?this.Rc(this.observer.error,e):Jt("Uncaught Error in snapshot listener:",e.toString())}bc(){this.muted=!0}Rc(e,n){this.muted||setTimeout((()=>{this.muted||e(n)}),0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ET{constructor(e,n,s,r){this.authCredentials=e,this.appCheckCredentials=n,this.asyncQueue=s,this.databaseInfo=r,this.user=je.UNAUTHENTICATED,this.clientId=Pp.R(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this.authCredentials.start(s,(async i=>{P("FirestoreClient","Received user=",i.uid),await this.authCredentialListener(i),this.user=i})),this.appCheckCredentials.start(s,(i=>(P("FirestoreClient","Received new app check token=",i),this.appCheckCredentialListener(i,this.user))))}async getConfiguration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}verifyNotTerminated(){if(this.asyncQueue.isShuttingDown)throw new R(E.FAILED_PRECONDITION,"The client has already been terminated.")}terminate(){this.asyncQueue.enterRestrictedMode();const e=new vn;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this.onlineComponents&&await this.onlineComponents.terminate(),this.offlineComponents&&await this.offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(n){const s=Dl(n,"Failed to shutdown persistence");e.reject(s)}})),e.promise}}async function IT(t,e){t.asyncQueue.verifyOperationInProgress(),P("FirestoreClient","Initializing OfflineComponentProvider");const n=await t.getConfiguration();await e.initialize(n);let s=n.initialUser;t.setCredentialChangeListener((async r=>{s.isEqual(r)||(await fg(e.localStore,r),s=r)})),e.persistence.setDatabaseDeletedListener((()=>t.terminate())),t.offlineComponents=e}async function bT(t,e){t.asyncQueue.verifyOperationInProgress();const n=await TT(t);P("FirestoreClient","Initializing OnlineComponentProvider");const s=await t.getConfiguration();await e.initialize(n,s),t.setCredentialChangeListener((r=>Ah(e.remoteStore,r))),t.setAppCheckTokenChangeListener(((r,i)=>Ah(e.remoteStore,i))),t.onlineComponents=e}async function TT(t){return t.offlineComponents||(P("FirestoreClient","Using default OfflineComponentProvider"),await IT(t,new mT)),t.offlineComponents}async function Pg(t){return t.onlineComponents||(P("FirestoreClient","Using default OnlineComponentProvider"),await bT(t,new yT)),t.onlineComponents}function ST(t){return Pg(t).then((e=>e.syncEngine))}async function Ec(t){const e=await Pg(t),n=e.eventManager;return n.onListen=rT.bind(null,e.syncEngine),n.onUnlisten=oT.bind(null,e.syncEngine),n}function CT(t,e,n={}){const s=new vn;return t.asyncQueue.enqueueAndForget((async()=>(function(r,i,o,a,c){const l=new xg({next:h=>{i.enqueueAndForget((()=>Tg(r,u))),h.fromCache&&a.source==="server"?c.reject(new R(E.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):c.resolve(h)},error:h=>c.reject(h)}),u=new Sg(o,l,{includeMetadataChanges:!0,Nu:!0});return bg(r,u)})(await Ec(t),t.asyncQueue,e,n,s))),s.promise}class AT{constructor(){this.Bc=Promise.resolve(),this.Lc=[],this.Uc=!1,this.qc=[],this.Kc=null,this.Gc=!1,this.Qc=!1,this.jc=[],this.xo=new pg(this,"async_queue_retry"),this.Wc=()=>{const n=Oa();n&&P("AsyncQueue","Visibility state changed to "+n.visibilityState),this.xo.Po()};const e=Oa();e&&typeof e.addEventListener=="function"&&e.addEventListener("visibilitychange",this.Wc)}get isShuttingDown(){return this.Uc}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.zc(),this.Hc(e)}enterRestrictedMode(e){if(!this.Uc){this.Uc=!0,this.Qc=e||!1;const n=Oa();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this.Wc)}}enqueue(e){if(this.zc(),this.Uc)return new Promise((()=>{}));const n=new vn;return this.Hc((()=>this.Uc&&this.Qc?Promise.resolve():(e().then(n.resolve,n.reject),n.promise))).then((()=>n.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Lc.push(e),this.Jc())))}async Jc(){if(this.Lc.length!==0){try{await this.Lc[0](),this.Lc.shift(),this.xo.reset()}catch(e){if(!Gr(e))throw e;P("AsyncQueue","Operation failed with retryable error: "+e)}this.Lc.length>0&&this.xo.Ro((()=>this.Jc()))}}Hc(e){const n=this.Bc.then((()=>(this.Gc=!0,e().catch((s=>{this.Kc=s,this.Gc=!1;const r=(function(i){let o=i.message||"";return i.stack&&(o=i.stack.includes(i.message)?i.stack:i.message+`
`+i.stack),o})(s);throw Jt("INTERNAL UNHANDLED ERROR: ",r),s})).then((s=>(this.Gc=!1,s))))));return this.Bc=n,n}enqueueAfterDelay(e,n,s){this.zc(),this.jc.indexOf(e)>-1&&(n=0);const r=kl.createAndSchedule(this,e,n,s,(i=>this.Yc(i)));return this.qc.push(r),r}zc(){this.Kc&&q()}verifyOperationInProgress(){}async Xc(){let e;do e=this.Bc,await e;while(e!==this.Bc)}Zc(e){for(const n of this.qc)if(n.timerId===e)return!0;return!1}ta(e){return this.Xc().then((()=>{this.qc.sort(((n,s)=>n.targetTimeMs-s.targetTimeMs));for(const n of this.qc)if(n.skipDelay(),e!=="all"&&n.timerId===e)break;return this.Xc()}))}ea(e){this.jc.push(e)}Yc(e){const n=this.qc.indexOf(e);this.qc.splice(n,1)}}function Mh(t){return(function(e,n){if(typeof e!="object"||e===null)return!1;const s=e;for(const r of n)if(r in s&&typeof s[r]=="function")return!0;return!1})(t,["next","error","complete"])}class Nr extends Zo{constructor(e,n,s,r){super(e,n,s,r),this.type="firestore",this._queue=new AT,this._persistenceKey=(r==null?void 0:r.name)||"[DEFAULT]"}_terminate(){return this._firestoreClient||Mg(this),this._firestoreClient.terminate()}}function kT(t,e){const n=typeof t=="object"?t:Dd(),s=typeof t=="string"?t:"(default)",r=Wc(n,"firestore").getImmediate({identifier:s});if(!r._initialized){const i=O_("firestore");i&&_T(r,...i)}return r}function Ol(t){return t._firestoreClient||Mg(t),t._firestoreClient.verifyNotTerminated(),t._firestoreClient}function Mg(t){var e;const n=t._freezeSettings(),s=(function(r,i,o,a){return new uI(r,i,o,a.host,a.ssl,a.experimentalForceLongPolling,a.experimentalAutoDetectLongPolling,a.useFetchStreams)})(t._databaseId,((e=t._app)===null||e===void 0?void 0:e.options.appId)||"",t._persistenceKey,n);t._firestoreClient=new ET(t._authCredentials,t._appCheckCredentials,t._queue,s)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ts{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Ts(Ge.fromBase64String(e))}catch(n){throw new R(E.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e){return new Ts(Ge.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xl{constructor(...e){for(let n=0;n<e.length;++n)if(e[n].length===0)throw new R(E.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new qe(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lg{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pl{constructor(e,n){if(!isFinite(e)||e<-90||e>90)throw new R(E.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(n)||n<-180||n>180)throw new R(E.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=e,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(e){return ae(this._lat,e._lat)||ae(this._long,e._long)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const DT=/^__.*__$/;class RT{constructor(e,n,s){this.data=e,this.fieldMask=n,this.fieldTransforms=s}toMutation(e,n){return this.fieldMask!==null?new es(e,this.data,this.fieldMask,n,this.fieldTransforms):new Yr(e,this.data,n,this.fieldTransforms)}}function Ug(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw q()}}class Ml{constructor(e,n,s,r,i,o){this.settings=e,this.databaseId=n,this.It=s,this.ignoreUndefinedProperties=r,i===void 0&&this.na(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get sa(){return this.settings.sa}ia(e){return new Ml(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.It,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}ra(e){var n;const s=(n=this.path)===null||n===void 0?void 0:n.child(e),r=this.ia({path:s,oa:!1});return r.ua(e),r}ca(e){var n;const s=(n=this.path)===null||n===void 0?void 0:n.child(e),r=this.ia({path:s,oa:!1});return r.na(),r}aa(e){return this.ia({path:void 0,oa:!0})}ha(e){return oo(e,this.settings.methodName,this.settings.la||!1,this.path,this.settings.fa)}contains(e){return this.fieldMask.find((n=>e.isPrefixOf(n)))!==void 0||this.fieldTransforms.find((n=>e.isPrefixOf(n.field)))!==void 0}na(){if(this.path)for(let e=0;e<this.path.length;e++)this.ua(this.path.get(e))}ua(e){if(e.length===0)throw this.ha("Document fields must not be empty");if(Ug(this.sa)&&DT.test(e))throw this.ha('Document fields cannot begin and end with "__"')}}class NT{constructor(e,n,s){this.databaseId=e,this.ignoreUndefinedProperties=n,this.It=s||Qo(e)}da(e,n,s,r=!1){return new Ml({sa:e,methodName:n,fa:s,path:qe.emptyPath(),oa:!1,la:r},this.databaseId,this.It,this.ignoreUndefinedProperties)}}function Fg(t){const e=t._freezeSettings(),n=Qo(t._databaseId);return new NT(t._databaseId,!!e.ignoreUndefinedProperties,n)}function OT(t,e,n,s,r,i={}){const o=t.da(i.merge||i.mergeFields?2:0,e,n,r);Bg("Data must be an object, but it was:",o,s);const a=Vg(s,o);let c,l;if(i.merge)c=new Nt(o.fieldMask),l=o.fieldTransforms;else if(i.mergeFields){const u=[];for(const h of i.mergeFields){const p=PT(e,h,n);if(!o.contains(p))throw new R(E.INVALID_ARGUMENT,`Field '${p}' is specified in your field mask but missing from your input data.`);LT(u,p)||u.push(p)}c=new Nt(u),l=o.fieldTransforms.filter((h=>c.covers(h.field)))}else c=null,l=o.fieldTransforms;return new RT(new ht(a),c,l)}function xT(t,e,n,s=!1){return Ll(n,t.da(s?4:3,e))}function Ll(t,e){if($g(t=ct(t)))return Bg("Unsupported field value:",e,t),Vg(t,e);if(t instanceof Lg)return(function(n,s){if(!Ug(s.sa))throw s.ha(`${n._methodName}() can only be used with update() and set()`);if(!s.path)throw s.ha(`${n._methodName}() is not currently supported inside arrays`);const r=n._toFieldTransform(s);r&&s.fieldTransforms.push(r)})(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.oa&&e.sa!==4)throw e.ha("Nested arrays are not supported");return(function(n,s){const r=[];let i=0;for(const o of n){let a=Ll(o,s.aa(i));a==null&&(a={nullValue:"NULL_VALUE"}),r.push(a),i++}return{arrayValue:{values:r}}})(t,e)}return(function(n,s){if((n=ct(n))===null)return{nullValue:"NULL_VALUE"};if(typeof n=="number")return CI(s.It,n);if(typeof n=="boolean")return{booleanValue:n};if(typeof n=="string")return{stringValue:n};if(n instanceof Date){const r=Re.fromDate(n);return{timestampValue:ro(s.It,r)}}if(n instanceof Re){const r=new Re(n.seconds,1e3*Math.floor(n.nanoseconds/1e3));return{timestampValue:ro(s.It,r)}}if(n instanceof Pl)return{geoPointValue:{latitude:n.latitude,longitude:n.longitude}};if(n instanceof Ts)return{bytesValue:ag(s.It,n._byteString)};if(n instanceof nt){const r=s.databaseId,i=n.firestore._databaseId;if(!i.isEqual(r))throw s.ha(`Document reference is for database ${i.projectId}/${i.database} but should be for database ${r.projectId}/${r.database}`);return{referenceValue:wl(n.firestore._databaseId||s.databaseId,n._key.path)}}throw s.ha(`Unsupported field value: ${Jo(n)}`)})(t,e)}function Vg(t,e){const n={};return Mp(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Ns(t,((s,r)=>{const i=Ll(r,e.ra(s));i!=null&&(n[s]=i)})),{mapValue:{fields:n}}}function $g(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof Re||t instanceof Pl||t instanceof Ts||t instanceof nt||t instanceof Lg)}function Bg(t,e,n){if(!$g(n)||!(function(s){return typeof s=="object"&&s!==null&&(Object.getPrototypeOf(s)===Object.prototype||Object.getPrototypeOf(s)===null)})(n)){const s=Jo(n);throw s==="an object"?e.ha(t+" a custom object"):e.ha(t+" "+s)}}function PT(t,e,n){if((e=ct(e))instanceof xl)return e._internalPath;if(typeof e=="string")return jg(t,e);throw oo("Field path arguments must be of type string or ",t,!1,void 0,n)}const MT=new RegExp("[~\\*/\\[\\]]");function jg(t,e,n){if(e.search(MT)>=0)throw oo(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,n);try{return new xl(...e.split("."))._internalPath}catch{throw oo(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,n)}}function oo(t,e,n,s,r){const i=s&&!s.isEmpty(),o=r!==void 0;let a=`Function ${e}() called with invalid data`;n&&(a+=" (via `toFirestore()`)"),a+=". ";let c="";return(i||o)&&(c+=" (found",i&&(c+=` in field ${s}`),o&&(c+=` in document ${r}`),c+=")"),new R(E.INVALID_ARGUMENT,a+t+c)}function LT(t,e){return t.some((n=>n.isEqual(e)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qg{constructor(e,n,s,r,i){this._firestore=e,this._userDataWriter=n,this._key=s,this._document=r,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new nt(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new UT(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const n=this._document.data.field(Ul("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n)}}}class UT extends qg{data(){return super.data()}}function Ul(t,e){return typeof e=="string"?jg(t,e):e instanceof xl?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hg(t){if(t.limitType==="L"&&t.explicitOrderBy.length===0)throw new R(E.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class FT{}function VT(t,...e){for(const n of e)t=n._apply(t);return t}class $T extends FT{constructor(e,n,s){super(),this.ma=e,this.ga=n,this.ya=s,this.type="where"}_apply(e){const n=Fg(e.firestore),s=(function(r,i,o,a,c,l,u){let h;if(c.isKeyField()){if(l==="array-contains"||l==="array-contains-any")throw new R(E.INVALID_ARGUMENT,`Invalid Query. You can't perform '${l}' queries on documentId().`);if(l==="in"||l==="not-in"){Uh(u,l);const g=[];for(const y of u)g.push(Lh(a,r,y));h={arrayValue:{values:g}}}else h=Lh(a,r,u)}else l!=="in"&&l!=="not-in"&&l!=="array-contains-any"||Uh(u,l),h=xT(o,i,u,l==="in"||l==="not-in");const p=et.create(c,l,h);return(function(g,y){if(y.dt()){const D=Bp(g);if(D!==null&&!D.isEqual(y.field))throw new R(E.INVALID_ARGUMENT,`Invalid query. All where filters with an inequality (<, <=, !=, not-in, >, or >=) must be on the same field. But you have inequality filters on '${D.toString()}' and '${y.field.toString()}'`);const V=$p(g);V!==null&&jT(g,y.field,V)}const b=(function(D,V){for(const x of D.filters)if(V.indexOf(x.op)>=0)return x.op;return null})(g,(function(D){switch(D){case"!=":return["!=","not-in"];case"array-contains":return["array-contains","array-contains-any","not-in"];case"in":return["array-contains-any","in","not-in"];case"array-contains-any":return["array-contains","array-contains-any","in","not-in"];case"not-in":return["array-contains","array-contains-any","in","not-in","!="];default:return[]}})(y.op));if(b!==null)throw b===y.op?new R(E.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${y.op.toString()}' filter.`):new R(E.INVALID_ARGUMENT,`Invalid query. You cannot use '${y.op.toString()}' filters with '${b.toString()}' filters.`)})(r,p),p})(e._query,"where",n,e.firestore._databaseId,this.ma,this.ga,this.ya);return new Ps(e.firestore,e.converter,(function(r,i){const o=r.filters.concat([i]);return new Qr(r.path,r.collectionGroup,r.explicitOrderBy.slice(),o,r.limit,r.limitType,r.startAt,r.endAt)})(e._query,s))}}function BT(t,e,n){const s=e,r=Ul("where",t);return new $T(r,s,n)}function Lh(t,e,n){if(typeof(n=ct(n))=="string"){if(n==="")throw new R(E.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!jp(e)&&n.indexOf("/")!==-1)throw new R(E.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${n}' contains a '/' character.`);const s=e.path.child(ye.fromString(n));if(!L.isDocumentKey(s))throw new R(E.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${s}' is not because it has an odd number of segments (${s.length}).`);return lh(t,new L(s))}if(n instanceof nt)return lh(t,n._key);throw new R(E.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Jo(n)}.`)}function Uh(t,e){if(!Array.isArray(t)||t.length===0)throw new R(E.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`);if(t.length>10)throw new R(E.INVALID_ARGUMENT,`Invalid Query. '${e.toString()}' filters support a maximum of 10 elements in the value array.`)}function jT(t,e,n){if(!n.isEqual(e))throw new R(E.INVALID_ARGUMENT,`Invalid query. You have a where filter with an inequality (<, <=, !=, not-in, >, or >=) on field '${e.toString()}' and so you must also use '${e.toString()}' as your first argument to orderBy(), but your first orderBy() is on field '${n.toString()}' instead.`)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qT{convertValue(e,n="none"){switch(Qn(e)){case 0:return null;case 1:return e.booleanValue;case 2:return De(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,n);case 5:return e.stringValue;case 6:return this.convertBytes(ws(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,n);case 10:return this.convertObject(e.mapValue,n);default:throw q()}}convertObject(e,n){const s={};return Ns(e.fields,((r,i)=>{s[r]=this.convertValue(i,n)})),s}convertGeoPoint(e){return new Pl(De(e.latitude),De(e.longitude))}convertArray(e,n){return(e.values||[]).map((s=>this.convertValue(s,n)))}convertServerTimestamp(e,n){switch(n){case"previous":const s=Up(e);return s==null?null:this.convertValue(s,n);case"estimate":return this.convertTimestamp(Sr(e));default:return null}}convertTimestamp(e){const n=bn(e);return new Re(n.seconds,n.nanos)}convertDocumentKey(e,n){const s=ye.fromString(e);me(hg(s));const r=new Cr(s.get(1),s.get(3)),i=new L(s.popFirst(5));return r.isEqual(n)||Jt(`Document ${i} contains a document reference within a different database (${r.projectId}/${r.database}) which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function HT(t,e,n){let s;return s=t?t.toFirestore(e):e,s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ys{constructor(e,n){this.hasPendingWrites=e,this.fromCache=n}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class Kg extends qg{constructor(e,n,s,r,i,o){super(e,n,s,r,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const n=new Ai(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(n,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,n={}){if(this._document){const s=this._document.data.field(Ul("DocumentSnapshot.get",e));if(s!==null)return this._userDataWriter.convertValue(s,n.serverTimestamps)}}}class Ai extends Kg{data(e={}){return super.data(e)}}class Wg{constructor(e,n,s,r){this._firestore=e,this._userDataWriter=n,this._snapshot=r,this.metadata=new Ys(r.hasPendingWrites,r.fromCache),this.query=s}get docs(){const e=[];return this.forEach((n=>e.push(n))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,n){this._snapshot.docs.forEach((s=>{e.call(n,new Ai(this._firestore,this._userDataWriter,s.key,s,new Ys(this._snapshot.mutatedKeys.has(s.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const n=!!e.includeMetadataChanges;if(n&&this._snapshot.excludesMetadataChanges)throw new R(E.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===n||(this._cachedChanges=(function(s,r){if(s._snapshot.oldDocs.isEmpty()){let i=0;return s._snapshot.docChanges.map((o=>{const a=new Ai(s._firestore,s._userDataWriter,o.doc.key,o.doc,new Ys(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter);return o.doc,{type:"added",doc:a,oldIndex:-1,newIndex:i++}}))}{let i=s._snapshot.oldDocs;return s._snapshot.docChanges.filter((o=>r||o.type!==3)).map((o=>{const a=new Ai(s._firestore,s._userDataWriter,o.doc.key,o.doc,new Ys(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter);let c=-1,l=-1;return o.type!==0&&(c=i.indexOf(o.doc.key),i=i.delete(o.doc.key)),o.type!==1&&(i=i.add(o.doc),l=i.indexOf(o.doc.key)),{type:KT(o.type),doc:a,oldIndex:c,newIndex:l}}))}})(this,n),this._cachedChangesIncludeMetadataChanges=n),this._cachedChanges}}function KT(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return q()}}class Fl extends qT{constructor(e){super(),this.firestore=e}convertBytes(e){return new Ts(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new nt(this.firestore,null,n)}}function xa(t){t=_n(t,Ps);const e=_n(t.firestore,Nr),n=Ol(e),s=new Fl(e);return Hg(t._query),CT(n,t._query).then((r=>new Wg(e,s,t,r)))}function WT(t,e,n){t=_n(t,nt);const s=_n(t.firestore,Nr),r=HT(t.converter,e);return GT(s,[OT(Fg(s),"setDoc",t._key,r,t.converter!==null,n).toMutation(t._key,Qt.none())])}function zT(t,...e){var n,s,r;t=ct(t);let i={includeMetadataChanges:!1},o=0;typeof e[o]!="object"||Mh(e[o])||(i=e[o],o++);const a={includeMetadataChanges:i.includeMetadataChanges};if(Mh(e[o])){const h=e[o];e[o]=(n=h.next)===null||n===void 0?void 0:n.bind(h),e[o+1]=(s=h.error)===null||s===void 0?void 0:s.bind(h),e[o+2]=(r=h.complete)===null||r===void 0?void 0:r.bind(h)}let c,l,u;if(t instanceof nt)l=_n(t.firestore,Nr),u=vl(t._key.path),c={next:h=>{e[o]&&e[o](QT(l,t,h))},error:e[o+1],complete:e[o+2]};else{const h=_n(t,Ps);l=_n(h.firestore,Nr),u=h._query;const p=new Fl(l);c={next:g=>{e[o]&&e[o](new Wg(l,p,h,g))},error:e[o+1],complete:e[o+2]},Hg(t._query)}return(function(h,p,g,y){const b=new xg(y),D=new Sg(p,b,g);return h.asyncQueue.enqueueAndForget((async()=>bg(await Ec(h),D))),()=>{b.bc(),h.asyncQueue.enqueueAndForget((async()=>Tg(await Ec(h),D)))}})(Ol(l),u,a,c)}function GT(t,e){return(function(n,s){const r=new vn;return n.asyncQueue.enqueueAndForget((async()=>aT(await ST(n),s,r))),r.promise})(Ol(t),e)}function QT(t,e,n){const s=n.docs.get(e._key),r=new Fl(t);return new Kg(t,r,e._key,s,new Ys(n.hasPendingWrites,n.fromCache),e.converter)}(function(t,e=!0){(function(n){Rs=n})(Vr),ys(new Wn("firestore",((n,{instanceIdentifier:s,options:r})=>{const i=n.getProvider("app").getImmediate(),o=new Nr(new XE(n.getProvider("auth-internal")),new tI(n.getProvider("app-check-internal")),(function(a,c){if(!Object.prototype.hasOwnProperty.apply(a.options,["projectId"]))throw new R(E.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Cr(a.options.projectId,c)})(i,s),i);return r=Object.assign({useFetchStreams:e},r),o._setSettings(r),o}),"PUBLIC").setMultipleInstances(!0)),yn(rh,"3.7.3",t),yn(rh,"3.7.3","esm2017")})();var YT="firebase",XT="9.14.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */yn(YT,XT,"app");const JT={apiKey:"AIzaSyByTRF9pIvVxphpCh4WJ8PkqQKBF-amZ54",authDomain:"beverageshop-4318f.firebaseapp.com",projectId:"beverageshop-4318f",storageBucket:"beverageshop-4318f.firebasestorage.app",messagingSenderId:"194780641555",appId:"1:194780641555:web:834fcbfee081d5f92242e6"},ZT=kd(JT),qs=kT(ZT),ei=o_("BeverageStore",{state:()=>({temps:Mu,currentTemp:Mu[0],bases:[],currentBase:null,syrups:[],currentSyrup:null,creamers:[],currentCreamer:null,beverages:[],currentBeverage:null,currentName:"",currentUser:null,unsubscribe:null}),actions:{async init(){try{const t=js(qs,"creamers");(await xa(t)).forEach(o=>{this.creamers.push(o.data())});const n=js(qs,"bases");(await xa(n)).forEach(o=>{this.bases.push(o.data())});const r=js(qs,"syrups");(await xa(r)).forEach(o=>{this.syrups.push(o.data())}),this.currentBase=this.bases[1],this.currentCreamer=this.creamers[1],this.currentSyrup=this.syrups[1]}catch(t){console.error("firestore error:",t)}},makeBeverage(t,e,n,s,r){const i=document.getElementById("errors");if(this.currentUser!=null){if(t.trim()===""||n==null||s==null||e==null||r==null){i.textContent="Please complete all beverage options and the name before making a beverage.";return}const o={id:`${n.id}-${r.id}-${s.id}`,uid:this.currentUser.uid,name:t,temp:e,base:n,creamer:s,syrup:r};WT(wT(js(qs,"beverages")),o),i.textContent=`Beverage ${o.name} made sucessfully!`,setTimeout(()=>{i&&(i.style.display="none")},6e3)}else i.textContent="No user logged in, please sign in first."},setUser(t){if(this.unsubscribe&&(this.unsubscribe(),this.unsubscribe=null),this.currentUser=t,this.beverages=[],this.currentBeverage=null,t!=null){const e=VT(js(qs,"beverages"),BT("uid","==",t.uid));this.unsubscribe=zT(e,n=>{const s=[];n.forEach(r=>{s.push(r.data())}),this.beverages=s})}},showBeverage(t){this.$patch(e=>{e.currentBase=t.base,e.currentCreamer=t.creamer,e.currentSyrup=t.syrup,e.currentTemp=t.temp})}}}),e0=Mr({__name:"Syrup",setup(t){const e=ei();return(n,s)=>{var r;return ie(),we("div",{class:"syrup",style:As({"--texture-color":(r=se(e).currentSyrup)==null?void 0:r.color})},null,4)}}}),t0=Jn(e0,[["__scopeId","data-v-2fa3a41a"]]),n0=Mr({__name:"Base",setup(t){const e=ei();return(n,s)=>{var r;return ie(),we("div",{class:"baseBeverage",style:As({backgroundColor:(r=se(e).currentBase)==null?void 0:r.color})},null,4)}}}),s0=Jn(n0,[["__scopeId","data-v-8cc1f7b4"]]),r0={class:"froth"},i0=Mr({__name:"Creamer",setup(t){const e=ei();return(n,s)=>(ie(),we("div",r0,[(ie(),we(ve,null,ln(5,()=>{var r;return le("div",{class:"foam",style:As({backgroundColor:(r=se(e).currentCreamer)==null?void 0:r.color})},null,4)}),64))]))}}),o0=Jn(i0,[["__scopeId","data-v-84d3ef89"]]),a0={},c0={id:"steam"},l0={class:"stream"};function u0(t,e){return ie(),we("div",c0,[(ie(),we(ve,null,ln(3,()=>le("div",l0)),64))])}const h0=Jn(a0,[["render",u0]]),f0={},d0={id:"condensation"},p0={class:"flake"};function g0(t,e){return ie(),we("div",d0,[(ie(),we(ve,null,ln(3,()=>le("div",p0)),64))])}const m0=Jn(f0,[["render",g0]]),y0=Mr({__name:"Beverage",props:{isIced:{type:Boolean}},setup(t){const e=ei();return(n,s)=>(ie(),un(__,null,{default:Hs(()=>[t.isIced?(ie(),un(m0,{key:0})):(ie(),un(h0,{key:1})),it(g_,null,{top:Hs(()=>{var r;return[((r=se(e).currentCreamer)==null?void 0:r.color)!=="transparent"?(ie(),un(o0,{key:0})):Vi("",!0)]}),mid:Hs(()=>{var r;return[((r=se(e).currentSyrup)==null?void 0:r.color)!=="transparent"?(ie(),un(t0,{key:0})):Vi("",!0)]}),bottom:Hs(()=>[it(s0)]),_:1})]),_:1}))}});function Vl(t,e){var n={};for(var s in t)Object.prototype.hasOwnProperty.call(t,s)&&e.indexOf(s)<0&&(n[s]=t[s]);if(t!=null&&typeof Object.getOwnPropertySymbols=="function")for(var r=0,s=Object.getOwnPropertySymbols(t);r<s.length;r++)e.indexOf(s[r])<0&&Object.prototype.propertyIsEnumerable.call(t,s[r])&&(n[s[r]]=t[s[r]]);return n}function zg(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const v0=zg,Gg=new Ur("auth","Firebase",zg());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fh=new Hc("@firebase/auth");function ki(t,...e){Fh.logLevel<=oe.ERROR&&Fh.error(`Auth (${Vr}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ut(t,...e){throw $l(t,...e)}function Ot(t,...e){return $l(t,...e)}function Qg(t,e,n){const s=Object.assign(Object.assign({},v0()),{[e]:n});return new Ur("auth","Firebase",s).create(e,{appName:t.name})}function _0(t,e,n){const s=n;if(!(e instanceof s))throw s.name!==e.constructor.name&&Ut(t,"argument-error"),Qg(t,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function $l(t,...e){if(typeof t!="string"){const n=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=t.name),t._errorFactory.create(n,...s)}return Gg.create(t,...e)}function $(t,e,...n){if(!t)throw $l(e,...n)}function Wt(t){const e="INTERNAL ASSERTION FAILED: "+t;throw ki(e),new Error(e)}function tn(t,e){t||Wt(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vh=new Map;function zt(t){tn(t instanceof Function,"Expected a class definition");let e=Vh.get(t);return e?(tn(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,Vh.set(t,e),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function w0(t,e){const n=Wc(t,"auth");if(n.isInitialized()){const r=n.getImmediate(),i=n.getOptions();if(Hi(i,e??{}))return r;Ut(r,"already-initialized")}return n.initialize({options:e})}function E0(t,e){const n=(e==null?void 0:e.persistence)||[],s=(Array.isArray(n)?n:[n]).map(zt);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(s,e==null?void 0:e.popupRedirectResolver)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ic(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.href)||""}function I0(){return $h()==="http:"||$h()==="https:"}function $h(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function b0(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(I0()||b_()||"connection"in navigator)?navigator.onLine:!0}function T0(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ti{constructor(e,n){this.shortDelay=e,this.longDelay=n,tn(n>e,"Short delay should be less than long delay!"),this.isMobile=I_()||T_()}get(){return b0()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Bl(t,e){tn(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yg{static initialize(e,n,s){this.fetchImpl=e,n&&(this.headersImpl=n),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;Wt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;Wt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;Wt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const S0={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"internal-error",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const C0=new ti(3e4,6e4);function A0(t,e){return t.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:t.tenantId}):e}async function ea(t,e,n,s,r={}){return Xg(t,r,async()=>{let i={},o={};s&&(e==="GET"?o=s:i={body:JSON.stringify(s)});const a=Fr(Object.assign({key:t.config.apiKey},o)).slice(1),c=await t._getAdditionalHeaders();return c["Content-Type"]="application/json",t.languageCode&&(c["X-Firebase-Locale"]=t.languageCode),Yg.fetch()(Jg(t,t.config.apiHost,n,a),Object.assign({method:e,headers:c,referrerPolicy:"no-referrer"},i))})}async function Xg(t,e,n){t._canInitEmulator=!1;const s=Object.assign(Object.assign({},S0),e);try{const r=new D0(t),i=await Promise.race([n(),r.promise]);r.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw _i(t,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const a=i.ok?o.errorMessage:o.error.message,[c,l]=a.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw _i(t,"credential-already-in-use",o);if(c==="EMAIL_EXISTS")throw _i(t,"email-already-in-use",o);if(c==="USER_DISABLED")throw _i(t,"user-disabled",o);const u=s[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(l)throw Qg(t,u,l);Ut(t,u)}}catch(r){if(r instanceof sn)throw r;Ut(t,"network-request-failed")}}async function k0(t,e,n,s,r={}){const i=await ea(t,e,n,s,r);return"mfaPendingCredential"in i&&Ut(t,"multi-factor-auth-required",{_serverResponse:i}),i}function Jg(t,e,n,s){const r=`${e}${n}?${s}`;return t.config.emulator?Bl(t.config,r):`${t.config.apiScheme}://${r}`}class D0{constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,s)=>{this.timer=setTimeout(()=>s(Ot(this.auth,"network-request-failed")),C0.get())})}clearNetworkTimeout(){clearTimeout(this.timer)}}function _i(t,e,n){const s={appName:t.name};n.email&&(s.email=n.email),n.phoneNumber&&(s.phoneNumber=n.phoneNumber);const r=Ot(t,e,s);return r.customData._tokenResponse=n,r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function R0(t,e){return ea(t,"POST","/v1/accounts:delete",e)}async function N0(t,e){return ea(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hr(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function O0(t,e=!1){const n=ct(t),s=await n.getIdToken(e),r=jl(s);$(r&&r.exp&&r.auth_time&&r.iat,n.auth,"internal-error");const i=typeof r.firebase=="object"?r.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:r,token:s,authTime:hr(Pa(r.auth_time)),issuedAtTime:hr(Pa(r.iat)),expirationTime:hr(Pa(r.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function Pa(t){return Number(t)*1e3}function jl(t){var e;const[n,s,r]=t.split(".");if(n===void 0||s===void 0||r===void 0)return ki("JWT malformed, contained fewer than 3 sections"),null;try{const i=bd(s);return i?JSON.parse(i):(ki("Failed to decode base64 JWT payload"),null)}catch(i){return ki("Caught error parsing JWT payload as JSON",(e=i)===null||e===void 0?void 0:e.toString()),null}}function x0(t){const e=jl(t);return $(e,"internal-error"),$(typeof e.exp<"u","internal-error"),$(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Or(t,e,n=!1){if(n)return e;try{return await e}catch(s){throw s instanceof sn&&P0(s)&&t.auth.currentUser===t&&await t.auth.signOut(),s}}function P0({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class M0{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var n;if(e){const s=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),s}else{this.errorBackoff=3e4;const r=((n=this.user.stsTokenManager.expirationTime)!==null&&n!==void 0?n:0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){var e;try{await this.user.getIdToken(!0)}catch(n){((e=n)===null||e===void 0?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zg{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=hr(this.lastLoginAt),this.creationTime=hr(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ao(t){var e;const n=t.auth,s=await t.getIdToken(),r=await Or(t,N0(n,{idToken:s}));$(r==null?void 0:r.users.length,n,"internal-error");const i=r.users[0];t._notifyReloadListener(i);const o=!((e=i.providerUserInfo)===null||e===void 0)&&e.length?F0(i.providerUserInfo):[],a=U0(t.providerData,o),c=t.isAnonymous,l=!(t.email&&i.passwordHash)&&!(a!=null&&a.length),u=c?l:!1,h={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:a,metadata:new Zg(i.createdAt,i.lastLoginAt),isAnonymous:u};Object.assign(t,h)}async function L0(t){const e=ct(t);await ao(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function U0(t,e){return[...t.filter(s=>!e.some(r=>r.providerId===s.providerId)),...e]}function F0(t){return t.map(e=>{var{providerId:n}=e,s=Vl(e,["providerId"]);return{providerId:n,uid:s.rawId||"",displayName:s.displayName||null,email:s.email||null,phoneNumber:s.phoneNumber||null,photoURL:s.photoUrl||null}})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function V0(t,e){const n=await Xg(t,{},async()=>{const s=Fr({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:r,apiKey:i}=t.config,o=Jg(t,r,"/v1/token",`key=${i}`),a=await t._getAdditionalHeaders();return a["Content-Type"]="application/x-www-form-urlencoded",Yg.fetch()(o,{method:"POST",headers:a,body:s})});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xr{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){$(e.idToken,"internal-error"),$(typeof e.idToken<"u","internal-error"),$(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):x0(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}async getToken(e,n=!1){return $(!this.accessToken||this.refreshToken,e,"user-token-expired"),!n&&this.accessToken&&!this.isExpired?this.accessToken:this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:s,refreshToken:r,expiresIn:i}=await V0(e,n);this.updateTokensAndExpiration(s,r,Number(i))}updateTokensAndExpiration(e,n,s){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,n){const{refreshToken:s,accessToken:r,expirationTime:i}=n,o=new xr;return s&&($(typeof s=="string","internal-error",{appName:e}),o.refreshToken=s),r&&($(typeof r=="string","internal-error",{appName:e}),o.accessToken=r),i&&($(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new xr,this.toJSON())}_performRefresh(){return Wt("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function on(t,e){$(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class Kn{constructor(e){var{uid:n,auth:s,stsTokenManager:r}=e,i=Vl(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new M0(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=n,this.auth=s,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new Zg(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const n=await Or(this,this.stsTokenManager.getToken(this.auth,e));return $(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return O0(this,e)}reload(){return L0(this)}_assign(e){this!==e&&($(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>Object.assign({},n)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){return new Kn(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}))}_onReload(e){$(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),n&&await ao(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){const e=await this.getIdToken();return await Or(this,R0(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){var s,r,i,o,a,c,l,u;const h=(s=n.displayName)!==null&&s!==void 0?s:void 0,p=(r=n.email)!==null&&r!==void 0?r:void 0,g=(i=n.phoneNumber)!==null&&i!==void 0?i:void 0,y=(o=n.photoURL)!==null&&o!==void 0?o:void 0,b=(a=n.tenantId)!==null&&a!==void 0?a:void 0,D=(c=n._redirectEventId)!==null&&c!==void 0?c:void 0,V=(l=n.createdAt)!==null&&l!==void 0?l:void 0,x=(u=n.lastLoginAt)!==null&&u!==void 0?u:void 0,{uid:Q,emailVerified:Y,isAnonymous:te,providerData:H,stsTokenManager:ce}=n;$(Q&&ce,e,"internal-error");const z=xr.fromJSON(this.name,ce);$(typeof Q=="string",e,"internal-error"),on(h,e.name),on(p,e.name),$(typeof Y=="boolean",e,"internal-error"),$(typeof te=="boolean",e,"internal-error"),on(g,e.name),on(y,e.name),on(b,e.name),on(D,e.name),on(V,e.name),on(x,e.name);const W=new Kn({uid:Q,auth:e,email:p,emailVerified:Y,displayName:h,isAnonymous:te,photoURL:y,phoneNumber:g,tenantId:b,stsTokenManager:z,createdAt:V,lastLoginAt:x});return H&&Array.isArray(H)&&(W.providerData=H.map(Ie=>Object.assign({},Ie))),D&&(W._redirectEventId=D),W}static async _fromIdTokenResponse(e,n,s=!1){const r=new xr;r.updateFromServerResponse(n);const i=new Kn({uid:n.localId,auth:e,stsTokenManager:r,isAnonymous:s});return await ao(i),i}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class em{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}em.type="NONE";const Bh=em;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Di(t,e,n){return`firebase:${t}:${e}:${n}`}class fs{constructor(e,n,s){this.persistence=e,this.auth=n,this.userKey=s;const{config:r,name:i}=this.auth;this.fullUserKey=Di(this.userKey,r.apiKey,i),this.fullPersistenceKey=Di("persistence",r.apiKey,i),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);return e?Kn._fromJSON(this.auth,e):null}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,s="authUser"){if(!n.length)return new fs(zt(Bh),e,s);const r=(await Promise.all(n.map(async l=>{if(await l._isAvailable())return l}))).filter(l=>l);let i=r[0]||zt(Bh);const o=Di(s,e.config.apiKey,e.name);let a=null;for(const l of n)try{const u=await l._get(o);if(u){const h=Kn._fromJSON(e,u);l!==i&&(a=h),i=l;break}}catch{}const c=r.filter(l=>l._shouldAllowMigration);return!i._shouldAllowMigration||!c.length?new fs(i,e,s):(i=c[0],a&&await i._set(o,a.toJSON()),await Promise.all(n.map(async l=>{if(l!==i)try{await l._remove(o)}catch{}})),new fs(i,e,s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jh(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(sm(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(tm(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(im(e))return"Blackberry";if(om(e))return"Webos";if(ql(e))return"Safari";if((e.includes("chrome/")||nm(e))&&!e.includes("edge/"))return"Chrome";if(rm(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=t.match(n);if((s==null?void 0:s.length)===2)return s[1]}return"Other"}function tm(t=ze()){return/firefox\//i.test(t)}function ql(t=ze()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function nm(t=ze()){return/crios\//i.test(t)}function sm(t=ze()){return/iemobile/i.test(t)}function rm(t=ze()){return/android/i.test(t)}function im(t=ze()){return/blackberry/i.test(t)}function om(t=ze()){return/webos/i.test(t)}function ta(t=ze()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function $0(t=ze()){var e;return ta(t)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function B0(){return S_()&&document.documentMode===10}function am(t=ze()){return ta(t)||rm(t)||om(t)||im(t)||/windows phone/i.test(t)||sm(t)}function j0(){try{return!!(window&&window!==window.top)}catch{return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cm(t,e=[]){let n;switch(t){case"Browser":n=jh(ze());break;case"Worker":n=`${jh(ze())}-${t}`;break;default:n=t}const s=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${Vr}/${s}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class q0{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const s=i=>new Promise((o,a)=>{try{const c=e(i);o(c)}catch(c){a(c)}});s.onAbort=n,this.queue.push(s);const r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){var n;if(this.auth.currentUser===e)return;const s=[];try{for(const r of this.queue)await r(e),r.onAbort&&s.push(r.onAbort)}catch(r){s.reverse();for(const i of s)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:(n=r)===null||n===void 0?void 0:n.message})}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class H0{constructor(e,n,s){this.app=e,this.heartbeatServiceProvider=n,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new qh(this),this.idTokenSubscription=new qh(this),this.beforeStateQueue=new q0(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Gg,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=zt(n)),this._initializationPromise=this.queue(async()=>{var s,r;if(!this._deleted&&(this.persistenceManager=await fs.create(this,e),!this._deleted)){if(!((s=this._popupRedirectResolver)===null||s===void 0)&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((r=this.currentUser)===null||r===void 0?void 0:r.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUser(e){var n;const s=await this.assertedPersistence.getCurrentUser();let r=s,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId,a=r==null?void 0:r._redirectEventId,c=await this.tryRedirectSignIn(e);(!o||o===a)&&(c!=null&&c.user)&&(r=c.user,i=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(r)}catch(o){r=s,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return $(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){var n;try{await ao(e)}catch(s){if(((n=s)===null||n===void 0?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=T0()}async _delete(){this._deleted=!0}async updateCurrentUser(e){const n=e?ct(e):null;return n&&$(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&$(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0)}setPersistence(e){return this.queue(async()=>{await this.assertedPersistence.setPersistence(zt(e))})}_getPersistence(){return this.assertedPersistence.persistence.type}_updateErrorMap(e){this._errorFactory=new Ur("auth","Firebase",e())}onAuthStateChanged(e,n,s){return this.registerStateListener(this.authStateSubscription,e,n,s)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,s){return this.registerStateListener(this.idTokenSubscription,e,n,s)}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,n){const s=await this.getOrInitRedirectPersistenceManager(n);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&zt(e)||this._popupRedirectResolver;$(n,this,"argument-error"),this.redirectPersistenceManager=await fs.create(this,[zt(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,s;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)===null||n===void 0?void 0:n._redirectEventId)===e?this._currentUser:((s=this.redirectUser)===null||s===void 0?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const s=(n=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&n!==void 0?n:null;this.lastNotifiedUid!==s&&(this.lastNotifiedUid=s,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,s,r){if(this._deleted)return()=>{};const i=typeof n=="function"?n:n.next.bind(n),o=this._isInitialized?Promise.resolve():this._initializationPromise;return $(o,this,"internal-error"),o.then(()=>i(this.currentUser)),typeof n=="function"?e.addObserver(n,s,r):e.addObserver(n)}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return $(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=cm(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const n={"X-Client-Version":this.clientVersion};this.app.options.appId&&(n["X-Firebase-gmpid"]=this.app.options.appId);const s=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());return s&&(n["X-Firebase-Client"]=s),n}}function na(t){return ct(t)}class qh{constructor(e){this.auth=e,this.observer=null,this.addObserver=$_(n=>this.observer=n)}get next(){return $(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}function K0(t,e,n){const s=na(t);$(s._canInitEmulator,s,"emulator-config-failed"),$(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const r=!1,i=lm(e),{host:o,port:a}=W0(e),c=a===null?"":`:${a}`;s.config.emulator={url:`${i}//${o}${c}/`},s.settings.appVerificationDisabledForTesting=!0,s.emulatorConfig=Object.freeze({host:o,port:a,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:r})}),z0()}function lm(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function W0(t){const e=lm(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const s=n[2].split("@").pop()||"",r=/^(\[[^\]]+\])(:|$)/.exec(s);if(r){const i=r[1];return{host:i,port:Hh(s.substr(i.length+1))}}else{const[i,o]=s.split(":");return{host:i,port:Hh(o)}}}function Hh(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function z0(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class um{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return Wt("not implemented")}_getIdTokenResponse(e){return Wt("not implemented")}_linkToIdToken(e,n){return Wt("not implemented")}_getReauthenticationResolver(e){return Wt("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ds(t,e){return k0(t,"POST","/v1/accounts:signInWithIdp",A0(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const G0="http://localhost";class Yn extends um{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new Yn(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):Ut("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:r}=n,i=Vl(n,["providerId","signInMethod"]);if(!s||!r)return null;const o=new Yn(s,r);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return ds(e,n)}_linkToIdToken(e,n){const s=this.buildRequest();return s.idToken=n,ds(e,s)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,ds(e,n)}buildRequest(){const e={requestUri:G0,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=Fr(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hl{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ni extends Hl{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hn extends ni{constructor(){super("facebook.com")}static credential(e){return Yn._fromParams({providerId:hn.PROVIDER_ID,signInMethod:hn.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return hn.credentialFromTaggedObject(e)}static credentialFromError(e){return hn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return hn.credential(e.oauthAccessToken)}catch{return null}}}hn.FACEBOOK_SIGN_IN_METHOD="facebook.com";hn.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ht extends ni{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return Yn._fromParams({providerId:Ht.PROVIDER_ID,signInMethod:Ht.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return Ht.credentialFromTaggedObject(e)}static credentialFromError(e){return Ht.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:s}=e;if(!n&&!s)return null;try{return Ht.credential(n,s)}catch{return null}}}Ht.GOOGLE_SIGN_IN_METHOD="google.com";Ht.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fn extends ni{constructor(){super("github.com")}static credential(e){return Yn._fromParams({providerId:fn.PROVIDER_ID,signInMethod:fn.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return fn.credentialFromTaggedObject(e)}static credentialFromError(e){return fn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return fn.credential(e.oauthAccessToken)}catch{return null}}}fn.GITHUB_SIGN_IN_METHOD="github.com";fn.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dn extends ni{constructor(){super("twitter.com")}static credential(e,n){return Yn._fromParams({providerId:dn.PROVIDER_ID,signInMethod:dn.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return dn.credentialFromTaggedObject(e)}static credentialFromError(e){return dn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:s}=e;if(!n||!s)return null;try{return dn.credential(n,s)}catch{return null}}}dn.TWITTER_SIGN_IN_METHOD="twitter.com";dn.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ss{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,s,r=!1){const i=await Kn._fromIdTokenResponse(e,s,r),o=Kh(s);return new Ss({user:i,providerId:o,_tokenResponse:s,operationType:n})}static async _forOperation(e,n,s){await e._updateTokensIfNecessary(s,!0);const r=Kh(s);return new Ss({user:e,providerId:r,_tokenResponse:s,operationType:n})}}function Kh(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class co extends sn{constructor(e,n,s,r){var i;super(n.code,n.message),this.operationType=s,this.user=r,Object.setPrototypeOf(this,co.prototype),this.customData={appName:e.name,tenantId:(i=e.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:n.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,n,s,r){return new co(e,n,s,r)}}function hm(t,e,n,s){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?co._fromErrorAndOperation(t,i,e,s):i})}async function Q0(t,e,n=!1){const s=await Or(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return Ss._forOperation(t,"link",s)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Y0(t,e,n=!1){var s;const{auth:r}=t,i="reauthenticate";try{const o=await Or(t,hm(r,i,e,t),n);$(o.idToken,r,"internal-error");const a=jl(o.idToken);$(a,r,"internal-error");const{sub:c}=a;return $(t.uid===c,r,"user-mismatch"),Ss._forOperation(t,i,o)}catch(o){throw((s=o)===null||s===void 0?void 0:s.code)==="auth/user-not-found"&&Ut(r,"user-mismatch"),o}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function X0(t,e,n=!1){const s="signIn",r=await hm(t,s,e),i=await Ss._fromIdTokenResponse(t,s,r);return n||await t._updateCurrentUser(i.user),i}function J0(t,e,n,s){return ct(t).onIdTokenChanged(e,n,s)}function Z0(t,e,n){return ct(t).beforeAuthStateChanged(e,n)}const lo="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fm{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(lo,"1"),this.storage.removeItem(lo),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function eS(){const t=ze();return ql(t)||ta(t)}const tS=1e3,nS=10;class dm extends fm{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.safariLocalStorageNotSynced=eS()&&j0(),this.fallbackToPolling=am(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const s=this.storage.getItem(n),r=this.localCache[n];s!==r&&e(n,r,s)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,c)=>{this.notifyListeners(o,c)});return}const s=e.key;if(n?this.detachListener():this.stopPolling(),this.safariLocalStorageNotSynced){const o=this.storage.getItem(s);if(e.newValue!==o)e.newValue!==null?this.storage.setItem(s,e.newValue):this.storage.removeItem(s);else if(this.localCache[s]===e.newValue&&!n)return}const r=()=>{const o=this.storage.getItem(s);!n&&this.localCache[s]===o||this.notifyListeners(s,o)},i=this.storage.getItem(s);B0()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,nS):r()}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const r of Array.from(s))r(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:s}),!0)})},tS)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}dm.type="LOCAL";const sS=dm;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pm extends fm{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}pm.type="SESSION";const gm=pm;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rS(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sa{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(r=>r.isListeningto(e));if(n)return n;const s=new sa(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:s,eventType:r,data:i}=n.data,o=this.handlersMap[r];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:s,eventType:r});const a=Array.from(o).map(async l=>l(n.origin,i)),c=await rS(a);n.ports[0].postMessage({status:"done",eventId:s,eventType:r,response:c})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}sa.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kl(t="",e=10){let n="";for(let s=0;s<e;s++)n+=Math.floor(Math.random()*10);return t+n}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class iS{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,s=50){const r=typeof MessageChannel<"u"?new MessageChannel:null;if(!r)throw new Error("connection_unavailable");let i,o;return new Promise((a,c)=>{const l=Kl("",20);r.port1.start();const u=setTimeout(()=>{c(new Error("unsupported_event"))},s);o={messageChannel:r,onMessage(h){const p=h;if(p.data.eventId===l)switch(p.data.status){case"ack":clearTimeout(u),i=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),a(p.data.response);break;default:clearTimeout(u),clearTimeout(i),c(new Error("invalid_response"));break}}},this.handlers.add(o),r.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:l,data:n},[r.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xt(){return window}function oS(t){xt().location.href=t}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mm(){return typeof xt().WorkerGlobalScope<"u"&&typeof xt().importScripts=="function"}async function aS(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function cS(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)===null||t===void 0?void 0:t.controller)||null}function lS(){return mm()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ym="firebaseLocalStorageDb",uS=1,uo="firebaseLocalStorage",vm="fbase_key";class si{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function ra(t,e){return t.transaction([uo],e?"readwrite":"readonly").objectStore(uo)}function hS(){const t=indexedDB.deleteDatabase(ym);return new si(t).toPromise()}function bc(){const t=indexedDB.open(ym,uS);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const s=t.result;try{s.createObjectStore(uo,{keyPath:vm})}catch(r){n(r)}}),t.addEventListener("success",async()=>{const s=t.result;s.objectStoreNames.contains(uo)?e(s):(s.close(),await hS(),e(await bc()))})})}async function Wh(t,e,n){const s=ra(t,!0).put({[vm]:e,value:n});return new si(s).toPromise()}async function fS(t,e){const n=ra(t,!1).get(e),s=await new si(n).toPromise();return s===void 0?null:s.value}function zh(t,e){const n=ra(t,!0).delete(e);return new si(n).toPromise()}const dS=800,pS=3;class _m{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await bc(),this.db)}async _withRetries(e){let n=0;for(;;)try{const s=await this._openDb();return await e(s)}catch(s){if(n++>pS)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return mm()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=sa._getInstance(lS()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var e,n;if(this.activeServiceWorker=await aS(),!this.activeServiceWorker)return;this.sender=new iS(this.activeServiceWorker);const s=await this.sender._send("ping",{},800);s&&!((e=s[0])===null||e===void 0)&&e.fulfilled&&!((n=s[0])===null||n===void 0)&&n.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||cS()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await bc();return await Wh(e,lo,"1"),await zh(e,lo),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(s=>Wh(s,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(s=>fS(s,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>zh(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(r=>{const i=ra(r,!1).getAll();return new si(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],s=new Set;for(const{fbase_key:r,value:i}of e)s.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(i)&&(this.notifyListeners(r,i),n.push(r));for(const r of Object.keys(this.localCache))this.localCache[r]&&!s.has(r)&&(this.notifyListeners(r,null),n.push(r));return n}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const r of Array.from(s))r(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),dS)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}_m.type="LOCAL";const gS=_m;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mS(){var t,e;return(e=(t=document.getElementsByTagName("head"))===null||t===void 0?void 0:t[0])!==null&&e!==void 0?e:document}function yS(t){return new Promise((e,n)=>{const s=document.createElement("script");s.setAttribute("src",t),s.onload=e,s.onerror=r=>{const i=Ot("internal-error");i.customData=r,n(i)},s.type="text/javascript",s.charset="UTF-8",mS().appendChild(s)})}function vS(t){return`__${t}${Math.floor(Math.random()*1e6)}`}new ti(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wm(t,e){return e?zt(e):($(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wl extends um{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return ds(e,this._buildIdpRequest())}_linkToIdToken(e,n){return ds(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return ds(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function _S(t){return X0(t.auth,new Wl(t),t.bypassAuthState)}function wS(t){const{auth:e,user:n}=t;return $(n,e,"internal-error"),Y0(n,new Wl(t),t.bypassAuthState)}async function ES(t){const{auth:e,user:n}=t;return $(n,e,"internal-error"),Q0(n,new Wl(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Em{constructor(e,n,s,r,i=!1){this.auth=e,this.resolver=s,this.user=r,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:s,postBody:r,tenantId:i,error:o,type:a}=e;if(o){this.reject(o);return}const c={auth:this.auth,requestUri:n,sessionId:s,tenantId:i||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(a)(c))}catch(l){this.reject(l)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return _S;case"linkViaPopup":case"linkViaRedirect":return ES;case"reauthViaPopup":case"reauthViaRedirect":return wS;default:Ut(this.auth,"internal-error")}}resolve(e){tn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){tn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const IS=new ti(2e3,1e4);async function bS(t,e,n){const s=na(t);_0(t,e,Hl);const r=wm(s,n);return new $n(s,"signInViaPopup",e,r).executeNotNull()}class $n extends Em{constructor(e,n,s,r,i){super(e,n,r,i),this.provider=s,this.authWindow=null,this.pollId=null,$n.currentPopupAction&&$n.currentPopupAction.cancel(),$n.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return $(e,this.auth,"internal-error"),e}async onExecution(){tn(this.filter.length===1,"Popup operations only handle one event");const e=Kl();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(Ot(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(Ot(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,$n.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,s;if(!((s=(n=this.authWindow)===null||n===void 0?void 0:n.window)===null||s===void 0)&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Ot(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,IS.get())};e()}}$n.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const TS="pendingRedirect",Ri=new Map;class SS extends Em{constructor(e,n,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,s),this.eventId=null}async execute(){let e=Ri.get(this.auth._key());if(!e){try{const s=await CS(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(n){e=()=>Promise.reject(n)}Ri.set(this.auth._key(),e)}return this.bypassAuthState||Ri.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function CS(t,e){const n=DS(e),s=kS(t);if(!await s._isAvailable())return!1;const r=await s._get(n)==="true";return await s._remove(n),r}function AS(t,e){Ri.set(t._key(),e)}function kS(t){return zt(t._redirectPersistence)}function DS(t){return Di(TS,t.config.apiKey,t.name)}async function RS(t,e,n=!1){const s=na(t),r=wm(s,e),o=await new SS(s,r,n).execute();return o&&!n&&(delete o.user._redirectEventId,await s._persistUserIfCurrent(o.user),await s._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const NS=600*1e3;class OS{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(n=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!xS(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var s;if(e.error&&!Im(e)){const r=((s=e.error.code)===null||s===void 0?void 0:s.split("auth/")[1])||"internal-error";n.onError(Ot(this.auth,r))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const s=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=NS&&this.cachedEventUids.clear(),this.cachedEventUids.has(Gh(e))}saveEventToCache(e){this.cachedEventUids.add(Gh(e)),this.lastProcessedEventTime=Date.now()}}function Gh(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function Im({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function xS(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Im(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function PS(t,e={}){return ea(t,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const MS=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,LS=/^https?/;async function US(t){if(t.config.emulator)return;const{authorizedDomains:e}=await PS(t);for(const n of e)try{if(FS(n))return}catch{}Ut(t,"unauthorized-domain")}function FS(t){const e=Ic(),{protocol:n,hostname:s}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&s===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===s}if(!LS.test(n))return!1;if(MS.test(t))return s===t;const r=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+r+"|"+r+")$","i").test(s)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const VS=new ti(3e4,6e4);function Qh(){const t=xt().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function $S(t){return new Promise((e,n)=>{var s,r,i;function o(){Qh(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Qh(),n(Ot(t,"network-request-failed"))},timeout:VS.get()})}if(!((r=(s=xt().gapi)===null||s===void 0?void 0:s.iframes)===null||r===void 0)&&r.Iframe)e(gapi.iframes.getContext());else if(!((i=xt().gapi)===null||i===void 0)&&i.load)o();else{const a=vS("iframefcb");return xt()[a]=()=>{gapi.load?o():n(Ot(t,"network-request-failed"))},yS(`https://apis.google.com/js/api.js?onload=${a}`).catch(c=>n(c))}}).catch(e=>{throw Ni=null,e})}let Ni=null;function BS(t){return Ni=Ni||$S(t),Ni}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jS=new ti(5e3,15e3),qS="__/auth/iframe",HS="emulator/auth/iframe",KS={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},WS=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function zS(t){const e=t.config;$(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?Bl(e,HS):`https://${t.config.authDomain}/${qS}`,s={apiKey:e.apiKey,appName:t.name,v:Vr},r=WS.get(t.config.apiHost);r&&(s.eid=r);const i=t._getFrameworks();return i.length&&(s.fw=i.join(",")),`${n}?${Fr(s).slice(1)}`}async function GS(t){const e=await BS(t),n=xt().gapi;return $(n,t,"internal-error"),e.open({where:document.body,url:zS(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:KS,dontclear:!0},s=>new Promise(async(r,i)=>{await s.restyle({setHideOnLeave:!1});const o=Ot(t,"network-request-failed"),a=xt().setTimeout(()=>{i(o)},jS.get());function c(){xt().clearTimeout(a),r(s)}s.ping(c).then(c,()=>{i(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const QS={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},YS=500,XS=600,JS="_blank",ZS="http://localhost";class Yh{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function eC(t,e,n,s=YS,r=XS){const i=Math.max((window.screen.availHeight-r)/2,0).toString(),o=Math.max((window.screen.availWidth-s)/2,0).toString();let a="";const c=Object.assign(Object.assign({},QS),{width:s.toString(),height:r.toString(),top:i,left:o}),l=ze().toLowerCase();n&&(a=nm(l)?JS:n),tm(l)&&(e=e||ZS,c.scrollbars="yes");const u=Object.entries(c).reduce((p,[g,y])=>`${p}${g}=${y},`,"");if($0(l)&&a!=="_self")return tC(e||"",a),new Yh(null);const h=window.open(e||"",a,u);$(h,t,"popup-blocked");try{h.focus()}catch{}return new Yh(h)}function tC(t,e){const n=document.createElement("a");n.href=t,n.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(s)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nC="__/auth/handler",sC="emulator/auth/handler";function Xh(t,e,n,s,r,i){$(t.config.authDomain,t,"auth-domain-config-required"),$(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:s,v:Vr,eventId:r};if(e instanceof Hl){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",V_(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[c,l]of Object.entries({}))o[c]=l}if(e instanceof ni){const c=e.getScopes().filter(l=>l!=="");c.length>0&&(o.scopes=c.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const c of Object.keys(a))a[c]===void 0&&delete a[c];return`${rC(t)}?${Fr(a).slice(1)}`}function rC({config:t}){return t.emulator?Bl(t,sC):`https://${t.authDomain}/${nC}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ma="webStorageSupport";class iC{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=gm,this._completeRedirectFn=RS,this._overrideRedirectResult=AS}async _openPopup(e,n,s,r){var i;tn((i=this.eventManagers[e._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");const o=Xh(e,n,s,Ic(),r);return eC(e,o,Kl())}async _openRedirect(e,n,s,r){return await this._originValidation(e),oS(Xh(e,n,s,Ic(),r)),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:r,promise:i}=this.eventManagers[n];return r?Promise.resolve(r):(tn(i,"If manager is not set, promise should be"),i)}const s=this.initAndGetManager(e);return this.eventManagers[n]={promise:s},s.catch(()=>{delete this.eventManagers[n]}),s}async initAndGetManager(e){const n=await GS(e),s=new OS(e);return n.register("authEvent",r=>($(r==null?void 0:r.authEvent,e,"invalid-auth-event"),{status:s.onEvent(r.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=n,s}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(Ma,{type:Ma},r=>{var i;const o=(i=r==null?void 0:r[0])===null||i===void 0?void 0:i[Ma];o!==void 0&&n(!!o),Ut(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=US(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return am()||ql()||ta()}}const oC=iC;var Jh="@firebase/auth",Zh="0.20.11";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aC{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(s=>{var r;e(((r=s)===null||r===void 0?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){$(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cC(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}function lC(t){ys(new Wn("auth",(e,{options:n})=>{const s=e.getProvider("app").getImmediate(),r=e.getProvider("heartbeat"),{apiKey:i,authDomain:o}=s.options;return((a,c)=>{$(i&&!i.includes(":"),"invalid-api-key",{appName:a.name}),$(!(o!=null&&o.includes(":")),"argument-error",{appName:a.name});const l={apiKey:i,authDomain:o,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:cm(t)},u=new H0(a,c,l);return E0(u,n),u})(s,r)},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,s)=>{e.getProvider("auth-internal").initialize()})),ys(new Wn("auth-internal",e=>{const n=na(e.getProvider("auth").getImmediate());return(s=>new aC(s))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),yn(Jh,Zh,cC(t)),yn(Jh,Zh,"esm2017")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uC=300,hC=Sd("authIdTokenMaxAge")||uC;let ef=null;const fC=t=>async e=>{const n=e&&await e.getIdTokenResult(),s=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(s&&s>hC)return;const r=n==null?void 0:n.token;ef!==r&&(ef=r,await fetch(t,{method:r?"POST":"DELETE",headers:r?{Authorization:`Bearer ${r}`}:{}}))};function dC(t=Dd()){const e=Wc(t,"auth");if(e.isInitialized())return e.getImmediate();const n=w0(t,{popupRedirectResolver:oC,persistence:[gS,sS,gm]}),s=Sd("authTokenSyncURL");if(s){const i=fC(s);Z0(n,i,()=>i(n.currentUser)),J0(n,o=>i(o))}const r=Td("auth");return r&&K0(n,`http://${r}`),n}lC("Browser");const pC=["id","value"],gC=["id","value"],mC=["id","value"],yC=["id","value"],vC={class:"auth-row"},_C={style:{"margin-right":"8px"}},wC={id:"beverage-container",style:{"margin-top":"20px"}},EC=["id","value","onChange"],IC=Mr({__name:"App",setup(t){const e=dC(),n=new Ht,s=ei();s.init();function r(){bS(e,n).then(c=>{s.setUser(c.user)}).catch(c=>{console.error("Problem with login process",c)});const o=document.getElementById("bevButton");o.disabled=!1;const a=document.getElementById("missin");a.hidden=!0}function i(){s.setUser(null);const o=document.getElementById("bevButton");o.disabled=!0;const a=document.getElementById("missin");a.hidden=!1}return(o,a)=>(ie(),we(ve,null,[le("div",null,[it(y0,{isIced:se(s).currentTemp==="Cold"},null,8,["isIced"]),le("ul",null,[le("li",null,[(ie(!0),we(ve,null,ln(se(s).temps,c=>(ie(),we("label",{key:c},[Vs(le("input",{type:"radio",name:"temperature",id:`r${c}`,value:c,"onUpdate:modelValue":a[0]||(a[0]=l=>se(s).currentTemp=l)},null,8,pC),[[fi,se(s).currentTemp]]),os(" "+Nn(c),1)]))),128))])]),le("ul",null,[le("li",null,[(ie(!0),we(ve,null,ln(se(s).bases,c=>(ie(),we("label",{key:c.id},[Vs(le("input",{type:"radio",name:"bases",id:`r${c.id}`,value:c,"onUpdate:modelValue":a[1]||(a[1]=l=>se(s).currentBase=l)},null,8,gC),[[fi,se(s).currentBase]]),os(" "+Nn(c.name),1)]))),128))])]),le("ul",null,[le("li",null,[(ie(!0),we(ve,null,ln(se(s).syrups,c=>(ie(),we("label",{key:c.id},[Vs(le("input",{type:"radio",name:"syrups",id:`r${c.id}`,value:c,"onUpdate:modelValue":a[2]||(a[2]=l=>se(s).currentSyrup=l)},null,8,mC),[[fi,se(s).currentSyrup]]),os(" "+Nn(c.name),1)]))),128))])]),le("ul",null,[le("li",null,[(ie(!0),we(ve,null,ln(se(s).creamers,c=>(ie(),we("label",{key:c.id},[Vs(le("input",{type:"radio",name:"creamers",id:`r${c.id}`,value:c,"onUpdate:modelValue":a[3]||(a[3]=l=>se(s).currentCreamer=l)},null,8,yC),[[fi,se(s).currentCreamer]]),os(" "+Nn(c.name),1)]))),128))])]),le("div",vC,[se(s).currentUser==null?(ie(),we("button",{key:0,onClick:a[4]||(a[4]=c=>r())},"Sign in with Google")):Vi("",!0),se(s).currentUser!=null?(ie(),we(ve,{key:1},[le("span",_C," Signed in as "+Nn(se(s).currentUser.displayName),1),le("button",{onClick:a[5]||(a[5]=c=>i())},"Sign Out")],64)):Vi("",!0)]),Vs(le("input",{type:"text",placeholder:"Beverage Name","onUpdate:modelValue":a[6]||(a[6]=c=>se(s).currentName=c)},null,512),[[zv,se(s).currentName]]),le("button",{id:"bevButton",disabled:"",onClick:a[7]||(a[7]=c=>se(s).makeBeverage(se(s).currentName,se(s).currentTemp,se(s).currentBase,se(s).currentCreamer,se(s).currentSyrup))},"🍺 Make Beverage"),a[8]||(a[8]=le("p",{id:"missin"},"Please sign in to save your beverage",-1))]),le("div",wC,[a[9]||(a[9]=le("span",{id:"errors"},null,-1)),le("ul",null,[le("li",null,[(ie(!0),we(ve,null,ln(se(s).beverages,c=>(ie(),we("label",{key:c.id},[le("input",{type:"radio",name:"custom",id:c.id,value:c,onChange:l=>se(s).showBeverage(c)},null,40,EC),os(" "+Nn(c.name),1)]))),128))])])])],64))}}),bm=e_();bm.use(h_);Xv(IC).use(bm).mount("#app");
