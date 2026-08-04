(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const l of i)if(l.type==="childList")for(const o of l.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const l={};return i.integrity&&(l.integrity=i.integrity),i.referrerPolicy&&(l.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?l.credentials="include":i.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(i){if(i.ep)return;i.ep=!0;const l=n(i);fetch(i.href,l)}})();function Nc(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var as={exports:{}},si={},os={exports:{}},I={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var er=Symbol.for("react.element"),Ec=Symbol.for("react.portal"),Cc=Symbol.for("react.fragment"),zc=Symbol.for("react.strict_mode"),_c=Symbol.for("react.profiler"),Pc=Symbol.for("react.provider"),Rc=Symbol.for("react.context"),Ac=Symbol.for("react.forward_ref"),Ic=Symbol.for("react.suspense"),Lc=Symbol.for("react.memo"),Oc=Symbol.for("react.lazy"),Qa=Symbol.iterator;function bc(e){return e===null||typeof e!="object"?null:(e=Qa&&e[Qa]||e["@@iterator"],typeof e=="function"?e:null)}var ss={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},us=Object.assign,cs={};function un(e,t,n){this.props=e,this.context=t,this.refs=cs,this.updater=n||ss}un.prototype.isReactComponent={};un.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};un.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function ds(){}ds.prototype=un.prototype;function Yl(e,t,n){this.props=e,this.context=t,this.refs=cs,this.updater=n||ss}var ql=Yl.prototype=new ds;ql.constructor=Yl;us(ql,un.prototype);ql.isPureReactComponent=!0;var Ga=Array.isArray,fs=Object.prototype.hasOwnProperty,Xl={current:null},ps={key:!0,ref:!0,__self:!0,__source:!0};function ms(e,t,n){var r,i={},l=null,o=null;if(t!=null)for(r in t.ref!==void 0&&(o=t.ref),t.key!==void 0&&(l=""+t.key),t)fs.call(t,r)&&!ps.hasOwnProperty(r)&&(i[r]=t[r]);var s=arguments.length-2;if(s===1)i.children=n;else if(1<s){for(var u=Array(s),p=0;p<s;p++)u[p]=arguments[p+2];i.children=u}if(e&&e.defaultProps)for(r in s=e.defaultProps,s)i[r]===void 0&&(i[r]=s[r]);return{$$typeof:er,type:e,key:l,ref:o,props:i,_owner:Xl.current}}function Tc(e,t){return{$$typeof:er,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Zl(e){return typeof e=="object"&&e!==null&&e.$$typeof===er}function Mc(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Ka=/\/+/g;function zi(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Mc(""+e.key):t.toString(36)}function Er(e,t,n,r,i){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(l){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case er:case Ec:o=!0}}if(o)return o=e,i=i(o),e=r===""?"."+zi(o,0):r,Ga(i)?(n="",e!=null&&(n=e.replace(Ka,"$&/")+"/"),Er(i,t,n,"",function(p){return p})):i!=null&&(Zl(i)&&(i=Tc(i,n+(!i.key||o&&o.key===i.key?"":(""+i.key).replace(Ka,"$&/")+"/")+e)),t.push(i)),1;if(o=0,r=r===""?".":r+":",Ga(e))for(var s=0;s<e.length;s++){l=e[s];var u=r+zi(l,s);o+=Er(l,t,n,u,i)}else if(u=bc(e),typeof u=="function")for(e=u.call(e),s=0;!(l=e.next()).done;)l=l.value,u=r+zi(l,s++),o+=Er(l,t,n,u,i);else if(l==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return o}function or(e,t,n){if(e==null)return e;var r=[],i=0;return Er(e,r,"","",function(l){return t.call(n,l,i++)}),r}function Dc(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ce={current:null},Cr={transition:null},Fc={ReactCurrentDispatcher:ce,ReactCurrentBatchConfig:Cr,ReactCurrentOwner:Xl};function hs(){throw Error("act(...) is not supported in production builds of React.")}I.Children={map:or,forEach:function(e,t,n){or(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return or(e,function(){t++}),t},toArray:function(e){return or(e,function(t){return t})||[]},only:function(e){if(!Zl(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};I.Component=un;I.Fragment=Cc;I.Profiler=_c;I.PureComponent=Yl;I.StrictMode=zc;I.Suspense=Ic;I.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Fc;I.act=hs;I.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=us({},e.props),i=e.key,l=e.ref,o=e._owner;if(t!=null){if(t.ref!==void 0&&(l=t.ref,o=Xl.current),t.key!==void 0&&(i=""+t.key),e.type&&e.type.defaultProps)var s=e.type.defaultProps;for(u in t)fs.call(t,u)&&!ps.hasOwnProperty(u)&&(r[u]=t[u]===void 0&&s!==void 0?s[u]:t[u])}var u=arguments.length-2;if(u===1)r.children=n;else if(1<u){s=Array(u);for(var p=0;p<u;p++)s[p]=arguments[p+2];r.children=s}return{$$typeof:er,type:e.type,key:i,ref:l,props:r,_owner:o}};I.createContext=function(e){return e={$$typeof:Rc,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Pc,_context:e},e.Consumer=e};I.createElement=ms;I.createFactory=function(e){var t=ms.bind(null,e);return t.type=e,t};I.createRef=function(){return{current:null}};I.forwardRef=function(e){return{$$typeof:Ac,render:e}};I.isValidElement=Zl;I.lazy=function(e){return{$$typeof:Oc,_payload:{_status:-1,_result:e},_init:Dc}};I.memo=function(e,t){return{$$typeof:Lc,type:e,compare:t===void 0?null:t}};I.startTransition=function(e){var t=Cr.transition;Cr.transition={};try{e()}finally{Cr.transition=t}};I.unstable_act=hs;I.useCallback=function(e,t){return ce.current.useCallback(e,t)};I.useContext=function(e){return ce.current.useContext(e)};I.useDebugValue=function(){};I.useDeferredValue=function(e){return ce.current.useDeferredValue(e)};I.useEffect=function(e,t){return ce.current.useEffect(e,t)};I.useId=function(){return ce.current.useId()};I.useImperativeHandle=function(e,t,n){return ce.current.useImperativeHandle(e,t,n)};I.useInsertionEffect=function(e,t){return ce.current.useInsertionEffect(e,t)};I.useLayoutEffect=function(e,t){return ce.current.useLayoutEffect(e,t)};I.useMemo=function(e,t){return ce.current.useMemo(e,t)};I.useReducer=function(e,t,n){return ce.current.useReducer(e,t,n)};I.useRef=function(e){return ce.current.useRef(e)};I.useState=function(e){return ce.current.useState(e)};I.useSyncExternalStore=function(e,t,n){return ce.current.useSyncExternalStore(e,t,n)};I.useTransition=function(){return ce.current.useTransition()};I.version="18.3.1";os.exports=I;var O=os.exports;const Uc=Nc(O);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bc=O,$c=Symbol.for("react.element"),Vc=Symbol.for("react.fragment"),Hc=Object.prototype.hasOwnProperty,Wc=Bc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Qc={key:!0,ref:!0,__self:!0,__source:!0};function gs(e,t,n){var r,i={},l=null,o=null;n!==void 0&&(l=""+n),t.key!==void 0&&(l=""+t.key),t.ref!==void 0&&(o=t.ref);for(r in t)Hc.call(t,r)&&!Qc.hasOwnProperty(r)&&(i[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)i[r]===void 0&&(i[r]=t[r]);return{$$typeof:$c,type:e,key:l,ref:o,props:i,_owner:Wc.current}}si.Fragment=Vc;si.jsx=gs;si.jsxs=gs;as.exports=si;var a=as.exports,nl={},vs={exports:{}},Se={},ys={exports:{}},xs={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(z,_){var A=z.length;z.push(_);e:for(;0<A;){var Q=A-1>>>1,Z=z[Q];if(0<i(Z,_))z[Q]=_,z[A]=Z,A=Q;else break e}}function n(z){return z.length===0?null:z[0]}function r(z){if(z.length===0)return null;var _=z[0],A=z.pop();if(A!==_){z[0]=A;e:for(var Q=0,Z=z.length,lr=Z>>>1;Q<lr;){var wt=2*(Q+1)-1,Ci=z[wt],kt=wt+1,ar=z[kt];if(0>i(Ci,A))kt<Z&&0>i(ar,Ci)?(z[Q]=ar,z[kt]=A,Q=kt):(z[Q]=Ci,z[wt]=A,Q=wt);else if(kt<Z&&0>i(ar,A))z[Q]=ar,z[kt]=A,Q=kt;else break e}}return _}function i(z,_){var A=z.sortIndex-_.sortIndex;return A!==0?A:z.id-_.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;e.unstable_now=function(){return l.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var u=[],p=[],g=1,y=null,v=3,S=!1,N=!1,j=!1,P=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,d=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function c(z){for(var _=n(p);_!==null;){if(_.callback===null)r(p);else if(_.startTime<=z)r(p),_.sortIndex=_.expirationTime,t(u,_);else break;_=n(p)}}function m(z){if(j=!1,c(z),!N)if(n(u)!==null)N=!0,Ni(w);else{var _=n(p);_!==null&&Ei(m,_.startTime-z)}}function w(z,_){N=!1,j&&(j=!1,f(C),C=-1),S=!0;var A=v;try{for(c(_),y=n(u);y!==null&&(!(y.expirationTime>_)||z&&!ve());){var Q=y.callback;if(typeof Q=="function"){y.callback=null,v=y.priorityLevel;var Z=Q(y.expirationTime<=_);_=e.unstable_now(),typeof Z=="function"?y.callback=Z:y===n(u)&&r(u),c(_)}else r(u);y=n(u)}if(y!==null)var lr=!0;else{var wt=n(p);wt!==null&&Ei(m,wt.startTime-_),lr=!1}return lr}finally{y=null,v=A,S=!1}}var h=!1,x=null,C=-1,b=5,R=-1;function ve(){return!(e.unstable_now()-R<b)}function fn(){if(x!==null){var z=e.unstable_now();R=z;var _=!0;try{_=x(!0,z)}finally{_?pn():(h=!1,x=null)}}else h=!1}var pn;if(typeof d=="function")pn=function(){d(fn)};else if(typeof MessageChannel<"u"){var Wa=new MessageChannel,jc=Wa.port2;Wa.port1.onmessage=fn,pn=function(){jc.postMessage(null)}}else pn=function(){P(fn,0)};function Ni(z){x=z,h||(h=!0,pn())}function Ei(z,_){C=P(function(){z(e.unstable_now())},_)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(z){z.callback=null},e.unstable_continueExecution=function(){N||S||(N=!0,Ni(w))},e.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<z?Math.floor(1e3/z):5},e.unstable_getCurrentPriorityLevel=function(){return v},e.unstable_getFirstCallbackNode=function(){return n(u)},e.unstable_next=function(z){switch(v){case 1:case 2:case 3:var _=3;break;default:_=v}var A=v;v=_;try{return z()}finally{v=A}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(z,_){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var A=v;v=z;try{return _()}finally{v=A}},e.unstable_scheduleCallback=function(z,_,A){var Q=e.unstable_now();switch(typeof A=="object"&&A!==null?(A=A.delay,A=typeof A=="number"&&0<A?Q+A:Q):A=Q,z){case 1:var Z=-1;break;case 2:Z=250;break;case 5:Z=1073741823;break;case 4:Z=1e4;break;default:Z=5e3}return Z=A+Z,z={id:g++,callback:_,priorityLevel:z,startTime:A,expirationTime:Z,sortIndex:-1},A>Q?(z.sortIndex=A,t(p,z),n(u)===null&&z===n(p)&&(j?(f(C),C=-1):j=!0,Ei(m,A-Q))):(z.sortIndex=Z,t(u,z),N||S||(N=!0,Ni(w))),z},e.unstable_shouldYield=ve,e.unstable_wrapCallback=function(z){var _=v;return function(){var A=v;v=_;try{return z.apply(this,arguments)}finally{v=A}}}})(xs);ys.exports=xs;var Gc=ys.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kc=O,ke=Gc;function k(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ws=new Set,Mn={};function Ot(e,t){tn(e,t),tn(e+"Capture",t)}function tn(e,t){for(Mn[e]=t,e=0;e<t.length;e++)ws.add(t[e])}var Ye=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),rl=Object.prototype.hasOwnProperty,Yc=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Ya={},qa={};function qc(e){return rl.call(qa,e)?!0:rl.call(Ya,e)?!1:Yc.test(e)?qa[e]=!0:(Ya[e]=!0,!1)}function Xc(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Zc(e,t,n,r){if(t===null||typeof t>"u"||Xc(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function de(e,t,n,r,i,l,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=l,this.removeEmptyString=o}var re={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){re[e]=new de(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];re[t]=new de(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){re[e]=new de(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){re[e]=new de(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){re[e]=new de(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){re[e]=new de(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){re[e]=new de(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){re[e]=new de(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){re[e]=new de(e,5,!1,e.toLowerCase(),null,!1,!1)});var Jl=/[\-:]([a-z])/g;function ea(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Jl,ea);re[t]=new de(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Jl,ea);re[t]=new de(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Jl,ea);re[t]=new de(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){re[e]=new de(e,1,!1,e.toLowerCase(),null,!1,!1)});re.xlinkHref=new de("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){re[e]=new de(e,1,!1,e.toLowerCase(),null,!0,!0)});function ta(e,t,n,r){var i=re.hasOwnProperty(t)?re[t]:null;(i!==null?i.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Zc(t,n,i,r)&&(n=null),r||i===null?qc(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):i.mustUseProperty?e[i.propertyName]=n===null?i.type===3?!1:"":n:(t=i.attributeName,r=i.attributeNamespace,n===null?e.removeAttribute(t):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var Je=Kc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,sr=Symbol.for("react.element"),Mt=Symbol.for("react.portal"),Dt=Symbol.for("react.fragment"),na=Symbol.for("react.strict_mode"),il=Symbol.for("react.profiler"),ks=Symbol.for("react.provider"),Ss=Symbol.for("react.context"),ra=Symbol.for("react.forward_ref"),ll=Symbol.for("react.suspense"),al=Symbol.for("react.suspense_list"),ia=Symbol.for("react.memo"),tt=Symbol.for("react.lazy"),js=Symbol.for("react.offscreen"),Xa=Symbol.iterator;function mn(e){return e===null||typeof e!="object"?null:(e=Xa&&e[Xa]||e["@@iterator"],typeof e=="function"?e:null)}var H=Object.assign,_i;function Nn(e){if(_i===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);_i=t&&t[1]||""}return`
`+_i+e}var Pi=!1;function Ri(e,t){if(!e||Pi)return"";Pi=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(p){var r=p}Reflect.construct(e,[],t)}else{try{t.call()}catch(p){r=p}e.call(t.prototype)}else{try{throw Error()}catch(p){r=p}e()}}catch(p){if(p&&r&&typeof p.stack=="string"){for(var i=p.stack.split(`
`),l=r.stack.split(`
`),o=i.length-1,s=l.length-1;1<=o&&0<=s&&i[o]!==l[s];)s--;for(;1<=o&&0<=s;o--,s--)if(i[o]!==l[s]){if(o!==1||s!==1)do if(o--,s--,0>s||i[o]!==l[s]){var u=`
`+i[o].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=o&&0<=s);break}}}finally{Pi=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Nn(e):""}function Jc(e){switch(e.tag){case 5:return Nn(e.type);case 16:return Nn("Lazy");case 13:return Nn("Suspense");case 19:return Nn("SuspenseList");case 0:case 2:case 15:return e=Ri(e.type,!1),e;case 11:return e=Ri(e.type.render,!1),e;case 1:return e=Ri(e.type,!0),e;default:return""}}function ol(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Dt:return"Fragment";case Mt:return"Portal";case il:return"Profiler";case na:return"StrictMode";case ll:return"Suspense";case al:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Ss:return(e.displayName||"Context")+".Consumer";case ks:return(e._context.displayName||"Context")+".Provider";case ra:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ia:return t=e.displayName||null,t!==null?t:ol(e.type)||"Memo";case tt:t=e._payload,e=e._init;try{return ol(e(t))}catch{}}return null}function ed(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ol(t);case 8:return t===na?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function ht(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ns(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function td(e){var t=Ns(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(o){r=""+o,l.call(this,o)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ur(e){e._valueTracker||(e._valueTracker=td(e))}function Es(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Ns(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Dr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function sl(e,t){var n=t.checked;return H({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Za(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=ht(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Cs(e,t){t=t.checked,t!=null&&ta(e,"checked",t,!1)}function ul(e,t){Cs(e,t);var n=ht(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?cl(e,t.type,n):t.hasOwnProperty("defaultValue")&&cl(e,t.type,ht(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Ja(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function cl(e,t,n){(t!=="number"||Dr(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var En=Array.isArray;function Yt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=""+ht(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function dl(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(k(91));return H({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function eo(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(k(92));if(En(n)){if(1<n.length)throw Error(k(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:ht(n)}}function zs(e,t){var n=ht(t.value),r=ht(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function to(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function _s(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function fl(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?_s(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var cr,Ps=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,i){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,i)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(cr=cr||document.createElement("div"),cr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=cr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Dn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var _n={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},nd=["Webkit","ms","Moz","O"];Object.keys(_n).forEach(function(e){nd.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),_n[t]=_n[e]})});function Rs(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||_n.hasOwnProperty(e)&&_n[e]?(""+t).trim():t+"px"}function As(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,i=Rs(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,i):e[n]=i}}var rd=H({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function pl(e,t){if(t){if(rd[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(k(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(k(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(k(61))}if(t.style!=null&&typeof t.style!="object")throw Error(k(62))}}function ml(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var hl=null;function la(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var gl=null,qt=null,Xt=null;function no(e){if(e=rr(e)){if(typeof gl!="function")throw Error(k(280));var t=e.stateNode;t&&(t=pi(t),gl(e.stateNode,e.type,t))}}function Is(e){qt?Xt?Xt.push(e):Xt=[e]:qt=e}function Ls(){if(qt){var e=qt,t=Xt;if(Xt=qt=null,no(e),t)for(e=0;e<t.length;e++)no(t[e])}}function Os(e,t){return e(t)}function bs(){}var Ai=!1;function Ts(e,t,n){if(Ai)return e(t,n);Ai=!0;try{return Os(e,t,n)}finally{Ai=!1,(qt!==null||Xt!==null)&&(bs(),Ls())}}function Fn(e,t){var n=e.stateNode;if(n===null)return null;var r=pi(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(k(231,t,typeof n));return n}var vl=!1;if(Ye)try{var hn={};Object.defineProperty(hn,"passive",{get:function(){vl=!0}}),window.addEventListener("test",hn,hn),window.removeEventListener("test",hn,hn)}catch{vl=!1}function id(e,t,n,r,i,l,o,s,u){var p=Array.prototype.slice.call(arguments,3);try{t.apply(n,p)}catch(g){this.onError(g)}}var Pn=!1,Fr=null,Ur=!1,yl=null,ld={onError:function(e){Pn=!0,Fr=e}};function ad(e,t,n,r,i,l,o,s,u){Pn=!1,Fr=null,id.apply(ld,arguments)}function od(e,t,n,r,i,l,o,s,u){if(ad.apply(this,arguments),Pn){if(Pn){var p=Fr;Pn=!1,Fr=null}else throw Error(k(198));Ur||(Ur=!0,yl=p)}}function bt(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Ms(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function ro(e){if(bt(e)!==e)throw Error(k(188))}function sd(e){var t=e.alternate;if(!t){if(t=bt(e),t===null)throw Error(k(188));return t!==e?null:e}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var l=i.alternate;if(l===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===l.child){for(l=i.child;l;){if(l===n)return ro(i),e;if(l===r)return ro(i),t;l=l.sibling}throw Error(k(188))}if(n.return!==r.return)n=i,r=l;else{for(var o=!1,s=i.child;s;){if(s===n){o=!0,n=i,r=l;break}if(s===r){o=!0,r=i,n=l;break}s=s.sibling}if(!o){for(s=l.child;s;){if(s===n){o=!0,n=l,r=i;break}if(s===r){o=!0,r=l,n=i;break}s=s.sibling}if(!o)throw Error(k(189))}}if(n.alternate!==r)throw Error(k(190))}if(n.tag!==3)throw Error(k(188));return n.stateNode.current===n?e:t}function Ds(e){return e=sd(e),e!==null?Fs(e):null}function Fs(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Fs(e);if(t!==null)return t;e=e.sibling}return null}var Us=ke.unstable_scheduleCallback,io=ke.unstable_cancelCallback,ud=ke.unstable_shouldYield,cd=ke.unstable_requestPaint,K=ke.unstable_now,dd=ke.unstable_getCurrentPriorityLevel,aa=ke.unstable_ImmediatePriority,Bs=ke.unstable_UserBlockingPriority,Br=ke.unstable_NormalPriority,fd=ke.unstable_LowPriority,$s=ke.unstable_IdlePriority,ui=null,$e=null;function pd(e){if($e&&typeof $e.onCommitFiberRoot=="function")try{$e.onCommitFiberRoot(ui,e,void 0,(e.current.flags&128)===128)}catch{}}var Te=Math.clz32?Math.clz32:gd,md=Math.log,hd=Math.LN2;function gd(e){return e>>>=0,e===0?32:31-(md(e)/hd|0)|0}var dr=64,fr=4194304;function Cn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function $r(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,i=e.suspendedLanes,l=e.pingedLanes,o=n&268435455;if(o!==0){var s=o&~i;s!==0?r=Cn(s):(l&=o,l!==0&&(r=Cn(l)))}else o=n&~i,o!==0?r=Cn(o):l!==0&&(r=Cn(l));if(r===0)return 0;if(t!==0&&t!==r&&!(t&i)&&(i=r&-r,l=t&-t,i>=l||i===16&&(l&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Te(t),i=1<<n,r|=e[n],t&=~i;return r}function vd(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function yd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,l=e.pendingLanes;0<l;){var o=31-Te(l),s=1<<o,u=i[o];u===-1?(!(s&n)||s&r)&&(i[o]=vd(s,t)):u<=t&&(e.expiredLanes|=s),l&=~s}}function xl(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Vs(){var e=dr;return dr<<=1,!(dr&4194240)&&(dr=64),e}function Ii(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function tr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Te(t),e[t]=n}function xd(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var i=31-Te(n),l=1<<i;t[i]=0,r[i]=-1,e[i]=-1,n&=~l}}function oa(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Te(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}var T=0;function Hs(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Ws,sa,Qs,Gs,Ks,wl=!1,pr=[],ot=null,st=null,ut=null,Un=new Map,Bn=new Map,rt=[],wd="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function lo(e,t){switch(e){case"focusin":case"focusout":ot=null;break;case"dragenter":case"dragleave":st=null;break;case"mouseover":case"mouseout":ut=null;break;case"pointerover":case"pointerout":Un.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Bn.delete(t.pointerId)}}function gn(e,t,n,r,i,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:l,targetContainers:[i]},t!==null&&(t=rr(t),t!==null&&sa(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function kd(e,t,n,r,i){switch(t){case"focusin":return ot=gn(ot,e,t,n,r,i),!0;case"dragenter":return st=gn(st,e,t,n,r,i),!0;case"mouseover":return ut=gn(ut,e,t,n,r,i),!0;case"pointerover":var l=i.pointerId;return Un.set(l,gn(Un.get(l)||null,e,t,n,r,i)),!0;case"gotpointercapture":return l=i.pointerId,Bn.set(l,gn(Bn.get(l)||null,e,t,n,r,i)),!0}return!1}function Ys(e){var t=Nt(e.target);if(t!==null){var n=bt(t);if(n!==null){if(t=n.tag,t===13){if(t=Ms(n),t!==null){e.blockedOn=t,Ks(e.priority,function(){Qs(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function zr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=kl(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);hl=r,n.target.dispatchEvent(r),hl=null}else return t=rr(n),t!==null&&sa(t),e.blockedOn=n,!1;t.shift()}return!0}function ao(e,t,n){zr(e)&&n.delete(t)}function Sd(){wl=!1,ot!==null&&zr(ot)&&(ot=null),st!==null&&zr(st)&&(st=null),ut!==null&&zr(ut)&&(ut=null),Un.forEach(ao),Bn.forEach(ao)}function vn(e,t){e.blockedOn===t&&(e.blockedOn=null,wl||(wl=!0,ke.unstable_scheduleCallback(ke.unstable_NormalPriority,Sd)))}function $n(e){function t(i){return vn(i,e)}if(0<pr.length){vn(pr[0],e);for(var n=1;n<pr.length;n++){var r=pr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(ot!==null&&vn(ot,e),st!==null&&vn(st,e),ut!==null&&vn(ut,e),Un.forEach(t),Bn.forEach(t),n=0;n<rt.length;n++)r=rt[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<rt.length&&(n=rt[0],n.blockedOn===null);)Ys(n),n.blockedOn===null&&rt.shift()}var Zt=Je.ReactCurrentBatchConfig,Vr=!0;function jd(e,t,n,r){var i=T,l=Zt.transition;Zt.transition=null;try{T=1,ua(e,t,n,r)}finally{T=i,Zt.transition=l}}function Nd(e,t,n,r){var i=T,l=Zt.transition;Zt.transition=null;try{T=4,ua(e,t,n,r)}finally{T=i,Zt.transition=l}}function ua(e,t,n,r){if(Vr){var i=kl(e,t,n,r);if(i===null)$i(e,t,r,Hr,n),lo(e,r);else if(kd(i,e,t,n,r))r.stopPropagation();else if(lo(e,r),t&4&&-1<wd.indexOf(e)){for(;i!==null;){var l=rr(i);if(l!==null&&Ws(l),l=kl(e,t,n,r),l===null&&$i(e,t,r,Hr,n),l===i)break;i=l}i!==null&&r.stopPropagation()}else $i(e,t,r,null,n)}}var Hr=null;function kl(e,t,n,r){if(Hr=null,e=la(r),e=Nt(e),e!==null)if(t=bt(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Ms(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Hr=e,null}function qs(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(dd()){case aa:return 1;case Bs:return 4;case Br:case fd:return 16;case $s:return 536870912;default:return 16}default:return 16}}var lt=null,ca=null,_r=null;function Xs(){if(_r)return _r;var e,t=ca,n=t.length,r,i="value"in lt?lt.value:lt.textContent,l=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[l-r];r++);return _r=i.slice(e,1<r?1-r:void 0)}function Pr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function mr(){return!0}function oo(){return!1}function je(e){function t(n,r,i,l,o){this._reactName=n,this._targetInst=i,this.type=r,this.nativeEvent=l,this.target=o,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(l):l[s]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?mr:oo,this.isPropagationStopped=oo,this}return H(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=mr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=mr)},persist:function(){},isPersistent:mr}),t}var cn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},da=je(cn),nr=H({},cn,{view:0,detail:0}),Ed=je(nr),Li,Oi,yn,ci=H({},nr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:fa,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==yn&&(yn&&e.type==="mousemove"?(Li=e.screenX-yn.screenX,Oi=e.screenY-yn.screenY):Oi=Li=0,yn=e),Li)},movementY:function(e){return"movementY"in e?e.movementY:Oi}}),so=je(ci),Cd=H({},ci,{dataTransfer:0}),zd=je(Cd),_d=H({},nr,{relatedTarget:0}),bi=je(_d),Pd=H({},cn,{animationName:0,elapsedTime:0,pseudoElement:0}),Rd=je(Pd),Ad=H({},cn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Id=je(Ad),Ld=H({},cn,{data:0}),uo=je(Ld),Od={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},bd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Td={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Md(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Td[e])?!!t[e]:!1}function fa(){return Md}var Dd=H({},nr,{key:function(e){if(e.key){var t=Od[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Pr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?bd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:fa,charCode:function(e){return e.type==="keypress"?Pr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Pr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Fd=je(Dd),Ud=H({},ci,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),co=je(Ud),Bd=H({},nr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:fa}),$d=je(Bd),Vd=H({},cn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Hd=je(Vd),Wd=H({},ci,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Qd=je(Wd),Gd=[9,13,27,32],pa=Ye&&"CompositionEvent"in window,Rn=null;Ye&&"documentMode"in document&&(Rn=document.documentMode);var Kd=Ye&&"TextEvent"in window&&!Rn,Zs=Ye&&(!pa||Rn&&8<Rn&&11>=Rn),fo=" ",po=!1;function Js(e,t){switch(e){case"keyup":return Gd.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function eu(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ft=!1;function Yd(e,t){switch(e){case"compositionend":return eu(t);case"keypress":return t.which!==32?null:(po=!0,fo);case"textInput":return e=t.data,e===fo&&po?null:e;default:return null}}function qd(e,t){if(Ft)return e==="compositionend"||!pa&&Js(e,t)?(e=Xs(),_r=ca=lt=null,Ft=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Zs&&t.locale!=="ko"?null:t.data;default:return null}}var Xd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function mo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Xd[e.type]:t==="textarea"}function tu(e,t,n,r){Is(r),t=Wr(t,"onChange"),0<t.length&&(n=new da("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var An=null,Vn=null;function Zd(e){fu(e,0)}function di(e){var t=$t(e);if(Es(t))return e}function Jd(e,t){if(e==="change")return t}var nu=!1;if(Ye){var Ti;if(Ye){var Mi="oninput"in document;if(!Mi){var ho=document.createElement("div");ho.setAttribute("oninput","return;"),Mi=typeof ho.oninput=="function"}Ti=Mi}else Ti=!1;nu=Ti&&(!document.documentMode||9<document.documentMode)}function go(){An&&(An.detachEvent("onpropertychange",ru),Vn=An=null)}function ru(e){if(e.propertyName==="value"&&di(Vn)){var t=[];tu(t,Vn,e,la(e)),Ts(Zd,t)}}function ef(e,t,n){e==="focusin"?(go(),An=t,Vn=n,An.attachEvent("onpropertychange",ru)):e==="focusout"&&go()}function tf(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return di(Vn)}function nf(e,t){if(e==="click")return di(t)}function rf(e,t){if(e==="input"||e==="change")return di(t)}function lf(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var De=typeof Object.is=="function"?Object.is:lf;function Hn(e,t){if(De(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!rl.call(t,i)||!De(e[i],t[i]))return!1}return!0}function vo(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function yo(e,t){var n=vo(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=vo(n)}}function iu(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?iu(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function lu(){for(var e=window,t=Dr();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Dr(e.document)}return t}function ma(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function af(e){var t=lu(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&iu(n.ownerDocument.documentElement,n)){if(r!==null&&ma(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var i=n.textContent.length,l=Math.min(r.start,i);r=r.end===void 0?l:Math.min(r.end,i),!e.extend&&l>r&&(i=r,r=l,l=i),i=yo(n,l);var o=yo(n,r);i&&o&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),l>r?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var of=Ye&&"documentMode"in document&&11>=document.documentMode,Ut=null,Sl=null,In=null,jl=!1;function xo(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;jl||Ut==null||Ut!==Dr(r)||(r=Ut,"selectionStart"in r&&ma(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),In&&Hn(In,r)||(In=r,r=Wr(Sl,"onSelect"),0<r.length&&(t=new da("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Ut)))}function hr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Bt={animationend:hr("Animation","AnimationEnd"),animationiteration:hr("Animation","AnimationIteration"),animationstart:hr("Animation","AnimationStart"),transitionend:hr("Transition","TransitionEnd")},Di={},au={};Ye&&(au=document.createElement("div").style,"AnimationEvent"in window||(delete Bt.animationend.animation,delete Bt.animationiteration.animation,delete Bt.animationstart.animation),"TransitionEvent"in window||delete Bt.transitionend.transition);function fi(e){if(Di[e])return Di[e];if(!Bt[e])return e;var t=Bt[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in au)return Di[e]=t[n];return e}var ou=fi("animationend"),su=fi("animationiteration"),uu=fi("animationstart"),cu=fi("transitionend"),du=new Map,wo="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function vt(e,t){du.set(e,t),Ot(t,[e])}for(var Fi=0;Fi<wo.length;Fi++){var Ui=wo[Fi],sf=Ui.toLowerCase(),uf=Ui[0].toUpperCase()+Ui.slice(1);vt(sf,"on"+uf)}vt(ou,"onAnimationEnd");vt(su,"onAnimationIteration");vt(uu,"onAnimationStart");vt("dblclick","onDoubleClick");vt("focusin","onFocus");vt("focusout","onBlur");vt(cu,"onTransitionEnd");tn("onMouseEnter",["mouseout","mouseover"]);tn("onMouseLeave",["mouseout","mouseover"]);tn("onPointerEnter",["pointerout","pointerover"]);tn("onPointerLeave",["pointerout","pointerover"]);Ot("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ot("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ot("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ot("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ot("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ot("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var zn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),cf=new Set("cancel close invalid load scroll toggle".split(" ").concat(zn));function ko(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,od(r,t,void 0,e),e.currentTarget=null}function fu(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var l=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],u=s.instance,p=s.currentTarget;if(s=s.listener,u!==l&&i.isPropagationStopped())break e;ko(i,s,p),l=u}else for(o=0;o<r.length;o++){if(s=r[o],u=s.instance,p=s.currentTarget,s=s.listener,u!==l&&i.isPropagationStopped())break e;ko(i,s,p),l=u}}}if(Ur)throw e=yl,Ur=!1,yl=null,e}function F(e,t){var n=t[_l];n===void 0&&(n=t[_l]=new Set);var r=e+"__bubble";n.has(r)||(pu(t,e,2,!1),n.add(r))}function Bi(e,t,n){var r=0;t&&(r|=4),pu(n,e,r,t)}var gr="_reactListening"+Math.random().toString(36).slice(2);function Wn(e){if(!e[gr]){e[gr]=!0,ws.forEach(function(n){n!=="selectionchange"&&(cf.has(n)||Bi(n,!1,e),Bi(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[gr]||(t[gr]=!0,Bi("selectionchange",!1,t))}}function pu(e,t,n,r){switch(qs(t)){case 1:var i=jd;break;case 4:i=Nd;break;default:i=ua}n=i.bind(null,t,n,e),i=void 0,!vl||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),r?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function $i(e,t,n,r,i){var l=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i||s.nodeType===8&&s.parentNode===i)break;if(o===4)for(o=r.return;o!==null;){var u=o.tag;if((u===3||u===4)&&(u=o.stateNode.containerInfo,u===i||u.nodeType===8&&u.parentNode===i))return;o=o.return}for(;s!==null;){if(o=Nt(s),o===null)return;if(u=o.tag,u===5||u===6){r=l=o;continue e}s=s.parentNode}}r=r.return}Ts(function(){var p=l,g=la(n),y=[];e:{var v=du.get(e);if(v!==void 0){var S=da,N=e;switch(e){case"keypress":if(Pr(n)===0)break e;case"keydown":case"keyup":S=Fd;break;case"focusin":N="focus",S=bi;break;case"focusout":N="blur",S=bi;break;case"beforeblur":case"afterblur":S=bi;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":S=so;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":S=zd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":S=$d;break;case ou:case su:case uu:S=Rd;break;case cu:S=Hd;break;case"scroll":S=Ed;break;case"wheel":S=Qd;break;case"copy":case"cut":case"paste":S=Id;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":S=co}var j=(t&4)!==0,P=!j&&e==="scroll",f=j?v!==null?v+"Capture":null:v;j=[];for(var d=p,c;d!==null;){c=d;var m=c.stateNode;if(c.tag===5&&m!==null&&(c=m,f!==null&&(m=Fn(d,f),m!=null&&j.push(Qn(d,m,c)))),P)break;d=d.return}0<j.length&&(v=new S(v,N,null,n,g),y.push({event:v,listeners:j}))}}if(!(t&7)){e:{if(v=e==="mouseover"||e==="pointerover",S=e==="mouseout"||e==="pointerout",v&&n!==hl&&(N=n.relatedTarget||n.fromElement)&&(Nt(N)||N[qe]))break e;if((S||v)&&(v=g.window===g?g:(v=g.ownerDocument)?v.defaultView||v.parentWindow:window,S?(N=n.relatedTarget||n.toElement,S=p,N=N?Nt(N):null,N!==null&&(P=bt(N),N!==P||N.tag!==5&&N.tag!==6)&&(N=null)):(S=null,N=p),S!==N)){if(j=so,m="onMouseLeave",f="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(j=co,m="onPointerLeave",f="onPointerEnter",d="pointer"),P=S==null?v:$t(S),c=N==null?v:$t(N),v=new j(m,d+"leave",S,n,g),v.target=P,v.relatedTarget=c,m=null,Nt(g)===p&&(j=new j(f,d+"enter",N,n,g),j.target=c,j.relatedTarget=P,m=j),P=m,S&&N)t:{for(j=S,f=N,d=0,c=j;c;c=Tt(c))d++;for(c=0,m=f;m;m=Tt(m))c++;for(;0<d-c;)j=Tt(j),d--;for(;0<c-d;)f=Tt(f),c--;for(;d--;){if(j===f||f!==null&&j===f.alternate)break t;j=Tt(j),f=Tt(f)}j=null}else j=null;S!==null&&So(y,v,S,j,!1),N!==null&&P!==null&&So(y,P,N,j,!0)}}e:{if(v=p?$t(p):window,S=v.nodeName&&v.nodeName.toLowerCase(),S==="select"||S==="input"&&v.type==="file")var w=Jd;else if(mo(v))if(nu)w=rf;else{w=tf;var h=ef}else(S=v.nodeName)&&S.toLowerCase()==="input"&&(v.type==="checkbox"||v.type==="radio")&&(w=nf);if(w&&(w=w(e,p))){tu(y,w,n,g);break e}h&&h(e,v,p),e==="focusout"&&(h=v._wrapperState)&&h.controlled&&v.type==="number"&&cl(v,"number",v.value)}switch(h=p?$t(p):window,e){case"focusin":(mo(h)||h.contentEditable==="true")&&(Ut=h,Sl=p,In=null);break;case"focusout":In=Sl=Ut=null;break;case"mousedown":jl=!0;break;case"contextmenu":case"mouseup":case"dragend":jl=!1,xo(y,n,g);break;case"selectionchange":if(of)break;case"keydown":case"keyup":xo(y,n,g)}var x;if(pa)e:{switch(e){case"compositionstart":var C="onCompositionStart";break e;case"compositionend":C="onCompositionEnd";break e;case"compositionupdate":C="onCompositionUpdate";break e}C=void 0}else Ft?Js(e,n)&&(C="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(C="onCompositionStart");C&&(Zs&&n.locale!=="ko"&&(Ft||C!=="onCompositionStart"?C==="onCompositionEnd"&&Ft&&(x=Xs()):(lt=g,ca="value"in lt?lt.value:lt.textContent,Ft=!0)),h=Wr(p,C),0<h.length&&(C=new uo(C,e,null,n,g),y.push({event:C,listeners:h}),x?C.data=x:(x=eu(n),x!==null&&(C.data=x)))),(x=Kd?Yd(e,n):qd(e,n))&&(p=Wr(p,"onBeforeInput"),0<p.length&&(g=new uo("onBeforeInput","beforeinput",null,n,g),y.push({event:g,listeners:p}),g.data=x))}fu(y,t)})}function Qn(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Wr(e,t){for(var n=t+"Capture",r=[];e!==null;){var i=e,l=i.stateNode;i.tag===5&&l!==null&&(i=l,l=Fn(e,n),l!=null&&r.unshift(Qn(e,l,i)),l=Fn(e,t),l!=null&&r.push(Qn(e,l,i))),e=e.return}return r}function Tt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function So(e,t,n,r,i){for(var l=t._reactName,o=[];n!==null&&n!==r;){var s=n,u=s.alternate,p=s.stateNode;if(u!==null&&u===r)break;s.tag===5&&p!==null&&(s=p,i?(u=Fn(n,l),u!=null&&o.unshift(Qn(n,u,s))):i||(u=Fn(n,l),u!=null&&o.push(Qn(n,u,s)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var df=/\r\n?/g,ff=/\u0000|\uFFFD/g;function jo(e){return(typeof e=="string"?e:""+e).replace(df,`
`).replace(ff,"")}function vr(e,t,n){if(t=jo(t),jo(e)!==t&&n)throw Error(k(425))}function Qr(){}var Nl=null,El=null;function Cl(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var zl=typeof setTimeout=="function"?setTimeout:void 0,pf=typeof clearTimeout=="function"?clearTimeout:void 0,No=typeof Promise=="function"?Promise:void 0,mf=typeof queueMicrotask=="function"?queueMicrotask:typeof No<"u"?function(e){return No.resolve(null).then(e).catch(hf)}:zl;function hf(e){setTimeout(function(){throw e})}function Vi(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(r===0){e.removeChild(i),$n(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=i}while(n);$n(t)}function ct(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Eo(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var dn=Math.random().toString(36).slice(2),Be="__reactFiber$"+dn,Gn="__reactProps$"+dn,qe="__reactContainer$"+dn,_l="__reactEvents$"+dn,gf="__reactListeners$"+dn,vf="__reactHandles$"+dn;function Nt(e){var t=e[Be];if(t)return t;for(var n=e.parentNode;n;){if(t=n[qe]||n[Be]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Eo(e);e!==null;){if(n=e[Be])return n;e=Eo(e)}return t}e=n,n=e.parentNode}return null}function rr(e){return e=e[Be]||e[qe],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function $t(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(k(33))}function pi(e){return e[Gn]||null}var Pl=[],Vt=-1;function yt(e){return{current:e}}function U(e){0>Vt||(e.current=Pl[Vt],Pl[Vt]=null,Vt--)}function D(e,t){Vt++,Pl[Vt]=e.current,e.current=t}var gt={},oe=yt(gt),me=yt(!1),Pt=gt;function nn(e,t){var n=e.type.contextTypes;if(!n)return gt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var i={},l;for(l in n)i[l]=t[l];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function he(e){return e=e.childContextTypes,e!=null}function Gr(){U(me),U(oe)}function Co(e,t,n){if(oe.current!==gt)throw Error(k(168));D(oe,t),D(me,n)}function mu(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var i in r)if(!(i in t))throw Error(k(108,ed(e)||"Unknown",i));return H({},n,r)}function Kr(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||gt,Pt=oe.current,D(oe,e),D(me,me.current),!0}function zo(e,t,n){var r=e.stateNode;if(!r)throw Error(k(169));n?(e=mu(e,t,Pt),r.__reactInternalMemoizedMergedChildContext=e,U(me),U(oe),D(oe,e)):U(me),D(me,n)}var We=null,mi=!1,Hi=!1;function hu(e){We===null?We=[e]:We.push(e)}function yf(e){mi=!0,hu(e)}function xt(){if(!Hi&&We!==null){Hi=!0;var e=0,t=T;try{var n=We;for(T=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}We=null,mi=!1}catch(i){throw We!==null&&(We=We.slice(e+1)),Us(aa,xt),i}finally{T=t,Hi=!1}}return null}var Ht=[],Wt=0,Yr=null,qr=0,Ne=[],Ee=0,Rt=null,Qe=1,Ge="";function St(e,t){Ht[Wt++]=qr,Ht[Wt++]=Yr,Yr=e,qr=t}function gu(e,t,n){Ne[Ee++]=Qe,Ne[Ee++]=Ge,Ne[Ee++]=Rt,Rt=e;var r=Qe;e=Ge;var i=32-Te(r)-1;r&=~(1<<i),n+=1;var l=32-Te(t)+i;if(30<l){var o=i-i%5;l=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Qe=1<<32-Te(t)+i|n<<i|r,Ge=l+e}else Qe=1<<l|n<<i|r,Ge=e}function ha(e){e.return!==null&&(St(e,1),gu(e,1,0))}function ga(e){for(;e===Yr;)Yr=Ht[--Wt],Ht[Wt]=null,qr=Ht[--Wt],Ht[Wt]=null;for(;e===Rt;)Rt=Ne[--Ee],Ne[Ee]=null,Ge=Ne[--Ee],Ne[Ee]=null,Qe=Ne[--Ee],Ne[Ee]=null}var we=null,xe=null,B=!1,Oe=null;function vu(e,t){var n=Ce(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function _o(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,we=e,xe=ct(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,we=e,xe=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Rt!==null?{id:Qe,overflow:Ge}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Ce(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,we=e,xe=null,!0):!1;default:return!1}}function Rl(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Al(e){if(B){var t=xe;if(t){var n=t;if(!_o(e,t)){if(Rl(e))throw Error(k(418));t=ct(n.nextSibling);var r=we;t&&_o(e,t)?vu(r,n):(e.flags=e.flags&-4097|2,B=!1,we=e)}}else{if(Rl(e))throw Error(k(418));e.flags=e.flags&-4097|2,B=!1,we=e}}}function Po(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;we=e}function yr(e){if(e!==we)return!1;if(!B)return Po(e),B=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Cl(e.type,e.memoizedProps)),t&&(t=xe)){if(Rl(e))throw yu(),Error(k(418));for(;t;)vu(e,t),t=ct(t.nextSibling)}if(Po(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(k(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){xe=ct(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}xe=null}}else xe=we?ct(e.stateNode.nextSibling):null;return!0}function yu(){for(var e=xe;e;)e=ct(e.nextSibling)}function rn(){xe=we=null,B=!1}function va(e){Oe===null?Oe=[e]:Oe.push(e)}var xf=Je.ReactCurrentBatchConfig;function xn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(k(309));var r=n.stateNode}if(!r)throw Error(k(147,e));var i=r,l=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===l?t.ref:(t=function(o){var s=i.refs;o===null?delete s[l]:s[l]=o},t._stringRef=l,t)}if(typeof e!="string")throw Error(k(284));if(!n._owner)throw Error(k(290,e))}return e}function xr(e,t){throw e=Object.prototype.toString.call(t),Error(k(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Ro(e){var t=e._init;return t(e._payload)}function xu(e){function t(f,d){if(e){var c=f.deletions;c===null?(f.deletions=[d],f.flags|=16):c.push(d)}}function n(f,d){if(!e)return null;for(;d!==null;)t(f,d),d=d.sibling;return null}function r(f,d){for(f=new Map;d!==null;)d.key!==null?f.set(d.key,d):f.set(d.index,d),d=d.sibling;return f}function i(f,d){return f=mt(f,d),f.index=0,f.sibling=null,f}function l(f,d,c){return f.index=c,e?(c=f.alternate,c!==null?(c=c.index,c<d?(f.flags|=2,d):c):(f.flags|=2,d)):(f.flags|=1048576,d)}function o(f){return e&&f.alternate===null&&(f.flags|=2),f}function s(f,d,c,m){return d===null||d.tag!==6?(d=Xi(c,f.mode,m),d.return=f,d):(d=i(d,c),d.return=f,d)}function u(f,d,c,m){var w=c.type;return w===Dt?g(f,d,c.props.children,m,c.key):d!==null&&(d.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===tt&&Ro(w)===d.type)?(m=i(d,c.props),m.ref=xn(f,d,c),m.return=f,m):(m=Tr(c.type,c.key,c.props,null,f.mode,m),m.ref=xn(f,d,c),m.return=f,m)}function p(f,d,c,m){return d===null||d.tag!==4||d.stateNode.containerInfo!==c.containerInfo||d.stateNode.implementation!==c.implementation?(d=Zi(c,f.mode,m),d.return=f,d):(d=i(d,c.children||[]),d.return=f,d)}function g(f,d,c,m,w){return d===null||d.tag!==7?(d=_t(c,f.mode,m,w),d.return=f,d):(d=i(d,c),d.return=f,d)}function y(f,d,c){if(typeof d=="string"&&d!==""||typeof d=="number")return d=Xi(""+d,f.mode,c),d.return=f,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case sr:return c=Tr(d.type,d.key,d.props,null,f.mode,c),c.ref=xn(f,null,d),c.return=f,c;case Mt:return d=Zi(d,f.mode,c),d.return=f,d;case tt:var m=d._init;return y(f,m(d._payload),c)}if(En(d)||mn(d))return d=_t(d,f.mode,c,null),d.return=f,d;xr(f,d)}return null}function v(f,d,c,m){var w=d!==null?d.key:null;if(typeof c=="string"&&c!==""||typeof c=="number")return w!==null?null:s(f,d,""+c,m);if(typeof c=="object"&&c!==null){switch(c.$$typeof){case sr:return c.key===w?u(f,d,c,m):null;case Mt:return c.key===w?p(f,d,c,m):null;case tt:return w=c._init,v(f,d,w(c._payload),m)}if(En(c)||mn(c))return w!==null?null:g(f,d,c,m,null);xr(f,c)}return null}function S(f,d,c,m,w){if(typeof m=="string"&&m!==""||typeof m=="number")return f=f.get(c)||null,s(d,f,""+m,w);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case sr:return f=f.get(m.key===null?c:m.key)||null,u(d,f,m,w);case Mt:return f=f.get(m.key===null?c:m.key)||null,p(d,f,m,w);case tt:var h=m._init;return S(f,d,c,h(m._payload),w)}if(En(m)||mn(m))return f=f.get(c)||null,g(d,f,m,w,null);xr(d,m)}return null}function N(f,d,c,m){for(var w=null,h=null,x=d,C=d=0,b=null;x!==null&&C<c.length;C++){x.index>C?(b=x,x=null):b=x.sibling;var R=v(f,x,c[C],m);if(R===null){x===null&&(x=b);break}e&&x&&R.alternate===null&&t(f,x),d=l(R,d,C),h===null?w=R:h.sibling=R,h=R,x=b}if(C===c.length)return n(f,x),B&&St(f,C),w;if(x===null){for(;C<c.length;C++)x=y(f,c[C],m),x!==null&&(d=l(x,d,C),h===null?w=x:h.sibling=x,h=x);return B&&St(f,C),w}for(x=r(f,x);C<c.length;C++)b=S(x,f,C,c[C],m),b!==null&&(e&&b.alternate!==null&&x.delete(b.key===null?C:b.key),d=l(b,d,C),h===null?w=b:h.sibling=b,h=b);return e&&x.forEach(function(ve){return t(f,ve)}),B&&St(f,C),w}function j(f,d,c,m){var w=mn(c);if(typeof w!="function")throw Error(k(150));if(c=w.call(c),c==null)throw Error(k(151));for(var h=w=null,x=d,C=d=0,b=null,R=c.next();x!==null&&!R.done;C++,R=c.next()){x.index>C?(b=x,x=null):b=x.sibling;var ve=v(f,x,R.value,m);if(ve===null){x===null&&(x=b);break}e&&x&&ve.alternate===null&&t(f,x),d=l(ve,d,C),h===null?w=ve:h.sibling=ve,h=ve,x=b}if(R.done)return n(f,x),B&&St(f,C),w;if(x===null){for(;!R.done;C++,R=c.next())R=y(f,R.value,m),R!==null&&(d=l(R,d,C),h===null?w=R:h.sibling=R,h=R);return B&&St(f,C),w}for(x=r(f,x);!R.done;C++,R=c.next())R=S(x,f,C,R.value,m),R!==null&&(e&&R.alternate!==null&&x.delete(R.key===null?C:R.key),d=l(R,d,C),h===null?w=R:h.sibling=R,h=R);return e&&x.forEach(function(fn){return t(f,fn)}),B&&St(f,C),w}function P(f,d,c,m){if(typeof c=="object"&&c!==null&&c.type===Dt&&c.key===null&&(c=c.props.children),typeof c=="object"&&c!==null){switch(c.$$typeof){case sr:e:{for(var w=c.key,h=d;h!==null;){if(h.key===w){if(w=c.type,w===Dt){if(h.tag===7){n(f,h.sibling),d=i(h,c.props.children),d.return=f,f=d;break e}}else if(h.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===tt&&Ro(w)===h.type){n(f,h.sibling),d=i(h,c.props),d.ref=xn(f,h,c),d.return=f,f=d;break e}n(f,h);break}else t(f,h);h=h.sibling}c.type===Dt?(d=_t(c.props.children,f.mode,m,c.key),d.return=f,f=d):(m=Tr(c.type,c.key,c.props,null,f.mode,m),m.ref=xn(f,d,c),m.return=f,f=m)}return o(f);case Mt:e:{for(h=c.key;d!==null;){if(d.key===h)if(d.tag===4&&d.stateNode.containerInfo===c.containerInfo&&d.stateNode.implementation===c.implementation){n(f,d.sibling),d=i(d,c.children||[]),d.return=f,f=d;break e}else{n(f,d);break}else t(f,d);d=d.sibling}d=Zi(c,f.mode,m),d.return=f,f=d}return o(f);case tt:return h=c._init,P(f,d,h(c._payload),m)}if(En(c))return N(f,d,c,m);if(mn(c))return j(f,d,c,m);xr(f,c)}return typeof c=="string"&&c!==""||typeof c=="number"?(c=""+c,d!==null&&d.tag===6?(n(f,d.sibling),d=i(d,c),d.return=f,f=d):(n(f,d),d=Xi(c,f.mode,m),d.return=f,f=d),o(f)):n(f,d)}return P}var ln=xu(!0),wu=xu(!1),Xr=yt(null),Zr=null,Qt=null,ya=null;function xa(){ya=Qt=Zr=null}function wa(e){var t=Xr.current;U(Xr),e._currentValue=t}function Il(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Jt(e,t){Zr=e,ya=Qt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(pe=!0),e.firstContext=null)}function _e(e){var t=e._currentValue;if(ya!==e)if(e={context:e,memoizedValue:t,next:null},Qt===null){if(Zr===null)throw Error(k(308));Qt=e,Zr.dependencies={lanes:0,firstContext:e}}else Qt=Qt.next=e;return t}var Et=null;function ka(e){Et===null?Et=[e]:Et.push(e)}function ku(e,t,n,r){var i=t.interleaved;return i===null?(n.next=n,ka(t)):(n.next=i.next,i.next=n),t.interleaved=n,Xe(e,r)}function Xe(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var nt=!1;function Sa(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Su(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ke(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function dt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,L&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,Xe(e,n)}return i=r.interleaved,i===null?(t.next=t,ka(r)):(t.next=i.next,i.next=t),r.interleaved=t,Xe(e,n)}function Rr(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,oa(e,n)}}function Ao(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,l=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};l===null?i=l=o:l=l.next=o,n=n.next}while(n!==null);l===null?i=l=t:l=l.next=t}else i=l=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:l,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Jr(e,t,n,r){var i=e.updateQueue;nt=!1;var l=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var u=s,p=u.next;u.next=null,o===null?l=p:o.next=p,o=u;var g=e.alternate;g!==null&&(g=g.updateQueue,s=g.lastBaseUpdate,s!==o&&(s===null?g.firstBaseUpdate=p:s.next=p,g.lastBaseUpdate=u))}if(l!==null){var y=i.baseState;o=0,g=p=u=null,s=l;do{var v=s.lane,S=s.eventTime;if((r&v)===v){g!==null&&(g=g.next={eventTime:S,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var N=e,j=s;switch(v=t,S=n,j.tag){case 1:if(N=j.payload,typeof N=="function"){y=N.call(S,y,v);break e}y=N;break e;case 3:N.flags=N.flags&-65537|128;case 0:if(N=j.payload,v=typeof N=="function"?N.call(S,y,v):N,v==null)break e;y=H({},y,v);break e;case 2:nt=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,v=i.effects,v===null?i.effects=[s]:v.push(s))}else S={eventTime:S,lane:v,tag:s.tag,payload:s.payload,callback:s.callback,next:null},g===null?(p=g=S,u=y):g=g.next=S,o|=v;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;v=s,s=v.next,v.next=null,i.lastBaseUpdate=v,i.shared.pending=null}}while(!0);if(g===null&&(u=y),i.baseState=u,i.firstBaseUpdate=p,i.lastBaseUpdate=g,t=i.shared.interleaved,t!==null){i=t;do o|=i.lane,i=i.next;while(i!==t)}else l===null&&(i.shared.lanes=0);It|=o,e.lanes=o,e.memoizedState=y}}function Io(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],i=r.callback;if(i!==null){if(r.callback=null,r=n,typeof i!="function")throw Error(k(191,i));i.call(r)}}}var ir={},Ve=yt(ir),Kn=yt(ir),Yn=yt(ir);function Ct(e){if(e===ir)throw Error(k(174));return e}function ja(e,t){switch(D(Yn,t),D(Kn,e),D(Ve,ir),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:fl(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=fl(t,e)}U(Ve),D(Ve,t)}function an(){U(Ve),U(Kn),U(Yn)}function ju(e){Ct(Yn.current);var t=Ct(Ve.current),n=fl(t,e.type);t!==n&&(D(Kn,e),D(Ve,n))}function Na(e){Kn.current===e&&(U(Ve),U(Kn))}var $=yt(0);function ei(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Wi=[];function Ea(){for(var e=0;e<Wi.length;e++)Wi[e]._workInProgressVersionPrimary=null;Wi.length=0}var Ar=Je.ReactCurrentDispatcher,Qi=Je.ReactCurrentBatchConfig,At=0,V=null,q=null,J=null,ti=!1,Ln=!1,qn=0,wf=0;function ie(){throw Error(k(321))}function Ca(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!De(e[n],t[n]))return!1;return!0}function za(e,t,n,r,i,l){if(At=l,V=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ar.current=e===null||e.memoizedState===null?Nf:Ef,e=n(r,i),Ln){l=0;do{if(Ln=!1,qn=0,25<=l)throw Error(k(301));l+=1,J=q=null,t.updateQueue=null,Ar.current=Cf,e=n(r,i)}while(Ln)}if(Ar.current=ni,t=q!==null&&q.next!==null,At=0,J=q=V=null,ti=!1,t)throw Error(k(300));return e}function _a(){var e=qn!==0;return qn=0,e}function Ue(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return J===null?V.memoizedState=J=e:J=J.next=e,J}function Pe(){if(q===null){var e=V.alternate;e=e!==null?e.memoizedState:null}else e=q.next;var t=J===null?V.memoizedState:J.next;if(t!==null)J=t,q=e;else{if(e===null)throw Error(k(310));q=e,e={memoizedState:q.memoizedState,baseState:q.baseState,baseQueue:q.baseQueue,queue:q.queue,next:null},J===null?V.memoizedState=J=e:J=J.next=e}return J}function Xn(e,t){return typeof t=="function"?t(e):t}function Gi(e){var t=Pe(),n=t.queue;if(n===null)throw Error(k(311));n.lastRenderedReducer=e;var r=q,i=r.baseQueue,l=n.pending;if(l!==null){if(i!==null){var o=i.next;i.next=l.next,l.next=o}r.baseQueue=i=l,n.pending=null}if(i!==null){l=i.next,r=r.baseState;var s=o=null,u=null,p=l;do{var g=p.lane;if((At&g)===g)u!==null&&(u=u.next={lane:0,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null}),r=p.hasEagerState?p.eagerState:e(r,p.action);else{var y={lane:g,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null};u===null?(s=u=y,o=r):u=u.next=y,V.lanes|=g,It|=g}p=p.next}while(p!==null&&p!==l);u===null?o=r:u.next=s,De(r,t.memoizedState)||(pe=!0),t.memoizedState=r,t.baseState=o,t.baseQueue=u,n.lastRenderedState=r}if(e=n.interleaved,e!==null){i=e;do l=i.lane,V.lanes|=l,It|=l,i=i.next;while(i!==e)}else i===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Ki(e){var t=Pe(),n=t.queue;if(n===null)throw Error(k(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,l=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do l=e(l,o.action),o=o.next;while(o!==i);De(l,t.memoizedState)||(pe=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),n.lastRenderedState=l}return[l,r]}function Nu(){}function Eu(e,t){var n=V,r=Pe(),i=t(),l=!De(r.memoizedState,i);if(l&&(r.memoizedState=i,pe=!0),r=r.queue,Pa(_u.bind(null,n,r,e),[e]),r.getSnapshot!==t||l||J!==null&&J.memoizedState.tag&1){if(n.flags|=2048,Zn(9,zu.bind(null,n,r,i,t),void 0,null),ee===null)throw Error(k(349));At&30||Cu(n,t,i)}return i}function Cu(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=V.updateQueue,t===null?(t={lastEffect:null,stores:null},V.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function zu(e,t,n,r){t.value=n,t.getSnapshot=r,Pu(t)&&Ru(e)}function _u(e,t,n){return n(function(){Pu(t)&&Ru(e)})}function Pu(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!De(e,n)}catch{return!0}}function Ru(e){var t=Xe(e,1);t!==null&&Me(t,e,1,-1)}function Lo(e){var t=Ue();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Xn,lastRenderedState:e},t.queue=e,e=e.dispatch=jf.bind(null,V,e),[t.memoizedState,e]}function Zn(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=V.updateQueue,t===null?(t={lastEffect:null,stores:null},V.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Au(){return Pe().memoizedState}function Ir(e,t,n,r){var i=Ue();V.flags|=e,i.memoizedState=Zn(1|t,n,void 0,r===void 0?null:r)}function hi(e,t,n,r){var i=Pe();r=r===void 0?null:r;var l=void 0;if(q!==null){var o=q.memoizedState;if(l=o.destroy,r!==null&&Ca(r,o.deps)){i.memoizedState=Zn(t,n,l,r);return}}V.flags|=e,i.memoizedState=Zn(1|t,n,l,r)}function Oo(e,t){return Ir(8390656,8,e,t)}function Pa(e,t){return hi(2048,8,e,t)}function Iu(e,t){return hi(4,2,e,t)}function Lu(e,t){return hi(4,4,e,t)}function Ou(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function bu(e,t,n){return n=n!=null?n.concat([e]):null,hi(4,4,Ou.bind(null,t,e),n)}function Ra(){}function Tu(e,t){var n=Pe();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ca(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Mu(e,t){var n=Pe();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ca(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Du(e,t,n){return At&21?(De(n,t)||(n=Vs(),V.lanes|=n,It|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,pe=!0),e.memoizedState=n)}function kf(e,t){var n=T;T=n!==0&&4>n?n:4,e(!0);var r=Qi.transition;Qi.transition={};try{e(!1),t()}finally{T=n,Qi.transition=r}}function Fu(){return Pe().memoizedState}function Sf(e,t,n){var r=pt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Uu(e))Bu(t,n);else if(n=ku(e,t,n,r),n!==null){var i=ue();Me(n,e,r,i),$u(n,t,r)}}function jf(e,t,n){var r=pt(e),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Uu(e))Bu(t,i);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var o=t.lastRenderedState,s=l(o,n);if(i.hasEagerState=!0,i.eagerState=s,De(s,o)){var u=t.interleaved;u===null?(i.next=i,ka(t)):(i.next=u.next,u.next=i),t.interleaved=i;return}}catch{}finally{}n=ku(e,t,i,r),n!==null&&(i=ue(),Me(n,e,r,i),$u(n,t,r))}}function Uu(e){var t=e.alternate;return e===V||t!==null&&t===V}function Bu(e,t){Ln=ti=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function $u(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,oa(e,n)}}var ni={readContext:_e,useCallback:ie,useContext:ie,useEffect:ie,useImperativeHandle:ie,useInsertionEffect:ie,useLayoutEffect:ie,useMemo:ie,useReducer:ie,useRef:ie,useState:ie,useDebugValue:ie,useDeferredValue:ie,useTransition:ie,useMutableSource:ie,useSyncExternalStore:ie,useId:ie,unstable_isNewReconciler:!1},Nf={readContext:_e,useCallback:function(e,t){return Ue().memoizedState=[e,t===void 0?null:t],e},useContext:_e,useEffect:Oo,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Ir(4194308,4,Ou.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ir(4194308,4,e,t)},useInsertionEffect:function(e,t){return Ir(4,2,e,t)},useMemo:function(e,t){var n=Ue();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Ue();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Sf.bind(null,V,e),[r.memoizedState,e]},useRef:function(e){var t=Ue();return e={current:e},t.memoizedState=e},useState:Lo,useDebugValue:Ra,useDeferredValue:function(e){return Ue().memoizedState=e},useTransition:function(){var e=Lo(!1),t=e[0];return e=kf.bind(null,e[1]),Ue().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=V,i=Ue();if(B){if(n===void 0)throw Error(k(407));n=n()}else{if(n=t(),ee===null)throw Error(k(349));At&30||Cu(r,t,n)}i.memoizedState=n;var l={value:n,getSnapshot:t};return i.queue=l,Oo(_u.bind(null,r,l,e),[e]),r.flags|=2048,Zn(9,zu.bind(null,r,l,n,t),void 0,null),n},useId:function(){var e=Ue(),t=ee.identifierPrefix;if(B){var n=Ge,r=Qe;n=(r&~(1<<32-Te(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=qn++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=wf++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Ef={readContext:_e,useCallback:Tu,useContext:_e,useEffect:Pa,useImperativeHandle:bu,useInsertionEffect:Iu,useLayoutEffect:Lu,useMemo:Mu,useReducer:Gi,useRef:Au,useState:function(){return Gi(Xn)},useDebugValue:Ra,useDeferredValue:function(e){var t=Pe();return Du(t,q.memoizedState,e)},useTransition:function(){var e=Gi(Xn)[0],t=Pe().memoizedState;return[e,t]},useMutableSource:Nu,useSyncExternalStore:Eu,useId:Fu,unstable_isNewReconciler:!1},Cf={readContext:_e,useCallback:Tu,useContext:_e,useEffect:Pa,useImperativeHandle:bu,useInsertionEffect:Iu,useLayoutEffect:Lu,useMemo:Mu,useReducer:Ki,useRef:Au,useState:function(){return Ki(Xn)},useDebugValue:Ra,useDeferredValue:function(e){var t=Pe();return q===null?t.memoizedState=e:Du(t,q.memoizedState,e)},useTransition:function(){var e=Ki(Xn)[0],t=Pe().memoizedState;return[e,t]},useMutableSource:Nu,useSyncExternalStore:Eu,useId:Fu,unstable_isNewReconciler:!1};function Ae(e,t){if(e&&e.defaultProps){t=H({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Ll(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:H({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var gi={isMounted:function(e){return(e=e._reactInternals)?bt(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=ue(),i=pt(e),l=Ke(r,i);l.payload=t,n!=null&&(l.callback=n),t=dt(e,l,i),t!==null&&(Me(t,e,i,r),Rr(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=ue(),i=pt(e),l=Ke(r,i);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=dt(e,l,i),t!==null&&(Me(t,e,i,r),Rr(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ue(),r=pt(e),i=Ke(n,r);i.tag=2,t!=null&&(i.callback=t),t=dt(e,i,r),t!==null&&(Me(t,e,r,n),Rr(t,e,r))}};function bo(e,t,n,r,i,l,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,l,o):t.prototype&&t.prototype.isPureReactComponent?!Hn(n,r)||!Hn(i,l):!0}function Vu(e,t,n){var r=!1,i=gt,l=t.contextType;return typeof l=="object"&&l!==null?l=_e(l):(i=he(t)?Pt:oe.current,r=t.contextTypes,l=(r=r!=null)?nn(e,i):gt),t=new t(n,l),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=gi,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=l),t}function To(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&gi.enqueueReplaceState(t,t.state,null)}function Ol(e,t,n,r){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs={},Sa(e);var l=t.contextType;typeof l=="object"&&l!==null?i.context=_e(l):(l=he(t)?Pt:oe.current,i.context=nn(e,l)),i.state=e.memoizedState,l=t.getDerivedStateFromProps,typeof l=="function"&&(Ll(e,t,l,n),i.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(t=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),t!==i.state&&gi.enqueueReplaceState(i,i.state,null),Jr(e,n,i,r),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function on(e,t){try{var n="",r=t;do n+=Jc(r),r=r.return;while(r);var i=n}catch(l){i=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:t,stack:i,digest:null}}function Yi(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function bl(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var zf=typeof WeakMap=="function"?WeakMap:Map;function Hu(e,t,n){n=Ke(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){ii||(ii=!0,Wl=r),bl(e,t)},n}function Wu(e,t,n){n=Ke(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var i=t.value;n.payload=function(){return r(i)},n.callback=function(){bl(e,t)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(n.callback=function(){bl(e,t),typeof r!="function"&&(ft===null?ft=new Set([this]):ft.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:""})}),n}function Mo(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new zf;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(i.add(n),e=Bf.bind(null,e,t,n),t.then(e,e))}function Do(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Fo(e,t,n,r,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Ke(-1,1),t.tag=2,dt(n,t,1))),n.lanes|=1),e)}var _f=Je.ReactCurrentOwner,pe=!1;function se(e,t,n,r){t.child=e===null?wu(t,null,n,r):ln(t,e.child,n,r)}function Uo(e,t,n,r,i){n=n.render;var l=t.ref;return Jt(t,i),r=za(e,t,n,r,l,i),n=_a(),e!==null&&!pe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Ze(e,t,i)):(B&&n&&ha(t),t.flags|=1,se(e,t,r,i),t.child)}function Bo(e,t,n,r,i){if(e===null){var l=n.type;return typeof l=="function"&&!Da(l)&&l.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=l,Qu(e,t,l,r,i)):(e=Tr(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!(e.lanes&i)){var o=l.memoizedProps;if(n=n.compare,n=n!==null?n:Hn,n(o,r)&&e.ref===t.ref)return Ze(e,t,i)}return t.flags|=1,e=mt(l,r),e.ref=t.ref,e.return=t,t.child=e}function Qu(e,t,n,r,i){if(e!==null){var l=e.memoizedProps;if(Hn(l,r)&&e.ref===t.ref)if(pe=!1,t.pendingProps=r=l,(e.lanes&i)!==0)e.flags&131072&&(pe=!0);else return t.lanes=e.lanes,Ze(e,t,i)}return Tl(e,t,n,r,i)}function Gu(e,t,n){var r=t.pendingProps,i=r.children,l=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},D(Kt,ye),ye|=n;else{if(!(n&1073741824))return e=l!==null?l.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,D(Kt,ye),ye|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=l!==null?l.baseLanes:n,D(Kt,ye),ye|=r}else l!==null?(r=l.baseLanes|n,t.memoizedState=null):r=n,D(Kt,ye),ye|=r;return se(e,t,i,n),t.child}function Ku(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Tl(e,t,n,r,i){var l=he(n)?Pt:oe.current;return l=nn(t,l),Jt(t,i),n=za(e,t,n,r,l,i),r=_a(),e!==null&&!pe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Ze(e,t,i)):(B&&r&&ha(t),t.flags|=1,se(e,t,n,i),t.child)}function $o(e,t,n,r,i){if(he(n)){var l=!0;Kr(t)}else l=!1;if(Jt(t,i),t.stateNode===null)Lr(e,t),Vu(t,n,r),Ol(t,n,r,i),r=!0;else if(e===null){var o=t.stateNode,s=t.memoizedProps;o.props=s;var u=o.context,p=n.contextType;typeof p=="object"&&p!==null?p=_e(p):(p=he(n)?Pt:oe.current,p=nn(t,p));var g=n.getDerivedStateFromProps,y=typeof g=="function"||typeof o.getSnapshotBeforeUpdate=="function";y||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s!==r||u!==p)&&To(t,o,r,p),nt=!1;var v=t.memoizedState;o.state=v,Jr(t,r,o,i),u=t.memoizedState,s!==r||v!==u||me.current||nt?(typeof g=="function"&&(Ll(t,n,g,r),u=t.memoizedState),(s=nt||bo(t,n,s,r,v,u,p))?(y||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=u),o.props=r,o.state=u,o.context=p,r=s):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,Su(e,t),s=t.memoizedProps,p=t.type===t.elementType?s:Ae(t.type,s),o.props=p,y=t.pendingProps,v=o.context,u=n.contextType,typeof u=="object"&&u!==null?u=_e(u):(u=he(n)?Pt:oe.current,u=nn(t,u));var S=n.getDerivedStateFromProps;(g=typeof S=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s!==y||v!==u)&&To(t,o,r,u),nt=!1,v=t.memoizedState,o.state=v,Jr(t,r,o,i);var N=t.memoizedState;s!==y||v!==N||me.current||nt?(typeof S=="function"&&(Ll(t,n,S,r),N=t.memoizedState),(p=nt||bo(t,n,p,r,v,N,u)||!1)?(g||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,N,u),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,N,u)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||s===e.memoizedProps&&v===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&v===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=N),o.props=r,o.state=N,o.context=u,r=p):(typeof o.componentDidUpdate!="function"||s===e.memoizedProps&&v===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&v===e.memoizedState||(t.flags|=1024),r=!1)}return Ml(e,t,n,r,l,i)}function Ml(e,t,n,r,i,l){Ku(e,t);var o=(t.flags&128)!==0;if(!r&&!o)return i&&zo(t,n,!1),Ze(e,t,l);r=t.stateNode,_f.current=t;var s=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&o?(t.child=ln(t,e.child,null,l),t.child=ln(t,null,s,l)):se(e,t,s,l),t.memoizedState=r.state,i&&zo(t,n,!0),t.child}function Yu(e){var t=e.stateNode;t.pendingContext?Co(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Co(e,t.context,!1),ja(e,t.containerInfo)}function Vo(e,t,n,r,i){return rn(),va(i),t.flags|=256,se(e,t,n,r),t.child}var Dl={dehydrated:null,treeContext:null,retryLane:0};function Fl(e){return{baseLanes:e,cachePool:null,transitions:null}}function qu(e,t,n){var r=t.pendingProps,i=$.current,l=!1,o=(t.flags&128)!==0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(i&2)!==0),s?(l=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),D($,i&1),e===null)return Al(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(o=r.children,e=r.fallback,l?(r=t.mode,l=t.child,o={mode:"hidden",children:o},!(r&1)&&l!==null?(l.childLanes=0,l.pendingProps=o):l=xi(o,r,0,null),e=_t(e,r,n,null),l.return=t,e.return=t,l.sibling=e,t.child=l,t.child.memoizedState=Fl(n),t.memoizedState=Dl,e):Aa(t,o));if(i=e.memoizedState,i!==null&&(s=i.dehydrated,s!==null))return Pf(e,t,o,r,s,i,n);if(l){l=r.fallback,o=t.mode,i=e.child,s=i.sibling;var u={mode:"hidden",children:r.children};return!(o&1)&&t.child!==i?(r=t.child,r.childLanes=0,r.pendingProps=u,t.deletions=null):(r=mt(i,u),r.subtreeFlags=i.subtreeFlags&14680064),s!==null?l=mt(s,l):(l=_t(l,o,n,null),l.flags|=2),l.return=t,r.return=t,r.sibling=l,t.child=r,r=l,l=t.child,o=e.child.memoizedState,o=o===null?Fl(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},l.memoizedState=o,l.childLanes=e.childLanes&~n,t.memoizedState=Dl,r}return l=e.child,e=l.sibling,r=mt(l,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Aa(e,t){return t=xi({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function wr(e,t,n,r){return r!==null&&va(r),ln(t,e.child,null,n),e=Aa(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Pf(e,t,n,r,i,l,o){if(n)return t.flags&256?(t.flags&=-257,r=Yi(Error(k(422))),wr(e,t,o,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(l=r.fallback,i=t.mode,r=xi({mode:"visible",children:r.children},i,0,null),l=_t(l,i,o,null),l.flags|=2,r.return=t,l.return=t,r.sibling=l,t.child=r,t.mode&1&&ln(t,e.child,null,o),t.child.memoizedState=Fl(o),t.memoizedState=Dl,l);if(!(t.mode&1))return wr(e,t,o,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var s=r.dgst;return r=s,l=Error(k(419)),r=Yi(l,r,void 0),wr(e,t,o,r)}if(s=(o&e.childLanes)!==0,pe||s){if(r=ee,r!==null){switch(o&-o){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|o)?0:i,i!==0&&i!==l.retryLane&&(l.retryLane=i,Xe(e,i),Me(r,e,i,-1))}return Ma(),r=Yi(Error(k(421))),wr(e,t,o,r)}return i.data==="$?"?(t.flags|=128,t.child=e.child,t=$f.bind(null,e),i._reactRetry=t,null):(e=l.treeContext,xe=ct(i.nextSibling),we=t,B=!0,Oe=null,e!==null&&(Ne[Ee++]=Qe,Ne[Ee++]=Ge,Ne[Ee++]=Rt,Qe=e.id,Ge=e.overflow,Rt=t),t=Aa(t,r.children),t.flags|=4096,t)}function Ho(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Il(e.return,t,n)}function qi(e,t,n,r,i){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=r,l.tail=n,l.tailMode=i)}function Xu(e,t,n){var r=t.pendingProps,i=r.revealOrder,l=r.tail;if(se(e,t,r.children,n),r=$.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ho(e,n,t);else if(e.tag===19)Ho(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(D($,r),!(t.mode&1))t.memoizedState=null;else switch(i){case"forwards":for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&ei(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),qi(t,!1,i,n,l);break;case"backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&ei(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}qi(t,!0,n,null,l);break;case"together":qi(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Lr(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Ze(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),It|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(k(153));if(t.child!==null){for(e=t.child,n=mt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=mt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Rf(e,t,n){switch(t.tag){case 3:Yu(t),rn();break;case 5:ju(t);break;case 1:he(t.type)&&Kr(t);break;case 4:ja(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,i=t.memoizedProps.value;D(Xr,r._currentValue),r._currentValue=i;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(D($,$.current&1),t.flags|=128,null):n&t.child.childLanes?qu(e,t,n):(D($,$.current&1),e=Ze(e,t,n),e!==null?e.sibling:null);D($,$.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return Xu(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),D($,$.current),r)break;return null;case 22:case 23:return t.lanes=0,Gu(e,t,n)}return Ze(e,t,n)}var Zu,Ul,Ju,ec;Zu=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Ul=function(){};Ju=function(e,t,n,r){var i=e.memoizedProps;if(i!==r){e=t.stateNode,Ct(Ve.current);var l=null;switch(n){case"input":i=sl(e,i),r=sl(e,r),l=[];break;case"select":i=H({},i,{value:void 0}),r=H({},r,{value:void 0}),l=[];break;case"textarea":i=dl(e,i),r=dl(e,r),l=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Qr)}pl(n,r);var o;n=null;for(p in i)if(!r.hasOwnProperty(p)&&i.hasOwnProperty(p)&&i[p]!=null)if(p==="style"){var s=i[p];for(o in s)s.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else p!=="dangerouslySetInnerHTML"&&p!=="children"&&p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(Mn.hasOwnProperty(p)?l||(l=[]):(l=l||[]).push(p,null));for(p in r){var u=r[p];if(s=i!=null?i[p]:void 0,r.hasOwnProperty(p)&&u!==s&&(u!=null||s!=null))if(p==="style")if(s){for(o in s)!s.hasOwnProperty(o)||u&&u.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in u)u.hasOwnProperty(o)&&s[o]!==u[o]&&(n||(n={}),n[o]=u[o])}else n||(l||(l=[]),l.push(p,n)),n=u;else p==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,s=s?s.__html:void 0,u!=null&&s!==u&&(l=l||[]).push(p,u)):p==="children"?typeof u!="string"&&typeof u!="number"||(l=l||[]).push(p,""+u):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&(Mn.hasOwnProperty(p)?(u!=null&&p==="onScroll"&&F("scroll",e),l||s===u||(l=[])):(l=l||[]).push(p,u))}n&&(l=l||[]).push("style",n);var p=l;(t.updateQueue=p)&&(t.flags|=4)}};ec=function(e,t,n,r){n!==r&&(t.flags|=4)};function wn(e,t){if(!B)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function le(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Af(e,t,n){var r=t.pendingProps;switch(ga(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return le(t),null;case 1:return he(t.type)&&Gr(),le(t),null;case 3:return r=t.stateNode,an(),U(me),U(oe),Ea(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(yr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Oe!==null&&(Kl(Oe),Oe=null))),Ul(e,t),le(t),null;case 5:Na(t);var i=Ct(Yn.current);if(n=t.type,e!==null&&t.stateNode!=null)Ju(e,t,n,r,i),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(k(166));return le(t),null}if(e=Ct(Ve.current),yr(t)){r=t.stateNode,n=t.type;var l=t.memoizedProps;switch(r[Be]=t,r[Gn]=l,e=(t.mode&1)!==0,n){case"dialog":F("cancel",r),F("close",r);break;case"iframe":case"object":case"embed":F("load",r);break;case"video":case"audio":for(i=0;i<zn.length;i++)F(zn[i],r);break;case"source":F("error",r);break;case"img":case"image":case"link":F("error",r),F("load",r);break;case"details":F("toggle",r);break;case"input":Za(r,l),F("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!l.multiple},F("invalid",r);break;case"textarea":eo(r,l),F("invalid",r)}pl(n,l),i=null;for(var o in l)if(l.hasOwnProperty(o)){var s=l[o];o==="children"?typeof s=="string"?r.textContent!==s&&(l.suppressHydrationWarning!==!0&&vr(r.textContent,s,e),i=["children",s]):typeof s=="number"&&r.textContent!==""+s&&(l.suppressHydrationWarning!==!0&&vr(r.textContent,s,e),i=["children",""+s]):Mn.hasOwnProperty(o)&&s!=null&&o==="onScroll"&&F("scroll",r)}switch(n){case"input":ur(r),Ja(r,l,!0);break;case"textarea":ur(r),to(r);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(r.onclick=Qr)}r=i,t.updateQueue=r,r!==null&&(t.flags|=4)}else{o=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=_s(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=o.createElement(n,{is:r.is}):(e=o.createElement(n),n==="select"&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,n),e[Be]=t,e[Gn]=r,Zu(e,t,!1,!1),t.stateNode=e;e:{switch(o=ml(n,r),n){case"dialog":F("cancel",e),F("close",e),i=r;break;case"iframe":case"object":case"embed":F("load",e),i=r;break;case"video":case"audio":for(i=0;i<zn.length;i++)F(zn[i],e);i=r;break;case"source":F("error",e),i=r;break;case"img":case"image":case"link":F("error",e),F("load",e),i=r;break;case"details":F("toggle",e),i=r;break;case"input":Za(e,r),i=sl(e,r),F("invalid",e);break;case"option":i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=H({},r,{value:void 0}),F("invalid",e);break;case"textarea":eo(e,r),i=dl(e,r),F("invalid",e);break;default:i=r}pl(n,i),s=i;for(l in s)if(s.hasOwnProperty(l)){var u=s[l];l==="style"?As(e,u):l==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&Ps(e,u)):l==="children"?typeof u=="string"?(n!=="textarea"||u!=="")&&Dn(e,u):typeof u=="number"&&Dn(e,""+u):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(Mn.hasOwnProperty(l)?u!=null&&l==="onScroll"&&F("scroll",e):u!=null&&ta(e,l,u,o))}switch(n){case"input":ur(e),Ja(e,r,!1);break;case"textarea":ur(e),to(e);break;case"option":r.value!=null&&e.setAttribute("value",""+ht(r.value));break;case"select":e.multiple=!!r.multiple,l=r.value,l!=null?Yt(e,!!r.multiple,l,!1):r.defaultValue!=null&&Yt(e,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=Qr)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return le(t),null;case 6:if(e&&t.stateNode!=null)ec(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(k(166));if(n=Ct(Yn.current),Ct(Ve.current),yr(t)){if(r=t.stateNode,n=t.memoizedProps,r[Be]=t,(l=r.nodeValue!==n)&&(e=we,e!==null))switch(e.tag){case 3:vr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&vr(r.nodeValue,n,(e.mode&1)!==0)}l&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Be]=t,t.stateNode=r}return le(t),null;case 13:if(U($),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(B&&xe!==null&&t.mode&1&&!(t.flags&128))yu(),rn(),t.flags|=98560,l=!1;else if(l=yr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!l)throw Error(k(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(k(317));l[Be]=t}else rn(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;le(t),l=!1}else Oe!==null&&(Kl(Oe),Oe=null),l=!0;if(!l)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||$.current&1?X===0&&(X=3):Ma())),t.updateQueue!==null&&(t.flags|=4),le(t),null);case 4:return an(),Ul(e,t),e===null&&Wn(t.stateNode.containerInfo),le(t),null;case 10:return wa(t.type._context),le(t),null;case 17:return he(t.type)&&Gr(),le(t),null;case 19:if(U($),l=t.memoizedState,l===null)return le(t),null;if(r=(t.flags&128)!==0,o=l.rendering,o===null)if(r)wn(l,!1);else{if(X!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=ei(e),o!==null){for(t.flags|=128,wn(l,!1),r=o.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)l=n,e=r,l.flags&=14680066,o=l.alternate,o===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=o.childLanes,l.lanes=o.lanes,l.child=o.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=o.memoizedProps,l.memoizedState=o.memoizedState,l.updateQueue=o.updateQueue,l.type=o.type,e=o.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return D($,$.current&1|2),t.child}e=e.sibling}l.tail!==null&&K()>sn&&(t.flags|=128,r=!0,wn(l,!1),t.lanes=4194304)}else{if(!r)if(e=ei(o),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),wn(l,!0),l.tail===null&&l.tailMode==="hidden"&&!o.alternate&&!B)return le(t),null}else 2*K()-l.renderingStartTime>sn&&n!==1073741824&&(t.flags|=128,r=!0,wn(l,!1),t.lanes=4194304);l.isBackwards?(o.sibling=t.child,t.child=o):(n=l.last,n!==null?n.sibling=o:t.child=o,l.last=o)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=K(),t.sibling=null,n=$.current,D($,r?n&1|2:n&1),t):(le(t),null);case 22:case 23:return Ta(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?ye&1073741824&&(le(t),t.subtreeFlags&6&&(t.flags|=8192)):le(t),null;case 24:return null;case 25:return null}throw Error(k(156,t.tag))}function If(e,t){switch(ga(t),t.tag){case 1:return he(t.type)&&Gr(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return an(),U(me),U(oe),Ea(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Na(t),null;case 13:if(U($),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(k(340));rn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return U($),null;case 4:return an(),null;case 10:return wa(t.type._context),null;case 22:case 23:return Ta(),null;case 24:return null;default:return null}}var kr=!1,ae=!1,Lf=typeof WeakSet=="function"?WeakSet:Set,E=null;function Gt(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){W(e,t,r)}else n.current=null}function Bl(e,t,n){try{n()}catch(r){W(e,t,r)}}var Wo=!1;function Of(e,t){if(Nl=Vr,e=lu(),ma(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,l=r.focusNode;r=r.focusOffset;try{n.nodeType,l.nodeType}catch{n=null;break e}var o=0,s=-1,u=-1,p=0,g=0,y=e,v=null;t:for(;;){for(var S;y!==n||i!==0&&y.nodeType!==3||(s=o+i),y!==l||r!==0&&y.nodeType!==3||(u=o+r),y.nodeType===3&&(o+=y.nodeValue.length),(S=y.firstChild)!==null;)v=y,y=S;for(;;){if(y===e)break t;if(v===n&&++p===i&&(s=o),v===l&&++g===r&&(u=o),(S=y.nextSibling)!==null)break;y=v,v=y.parentNode}y=S}n=s===-1||u===-1?null:{start:s,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(El={focusedElem:e,selectionRange:n},Vr=!1,E=t;E!==null;)if(t=E,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,E=e;else for(;E!==null;){t=E;try{var N=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(N!==null){var j=N.memoizedProps,P=N.memoizedState,f=t.stateNode,d=f.getSnapshotBeforeUpdate(t.elementType===t.type?j:Ae(t.type,j),P);f.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var c=t.stateNode.containerInfo;c.nodeType===1?c.textContent="":c.nodeType===9&&c.documentElement&&c.removeChild(c.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(k(163))}}catch(m){W(t,t.return,m)}if(e=t.sibling,e!==null){e.return=t.return,E=e;break}E=t.return}return N=Wo,Wo=!1,N}function On(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var l=i.destroy;i.destroy=void 0,l!==void 0&&Bl(t,n,l)}i=i.next}while(i!==r)}}function vi(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function $l(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function tc(e){var t=e.alternate;t!==null&&(e.alternate=null,tc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Be],delete t[Gn],delete t[_l],delete t[gf],delete t[vf])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function nc(e){return e.tag===5||e.tag===3||e.tag===4}function Qo(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||nc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Vl(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Qr));else if(r!==4&&(e=e.child,e!==null))for(Vl(e,t,n),e=e.sibling;e!==null;)Vl(e,t,n),e=e.sibling}function Hl(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Hl(e,t,n),e=e.sibling;e!==null;)Hl(e,t,n),e=e.sibling}var te=null,Ie=!1;function et(e,t,n){for(n=n.child;n!==null;)rc(e,t,n),n=n.sibling}function rc(e,t,n){if($e&&typeof $e.onCommitFiberUnmount=="function")try{$e.onCommitFiberUnmount(ui,n)}catch{}switch(n.tag){case 5:ae||Gt(n,t);case 6:var r=te,i=Ie;te=null,et(e,t,n),te=r,Ie=i,te!==null&&(Ie?(e=te,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):te.removeChild(n.stateNode));break;case 18:te!==null&&(Ie?(e=te,n=n.stateNode,e.nodeType===8?Vi(e.parentNode,n):e.nodeType===1&&Vi(e,n),$n(e)):Vi(te,n.stateNode));break;case 4:r=te,i=Ie,te=n.stateNode.containerInfo,Ie=!0,et(e,t,n),te=r,Ie=i;break;case 0:case 11:case 14:case 15:if(!ae&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var l=i,o=l.destroy;l=l.tag,o!==void 0&&(l&2||l&4)&&Bl(n,t,o),i=i.next}while(i!==r)}et(e,t,n);break;case 1:if(!ae&&(Gt(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(s){W(n,t,s)}et(e,t,n);break;case 21:et(e,t,n);break;case 22:n.mode&1?(ae=(r=ae)||n.memoizedState!==null,et(e,t,n),ae=r):et(e,t,n);break;default:et(e,t,n)}}function Go(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Lf),t.forEach(function(r){var i=Vf.bind(null,e,r);n.has(r)||(n.add(r),r.then(i,i))})}}function Re(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];try{var l=e,o=t,s=o;e:for(;s!==null;){switch(s.tag){case 5:te=s.stateNode,Ie=!1;break e;case 3:te=s.stateNode.containerInfo,Ie=!0;break e;case 4:te=s.stateNode.containerInfo,Ie=!0;break e}s=s.return}if(te===null)throw Error(k(160));rc(l,o,i),te=null,Ie=!1;var u=i.alternate;u!==null&&(u.return=null),i.return=null}catch(p){W(i,t,p)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)ic(t,e),t=t.sibling}function ic(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Re(t,e),Fe(e),r&4){try{On(3,e,e.return),vi(3,e)}catch(j){W(e,e.return,j)}try{On(5,e,e.return)}catch(j){W(e,e.return,j)}}break;case 1:Re(t,e),Fe(e),r&512&&n!==null&&Gt(n,n.return);break;case 5:if(Re(t,e),Fe(e),r&512&&n!==null&&Gt(n,n.return),e.flags&32){var i=e.stateNode;try{Dn(i,"")}catch(j){W(e,e.return,j)}}if(r&4&&(i=e.stateNode,i!=null)){var l=e.memoizedProps,o=n!==null?n.memoizedProps:l,s=e.type,u=e.updateQueue;if(e.updateQueue=null,u!==null)try{s==="input"&&l.type==="radio"&&l.name!=null&&Cs(i,l),ml(s,o);var p=ml(s,l);for(o=0;o<u.length;o+=2){var g=u[o],y=u[o+1];g==="style"?As(i,y):g==="dangerouslySetInnerHTML"?Ps(i,y):g==="children"?Dn(i,y):ta(i,g,y,p)}switch(s){case"input":ul(i,l);break;case"textarea":zs(i,l);break;case"select":var v=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!l.multiple;var S=l.value;S!=null?Yt(i,!!l.multiple,S,!1):v!==!!l.multiple&&(l.defaultValue!=null?Yt(i,!!l.multiple,l.defaultValue,!0):Yt(i,!!l.multiple,l.multiple?[]:"",!1))}i[Gn]=l}catch(j){W(e,e.return,j)}}break;case 6:if(Re(t,e),Fe(e),r&4){if(e.stateNode===null)throw Error(k(162));i=e.stateNode,l=e.memoizedProps;try{i.nodeValue=l}catch(j){W(e,e.return,j)}}break;case 3:if(Re(t,e),Fe(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{$n(t.containerInfo)}catch(j){W(e,e.return,j)}break;case 4:Re(t,e),Fe(e);break;case 13:Re(t,e),Fe(e),i=e.child,i.flags&8192&&(l=i.memoizedState!==null,i.stateNode.isHidden=l,!l||i.alternate!==null&&i.alternate.memoizedState!==null||(Oa=K())),r&4&&Go(e);break;case 22:if(g=n!==null&&n.memoizedState!==null,e.mode&1?(ae=(p=ae)||g,Re(t,e),ae=p):Re(t,e),Fe(e),r&8192){if(p=e.memoizedState!==null,(e.stateNode.isHidden=p)&&!g&&e.mode&1)for(E=e,g=e.child;g!==null;){for(y=E=g;E!==null;){switch(v=E,S=v.child,v.tag){case 0:case 11:case 14:case 15:On(4,v,v.return);break;case 1:Gt(v,v.return);var N=v.stateNode;if(typeof N.componentWillUnmount=="function"){r=v,n=v.return;try{t=r,N.props=t.memoizedProps,N.state=t.memoizedState,N.componentWillUnmount()}catch(j){W(r,n,j)}}break;case 5:Gt(v,v.return);break;case 22:if(v.memoizedState!==null){Yo(y);continue}}S!==null?(S.return=v,E=S):Yo(y)}g=g.sibling}e:for(g=null,y=e;;){if(y.tag===5){if(g===null){g=y;try{i=y.stateNode,p?(l=i.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(s=y.stateNode,u=y.memoizedProps.style,o=u!=null&&u.hasOwnProperty("display")?u.display:null,s.style.display=Rs("display",o))}catch(j){W(e,e.return,j)}}}else if(y.tag===6){if(g===null)try{y.stateNode.nodeValue=p?"":y.memoizedProps}catch(j){W(e,e.return,j)}}else if((y.tag!==22&&y.tag!==23||y.memoizedState===null||y===e)&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===e)break e;for(;y.sibling===null;){if(y.return===null||y.return===e)break e;g===y&&(g=null),y=y.return}g===y&&(g=null),y.sibling.return=y.return,y=y.sibling}}break;case 19:Re(t,e),Fe(e),r&4&&Go(e);break;case 21:break;default:Re(t,e),Fe(e)}}function Fe(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(nc(n)){var r=n;break e}n=n.return}throw Error(k(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(Dn(i,""),r.flags&=-33);var l=Qo(e);Hl(e,l,i);break;case 3:case 4:var o=r.stateNode.containerInfo,s=Qo(e);Vl(e,s,o);break;default:throw Error(k(161))}}catch(u){W(e,e.return,u)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function bf(e,t,n){E=e,lc(e)}function lc(e,t,n){for(var r=(e.mode&1)!==0;E!==null;){var i=E,l=i.child;if(i.tag===22&&r){var o=i.memoizedState!==null||kr;if(!o){var s=i.alternate,u=s!==null&&s.memoizedState!==null||ae;s=kr;var p=ae;if(kr=o,(ae=u)&&!p)for(E=i;E!==null;)o=E,u=o.child,o.tag===22&&o.memoizedState!==null?qo(i):u!==null?(u.return=o,E=u):qo(i);for(;l!==null;)E=l,lc(l),l=l.sibling;E=i,kr=s,ae=p}Ko(e)}else i.subtreeFlags&8772&&l!==null?(l.return=i,E=l):Ko(e)}}function Ko(e){for(;E!==null;){var t=E;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:ae||vi(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!ae)if(n===null)r.componentDidMount();else{var i=t.elementType===t.type?n.memoizedProps:Ae(t.type,n.memoizedProps);r.componentDidUpdate(i,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var l=t.updateQueue;l!==null&&Io(t,l,r);break;case 3:var o=t.updateQueue;if(o!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Io(t,o,n)}break;case 5:var s=t.stateNode;if(n===null&&t.flags&4){n=s;var u=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&n.focus();break;case"img":u.src&&(n.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var p=t.alternate;if(p!==null){var g=p.memoizedState;if(g!==null){var y=g.dehydrated;y!==null&&$n(y)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(k(163))}ae||t.flags&512&&$l(t)}catch(v){W(t,t.return,v)}}if(t===e){E=null;break}if(n=t.sibling,n!==null){n.return=t.return,E=n;break}E=t.return}}function Yo(e){for(;E!==null;){var t=E;if(t===e){E=null;break}var n=t.sibling;if(n!==null){n.return=t.return,E=n;break}E=t.return}}function qo(e){for(;E!==null;){var t=E;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{vi(4,t)}catch(u){W(t,n,u)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var i=t.return;try{r.componentDidMount()}catch(u){W(t,i,u)}}var l=t.return;try{$l(t)}catch(u){W(t,l,u)}break;case 5:var o=t.return;try{$l(t)}catch(u){W(t,o,u)}}}catch(u){W(t,t.return,u)}if(t===e){E=null;break}var s=t.sibling;if(s!==null){s.return=t.return,E=s;break}E=t.return}}var Tf=Math.ceil,ri=Je.ReactCurrentDispatcher,Ia=Je.ReactCurrentOwner,ze=Je.ReactCurrentBatchConfig,L=0,ee=null,Y=null,ne=0,ye=0,Kt=yt(0),X=0,Jn=null,It=0,yi=0,La=0,bn=null,fe=null,Oa=0,sn=1/0,He=null,ii=!1,Wl=null,ft=null,Sr=!1,at=null,li=0,Tn=0,Ql=null,Or=-1,br=0;function ue(){return L&6?K():Or!==-1?Or:Or=K()}function pt(e){return e.mode&1?L&2&&ne!==0?ne&-ne:xf.transition!==null?(br===0&&(br=Vs()),br):(e=T,e!==0||(e=window.event,e=e===void 0?16:qs(e.type)),e):1}function Me(e,t,n,r){if(50<Tn)throw Tn=0,Ql=null,Error(k(185));tr(e,n,r),(!(L&2)||e!==ee)&&(e===ee&&(!(L&2)&&(yi|=n),X===4&&it(e,ne)),ge(e,r),n===1&&L===0&&!(t.mode&1)&&(sn=K()+500,mi&&xt()))}function ge(e,t){var n=e.callbackNode;yd(e,t);var r=$r(e,e===ee?ne:0);if(r===0)n!==null&&io(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&io(n),t===1)e.tag===0?yf(Xo.bind(null,e)):hu(Xo.bind(null,e)),mf(function(){!(L&6)&&xt()}),n=null;else{switch(Hs(r)){case 1:n=aa;break;case 4:n=Bs;break;case 16:n=Br;break;case 536870912:n=$s;break;default:n=Br}n=pc(n,ac.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function ac(e,t){if(Or=-1,br=0,L&6)throw Error(k(327));var n=e.callbackNode;if(en()&&e.callbackNode!==n)return null;var r=$r(e,e===ee?ne:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=ai(e,r);else{t=r;var i=L;L|=2;var l=sc();(ee!==e||ne!==t)&&(He=null,sn=K()+500,zt(e,t));do try{Ff();break}catch(s){oc(e,s)}while(!0);xa(),ri.current=l,L=i,Y!==null?t=0:(ee=null,ne=0,t=X)}if(t!==0){if(t===2&&(i=xl(e),i!==0&&(r=i,t=Gl(e,i))),t===1)throw n=Jn,zt(e,0),it(e,r),ge(e,K()),n;if(t===6)it(e,r);else{if(i=e.current.alternate,!(r&30)&&!Mf(i)&&(t=ai(e,r),t===2&&(l=xl(e),l!==0&&(r=l,t=Gl(e,l))),t===1))throw n=Jn,zt(e,0),it(e,r),ge(e,K()),n;switch(e.finishedWork=i,e.finishedLanes=r,t){case 0:case 1:throw Error(k(345));case 2:jt(e,fe,He);break;case 3:if(it(e,r),(r&130023424)===r&&(t=Oa+500-K(),10<t)){if($r(e,0)!==0)break;if(i=e.suspendedLanes,(i&r)!==r){ue(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=zl(jt.bind(null,e,fe,He),t);break}jt(e,fe,He);break;case 4:if(it(e,r),(r&4194240)===r)break;for(t=e.eventTimes,i=-1;0<r;){var o=31-Te(r);l=1<<o,o=t[o],o>i&&(i=o),r&=~l}if(r=i,r=K()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Tf(r/1960))-r,10<r){e.timeoutHandle=zl(jt.bind(null,e,fe,He),r);break}jt(e,fe,He);break;case 5:jt(e,fe,He);break;default:throw Error(k(329))}}}return ge(e,K()),e.callbackNode===n?ac.bind(null,e):null}function Gl(e,t){var n=bn;return e.current.memoizedState.isDehydrated&&(zt(e,t).flags|=256),e=ai(e,t),e!==2&&(t=fe,fe=n,t!==null&&Kl(t)),e}function Kl(e){fe===null?fe=e:fe.push.apply(fe,e)}function Mf(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var i=n[r],l=i.getSnapshot;i=i.value;try{if(!De(l(),i))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function it(e,t){for(t&=~La,t&=~yi,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Te(t),r=1<<n;e[n]=-1,t&=~r}}function Xo(e){if(L&6)throw Error(k(327));en();var t=$r(e,0);if(!(t&1))return ge(e,K()),null;var n=ai(e,t);if(e.tag!==0&&n===2){var r=xl(e);r!==0&&(t=r,n=Gl(e,r))}if(n===1)throw n=Jn,zt(e,0),it(e,t),ge(e,K()),n;if(n===6)throw Error(k(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,jt(e,fe,He),ge(e,K()),null}function ba(e,t){var n=L;L|=1;try{return e(t)}finally{L=n,L===0&&(sn=K()+500,mi&&xt())}}function Lt(e){at!==null&&at.tag===0&&!(L&6)&&en();var t=L;L|=1;var n=ze.transition,r=T;try{if(ze.transition=null,T=1,e)return e()}finally{T=r,ze.transition=n,L=t,!(L&6)&&xt()}}function Ta(){ye=Kt.current,U(Kt)}function zt(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,pf(n)),Y!==null)for(n=Y.return;n!==null;){var r=n;switch(ga(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Gr();break;case 3:an(),U(me),U(oe),Ea();break;case 5:Na(r);break;case 4:an();break;case 13:U($);break;case 19:U($);break;case 10:wa(r.type._context);break;case 22:case 23:Ta()}n=n.return}if(ee=e,Y=e=mt(e.current,null),ne=ye=t,X=0,Jn=null,La=yi=It=0,fe=bn=null,Et!==null){for(t=0;t<Et.length;t++)if(n=Et[t],r=n.interleaved,r!==null){n.interleaved=null;var i=r.next,l=n.pending;if(l!==null){var o=l.next;l.next=i,r.next=o}n.pending=r}Et=null}return e}function oc(e,t){do{var n=Y;try{if(xa(),Ar.current=ni,ti){for(var r=V.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}ti=!1}if(At=0,J=q=V=null,Ln=!1,qn=0,Ia.current=null,n===null||n.return===null){X=1,Jn=t,Y=null;break}e:{var l=e,o=n.return,s=n,u=t;if(t=ne,s.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var p=u,g=s,y=g.tag;if(!(g.mode&1)&&(y===0||y===11||y===15)){var v=g.alternate;v?(g.updateQueue=v.updateQueue,g.memoizedState=v.memoizedState,g.lanes=v.lanes):(g.updateQueue=null,g.memoizedState=null)}var S=Do(o);if(S!==null){S.flags&=-257,Fo(S,o,s,l,t),S.mode&1&&Mo(l,p,t),t=S,u=p;var N=t.updateQueue;if(N===null){var j=new Set;j.add(u),t.updateQueue=j}else N.add(u);break e}else{if(!(t&1)){Mo(l,p,t),Ma();break e}u=Error(k(426))}}else if(B&&s.mode&1){var P=Do(o);if(P!==null){!(P.flags&65536)&&(P.flags|=256),Fo(P,o,s,l,t),va(on(u,s));break e}}l=u=on(u,s),X!==4&&(X=2),bn===null?bn=[l]:bn.push(l),l=o;do{switch(l.tag){case 3:l.flags|=65536,t&=-t,l.lanes|=t;var f=Hu(l,u,t);Ao(l,f);break e;case 1:s=u;var d=l.type,c=l.stateNode;if(!(l.flags&128)&&(typeof d.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(ft===null||!ft.has(c)))){l.flags|=65536,t&=-t,l.lanes|=t;var m=Wu(l,s,t);Ao(l,m);break e}}l=l.return}while(l!==null)}cc(n)}catch(w){t=w,Y===n&&n!==null&&(Y=n=n.return);continue}break}while(!0)}function sc(){var e=ri.current;return ri.current=ni,e===null?ni:e}function Ma(){(X===0||X===3||X===2)&&(X=4),ee===null||!(It&268435455)&&!(yi&268435455)||it(ee,ne)}function ai(e,t){var n=L;L|=2;var r=sc();(ee!==e||ne!==t)&&(He=null,zt(e,t));do try{Df();break}catch(i){oc(e,i)}while(!0);if(xa(),L=n,ri.current=r,Y!==null)throw Error(k(261));return ee=null,ne=0,X}function Df(){for(;Y!==null;)uc(Y)}function Ff(){for(;Y!==null&&!ud();)uc(Y)}function uc(e){var t=fc(e.alternate,e,ye);e.memoizedProps=e.pendingProps,t===null?cc(e):Y=t,Ia.current=null}function cc(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=If(n,t),n!==null){n.flags&=32767,Y=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{X=6,Y=null;return}}else if(n=Af(n,t,ye),n!==null){Y=n;return}if(t=t.sibling,t!==null){Y=t;return}Y=t=e}while(t!==null);X===0&&(X=5)}function jt(e,t,n){var r=T,i=ze.transition;try{ze.transition=null,T=1,Uf(e,t,n,r)}finally{ze.transition=i,T=r}return null}function Uf(e,t,n,r){do en();while(at!==null);if(L&6)throw Error(k(327));n=e.finishedWork;var i=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(k(177));e.callbackNode=null,e.callbackPriority=0;var l=n.lanes|n.childLanes;if(xd(e,l),e===ee&&(Y=ee=null,ne=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Sr||(Sr=!0,pc(Br,function(){return en(),null})),l=(n.flags&15990)!==0,n.subtreeFlags&15990||l){l=ze.transition,ze.transition=null;var o=T;T=1;var s=L;L|=4,Ia.current=null,Of(e,n),ic(n,e),af(El),Vr=!!Nl,El=Nl=null,e.current=n,bf(n),cd(),L=s,T=o,ze.transition=l}else e.current=n;if(Sr&&(Sr=!1,at=e,li=i),l=e.pendingLanes,l===0&&(ft=null),pd(n.stateNode),ge(e,K()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)i=t[n],r(i.value,{componentStack:i.stack,digest:i.digest});if(ii)throw ii=!1,e=Wl,Wl=null,e;return li&1&&e.tag!==0&&en(),l=e.pendingLanes,l&1?e===Ql?Tn++:(Tn=0,Ql=e):Tn=0,xt(),null}function en(){if(at!==null){var e=Hs(li),t=ze.transition,n=T;try{if(ze.transition=null,T=16>e?16:e,at===null)var r=!1;else{if(e=at,at=null,li=0,L&6)throw Error(k(331));var i=L;for(L|=4,E=e.current;E!==null;){var l=E,o=l.child;if(E.flags&16){var s=l.deletions;if(s!==null){for(var u=0;u<s.length;u++){var p=s[u];for(E=p;E!==null;){var g=E;switch(g.tag){case 0:case 11:case 15:On(8,g,l)}var y=g.child;if(y!==null)y.return=g,E=y;else for(;E!==null;){g=E;var v=g.sibling,S=g.return;if(tc(g),g===p){E=null;break}if(v!==null){v.return=S,E=v;break}E=S}}}var N=l.alternate;if(N!==null){var j=N.child;if(j!==null){N.child=null;do{var P=j.sibling;j.sibling=null,j=P}while(j!==null)}}E=l}}if(l.subtreeFlags&2064&&o!==null)o.return=l,E=o;else e:for(;E!==null;){if(l=E,l.flags&2048)switch(l.tag){case 0:case 11:case 15:On(9,l,l.return)}var f=l.sibling;if(f!==null){f.return=l.return,E=f;break e}E=l.return}}var d=e.current;for(E=d;E!==null;){o=E;var c=o.child;if(o.subtreeFlags&2064&&c!==null)c.return=o,E=c;else e:for(o=d;E!==null;){if(s=E,s.flags&2048)try{switch(s.tag){case 0:case 11:case 15:vi(9,s)}}catch(w){W(s,s.return,w)}if(s===o){E=null;break e}var m=s.sibling;if(m!==null){m.return=s.return,E=m;break e}E=s.return}}if(L=i,xt(),$e&&typeof $e.onPostCommitFiberRoot=="function")try{$e.onPostCommitFiberRoot(ui,e)}catch{}r=!0}return r}finally{T=n,ze.transition=t}}return!1}function Zo(e,t,n){t=on(n,t),t=Hu(e,t,1),e=dt(e,t,1),t=ue(),e!==null&&(tr(e,1,t),ge(e,t))}function W(e,t,n){if(e.tag===3)Zo(e,e,n);else for(;t!==null;){if(t.tag===3){Zo(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ft===null||!ft.has(r))){e=on(n,e),e=Wu(t,e,1),t=dt(t,e,1),e=ue(),t!==null&&(tr(t,1,e),ge(t,e));break}}t=t.return}}function Bf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=ue(),e.pingedLanes|=e.suspendedLanes&n,ee===e&&(ne&n)===n&&(X===4||X===3&&(ne&130023424)===ne&&500>K()-Oa?zt(e,0):La|=n),ge(e,t)}function dc(e,t){t===0&&(e.mode&1?(t=fr,fr<<=1,!(fr&130023424)&&(fr=4194304)):t=1);var n=ue();e=Xe(e,t),e!==null&&(tr(e,t,n),ge(e,n))}function $f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),dc(e,n)}function Vf(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(k(314))}r!==null&&r.delete(t),dc(e,n)}var fc;fc=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||me.current)pe=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return pe=!1,Rf(e,t,n);pe=!!(e.flags&131072)}else pe=!1,B&&t.flags&1048576&&gu(t,qr,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Lr(e,t),e=t.pendingProps;var i=nn(t,oe.current);Jt(t,n),i=za(null,t,r,e,i,n);var l=_a();return t.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,he(r)?(l=!0,Kr(t)):l=!1,t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,Sa(t),i.updater=gi,t.stateNode=i,i._reactInternals=t,Ol(t,r,e,n),t=Ml(null,t,r,!0,l,n)):(t.tag=0,B&&l&&ha(t),se(null,t,i,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Lr(e,t),e=t.pendingProps,i=r._init,r=i(r._payload),t.type=r,i=t.tag=Wf(r),e=Ae(r,e),i){case 0:t=Tl(null,t,r,e,n);break e;case 1:t=$o(null,t,r,e,n);break e;case 11:t=Uo(null,t,r,e,n);break e;case 14:t=Bo(null,t,r,Ae(r.type,e),n);break e}throw Error(k(306,r,""))}return t;case 0:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Ae(r,i),Tl(e,t,r,i,n);case 1:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Ae(r,i),$o(e,t,r,i,n);case 3:e:{if(Yu(t),e===null)throw Error(k(387));r=t.pendingProps,l=t.memoizedState,i=l.element,Su(e,t),Jr(t,r,null,n);var o=t.memoizedState;if(r=o.element,l.isDehydrated)if(l={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){i=on(Error(k(423)),t),t=Vo(e,t,r,n,i);break e}else if(r!==i){i=on(Error(k(424)),t),t=Vo(e,t,r,n,i);break e}else for(xe=ct(t.stateNode.containerInfo.firstChild),we=t,B=!0,Oe=null,n=wu(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(rn(),r===i){t=Ze(e,t,n);break e}se(e,t,r,n)}t=t.child}return t;case 5:return ju(t),e===null&&Al(t),r=t.type,i=t.pendingProps,l=e!==null?e.memoizedProps:null,o=i.children,Cl(r,i)?o=null:l!==null&&Cl(r,l)&&(t.flags|=32),Ku(e,t),se(e,t,o,n),t.child;case 6:return e===null&&Al(t),null;case 13:return qu(e,t,n);case 4:return ja(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=ln(t,null,r,n):se(e,t,r,n),t.child;case 11:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Ae(r,i),Uo(e,t,r,i,n);case 7:return se(e,t,t.pendingProps,n),t.child;case 8:return se(e,t,t.pendingProps.children,n),t.child;case 12:return se(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,i=t.pendingProps,l=t.memoizedProps,o=i.value,D(Xr,r._currentValue),r._currentValue=o,l!==null)if(De(l.value,o)){if(l.children===i.children&&!me.current){t=Ze(e,t,n);break e}}else for(l=t.child,l!==null&&(l.return=t);l!==null;){var s=l.dependencies;if(s!==null){o=l.child;for(var u=s.firstContext;u!==null;){if(u.context===r){if(l.tag===1){u=Ke(-1,n&-n),u.tag=2;var p=l.updateQueue;if(p!==null){p=p.shared;var g=p.pending;g===null?u.next=u:(u.next=g.next,g.next=u),p.pending=u}}l.lanes|=n,u=l.alternate,u!==null&&(u.lanes|=n),Il(l.return,n,t),s.lanes|=n;break}u=u.next}}else if(l.tag===10)o=l.type===t.type?null:l.child;else if(l.tag===18){if(o=l.return,o===null)throw Error(k(341));o.lanes|=n,s=o.alternate,s!==null&&(s.lanes|=n),Il(o,n,t),o=l.sibling}else o=l.child;if(o!==null)o.return=l;else for(o=l;o!==null;){if(o===t){o=null;break}if(l=o.sibling,l!==null){l.return=o.return,o=l;break}o=o.return}l=o}se(e,t,i.children,n),t=t.child}return t;case 9:return i=t.type,r=t.pendingProps.children,Jt(t,n),i=_e(i),r=r(i),t.flags|=1,se(e,t,r,n),t.child;case 14:return r=t.type,i=Ae(r,t.pendingProps),i=Ae(r.type,i),Bo(e,t,r,i,n);case 15:return Qu(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Ae(r,i),Lr(e,t),t.tag=1,he(r)?(e=!0,Kr(t)):e=!1,Jt(t,n),Vu(t,r,i),Ol(t,r,i,n),Ml(null,t,r,!0,e,n);case 19:return Xu(e,t,n);case 22:return Gu(e,t,n)}throw Error(k(156,t.tag))};function pc(e,t){return Us(e,t)}function Hf(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ce(e,t,n,r){return new Hf(e,t,n,r)}function Da(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Wf(e){if(typeof e=="function")return Da(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ra)return 11;if(e===ia)return 14}return 2}function mt(e,t){var n=e.alternate;return n===null?(n=Ce(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Tr(e,t,n,r,i,l){var o=2;if(r=e,typeof e=="function")Da(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case Dt:return _t(n.children,i,l,t);case na:o=8,i|=8;break;case il:return e=Ce(12,n,t,i|2),e.elementType=il,e.lanes=l,e;case ll:return e=Ce(13,n,t,i),e.elementType=ll,e.lanes=l,e;case al:return e=Ce(19,n,t,i),e.elementType=al,e.lanes=l,e;case js:return xi(n,i,l,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ks:o=10;break e;case Ss:o=9;break e;case ra:o=11;break e;case ia:o=14;break e;case tt:o=16,r=null;break e}throw Error(k(130,e==null?e:typeof e,""))}return t=Ce(o,n,t,i),t.elementType=e,t.type=r,t.lanes=l,t}function _t(e,t,n,r){return e=Ce(7,e,r,t),e.lanes=n,e}function xi(e,t,n,r){return e=Ce(22,e,r,t),e.elementType=js,e.lanes=n,e.stateNode={isHidden:!1},e}function Xi(e,t,n){return e=Ce(6,e,null,t),e.lanes=n,e}function Zi(e,t,n){return t=Ce(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Qf(e,t,n,r,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ii(0),this.expirationTimes=Ii(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ii(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function Fa(e,t,n,r,i,l,o,s,u){return e=new Qf(e,t,n,s,u),t===1?(t=1,l===!0&&(t|=8)):t=0,l=Ce(3,null,null,t),e.current=l,l.stateNode=e,l.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Sa(l),e}function Gf(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Mt,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function mc(e){if(!e)return gt;e=e._reactInternals;e:{if(bt(e)!==e||e.tag!==1)throw Error(k(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(he(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(k(171))}if(e.tag===1){var n=e.type;if(he(n))return mu(e,n,t)}return t}function hc(e,t,n,r,i,l,o,s,u){return e=Fa(n,r,!0,e,i,l,o,s,u),e.context=mc(null),n=e.current,r=ue(),i=pt(n),l=Ke(r,i),l.callback=t??null,dt(n,l,i),e.current.lanes=i,tr(e,i,r),ge(e,r),e}function wi(e,t,n,r){var i=t.current,l=ue(),o=pt(i);return n=mc(n),t.context===null?t.context=n:t.pendingContext=n,t=Ke(l,o),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=dt(i,t,o),e!==null&&(Me(e,i,o,l),Rr(e,i,o)),o}function oi(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Jo(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Ua(e,t){Jo(e,t),(e=e.alternate)&&Jo(e,t)}function Kf(){return null}var gc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ba(e){this._internalRoot=e}ki.prototype.render=Ba.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(k(409));wi(e,t,null,null)};ki.prototype.unmount=Ba.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Lt(function(){wi(null,e,null,null)}),t[qe]=null}};function ki(e){this._internalRoot=e}ki.prototype.unstable_scheduleHydration=function(e){if(e){var t=Gs();e={blockedOn:null,target:e,priority:t};for(var n=0;n<rt.length&&t!==0&&t<rt[n].priority;n++);rt.splice(n,0,e),n===0&&Ys(e)}};function $a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Si(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function es(){}function Yf(e,t,n,r,i){if(i){if(typeof r=="function"){var l=r;r=function(){var p=oi(o);l.call(p)}}var o=hc(t,r,e,0,null,!1,!1,"",es);return e._reactRootContainer=o,e[qe]=o.current,Wn(e.nodeType===8?e.parentNode:e),Lt(),o}for(;i=e.lastChild;)e.removeChild(i);if(typeof r=="function"){var s=r;r=function(){var p=oi(u);s.call(p)}}var u=Fa(e,0,!1,null,null,!1,!1,"",es);return e._reactRootContainer=u,e[qe]=u.current,Wn(e.nodeType===8?e.parentNode:e),Lt(function(){wi(t,u,n,r)}),u}function ji(e,t,n,r,i){var l=n._reactRootContainer;if(l){var o=l;if(typeof i=="function"){var s=i;i=function(){var u=oi(o);s.call(u)}}wi(t,o,e,i)}else o=Yf(n,t,e,i,r);return oi(o)}Ws=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Cn(t.pendingLanes);n!==0&&(oa(t,n|1),ge(t,K()),!(L&6)&&(sn=K()+500,xt()))}break;case 13:Lt(function(){var r=Xe(e,1);if(r!==null){var i=ue();Me(r,e,1,i)}}),Ua(e,1)}};sa=function(e){if(e.tag===13){var t=Xe(e,134217728);if(t!==null){var n=ue();Me(t,e,134217728,n)}Ua(e,134217728)}};Qs=function(e){if(e.tag===13){var t=pt(e),n=Xe(e,t);if(n!==null){var r=ue();Me(n,e,t,r)}Ua(e,t)}};Gs=function(){return T};Ks=function(e,t){var n=T;try{return T=e,t()}finally{T=n}};gl=function(e,t,n){switch(t){case"input":if(ul(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=pi(r);if(!i)throw Error(k(90));Es(r),ul(r,i)}}}break;case"textarea":zs(e,n);break;case"select":t=n.value,t!=null&&Yt(e,!!n.multiple,t,!1)}};Os=ba;bs=Lt;var qf={usingClientEntryPoint:!1,Events:[rr,$t,pi,Is,Ls,ba]},kn={findFiberByHostInstance:Nt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Xf={bundleType:kn.bundleType,version:kn.version,rendererPackageName:kn.rendererPackageName,rendererConfig:kn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Je.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Ds(e),e===null?null:e.stateNode},findFiberByHostInstance:kn.findFiberByHostInstance||Kf,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var jr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!jr.isDisabled&&jr.supportsFiber)try{ui=jr.inject(Xf),$e=jr}catch{}}Se.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=qf;Se.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!$a(t))throw Error(k(200));return Gf(e,t,null,n)};Se.createRoot=function(e,t){if(!$a(e))throw Error(k(299));var n=!1,r="",i=gc;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=Fa(e,1,!1,null,null,n,!1,r,i),e[qe]=t.current,Wn(e.nodeType===8?e.parentNode:e),new Ba(t)};Se.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(k(188)):(e=Object.keys(e).join(","),Error(k(268,e)));return e=Ds(t),e=e===null?null:e.stateNode,e};Se.flushSync=function(e){return Lt(e)};Se.hydrate=function(e,t,n){if(!Si(t))throw Error(k(200));return ji(null,e,t,!0,n)};Se.hydrateRoot=function(e,t,n){if(!$a(e))throw Error(k(405));var r=n!=null&&n.hydratedSources||null,i=!1,l="",o=gc;if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),t=hc(t,null,e,1,n??null,i,!1,l,o),e[qe]=t.current,Wn(e),r)for(e=0;e<r.length;e++)n=r[e],i=n._getVersion,i=i(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,i]:t.mutableSourceEagerHydrationData.push(n,i);return new ki(t)};Se.render=function(e,t,n){if(!Si(t))throw Error(k(200));return ji(null,e,t,!1,n)};Se.unmountComponentAtNode=function(e){if(!Si(e))throw Error(k(40));return e._reactRootContainer?(Lt(function(){ji(null,null,e,!1,function(){e._reactRootContainer=null,e[qe]=null})}),!0):!1};Se.unstable_batchedUpdates=ba;Se.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Si(n))throw Error(k(200));if(e==null||e._reactInternals===void 0)throw Error(k(38));return ji(e,t,n,!1,r)};Se.version="18.3.1-next-f1338f8080-20240426";function vc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(vc)}catch(e){console.error(e)}}vc(),vs.exports=Se;var Zf=vs.exports,ts=Zf;nl.createRoot=ts.createRoot,nl.hydrateRoot=ts.hydrateRoot;const ns={};var rs={};const is=()=>{const e=typeof import.meta<"u"&&ns?"https://YOUR_SUPABASE_PROJECT_ID.supabase.co":rs.VITE_SUPABASE_URL||"",t=typeof import.meta<"u"&&ns?"YOUR_SUPABASE_ANON_KEY":rs.VITE_SUPABASE_ANON_KEY||"";return{url:e,key:t,isConfigured:!!(e&&t&&e!=="https://YOUR_SUPABASE_PROJECT_ID.supabase.co")}},G={isConfigured:()=>is().isConfigured,request:async(e,t={})=>{const{url:n,key:r,isConfigured:i}=is();if(!i)return null;const{method:l="GET",body:o,queryParams:s="",headers:u={}}=t,p=`${n}/rest/v1/${e}${s?`?${s}`:""}`;try{const g=await fetch(p,{method:l,headers:{apikey:r,Authorization:`Bearer ${r}`,"Content-Type":"application/json",Prefer:l==="POST"?"return=representation":"return=minimal",...u},body:o?JSON.stringify(o):void 0});if(!g.ok){const v=await g.text();return console.warn(`[Supabase Error ${g.status}]`,v),null}const y=g.headers.get("content-type");return y&&y.includes("application/json")?await g.json():!0}catch(g){return console.warn("[Supabase Network/Fetch Exception]",g),null}},getLeads:async()=>await G.request("leads",{method:"GET",queryParams:"select=*&order=created_at.desc"}),insertLead:async e=>{const t=await G.request("leads",{method:"POST",body:{name:e.name,company:e.company||null,segment:e.segment||null,instagram:e.instagram||null,whatsapp:e.whatsapp,revenue:e.revenue||null,objective:e.objective||null,budget:e.budget||null,challenge:e.challenge||null,result:e.result||null,experience:e.experience||"BRA ONE",status:e.status||"new",created_at:new Date().toISOString()}});return Array.isArray(t)&&t.length>0?t[0]:t},updateLeadStatus:async(e,t)=>await G.request("leads",{method:"PATCH",queryParams:`id=eq.${e}`,body:{status:t,updated_at:new Date().toISOString()}}),getShowcaseItems:async()=>await G.request("showcase_items",{method:"GET",queryParams:"select=*&order=sort_order.asc"}),upsertShowcaseItem:async e=>await G.request("showcase_items",{method:"POST",headers:{Prefer:"resolution=merge-duplicates,return=representation"},body:e}),deleteShowcaseItem:async e=>await G.request("showcase_items",{method:"DELETE",queryParams:`id=eq.${e}`})},Ji=()=>typeof window<"u"?window.location.origin:"",el=[{id:"showcase-1",title:"Posicionamento de Luxo & Percepção de Valor",category:"Branding Cinematográfico",media_type:"gradient_dark",media_url:"gradient-1",caption:"Como construímos autoridade visual para marcas premium. O posicionamento começa na percepção de valor. #Branding #Sofisticação #BRA",views:"45.2K",likes:"3.4K",comments:"124",created_at:new Date().toISOString()},{id:"showcase-2",title:"Experiência de Marca Memorável",category:"Produção Audiovisual",media_type:"gradient_emerald",media_url:"gradient-2",caption:"Desejo de marca: Não venda apenas o produto, venda a experiência. As marcas mais lembradas do futuro são as que contam as melhores histórias.",views:"32.1K",likes:"2.8K",comments:"98",created_at:new Date(Date.now()-864e5).toISOString()},{id:"showcase-3",title:"Bastidores de Autoridade Corporativa",category:"Direção Criativa",media_type:"gradient_purple",media_url:"gradient-3",caption:"Bastidores de uma produção cinematográfica premium da BRA. Atenção milimétrica a cada detalhe de iluminação, enquadramento e conceito.",views:"18.9K",likes:"1.5K",comments:"47",created_at:new Date(Date.now()-1728e5).toISOString()},{id:"showcase-4",title:"Comunicação Inteligente BRA",category:"Estratégia & IA",media_type:"gradient_pink",media_url:"gradient-4",caption:"Sua marca é inesquecível? Descubra o método de comunicação inteligente e aceleração de valor percebido do BRA Produções.",views:"51.4K",likes:"4.2K",comments:"215",created_at:new Date(Date.now()-2592e5).toISOString()}],be={getShowcaseFeed:async()=>{if(G.isConfigured()){const e=await G.getShowcaseItems();if(Array.isArray(e)&&e.length>0)return e}try{const e=await fetch(`${Ji()}/api/showcase`);if(e.ok)return await e.json()}catch(e){console.warn("Showcase API unreachable, using static curated vitrine:",e)}try{const e=localStorage.getItem("bra_showcase_items");if(e)return JSON.parse(e)}catch{}return el},saveShowcaseItem:async e=>{G.isConfigured()&&await G.upsertShowcaseItem(e);try{const t=await be.getShowcaseFeed(),n=t.findIndex(i=>i.id===e.id);let r=[];return n>=0?(r=[...t],r[n]=e):r=[e,...t],localStorage.setItem("bra_showcase_items",JSON.stringify(r)),r}catch{return[e,...el]}},deleteShowcaseItem:async e=>{G.isConfigured()&&await G.deleteShowcaseItem(e);try{const n=(await be.getShowcaseFeed()).filter(r=>r.id!==e);return localStorage.setItem("bra_showcase_items",JSON.stringify(n)),n}catch{return el.filter(n=>n.id!==e)}},createLead:async e=>{let t=null;G.isConfigured()&&(t=await G.insertLead(e));try{const r=await fetch(`${Ji()}/api/leads`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)});if(r.ok){const i=await r.json();return be.saveLocalLead({...e,id:i.leadId,status:"new",created_at:new Date().toISOString()}),i}}catch(r){console.warn("Lead API submission offline, saving locally:",r)}const n={...e,id:(t==null?void 0:t.id)||"local_"+Date.now(),status:"new",created_at:new Date().toISOString()};return be.saveLocalLead(n),{success:!0,leadId:n.id,message:"Qualificação aceita com sucesso!"}},getLeads:async()=>{if(G.isConfigured()){const e=await G.getLeads();if(Array.isArray(e)&&e.length>0)return e}try{const e=localStorage.getItem("bra_crm_leads");if(e)return JSON.parse(e)}catch{}return null},saveLocalLead:e=>{try{const t=localStorage.getItem("bra_crm_leads"),n=t?JSON.parse(t):[],r=[e,...n.filter(i=>i.id!==e.id)];localStorage.setItem("bra_crm_leads",JSON.stringify(r))}catch{}},updateLeadStatus:async(e,t)=>{G.isConfigured()&&await G.updateLeadStatus(e,t);try{const n=localStorage.getItem("bra_crm_leads");if(n){const i=JSON.parse(n).map(l=>l.id===e?{...l,status:t}:l);localStorage.setItem("bra_crm_leads",JSON.stringify(i))}}catch{}},getImageUrl:e=>e?e.startsWith("http")||e.startsWith("data:")?e:`${Ji()}${e}`:""};/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Jf={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ep=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase().trim(),M=(e,t)=>{const n=O.forwardRef(({color:r="currentColor",size:i=24,strokeWidth:l=2,absoluteStrokeWidth:o,className:s="",children:u,...p},g)=>O.createElement("svg",{ref:g,...Jf,width:i,height:i,stroke:r,strokeWidth:o?Number(l)*24/Number(i):l,className:["lucide",`lucide-${ep(e)}`,s].join(" "),...p},[...t.map(([y,v])=>O.createElement(y,v)),...Array.isArray(u)?u:[u]]));return n.displayName=`${e}`,n};/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yc=M("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Le=M("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tp=M("BookOpen",[["path",{d:"M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z",key:"vv98re"}],["path",{d:"M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z",key:"1cyq3y"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const np=M("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rp=M("CheckCircle",[["path",{d:"M22 11.08V12a10 10 0 1 1-5.93-9.14",key:"g774vq"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sn=M("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ip=M("Compass",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polygon",{points:"16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76",key:"m9r19z"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lp=M("Cpu",[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"9",y:"9",width:"6",height:"6",key:"o3kz5p"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Va=M("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xc=M("Eye",[["path",{d:"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z",key:"rwhkz3"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ap=M("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const op=M("Heart",[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sp=M("Layers",[["path",{d:"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",key:"8b97xw"}],["path",{d:"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65",key:"dd6zsq"}],["path",{d:"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65",key:"ep9fru"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wc=M("MessageSquare",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nr=M("Play",[["polygon",{points:"5 3 19 12 5 21 5 3",key:"191637"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const up=M("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cp=M("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ha=M("Send",[["path",{d:"m22 2-7 20-4-9-9-4Z",key:"1q3vgg"}],["path",{d:"M22 2 11 13",key:"nzbqef"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dp=M("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fp=M("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pp=M("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mr=M("Sparkles",[["path",{d:"m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z",key:"17u4zn"}],["path",{d:"M5 3v4",key:"bklmnn"}],["path",{d:"M19 17v4",key:"iiml17"}],["path",{d:"M3 5h4",key:"nem4j1"}],["path",{d:"M17 19h4",key:"lbex7p"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mp=M("SquarePen",[["path",{d:"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7",key:"1m0v6g"}],["path",{d:"M18.375 2.625a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4Z",key:"1lpok0"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hp=M("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gp=M("UploadCloud",[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",key:"1pljnt"}],["path",{d:"M12 12v9",key:"192myk"}],["path",{d:"m16 16-4-4-4 4",key:"119tzi"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kc=M("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sc=M("Video",[["path",{d:"m22 8-6 4 6 4V8Z",key:"50v9me"}],["rect",{width:"14",height:"12",x:"2",y:"6",rx:"2",ry:"2",key:"1rqjg6"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vp=M("Workflow",[["rect",{width:"8",height:"8",x:"3",y:"3",rx:"2",key:"by2w9f"}],["path",{d:"M7 11v4a2 2 0 0 0 2 2h4",key:"xkn7yn"}],["rect",{width:"8",height:"8",x:"13",y:"13",rx:"2",key:"1cgmvn"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ls=M("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function tl(){const[e,t]=O.useState(()=>sessionStorage.getItem("bra-intro-finished")==="true"),[n,r]=O.useState(0),[i,l]=O.useState({name:"",company:"",segment:"",instagram:"",whatsapp:"",revenue:"",objective:"",budget:"",challenge:"",result:"",experience:"BRA ONE"}),[o,s]=O.useState(!1),[u,p]=O.useState(!1),[g,y]=O.useState(-1),[v,S]=O.useState([]),N=O.useRef(null),j=O.useRef(null),P=O.useRef(null);O.useEffect(()=>{(async()=>{try{const m=await be.getShowcaseFeed();S(m||[])}catch(m){console.error("Failed to load Showcase feed:",m)}})()},[]),O.useEffect(()=>{if(e)return;const c=5,w=setInterval(()=>{r(h=>h>=c-1?(clearInterval(w),setTimeout(()=>{t(!0),sessionStorage.setItem("bra-intro-finished","true")},1e3),h):h+1)},3e3);return()=>clearInterval(w)},[e]),O.useEffect(()=>{if(!e)return;const c=()=>{if(!N.current)return;const m=N.current.getBoundingClientRect(),w=window.innerHeight,h=m.height,x=w-m.top,C=Math.min(Math.max(x/(h+w),0),1),b=.1,R=.85;if(C<b)y(-1);else if(C>R)y(6);else{const ve=Math.floor((C-b)/(R-b)*7);y(ve)}};return window.addEventListener("scroll",c),()=>window.removeEventListener("scroll",c)},[e]);const f=async c=>{if(c.preventDefault(),!i.name||!i.whatsapp){alert("Nome e WhatsApp são obrigatórios.");return}s(!0);try{await be.createLead(i),p(!0),localStorage.setItem("bra-lead-submitted","true"),window.gtag&&window.gtag("event","lead_captured",{experience:i.experience,company:i.company}),setTimeout(()=>{const m=`Olá BRA, acabei de solicitar meu Diagnóstico Gratuito para a empresa ${i.company||i.name}. Gostaria de agendar o contato.`,w=`https://wa.me/5527992770009?text=${encodeURIComponent(m)}`;window.open(w,"_blank")},1500)}catch(m){console.error(m),alert("Erro ao enviar o formulário. Por favor, tente novamente.")}finally{s(!1)}},d=c=>{var m;(m=c.current)==null||m.scrollIntoView({behavior:"smooth",block:"start"})};if(!e){const c=["BRA","EXISTEM MARCAS QUE SÃO ESQUECIDAS.","EXISTEM MARCAS QUE SÃO LEMBRADAS.","QUAL DELAS SERÁ A SUA?","COMUNICAÇÃO INTELIGENTE PARA MARCAS QUE QUEREM SER LEMBRADAS."];return a.jsxs("div",{className:"cinematic-intro-bg",children:[a.jsx("div",{className:"cinematic-text-wrapper",children:c.map((m,w)=>a.jsx("h1",{className:`cinematic-phrase ${n===w?"fade-in":"fade-out"}`,style:{letterSpacing:w===0?"0.25em":"0.05em",fontSize:w===0?"4rem":w===4?"1.8rem":"2.2rem",fontWeight:w===0?"900":"300",color:w===0?"#ffb800":"#ffffff"},children:m},w))}),a.jsx("button",{className:"skip-intro-btn",onClick:()=>{t(!0),sessionStorage.setItem("bra-intro-finished","true")},children:"Pular Introdução →"})]})}return a.jsxs("div",{className:"bra-landing-root",children:[a.jsx("style",{children:`
        /* Colors & Theme */
        .bra-landing-root {
          background-color: #000000;
          color: #ffffff;
          font-family: 'Inter', sans-serif;
          min-height: 100vh;
          overflow-x: hidden;
        }

        /* Top Header */
        .premium-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 80px;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 4rem;
          z-index: 100;
        }
        .header-logo {
          font-family: 'Outfit', sans-serif;
          font-weight: 900;
          font-size: 1.8rem;
          letter-spacing: 0.15em;
          color: #ffffff;
          background: linear-gradient(135deg, #ffffff 0%, #ffb800 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          cursor: pointer;
        }
        .header-nav {
          display: flex;
          gap: 2rem;
          align-items: center;
        }
        .nav-link-item {
          color: rgba(255, 255, 255, 0.7);
          text-decoration: none;
          font-weight: 500;
          font-size: 0.9rem;
          transition: color 0.3s;
          background: none;
          border: none;
          cursor: pointer;
        }
        .nav-link-item:hover {
          color: #ffb800;
        }
        .header-cta {
          background: linear-gradient(135deg, #ffb800 0%, #d97706 100%);
          color: #000000;
          border: none;
          padding: 0.6rem 1.2rem;
          border-radius: 999px;
          font-weight: 700;
          font-size: 0.85rem;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .header-cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(251, 191, 36, 0.4);
        }

        /* Hero Section */
        .hero-section {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 8rem 2rem 4rem;
          text-align: center;
          position: relative;
          background: radial-gradient(circle at center, rgba(16, 185, 129, 0.04) 0%, rgba(245, 158, 11, 0.04) 50%, rgba(0,0,0,0) 100%);
        }
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 0.5rem 1.2rem;
          border-radius: 999px;
          color: rgba(255, 255, 255, 0.8);
          font-size: 0.8rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          margin-bottom: 2rem;
          backdrop-filter: blur(10px);
        }
        .hero-title {
          font-family: 'Outfit', sans-serif;
          font-size: 4rem;
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: -0.03em;
          max-width: 900px;
          margin-bottom: 1.5rem;
        }
        .hero-title span {
          background: linear-gradient(135deg, #ffffff 40%, #ffb800 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .hero-subtitle {
          font-size: 1.2rem;
          line-height: 1.7;
          color: rgba(255, 255, 255, 0.65);
          max-width: 750px;
          margin-bottom: 3rem;
          font-weight: 300;
        }
        .hero-buttons {
          display: flex;
          gap: 1.5rem;
          flex-wrap: wrap;
          justify-content: center;
        }
        .btn-premium {
          background: linear-gradient(135deg, #ffb800 0%, #eab308 100%);
          color: #000000;
          border: none;
          padding: 1.1rem 2.5rem;
          border-radius: 12px;
          font-weight: 800;
          font-size: 1rem;
          letter-spacing: 0.03em;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .btn-premium:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(245, 158, 11, 0.4);
        }
        .btn-secondary {
          background: rgba(255, 255, 255, 0.03);
          color: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 1.1rem 2.5rem;
          border-radius: 12px;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          backdrop-filter: blur(10px);
          transition: background 0.3s, border-color 0.3s;
        }
        .btn-secondary:hover {
          background: rgba(255, 255, 255, 0.07);
          border-color: rgba(255, 255, 255, 0.2);
        }

        /* Scroll Animations Section */
        .scroll-reveal-section {
          background: #000000;
          padding: 12rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 80vh;
          position: relative;
        }
        .scroll-word-grid {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
          max-width: 900px;
        }
        .scroll-word {
          font-family: 'Outfit', sans-serif;
          font-size: 3.5rem;
          font-weight: 900;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          transition: color 0.4s ease, opacity 0.4s ease, transform 0.4s ease;
          opacity: 0.15;
          color: #ffffff;
          transform: scale(0.95);
        }
        .scroll-word.active {
          opacity: 1;
          color: #ffb800;
          transform: scale(1.05);
          text-shadow: 0 0 30px rgba(245, 158, 11, 0.3);
        }
        .scroll-question {
          margin-top: 4rem;
          font-size: 2.2rem;
          font-weight: 700;
          font-family: 'Outfit', sans-serif;
          transition: opacity 0.6s ease, transform 0.6s ease;
          opacity: 0.1;
          color: #34d399;
        }
        .scroll-question.active {
          opacity: 1;
          transform: translateY(0);
          text-shadow: 0 0 20px rgba(52, 211, 153, 0.2);
        }

        /* Value Cards Section */
        .value-section {
          padding: 8rem 4rem;
          background: #030306;
          position: relative;
        }
        .section-header {
          text-align: center;
          margin-bottom: 5rem;
        }
        .section-tag {
          font-size: 0.8rem;
          color: #ffb800;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          font-weight: 700;
          margin-bottom: 1rem;
          display: block;
        }
        .section-title {
          font-family: 'Outfit', sans-serif;
          font-size: 2.8rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          max-width: 700px;
          margin: 0 auto;
        }
        .value-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        .premium-card {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.04);
          border-radius: 20px;
          padding: 2.5rem;
          backdrop-filter: blur(20px);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s, box-shadow 0.4s;
          position: relative;
          overflow: hidden;
        }
        .premium-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(245, 158, 11, 0.3), transparent);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .premium-card:hover {
          transform: translateY(-8px);
          border-color: rgba(245, 158, 11, 0.25);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
        }
        .premium-card:hover::before {
          opacity: 1;
        }
        .card-icon-wrapper {
          width: 56px;
          height: 56px;
          border-radius: 12px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffb800;
          margin-bottom: 2rem;
          transition: transform 0.3s;
        }
        .premium-card:hover .card-icon-wrapper {
          transform: scale(1.1);
          background: rgba(245, 158, 11, 0.1);
        }
        .card-title {
          font-family: 'Outfit', sans-serif;
          font-size: 1.4rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }
        .card-desc {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.95rem;
          line-height: 1.6;
          font-weight: 300;
        }

        /* Portfolio Results Section */
        .portfolio-section {
          padding: 8rem 4rem;
          background: #000000;
        }
        .portfolio-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2.5rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        .portfolio-item {
          position: relative;
          border-radius: 24px;
          overflow: hidden;
          background: rgba(10, 10, 15, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.05);
          aspect-ratio: 16/10;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 2.5rem;
          cursor: pointer;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s;
        }
        .portfolio-item:hover {
          transform: scale(1.02);
          border-color: rgba(245, 158, 11, 0.3);
        }
        .portfolio-bg-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.85) 80%);
          z-index: 1;
        }
        .portfolio-visual-mock {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 80% 20%, rgba(245,158,11,0.15) 0%, transparent 50%),
                      radial-gradient(circle at 20% 80%, rgba(16,185,129,0.1) 0%, transparent 60%);
          opacity: 0.6;
          transition: opacity 0.5s;
        }
        .portfolio-item:hover .portfolio-visual-mock {
          opacity: 0.9;
        }
        .portfolio-tagline {
          font-family: 'Outfit', sans-serif;
          font-size: 1.35rem;
          font-weight: 700;
          line-height: 1.4;
          z-index: 2;
          color: #ffffff;
          margin-bottom: 1.5rem;
        }
        .portfolio-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 2;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          padding-top: 1rem;
        }
        .portfolio-meta {
          font-size: 0.8rem;
          color: rgba(255, 255, 255, 0.5);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .portfolio-action {
          color: #ffb800;
          font-size: 0.85rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        /* Experiences Section */
        .experiences-section {
          padding: 8rem 4rem;
          background: #030306;
        }
        .experience-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        .experience-card {
          background: rgba(255, 255, 255, 0.015);
          border: 1px solid rgba(255, 255, 255, 0.04);
          border-radius: 24px;
          padding: 3rem 2rem;
          display: flex;
          flex-direction: column;
          position: relative;
          transition: border-color 0.3s, transform 0.3s;
        }
        .experience-card:hover {
          border-color: rgba(255, 255, 255, 0.15);
          transform: translateY(-5px);
        }
        .exp-badge {
          position: absolute;
          top: -12px;
          right: 24px;
          background: #ffb800;
          color: #000;
          padding: 0.25rem 0.75rem;
          font-size: 0.7rem;
          font-weight: 900;
          border-radius: 999px;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        .exp-title {
          font-family: 'Outfit', sans-serif;
          font-size: 1.8rem;
          font-weight: 800;
          margin-bottom: 0.5rem;
          letter-spacing: -0.01em;
        }
        .exp-target {
          font-size: 0.9rem;
          color: #ffb800;
          font-weight: 500;
          margin-bottom: 2rem;
          min-height: 40px;
        }
        .exp-features {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 3rem;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding-top: 1.5rem;
        }
        .exp-feature-item {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 0.95rem;
          color: rgba(255, 255, 255, 0.75);
        }
        .exp-check {
          color: #34d399;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .exp-btn {
          margin-top: auto;
          width: 100%;
          padding: 1rem;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.02);
          color: #ffffff;
          font-weight: 700;
          font-size: 0.9rem;
          cursor: pointer;
          transition: background 0.3s, border-color 0.3s, color 0.3s;
        }
        .experience-card:hover .exp-btn {
          background: #ffffff;
          color: #000000;
          border-color: #ffffff;
        }

        /* Instagram Feed Section */
        .instagram-section {
          padding: 8rem 4rem;
          background: #000000;
        }
        .insta-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1.5rem;
          max-width: 1200px;
          margin: 3rem auto 0;
        }
        .insta-card {
          background: #050508;
          border: 1px solid rgba(255, 255, 255, 0.04);
          border-radius: 20px;
          overflow: hidden;
          aspect-ratio: 9/16;
          position: relative;
          cursor: pointer;
        }
        .insta-visual {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(245,158,11,0.1) 0%, rgba(236,72,153,0.1) 100%);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 1.5rem;
          transition: background 0.3s;
        }
        .insta-card:hover .insta-visual {
          background: linear-gradient(135deg, rgba(245,158,11,0.2) 0%, rgba(236,72,153,0.2) 100%);
        }
        .insta-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          z-index: 2;
        }
        .insta-logo-small {
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.15);
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .insta-reels-tag {
          font-size: 0.65rem;
          font-weight: 700;
          background: rgba(0, 0, 0, 0.6);
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          border: 1px solid rgba(255,255,255,0.1);
          letter-spacing: 0.05em;
        }
        .insta-overlay-center {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) scale(0.9);
          opacity: 0;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.9);
          color: #000;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: opacity 0.3s, transform 0.3s;
          box-shadow: 0 10px 20px rgba(0,0,0,0.3);
          z-index: 3;
        }
        .insta-card:hover .insta-overlay-center {
          opacity: 1;
          transform: translate(-50%, -50%) scale(1);
        }
        .insta-footer {
          z-index: 2;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .insta-caption {
          font-size: 0.8rem;
          line-height: 1.4;
          color: rgba(255,255,255,0.9);
          font-weight: 400;
          text-shadow: 0 2px 4px rgba(0,0,0,0.8);
        }
        .insta-metrics {
          display: flex;
          gap: 12px;
          font-size: 0.75rem;
          color: rgba(255,255,255,0.7);
        }
        .insta-metric-item {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        /* Intelligent Form Section */
        .form-section {
          padding: 8rem 4rem;
          background: #030306;
          position: relative;
        }
        .form-card {
          max-width: 800px;
          margin: 0 auto;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 32px;
          padding: 4rem;
          backdrop-filter: blur(30px);
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.8);
        }
        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
          margin-top: 3rem;
        }
        .form-group-full {
          grid-column: span 2;
        }
        .form-label {
          display: block;
          font-size: 0.8rem;
          color: rgba(255, 255, 255, 0.6);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 0.5rem;
          font-weight: 600;
        }
        .form-input, .form-select, .form-textarea {
          width: 100%;
          padding: 1rem 1.2rem;
          background: rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 12px;
          color: #ffffff;
          font-size: 0.95rem;
          outline: none;
          transition: border-color 0.3s, background-color 0.3s;
        }
        .form-input:focus, .form-select:focus, .form-textarea:focus {
          border-color: #ffb800;
          background-color: rgba(0, 0, 0, 0.5);
        }
        .form-select {
          cursor: pointer;
        }
        .form-select option {
          background-color: #0c0c12;
          color: #fff;
        }
        .form-textarea {
          min-height: 100px;
          resize: vertical;
        }
        .form-btn-wrapper {
          margin-top: 3rem;
          display: flex;
          justify-content: center;
        }
        .form-submit-btn {
          width: 100%;
          max-width: 400px;
          padding: 1.2rem 2.5rem;
          border-radius: 12px;
          background: linear-gradient(135deg, #ffb800 0%, #d97706 100%);
          color: #000000;
          font-size: 1.1rem;
          font-weight: 800;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .form-submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(245, 158, 11, 0.4);
        }
        .form-success-wrapper {
          text-align: center;
          padding: 3rem 1rem;
        }
        .success-circle {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: rgba(52, 211, 153, 0.1);
          border: 1px solid rgba(52, 211, 153, 0.3);
          color: #34d399;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 2rem;
        }

        /* Integration Badges Display */
        .integrations-bar {
          margin-top: 4rem;
          display: flex;
          justify-content: center;
          gap: 1.5rem;
          flex-wrap: wrap;
          border-top: 1px solid rgba(255,255,255,0.04);
          padding-top: 2rem;
        }
        .integration-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.75rem;
          color: rgba(255, 255, 255, 0.4);
          background: rgba(255, 255, 255, 0.015);
          border: 1px solid rgba(255, 255, 255, 0.04);
          padding: 0.4rem 1rem;
          border-radius: 6px;
        }
        .integration-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #34d399;
        }

        /* Cinematic Closing Section */
        .closing-section {
          background: #000000;
          padding: 10rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          min-height: 90vh;
          position: relative;
        }
        .closing-text-box {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          max-width: 900px;
          margin-bottom: 5rem;
        }
        .closing-phrase {
          font-family: 'Outfit', sans-serif;
          font-size: 2rem;
          font-weight: 300;
          line-height: 1.4;
          opacity: 0.85;
        }
        .closing-phrase-highlight {
          font-size: 2.5rem;
          font-weight: 800;
          color: #ffb800;
          margin-top: 1rem;
        }

        /* Footer Section */
        .premium-footer {
          background: #000000;
          border-top: 1px solid rgba(255, 255, 255, 0.04);
          padding: 4rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 2rem;
        }
        .footer-left {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .footer-tagline {
          font-size: 0.85rem;
          color: rgba(255,255,255,0.4);
          font-weight: 300;
        }
        .footer-right {
          display: flex;
          gap: 2rem;
          align-items: center;
        }
        .admin-link {
          font-size: 0.75rem;
          color: rgba(255, 255, 255, 0.25);
          text-decoration: none;
          background: transparent;
          border: 1px solid rgba(255,255,255,0.06);
          padding: 0.4rem 0.8rem;
          border-radius: 6px;
          cursor: pointer;
          transition: color 0.3s, border-color 0.3s;
        }
        .admin-link:hover {
          color: #ffb800;
          border-color: rgba(245, 158, 11, 0.3);
        }

        /* Cinematic Intro Screen Specific */
        .cinematic-intro-bg {
          position: fixed;
          inset: 0;
          background-color: #000000;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 2rem;
        }
        .cinematic-text-wrapper {
          position: relative;
          width: 100%;
          height: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .cinematic-phrase {
          position: absolute;
          font-family: 'Outfit', sans-serif;
          text-align: center;
          width: 100%;
          max-width: 900px;
          line-height: 1.3;
          opacity: 0;
          transform: translateY(10px);
          transition: opacity 1s cubic-bezier(0.4, 0, 0.2, 1), transform 1s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .cinematic-phrase.fade-in {
          opacity: 1;
          transform: translateY(0);
        }
        .cinematic-phrase.fade-out {
          opacity: 0;
          transform: translateY(-10px);
        }
        .skip-intro-btn {
          position: absolute;
          bottom: 4rem;
          background: transparent;
          border: none;
          color: rgba(255,255,255,0.4);
          font-size: 0.85rem;
          cursor: pointer;
          letter-spacing: 0.05em;
          transition: color 0.3s;
        }
        .skip-intro-btn:hover {
          color: #ffb800;
        }

        /* Responsive adaptations */
        @media (max-width: 768px) {
          .premium-header {
            padding: 0 1.5rem;
          }
          .header-nav {
            display: none;
          }
          .hero-title {
            font-size: 2.6rem;
          }
          .hero-subtitle {
            font-size: 1rem;
          }
          .scroll-word {
            font-size: 2rem;
          }
          .scroll-question {
            font-size: 1.4rem;
          }
          .value-section {
            padding: 6rem 1.5rem;
          }
          .section-title {
            font-size: 2rem;
          }
          .portfolio-section {
            padding: 6rem 1.5rem;
          }
          .experiences-section {
            padding: 6rem 1.5rem;
          }
          .instagram-section {
            padding: 6rem 1.5rem;
          }
          .form-section {
            padding: 6rem 1.5rem;
          }
          .form-card {
            padding: 2rem 1.5rem;
          }
          .form-grid {
            grid-template-columns: 1fr;
          }
          .form-group-full {
            grid-column: span 1;
          }
          .closing-phrase {
            font-size: 1.3rem;
          }
          .closing-phrase-highlight {
            font-size: 1.6rem;
          }
          .premium-footer {
            padding: 3rem 1.5rem;
            flex-direction: column;
            text-align: center;
          }
        }
      `}),a.jsxs("header",{className:"premium-header",children:[a.jsx("div",{className:"header-logo",onClick:()=>window.scrollTo({top:0,behavior:"smooth"}),children:"BRA"}),a.jsxs("nav",{className:"header-nav",children:[a.jsx("button",{className:"nav-link-item",onClick:()=>d(P),children:"Experiências"}),a.jsx("button",{className:"nav-link-item",onClick:()=>d(j),children:"Qualificação"})]}),a.jsx("button",{className:"header-cta",onClick:()=>d(j),children:"Diagnóstico Gratuito"})]}),a.jsxs("section",{className:"hero-section",children:[a.jsxs("div",{className:"hero-badge",children:[a.jsx(Mr,{size:14,style:{color:"#ffb800"}}),a.jsx("span",{children:"Comunicação Inteligente para Grandes Marcas"})]}),a.jsxs("h1",{className:"hero-title",children:["SUA MARCA NÃO PRECISA APENAS SER VISTA.",a.jsx("br",{}),a.jsx("span",{children:"ELA PRECISA SER LEMBRADA."})]}),a.jsx("p",{className:"hero-subtitle",children:"Existe uma enorme diferença entre ser visto e ser desejado. Nós construímos marcas, experiências e histórias capazes de aumentar a percepção de valor do seu negócio através da comunicação inteligente."}),a.jsxs("div",{className:"hero-buttons",children:[a.jsxs("button",{className:"btn-premium",onClick:()=>d(j),children:["SOLICITAR DIAGNÓSTICO GRATUITO",a.jsx(Le,{size:18})]}),a.jsx("button",{className:"btn-secondary",onClick:()=>d(P),children:"CONHECER NOSSA EXPERIÊNCIA"})]})]}),a.jsx("section",{className:"scroll-reveal-section",ref:N,children:a.jsxs("div",{className:"scroll-word-grid",children:[a.jsx("span",{className:`scroll-word ${g>=0?"active":""}`,children:"CONFIANÇA"}),a.jsx("span",{className:`scroll-word ${g>=1?"active":""}`,children:"AUTORIDADE"}),a.jsx("span",{className:`scroll-word ${g>=2?"active":""}`,children:"SOFISTICAÇÃO"}),a.jsx("span",{className:`scroll-word ${g>=3?"active":""}`,children:"CONEXÃO"}),a.jsx("span",{className:`scroll-word ${g>=4?"active":""}`,children:"DESEJO"}),a.jsx("span",{className:`scroll-word ${g>=5?"active":""}`,children:"LEMBRANÇA"}),a.jsx("h3",{className:`scroll-question ${g>=6?"active":""}`,children:"SUA MARCA COMUNICA TUDO ISSO?"})]})}),a.jsxs("section",{className:"value-section",children:[a.jsxs("div",{className:"section-header",children:[a.jsx("span",{className:"section-tag",children:"Posicionamento estratégico"}),a.jsx("h2",{className:"section-title",children:"NÃO CRIAMOS CONTEÚDOS. CRIAMOS PERCEPÇÃO DE VALOR."})]}),a.jsxs("div",{className:"value-grid",children:[a.jsxs("div",{className:"premium-card",children:[a.jsx("div",{className:"card-icon-wrapper",children:a.jsx(ip,{size:24})}),a.jsx("h3",{className:"card-title",children:"Estratégia"}),a.jsx("p",{className:"card-desc",children:"Delineamos o posicionamento ideal e as narrativas fundamentais para elevar a marca perante o mercado e se diferenciar."})]}),a.jsxs("div",{className:"premium-card",children:[a.jsx("div",{className:"card-icon-wrapper",children:a.jsx(sp,{size:24})}),a.jsx("h3",{className:"card-title",children:"Comunicação Inteligente"}),a.jsx("p",{className:"card-desc",children:"Diálogos estrategicamente desenhados que ressoam clareza, sofisticação e os valores centrais do negócio."})]}),a.jsxs("div",{className:"premium-card",children:[a.jsx("div",{className:"card-icon-wrapper",children:a.jsx(Sc,{size:24})}),a.jsx("h3",{className:"card-title",children:"Produção Audiovisual"}),a.jsx("p",{className:"card-desc",children:"Produções cinematográficas premium que envolvem e geram desejo, convertendo a atenção do espectador em conexão duradoura."})]}),a.jsxs("div",{className:"premium-card",children:[a.jsx("div",{className:"card-icon-wrapper",children:a.jsx(lp,{size:24})}),a.jsx("h3",{className:"card-title",children:"Inteligência Artificial"}),a.jsx("p",{className:"card-desc",children:"Implementação de fluxos autônomos de captação e análise de mercado para acelerar a entrega estratégica."})]}),a.jsxs("div",{className:"premium-card",children:[a.jsx("div",{className:"card-icon-wrapper",children:a.jsx(np,{size:24})}),a.jsx("h3",{className:"card-title",children:"Fotografia Premium"}),a.jsx("p",{className:"card-desc",children:"Retratos corporativos e ensaios artísticos executados para construir e demonstrar inquestionável autoridade visual."})]}),a.jsxs("div",{className:"premium-card",children:[a.jsx("div",{className:"card-icon-wrapper",children:a.jsx(Mr,{size:24})}),a.jsx("h3",{className:"card-title",children:"Direção Criativa"}),a.jsx("p",{className:"card-desc",children:"Cuidado milimétrico em cada detalhe de design, iluminação e enquadramento para garantir a elegância corporativa."})]}),a.jsxs("div",{className:"premium-card",children:[a.jsx("div",{className:"card-icon-wrapper",children:a.jsx(vp,{size:24})}),a.jsx("h3",{className:"card-title",children:"Experiências Exclusivas"}),a.jsx("p",{className:"card-desc",children:"Design de pontos de contato singulares que geram uma sensação de privilégio e sofisticação desde o primeiro contato."})]}),a.jsxs("div",{className:"premium-card",children:[a.jsx("div",{className:"card-icon-wrapper",children:a.jsx(pp,{size:24})}),a.jsx("h3",{className:"card-title",children:"Conselho de Marca"}),a.jsx("p",{className:"card-desc",children:"Estruturação e blindagem da imagem da empresa, elevando o valor percebido intangível de suas marcas."})]})]})]}),a.jsxs("section",{className:"portfolio-section",children:[a.jsxs("div",{className:"section-header",children:[a.jsx("span",{className:"section-tag",children:"Apresentação e Desempenho"}),a.jsx("h2",{className:"section-title",children:"RESULTADOS."})]}),a.jsxs("div",{className:"portfolio-grid",children:[a.jsxs("a",{href:"https://www.instagram.com/braproducoes/",target:"_blank",rel:"noopener noreferrer",className:"portfolio-item",style:{textDecoration:"none"},children:[a.jsx("div",{className:"portfolio-visual-mock"}),a.jsx("div",{className:"portfolio-bg-gradient"}),a.jsx("h3",{className:"portfolio-tagline",children:"UMA MARCA NÃO CRESCE APENAS PORQUE É BOA. ELA CRESCE PORQUE AS PESSOAS SE LEMBRAM DELA."}),a.jsxs("div",{className:"portfolio-footer",children:[a.jsxs("div",{className:"portfolio-meta",children:[a.jsx(Nr,{size:12}),a.jsx("span",{children:"Posicionamento de Autoridade"})]}),a.jsxs("div",{className:"portfolio-action",children:[a.jsx("span",{children:"Ver Case"}),a.jsx(Le,{size:14})]})]})]}),a.jsxs("a",{href:"https://www.instagram.com/braproducoes/",target:"_blank",rel:"noopener noreferrer",className:"portfolio-item",style:{textDecoration:"none"},children:[a.jsx("div",{className:"portfolio-visual-mock",style:{background:"radial-gradient(circle at 50% 50%, rgba(16,185,129,0.15) 0%, transparent 70%)"}}),a.jsx("div",{className:"portfolio-bg-gradient"}),a.jsx("h3",{className:"portfolio-tagline",children:"UMA EXPERIÊNCIA COMEÇA MUITO ANTES DO PRIMEIRO CONTATO. ELA COMEÇA NA FORMA COMO SUA MARCA É PERCEBIDA."}),a.jsxs("div",{className:"portfolio-footer",children:[a.jsxs("div",{className:"portfolio-meta",children:[a.jsx(Nr,{size:12}),a.jsx("span",{children:"Branding Cinematográfico"})]}),a.jsxs("div",{className:"portfolio-action",children:[a.jsx("span",{children:"Ver Case"}),a.jsx(Le,{size:14})]})]})]}),a.jsxs("a",{href:"https://www.instagram.com/braproducoes/",target:"_blank",rel:"noopener noreferrer",className:"portfolio-item",style:{textDecoration:"none"},children:[a.jsx("div",{className:"portfolio-visual-mock",style:{background:"radial-gradient(circle at 20% 20%, rgba(245,158,11,0.18) 0%, transparent 60%)"}}),a.jsx("div",{className:"portfolio-bg-gradient"}),a.jsx("h3",{className:"portfolio-tagline",children:"AS MELHORES HISTÓRIAS MERECEM SER CONTADAS."}),a.jsxs("div",{className:"portfolio-footer",children:[a.jsxs("div",{className:"portfolio-meta",children:[a.jsx(Nr,{size:12}),a.jsx("span",{children:"Narrativas Corporativas"})]}),a.jsxs("div",{className:"portfolio-action",children:[a.jsx("span",{children:"Ver Case"}),a.jsx(Le,{size:14})]})]})]})]})]}),a.jsxs("section",{className:"experiences-section",ref:P,children:[a.jsxs("div",{className:"section-header",children:[a.jsx("span",{className:"section-tag",children:"Portfólio de Soluções"}),a.jsx("h2",{className:"section-title",children:"EXPERIÊNCIAS BRA"})]}),a.jsxs("div",{className:"experience-grid",children:[a.jsxs("div",{className:"experience-card",children:[a.jsx("h3",{className:"exp-title",children:"BRA ONE"}),a.jsx("p",{className:"exp-target",children:"Para empresas iniciando seu posicionamento estratégico."}),a.jsx("div",{className:"exp-features",children:["Estratégia","Produção Premium","Direção Criativa","Comunicação Inteligente","Experiência Personalizada"].map((c,m)=>a.jsxs("div",{className:"exp-feature-item",children:[a.jsx("span",{className:"exp-check",children:a.jsx(Sn,{size:14})}),a.jsx("span",{children:c})]},m))}),a.jsx("button",{className:"exp-btn",onClick:()=>{l(c=>({...c,experience:"BRA ONE"})),d(j)},children:"Selecionar Experiência"})]}),a.jsxs("div",{className:"experience-card",children:[a.jsx("h3",{className:"exp-title",children:"BRA AUTHORITY"}),a.jsx("p",{className:"exp-target",children:"Para empresas em crescimento que buscam consolidação."}),a.jsx("div",{className:"exp-features",children:["Estratégia","Produção Premium","Direção Criativa","Comunicação Inteligente","Experiência Personalizada"].map((c,m)=>a.jsxs("div",{className:"exp-feature-item",children:[a.jsx("span",{className:"exp-check",children:a.jsx(Sn,{size:14})}),a.jsx("span",{children:c})]},m))}),a.jsx("button",{className:"exp-btn",onClick:()=>{l(c=>({...c,experience:"BRA AUTHORITY"})),d(j)},children:"Selecionar Experiência"})]}),a.jsxs("div",{className:"experience-card",style:{borderColor:"rgba(245, 158, 11, 0.3)"},children:[a.jsx("span",{className:"exp-badge",children:"Desejado"}),a.jsx("h3",{className:"exp-title",children:"BRA PREMIUM"}),a.jsx("p",{className:"exp-target",children:"Para empresas de alto padrão que dominam seus nichos."}),a.jsx("div",{className:"exp-features",children:["Estratégia","Produção Premium","Direção Criativa","Comunicação Inteligente","Experiência Personalizada"].map((c,m)=>a.jsxs("div",{className:"exp-feature-item",children:[a.jsx("span",{className:"exp-check",children:a.jsx(Sn,{size:14})}),a.jsx("span",{children:c})]},m))}),a.jsx("button",{className:"exp-btn",style:{background:"#ffb800",color:"#000000",borderColor:"#ffb800"},onClick:()=>{l(c=>({...c,experience:"BRA PREMIUM"})),d(j)},children:"Selecionar Experiência"})]}),a.jsxs("div",{className:"experience-card",children:[a.jsx("h3",{className:"exp-title",children:"BRA SIGNATURE"}),a.jsx("p",{className:"exp-target",children:"Para contratos mensais recorrentes de posicionamento contínuo."}),a.jsx("div",{className:"exp-features",children:["Estratégia","Produção Premium","Direção Criativa","Comunicação Inteligente","Experiência Personalizada"].map((c,m)=>a.jsxs("div",{className:"exp-feature-item",children:[a.jsx("span",{className:"exp-check",children:a.jsx(Sn,{size:14})}),a.jsx("span",{children:c})]},m))}),a.jsx("button",{className:"exp-btn",onClick:()=>{l(c=>({...c,experience:"BRA SIGNATURE"})),d(j)},children:"Selecionar Experiência"})]})]})]}),a.jsxs("section",{className:"instagram-section",children:[a.jsxs("div",{className:"section-header",children:[a.jsx("span",{className:"section-tag",children:"VITRINE DE AUTORIDADE VISUAL"}),a.jsx("h2",{className:"section-title",children:"SHOWCASE PREMIUM BRA"})]}),a.jsx("div",{className:"insta-grid",children:v.map(c=>{let m={};const w=c.media_url||c.url||"",h=c.media_type||c.type||"video_mp4";return w.startsWith("http")?m={backgroundImage:`url(${w})`,backgroundSize:"cover",backgroundPosition:"center"}:w==="gradient-1"||h==="gradient_dark"?m={background:"linear-gradient(135deg, #09090e 0%, #1f1f2e 100%)"}:w==="gradient-2"||h==="gradient_emerald"?m={background:"linear-gradient(135deg, rgba(16,185,129,0.12) 0%, rgba(245,158,11,0.12) 100%)"}:w==="gradient-3"||h==="gradient_purple"?m={background:"linear-gradient(135deg, #050508 0%, #101018 100%)"}:w==="gradient-4"||h==="gradient_pink"?m={background:"linear-gradient(135deg, rgba(236,72,153,0.12) 0%, rgba(139,92,246,0.12) 100%)"}:m={background:"linear-gradient(135deg, #050508 0%, #1a1a24 100%)"},a.jsx("div",{className:"insta-card",style:{textDecoration:"none",cursor:"pointer"},onClick:()=>{w.startsWith("http")?window.open(w,"_blank"):d(j)},children:a.jsxs("div",{className:"insta-visual",style:m,children:[h==="video_mp4"&&w.endsWith(".mp4")&&a.jsx("video",{src:w,autoPlay:!0,loop:!0,muted:!0,playsInline:!0,loading:"lazy",style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}}),a.jsxs("div",{className:"insta-header",style:{zIndex:2},children:[a.jsx("div",{className:"insta-logo-small",children:a.jsx(Mr,{size:14})}),a.jsx("span",{className:"insta-reels-tag",children:c.category||c.type||"BRA PRODUÇÕES"})]}),a.jsx("div",{className:"insta-overlay-center",style:{zIndex:3},children:a.jsx(Nr,{size:20})}),a.jsxs("div",{className:"insta-footer",style:{zIndex:2},children:[a.jsx("h4",{style:{fontFamily:"var(--font-title)",fontSize:"1.05rem",fontWeight:"800",color:"#ffffff",marginBottom:"0.3rem"},children:c.title||"Produção Audiovisual BRA"}),a.jsx("p",{className:"insta-caption",style:{display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"},children:c.caption||c.description}),a.jsxs("div",{className:"insta-metrics",children:[a.jsxs("div",{className:"insta-metric-item",children:[a.jsx(xc,{size:12}),a.jsx("span",{children:typeof c.views=="number"?`${(c.views/1e3).toFixed(1)}K`:c.views||"25.4K"})]}),a.jsxs("div",{className:"insta-metric-item",children:[a.jsx(op,{size:12}),a.jsx("span",{children:typeof c.likes=="number"?`${(c.likes/1e3).toFixed(1)}K`:c.likes||"2.1K"})]})]})]})]})},c.id)})})]}),a.jsxs("section",{className:"form-section",ref:j,children:[a.jsxs("div",{className:"section-header",children:[a.jsx("span",{className:"section-tag",children:"AQUISIÇÃO E AVALIAÇÃO"}),a.jsx("h2",{className:"section-title",children:"SOLICITE SEU DIAGNÓSTICO GRATUITO"})]}),a.jsxs("div",{className:"form-card",children:[u?a.jsxs("div",{className:"form-success-wrapper",children:[a.jsx("div",{className:"success-circle",children:a.jsx(Sn,{size:40})}),a.jsx("h3",{style:{fontSize:"2rem",marginBottom:"1rem",fontFamily:"var(--font-title)"},children:"Qualificação Registrada"}),a.jsx("p",{style:{color:"rgba(255,255,255,0.7)",marginBottom:"2rem"},children:"Suas informações de marca foram encaminhadas para nossa mesa de estratégia. Redirecionando para nossa linha direta..."}),a.jsx("button",{className:"btn-premium",style:{margin:"0 auto"},onClick:()=>{window.open(`https://wa.me/5527992770009?text=${encodeURIComponent("Olá BRA, preenchi a ficha de qualificação no site. Aguardo o retorno do meu diagnóstico.")}`,"_blank")},children:"Conversar no WhatsApp"})]}):a.jsxs("form",{onSubmit:f,children:[a.jsxs("div",{className:"form-grid",children:[a.jsxs("div",{children:[a.jsx("label",{className:"form-label",children:"Nome Completo *"}),a.jsx("input",{type:"text",className:"form-input",required:!0,placeholder:"Seu nome",value:i.name,onChange:c=>l(m=>({...m,name:c.target.value}))})]}),a.jsxs("div",{children:[a.jsx("label",{className:"form-label",children:"Empresa"}),a.jsx("input",{type:"text",className:"form-input",placeholder:"Nome da empresa",value:i.company,onChange:c=>l(m=>({...m,company:c.target.value}))})]}),a.jsxs("div",{children:[a.jsx("label",{className:"form-label",children:"Segmento de Atuação"}),a.jsx("input",{type:"text",className:"form-input",placeholder:"Ex: Tecnologia, Imobiliário, Saúde",value:i.segment,onChange:c=>l(m=>({...m,segment:c.target.value}))})]}),a.jsxs("div",{children:[a.jsx("label",{className:"form-label",children:"Instagram da Marca"}),a.jsx("input",{type:"text",className:"form-input",placeholder:"@suaempresa",value:i.instagram,onChange:c=>l(m=>({...m,instagram:c.target.value}))})]}),a.jsxs("div",{children:[a.jsx("label",{className:"form-label",children:"WhatsApp Contato *"}),a.jsx("input",{type:"tel",className:"form-input",required:!0,placeholder:"(00) 00000-0000",value:i.whatsapp,onChange:c=>l(m=>({...m,whatsapp:c.target.value}))})]}),a.jsxs("div",{children:[a.jsx("label",{className:"form-label",children:"Faturamento Mensal Estimado"}),a.jsxs("select",{className:"form-select",value:i.revenue,onChange:c=>l(m=>({...m,revenue:c.target.value})),children:[a.jsx("option",{value:"",children:"Selecione a faixa"}),a.jsx("option",{value:"Até R$ 10k",children:"Até R$ 10k"}),a.jsx("option",{value:"R$ 10k a R$ 50k",children:"R$ 10k a R$ 50k"}),a.jsx("option",{value:"R$ 50k a R$ 100k",children:"R$ 50k a R$ 100k"}),a.jsx("option",{value:"R$ 100k a R$ 500k",children:"R$ 100k a R$ 500k"}),a.jsx("option",{value:"Acima de R$ 500k",children:"Acima de R$ 500k"})]})]}),a.jsxs("div",{className:"form-group-full",children:[a.jsx("label",{className:"form-label",children:"Qual Experiência BRA mais combina com seu momento?"}),a.jsxs("select",{className:"form-select",value:i.experience,onChange:c=>l(m=>({...m,experience:c.target.value})),children:[a.jsx("option",{value:"BRA ONE",children:"BRA ONE - Para novos posicionamentos"}),a.jsx("option",{value:"BRA AUTHORITY",children:"BRA AUTHORITY - Para crescimento expressivo"}),a.jsx("option",{value:"BRA PREMIUM",children:"BRA PREMIUM - Para posicionamento de alto luxo"}),a.jsx("option",{value:"BRA SIGNATURE",children:"BRA SIGNATURE - Contrato recorrente mensal"})]})]}),a.jsxs("div",{className:"form-group-full",children:[a.jsx("label",{className:"form-label",children:"Qual seu maior desafio de marca atualmente?"}),a.jsx("textarea",{className:"form-textarea",placeholder:"Descreva suas maiores dores na atração ou posicionamento",value:i.challenge,onChange:c=>l(m=>({...m,challenge:c.target.value}))})]}),a.jsxs("div",{className:"form-group-full",children:[a.jsx("label",{className:"form-label",children:"Qual resultado principal deseja alcançar?"}),a.jsx("textarea",{className:"form-textarea",placeholder:"Qual faturamento ou posicionamento você busca?",value:i.result,onChange:c=>l(m=>({...m,result:c.target.value}))})]})]}),a.jsx("div",{className:"form-btn-wrapper",children:a.jsxs("button",{type:"submit",className:"form-submit-btn",disabled:o,children:[o?"Qualificando Dados...":"SOLICITAR AVALIAÇÃO DE IMAGEM",a.jsx(Ha,{size:18})]})})]}),a.jsxs("div",{className:"integrations-bar",children:[a.jsxs("div",{className:"integration-badge",children:[a.jsx("span",{className:"integration-dot"}),a.jsx("span",{children:"Pixel Meta Ativo"})]}),a.jsxs("div",{className:"integration-badge",children:[a.jsx("span",{className:"integration-dot"}),a.jsx("span",{children:"Google Analytics"})]}),a.jsxs("div",{className:"integration-badge",children:[a.jsx("span",{className:"integration-dot",style:{background:"#3b82f6"}}),a.jsx("span",{children:"Banco de Leads Seguro"})]}),a.jsxs("div",{className:"integration-badge",children:[a.jsx("span",{className:"integration-dot"}),a.jsx("span",{children:"Follow-Up Instantâneo"})]})]})]})]}),a.jsxs("section",{className:"closing-section",children:[a.jsxs("div",{className:"closing-text-box",children:[a.jsx("p",{className:"closing-phrase",children:"EXISTEM EMPRESAS QUE SÃO ESCOLHIDAS PELO PREÇO."}),a.jsx("p",{className:"closing-phrase",children:"EXISTEM EMPRESAS QUE SÃO ESCOLHIDAS ANTES MESMO DO PRIMEIRO ORÇAMENTO."}),a.jsx("p",{className:"closing-phrase closing-phrase-highlight",children:"QUAL DELAS SERÁ A SUA?"})]}),a.jsx("button",{className:"btn-premium",style:{padding:"1.25rem 3rem",fontSize:"1.1rem",letterSpacing:"0.05em"},onClick:()=>d(j),children:"SOLICITAR DIAGNÓSTICO GRATUITO"})]}),a.jsxs("footer",{className:"premium-footer",children:[a.jsxs("div",{className:"footer-left",children:[a.jsx("span",{style:{fontSize:"1.2rem",fontWeight:"900",fontFamily:"var(--font-title)"},children:"BRA"}),a.jsx("p",{className:"footer-tagline",children:"COMUNICAÇÃO INTELIGENTE PARA MARCAS QUE QUEREM SER LEMBRADAS."})]}),a.jsxs("div",{className:"footer-right",children:[a.jsx("a",{href:"https://wa.me/5527992770009",target:"_blank",rel:"noopener noreferrer",className:"admin-link",children:"Contato Direto"}),a.jsxs("span",{style:{fontSize:"0.75rem",color:"rgba(255,255,255,0.2)"},children:["© ",new Date().getFullYear()," BRA Inteligência. Todos os direitos reservados."]})]})]})]})}function yp({onNavigate:e}){return a.jsxs("div",{className:"admin-hub-root",style:{minHeight:"100vh",backgroundColor:"#000000",color:"#ffffff",fontFamily:"'Inter', sans-serif",padding:"3rem 2rem"},children:[a.jsx("style",{children:`
        .admin-hub-container {
          max-width: 1100px;
          margin: 0 auto;
        }
        .admin-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 3.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          padding-bottom: 2rem;
        }
        .admin-logo {
          font-family: 'Outfit', sans-serif;
          font-weight: 900;
          font-size: 2.2rem;
          letter-spacing: 0.15em;
          background: linear-gradient(135deg, #ffffff 0%, #ffb800 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .admin-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 184, 0, 0.1);
          border: 1px solid rgba(255, 184, 0, 0.25);
          color: #ffb800;
          padding: 0.5rem 1.2rem;
          border-radius: 999px;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        .admin-title {
          font-family: 'Outfit', sans-serif;
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 0.5rem;
          letter-spacing: -0.02em;
        }
        .admin-subtitle {
          color: rgba(255, 255, 255, 0.6);
          font-size: 1.05rem;
          margin-bottom: 3rem;
          max-width: 650px;
          font-weight: 300;
        }
        .hub-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-bottom: 4rem;
        }
        .hub-card {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 20px;
          padding: 2rem;
          display: flex;
          flex-direction: column;
          cursor: pointer;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s, box-shadow 0.3s;
          position: relative;
          overflow: hidden;
        }
        .hub-card:hover {
          transform: translateY(-5px);
          border-color: rgba(255, 184, 0, 0.35);
          box-shadow: 0 15px 30px rgba(0, 0, 0, 0.5);
          background: rgba(255, 255, 255, 0.035);
        }
        .card-icon {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          background: rgba(255, 184, 0, 0.1);
          border: 1px solid rgba(255, 184, 0, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffb800;
          margin-bottom: 1.5rem;
          transition: transform 0.3s;
        }
        .hub-card:hover .card-icon {
          transform: scale(1.1);
        }
        .card-title {
          font-family: 'Outfit', sans-serif;
          font-size: 1.3rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          color: #ffffff;
        }
        .card-desc {
          font-size: 0.88rem;
          color: rgba(255, 255, 255, 0.55);
          line-height: 1.5;
          margin-bottom: 1.5rem;
          flex: 1;
        }
        .card-action {
          font-size: 0.85rem;
          font-weight: 700;
          color: #ffb800;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .guide-banner {
          background: linear-gradient(135deg, rgba(255, 184, 0, 0.08) 0%, rgba(52, 211, 153, 0.08) 100%);
          border: 1px solid rgba(255, 184, 0, 0.2);
          border-radius: 24px;
          padding: 2.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 2rem;
        }
        .banner-text {
          max-width: 600px;
        }
        .banner-title {
          font-family: 'Outfit', sans-serif;
          font-size: 1.5rem;
          font-weight: 800;
          margin-bottom: 0.5rem;
          color: #ffffff;
        }
        .banner-desc {
          font-size: 0.95rem;
          color: rgba(255, 255, 255, 0.7);
          line-height: 1.6;
        }
        .btn-guide {
          background: linear-gradient(135deg, #ffb800 0%, #d97706 100%);
          color: #000000;
          border: none;
          padding: 1rem 2rem;
          border-radius: 12px;
          font-weight: 800;
          font-size: 0.95rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .btn-guide:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(251, 191, 36, 0.35);
        }
      `}),a.jsxs("div",{className:"admin-hub-container",children:[a.jsxs("header",{className:"admin-header",children:[a.jsxs("div",{children:[a.jsx("div",{className:"admin-logo",children:"BRA PRODUÇÕES"}),a.jsx("span",{style:{fontSize:"0.8rem",color:"rgba(255,255,255,0.4)",letterSpacing:"0.05em"},children:"MÁQUINA PREMIUM DE AQUISIÇÃO DE CLIENTES"})]}),a.jsxs("div",{className:"admin-badge",children:[a.jsx(fp,{size:16}),a.jsx("span",{children:"Central do Administrador"})]})]}),a.jsx("h1",{className:"admin-title",children:"Painel de Controle Central"}),a.jsx("p",{className:"admin-subtitle",children:"Bem-vindo ao ponto único de gestão do BRA Produções. Acesse todas as funções administrativas de forma simples e intuitiva, sem necessidade de conhecimento técnico."}),a.jsxs("div",{className:"hub-grid",children:[a.jsxs("div",{className:"hub-card",onClick:()=>e("landing"),children:[a.jsx("div",{className:"card-icon",children:a.jsx(ap,{size:24})}),a.jsx("h3",{className:"card-title",children:"Abrir Landing Page"}),a.jsx("p",{className:"card-desc",children:"Visualizar a versão pública oficial da Landing Page com experiência cinematográfica completa."}),a.jsxs("div",{className:"card-action",children:[a.jsx("span",{children:"Acessar Site Público"}),a.jsx(Le,{size:16})]})]}),a.jsxs("div",{className:"hub-card",onClick:()=>e("crm"),children:[a.jsx("div",{className:"card-icon",children:a.jsx(kc,{size:24})}),a.jsx("h3",{className:"card-title",children:"Abrir CRM de Leads"}),a.jsx("p",{className:"card-desc",children:"Gerenciar a lista de clientes potenciais, qualificar contatos e avançar as etapas do funil de vendas."}),a.jsxs("div",{className:"card-action",children:[a.jsx("span",{children:"Gerenciar Clientes"}),a.jsx(Le,{size:16})]})]}),a.jsxs("div",{className:"hub-card",onClick:()=>e("leads"),children:[a.jsx("div",{className:"card-icon",children:a.jsx(Mr,{size:24})}),a.jsx("h3",{className:"card-title",children:"Visualizar Leads Capturados"}),a.jsx("p",{className:"card-desc",children:"Exibir a lista limpa e organizada dos leads recebidos pelo formulário de diagnóstico."}),a.jsxs("div",{className:"card-action",children:[a.jsx("span",{children:"Ver Lista de Leads"}),a.jsx(Le,{size:16})]})]}),a.jsxs("div",{className:"hub-card",onClick:()=>e("database"),children:[a.jsx("div",{className:"card-icon",children:a.jsx(Va,{size:24})}),a.jsx("h3",{className:"card-title",children:"Visualizar Banco de Dados"}),a.jsx("p",{className:"card-desc",children:"Interface simplificada para inspeção dos dados essenciais armazenados, sem jargões."}),a.jsxs("div",{className:"card-action",children:[a.jsx("span",{children:"Inspecionar Dados"}),a.jsx(Le,{size:16})]})]}),a.jsxs("div",{className:"hub-card",onClick:()=>e("test-form"),children:[a.jsx("div",{className:"card-icon",children:a.jsx(Ha,{size:24})}),a.jsx("h3",{className:"card-title",children:"Testar Formulário Inteligente"}),a.jsx("p",{className:"card-desc",children:"Navegar diretamente para a seção de teste do formulário qualificador de diagnóstico gratuito."}),a.jsxs("div",{className:"card-action",children:[a.jsx("span",{children:"Executar Teste"}),a.jsx(Le,{size:16})]})]}),a.jsxs("div",{className:"hub-card",onClick:()=>e("showcase"),children:[a.jsx("div",{className:"card-icon",children:a.jsx(Sc,{size:24})}),a.jsx("h3",{className:"card-title",children:"Vitrine Premium (Showcase)"}),a.jsx("p",{className:"card-desc",children:"Gerenciar a vitrine audiovisual com vídeos MP4, YouTube, Vimeo e imagens HD de alta performance."}),a.jsxs("div",{className:"card-action",children:[a.jsx("span",{children:"Gerenciar Mídias"}),a.jsx(Le,{size:16})]})]}),a.jsxs("div",{className:"hub-card",onClick:()=>e("settings"),children:[a.jsx("div",{className:"card-icon",children:a.jsx(dp,{size:24})}),a.jsx("h3",{className:"card-title",children:"Configurações do Projeto"}),a.jsx("p",{className:"card-desc",children:"Acessar dados de contato (WhatsApp, redes) e parâmetros de integração ativas."}),a.jsxs("div",{className:"card-action",children:[a.jsx("span",{children:"Ver Configurações"}),a.jsx(Le,{size:16})]})]})]}),a.jsxs("div",{className:"guide-banner",children:[a.jsxs("div",{className:"banner-text",children:[a.jsx("h3",{className:"banner-title",children:"Dúvidas sobre como operar o sistema?"}),a.jsx("p",{className:"banner-desc",children:"Acesse o Guia Visual Didático simplificado. Aprenda sem jargões como funciona o CRM, como os leads são armazenados e como publicar o site futuramente."})]}),a.jsxs("button",{className:"btn-guide",onClick:()=>e("guide"),children:[a.jsx(tp,{size:18}),a.jsx("span",{children:"ABRIR GUIA DIDÁTICO"})]})]})]})]})}function jn({viewMode:e="crm",onBack:t}){const[n,r]=O.useState([]),[i,l]=O.useState([]),[o,s]=O.useState(""),[u,p]=O.useState("all"),[g,y]=O.useState(null),[v,S]=O.useState(!1),[N,j]=O.useState(null),[P,f]=O.useState({id:"",title:"",category:"Branding Cinematográfico",media_type:"video_mp4",media_url:"",poster_url:"",caption:"",views:"10K",likes:"1.2K"});O.useEffect(()=>{(async()=>{try{const x=await be.getLeads();if(x&&x.length>0)r(x);else{const C=[{id:"lead-1",name:"Carlos Eduardo",company:"Grupo Vanguarda Imóveis",segment:"Imobiliário de Alto Padrão",instagram:"@vanguardaimoveis",whatsapp:"27999991122",revenue:"R$ 100k a R$ 500k",experience:"BRA PREMIUM",challenge:"Aumentar a percepção de valor dos empreendimentos de luxo.",result:"Diferenciação completa perante a concorrência.",status:"qualified",created_at:new Date().toISOString()},{id:"lead-2",name:"Fernanda Lima",company:"Lumière Clínica Estética",segment:"Saúde & Estética",instagram:"@lumiereestetica",whatsapp:"27998883344",revenue:"R$ 50k a R$ 100k",experience:"BRA AUTHORITY",challenge:"Atrair clientes dispostos a pagar pelo valor do serviço e não pelo preço.",result:"Posicionamento de autoridade e sofisticação visual.",status:"contacted",created_at:new Date(Date.now()-864e5).toISOString()}];r(C)}}catch(x){console.error("Error loading leads:",x)}try{const x=await be.getShowcaseFeed();l(x||[])}catch(x){console.error("Error loading showcase:",x)}})()},[]);const d=async(h,x)=>{r(C=>C.map(b=>b.id===h?{...b,status:x}:b)),await be.updateLeadStatus(h,x)},c=async h=>{if(h.preventDefault(),!P.title||!P.media_url){alert("Título e URL da Mídia são obrigatórios.");return}const x={...P,id:P.id||"showcase_"+Date.now(),created_at:P.created_at||new Date().toISOString()},C=await be.saveShowcaseItem(x);l(C),S(!1),j(null),f({id:"",title:"",category:"Branding Cinematográfico",media_type:"video_mp4",media_url:"",poster_url:"",caption:"",views:"10K",likes:"1.2K"})},m=async h=>{if(confirm("Deseja realmente remover esta mídia da Vitrine Premium?")){const x=await be.deleteShowcaseItem(h);l(x)}},w=n.filter(h=>{const x=h.name.toLowerCase().includes(o.toLowerCase())||h.company.toLowerCase().includes(o.toLowerCase())||h.instagram.toLowerCase().includes(o.toLowerCase()),C=u==="all"||h.status===u;return x&&C});return a.jsxs("div",{className:"crm-root",style:{minHeight:"100vh",backgroundColor:"#000000",color:"#ffffff",fontFamily:"'Inter', sans-serif",padding:"3rem 2rem"},children:[a.jsx("style",{children:`
        .crm-container {
          max-width: 1100px;
          margin: 0 auto;
        }
        .top-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 2.5rem;
        }
        .btn-back {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #ffffff;
          padding: 0.6rem 1.2rem;
          border-radius: 10px;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: background 0.2s;
        }
        .btn-back:hover {
          background: rgba(255, 255, 255, 0.1);
        }
        .crm-title-box {
          margin-bottom: 3rem;
        }
        .crm-title {
          font-family: 'Outfit', sans-serif;
          font-size: 2.2rem;
          font-weight: 800;
          letter-spacing: -0.02em;
        }
        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1.5rem;
          margin-bottom: 3rem;
        }
        .metric-card {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 16px;
          padding: 1.5rem;
        }
        .metric-label {
          font-size: 0.75rem;
          color: rgba(255, 255, 255, 0.5);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-bottom: 0.5rem;
          display: block;
        }
        .metric-value {
          font-family: 'Outfit', sans-serif;
          font-size: 2rem;
          font-weight: 800;
          color: #ffb800;
        }
        .controls-bar {
          display: flex;
          gap: 1rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }
        .search-box {
          flex: 1;
          min-width: 250px;
          position: relative;
        }
        .search-input {
          width: 100%;
          padding: 0.8rem 1rem 0.8rem 2.8rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 10px;
          color: #fff;
          outline: none;
        }
        .search-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: rgba(255, 255, 255, 0.4);
        }
        .filter-select {
          padding: 0.8rem 1.2rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 10px;
          color: #fff;
          outline: none;
          cursor: pointer;
        }
        .leads-table-wrapper {
          background: rgba(255, 255, 255, 0.015);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 20px;
          overflow: hidden;
        }
        .leads-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }
        .leads-table th {
          background: rgba(255, 255, 255, 0.03);
          padding: 1.2rem 1.5rem;
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: rgba(255, 255, 255, 0.5);
          font-weight: 600;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }
        .leads-table td {
          padding: 1.2rem 1.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.04);
          font-size: 0.9rem;
        }
        .btn-action-icon {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          color: #fff;
          width: 34px;
          height: 34px;
          border-radius: 8px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          margin-right: 8px;
          transition: background 0.2s;
        }
        .btn-action-icon:hover { background: rgba(255,184,0,0.2); color: #ffb800; }
        .btn-action-wa { background: rgba(34, 197, 94, 0.15); color: #4ade80; border-color: rgba(34, 197, 94, 0.3); }
        .btn-action-wa:hover { background: rgba(34, 197, 94, 0.3); }

        .showcase-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-top: 1.5rem;
        }
        .showcase-admin-card {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px;
          padding: 1.5rem;
          position: relative;
        }
        .showcase-type-badge {
          background: rgba(255,184,0,0.15);
          color: #ffb800;
          padding: 0.3rem 0.6rem;
          border-radius: 6px;
          font-size: 0.75rem;
          font-weight: 700;
          display: inline-block;
          margin-bottom: 0.8rem;
        }
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.85);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          z-index: 1000;
        }
        .modal-card {
          background: #09090e;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 24px;
          max-width: 600px;
          width: 100%;
          padding: 2.5rem;
          position: relative;
        }
        .modal-close {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          background: none;
          border: none;
          color: rgba(255,255,255,0.5);
          cursor: pointer;
        }
        .detail-row {
          margin-bottom: 1.2rem;
        }
        .detail-label {
          font-size: 0.75rem;
          color: rgba(255,255,255,0.4);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 0.3rem;
          display: block;
        }
        .detail-value {
          font-size: 1rem;
          color: #ffffff;
        }
        .form-input-admin {
          width: 100%;
          padding: 0.75rem 1rem;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 8px;
          color: #fff;
          margin-bottom: 1rem;
          outline: none;
        }
      `}),a.jsxs("div",{className:"crm-container",children:[a.jsxs("div",{className:"top-nav",children:[a.jsxs("button",{className:"btn-back",onClick:t,children:[a.jsx(yc,{size:16}),a.jsx("span",{children:"Voltar ao Painel Central"})]}),a.jsx("span",{style:{fontSize:"0.8rem",color:"rgba(255,255,255,0.4)",display:"flex",alignItems:"center",gap:"6px"},children:G.isConfigured()?a.jsxs("span",{style:{color:"#34d399",display:"flex",alignItems:"center",gap:"4px"},children:[a.jsx(Va,{size:14})," Supabase PostgreSQL Ativo"]}):a.jsx("span",{children:"Modo Standalone (Armazenamento Local)"})})]}),a.jsxs("div",{className:"crm-title-box",children:[a.jsx("h1",{className:"crm-title",children:e==="database"?"🗄️ Visualizador de Banco de Dados":e==="settings"?"⚙️ Configurações do Projeto":e==="showcase"?"🎬 Gestão da Vitrine Premium (Showcase)":"💼 Gestão de Leads (CRM)"}),a.jsx("p",{style:{color:"rgba(255,255,255,0.6)",marginTop:"0.5rem",fontWeight:300},children:e==="database"?"Inspeção direta dos registros de qualificações sem linguagem técnica.":e==="settings"?"Visualização dos parâmetros de contato e conexões ativas da marca BRA.":e==="showcase"?"Adicione, edite ou altere mídias estáticas (MP4, YouTube, Vimeo, Imagens, GIFs) exibidas na Landing Page.":"Gerencie os clientes potenciais qualificados da BRA e avance as fases do funil."})]}),e==="settings"&&a.jsxs("div",{style:{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.06)",borderRadius:"20px",padding:"2.5rem"},children:[a.jsx("h3",{style:{fontFamily:"Outfit",fontSize:"1.4rem",marginBottom:"1.5rem",color:"#ffb800"},children:"Dados Oficiais da Marca"}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"Domínio Oficial:"}),a.jsx("span",{className:"detail-value",children:"braproducoes.com.br"})]}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"WhatsApp de Atendimento:"}),a.jsx("span",{className:"detail-value",children:"+55 (27) 99277-0009"})]}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"Instagram Oficial:"}),a.jsx("span",{className:"detail-value",children:"https://www.instagram.com/braproducoes/"})]}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"Banco de Dados Cloud:"}),a.jsx("span",{className:"detail-value",style:{color:G.isConfigured()?"#34d399":"#fbbf24"},children:G.isConfigured()?"Conectado (Supabase PostgreSQL)":"Modo Local (Configuração via .env)"})]}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"Hospedagem & CDN:"}),a.jsx("span",{className:"detail-value",children:"Vercel Edge Network"})]})]}),e==="showcase"&&a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"2rem"},children:[a.jsxs("h2",{style:{fontFamily:"Outfit",fontSize:"1.4rem"},children:["Itens da Vitrine Ativos (",i.length,")"]}),a.jsxs("button",{className:"btn-back",style:{background:"#ffb800",color:"#000",borderColor:"#ffb800",fontWeight:"800"},onClick:()=>{j(null),f({id:"showcase_"+Date.now(),title:"",category:"Branding Cinematográfico",media_type:"video_mp4",media_url:"",poster_url:"",caption:"",views:"15K",likes:"1.5K"}),S(!0)},children:[a.jsx(up,{size:16}),a.jsx("span",{children:"Adicionar Nova Mídia"})]})]}),a.jsx("div",{className:"showcase-grid",children:i.map(h=>{var x;return a.jsxs("div",{className:"showcase-admin-card",children:[a.jsx("span",{className:"showcase-type-badge",children:h.media_type||h.type||"Mídia BRA"}),a.jsx("h4",{style:{fontFamily:"Outfit",fontSize:"1.1rem",marginBottom:"0.4rem"},children:h.title||((x=h.caption)==null?void 0:x.slice(0,40))||"Sem título"}),a.jsx("p",{style:{fontSize:"0.82rem",color:"rgba(255,255,255,0.6)",marginBottom:"1rem"},children:h.category||"Solução Audiovisual"}),a.jsxs("div",{style:{fontSize:"0.75rem",color:"rgba(255,255,255,0.4)",wordBreak:"break-all",marginBottom:"1.2rem"},children:["URL: ",h.media_url||h.url||"Interna"]}),a.jsxs("div",{style:{display:"flex",gap:"8px"},children:[a.jsx("button",{className:"btn-action-icon",onClick:()=>{j(h),f({id:h.id,title:h.title||"",category:h.category||"Branding Cinematográfico",media_type:h.media_type||"video_mp4",media_url:h.media_url||"",poster_url:h.poster_url||"",caption:h.caption||"",views:h.views||"10K",likes:h.likes||"1K"}),S(!0)},children:a.jsx(mp,{size:14})}),a.jsx("button",{className:"btn-action-icon",style:{color:"#f87171"},onClick:()=>m(h.id),children:a.jsx(hp,{size:14})})]})]},h.id)})})]}),(e==="crm"||e==="database")&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"metrics-grid",children:[a.jsxs("div",{className:"metric-card",children:[a.jsx("span",{className:"metric-label",children:"Total de Leads"}),a.jsx("div",{className:"metric-value",children:n.length})]}),a.jsxs("div",{className:"metric-card",children:[a.jsx("span",{className:"metric-label",children:"Qualificados"}),a.jsx("div",{className:"metric-value",style:{color:"#34d399"},children:n.filter(h=>h.status==="qualified"||h.status==="proposal").length})]}),a.jsxs("div",{className:"metric-card",children:[a.jsx("span",{className:"metric-label",children:"Experiência Top"}),a.jsx("div",{className:"metric-value",style:{fontSize:"1.4rem",paddingTop:"0.4rem"},children:"BRA PREMIUM"})]}),a.jsxs("div",{className:"metric-card",children:[a.jsx("span",{className:"metric-label",children:"Faturamento Médio"}),a.jsx("div",{className:"metric-value",style:{fontSize:"1.4rem",paddingTop:"0.4rem",color:"#60a5fa"},children:"R$ 100k+"})]})]}),a.jsxs("div",{className:"controls-bar",children:[a.jsxs("div",{className:"search-box",children:[a.jsx(cp,{size:16,className:"search-icon"}),a.jsx("input",{type:"text",className:"search-input",placeholder:"Buscar por nome, empresa ou instagram...",value:o,onChange:h=>s(h.target.value)})]}),a.jsxs("select",{className:"filter-select",value:u,onChange:h=>p(h.target.value),children:[a.jsx("option",{value:"all",children:"Todas as Fases"}),a.jsx("option",{value:"new",children:"Novo Lead"}),a.jsx("option",{value:"contacted",children:"Em Contato"}),a.jsx("option",{value:"qualified",children:"Qualificado"}),a.jsx("option",{value:"proposal",children:"Proposta Enviada"}),a.jsx("option",{value:"closed",children:"Fechado"}),a.jsx("option",{value:"lost",children:"Perdido"})]})]}),a.jsx("div",{className:"leads-table-wrapper",children:a.jsxs("table",{className:"leads-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Cliente / Empresa"}),a.jsx("th",{children:"Instagram"}),a.jsx("th",{children:"Faturamento"}),a.jsx("th",{children:"Experiência"}),a.jsx("th",{children:"Status no Funil"}),a.jsx("th",{children:"Ações"})]})}),a.jsx("tbody",{children:w.map(h=>a.jsxs("tr",{children:[a.jsxs("td",{children:[a.jsx("div",{style:{fontWeight:"700",color:"#fff"},children:h.name}),a.jsx("div",{style:{fontSize:"0.8rem",color:"rgba(255,255,255,0.5)"},children:h.company||"Pessoa Física"})]}),a.jsx("td",{style:{color:"#ffb800"},children:h.instagram||"N/A"}),a.jsx("td",{children:h.revenue||"Não informado"}),a.jsx("td",{children:a.jsx("span",{style:{fontSize:"0.8rem",fontWeight:"700",color:"#34d399"},children:h.experience||"BRA ONE"})}),a.jsx("td",{children:a.jsxs("select",{className:"filter-select",style:{padding:"0.3rem 0.6rem",fontSize:"0.8rem"},value:h.status||"new",onChange:x=>d(h.id,x.target.value),children:[a.jsx("option",{value:"new",children:"Novo Lead"}),a.jsx("option",{value:"contacted",children:"Em Contato"}),a.jsx("option",{value:"qualified",children:"Qualificado"}),a.jsx("option",{value:"proposal",children:"Proposta Enviada"}),a.jsx("option",{value:"closed",children:"Fechado"}),a.jsx("option",{value:"lost",children:"Perdido"})]})}),a.jsxs("td",{children:[a.jsx("button",{className:"btn-action-icon",onClick:()=>y(h),title:"Ver Ficha",children:a.jsx(xc,{size:16})}),a.jsx("button",{className:"btn-action-icon btn-action-wa",onClick:()=>{const x=`Olá ${h.name}, sou da BRA Produções. Recebemos sua qualificação para a ${h.company||h.name} referente à experiência ${h.experience||"BRA"}.`;window.open(`https://wa.me/55${(h.whatsapp||"").replace(/\D/g,"")}?text=${encodeURIComponent(x)}`,"_blank")},title:"Abrir WhatsApp",children:a.jsx(wc,{size:16})})]})]},h.id))})]})})]}),g&&a.jsx("div",{className:"modal-overlay",onClick:()=>y(null),children:a.jsxs("div",{className:"modal-card",onClick:h=>h.stopPropagation(),children:[a.jsx("button",{className:"modal-close",onClick:()=>y(null),children:a.jsx(ls,{size:20})}),a.jsxs("h3",{style:{fontFamily:"Outfit",fontSize:"1.6rem",marginBottom:"1.5rem",color:"#ffb800"},children:["Ficha do Cliente: ",g.name]}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"Empresa:"}),a.jsx("span",{className:"detail-value",children:g.company||"Pessoa Física"})]}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"Segmento:"}),a.jsx("span",{className:"detail-value",children:g.segment||"N/A"})]}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"Instagram:"}),a.jsx("span",{className:"detail-value",children:g.instagram||"N/A"})]}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"WhatsApp:"}),a.jsx("span",{className:"detail-value",children:g.whatsapp})]}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"Faturamento Mensal:"}),a.jsx("span",{className:"detail-value",children:g.revenue||"N/A"})]}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"Experiência Selecionada:"}),a.jsx("span",{className:"detail-value",style:{color:"#ffb800",fontWeight:"700"},children:g.experience||"BRA ONE"})]}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"Maior Desafio:"}),a.jsx("span",{className:"detail-value",children:g.challenge||"N/A"})]}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"Resultado Desejado:"}),a.jsx("span",{className:"detail-value",children:g.result||"N/A"})]})]})}),v&&a.jsx("div",{className:"modal-overlay",onClick:()=>S(!1),children:a.jsxs("div",{className:"modal-card",onClick:h=>h.stopPropagation(),children:[a.jsx("button",{className:"modal-close",onClick:()=>S(!1),children:a.jsx(ls,{size:20})}),a.jsx("h3",{style:{fontFamily:"Outfit",fontSize:"1.5rem",marginBottom:"1.5rem",color:"#ffb800"},children:N?"Editar Mídia da Vitrine":"Nova Mídia na Vitrine Premium"}),a.jsxs("form",{onSubmit:c,children:[a.jsx("label",{className:"detail-label",children:"Título do Item"}),a.jsx("input",{type:"text",className:"form-input-admin",required:!0,placeholder:"Ex: Posicionamento Cinematográfico de Luxo",value:P.title,onChange:h=>f(x=>({...x,title:h.target.value}))}),a.jsx("label",{className:"detail-label",children:"Categoria / Nível"}),a.jsx("input",{type:"text",className:"form-input-admin",placeholder:"Ex: Branding Cinematográfico",value:P.category,onChange:h=>f(x=>({...x,category:h.target.value}))}),a.jsx("label",{className:"detail-label",children:"Tipo de Mídia"}),a.jsxs("select",{className:"form-input-admin",value:P.media_type,onChange:h=>f(x=>({...x,media_type:h.target.value})),children:[a.jsx("option",{value:"video_mp4",children:"Vídeo MP4 Direto"}),a.jsx("option",{value:"youtube",children:"YouTube Embed (URL / ID)"}),a.jsx("option",{value:"vimeo",children:"Vimeo Embed (URL / ID)"}),a.jsx("option",{value:"image",children:"Imagem HD (URL)"}),a.jsx("option",{value:"gif",children:"GIF Animado (URL)"}),a.jsx("option",{value:"gradient_dark",children:"Gradiente Cinematográfico Escuro"}),a.jsx("option",{value:"gradient_emerald",children:"Gradiente Esmeralda BRA"}),a.jsx("option",{value:"gradient_purple",children:"Gradiente Roxo Sofisticado"}),a.jsx("option",{value:"gradient_pink",children:"Gradiente Rosa Inovação"})]}),a.jsx("label",{className:"detail-label",children:"URL da Mídia (ou Gradiente)"}),a.jsx("input",{type:"text",className:"form-input-admin",required:!0,placeholder:"https://... ou gradient-1",value:P.media_url,onChange:h=>f(x=>({...x,media_url:h.target.value}))}),a.jsx("label",{className:"detail-label",children:"Descrição / Legenda"}),a.jsx("textarea",{className:"form-input-admin",rows:3,placeholder:"Descrição da produção e posicionamento...",value:P.caption,onChange:h=>f(x=>({...x,caption:h.target.value}))}),a.jsx("button",{type:"submit",style:{width:"100%",background:"linear-gradient(135deg, #ffb800 0%, #d97706 100%)",color:"#000",fontWeight:"800",border:"none",padding:"1rem",borderRadius:"12px",cursor:"pointer",marginTop:"1rem"},children:"Salvar na Vitrine Premium"})]})]})})]})]})}function xp({onBack:e}){return a.jsxs("div",{className:"guide-root",style:{minHeight:"100vh",backgroundColor:"#000000",color:"#ffffff",fontFamily:"'Inter', sans-serif",padding:"3rem 2rem"},children:[a.jsx("style",{children:`
        .guide-container {
          max-width: 900px;
          margin: 0 auto;
        }
        .top-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 3rem;
        }
        .btn-back {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #ffffff;
          padding: 0.6rem 1.2rem;
          border-radius: 10px;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .btn-back:hover { background: rgba(255, 255, 255, 0.1); }
        .guide-header {
          margin-bottom: 3.5rem;
        }
        .guide-title {
          font-family: 'Outfit', sans-serif;
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 0.8rem;
          letter-spacing: -0.02em;
        }
        .guide-subtitle {
          font-size: 1.1rem;
          color: rgba(255,255,255,0.65);
          line-height: 1.6;
          font-weight: 300;
        }
        .section-card {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 20px;
          padding: 2.5rem;
          margin-bottom: 2rem;
        }
        .section-card-title {
          font-family: 'Outfit', sans-serif;
          font-size: 1.4rem;
          font-weight: 700;
          color: #ffb800;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .section-card-text {
          font-size: 0.95rem;
          color: rgba(255, 255, 255, 0.8);
          line-height: 1.7;
          font-weight: 300;
        }
        .step-list {
          margin-top: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .step-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          background: rgba(255, 255, 255, 0.015);
          border: 1px solid rgba(255, 255, 255, 0.04);
          padding: 1rem 1.2rem;
          border-radius: 12px;
        }
        .step-number {
          background: #ffb800;
          color: #000;
          font-weight: 800;
          width: 26px;
          height: 26px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.85rem;
          flex-shrink: 0;
        }
      `}),a.jsxs("div",{className:"guide-container",children:[a.jsxs("div",{className:"top-nav",children:[a.jsxs("button",{className:"btn-back",onClick:e,children:[a.jsx(yc,{size:16}),a.jsx("span",{children:"Voltar ao Painel Central"})]}),a.jsx("span",{style:{fontSize:"0.8rem",color:"rgba(255,255,255,0.4)"},children:"Guia Didático do Administrador"})]}),a.jsxs("div",{className:"guide-header",children:[a.jsx("h1",{className:"guide-title",children:"📖 Guia Didático da Operação BRA"}),a.jsx("p",{className:"guide-subtitle",children:"Tudo o que você precisa saber sobre o funcionamento da Máquina de Aquisição, gestão de clientes e publicação, explicado em linguagem simples e sem jargões técnicos."})]}),a.jsxs("div",{className:"section-card",children:[a.jsxs("h2",{className:"section-card-title",children:[a.jsx(kc,{size:22}),"1. O que é o CRM e qual sua importância?"]}),a.jsxs("p",{className:"section-card-text",children:["O ",a.jsx("strong",{children:"CRM (Customer Relationship Management)"})," é a sua central de gestão de clientes. Para a BRA Produções, ele funciona como uma mesa de estratégia onde cada empresa que preenche a ficha de diagnóstico é organizada por nome, faturamento, desafio e estágio de negociação."]})]}),a.jsxs("div",{className:"section-card",children:[a.jsxs("h2",{className:"section-card-title",children:[a.jsx(Va,{size:22}),"2. O que é o Banco de Dados e como os dados são salvos?"]}),a.jsxs("p",{className:"section-card-text",children:["O ",a.jsx("strong",{children:"Banco de Dados"})," é o cofre digital da BRA. Toda vez que um potencial cliente preenche o formulário no site, suas informações de contato e orçamento são gravadas de forma permanente e estruturada no banco, garantindo que nenhum contato seja perdido."]})]}),a.jsxs("div",{className:"section-card",children:[a.jsxs("h2",{className:"section-card-title",children:[a.jsx(Ha,{size:22}),"3. Onde chegam os leads? (Fluxo de Entrada)"]}),a.jsx("p",{className:"section-card-text",children:"Quando um visitante clica em solicitar diagnóstico e envia a ficha:"}),a.jsxs("div",{className:"step-list",children:[a.jsxs("div",{className:"step-item",children:[a.jsx("div",{className:"step-number",children:"1"}),a.jsxs("div",{children:[a.jsx("strong",{children:"Gravado no Banco:"})," O lead fica registrado no CRM para acompanhamento futuro."]})]}),a.jsxs("div",{className:"step-item",children:[a.jsx("div",{className:"step-number",children:"2"}),a.jsxs("div",{children:[a.jsx("strong",{children:"Notificação via WhatsApp:"})," O cliente é direcionado ao WhatsApp da BRA (27 99277-0009) com o resumo da ficha preenchida."]})]}),a.jsxs("div",{className:"step-item",children:[a.jsx("div",{className:"step-number",children:"3"}),a.jsxs("div",{children:[a.jsx("strong",{children:"Eventos de Métricas:"})," Os sistemas de análise (Google Analytics e Pixel da Meta) registram a conversão automaticamente."]})]})]})]}),a.jsxs("div",{className:"section-card",children:[a.jsxs("h2",{className:"section-card-title",children:[a.jsx(wc,{size:22}),"4. Como alterar o status dos clientes no funil de vendas?"]}),a.jsx("p",{className:"section-card-text",children:"No painel do CRM, cada cliente possui um seletor de status. Basta selecionar a fase atual da negociação:"}),a.jsxs("div",{className:"step-list",children:[a.jsxs("div",{className:"step-item",children:[a.jsx("span",{style:{color:"#60a5fa",fontWeight:"700"},children:"Novo Lead:"})," Ficha recebida, aguardando primeiro contato."]}),a.jsxs("div",{className:"step-item",children:[a.jsx("span",{style:{color:"#fbbf24",fontWeight:"700"},children:"Em Contato:"})," Diálogo iniciado via WhatsApp."]}),a.jsxs("div",{className:"step-item",children:[a.jsx("span",{style:{color:"#34d399",fontWeight:"700"},children:"Qualificado:"})," Empresa aprovada pela mesa estratégica."]}),a.jsxs("div",{className:"step-item",children:[a.jsx("span",{style:{color:"#c084fc",fontWeight:"700"},children:"Proposta Enviada:"})," Experiência BRA apresentada."]}),a.jsxs("div",{className:"step-item",children:[a.jsx("span",{style:{color:"#4ade80",fontWeight:"700"},children:"Fechado:"})," Contrato assinado!"]})]})]}),a.jsxs("div",{className:"section-card",children:[a.jsxs("h2",{className:"section-card-title",children:[a.jsx(rp,{size:22}),"5. Como realizar o teste do formulário?"]}),a.jsxs("p",{className:"section-card-text",children:["No Painel Central, clique no botão ",a.jsx("strong",{children:'"Testar Formulário Inteligente"'}),". Preencha dados fictícios de teste e envie. Em seguida, acesse o botão ",a.jsx("strong",{children:'"Abrir CRM"'})," para confirmar que seu teste apareceu no topo da lista."]})]}),a.jsxs("div",{className:"section-card",children:[a.jsxs("h2",{className:"section-card-title",children:[a.jsx(gp,{size:22}),"6. Passo a Passo simplificado para publicar na internet (Vercel)"]}),a.jsxs("p",{className:"section-card-text",children:["Quando desejar colocar o site no ar oficialmente em ",a.jsx("strong",{children:"braproducoes.com.br"}),":"]}),a.jsxs("div",{className:"step-list",children:[a.jsxs("div",{className:"step-item",children:[a.jsx("div",{className:"step-number",children:"1"}),a.jsxs("div",{children:["Crie uma conta gratuita em ",a.jsx("strong",{children:"vercel.com"}),"."]})]}),a.jsxs("div",{className:"step-item",children:[a.jsx("div",{className:"step-number",children:"2"}),a.jsxs("div",{children:["Conecte a pasta do projeto ",a.jsx("code",{children:"bra-producoes"})," ao repositório GitHub ou envie os arquivos diretamente no painel da Vercel."]})]}),a.jsxs("div",{className:"step-item",children:[a.jsx("div",{className:"step-number",children:"3"}),a.jsxs("div",{children:["No painel da Vercel, acesse ",a.jsx("em",{children:"Domains"})," e adicione o domínio ",a.jsx("strong",{children:"braproducoes.com.br"}),". O site estará 100% no ar com SSL gratuito e velocidade máxima."]})]})]})]})]})]})}function wp(){const[e,t]=O.useState(()=>typeof window<"u"&&window.location.hash.replace("#","")||"landing");O.useEffect(()=>{const i=()=>{const l=window.location.hash.replace("#","");t(l||"landing")};return window.addEventListener("hashchange",i),()=>window.removeEventListener("hashchange",i)},[]);const n=i=>{window.location.hash=i,t(i)},r=()=>{switch(e){case"admin":return a.jsx(yp,{onNavigate:n});case"crm":return a.jsx(jn,{viewMode:"crm",onBack:()=>n("admin")});case"leads":return a.jsx(jn,{viewMode:"crm",onBack:()=>n("admin")});case"database":return a.jsx(jn,{viewMode:"database",onBack:()=>n("admin")});case"showcase":case"vitrine":return a.jsx(jn,{viewMode:"showcase",onBack:()=>n("admin")});case"settings":return a.jsx(jn,{viewMode:"settings",onBack:()=>n("admin")});case"guide":return a.jsx(xp,{onBack:()=>n("admin")});case"test-form":return a.jsx(tl,{defaultScrollToForm:!0});case"instagram":return a.jsx(tl,{defaultScrollToInsta:!0});case"landing":default:return a.jsx(tl,{})}};return a.jsx("div",{className:"bra-app-root",style:{minHeight:"100vh",background:"#000000"},children:r()})}nl.createRoot(document.getElementById("root")).render(a.jsx(Uc.StrictMode,{children:a.jsx(wp,{})}));
