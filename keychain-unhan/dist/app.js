(()=>{var vf=Object.create;var kh=Object.defineProperty;var Sf=Object.getOwnPropertyDescriptor;var Mf=Object.getOwnPropertyNames;var bf=Object.getPrototypeOf,Tf=Object.prototype.hasOwnProperty;var Ef=(i,t)=>()=>(t||i((t={exports:{}}).exports,t),t.exports);var Af=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Mf(t))!Tf.call(i,r)&&r!==e&&kh(i,r,{get:()=>t[r],enumerable:!(n=Sf(t,r))||n.enumerable});return i};var wf=(i,t,e)=>(e=i!=null?vf(bf(i)):{},Af(t||!i||!i.__esModule?kh(e,"default",{value:i,enumerable:!0}):e,i));var Qu=Ef((Ev,qa)=>{(function(){"use strict";var i={};i.version="6.4.2.2",i.use_lines=!0,i.use_xyz=!1;var t=!1;typeof qa<"u"&&qa.exports?(qa.exports=i,t=!0):(typeof define=="function"&&define.amd&&define(i),typeof document<"u"?window.ClipperLib=i:self.ClipperLib=i);var e;if(t){var n="chrome";e="Netscape"}else{var n=navigator.userAgent.toString().toLowerCase();e=navigator.appName}var r={};n.indexOf("chrome")!=-1&&n.indexOf("chromium")==-1?r.chrome=1:r.chrome=0,n.indexOf("chromium")!=-1?r.chromium=1:r.chromium=0,n.indexOf("safari")!=-1&&n.indexOf("chrome")==-1&&n.indexOf("chromium")==-1?r.safari=1:r.safari=0,n.indexOf("firefox")!=-1?r.firefox=1:r.firefox=0,n.indexOf("firefox/17")!=-1?r.firefox17=1:r.firefox17=0,n.indexOf("firefox/15")!=-1?r.firefox15=1:r.firefox15=0,n.indexOf("firefox/3")!=-1?r.firefox3=1:r.firefox3=0,n.indexOf("opera")!=-1?r.opera=1:r.opera=0,n.indexOf("msie 10")!=-1?r.msie10=1:r.msie10=0,n.indexOf("msie 9")!=-1?r.msie9=1:r.msie9=0,n.indexOf("msie 8")!=-1?r.msie8=1:r.msie8=0,n.indexOf("msie 7")!=-1?r.msie7=1:r.msie7=0,n.indexOf("msie ")!=-1?r.msie=1:r.msie=0,i.biginteger_used=null;var a,h=0xdeadbeefcafe,c=(h&16777215)==15715070;function u(s,o,l){i.biginteger_used=1,s!=null&&(typeof s=="number"&&typeof o>"u"?this.fromInt(s):typeof s=="number"?this.fromNumber(s,o,l):o==null&&typeof s!="string"?this.fromString(s,256):this.fromString(s,o))}function d(){return new u(null,void 0,void 0)}function m(s,o,l,f,p,M){for(;--M>=0;){var A=o*this[s++]+l[f]+p;p=Math.floor(A/67108864),l[f++]=A&67108863}return p}function x(s,o,l,f,p,M){for(var A=o&32767,F=o>>15;--M>=0;){var D=this[s]&32767,Z=this[s++]>>15,dt=F*D+Z*A;D=A*D+((dt&32767)<<15)+l[f]+(p&1073741823),p=(D>>>30)+(dt>>>15)+F*Z+(p>>>30),l[f++]=D&1073741823}return p}function g(s,o,l,f,p,M){for(var A=o&16383,F=o>>14;--M>=0;){var D=this[s]&16383,Z=this[s++]>>14,dt=F*D+Z*A;D=A*D+((dt&16383)<<14)+l[f]+p,p=(D>>28)+(dt>>14)+F*Z,l[f++]=D&268435455}return p}c&&e=="Microsoft Internet Explorer"?(u.prototype.am=x,a=30):c&&e!="Netscape"?(u.prototype.am=m,a=26):(u.prototype.am=g,a=28),u.prototype.DB=a,u.prototype.DM=(1<<a)-1,u.prototype.DV=1<<a;var _=52;u.prototype.FV=Math.pow(2,_),u.prototype.F1=_-a,u.prototype.F2=2*a-_;var S="0123456789abcdefghijklmnopqrstuvwxyz",E=new Array,v,y;for(v=48,y=0;y<=9;++y)E[v++]=y;for(v=97,y=10;y<36;++y)E[v++]=y;for(v=65,y=10;y<36;++y)E[v++]=y;function C(s){return S.charAt(s)}function L(s,o){var l=E[s.charCodeAt(o)];return l??-1}function P(s){for(var o=this.t-1;o>=0;--o)s[o]=this[o];s.t=this.t,s.s=this.s}function O(s){this.t=1,this.s=s<0?-1:0,s>0?this[0]=s:s<-1?this[0]=s+this.DV:this.t=0}function N(s){var o=d();return o.fromInt(s),o}function b(s,o){var l;if(o==16)l=4;else if(o==8)l=3;else if(o==256)l=8;else if(o==2)l=1;else if(o==32)l=5;else if(o==4)l=2;else{this.fromRadix(s,o);return}this.t=0,this.s=0;for(var f=s.length,p=!1,M=0;--f>=0;){var A=l==8?s[f]&255:L(s,f);if(A<0){s.charAt(f)=="-"&&(p=!0);continue}p=!1,M==0?this[this.t++]=A:M+l>this.DB?(this[this.t-1]|=(A&(1<<this.DB-M)-1)<<M,this[this.t++]=A>>this.DB-M):this[this.t-1]|=A<<M,M+=l,M>=this.DB&&(M-=this.DB)}l==8&&(s[0]&128)!=0&&(this.s=-1,M>0&&(this[this.t-1]|=(1<<this.DB-M)-1<<M)),this.clamp(),p&&u.ZERO.subTo(this,this)}function I(){for(var s=this.s&this.DM;this.t>0&&this[this.t-1]==s;)--this.t}function X(s){if(this.s<0)return"-"+this.negate().toString(s);var o;if(s==16)o=4;else if(s==8)o=3;else if(s==2)o=1;else if(s==32)o=5;else if(s==4)o=2;else return this.toRadix(s);var l=(1<<o)-1,f,p=!1,M="",A=this.t,F=this.DB-A*this.DB%o;if(A-- >0)for(F<this.DB&&(f=this[A]>>F)>0&&(p=!0,M=C(f));A>=0;)F<o?(f=(this[A]&(1<<F)-1)<<o-F,f|=this[--A]>>(F+=this.DB-o)):(f=this[A]>>(F-=o)&l,F<=0&&(F+=this.DB,--A)),f>0&&(p=!0),p&&(M+=C(f));return p?M:"0"}function B(){var s=d();return u.ZERO.subTo(this,s),s}function V(){return this.s<0?this.negate():this}function K(s){var o=this.s-s.s;if(o!=0)return o;var l=this.t;if(o=l-s.t,o!=0)return this.s<0?-o:o;for(;--l>=0;)if((o=this[l]-s[l])!=0)return o;return 0}function tt(s){var o=1,l;return(l=s>>>16)!=0&&(s=l,o+=16),(l=s>>8)!=0&&(s=l,o+=8),(l=s>>4)!=0&&(s=l,o+=4),(l=s>>2)!=0&&(s=l,o+=2),(l=s>>1)!=0&&(s=l,o+=1),o}function z(){return this.t<=0?0:this.DB*(this.t-1)+tt(this[this.t-1]^this.s&this.DM)}function $(s,o){var l;for(l=this.t-1;l>=0;--l)o[l+s]=this[l];for(l=s-1;l>=0;--l)o[l]=0;o.t=this.t+s,o.s=this.s}function nt(s,o){for(var l=s;l<this.t;++l)o[l-s]=this[l];o.t=Math.max(this.t-s,0),o.s=this.s}function J(s,o){var l=s%this.DB,f=this.DB-l,p=(1<<f)-1,M=Math.floor(s/this.DB),A=this.s<<l&this.DM,F;for(F=this.t-1;F>=0;--F)o[F+M+1]=this[F]>>f|A,A=(this[F]&p)<<l;for(F=M-1;F>=0;--F)o[F]=0;o[M]=A,o.t=this.t+M+1,o.s=this.s,o.clamp()}function mt(s,o){o.s=this.s;var l=Math.floor(s/this.DB);if(l>=this.t){o.t=0;return}var f=s%this.DB,p=this.DB-f,M=(1<<f)-1;o[0]=this[l]>>f;for(var A=l+1;A<this.t;++A)o[A-l-1]|=(this[A]&M)<<p,o[A-l]=this[A]>>f;f>0&&(o[this.t-l-1]|=(this.s&M)<<p),o.t=this.t-l,o.clamp()}function Q(s,o){for(var l=0,f=0,p=Math.min(s.t,this.t);l<p;)f+=this[l]-s[l],o[l++]=f&this.DM,f>>=this.DB;if(s.t<this.t){for(f-=s.s;l<this.t;)f+=this[l],o[l++]=f&this.DM,f>>=this.DB;f+=this.s}else{for(f+=this.s;l<s.t;)f-=s[l],o[l++]=f&this.DM,f>>=this.DB;f-=s.s}o.s=f<0?-1:0,f<-1?o[l++]=this.DV+f:f>0&&(o[l++]=f),o.t=l,o.clamp()}function ht(s,o){var l=this.abs(),f=s.abs(),p=l.t;for(o.t=p+f.t;--p>=0;)o[p]=0;for(p=0;p<f.t;++p)o[p+l.t]=l.am(0,f[p],o,p,0,l.t);o.s=0,o.clamp(),this.s!=s.s&&u.ZERO.subTo(o,o)}function pt(s){for(var o=this.abs(),l=s.t=2*o.t;--l>=0;)s[l]=0;for(l=0;l<o.t-1;++l){var f=o.am(l,o[l],s,2*l,0,1);(s[l+o.t]+=o.am(l+1,2*o[l],s,2*l+1,f,o.t-l-1))>=o.DV&&(s[l+o.t]-=o.DV,s[l+o.t+1]=1)}s.t>0&&(s[s.t-1]+=o.am(l,o[l],s,2*l,0,1)),s.s=0,s.clamp()}function Ut(s,o,l){var f=s.abs();if(!(f.t<=0)){var p=this.abs();if(p.t<f.t){o?.fromInt(0),l!=null&&this.copyTo(l);return}l==null&&(l=d());var M=d(),A=this.s,F=s.s,D=this.DB-tt(f[f.t-1]);D>0?(f.lShiftTo(D,M),p.lShiftTo(D,l)):(f.copyTo(M),p.copyTo(l));var Z=M.t,dt=M[Z-1];if(dt!=0){var ot=dt*(1<<this.F1)+(Z>1?M[Z-2]>>this.F2:0),ft=this.FV/ot,Ft=(1<<this.F1)/ot,jt=1<<this.F2,Gt=l.t,ie=Gt-Z,Pe=o??d();for(M.dlShiftTo(ie,Pe),l.compareTo(Pe)>=0&&(l[l.t++]=1,l.subTo(Pe,l)),u.ONE.dlShiftTo(Z,Pe),Pe.subTo(M,M);M.t<Z;)M[M.t++]=0;for(;--ie>=0;){var je=l[--Gt]==dt?this.DM:Math.floor(l[Gt]*ft+(l[Gt-1]+jt)*Ft);if((l[Gt]+=M.am(0,je,l,ie,0,Z))<je)for(M.dlShiftTo(ie,Pe),l.subTo(Pe,l);l[Gt]<--je;)l.subTo(Pe,l)}o!=null&&(l.drShiftTo(Z,o),A!=F&&u.ZERO.subTo(o,o)),l.t=Z,l.clamp(),D>0&&l.rShiftTo(D,l),A<0&&u.ZERO.subTo(l,l)}}}function $t(s){var o=d();return this.abs().divRemTo(s,null,o),this.s<0&&o.compareTo(u.ZERO)>0&&s.subTo(o,o),o}function et(s){this.m=s}function Rt(s){return s.s<0||s.compareTo(this.m)>=0?s.mod(this.m):s}function Bt(s){return s}function Yt(s){s.divRemTo(this.m,null,s)}function Lt(s,o,l){s.multiplyTo(o,l),this.reduce(l)}function Zt(s,o){s.squareTo(o),this.reduce(o)}et.prototype.convert=Rt,et.prototype.revert=Bt,et.prototype.reduce=Yt,et.prototype.mulTo=Lt,et.prototype.sqrTo=Zt;function be(){if(this.t<1)return 0;var s=this[0];if((s&1)==0)return 0;var o=s&3;return o=o*(2-(s&15)*o)&15,o=o*(2-(s&255)*o)&255,o=o*(2-((s&65535)*o&65535))&65535,o=o*(2-s*o%this.DV)%this.DV,o>0?this.DV-o:-o}function Ht(s){this.m=s,this.mp=s.invDigit(),this.mpl=this.mp&32767,this.mph=this.mp>>15,this.um=(1<<s.DB-15)-1,this.mt2=2*s.t}function le(s){var o=d();return s.abs().dlShiftTo(this.m.t,o),o.divRemTo(this.m,null,o),s.s<0&&o.compareTo(u.ZERO)>0&&this.m.subTo(o,o),o}function fe(s){var o=d();return s.copyTo(o),this.reduce(o),o}function ct(s){for(;s.t<=this.mt2;)s[s.t++]=0;for(var o=0;o<this.m.t;++o){var l=s[o]&32767,f=l*this.mpl+((l*this.mph+(s[o]>>15)*this.mpl&this.um)<<15)&s.DM;for(l=o+this.m.t,s[l]+=this.m.am(0,f,s,o,0,this.m.t);s[l]>=s.DV;)s[l]-=s.DV,s[++l]++}s.clamp(),s.drShiftTo(this.m.t,s),s.compareTo(this.m)>=0&&s.subTo(this.m,s)}function bt(s,o){s.squareTo(o),this.reduce(o)}function vt(s,o,l){s.multiplyTo(o,l),this.reduce(l)}Ht.prototype.convert=le,Ht.prototype.revert=fe,Ht.prototype.reduce=ct,Ht.prototype.mulTo=vt,Ht.prototype.sqrTo=bt;function Ot(){return(this.t>0?this[0]&1:this.s)==0}function It(s,o){if(s>4294967295||s<1)return u.ONE;var l=d(),f=d(),p=o.convert(this),M=tt(s)-1;for(p.copyTo(l);--M>=0;)if(o.sqrTo(l,f),(s&1<<M)>0)o.mulTo(f,p,l);else{var A=l;l=f,f=A}return o.revert(l)}function se(s,o){var l;return s<256||o.isEven()?l=new et(o):l=new Ht(o),this.exp(s,l)}u.prototype.copyTo=P,u.prototype.fromInt=O,u.prototype.fromString=b,u.prototype.clamp=I,u.prototype.dlShiftTo=$,u.prototype.drShiftTo=nt,u.prototype.lShiftTo=J,u.prototype.rShiftTo=mt,u.prototype.subTo=Q,u.prototype.multiplyTo=ht,u.prototype.squareTo=pt,u.prototype.divRemTo=Ut,u.prototype.invDigit=be,u.prototype.isEven=Ot,u.prototype.exp=It,u.prototype.toString=X,u.prototype.negate=B,u.prototype.abs=V,u.prototype.compareTo=K,u.prototype.bitLength=z,u.prototype.mod=$t,u.prototype.modPowInt=se,u.ZERO=N(0),u.ONE=N(1);function Vt(){var s=d();return this.copyTo(s),s}function de(){if(this.s<0){if(this.t==1)return this[0]-this.DV;if(this.t==0)return-1}else{if(this.t==1)return this[0];if(this.t==0)return 0}return(this[1]&(1<<32-this.DB)-1)<<this.DB|this[0]}function pe(){return this.t==0?this.s:this[0]<<24>>24}function xe(){return this.t==0?this.s:this[0]<<16>>16}function k(s){return Math.floor(Math.LN2*this.DB/Math.log(s))}function Le(){return this.s<0?-1:this.t<=0||this.t==1&&this[0]<=0?0:1}function he(s){if(s==null&&(s=10),this.signum()==0||s<2||s>36)return"0";var o=this.chunkSize(s),l=Math.pow(s,o),f=N(l),p=d(),M=d(),A="";for(this.divRemTo(f,p,M);p.signum()>0;)A=(l+M.intValue()).toString(s).substr(1)+A,p.divRemTo(f,p,M);return M.intValue().toString(s)+A}function Me(s,o){this.fromInt(0),o==null&&(o=10);for(var l=this.chunkSize(o),f=Math.pow(o,l),p=!1,M=0,A=0,F=0;F<s.length;++F){var D=L(s,F);if(D<0){s.charAt(F)=="-"&&this.signum()==0&&(p=!0);continue}A=o*A+D,++M>=l&&(this.dMultiply(f),this.dAddOffset(A,0),M=0,A=0)}M>0&&(this.dMultiply(Math.pow(o,M)),this.dAddOffset(A,0)),p&&u.ZERO.subTo(this,this)}function Pt(s,o,l){if(typeof o=="number")if(s<2)this.fromInt(1);else for(this.fromNumber(s,l),this.testBit(s-1)||this.bitwiseTo(u.ONE.shiftLeft(s-1),lt,this),this.isEven()&&this.dAddOffset(1,0);!this.isProbablePrime(o);)this.dAddOffset(2,0),this.bitLength()>s&&this.subTo(u.ONE.shiftLeft(s-1),this);else{var f=new Array,p=s&7;f.length=(s>>3)+1,o.nextBytes(f),p>0?f[0]&=(1<<p)-1:f[0]=0,this.fromString(f,256)}}function we(){var s=this.t,o=new Array;o[0]=this.s;var l=this.DB-s*this.DB%8,f,p=0;if(s-- >0)for(l<this.DB&&(f=this[s]>>l)!=(this.s&this.DM)>>l&&(o[p++]=f|this.s<<this.DB-l);s>=0;)l<8?(f=(this[s]&(1<<l)-1)<<8-l,f|=this[--s]>>(l+=this.DB-8)):(f=this[s]>>(l-=8)&255,l<=0&&(l+=this.DB,--s)),(f&128)!=0&&(f|=-256),p==0&&(this.s&128)!=(f&128)&&++p,(p>0||f!=this.s)&&(o[p++]=f);return o}function Jt(s){return this.compareTo(s)==0}function Qt(s){return this.compareTo(s)<0?this:s}function R(s){return this.compareTo(s)>0?this:s}function T(s,o,l){var f,p,M=Math.min(s.t,this.t);for(f=0;f<M;++f)l[f]=o(this[f],s[f]);if(s.t<this.t){for(p=s.s&this.DM,f=M;f<this.t;++f)l[f]=o(this[f],p);l.t=this.t}else{for(p=this.s&this.DM,f=M;f<s.t;++f)l[f]=o(p,s[f]);l.t=s.t}l.s=o(this.s,s.s),l.clamp()}function Y(s,o){return s&o}function gt(s){var o=d();return this.bitwiseTo(s,Y,o),o}function lt(s,o){return s|o}function St(s){var o=d();return this.bitwiseTo(s,lt,o),o}function At(s,o){return s^o}function st(s){var o=d();return this.bitwiseTo(s,At,o),o}function rt(s,o){return s&~o}function Tt(s){var o=d();return this.bitwiseTo(s,rt,o),o}function U(){for(var s=d(),o=0;o<this.t;++o)s[o]=this.DM&~this[o];return s.t=this.t,s.s=~this.s,s}function at(s){var o=d();return s<0?this.rShiftTo(-s,o):this.lShiftTo(s,o),o}function it(s){var o=d();return s<0?this.lShiftTo(-s,o):this.rShiftTo(s,o),o}function Et(s){if(s==0)return-1;var o=0;return(s&65535)==0&&(s>>=16,o+=16),(s&255)==0&&(s>>=8,o+=8),(s&15)==0&&(s>>=4,o+=4),(s&3)==0&&(s>>=2,o+=2),(s&1)==0&&++o,o}function yt(){for(var s=0;s<this.t;++s)if(this[s]!=0)return s*this.DB+Et(this[s]);return this.s<0?this.t*this.DB:-1}function Mt(s){for(var o=0;s!=0;)s&=s-1,++o;return o}function Xt(){for(var s=0,o=this.s&this.DM,l=0;l<this.t;++l)s+=Mt(this[l]^o);return s}function oe(s){var o=Math.floor(s/this.DB);return o>=this.t?this.s!=0:(this[o]&1<<s%this.DB)!=0}function _t(s,o){var l=u.ONE.shiftLeft(s);return this.bitwiseTo(l,o,l),l}function Wt(s){return this.changeBit(s,lt)}function re(s){return this.changeBit(s,rt)}function Nt(s){return this.changeBit(s,At)}function ye(s,o){for(var l=0,f=0,p=Math.min(s.t,this.t);l<p;)f+=this[l]+s[l],o[l++]=f&this.DM,f>>=this.DB;if(s.t<this.t){for(f+=s.s;l<this.t;)f+=this[l],o[l++]=f&this.DM,f>>=this.DB;f+=this.s}else{for(f+=this.s;l<s.t;)f+=s[l],o[l++]=f&this.DM,f>>=this.DB;f+=s.s}o.s=f<0?-1:0,f>0?o[l++]=f:f<-1&&(o[l++]=this.DV+f),o.t=l,o.clamp()}function Ne(s){var o=d();return this.addTo(s,o),o}function yi(s){var o=d();return this.subTo(s,o),o}function Mr(s){var o=d();return this.multiplyTo(s,o),o}function _s(){var s=d();return this.squareTo(s),s}function Xa(s){var o=d();return this.divRemTo(s,o,null),o}function br(s){var o=d();return this.divRemTo(s,null,o),o}function Tr(s){var o=d(),l=d();return this.divRemTo(s,o,l),new Array(o,l)}function Li(s){this[this.t]=this.am(0,s-1,this,0,0,this.t),++this.t,this.clamp()}function xs(s,o){if(s!=0){for(;this.t<=o;)this[this.t++]=0;for(this[o]+=s;this[o]>=this.DV;)this[o]-=this.DV,++o>=this.t&&(this[this.t++]=0),++this[o]}}function Ji(){}function ys(s){return s}function Rn(s,o,l){s.multiplyTo(o,l)}function Er(s,o){s.squareTo(o)}Ji.prototype.convert=ys,Ji.prototype.revert=ys,Ji.prototype.mulTo=Rn,Ji.prototype.sqrTo=Er;function Ar(s){return this.exp(s,new Ji)}function dn(s,o,l){var f=Math.min(this.t+s.t,o);for(l.s=0,l.t=f;f>0;)l[--f]=0;var p;for(p=l.t-this.t;f<p;++f)l[f+this.t]=this.am(0,s[f],l,f,0,this.t);for(p=Math.min(s.t,o);f<p;++f)this.am(0,s[f],l,f,0,o-f);l.clamp()}function Wa(s,o,l){--o;var f=l.t=this.t+s.t-o;for(l.s=0;--f>=0;)l[f]=0;for(f=Math.max(o-this.t,0);f<s.t;++f)l[this.t+f-o]=this.am(o-f,s[f],l,0,0,this.t+f-o);l.clamp(),l.drShiftTo(1,l)}function Ni(s){this.r2=d(),this.q3=d(),u.ONE.dlShiftTo(2*s.t,this.r2),this.mu=this.r2.divide(s),this.m=s}function wr(s){if(s.s<0||s.t>2*this.m.t)return s.mod(this.m);if(s.compareTo(this.m)<0)return s;var o=d();return s.copyTo(o),this.reduce(o),o}function Ya(s){return s}function Za(s){for(s.drShiftTo(this.m.t-1,this.r2),s.t>this.m.t+1&&(s.t=this.m.t+1,s.clamp()),this.mu.multiplyUpperTo(this.r2,this.m.t+1,this.q3),this.m.multiplyLowerTo(this.q3,this.m.t+1,this.r2);s.compareTo(this.r2)<0;)s.dAddOffset(1,this.m.t+1);for(s.subTo(this.r2,s);s.compareTo(this.m)>=0;)s.subTo(this.m,s)}function Ja(s,o){s.squareTo(o),this.reduce(o)}function Pr(s,o,l){s.multiplyTo(o,l),this.reduce(l)}Ni.prototype.convert=wr,Ni.prototype.revert=Ya,Ni.prototype.reduce=Za,Ni.prototype.mulTo=Pr,Ni.prototype.sqrTo=Ja;function w(s,o){var l=s.bitLength(),f,p=N(1),M;if(l<=0)return p;l<18?f=1:l<48?f=3:l<144?f=4:l<768?f=5:f=6,l<8?M=new et(o):o.isEven()?M=new Ni(o):M=new Ht(o);var A=new Array,F=3,D=f-1,Z=(1<<f)-1;if(A[1]=M.convert(this),f>1){var dt=d();for(M.sqrTo(A[1],dt);F<=Z;)A[F]=d(),M.mulTo(dt,A[F-2],A[F]),F+=2}var ot=s.t-1,ft,Ft=!0,jt=d(),Gt;for(l=tt(s[ot])-1;ot>=0;){for(l>=D?ft=s[ot]>>l-D&Z:(ft=(s[ot]&(1<<l+1)-1)<<D-l,ot>0&&(ft|=s[ot-1]>>this.DB+l-D)),F=f;(ft&1)==0;)ft>>=1,--F;if((l-=F)<0&&(l+=this.DB,--ot),Ft)A[ft].copyTo(p),Ft=!1;else{for(;F>1;)M.sqrTo(p,jt),M.sqrTo(jt,p),F-=2;F>0?M.sqrTo(p,jt):(Gt=p,p=jt,jt=Gt),M.mulTo(jt,A[ft],p)}for(;ot>=0&&(s[ot]&1<<l)==0;)M.sqrTo(p,jt),Gt=p,p=jt,jt=Gt,--l<0&&(l=this.DB-1,--ot)}return M.revert(p)}function q(s){var o=this.s<0?this.negate():this.clone(),l=s.s<0?s.negate():s.clone();if(o.compareTo(l)<0){var f=o;o=l,l=f}var p=o.getLowestSetBit(),M=l.getLowestSetBit();if(M<0)return o;for(p<M&&(M=p),M>0&&(o.rShiftTo(M,o),l.rShiftTo(M,l));o.signum()>0;)(p=o.getLowestSetBit())>0&&o.rShiftTo(p,o),(p=l.getLowestSetBit())>0&&l.rShiftTo(p,l),o.compareTo(l)>=0?(o.subTo(l,o),o.rShiftTo(1,o)):(l.subTo(o,l),l.rShiftTo(1,l));return M>0&&l.lShiftTo(M,l),l}function j(s){if(s<=0)return 0;var o=this.DV%s,l=this.s<0?s-1:0;if(this.t>0)if(o==0)l=this[0]%s;else for(var f=this.t-1;f>=0;--f)l=(o*l+this[f])%s;return l}function W(s){var o=s.isEven();if(this.isEven()&&o||s.signum()==0)return u.ZERO;for(var l=s.clone(),f=this.clone(),p=N(1),M=N(0),A=N(0),F=N(1);l.signum()!=0;){for(;l.isEven();)l.rShiftTo(1,l),o?((!p.isEven()||!M.isEven())&&(p.addTo(this,p),M.subTo(s,M)),p.rShiftTo(1,p)):M.isEven()||M.subTo(s,M),M.rShiftTo(1,M);for(;f.isEven();)f.rShiftTo(1,f),o?((!A.isEven()||!F.isEven())&&(A.addTo(this,A),F.subTo(s,F)),A.rShiftTo(1,A)):F.isEven()||F.subTo(s,F),F.rShiftTo(1,F);l.compareTo(f)>=0?(l.subTo(f,l),o&&p.subTo(A,p),M.subTo(F,M)):(f.subTo(l,f),o&&A.subTo(p,A),F.subTo(M,F))}if(f.compareTo(u.ONE)!=0)return u.ZERO;if(F.compareTo(s)>=0)return F.subtract(s);if(F.signum()<0)F.addTo(s,F);else return F;return F.signum()<0?F.add(s):F}var H=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733,739,743,751,757,761,769,773,787,797,809,811,821,823,827,829,839,853,857,859,863,877,881,883,887,907,911,919,929,937,941,947,953,967,971,977,983,991,997],Ct=(1<<26)/H[H.length-1];function qt(s){var o,l=this.abs();if(l.t==1&&l[0]<=H[H.length-1]){for(o=0;o<H.length;++o)if(l[0]==H[o])return!0;return!1}if(l.isEven())return!1;for(o=1;o<H.length;){for(var f=H[o],p=o+1;p<H.length&&f<Ct;)f*=H[p++];for(f=l.modInt(f);o<p;)if(f%H[o++]==0)return!1}return l.millerRabin(s)}function wt(s){var o=this.subtract(u.ONE),l=o.getLowestSetBit();if(l<=0)return!1;var f=o.shiftRight(l);s=s+1>>1,s>H.length&&(s=H.length);for(var p=d(),M=0;M<s;++M){p.fromInt(H[Math.floor(Math.random()*H.length)]);var A=p.modPow(f,this);if(A.compareTo(u.ONE)!=0&&A.compareTo(o)!=0){for(var F=1;F++<l&&A.compareTo(o)!=0;)if(A=A.modPowInt(2,this),A.compareTo(u.ONE)==0)return!1;if(A.compareTo(o)!=0)return!1}}return!0}u.prototype.chunkSize=k,u.prototype.toRadix=he,u.prototype.fromRadix=Me,u.prototype.fromNumber=Pt,u.prototype.bitwiseTo=T,u.prototype.changeBit=_t,u.prototype.addTo=ye,u.prototype.dMultiply=Li,u.prototype.dAddOffset=xs,u.prototype.multiplyLowerTo=dn,u.prototype.multiplyUpperTo=Wa,u.prototype.modInt=j,u.prototype.millerRabin=wt,u.prototype.clone=Vt,u.prototype.intValue=de,u.prototype.byteValue=pe,u.prototype.shortValue=xe,u.prototype.signum=Le,u.prototype.toByteArray=we,u.prototype.equals=Jt,u.prototype.min=Qt,u.prototype.max=R,u.prototype.and=gt,u.prototype.or=St,u.prototype.xor=st,u.prototype.andNot=Tt,u.prototype.not=U,u.prototype.shiftLeft=at,u.prototype.shiftRight=it,u.prototype.getLowestSetBit=yt,u.prototype.bitCount=Xt,u.prototype.testBit=oe,u.prototype.setBit=Wt,u.prototype.clearBit=re,u.prototype.flipBit=Nt,u.prototype.add=Ne,u.prototype.subtract=yi,u.prototype.multiply=Mr,u.prototype.divide=Xa,u.prototype.remainder=br,u.prototype.divideAndRemainder=Tr,u.prototype.modPow=w,u.prototype.modInverse=W,u.prototype.pow=Ar,u.prototype.gcd=q,u.prototype.isProbablePrime=qt,u.prototype.square=_s;var ut=u;ut.prototype.IsNegative=function(){return this.compareTo(ut.ZERO)==-1},ut.op_Equality=function(s,o){return s.compareTo(o)==0},ut.op_Inequality=function(s,o){return s.compareTo(o)!=0},ut.op_GreaterThan=function(s,o){return s.compareTo(o)>0},ut.op_LessThan=function(s,o){return s.compareTo(o)<0},ut.op_Addition=function(s,o){return new ut(s,void 0,void 0).add(new ut(o,void 0,void 0))},ut.op_Subtraction=function(s,o){return new ut(s,void 0,void 0).subtract(new ut(o,void 0,void 0))},ut.Int128Mul=function(s,o){return new ut(s,void 0,void 0).multiply(new ut(o,void 0,void 0))},ut.op_Division=function(s,o){return s.divide(o)},ut.prototype.ToDouble=function(){return parseFloat(this.toString())};var kt=function(s,o){var l;if(typeof Object.getOwnPropertyNames>"u"){for(l in o.prototype)(typeof s.prototype[l]>"u"||s.prototype[l]===Object.prototype[l])&&(s.prototype[l]=o.prototype[l]);for(l in o)typeof s[l]>"u"&&(s[l]=o[l]);s.$baseCtor=o}else{for(var f=Object.getOwnPropertyNames(o.prototype),p=0;p<f.length;p++)typeof Object.getOwnPropertyDescriptor(s.prototype,f[p])>"u"&&Object.defineProperty(s.prototype,f[p],Object.getOwnPropertyDescriptor(o.prototype,f[p]));for(l in o)typeof s[l]>"u"&&(s[l]=o[l]);s.$baseCtor=o}};i.Path=function(){return[]},i.Path.prototype.push=Array.prototype.push,i.Paths=function(){return[]},i.Paths.prototype.push=Array.prototype.push,i.DoublePoint=function(){var s=arguments;this.X=0,this.Y=0,s.length===1?(this.X=s[0].X,this.Y=s[0].Y):s.length===2&&(this.X=s[0],this.Y=s[1])},i.DoublePoint0=function(){this.X=0,this.Y=0},i.DoublePoint0.prototype=i.DoublePoint.prototype,i.DoublePoint1=function(s){this.X=s.X,this.Y=s.Y},i.DoublePoint1.prototype=i.DoublePoint.prototype,i.DoublePoint2=function(s,o){this.X=s,this.Y=o},i.DoublePoint2.prototype=i.DoublePoint.prototype,i.PolyNode=function(){this.m_Parent=null,this.m_polygon=new i.Path,this.m_Index=0,this.m_jointype=0,this.m_endtype=0,this.m_Childs=[],this.IsOpen=!1},i.PolyNode.prototype.IsHoleNode=function(){for(var s=!0,o=this.m_Parent;o!==null;)s=!s,o=o.m_Parent;return s},i.PolyNode.prototype.ChildCount=function(){return this.m_Childs.length},i.PolyNode.prototype.Contour=function(){return this.m_polygon},i.PolyNode.prototype.AddChild=function(s){var o=this.m_Childs.length;this.m_Childs.push(s),s.m_Parent=this,s.m_Index=o},i.PolyNode.prototype.GetNext=function(){return this.m_Childs.length>0?this.m_Childs[0]:this.GetNextSiblingUp()},i.PolyNode.prototype.GetNextSiblingUp=function(){return this.m_Parent===null?null:this.m_Index===this.m_Parent.m_Childs.length-1?this.m_Parent.GetNextSiblingUp():this.m_Parent.m_Childs[this.m_Index+1]},i.PolyNode.prototype.Childs=function(){return this.m_Childs},i.PolyNode.prototype.Parent=function(){return this.m_Parent},i.PolyNode.prototype.IsHole=function(){return this.IsHoleNode()},i.PolyTree=function(){this.m_AllPolys=[],i.PolyNode.call(this)},i.PolyTree.prototype.Clear=function(){for(var s=0,o=this.m_AllPolys.length;s<o;s++)this.m_AllPolys[s]=null;this.m_AllPolys.length=0,this.m_Childs.length=0},i.PolyTree.prototype.GetFirst=function(){return this.m_Childs.length>0?this.m_Childs[0]:null},i.PolyTree.prototype.Total=function(){var s=this.m_AllPolys.length;return s>0&&this.m_Childs[0]!==this.m_AllPolys[0]&&s--,s},kt(i.PolyTree,i.PolyNode),i.Math_Abs_Int64=i.Math_Abs_Int32=i.Math_Abs_Double=function(s){return Math.abs(s)},i.Math_Max_Int32_Int32=function(s,o){return Math.max(s,o)},r.msie||r.opera||r.safari?i.Cast_Int32=function(s){return s|0}:i.Cast_Int32=function(s){return~~s},typeof Number.toInteger>"u"&&(Number.toInteger=null),r.chrome?i.Cast_Int64=function(s){return s<-2147483648||s>2147483647?s<0?Math.ceil(s):Math.floor(s):~~s}:r.firefox&&typeof Number.toInteger=="function"?i.Cast_Int64=function(s){return Number.toInteger(s)}:r.msie7||r.msie8?i.Cast_Int64=function(s){return parseInt(s,10)}:r.msie?i.Cast_Int64=function(s){return s<-2147483648||s>2147483647?s<0?Math.ceil(s):Math.floor(s):s|0}:i.Cast_Int64=function(s){return s<0?Math.ceil(s):Math.floor(s)},i.Clear=function(s){s.length=0},i.PI=3.141592653589793,i.PI2=2*3.141592653589793,i.IntPoint=function(){var s=arguments,o=s.length;if(this.X=0,this.Y=0,i.use_xyz)if(this.Z=0,o===3)this.X=s[0],this.Y=s[1],this.Z=s[2];else if(o===2)this.X=s[0],this.Y=s[1],this.Z=0;else if(o===1)if(s[0]instanceof i.DoublePoint){var l=s[0];this.X=i.Clipper.Round(l.X),this.Y=i.Clipper.Round(l.Y),this.Z=0}else{var f=s[0];typeof f.Z>"u"&&(f.Z=0),this.X=f.X,this.Y=f.Y,this.Z=f.Z}else this.X=0,this.Y=0,this.Z=0;else if(o===2)this.X=s[0],this.Y=s[1];else if(o===1)if(s[0]instanceof i.DoublePoint){var l=s[0];this.X=i.Clipper.Round(l.X),this.Y=i.Clipper.Round(l.Y)}else{var f=s[0];this.X=f.X,this.Y=f.Y}else this.X=0,this.Y=0},i.IntPoint.op_Equality=function(s,o){return s.X===o.X&&s.Y===o.Y},i.IntPoint.op_Inequality=function(s,o){return s.X!==o.X||s.Y!==o.Y},i.IntPoint0=function(){this.X=0,this.Y=0,i.use_xyz&&(this.Z=0)},i.IntPoint0.prototype=i.IntPoint.prototype,i.IntPoint1=function(s){this.X=s.X,this.Y=s.Y,i.use_xyz&&(typeof s.Z>"u"?this.Z=0:this.Z=s.Z)},i.IntPoint1.prototype=i.IntPoint.prototype,i.IntPoint1dp=function(s){this.X=i.Clipper.Round(s.X),this.Y=i.Clipper.Round(s.Y),i.use_xyz&&(this.Z=0)},i.IntPoint1dp.prototype=i.IntPoint.prototype,i.IntPoint2=function(s,o,l){this.X=s,this.Y=o,i.use_xyz&&(typeof l>"u"?this.Z=0:this.Z=l)},i.IntPoint2.prototype=i.IntPoint.prototype,i.IntRect=function(){var s=arguments,o=s.length;if(o===4)this.left=s[0],this.top=s[1],this.right=s[2],this.bottom=s[3];else if(o===1){var l=s[0];this.left=l.left,this.top=l.top,this.right=l.right,this.bottom=l.bottom}else this.left=0,this.top=0,this.right=0,this.bottom=0},i.IntRect0=function(){this.left=0,this.top=0,this.right=0,this.bottom=0},i.IntRect0.prototype=i.IntRect.prototype,i.IntRect1=function(s){this.left=s.left,this.top=s.top,this.right=s.right,this.bottom=s.bottom},i.IntRect1.prototype=i.IntRect.prototype,i.IntRect4=function(s,o,l,f){this.left=s,this.top=o,this.right=l,this.bottom=f},i.IntRect4.prototype=i.IntRect.prototype,i.ClipType={ctIntersection:0,ctUnion:1,ctDifference:2,ctXor:3},i.PolyType={ptSubject:0,ptClip:1},i.PolyFillType={pftEvenOdd:0,pftNonZero:1,pftPositive:2,pftNegative:3},i.JoinType={jtSquare:0,jtRound:1,jtMiter:2},i.EndType={etOpenSquare:0,etOpenRound:1,etOpenButt:2,etClosedLine:3,etClosedPolygon:4},i.EdgeSide={esLeft:0,esRight:1},i.Direction={dRightToLeft:0,dLeftToRight:1},i.TEdge=function(){this.Bot=new i.IntPoint0,this.Curr=new i.IntPoint0,this.Top=new i.IntPoint0,this.Delta=new i.IntPoint0,this.Dx=0,this.PolyTyp=i.PolyType.ptSubject,this.Side=i.EdgeSide.esLeft,this.WindDelta=0,this.WindCnt=0,this.WindCnt2=0,this.OutIdx=0,this.Next=null,this.Prev=null,this.NextInLML=null,this.NextInAEL=null,this.PrevInAEL=null,this.NextInSEL=null,this.PrevInSEL=null},i.IntersectNode=function(){this.Edge1=null,this.Edge2=null,this.Pt=new i.IntPoint0},i.MyIntersectNodeSort=function(){},i.MyIntersectNodeSort.Compare=function(s,o){var l=o.Pt.Y-s.Pt.Y;return l>0?1:l<0?-1:0},i.LocalMinima=function(){this.Y=0,this.LeftBound=null,this.RightBound=null,this.Next=null},i.Scanbeam=function(){this.Y=0,this.Next=null},i.Maxima=function(){this.X=0,this.Next=null,this.Prev=null},i.OutRec=function(){this.Idx=0,this.IsHole=!1,this.IsOpen=!1,this.FirstLeft=null,this.Pts=null,this.BottomPt=null,this.PolyNode=null},i.OutPt=function(){this.Idx=0,this.Pt=new i.IntPoint0,this.Next=null,this.Prev=null},i.Join=function(){this.OutPt1=null,this.OutPt2=null,this.OffPt=new i.IntPoint0},i.ClipperBase=function(){this.m_MinimaList=null,this.m_CurrentLM=null,this.m_edges=new Array,this.m_UseFullRange=!1,this.m_HasOpenPaths=!1,this.PreserveCollinear=!1,this.m_Scanbeam=null,this.m_PolyOuts=null,this.m_ActiveEdges=null},i.ClipperBase.horizontal=-9007199254740992,i.ClipperBase.Skip=-2,i.ClipperBase.Unassigned=-1,i.ClipperBase.tolerance=1e-20,i.ClipperBase.loRange=47453132,i.ClipperBase.hiRange=0xfffffffffffff,i.ClipperBase.near_zero=function(s){return s>-i.ClipperBase.tolerance&&s<i.ClipperBase.tolerance},i.ClipperBase.IsHorizontal=function(s){return s.Delta.Y===0},i.ClipperBase.prototype.PointIsVertex=function(s,o){var l=o;do{if(i.IntPoint.op_Equality(l.Pt,s))return!0;l=l.Next}while(l!==o);return!1},i.ClipperBase.prototype.PointOnLineSegment=function(s,o,l,f){return f?s.X===o.X&&s.Y===o.Y||s.X===l.X&&s.Y===l.Y||s.X>o.X==s.X<l.X&&s.Y>o.Y==s.Y<l.Y&&ut.op_Equality(ut.Int128Mul(s.X-o.X,l.Y-o.Y),ut.Int128Mul(l.X-o.X,s.Y-o.Y)):s.X===o.X&&s.Y===o.Y||s.X===l.X&&s.Y===l.Y||s.X>o.X==s.X<l.X&&s.Y>o.Y==s.Y<l.Y&&(s.X-o.X)*(l.Y-o.Y)===(l.X-o.X)*(s.Y-o.Y)},i.ClipperBase.prototype.PointOnPolygon=function(s,o,l){for(var f=o;;){if(this.PointOnLineSegment(s,f.Pt,f.Next.Pt,l))return!0;if(f=f.Next,f===o)break}return!1},i.ClipperBase.prototype.SlopesEqual=i.ClipperBase.SlopesEqual=function(){var s=arguments,o=s.length,l,f,p,M,A,F,D;return o===3?(l=s[0],f=s[1],D=s[2],D?ut.op_Equality(ut.Int128Mul(l.Delta.Y,f.Delta.X),ut.Int128Mul(l.Delta.X,f.Delta.Y)):i.Cast_Int64(l.Delta.Y*f.Delta.X)===i.Cast_Int64(l.Delta.X*f.Delta.Y)):o===4?(p=s[0],M=s[1],A=s[2],D=s[3],D?ut.op_Equality(ut.Int128Mul(p.Y-M.Y,M.X-A.X),ut.Int128Mul(p.X-M.X,M.Y-A.Y)):i.Cast_Int64((p.Y-M.Y)*(M.X-A.X))-i.Cast_Int64((p.X-M.X)*(M.Y-A.Y))===0):(p=s[0],M=s[1],A=s[2],F=s[3],D=s[4],D?ut.op_Equality(ut.Int128Mul(p.Y-M.Y,A.X-F.X),ut.Int128Mul(p.X-M.X,A.Y-F.Y)):i.Cast_Int64((p.Y-M.Y)*(A.X-F.X))-i.Cast_Int64((p.X-M.X)*(A.Y-F.Y))===0)},i.ClipperBase.SlopesEqual3=function(s,o,l){return l?ut.op_Equality(ut.Int128Mul(s.Delta.Y,o.Delta.X),ut.Int128Mul(s.Delta.X,o.Delta.Y)):i.Cast_Int64(s.Delta.Y*o.Delta.X)===i.Cast_Int64(s.Delta.X*o.Delta.Y)},i.ClipperBase.SlopesEqual4=function(s,o,l,f){return f?ut.op_Equality(ut.Int128Mul(s.Y-o.Y,o.X-l.X),ut.Int128Mul(s.X-o.X,o.Y-l.Y)):i.Cast_Int64((s.Y-o.Y)*(o.X-l.X))-i.Cast_Int64((s.X-o.X)*(o.Y-l.Y))===0},i.ClipperBase.SlopesEqual5=function(s,o,l,f,p){return p?ut.op_Equality(ut.Int128Mul(s.Y-o.Y,l.X-f.X),ut.Int128Mul(s.X-o.X,l.Y-f.Y)):i.Cast_Int64((s.Y-o.Y)*(l.X-f.X))-i.Cast_Int64((s.X-o.X)*(l.Y-f.Y))===0},i.ClipperBase.prototype.Clear=function(){this.DisposeLocalMinimaList();for(var s=0,o=this.m_edges.length;s<o;++s){for(var l=0,f=this.m_edges[s].length;l<f;++l)this.m_edges[s][l]=null;i.Clear(this.m_edges[s])}i.Clear(this.m_edges),this.m_UseFullRange=!1,this.m_HasOpenPaths=!1},i.ClipperBase.prototype.DisposeLocalMinimaList=function(){for(;this.m_MinimaList!==null;){var s=this.m_MinimaList.Next;this.m_MinimaList=null,this.m_MinimaList=s}this.m_CurrentLM=null},i.ClipperBase.prototype.RangeTest=function(s,o){o.Value?(s.X>i.ClipperBase.hiRange||s.Y>i.ClipperBase.hiRange||-s.X>i.ClipperBase.hiRange||-s.Y>i.ClipperBase.hiRange)&&i.Error("Coordinate outside allowed range in RangeTest()."):(s.X>i.ClipperBase.loRange||s.Y>i.ClipperBase.loRange||-s.X>i.ClipperBase.loRange||-s.Y>i.ClipperBase.loRange)&&(o.Value=!0,this.RangeTest(s,o))},i.ClipperBase.prototype.InitEdge=function(s,o,l,f){s.Next=o,s.Prev=l,s.Curr.X=f.X,s.Curr.Y=f.Y,i.use_xyz&&(s.Curr.Z=f.Z),s.OutIdx=-1},i.ClipperBase.prototype.InitEdge2=function(s,o){s.Curr.Y>=s.Next.Curr.Y?(s.Bot.X=s.Curr.X,s.Bot.Y=s.Curr.Y,i.use_xyz&&(s.Bot.Z=s.Curr.Z),s.Top.X=s.Next.Curr.X,s.Top.Y=s.Next.Curr.Y,i.use_xyz&&(s.Top.Z=s.Next.Curr.Z)):(s.Top.X=s.Curr.X,s.Top.Y=s.Curr.Y,i.use_xyz&&(s.Top.Z=s.Curr.Z),s.Bot.X=s.Next.Curr.X,s.Bot.Y=s.Next.Curr.Y,i.use_xyz&&(s.Bot.Z=s.Next.Curr.Z)),this.SetDx(s),s.PolyTyp=o},i.ClipperBase.prototype.FindNextLocMin=function(s){for(var o;;){for(;i.IntPoint.op_Inequality(s.Bot,s.Prev.Bot)||i.IntPoint.op_Equality(s.Curr,s.Top);)s=s.Next;if(s.Dx!==i.ClipperBase.horizontal&&s.Prev.Dx!==i.ClipperBase.horizontal)break;for(;s.Prev.Dx===i.ClipperBase.horizontal;)s=s.Prev;for(o=s;s.Dx===i.ClipperBase.horizontal;)s=s.Next;if(s.Top.Y!==s.Prev.Bot.Y){o.Prev.Bot.X<s.Bot.X&&(s=o);break}}return s},i.ClipperBase.prototype.ProcessBound=function(s,o){var l,f=s,p;if(f.OutIdx===i.ClipperBase.Skip){if(s=f,o){for(;s.Top.Y===s.Next.Bot.Y;)s=s.Next;for(;s!==f&&s.Dx===i.ClipperBase.horizontal;)s=s.Prev}else{for(;s.Top.Y===s.Prev.Bot.Y;)s=s.Prev;for(;s!==f&&s.Dx===i.ClipperBase.horizontal;)s=s.Next}if(s===f)o?f=s.Next:f=s.Prev;else{o?s=f.Next:s=f.Prev;var M=new i.LocalMinima;M.Next=null,M.Y=s.Bot.Y,M.LeftBound=null,M.RightBound=s,s.WindDelta=0,f=this.ProcessBound(s,o),this.InsertLocalMinima(M)}return f}if(s.Dx===i.ClipperBase.horizontal&&(o?l=s.Prev:l=s.Next,l.Dx===i.ClipperBase.horizontal?l.Bot.X!==s.Bot.X&&l.Top.X!==s.Bot.X&&this.ReverseHorizontal(s):l.Bot.X!==s.Bot.X&&this.ReverseHorizontal(s)),l=s,o){for(;f.Top.Y===f.Next.Bot.Y&&f.Next.OutIdx!==i.ClipperBase.Skip;)f=f.Next;if(f.Dx===i.ClipperBase.horizontal&&f.Next.OutIdx!==i.ClipperBase.Skip){for(p=f;p.Prev.Dx===i.ClipperBase.horizontal;)p=p.Prev;p.Prev.Top.X>f.Next.Top.X&&(f=p.Prev)}for(;s!==f;)s.NextInLML=s.Next,s.Dx===i.ClipperBase.horizontal&&s!==l&&s.Bot.X!==s.Prev.Top.X&&this.ReverseHorizontal(s),s=s.Next;s.Dx===i.ClipperBase.horizontal&&s!==l&&s.Bot.X!==s.Prev.Top.X&&this.ReverseHorizontal(s),f=f.Next}else{for(;f.Top.Y===f.Prev.Bot.Y&&f.Prev.OutIdx!==i.ClipperBase.Skip;)f=f.Prev;if(f.Dx===i.ClipperBase.horizontal&&f.Prev.OutIdx!==i.ClipperBase.Skip){for(p=f;p.Next.Dx===i.ClipperBase.horizontal;)p=p.Next;(p.Next.Top.X===f.Prev.Top.X||p.Next.Top.X>f.Prev.Top.X)&&(f=p.Next)}for(;s!==f;)s.NextInLML=s.Prev,s.Dx===i.ClipperBase.horizontal&&s!==l&&s.Bot.X!==s.Next.Top.X&&this.ReverseHorizontal(s),s=s.Prev;s.Dx===i.ClipperBase.horizontal&&s!==l&&s.Bot.X!==s.Next.Top.X&&this.ReverseHorizontal(s),f=f.Prev}return f},i.ClipperBase.prototype.AddPath=function(s,o,l){i.use_lines?!l&&o===i.PolyType.ptClip&&i.Error("AddPath: Open paths must be subject."):l||i.Error("AddPath: Open paths have been disabled.");var f=s.length-1;if(l)for(;f>0&&i.IntPoint.op_Equality(s[f],s[0]);)--f;for(;f>0&&i.IntPoint.op_Equality(s[f],s[f-1]);)--f;if(l&&f<2||!l&&f<1)return!1;for(var p=new Array,M=0;M<=f;M++)p.push(new i.TEdge);var A=!0;p[1].Curr.X=s[1].X,p[1].Curr.Y=s[1].Y,i.use_xyz&&(p[1].Curr.Z=s[1].Z);var F={Value:this.m_UseFullRange};this.RangeTest(s[0],F),this.m_UseFullRange=F.Value,F.Value=this.m_UseFullRange,this.RangeTest(s[f],F),this.m_UseFullRange=F.Value,this.InitEdge(p[0],p[1],p[f],s[0]),this.InitEdge(p[f],p[0],p[f-1],s[f]);for(var M=f-1;M>=1;--M)F.Value=this.m_UseFullRange,this.RangeTest(s[M],F),this.m_UseFullRange=F.Value,this.InitEdge(p[M],p[M+1],p[M-1],s[M]);for(var D=p[0],Z=D,dt=D;;){if(Z.Curr===Z.Next.Curr&&(l||Z.Next!==D)){if(Z===Z.Next)break;Z===D&&(D=Z.Next),Z=this.RemoveEdge(Z),dt=Z;continue}if(Z.Prev===Z.Next)break;if(l&&i.ClipperBase.SlopesEqual4(Z.Prev.Curr,Z.Curr,Z.Next.Curr,this.m_UseFullRange)&&(!this.PreserveCollinear||!this.Pt2IsBetweenPt1AndPt3(Z.Prev.Curr,Z.Curr,Z.Next.Curr))){Z===D&&(D=Z.Next),Z=this.RemoveEdge(Z),Z=Z.Prev,dt=Z;continue}if(Z=Z.Next,Z===dt||!l&&Z.Next===D)break}if(!l&&Z===Z.Next||l&&Z.Prev===Z.Next)return!1;l||(this.m_HasOpenPaths=!0,D.Prev.OutIdx=i.ClipperBase.Skip),Z=D;do this.InitEdge2(Z,o),Z=Z.Next,A&&Z.Curr.Y!==D.Curr.Y&&(A=!1);while(Z!==D);if(A){if(l)return!1;Z.Prev.OutIdx=i.ClipperBase.Skip;var ot=new i.LocalMinima;for(ot.Next=null,ot.Y=Z.Bot.Y,ot.LeftBound=null,ot.RightBound=Z,ot.RightBound.Side=i.EdgeSide.esRight,ot.RightBound.WindDelta=0;Z.Bot.X!==Z.Prev.Top.X&&this.ReverseHorizontal(Z),Z.Next.OutIdx!==i.ClipperBase.Skip;)Z.NextInLML=Z.Next,Z=Z.Next;return this.InsertLocalMinima(ot),this.m_edges.push(p),!0}this.m_edges.push(p);var ft,Ft=null;for(i.IntPoint.op_Equality(Z.Prev.Bot,Z.Prev.Top)&&(Z=Z.Next);Z=this.FindNextLocMin(Z),Z!==Ft;){Ft===null&&(Ft=Z);var ot=new i.LocalMinima;ot.Next=null,ot.Y=Z.Bot.Y,Z.Dx<Z.Prev.Dx?(ot.LeftBound=Z.Prev,ot.RightBound=Z,ft=!1):(ot.LeftBound=Z,ot.RightBound=Z.Prev,ft=!0),ot.LeftBound.Side=i.EdgeSide.esLeft,ot.RightBound.Side=i.EdgeSide.esRight,l?ot.LeftBound.Next===ot.RightBound?ot.LeftBound.WindDelta=-1:ot.LeftBound.WindDelta=1:ot.LeftBound.WindDelta=0,ot.RightBound.WindDelta=-ot.LeftBound.WindDelta,Z=this.ProcessBound(ot.LeftBound,ft),Z.OutIdx===i.ClipperBase.Skip&&(Z=this.ProcessBound(Z,ft));var jt=this.ProcessBound(ot.RightBound,!ft);jt.OutIdx===i.ClipperBase.Skip&&(jt=this.ProcessBound(jt,!ft)),ot.LeftBound.OutIdx===i.ClipperBase.Skip?ot.LeftBound=null:ot.RightBound.OutIdx===i.ClipperBase.Skip&&(ot.RightBound=null),this.InsertLocalMinima(ot),ft||(Z=jt)}return!0},i.ClipperBase.prototype.AddPaths=function(s,o,l){for(var f=!1,p=0,M=s.length;p<M;++p)this.AddPath(s[p],o,l)&&(f=!0);return f},i.ClipperBase.prototype.Pt2IsBetweenPt1AndPt3=function(s,o,l){return i.IntPoint.op_Equality(s,l)||i.IntPoint.op_Equality(s,o)||i.IntPoint.op_Equality(l,o)?!1:s.X!==l.X?o.X>s.X==o.X<l.X:o.Y>s.Y==o.Y<l.Y},i.ClipperBase.prototype.RemoveEdge=function(s){s.Prev.Next=s.Next,s.Next.Prev=s.Prev;var o=s.Next;return s.Prev=null,o},i.ClipperBase.prototype.SetDx=function(s){s.Delta.X=s.Top.X-s.Bot.X,s.Delta.Y=s.Top.Y-s.Bot.Y,s.Delta.Y===0?s.Dx=i.ClipperBase.horizontal:s.Dx=s.Delta.X/s.Delta.Y},i.ClipperBase.prototype.InsertLocalMinima=function(s){if(this.m_MinimaList===null)this.m_MinimaList=s;else if(s.Y>=this.m_MinimaList.Y)s.Next=this.m_MinimaList,this.m_MinimaList=s;else{for(var o=this.m_MinimaList;o.Next!==null&&s.Y<o.Next.Y;)o=o.Next;s.Next=o.Next,o.Next=s}},i.ClipperBase.prototype.PopLocalMinima=function(s,o){return o.v=this.m_CurrentLM,this.m_CurrentLM!==null&&this.m_CurrentLM.Y===s?(this.m_CurrentLM=this.m_CurrentLM.Next,!0):!1},i.ClipperBase.prototype.ReverseHorizontal=function(s){var o=s.Top.X;s.Top.X=s.Bot.X,s.Bot.X=o,i.use_xyz&&(o=s.Top.Z,s.Top.Z=s.Bot.Z,s.Bot.Z=o)},i.ClipperBase.prototype.Reset=function(){if(this.m_CurrentLM=this.m_MinimaList,this.m_CurrentLM!==null){this.m_Scanbeam=null;for(var s=this.m_MinimaList;s!==null;){this.InsertScanbeam(s.Y);var o=s.LeftBound;o!==null&&(o.Curr.X=o.Bot.X,o.Curr.Y=o.Bot.Y,i.use_xyz&&(o.Curr.Z=o.Bot.Z),o.OutIdx=i.ClipperBase.Unassigned),o=s.RightBound,o!==null&&(o.Curr.X=o.Bot.X,o.Curr.Y=o.Bot.Y,i.use_xyz&&(o.Curr.Z=o.Bot.Z),o.OutIdx=i.ClipperBase.Unassigned),s=s.Next}this.m_ActiveEdges=null}},i.ClipperBase.prototype.InsertScanbeam=function(s){if(this.m_Scanbeam===null)this.m_Scanbeam=new i.Scanbeam,this.m_Scanbeam.Next=null,this.m_Scanbeam.Y=s;else if(s>this.m_Scanbeam.Y){var o=new i.Scanbeam;o.Y=s,o.Next=this.m_Scanbeam,this.m_Scanbeam=o}else{for(var l=this.m_Scanbeam;l.Next!==null&&s<=l.Next.Y;)l=l.Next;if(s===l.Y)return;var f=new i.Scanbeam;f.Y=s,f.Next=l.Next,l.Next=f}},i.ClipperBase.prototype.PopScanbeam=function(s){return this.m_Scanbeam===null?(s.v=0,!1):(s.v=this.m_Scanbeam.Y,this.m_Scanbeam=this.m_Scanbeam.Next,!0)},i.ClipperBase.prototype.LocalMinimaPending=function(){return this.m_CurrentLM!==null},i.ClipperBase.prototype.CreateOutRec=function(){var s=new i.OutRec;return s.Idx=i.ClipperBase.Unassigned,s.IsHole=!1,s.IsOpen=!1,s.FirstLeft=null,s.Pts=null,s.BottomPt=null,s.PolyNode=null,this.m_PolyOuts.push(s),s.Idx=this.m_PolyOuts.length-1,s},i.ClipperBase.prototype.DisposeOutRec=function(s){var o=this.m_PolyOuts[s];o.Pts=null,o=null,this.m_PolyOuts[s]=null},i.ClipperBase.prototype.UpdateEdgeIntoAEL=function(s){s.NextInLML===null&&i.Error("UpdateEdgeIntoAEL: invalid call");var o=s.PrevInAEL,l=s.NextInAEL;return s.NextInLML.OutIdx=s.OutIdx,o!==null?o.NextInAEL=s.NextInLML:this.m_ActiveEdges=s.NextInLML,l!==null&&(l.PrevInAEL=s.NextInLML),s.NextInLML.Side=s.Side,s.NextInLML.WindDelta=s.WindDelta,s.NextInLML.WindCnt=s.WindCnt,s.NextInLML.WindCnt2=s.WindCnt2,s=s.NextInLML,s.Curr.X=s.Bot.X,s.Curr.Y=s.Bot.Y,s.PrevInAEL=o,s.NextInAEL=l,i.ClipperBase.IsHorizontal(s)||this.InsertScanbeam(s.Top.Y),s},i.ClipperBase.prototype.SwapPositionsInAEL=function(s,o){if(!(s.NextInAEL===s.PrevInAEL||o.NextInAEL===o.PrevInAEL)){if(s.NextInAEL===o){var l=o.NextInAEL;l!==null&&(l.PrevInAEL=s);var f=s.PrevInAEL;f!==null&&(f.NextInAEL=o),o.PrevInAEL=f,o.NextInAEL=s,s.PrevInAEL=o,s.NextInAEL=l}else if(o.NextInAEL===s){var p=s.NextInAEL;p!==null&&(p.PrevInAEL=o);var M=o.PrevInAEL;M!==null&&(M.NextInAEL=s),s.PrevInAEL=M,s.NextInAEL=o,o.PrevInAEL=s,o.NextInAEL=p}else{var A=s.NextInAEL,F=s.PrevInAEL;s.NextInAEL=o.NextInAEL,s.NextInAEL!==null&&(s.NextInAEL.PrevInAEL=s),s.PrevInAEL=o.PrevInAEL,s.PrevInAEL!==null&&(s.PrevInAEL.NextInAEL=s),o.NextInAEL=A,o.NextInAEL!==null&&(o.NextInAEL.PrevInAEL=o),o.PrevInAEL=F,o.PrevInAEL!==null&&(o.PrevInAEL.NextInAEL=o)}s.PrevInAEL===null?this.m_ActiveEdges=s:o.PrevInAEL===null&&(this.m_ActiveEdges=o)}},i.ClipperBase.prototype.DeleteFromAEL=function(s){var o=s.PrevInAEL,l=s.NextInAEL;o===null&&l===null&&s!==this.m_ActiveEdges||(o!==null?o.NextInAEL=l:this.m_ActiveEdges=l,l!==null&&(l.PrevInAEL=o),s.NextInAEL=null,s.PrevInAEL=null)},i.Clipper=function(s){typeof s>"u"&&(s=0),this.m_PolyOuts=null,this.m_ClipType=i.ClipType.ctIntersection,this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=null,this.m_IntersectNodeComparer=null,this.m_ExecuteLocked=!1,this.m_ClipFillType=i.PolyFillType.pftEvenOdd,this.m_SubjFillType=i.PolyFillType.pftEvenOdd,this.m_Joins=null,this.m_GhostJoins=null,this.m_UsingPolyTree=!1,this.ReverseSolution=!1,this.StrictlySimple=!1,i.ClipperBase.call(this),this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=new Array,this.m_IntersectNodeComparer=i.MyIntersectNodeSort.Compare,this.m_ExecuteLocked=!1,this.m_UsingPolyTree=!1,this.m_PolyOuts=new Array,this.m_Joins=new Array,this.m_GhostJoins=new Array,this.ReverseSolution=(1&s)!==0,this.StrictlySimple=(2&s)!==0,this.PreserveCollinear=(4&s)!==0,i.use_xyz&&(this.ZFillFunction=null)},i.Clipper.ioReverseSolution=1,i.Clipper.ioStrictlySimple=2,i.Clipper.ioPreserveCollinear=4,i.Clipper.prototype.Clear=function(){this.m_edges.length!==0&&(this.DisposeAllPolyPts(),i.ClipperBase.prototype.Clear.call(this))},i.Clipper.prototype.InsertMaxima=function(s){var o=new i.Maxima;if(o.X=s,this.m_Maxima===null)this.m_Maxima=o,this.m_Maxima.Next=null,this.m_Maxima.Prev=null;else if(s<this.m_Maxima.X)o.Next=this.m_Maxima,o.Prev=null,this.m_Maxima=o;else{for(var l=this.m_Maxima;l.Next!==null&&s>=l.Next.X;)l=l.Next;if(s===l.X)return;o.Next=l.Next,o.Prev=l,l.Next!==null&&(l.Next.Prev=o),l.Next=o}},i.Clipper.prototype.Execute=function(){var s=arguments,o=s.length,l=s[1]instanceof i.PolyTree;if(o===4&&!l){var f=s[0],p=s[1],M=s[2],A=s[3];if(this.m_ExecuteLocked)return!1;this.m_HasOpenPaths&&i.Error("Error: PolyTree struct is needed for open path clipping."),this.m_ExecuteLocked=!0,i.Clear(p),this.m_SubjFillType=M,this.m_ClipFillType=A,this.m_ClipType=f,this.m_UsingPolyTree=!1;try{var F=this.ExecuteInternal();F&&this.BuildResult(p)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return F}else if(o===4&&l){var f=s[0],D=s[1],M=s[2],A=s[3];if(this.m_ExecuteLocked)return!1;this.m_ExecuteLocked=!0,this.m_SubjFillType=M,this.m_ClipFillType=A,this.m_ClipType=f,this.m_UsingPolyTree=!0;try{var F=this.ExecuteInternal();F&&this.BuildResult2(D)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return F}else if(o===2&&!l){var f=s[0],p=s[1];return this.Execute(f,p,i.PolyFillType.pftEvenOdd,i.PolyFillType.pftEvenOdd)}else if(o===2&&l){var f=s[0],D=s[1];return this.Execute(f,D,i.PolyFillType.pftEvenOdd,i.PolyFillType.pftEvenOdd)}},i.Clipper.prototype.FixHoleLinkage=function(s){if(!(s.FirstLeft===null||s.IsHole!==s.FirstLeft.IsHole&&s.FirstLeft.Pts!==null)){for(var o=s.FirstLeft;o!==null&&(o.IsHole===s.IsHole||o.Pts===null);)o=o.FirstLeft;s.FirstLeft=o}},i.Clipper.prototype.ExecuteInternal=function(){try{this.Reset(),this.m_SortedEdges=null,this.m_Maxima=null;var s={},o={};if(!this.PopScanbeam(s))return!1;for(this.InsertLocalMinimaIntoAEL(s.v);this.PopScanbeam(o)||this.LocalMinimaPending();){if(this.ProcessHorizontals(),this.m_GhostJoins.length=0,!this.ProcessIntersections(o.v))return!1;this.ProcessEdgesAtTopOfScanbeam(o.v),s.v=o.v,this.InsertLocalMinimaIntoAEL(s.v)}var l,f,p;for(f=0,p=this.m_PolyOuts.length;f<p;f++)l=this.m_PolyOuts[f],!(l.Pts===null||l.IsOpen)&&(l.IsHole^this.ReverseSolution)==this.Area$1(l)>0&&this.ReversePolyPtLinks(l.Pts);for(this.JoinCommonEdges(),f=0,p=this.m_PolyOuts.length;f<p;f++)l=this.m_PolyOuts[f],l.Pts!==null&&(l.IsOpen?this.FixupOutPolyline(l):this.FixupOutPolygon(l));return this.StrictlySimple&&this.DoSimplePolygons(),!0}finally{this.m_Joins.length=0,this.m_GhostJoins.length=0}},i.Clipper.prototype.DisposeAllPolyPts=function(){for(var s=0,o=this.m_PolyOuts.length;s<o;++s)this.DisposeOutRec(s);i.Clear(this.m_PolyOuts)},i.Clipper.prototype.AddJoin=function(s,o,l){var f=new i.Join;f.OutPt1=s,f.OutPt2=o,f.OffPt.X=l.X,f.OffPt.Y=l.Y,i.use_xyz&&(f.OffPt.Z=l.Z),this.m_Joins.push(f)},i.Clipper.prototype.AddGhostJoin=function(s,o){var l=new i.Join;l.OutPt1=s,l.OffPt.X=o.X,l.OffPt.Y=o.Y,i.use_xyz&&(l.OffPt.Z=o.Z),this.m_GhostJoins.push(l)},i.Clipper.prototype.SetZ=function(s,o,l){if(this.ZFillFunction!==null){if(s.Z!==0||this.ZFillFunction===null)return;i.IntPoint.op_Equality(s,o.Bot)?s.Z=o.Bot.Z:i.IntPoint.op_Equality(s,o.Top)?s.Z=o.Top.Z:i.IntPoint.op_Equality(s,l.Bot)?s.Z=l.Bot.Z:i.IntPoint.op_Equality(s,l.Top)?s.Z=l.Top.Z:this.ZFillFunction(o.Bot,o.Top,l.Bot,l.Top,s)}},i.Clipper.prototype.InsertLocalMinimaIntoAEL=function(s){for(var o={},l,f;this.PopLocalMinima(s,o);){l=o.v.LeftBound,f=o.v.RightBound;var p=null;if(l===null?(this.InsertEdgeIntoAEL(f,null),this.SetWindingCount(f),this.IsContributing(f)&&(p=this.AddOutPt(f,f.Bot))):f===null?(this.InsertEdgeIntoAEL(l,null),this.SetWindingCount(l),this.IsContributing(l)&&(p=this.AddOutPt(l,l.Bot)),this.InsertScanbeam(l.Top.Y)):(this.InsertEdgeIntoAEL(l,null),this.InsertEdgeIntoAEL(f,l),this.SetWindingCount(l),f.WindCnt=l.WindCnt,f.WindCnt2=l.WindCnt2,this.IsContributing(l)&&(p=this.AddLocalMinPoly(l,f,l.Bot)),this.InsertScanbeam(l.Top.Y)),f!==null&&(i.ClipperBase.IsHorizontal(f)?(f.NextInLML!==null&&this.InsertScanbeam(f.NextInLML.Top.Y),this.AddEdgeToSEL(f)):this.InsertScanbeam(f.Top.Y)),!(l===null||f===null)){if(p!==null&&i.ClipperBase.IsHorizontal(f)&&this.m_GhostJoins.length>0&&f.WindDelta!==0)for(var M=0,A=this.m_GhostJoins.length;M<A;M++){var F=this.m_GhostJoins[M];this.HorzSegmentsOverlap(F.OutPt1.Pt.X,F.OffPt.X,f.Bot.X,f.Top.X)&&this.AddJoin(F.OutPt1,p,F.OffPt)}if(l.OutIdx>=0&&l.PrevInAEL!==null&&l.PrevInAEL.Curr.X===l.Bot.X&&l.PrevInAEL.OutIdx>=0&&i.ClipperBase.SlopesEqual5(l.PrevInAEL.Curr,l.PrevInAEL.Top,l.Curr,l.Top,this.m_UseFullRange)&&l.WindDelta!==0&&l.PrevInAEL.WindDelta!==0){var D=this.AddOutPt(l.PrevInAEL,l.Bot);this.AddJoin(p,D,l.Top)}if(l.NextInAEL!==f){if(f.OutIdx>=0&&f.PrevInAEL.OutIdx>=0&&i.ClipperBase.SlopesEqual5(f.PrevInAEL.Curr,f.PrevInAEL.Top,f.Curr,f.Top,this.m_UseFullRange)&&f.WindDelta!==0&&f.PrevInAEL.WindDelta!==0){var D=this.AddOutPt(f.PrevInAEL,f.Bot);this.AddJoin(p,D,f.Top)}var Z=l.NextInAEL;if(Z!==null)for(;Z!==f;)this.IntersectEdges(f,Z,l.Curr),Z=Z.NextInAEL}}}},i.Clipper.prototype.InsertEdgeIntoAEL=function(s,o){if(this.m_ActiveEdges===null)s.PrevInAEL=null,s.NextInAEL=null,this.m_ActiveEdges=s;else if(o===null&&this.E2InsertsBeforeE1(this.m_ActiveEdges,s))s.PrevInAEL=null,s.NextInAEL=this.m_ActiveEdges,this.m_ActiveEdges.PrevInAEL=s,this.m_ActiveEdges=s;else{for(o===null&&(o=this.m_ActiveEdges);o.NextInAEL!==null&&!this.E2InsertsBeforeE1(o.NextInAEL,s);)o=o.NextInAEL;s.NextInAEL=o.NextInAEL,o.NextInAEL!==null&&(o.NextInAEL.PrevInAEL=s),s.PrevInAEL=o,o.NextInAEL=s}},i.Clipper.prototype.E2InsertsBeforeE1=function(s,o){return o.Curr.X===s.Curr.X?o.Top.Y>s.Top.Y?o.Top.X<i.Clipper.TopX(s,o.Top.Y):s.Top.X>i.Clipper.TopX(o,s.Top.Y):o.Curr.X<s.Curr.X},i.Clipper.prototype.IsEvenOddFillType=function(s){return s.PolyTyp===i.PolyType.ptSubject?this.m_SubjFillType===i.PolyFillType.pftEvenOdd:this.m_ClipFillType===i.PolyFillType.pftEvenOdd},i.Clipper.prototype.IsEvenOddAltFillType=function(s){return s.PolyTyp===i.PolyType.ptSubject?this.m_ClipFillType===i.PolyFillType.pftEvenOdd:this.m_SubjFillType===i.PolyFillType.pftEvenOdd},i.Clipper.prototype.IsContributing=function(s){var o,l;switch(s.PolyTyp===i.PolyType.ptSubject?(o=this.m_SubjFillType,l=this.m_ClipFillType):(o=this.m_ClipFillType,l=this.m_SubjFillType),o){case i.PolyFillType.pftEvenOdd:if(s.WindDelta===0&&s.WindCnt!==1)return!1;break;case i.PolyFillType.pftNonZero:if(Math.abs(s.WindCnt)!==1)return!1;break;case i.PolyFillType.pftPositive:if(s.WindCnt!==1)return!1;break;default:if(s.WindCnt!==-1)return!1;break}switch(this.m_ClipType){case i.ClipType.ctIntersection:switch(l){case i.PolyFillType.pftEvenOdd:case i.PolyFillType.pftNonZero:return s.WindCnt2!==0;case i.PolyFillType.pftPositive:return s.WindCnt2>0;default:return s.WindCnt2<0}case i.ClipType.ctUnion:switch(l){case i.PolyFillType.pftEvenOdd:case i.PolyFillType.pftNonZero:return s.WindCnt2===0;case i.PolyFillType.pftPositive:return s.WindCnt2<=0;default:return s.WindCnt2>=0}case i.ClipType.ctDifference:if(s.PolyTyp===i.PolyType.ptSubject)switch(l){case i.PolyFillType.pftEvenOdd:case i.PolyFillType.pftNonZero:return s.WindCnt2===0;case i.PolyFillType.pftPositive:return s.WindCnt2<=0;default:return s.WindCnt2>=0}else switch(l){case i.PolyFillType.pftEvenOdd:case i.PolyFillType.pftNonZero:return s.WindCnt2!==0;case i.PolyFillType.pftPositive:return s.WindCnt2>0;default:return s.WindCnt2<0}case i.ClipType.ctXor:if(s.WindDelta===0)switch(l){case i.PolyFillType.pftEvenOdd:case i.PolyFillType.pftNonZero:return s.WindCnt2===0;case i.PolyFillType.pftPositive:return s.WindCnt2<=0;default:return s.WindCnt2>=0}else return!0}return!0},i.Clipper.prototype.SetWindingCount=function(s){for(var o=s.PrevInAEL;o!==null&&(o.PolyTyp!==s.PolyTyp||o.WindDelta===0);)o=o.PrevInAEL;if(o===null){var l=s.PolyTyp===i.PolyType.ptSubject?this.m_SubjFillType:this.m_ClipFillType;s.WindDelta===0?s.WindCnt=l===i.PolyFillType.pftNegative?-1:1:s.WindCnt=s.WindDelta,s.WindCnt2=0,o=this.m_ActiveEdges}else if(s.WindDelta===0&&this.m_ClipType!==i.ClipType.ctUnion)s.WindCnt=1,s.WindCnt2=o.WindCnt2,o=o.NextInAEL;else if(this.IsEvenOddFillType(s)){if(s.WindDelta===0){for(var f=!0,p=o.PrevInAEL;p!==null;)p.PolyTyp===o.PolyTyp&&p.WindDelta!==0&&(f=!f),p=p.PrevInAEL;s.WindCnt=f?0:1}else s.WindCnt=s.WindDelta;s.WindCnt2=o.WindCnt2,o=o.NextInAEL}else o.WindCnt*o.WindDelta<0?Math.abs(o.WindCnt)>1?o.WindDelta*s.WindDelta<0?s.WindCnt=o.WindCnt:s.WindCnt=o.WindCnt+s.WindDelta:s.WindCnt=s.WindDelta===0?1:s.WindDelta:s.WindDelta===0?s.WindCnt=o.WindCnt<0?o.WindCnt-1:o.WindCnt+1:o.WindDelta*s.WindDelta<0?s.WindCnt=o.WindCnt:s.WindCnt=o.WindCnt+s.WindDelta,s.WindCnt2=o.WindCnt2,o=o.NextInAEL;if(this.IsEvenOddAltFillType(s))for(;o!==s;)o.WindDelta!==0&&(s.WindCnt2=s.WindCnt2===0?1:0),o=o.NextInAEL;else for(;o!==s;)s.WindCnt2+=o.WindDelta,o=o.NextInAEL},i.Clipper.prototype.AddEdgeToSEL=function(s){this.m_SortedEdges===null?(this.m_SortedEdges=s,s.PrevInSEL=null,s.NextInSEL=null):(s.NextInSEL=this.m_SortedEdges,s.PrevInSEL=null,this.m_SortedEdges.PrevInSEL=s,this.m_SortedEdges=s)},i.Clipper.prototype.PopEdgeFromSEL=function(s){if(s.v=this.m_SortedEdges,s.v===null)return!1;var o=s.v;return this.m_SortedEdges=s.v.NextInSEL,this.m_SortedEdges!==null&&(this.m_SortedEdges.PrevInSEL=null),o.NextInSEL=null,o.PrevInSEL=null,!0},i.Clipper.prototype.CopyAELToSEL=function(){var s=this.m_ActiveEdges;for(this.m_SortedEdges=s;s!==null;)s.PrevInSEL=s.PrevInAEL,s.NextInSEL=s.NextInAEL,s=s.NextInAEL},i.Clipper.prototype.SwapPositionsInSEL=function(s,o){if(!(s.NextInSEL===null&&s.PrevInSEL===null)&&!(o.NextInSEL===null&&o.PrevInSEL===null)){if(s.NextInSEL===o){var l=o.NextInSEL;l!==null&&(l.PrevInSEL=s);var f=s.PrevInSEL;f!==null&&(f.NextInSEL=o),o.PrevInSEL=f,o.NextInSEL=s,s.PrevInSEL=o,s.NextInSEL=l}else if(o.NextInSEL===s){var l=s.NextInSEL;l!==null&&(l.PrevInSEL=o);var f=o.PrevInSEL;f!==null&&(f.NextInSEL=s),s.PrevInSEL=f,s.NextInSEL=o,o.PrevInSEL=s,o.NextInSEL=l}else{var l=s.NextInSEL,f=s.PrevInSEL;s.NextInSEL=o.NextInSEL,s.NextInSEL!==null&&(s.NextInSEL.PrevInSEL=s),s.PrevInSEL=o.PrevInSEL,s.PrevInSEL!==null&&(s.PrevInSEL.NextInSEL=s),o.NextInSEL=l,o.NextInSEL!==null&&(o.NextInSEL.PrevInSEL=o),o.PrevInSEL=f,o.PrevInSEL!==null&&(o.PrevInSEL.NextInSEL=o)}s.PrevInSEL===null?this.m_SortedEdges=s:o.PrevInSEL===null&&(this.m_SortedEdges=o)}},i.Clipper.prototype.AddLocalMaxPoly=function(s,o,l){this.AddOutPt(s,l),o.WindDelta===0&&this.AddOutPt(o,l),s.OutIdx===o.OutIdx?(s.OutIdx=-1,o.OutIdx=-1):s.OutIdx<o.OutIdx?this.AppendPolygon(s,o):this.AppendPolygon(o,s)},i.Clipper.prototype.AddLocalMinPoly=function(s,o,l){var f,p,M;if(i.ClipperBase.IsHorizontal(o)||s.Dx>o.Dx?(f=this.AddOutPt(s,l),o.OutIdx=s.OutIdx,s.Side=i.EdgeSide.esLeft,o.Side=i.EdgeSide.esRight,p=s,p.PrevInAEL===o?M=o.PrevInAEL:M=p.PrevInAEL):(f=this.AddOutPt(o,l),s.OutIdx=o.OutIdx,s.Side=i.EdgeSide.esRight,o.Side=i.EdgeSide.esLeft,p=o,p.PrevInAEL===s?M=s.PrevInAEL:M=p.PrevInAEL),M!==null&&M.OutIdx>=0&&M.Top.Y<l.Y&&p.Top.Y<l.Y){var A=i.Clipper.TopX(M,l.Y),F=i.Clipper.TopX(p,l.Y);if(A===F&&p.WindDelta!==0&&M.WindDelta!==0&&i.ClipperBase.SlopesEqual5(new i.IntPoint2(A,l.Y),M.Top,new i.IntPoint2(F,l.Y),p.Top,this.m_UseFullRange)){var D=this.AddOutPt(M,l);this.AddJoin(f,D,p.Top)}}return f},i.Clipper.prototype.AddOutPt=function(s,o){if(s.OutIdx<0){var l=this.CreateOutRec();l.IsOpen=s.WindDelta===0;var f=new i.OutPt;return l.Pts=f,f.Idx=l.Idx,f.Pt.X=o.X,f.Pt.Y=o.Y,i.use_xyz&&(f.Pt.Z=o.Z),f.Next=f,f.Prev=f,l.IsOpen||this.SetHoleState(s,l),s.OutIdx=l.Idx,f}else{var l=this.m_PolyOuts[s.OutIdx],p=l.Pts,M=s.Side===i.EdgeSide.esLeft;if(M&&i.IntPoint.op_Equality(o,p.Pt))return p;if(!M&&i.IntPoint.op_Equality(o,p.Prev.Pt))return p.Prev;var f=new i.OutPt;return f.Idx=l.Idx,f.Pt.X=o.X,f.Pt.Y=o.Y,i.use_xyz&&(f.Pt.Z=o.Z),f.Next=p,f.Prev=p.Prev,f.Prev.Next=f,p.Prev=f,M&&(l.Pts=f),f}},i.Clipper.prototype.GetLastOutPt=function(s){var o=this.m_PolyOuts[s.OutIdx];return s.Side===i.EdgeSide.esLeft?o.Pts:o.Pts.Prev},i.Clipper.prototype.SwapPoints=function(s,o){var l=new i.IntPoint1(s.Value);s.Value.X=o.Value.X,s.Value.Y=o.Value.Y,i.use_xyz&&(s.Value.Z=o.Value.Z),o.Value.X=l.X,o.Value.Y=l.Y,i.use_xyz&&(o.Value.Z=l.Z)},i.Clipper.prototype.HorzSegmentsOverlap=function(s,o,l,f){var p;return s>o&&(p=s,s=o,o=p),l>f&&(p=l,l=f,f=p),s<f&&l<o},i.Clipper.prototype.SetHoleState=function(s,o){for(var l=s.PrevInAEL,f=null;l!==null;)l.OutIdx>=0&&l.WindDelta!==0&&(f===null?f=l:f.OutIdx===l.OutIdx&&(f=null)),l=l.PrevInAEL;f===null?(o.FirstLeft=null,o.IsHole=!1):(o.FirstLeft=this.m_PolyOuts[f.OutIdx],o.IsHole=!o.FirstLeft.IsHole)},i.Clipper.prototype.GetDx=function(s,o){return s.Y===o.Y?i.ClipperBase.horizontal:(o.X-s.X)/(o.Y-s.Y)},i.Clipper.prototype.FirstIsBottomPt=function(s,o){for(var l=s.Prev;i.IntPoint.op_Equality(l.Pt,s.Pt)&&l!==s;)l=l.Prev;var f=Math.abs(this.GetDx(s.Pt,l.Pt));for(l=s.Next;i.IntPoint.op_Equality(l.Pt,s.Pt)&&l!==s;)l=l.Next;var p=Math.abs(this.GetDx(s.Pt,l.Pt));for(l=o.Prev;i.IntPoint.op_Equality(l.Pt,o.Pt)&&l!==o;)l=l.Prev;var M=Math.abs(this.GetDx(o.Pt,l.Pt));for(l=o.Next;i.IntPoint.op_Equality(l.Pt,o.Pt)&&l!==o;)l=l.Next;var A=Math.abs(this.GetDx(o.Pt,l.Pt));return Math.max(f,p)===Math.max(M,A)&&Math.min(f,p)===Math.min(M,A)?this.Area(s)>0:f>=M&&f>=A||p>=M&&p>=A},i.Clipper.prototype.GetBottomPt=function(s){for(var o=null,l=s.Next;l!==s;)l.Pt.Y>s.Pt.Y?(s=l,o=null):l.Pt.Y===s.Pt.Y&&l.Pt.X<=s.Pt.X&&(l.Pt.X<s.Pt.X?(o=null,s=l):l.Next!==s&&l.Prev!==s&&(o=l)),l=l.Next;if(o!==null)for(;o!==l;)for(this.FirstIsBottomPt(l,o)||(s=o),o=o.Next;i.IntPoint.op_Inequality(o.Pt,s.Pt);)o=o.Next;return s},i.Clipper.prototype.GetLowermostRec=function(s,o){s.BottomPt===null&&(s.BottomPt=this.GetBottomPt(s.Pts)),o.BottomPt===null&&(o.BottomPt=this.GetBottomPt(o.Pts));var l=s.BottomPt,f=o.BottomPt;return l.Pt.Y>f.Pt.Y?s:l.Pt.Y<f.Pt.Y?o:l.Pt.X<f.Pt.X?s:l.Pt.X>f.Pt.X||l.Next===l?o:f.Next===f||this.FirstIsBottomPt(l,f)?s:o},i.Clipper.prototype.OutRec1RightOfOutRec2=function(s,o){do if(s=s.FirstLeft,s===o)return!0;while(s!==null);return!1},i.Clipper.prototype.GetOutRec=function(s){for(var o=this.m_PolyOuts[s];o!==this.m_PolyOuts[o.Idx];)o=this.m_PolyOuts[o.Idx];return o},i.Clipper.prototype.AppendPolygon=function(s,o){var l=this.m_PolyOuts[s.OutIdx],f=this.m_PolyOuts[o.OutIdx],p;this.OutRec1RightOfOutRec2(l,f)?p=f:this.OutRec1RightOfOutRec2(f,l)?p=l:p=this.GetLowermostRec(l,f);var M=l.Pts,A=M.Prev,F=f.Pts,D=F.Prev;s.Side===i.EdgeSide.esLeft?o.Side===i.EdgeSide.esLeft?(this.ReversePolyPtLinks(F),F.Next=M,M.Prev=F,A.Next=D,D.Prev=A,l.Pts=D):(D.Next=M,M.Prev=D,F.Prev=A,A.Next=F,l.Pts=F):o.Side===i.EdgeSide.esRight?(this.ReversePolyPtLinks(F),A.Next=D,D.Prev=A,F.Next=M,M.Prev=F):(A.Next=F,F.Prev=A,M.Prev=D,D.Next=M),l.BottomPt=null,p===f&&(f.FirstLeft!==l&&(l.FirstLeft=f.FirstLeft),l.IsHole=f.IsHole),f.Pts=null,f.BottomPt=null,f.FirstLeft=l;var Z=s.OutIdx,dt=o.OutIdx;s.OutIdx=-1,o.OutIdx=-1;for(var ot=this.m_ActiveEdges;ot!==null;){if(ot.OutIdx===dt){ot.OutIdx=Z,ot.Side=s.Side;break}ot=ot.NextInAEL}f.Idx=l.Idx},i.Clipper.prototype.ReversePolyPtLinks=function(s){if(s!==null){var o,l;o=s;do l=o.Next,o.Next=o.Prev,o.Prev=l,o=l;while(o!==s)}},i.Clipper.SwapSides=function(s,o){var l=s.Side;s.Side=o.Side,o.Side=l},i.Clipper.SwapPolyIndexes=function(s,o){var l=s.OutIdx;s.OutIdx=o.OutIdx,o.OutIdx=l},i.Clipper.prototype.IntersectEdges=function(s,o,l){var f=s.OutIdx>=0,p=o.OutIdx>=0;if(i.use_xyz&&this.SetZ(l,s,o),i.use_lines&&(s.WindDelta===0||o.WindDelta===0)){if(s.WindDelta===0&&o.WindDelta===0)return;s.PolyTyp===o.PolyTyp&&s.WindDelta!==o.WindDelta&&this.m_ClipType===i.ClipType.ctUnion?s.WindDelta===0?p&&(this.AddOutPt(s,l),f&&(s.OutIdx=-1)):f&&(this.AddOutPt(o,l),p&&(o.OutIdx=-1)):s.PolyTyp!==o.PolyTyp&&(s.WindDelta===0&&Math.abs(o.WindCnt)===1&&(this.m_ClipType!==i.ClipType.ctUnion||o.WindCnt2===0)?(this.AddOutPt(s,l),f&&(s.OutIdx=-1)):o.WindDelta===0&&Math.abs(s.WindCnt)===1&&(this.m_ClipType!==i.ClipType.ctUnion||s.WindCnt2===0)&&(this.AddOutPt(o,l),p&&(o.OutIdx=-1)));return}if(s.PolyTyp===o.PolyTyp)if(this.IsEvenOddFillType(s)){var M=s.WindCnt;s.WindCnt=o.WindCnt,o.WindCnt=M}else s.WindCnt+o.WindDelta===0?s.WindCnt=-s.WindCnt:s.WindCnt+=o.WindDelta,o.WindCnt-s.WindDelta===0?o.WindCnt=-o.WindCnt:o.WindCnt-=s.WindDelta;else this.IsEvenOddFillType(o)?s.WindCnt2=s.WindCnt2===0?1:0:s.WindCnt2+=o.WindDelta,this.IsEvenOddFillType(s)?o.WindCnt2=o.WindCnt2===0?1:0:o.WindCnt2-=s.WindDelta;var A,F,D,Z;s.PolyTyp===i.PolyType.ptSubject?(A=this.m_SubjFillType,D=this.m_ClipFillType):(A=this.m_ClipFillType,D=this.m_SubjFillType),o.PolyTyp===i.PolyType.ptSubject?(F=this.m_SubjFillType,Z=this.m_ClipFillType):(F=this.m_ClipFillType,Z=this.m_SubjFillType);var dt,ot;switch(A){case i.PolyFillType.pftPositive:dt=s.WindCnt;break;case i.PolyFillType.pftNegative:dt=-s.WindCnt;break;default:dt=Math.abs(s.WindCnt);break}switch(F){case i.PolyFillType.pftPositive:ot=o.WindCnt;break;case i.PolyFillType.pftNegative:ot=-o.WindCnt;break;default:ot=Math.abs(o.WindCnt);break}if(f&&p)dt!==0&&dt!==1||ot!==0&&ot!==1||s.PolyTyp!==o.PolyTyp&&this.m_ClipType!==i.ClipType.ctXor?this.AddLocalMaxPoly(s,o,l):(this.AddOutPt(s,l),this.AddOutPt(o,l),i.Clipper.SwapSides(s,o),i.Clipper.SwapPolyIndexes(s,o));else if(f)(ot===0||ot===1)&&(this.AddOutPt(s,l),i.Clipper.SwapSides(s,o),i.Clipper.SwapPolyIndexes(s,o));else if(p)(dt===0||dt===1)&&(this.AddOutPt(o,l),i.Clipper.SwapSides(s,o),i.Clipper.SwapPolyIndexes(s,o));else if((dt===0||dt===1)&&(ot===0||ot===1)){var ft,Ft;switch(D){case i.PolyFillType.pftPositive:ft=s.WindCnt2;break;case i.PolyFillType.pftNegative:ft=-s.WindCnt2;break;default:ft=Math.abs(s.WindCnt2);break}switch(Z){case i.PolyFillType.pftPositive:Ft=o.WindCnt2;break;case i.PolyFillType.pftNegative:Ft=-o.WindCnt2;break;default:Ft=Math.abs(o.WindCnt2);break}if(s.PolyTyp!==o.PolyTyp)this.AddLocalMinPoly(s,o,l);else if(dt===1&&ot===1)switch(this.m_ClipType){case i.ClipType.ctIntersection:ft>0&&Ft>0&&this.AddLocalMinPoly(s,o,l);break;case i.ClipType.ctUnion:ft<=0&&Ft<=0&&this.AddLocalMinPoly(s,o,l);break;case i.ClipType.ctDifference:(s.PolyTyp===i.PolyType.ptClip&&ft>0&&Ft>0||s.PolyTyp===i.PolyType.ptSubject&&ft<=0&&Ft<=0)&&this.AddLocalMinPoly(s,o,l);break;case i.ClipType.ctXor:this.AddLocalMinPoly(s,o,l);break}else i.Clipper.SwapSides(s,o)}},i.Clipper.prototype.DeleteFromSEL=function(s){var o=s.PrevInSEL,l=s.NextInSEL;o===null&&l===null&&s!==this.m_SortedEdges||(o!==null?o.NextInSEL=l:this.m_SortedEdges=l,l!==null&&(l.PrevInSEL=o),s.NextInSEL=null,s.PrevInSEL=null)},i.Clipper.prototype.ProcessHorizontals=function(){for(var s={};this.PopEdgeFromSEL(s);)this.ProcessHorizontal(s.v)},i.Clipper.prototype.GetHorzDirection=function(s,o){s.Bot.X<s.Top.X?(o.Left=s.Bot.X,o.Right=s.Top.X,o.Dir=i.Direction.dLeftToRight):(o.Left=s.Top.X,o.Right=s.Bot.X,o.Dir=i.Direction.dRightToLeft)},i.Clipper.prototype.ProcessHorizontal=function(s){var o={Dir:null,Left:null,Right:null};this.GetHorzDirection(s,o);for(var l=o.Dir,f=o.Left,p=o.Right,M=s.WindDelta===0,A=s,F=null;A.NextInLML!==null&&i.ClipperBase.IsHorizontal(A.NextInLML);)A=A.NextInLML;A.NextInLML===null&&(F=this.GetMaximaPair(A));var D=this.m_Maxima;if(D!==null)if(l===i.Direction.dLeftToRight){for(;D!==null&&D.X<=s.Bot.X;)D=D.Next;D!==null&&D.X>=A.Top.X&&(D=null)}else{for(;D.Next!==null&&D.Next.X<s.Bot.X;)D=D.Next;D.X<=A.Top.X&&(D=null)}for(var Z=null;;){for(var dt=s===A,ot=this.GetNextInAEL(s,l);ot!==null;){if(D!==null)if(l===i.Direction.dLeftToRight)for(;D!==null&&D.X<ot.Curr.X;)s.OutIdx>=0&&!M&&this.AddOutPt(s,new i.IntPoint2(D.X,s.Bot.Y)),D=D.Next;else for(;D!==null&&D.X>ot.Curr.X;)s.OutIdx>=0&&!M&&this.AddOutPt(s,new i.IntPoint2(D.X,s.Bot.Y)),D=D.Prev;if(l===i.Direction.dLeftToRight&&ot.Curr.X>p||l===i.Direction.dRightToLeft&&ot.Curr.X<f||ot.Curr.X===s.Top.X&&s.NextInLML!==null&&ot.Dx<s.NextInLML.Dx)break;if(s.OutIdx>=0&&!M){i.use_xyz&&(l===i.Direction.dLeftToRight?this.SetZ(ot.Curr,s,ot):this.SetZ(ot.Curr,ot,s)),Z=this.AddOutPt(s,ot.Curr);for(var ft=this.m_SortedEdges;ft!==null;){if(ft.OutIdx>=0&&this.HorzSegmentsOverlap(s.Bot.X,s.Top.X,ft.Bot.X,ft.Top.X)){var Ft=this.GetLastOutPt(ft);this.AddJoin(Ft,Z,ft.Top)}ft=ft.NextInSEL}this.AddGhostJoin(Z,s.Bot)}if(ot===F&&dt){s.OutIdx>=0&&this.AddLocalMaxPoly(s,F,s.Top),this.DeleteFromAEL(s),this.DeleteFromAEL(F);return}if(l===i.Direction.dLeftToRight){var jt=new i.IntPoint2(ot.Curr.X,s.Curr.Y);this.IntersectEdges(s,ot,jt)}else{var jt=new i.IntPoint2(ot.Curr.X,s.Curr.Y);this.IntersectEdges(ot,s,jt)}var Gt=this.GetNextInAEL(ot,l);this.SwapPositionsInAEL(s,ot),ot=Gt}if(s.NextInLML===null||!i.ClipperBase.IsHorizontal(s.NextInLML))break;s=this.UpdateEdgeIntoAEL(s),s.OutIdx>=0&&this.AddOutPt(s,s.Bot),o={Dir:l,Left:f,Right:p},this.GetHorzDirection(s,o),l=o.Dir,f=o.Left,p=o.Right}if(s.OutIdx>=0&&Z===null){Z=this.GetLastOutPt(s);for(var ft=this.m_SortedEdges;ft!==null;){if(ft.OutIdx>=0&&this.HorzSegmentsOverlap(s.Bot.X,s.Top.X,ft.Bot.X,ft.Top.X)){var Ft=this.GetLastOutPt(ft);this.AddJoin(Ft,Z,ft.Top)}ft=ft.NextInSEL}this.AddGhostJoin(Z,s.Top)}if(s.NextInLML!==null)if(s.OutIdx>=0){if(Z=this.AddOutPt(s,s.Top),s=this.UpdateEdgeIntoAEL(s),s.WindDelta===0)return;var ie=s.PrevInAEL,Gt=s.NextInAEL;if(ie!==null&&ie.Curr.X===s.Bot.X&&ie.Curr.Y===s.Bot.Y&&ie.WindDelta===0&&ie.OutIdx>=0&&ie.Curr.Y>ie.Top.Y&&i.ClipperBase.SlopesEqual3(s,ie,this.m_UseFullRange)){var Ft=this.AddOutPt(ie,s.Bot);this.AddJoin(Z,Ft,s.Top)}else if(Gt!==null&&Gt.Curr.X===s.Bot.X&&Gt.Curr.Y===s.Bot.Y&&Gt.WindDelta!==0&&Gt.OutIdx>=0&&Gt.Curr.Y>Gt.Top.Y&&i.ClipperBase.SlopesEqual3(s,Gt,this.m_UseFullRange)){var Ft=this.AddOutPt(Gt,s.Bot);this.AddJoin(Z,Ft,s.Top)}}else s=this.UpdateEdgeIntoAEL(s);else s.OutIdx>=0&&this.AddOutPt(s,s.Top),this.DeleteFromAEL(s)},i.Clipper.prototype.GetNextInAEL=function(s,o){return o===i.Direction.dLeftToRight?s.NextInAEL:s.PrevInAEL},i.Clipper.prototype.IsMinima=function(s){return s!==null&&s.Prev.NextInLML!==s&&s.Next.NextInLML!==s},i.Clipper.prototype.IsMaxima=function(s,o){return s!==null&&s.Top.Y===o&&s.NextInLML===null},i.Clipper.prototype.IsIntermediate=function(s,o){return s.Top.Y===o&&s.NextInLML!==null},i.Clipper.prototype.GetMaximaPair=function(s){return i.IntPoint.op_Equality(s.Next.Top,s.Top)&&s.Next.NextInLML===null?s.Next:i.IntPoint.op_Equality(s.Prev.Top,s.Top)&&s.Prev.NextInLML===null?s.Prev:null},i.Clipper.prototype.GetMaximaPairEx=function(s){var o=this.GetMaximaPair(s);return o===null||o.OutIdx===i.ClipperBase.Skip||o.NextInAEL===o.PrevInAEL&&!i.ClipperBase.IsHorizontal(o)?null:o},i.Clipper.prototype.ProcessIntersections=function(s){if(this.m_ActiveEdges===null)return!0;try{if(this.BuildIntersectList(s),this.m_IntersectList.length===0)return!0;if(this.m_IntersectList.length===1||this.FixupIntersectionOrder())this.ProcessIntersectList();else return!1}catch{this.m_SortedEdges=null,this.m_IntersectList.length=0,i.Error("ProcessIntersections error")}return this.m_SortedEdges=null,!0},i.Clipper.prototype.BuildIntersectList=function(s){if(this.m_ActiveEdges!==null){var o=this.m_ActiveEdges;for(this.m_SortedEdges=o;o!==null;)o.PrevInSEL=o.PrevInAEL,o.NextInSEL=o.NextInAEL,o.Curr.X=i.Clipper.TopX(o,s),o=o.NextInAEL;for(var l=!0;l&&this.m_SortedEdges!==null;){for(l=!1,o=this.m_SortedEdges;o.NextInSEL!==null;){var f=o.NextInSEL,p=new i.IntPoint0;if(o.Curr.X>f.Curr.X){this.IntersectPoint(o,f,p),p.Y<s&&(p=new i.IntPoint2(i.Clipper.TopX(o,s),s));var M=new i.IntersectNode;M.Edge1=o,M.Edge2=f,M.Pt.X=p.X,M.Pt.Y=p.Y,i.use_xyz&&(M.Pt.Z=p.Z),this.m_IntersectList.push(M),this.SwapPositionsInSEL(o,f),l=!0}else o=f}if(o.PrevInSEL!==null)o.PrevInSEL.NextInSEL=null;else break}this.m_SortedEdges=null}},i.Clipper.prototype.EdgesAdjacent=function(s){return s.Edge1.NextInSEL===s.Edge2||s.Edge1.PrevInSEL===s.Edge2},i.Clipper.IntersectNodeSort=function(s,o){return o.Pt.Y-s.Pt.Y},i.Clipper.prototype.FixupIntersectionOrder=function(){this.m_IntersectList.sort(this.m_IntersectNodeComparer),this.CopyAELToSEL();for(var s=this.m_IntersectList.length,o=0;o<s;o++){if(!this.EdgesAdjacent(this.m_IntersectList[o])){for(var l=o+1;l<s&&!this.EdgesAdjacent(this.m_IntersectList[l]);)l++;if(l===s)return!1;var f=this.m_IntersectList[o];this.m_IntersectList[o]=this.m_IntersectList[l],this.m_IntersectList[l]=f}this.SwapPositionsInSEL(this.m_IntersectList[o].Edge1,this.m_IntersectList[o].Edge2)}return!0},i.Clipper.prototype.ProcessIntersectList=function(){for(var s=0,o=this.m_IntersectList.length;s<o;s++){var l=this.m_IntersectList[s];this.IntersectEdges(l.Edge1,l.Edge2,l.Pt),this.SwapPositionsInAEL(l.Edge1,l.Edge2)}this.m_IntersectList.length=0};var ee=function(s){return s<0?Math.ceil(s-.5):Math.round(s)},me=function(s){return s<0?Math.ceil(s-.5):Math.floor(s+.5)},zt=function(s){return s<0?-Math.round(Math.abs(s)):Math.round(s)},ge=function(s){return s<0?(s-=.5,s<-2147483648?Math.ceil(s):s|0):(s+=.5,s>2147483647?Math.floor(s):s|0)};r.msie?i.Clipper.Round=ee:r.chromium?i.Clipper.Round=zt:r.safari?i.Clipper.Round=ge:i.Clipper.Round=me,i.Clipper.TopX=function(s,o){return o===s.Top.Y?s.Top.X:s.Bot.X+i.Clipper.Round(s.Dx*(o-s.Bot.Y))},i.Clipper.prototype.IntersectPoint=function(s,o,l){l.X=0,l.Y=0;var f,p;if(s.Dx===o.Dx){l.Y=s.Curr.Y,l.X=i.Clipper.TopX(s,l.Y);return}if(s.Delta.X===0)l.X=s.Bot.X,i.ClipperBase.IsHorizontal(o)?l.Y=o.Bot.Y:(p=o.Bot.Y-o.Bot.X/o.Dx,l.Y=i.Clipper.Round(l.X/o.Dx+p));else if(o.Delta.X===0)l.X=o.Bot.X,i.ClipperBase.IsHorizontal(s)?l.Y=s.Bot.Y:(f=s.Bot.Y-s.Bot.X/s.Dx,l.Y=i.Clipper.Round(l.X/s.Dx+f));else{f=s.Bot.X-s.Bot.Y*s.Dx,p=o.Bot.X-o.Bot.Y*o.Dx;var M=(p-f)/(s.Dx-o.Dx);l.Y=i.Clipper.Round(M),Math.abs(s.Dx)<Math.abs(o.Dx)?l.X=i.Clipper.Round(s.Dx*M+f):l.X=i.Clipper.Round(o.Dx*M+p)}if(l.Y<s.Top.Y||l.Y<o.Top.Y){if(s.Top.Y>o.Top.Y)return l.Y=s.Top.Y,l.X=i.Clipper.TopX(o,s.Top.Y),l.X<s.Top.X;l.Y=o.Top.Y,Math.abs(s.Dx)<Math.abs(o.Dx)?l.X=i.Clipper.TopX(s,l.Y):l.X=i.Clipper.TopX(o,l.Y)}l.Y>s.Curr.Y&&(l.Y=s.Curr.Y,Math.abs(s.Dx)>Math.abs(o.Dx)?l.X=i.Clipper.TopX(o,l.Y):l.X=i.Clipper.TopX(s,l.Y))},i.Clipper.prototype.ProcessEdgesAtTopOfScanbeam=function(s){for(var o=this.m_ActiveEdges;o!==null;){var l=this.IsMaxima(o,s);if(l){var f=this.GetMaximaPairEx(o);l=f===null||!i.ClipperBase.IsHorizontal(f)}if(l){this.StrictlySimple&&this.InsertMaxima(o.Top.X);var p=o.PrevInAEL;this.DoMaxima(o),p===null?o=this.m_ActiveEdges:o=p.NextInAEL}else{if(this.IsIntermediate(o,s)&&i.ClipperBase.IsHorizontal(o.NextInLML)?(o=this.UpdateEdgeIntoAEL(o),o.OutIdx>=0&&this.AddOutPt(o,o.Bot),this.AddEdgeToSEL(o)):(o.Curr.X=i.Clipper.TopX(o,s),o.Curr.Y=s),i.use_xyz&&(o.Top.Y===s?o.Curr.Z=o.Top.Z:o.Bot.Y===s?o.Curr.Z=o.Bot.Z:o.Curr.Z=0),this.StrictlySimple){var p=o.PrevInAEL;if(o.OutIdx>=0&&o.WindDelta!==0&&p!==null&&p.OutIdx>=0&&p.Curr.X===o.Curr.X&&p.WindDelta!==0){var M=new i.IntPoint1(o.Curr);i.use_xyz&&this.SetZ(M,p,o);var A=this.AddOutPt(p,M),F=this.AddOutPt(o,M);this.AddJoin(A,F,M)}}o=o.NextInAEL}}for(this.ProcessHorizontals(),this.m_Maxima=null,o=this.m_ActiveEdges;o!==null;){if(this.IsIntermediate(o,s)){var A=null;o.OutIdx>=0&&(A=this.AddOutPt(o,o.Top)),o=this.UpdateEdgeIntoAEL(o);var p=o.PrevInAEL,D=o.NextInAEL;if(p!==null&&p.Curr.X===o.Bot.X&&p.Curr.Y===o.Bot.Y&&A!==null&&p.OutIdx>=0&&p.Curr.Y===p.Top.Y&&i.ClipperBase.SlopesEqual5(o.Curr,o.Top,p.Curr,p.Top,this.m_UseFullRange)&&o.WindDelta!==0&&p.WindDelta!==0){var F=this.AddOutPt(ePrev2,o.Bot);this.AddJoin(A,F,o.Top)}else if(D!==null&&D.Curr.X===o.Bot.X&&D.Curr.Y===o.Bot.Y&&A!==null&&D.OutIdx>=0&&D.Curr.Y===D.Top.Y&&i.ClipperBase.SlopesEqual5(o.Curr,o.Top,D.Curr,D.Top,this.m_UseFullRange)&&o.WindDelta!==0&&D.WindDelta!==0){var F=this.AddOutPt(D,o.Bot);this.AddJoin(A,F,o.Top)}}o=o.NextInAEL}},i.Clipper.prototype.DoMaxima=function(s){var o=this.GetMaximaPairEx(s);if(o===null){s.OutIdx>=0&&this.AddOutPt(s,s.Top),this.DeleteFromAEL(s);return}for(var l=s.NextInAEL;l!==null&&l!==o;)this.IntersectEdges(s,l,s.Top),this.SwapPositionsInAEL(s,l),l=s.NextInAEL;s.OutIdx===-1&&o.OutIdx===-1?(this.DeleteFromAEL(s),this.DeleteFromAEL(o)):s.OutIdx>=0&&o.OutIdx>=0?(s.OutIdx>=0&&this.AddLocalMaxPoly(s,o,s.Top),this.DeleteFromAEL(s),this.DeleteFromAEL(o)):i.use_lines&&s.WindDelta===0?(s.OutIdx>=0&&(this.AddOutPt(s,s.Top),s.OutIdx=i.ClipperBase.Unassigned),this.DeleteFromAEL(s),o.OutIdx>=0&&(this.AddOutPt(o,s.Top),o.OutIdx=i.ClipperBase.Unassigned),this.DeleteFromAEL(o)):i.Error("DoMaxima error")},i.Clipper.ReversePaths=function(s){for(var o=0,l=s.length;o<l;o++)s[o].reverse()},i.Clipper.Orientation=function(s){return i.Clipper.Area(s)>=0},i.Clipper.prototype.PointCount=function(s){if(s===null)return 0;var o=0,l=s;do o++,l=l.Next;while(l!==s);return o},i.Clipper.prototype.BuildResult=function(s){i.Clear(s);for(var o=0,l=this.m_PolyOuts.length;o<l;o++){var f=this.m_PolyOuts[o];if(f.Pts!==null){var p=f.Pts.Prev,M=this.PointCount(p);if(!(M<2)){for(var A=new Array(M),F=0;F<M;F++)A[F]=p.Pt,p=p.Prev;s.push(A)}}}},i.Clipper.prototype.BuildResult2=function(s){s.Clear();for(var o=0,l=this.m_PolyOuts.length;o<l;o++){var f=this.m_PolyOuts[o],p=this.PointCount(f.Pts);if(!(f.IsOpen&&p<2||!f.IsOpen&&p<3)){this.FixHoleLinkage(f);var M=new i.PolyNode;s.m_AllPolys.push(M),f.PolyNode=M,M.m_polygon.length=p;for(var A=f.Pts.Prev,F=0;F<p;F++)M.m_polygon[F]=A.Pt,A=A.Prev}}for(var o=0,l=this.m_PolyOuts.length;o<l;o++){var f=this.m_PolyOuts[o];f.PolyNode!==null&&(f.IsOpen?(f.PolyNode.IsOpen=!0,s.AddChild(f.PolyNode)):f.FirstLeft!==null&&f.FirstLeft.PolyNode!==null?f.FirstLeft.PolyNode.AddChild(f.PolyNode):s.AddChild(f.PolyNode))}},i.Clipper.prototype.FixupOutPolyline=function(s){for(var o=s.Pts,l=o.Prev;o!==l;)if(o=o.Next,i.IntPoint.op_Equality(o.Pt,o.Prev.Pt)){o===l&&(l=o.Prev);var f=o.Prev;f.Next=o.Next,o.Next.Prev=f,o=f}o===o.Prev&&(s.Pts=null)},i.Clipper.prototype.FixupOutPolygon=function(s){var o=null;s.BottomPt=null;for(var l=s.Pts,f=this.PreserveCollinear||this.StrictlySimple;;){if(l.Prev===l||l.Prev===l.Next){s.Pts=null;return}if(i.IntPoint.op_Equality(l.Pt,l.Next.Pt)||i.IntPoint.op_Equality(l.Pt,l.Prev.Pt)||i.ClipperBase.SlopesEqual4(l.Prev.Pt,l.Pt,l.Next.Pt,this.m_UseFullRange)&&(!f||!this.Pt2IsBetweenPt1AndPt3(l.Prev.Pt,l.Pt,l.Next.Pt)))o=null,l.Prev.Next=l.Next,l.Next.Prev=l.Prev,l=l.Prev;else{if(l===o)break;o===null&&(o=l),l=l.Next}}s.Pts=l},i.Clipper.prototype.DupOutPt=function(s,o){var l=new i.OutPt;return l.Pt.X=s.Pt.X,l.Pt.Y=s.Pt.Y,i.use_xyz&&(l.Pt.Z=s.Pt.Z),l.Idx=s.Idx,o?(l.Next=s.Next,l.Prev=s,s.Next.Prev=l,s.Next=l):(l.Prev=s.Prev,l.Next=s,s.Prev.Next=l,s.Prev=l),l},i.Clipper.prototype.GetOverlap=function(s,o,l,f,p){return s<o?l<f?(p.Left=Math.max(s,l),p.Right=Math.min(o,f)):(p.Left=Math.max(s,f),p.Right=Math.min(o,l)):l<f?(p.Left=Math.max(o,l),p.Right=Math.min(s,f)):(p.Left=Math.max(o,f),p.Right=Math.min(s,l)),p.Left<p.Right},i.Clipper.prototype.JoinHorz=function(s,o,l,f,p,M){var A=s.Pt.X>o.Pt.X?i.Direction.dRightToLeft:i.Direction.dLeftToRight,F=l.Pt.X>f.Pt.X?i.Direction.dRightToLeft:i.Direction.dLeftToRight;if(A===F)return!1;if(A===i.Direction.dLeftToRight){for(;s.Next.Pt.X<=p.X&&s.Next.Pt.X>=s.Pt.X&&s.Next.Pt.Y===p.Y;)s=s.Next;M&&s.Pt.X!==p.X&&(s=s.Next),o=this.DupOutPt(s,!M),i.IntPoint.op_Inequality(o.Pt,p)&&(s=o,s.Pt.X=p.X,s.Pt.Y=p.Y,i.use_xyz&&(s.Pt.Z=p.Z),o=this.DupOutPt(s,!M))}else{for(;s.Next.Pt.X>=p.X&&s.Next.Pt.X<=s.Pt.X&&s.Next.Pt.Y===p.Y;)s=s.Next;!M&&s.Pt.X!==p.X&&(s=s.Next),o=this.DupOutPt(s,M),i.IntPoint.op_Inequality(o.Pt,p)&&(s=o,s.Pt.X=p.X,s.Pt.Y=p.Y,i.use_xyz&&(s.Pt.Z=p.Z),o=this.DupOutPt(s,M))}if(F===i.Direction.dLeftToRight){for(;l.Next.Pt.X<=p.X&&l.Next.Pt.X>=l.Pt.X&&l.Next.Pt.Y===p.Y;)l=l.Next;M&&l.Pt.X!==p.X&&(l=l.Next),f=this.DupOutPt(l,!M),i.IntPoint.op_Inequality(f.Pt,p)&&(l=f,l.Pt.X=p.X,l.Pt.Y=p.Y,i.use_xyz&&(l.Pt.Z=p.Z),f=this.DupOutPt(l,!M))}else{for(;l.Next.Pt.X>=p.X&&l.Next.Pt.X<=l.Pt.X&&l.Next.Pt.Y===p.Y;)l=l.Next;!M&&l.Pt.X!==p.X&&(l=l.Next),f=this.DupOutPt(l,M),i.IntPoint.op_Inequality(f.Pt,p)&&(l=f,l.Pt.X=p.X,l.Pt.Y=p.Y,i.use_xyz&&(l.Pt.Z=p.Z),f=this.DupOutPt(l,M))}return A===i.Direction.dLeftToRight===M?(s.Prev=l,l.Next=s,o.Next=f,f.Prev=o):(s.Next=l,l.Prev=s,o.Prev=f,f.Next=o),!0},i.Clipper.prototype.JoinPoints=function(s,o,l){var f=s.OutPt1,p=new i.OutPt,M=s.OutPt2,A=new i.OutPt,F=s.OutPt1.Pt.Y===s.OffPt.Y;if(F&&i.IntPoint.op_Equality(s.OffPt,s.OutPt1.Pt)&&i.IntPoint.op_Equality(s.OffPt,s.OutPt2.Pt)){if(o!==l)return!1;for(p=s.OutPt1.Next;p!==f&&i.IntPoint.op_Equality(p.Pt,s.OffPt);)p=p.Next;var D=p.Pt.Y>s.OffPt.Y;for(A=s.OutPt2.Next;A!==M&&i.IntPoint.op_Equality(A.Pt,s.OffPt);)A=A.Next;var Z=A.Pt.Y>s.OffPt.Y;return D===Z?!1:D?(p=this.DupOutPt(f,!1),A=this.DupOutPt(M,!0),f.Prev=M,M.Next=f,p.Next=A,A.Prev=p,s.OutPt1=f,s.OutPt2=p,!0):(p=this.DupOutPt(f,!0),A=this.DupOutPt(M,!1),f.Next=M,M.Prev=f,p.Prev=A,A.Next=p,s.OutPt1=f,s.OutPt2=p,!0)}else if(F){for(p=f;f.Prev.Pt.Y===f.Pt.Y&&f.Prev!==p&&f.Prev!==M;)f=f.Prev;for(;p.Next.Pt.Y===p.Pt.Y&&p.Next!==f&&p.Next!==M;)p=p.Next;if(p.Next===f||p.Next===M)return!1;for(A=M;M.Prev.Pt.Y===M.Pt.Y&&M.Prev!==A&&M.Prev!==p;)M=M.Prev;for(;A.Next.Pt.Y===A.Pt.Y&&A.Next!==M&&A.Next!==f;)A=A.Next;if(A.Next===M||A.Next===f)return!1;var dt={Left:null,Right:null};if(!this.GetOverlap(f.Pt.X,p.Pt.X,M.Pt.X,A.Pt.X,dt))return!1;var ot=dt.Left,ft=dt.Right,Ft=new i.IntPoint0,jt;return f.Pt.X>=ot&&f.Pt.X<=ft?(Ft.X=f.Pt.X,Ft.Y=f.Pt.Y,i.use_xyz&&(Ft.Z=f.Pt.Z),jt=f.Pt.X>p.Pt.X):M.Pt.X>=ot&&M.Pt.X<=ft?(Ft.X=M.Pt.X,Ft.Y=M.Pt.Y,i.use_xyz&&(Ft.Z=M.Pt.Z),jt=M.Pt.X>A.Pt.X):p.Pt.X>=ot&&p.Pt.X<=ft?(Ft.X=p.Pt.X,Ft.Y=p.Pt.Y,i.use_xyz&&(Ft.Z=p.Pt.Z),jt=p.Pt.X>f.Pt.X):(Ft.X=A.Pt.X,Ft.Y=A.Pt.Y,i.use_xyz&&(Ft.Z=A.Pt.Z),jt=A.Pt.X>M.Pt.X),s.OutPt1=f,s.OutPt2=M,this.JoinHorz(f,p,M,A,Ft,jt)}else{for(p=f.Next;i.IntPoint.op_Equality(p.Pt,f.Pt)&&p!==f;)p=p.Next;var Gt=p.Pt.Y>f.Pt.Y||!i.ClipperBase.SlopesEqual4(f.Pt,p.Pt,s.OffPt,this.m_UseFullRange);if(Gt){for(p=f.Prev;i.IntPoint.op_Equality(p.Pt,f.Pt)&&p!==f;)p=p.Prev;if(p.Pt.Y>f.Pt.Y||!i.ClipperBase.SlopesEqual4(f.Pt,p.Pt,s.OffPt,this.m_UseFullRange))return!1}for(A=M.Next;i.IntPoint.op_Equality(A.Pt,M.Pt)&&A!==M;)A=A.Next;var ie=A.Pt.Y>M.Pt.Y||!i.ClipperBase.SlopesEqual4(M.Pt,A.Pt,s.OffPt,this.m_UseFullRange);if(ie){for(A=M.Prev;i.IntPoint.op_Equality(A.Pt,M.Pt)&&A!==M;)A=A.Prev;if(A.Pt.Y>M.Pt.Y||!i.ClipperBase.SlopesEqual4(M.Pt,A.Pt,s.OffPt,this.m_UseFullRange))return!1}return p===f||A===M||p===A||o===l&&Gt===ie?!1:Gt?(p=this.DupOutPt(f,!1),A=this.DupOutPt(M,!0),f.Prev=M,M.Next=f,p.Next=A,A.Prev=p,s.OutPt1=f,s.OutPt2=p,!0):(p=this.DupOutPt(f,!0),A=this.DupOutPt(M,!1),f.Next=M,M.Prev=f,p.Prev=A,A.Next=p,s.OutPt1=f,s.OutPt2=p,!0)}},i.Clipper.GetBounds=function(s){for(var o=0,l=s.length;o<l&&s[o].length===0;)o++;if(o===l)return new i.IntRect(0,0,0,0);var f=new i.IntRect;for(f.left=s[o][0].X,f.right=f.left,f.top=s[o][0].Y,f.bottom=f.top;o<l;o++)for(var p=0,M=s[o].length;p<M;p++)s[o][p].X<f.left?f.left=s[o][p].X:s[o][p].X>f.right&&(f.right=s[o][p].X),s[o][p].Y<f.top?f.top=s[o][p].Y:s[o][p].Y>f.bottom&&(f.bottom=s[o][p].Y);return f},i.Clipper.prototype.GetBounds2=function(s){var o=s,l=new i.IntRect;for(l.left=s.Pt.X,l.right=s.Pt.X,l.top=s.Pt.Y,l.bottom=s.Pt.Y,s=s.Next;s!==o;)s.Pt.X<l.left&&(l.left=s.Pt.X),s.Pt.X>l.right&&(l.right=s.Pt.X),s.Pt.Y<l.top&&(l.top=s.Pt.Y),s.Pt.Y>l.bottom&&(l.bottom=s.Pt.Y),s=s.Next;return l},i.Clipper.PointInPolygon=function(s,o){var l=0,f=o.length;if(f<3)return 0;for(var p=o[0],M=1;M<=f;++M){var A=M===f?o[0]:o[M];if(A.Y===s.Y&&(A.X===s.X||p.Y===s.Y&&A.X>s.X==p.X<s.X))return-1;if(p.Y<s.Y!=A.Y<s.Y){if(p.X>=s.X)if(A.X>s.X)l=1-l;else{var F=(p.X-s.X)*(A.Y-s.Y)-(A.X-s.X)*(p.Y-s.Y);if(F===0)return-1;F>0==A.Y>p.Y&&(l=1-l)}else if(A.X>s.X){var F=(p.X-s.X)*(A.Y-s.Y)-(A.X-s.X)*(p.Y-s.Y);if(F===0)return-1;F>0==A.Y>p.Y&&(l=1-l)}}p=A}return l},i.Clipper.prototype.PointInPolygon=function(s,o){var l=0,f=o,p=s.X,M=s.Y,A=o.Pt.X,F=o.Pt.Y;do{o=o.Next;var D=o.Pt.X,Z=o.Pt.Y;if(Z===M&&(D===p||F===M&&D>p==A<p))return-1;if(F<M!=Z<M){if(A>=p)if(D>p)l=1-l;else{var dt=(A-p)*(Z-M)-(D-p)*(F-M);if(dt===0)return-1;dt>0==Z>F&&(l=1-l)}else if(D>p){var dt=(A-p)*(Z-M)-(D-p)*(F-M);if(dt===0)return-1;dt>0==Z>F&&(l=1-l)}}A=D,F=Z}while(f!==o);return l},i.Clipper.prototype.Poly2ContainsPoly1=function(s,o){var l=s;do{var f=this.PointInPolygon(l.Pt,o);if(f>=0)return f>0;l=l.Next}while(l!==s);return!0},i.Clipper.prototype.FixupFirstLefts1=function(s,o){for(var l,f,p=0,M=this.m_PolyOuts.length;p<M;p++)l=this.m_PolyOuts[p],f=i.Clipper.ParseFirstLeft(l.FirstLeft),l.Pts!==null&&f===s&&this.Poly2ContainsPoly1(l.Pts,o.Pts)&&(l.FirstLeft=o)},i.Clipper.prototype.FixupFirstLefts2=function(s,o){for(var l=o.FirstLeft,f,p,M=0,A=this.m_PolyOuts.length;M<A;M++)f=this.m_PolyOuts[M],!(f.Pts===null||f===o||f===s)&&(p=i.Clipper.ParseFirstLeft(f.FirstLeft),!(p!==l&&p!==s&&p!==o)&&(this.Poly2ContainsPoly1(f.Pts,s.Pts)?f.FirstLeft=s:this.Poly2ContainsPoly1(f.Pts,o.Pts)?f.FirstLeft=o:(f.FirstLeft===s||f.FirstLeft===o)&&(f.FirstLeft=l)))},i.Clipper.prototype.FixupFirstLefts3=function(s,o){for(var l,f,p=0,M=this.m_PolyOuts.length;p<M;p++)l=this.m_PolyOuts[p],f=i.Clipper.ParseFirstLeft(l.FirstLeft),l.Pts!==null&&f===s&&(l.FirstLeft=o)},i.Clipper.ParseFirstLeft=function(s){for(;s!==null&&s.Pts===null;)s=s.FirstLeft;return s},i.Clipper.prototype.JoinCommonEdges=function(){for(var s=0,o=this.m_Joins.length;s<o;s++){var l=this.m_Joins[s],f=this.GetOutRec(l.OutPt1.Idx),p=this.GetOutRec(l.OutPt2.Idx);if(!(f.Pts===null||p.Pts===null)&&!(f.IsOpen||p.IsOpen)){var M;f===p?M=f:this.OutRec1RightOfOutRec2(f,p)?M=p:this.OutRec1RightOfOutRec2(p,f)?M=f:M=this.GetLowermostRec(f,p),this.JoinPoints(l,f,p)&&(f===p?(f.Pts=l.OutPt1,f.BottomPt=null,p=this.CreateOutRec(),p.Pts=l.OutPt2,this.UpdateOutPtIdxs(p),this.Poly2ContainsPoly1(p.Pts,f.Pts)?(p.IsHole=!f.IsHole,p.FirstLeft=f,this.m_UsingPolyTree&&this.FixupFirstLefts2(p,f),(p.IsHole^this.ReverseSolution)==this.Area$1(p)>0&&this.ReversePolyPtLinks(p.Pts)):this.Poly2ContainsPoly1(f.Pts,p.Pts)?(p.IsHole=f.IsHole,f.IsHole=!p.IsHole,p.FirstLeft=f.FirstLeft,f.FirstLeft=p,this.m_UsingPolyTree&&this.FixupFirstLefts2(f,p),(f.IsHole^this.ReverseSolution)==this.Area$1(f)>0&&this.ReversePolyPtLinks(f.Pts)):(p.IsHole=f.IsHole,p.FirstLeft=f.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(f,p))):(p.Pts=null,p.BottomPt=null,p.Idx=f.Idx,f.IsHole=M.IsHole,M===p&&(f.FirstLeft=p.FirstLeft),p.FirstLeft=f,this.m_UsingPolyTree&&this.FixupFirstLefts3(p,f)))}}},i.Clipper.prototype.UpdateOutPtIdxs=function(s){var o=s.Pts;do o.Idx=s.Idx,o=o.Prev;while(o!==s.Pts)},i.Clipper.prototype.DoSimplePolygons=function(){for(var s=0;s<this.m_PolyOuts.length;){var o=this.m_PolyOuts[s++],l=o.Pts;if(!(l===null||o.IsOpen))do{for(var f=l.Next;f!==o.Pts;){if(i.IntPoint.op_Equality(l.Pt,f.Pt)&&f.Next!==l&&f.Prev!==l){var p=l.Prev,M=f.Prev;l.Prev=M,M.Next=l,f.Prev=p,p.Next=f,o.Pts=l;var A=this.CreateOutRec();A.Pts=f,this.UpdateOutPtIdxs(A),this.Poly2ContainsPoly1(A.Pts,o.Pts)?(A.IsHole=!o.IsHole,A.FirstLeft=o,this.m_UsingPolyTree&&this.FixupFirstLefts2(A,o)):this.Poly2ContainsPoly1(o.Pts,A.Pts)?(A.IsHole=o.IsHole,o.IsHole=!A.IsHole,A.FirstLeft=o.FirstLeft,o.FirstLeft=A,this.m_UsingPolyTree&&this.FixupFirstLefts2(o,A)):(A.IsHole=o.IsHole,A.FirstLeft=o.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(o,A)),f=l}f=f.Next}l=l.Next}while(l!==o.Pts)}},i.Clipper.Area=function(s){if(!Array.isArray(s))return 0;var o=s.length;if(o<3)return 0;for(var l=0,f=0,p=o-1;f<o;++f)l+=(s[p].X+s[f].X)*(s[p].Y-s[f].Y),p=f;return-l*.5},i.Clipper.prototype.Area=function(s){var o=s;if(s===null)return 0;var l=0;do l=l+(s.Prev.Pt.X+s.Pt.X)*(s.Prev.Pt.Y-s.Pt.Y),s=s.Next;while(s!==o);return l*.5},i.Clipper.prototype.Area$1=function(s){return this.Area(s.Pts)},i.Clipper.SimplifyPolygon=function(s,o){var l=new Array,f=new i.Clipper(0);return f.StrictlySimple=!0,f.AddPath(s,i.PolyType.ptSubject,!0),f.Execute(i.ClipType.ctUnion,l,o,o),l},i.Clipper.SimplifyPolygons=function(s,o){typeof o>"u"&&(o=i.PolyFillType.pftEvenOdd);var l=new Array,f=new i.Clipper(0);return f.StrictlySimple=!0,f.AddPaths(s,i.PolyType.ptSubject,!0),f.Execute(i.ClipType.ctUnion,l,o,o),l},i.Clipper.DistanceSqrd=function(s,o){var l=s.X-o.X,f=s.Y-o.Y;return l*l+f*f},i.Clipper.DistanceFromLineSqrd=function(s,o,l){var f=o.Y-l.Y,p=l.X-o.X,M=f*o.X+p*o.Y;return M=f*s.X+p*s.Y-M,M*M/(f*f+p*p)},i.Clipper.SlopesNearCollinear=function(s,o,l,f){return Math.abs(s.X-o.X)>Math.abs(s.Y-o.Y)?s.X>o.X==s.X<l.X?i.Clipper.DistanceFromLineSqrd(s,o,l)<f:o.X>s.X==o.X<l.X?i.Clipper.DistanceFromLineSqrd(o,s,l)<f:i.Clipper.DistanceFromLineSqrd(l,s,o)<f:s.Y>o.Y==s.Y<l.Y?i.Clipper.DistanceFromLineSqrd(s,o,l)<f:o.Y>s.Y==o.Y<l.Y?i.Clipper.DistanceFromLineSqrd(o,s,l)<f:i.Clipper.DistanceFromLineSqrd(l,s,o)<f},i.Clipper.PointsAreClose=function(s,o,l){var f=s.X-o.X,p=s.Y-o.Y;return f*f+p*p<=l},i.Clipper.ExcludeOp=function(s){var o=s.Prev;return o.Next=s.Next,s.Next.Prev=o,o.Idx=0,o},i.Clipper.CleanPolygon=function(s,o){typeof o>"u"&&(o=1.415);var l=s.length;if(l===0)return new Array;for(var f=new Array(l),p=0;p<l;++p)f[p]=new i.OutPt;for(var p=0;p<l;++p)f[p].Pt=s[p],f[p].Next=f[(p+1)%l],f[p].Next.Prev=f[p],f[p].Idx=0;for(var M=o*o,A=f[0];A.Idx===0&&A.Next!==A.Prev;)i.Clipper.PointsAreClose(A.Pt,A.Prev.Pt,M)?(A=i.Clipper.ExcludeOp(A),l--):i.Clipper.PointsAreClose(A.Prev.Pt,A.Next.Pt,M)?(i.Clipper.ExcludeOp(A.Next),A=i.Clipper.ExcludeOp(A),l-=2):i.Clipper.SlopesNearCollinear(A.Prev.Pt,A.Pt,A.Next.Pt,M)?(A=i.Clipper.ExcludeOp(A),l--):(A.Idx=1,A=A.Next);l<3&&(l=0);for(var F=new Array(l),p=0;p<l;++p)F[p]=new i.IntPoint1(A.Pt),A=A.Next;return f=null,F},i.Clipper.CleanPolygons=function(s,o){for(var l=new Array(s.length),f=0,p=s.length;f<p;f++)l[f]=i.Clipper.CleanPolygon(s[f],o);return l},i.Clipper.Minkowski=function(s,o,l,f){var p=f?1:0,M=s.length,A=o.length,F=new Array;if(l)for(var D=0;D<A;D++){for(var Z=new Array(M),dt=0,ot=s.length,ft=s[dt];dt<ot;dt++,ft=s[dt])Z[dt]=new i.IntPoint2(o[D].X+ft.X,o[D].Y+ft.Y);F.push(Z)}else for(var D=0;D<A;D++){for(var Z=new Array(M),dt=0,ot=s.length,ft=s[dt];dt<ot;dt++,ft=s[dt])Z[dt]=new i.IntPoint2(o[D].X-ft.X,o[D].Y-ft.Y);F.push(Z)}for(var Ft=new Array,D=0;D<A-1+p;D++)for(var dt=0;dt<M;dt++){var jt=new Array;jt.push(F[D%A][dt%M]),jt.push(F[(D+1)%A][dt%M]),jt.push(F[(D+1)%A][(dt+1)%M]),jt.push(F[D%A][(dt+1)%M]),i.Clipper.Orientation(jt)||jt.reverse(),Ft.push(jt)}return Ft},i.Clipper.MinkowskiSum=function(s,o,l){if(o[0]instanceof Array){for(var p=o,A=new i.Paths,M=new i.Clipper,F=0;F<p.length;++F){var D=i.Clipper.Minkowski(s,p[F],!0,l);if(M.AddPaths(D,i.PolyType.ptSubject,!0),l){var f=i.Clipper.TranslatePath(p[F],s[0]);M.AddPath(f,i.PolyType.ptClip,!0)}}return M.Execute(i.ClipType.ctUnion,A,i.PolyFillType.pftNonZero,i.PolyFillType.pftNonZero),A}else{var f=o,p=i.Clipper.Minkowski(s,f,!0,l),M=new i.Clipper;return M.AddPaths(p,i.PolyType.ptSubject,!0),M.Execute(i.ClipType.ctUnion,p,i.PolyFillType.pftNonZero,i.PolyFillType.pftNonZero),p}},i.Clipper.TranslatePath=function(s,o){for(var l=new i.Path,f=0;f<s.length;f++)l.push(new i.IntPoint2(s[f].X+o.X,s[f].Y+o.Y));return l},i.Clipper.MinkowskiDiff=function(s,o){var l=i.Clipper.Minkowski(s,o,!1,!0),f=new i.Clipper;return f.AddPaths(l,i.PolyType.ptSubject,!0),f.Execute(i.ClipType.ctUnion,l,i.PolyFillType.pftNonZero,i.PolyFillType.pftNonZero),l},i.Clipper.PolyTreeToPaths=function(s){var o=new Array;return i.Clipper.AddPolyNodeToPaths(s,i.Clipper.NodeType.ntAny,o),o},i.Clipper.AddPolyNodeToPaths=function(s,o,l){var f=!0;switch(o){case i.Clipper.NodeType.ntOpen:return;case i.Clipper.NodeType.ntClosed:f=!s.IsOpen;break;default:break}s.m_polygon.length>0&&f&&l.push(s.m_polygon);for(var p=0,M=s.Childs(),A=M.length,F=M[p];p<A;p++,F=M[p])i.Clipper.AddPolyNodeToPaths(F,o,l)},i.Clipper.OpenPathsFromPolyTree=function(s){for(var o=new i.Paths,l=0,f=s.ChildCount();l<f;l++)s.Childs()[l].IsOpen&&o.push(s.Childs()[l].m_polygon);return o},i.Clipper.ClosedPathsFromPolyTree=function(s){var o=new i.Paths;return i.Clipper.AddPolyNodeToPaths(s,i.Clipper.NodeType.ntClosed,o),o},kt(i.Clipper,i.ClipperBase),i.Clipper.NodeType={ntAny:0,ntOpen:1,ntClosed:2},i.ClipperOffset=function(s,o){typeof s>"u"&&(s=2),typeof o>"u"&&(o=i.ClipperOffset.def_arc_tolerance),this.m_destPolys=new i.Paths,this.m_srcPoly=new i.Path,this.m_destPoly=new i.Path,this.m_normals=new Array,this.m_delta=0,this.m_sinA=0,this.m_sin=0,this.m_cos=0,this.m_miterLim=0,this.m_StepsPerRad=0,this.m_lowest=new i.IntPoint0,this.m_polyNodes=new i.PolyNode,this.MiterLimit=s,this.ArcTolerance=o,this.m_lowest.X=-1},i.ClipperOffset.two_pi=6.28318530717959,i.ClipperOffset.def_arc_tolerance=.25,i.ClipperOffset.prototype.Clear=function(){i.Clear(this.m_polyNodes.Childs()),this.m_lowest.X=-1},i.ClipperOffset.Round=i.Clipper.Round,i.ClipperOffset.prototype.AddPath=function(s,o,l){var f=s.length-1;if(!(f<0)){var p=new i.PolyNode;if(p.m_jointype=o,p.m_endtype=l,l===i.EndType.etClosedLine||l===i.EndType.etClosedPolygon)for(;f>0&&i.IntPoint.op_Equality(s[0],s[f]);)f--;p.m_polygon.push(s[0]);for(var M=0,A=0,F=1;F<=f;F++)i.IntPoint.op_Inequality(p.m_polygon[M],s[F])&&(M++,p.m_polygon.push(s[F]),(s[F].Y>p.m_polygon[A].Y||s[F].Y===p.m_polygon[A].Y&&s[F].X<p.m_polygon[A].X)&&(A=M));if(!(l===i.EndType.etClosedPolygon&&M<2)&&(this.m_polyNodes.AddChild(p),l===i.EndType.etClosedPolygon))if(this.m_lowest.X<0)this.m_lowest=new i.IntPoint2(this.m_polyNodes.ChildCount()-1,A);else{var D=this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon[this.m_lowest.Y];(p.m_polygon[A].Y>D.Y||p.m_polygon[A].Y===D.Y&&p.m_polygon[A].X<D.X)&&(this.m_lowest=new i.IntPoint2(this.m_polyNodes.ChildCount()-1,A))}}},i.ClipperOffset.prototype.AddPaths=function(s,o,l){for(var f=0,p=s.length;f<p;f++)this.AddPath(s[f],o,l)},i.ClipperOffset.prototype.FixOrientations=function(){if(this.m_lowest.X>=0&&!i.Clipper.Orientation(this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon))for(var s=0;s<this.m_polyNodes.ChildCount();s++){var o=this.m_polyNodes.Childs()[s];(o.m_endtype===i.EndType.etClosedPolygon||o.m_endtype===i.EndType.etClosedLine&&i.Clipper.Orientation(o.m_polygon))&&o.m_polygon.reverse()}else for(var s=0;s<this.m_polyNodes.ChildCount();s++){var o=this.m_polyNodes.Childs()[s];o.m_endtype===i.EndType.etClosedLine&&!i.Clipper.Orientation(o.m_polygon)&&o.m_polygon.reverse()}},i.ClipperOffset.GetUnitNormal=function(s,o){var l=o.X-s.X,f=o.Y-s.Y;if(l===0&&f===0)return new i.DoublePoint2(0,0);var p=1/Math.sqrt(l*l+f*f);return l*=p,f*=p,new i.DoublePoint2(f,-l)},i.ClipperOffset.prototype.DoOffset=function(s){if(this.m_destPolys=new Array,this.m_delta=s,i.ClipperBase.near_zero(s)){for(var o=0;o<this.m_polyNodes.ChildCount();o++){var l=this.m_polyNodes.Childs()[o];l.m_endtype===i.EndType.etClosedPolygon&&this.m_destPolys.push(l.m_polygon)}return}this.MiterLimit>2?this.m_miterLim=2/(this.MiterLimit*this.MiterLimit):this.m_miterLim=.5;var f;this.ArcTolerance<=0?f=i.ClipperOffset.def_arc_tolerance:this.ArcTolerance>Math.abs(s)*i.ClipperOffset.def_arc_tolerance?f=Math.abs(s)*i.ClipperOffset.def_arc_tolerance:f=this.ArcTolerance;var p=3.14159265358979/Math.acos(1-f/Math.abs(s));this.m_sin=Math.sin(i.ClipperOffset.two_pi/p),this.m_cos=Math.cos(i.ClipperOffset.two_pi/p),this.m_StepsPerRad=p/i.ClipperOffset.two_pi,s<0&&(this.m_sin=-this.m_sin);for(var o=0;o<this.m_polyNodes.ChildCount();o++){var l=this.m_polyNodes.Childs()[o];this.m_srcPoly=l.m_polygon;var M=this.m_srcPoly.length;if(!(M===0||s<=0&&(M<3||l.m_endtype!==i.EndType.etClosedPolygon))){if(this.m_destPoly=new Array,M===1){if(l.m_jointype===i.JoinType.jtRound)for(var A=1,F=0,D=1;D<=p;D++){this.m_destPoly.push(new i.IntPoint2(i.ClipperOffset.Round(this.m_srcPoly[0].X+A*s),i.ClipperOffset.Round(this.m_srcPoly[0].Y+F*s)));var Z=A;A=A*this.m_cos-this.m_sin*F,F=Z*this.m_sin+F*this.m_cos}else for(var A=-1,F=-1,D=0;D<4;++D)this.m_destPoly.push(new i.IntPoint2(i.ClipperOffset.Round(this.m_srcPoly[0].X+A*s),i.ClipperOffset.Round(this.m_srcPoly[0].Y+F*s))),A<0?A=1:F<0?F=1:A=-1;this.m_destPolys.push(this.m_destPoly);continue}this.m_normals.length=0;for(var D=0;D<M-1;D++)this.m_normals.push(i.ClipperOffset.GetUnitNormal(this.m_srcPoly[D],this.m_srcPoly[D+1]));if(l.m_endtype===i.EndType.etClosedLine||l.m_endtype===i.EndType.etClosedPolygon?this.m_normals.push(i.ClipperOffset.GetUnitNormal(this.m_srcPoly[M-1],this.m_srcPoly[0])):this.m_normals.push(new i.DoublePoint1(this.m_normals[M-2])),l.m_endtype===i.EndType.etClosedPolygon){for(var dt=M-1,D=0;D<M;D++)dt=this.OffsetPoint(D,dt,l.m_jointype);this.m_destPolys.push(this.m_destPoly)}else if(l.m_endtype===i.EndType.etClosedLine){for(var dt=M-1,D=0;D<M;D++)dt=this.OffsetPoint(D,dt,l.m_jointype);this.m_destPolys.push(this.m_destPoly),this.m_destPoly=new Array;for(var ot=this.m_normals[M-1],D=M-1;D>0;D--)this.m_normals[D]=new i.DoublePoint2(-this.m_normals[D-1].X,-this.m_normals[D-1].Y);this.m_normals[0]=new i.DoublePoint2(-ot.X,-ot.Y),dt=0;for(var D=M-1;D>=0;D--)dt=this.OffsetPoint(D,dt,l.m_jointype);this.m_destPolys.push(this.m_destPoly)}else{for(var dt=0,D=1;D<M-1;++D)dt=this.OffsetPoint(D,dt,l.m_jointype);var ft;if(l.m_endtype===i.EndType.etOpenButt){var D=M-1;ft=new i.IntPoint2(i.ClipperOffset.Round(this.m_srcPoly[D].X+this.m_normals[D].X*s),i.ClipperOffset.Round(this.m_srcPoly[D].Y+this.m_normals[D].Y*s)),this.m_destPoly.push(ft),ft=new i.IntPoint2(i.ClipperOffset.Round(this.m_srcPoly[D].X-this.m_normals[D].X*s),i.ClipperOffset.Round(this.m_srcPoly[D].Y-this.m_normals[D].Y*s)),this.m_destPoly.push(ft)}else{var D=M-1;dt=M-2,this.m_sinA=0,this.m_normals[D]=new i.DoublePoint2(-this.m_normals[D].X,-this.m_normals[D].Y),l.m_endtype===i.EndType.etOpenSquare?this.DoSquare(D,dt):this.DoRound(D,dt)}for(var D=M-1;D>0;D--)this.m_normals[D]=new i.DoublePoint2(-this.m_normals[D-1].X,-this.m_normals[D-1].Y);this.m_normals[0]=new i.DoublePoint2(-this.m_normals[1].X,-this.m_normals[1].Y),dt=M-1;for(var D=dt-1;D>0;--D)dt=this.OffsetPoint(D,dt,l.m_jointype);l.m_endtype===i.EndType.etOpenButt?(ft=new i.IntPoint2(i.ClipperOffset.Round(this.m_srcPoly[0].X-this.m_normals[0].X*s),i.ClipperOffset.Round(this.m_srcPoly[0].Y-this.m_normals[0].Y*s)),this.m_destPoly.push(ft),ft=new i.IntPoint2(i.ClipperOffset.Round(this.m_srcPoly[0].X+this.m_normals[0].X*s),i.ClipperOffset.Round(this.m_srcPoly[0].Y+this.m_normals[0].Y*s)),this.m_destPoly.push(ft)):(dt=1,this.m_sinA=0,l.m_endtype===i.EndType.etOpenSquare?this.DoSquare(0,1):this.DoRound(0,1)),this.m_destPolys.push(this.m_destPoly)}}}},i.ClipperOffset.prototype.Execute=function(){var s=arguments,o=s[0]instanceof i.PolyTree;if(o){var l=s[0],f=s[1];l.Clear(),this.FixOrientations(),this.DoOffset(f);var p=new i.Clipper(0);if(p.AddPaths(this.m_destPolys,i.PolyType.ptSubject,!0),f>0)p.Execute(i.ClipType.ctUnion,l,i.PolyFillType.pftPositive,i.PolyFillType.pftPositive);else{var M=i.Clipper.GetBounds(this.m_destPolys),A=new i.Path;if(A.push(new i.IntPoint2(M.left-10,M.bottom+10)),A.push(new i.IntPoint2(M.right+10,M.bottom+10)),A.push(new i.IntPoint2(M.right+10,M.top-10)),A.push(new i.IntPoint2(M.left-10,M.top-10)),p.AddPath(A,i.PolyType.ptSubject,!0),p.ReverseSolution=!0,p.Execute(i.ClipType.ctUnion,l,i.PolyFillType.pftNegative,i.PolyFillType.pftNegative),l.ChildCount()===1&&l.Childs()[0].ChildCount()>0){var F=l.Childs()[0];l.Childs()[0]=F.Childs()[0],l.Childs()[0].m_Parent=l;for(var D=1;D<F.ChildCount();D++)l.AddChild(F.Childs()[D])}else l.Clear()}}else{var l=s[0],f=s[1];i.Clear(l),this.FixOrientations(),this.DoOffset(f);var p=new i.Clipper(0);if(p.AddPaths(this.m_destPolys,i.PolyType.ptSubject,!0),f>0)p.Execute(i.ClipType.ctUnion,l,i.PolyFillType.pftPositive,i.PolyFillType.pftPositive);else{var M=i.Clipper.GetBounds(this.m_destPolys),A=new i.Path;A.push(new i.IntPoint2(M.left-10,M.bottom+10)),A.push(new i.IntPoint2(M.right+10,M.bottom+10)),A.push(new i.IntPoint2(M.right+10,M.top-10)),A.push(new i.IntPoint2(M.left-10,M.top-10)),p.AddPath(A,i.PolyType.ptSubject,!0),p.ReverseSolution=!0,p.Execute(i.ClipType.ctUnion,l,i.PolyFillType.pftNegative,i.PolyFillType.pftNegative),l.length>0&&l.splice(0,1)}}},i.ClipperOffset.prototype.OffsetPoint=function(s,o,l){if(this.m_sinA=this.m_normals[o].X*this.m_normals[s].Y-this.m_normals[s].X*this.m_normals[o].Y,Math.abs(this.m_sinA*this.m_delta)<1){var f=this.m_normals[o].X*this.m_normals[s].X+this.m_normals[s].Y*this.m_normals[o].Y;if(f>0)return this.m_destPoly.push(new i.IntPoint2(i.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_normals[o].X*this.m_delta),i.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_normals[o].Y*this.m_delta))),o}else this.m_sinA>1?this.m_sinA=1:this.m_sinA<-1&&(this.m_sinA=-1);if(this.m_sinA*this.m_delta<0)this.m_destPoly.push(new i.IntPoint2(i.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_normals[o].X*this.m_delta),i.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_normals[o].Y*this.m_delta))),this.m_destPoly.push(new i.IntPoint1(this.m_srcPoly[s])),this.m_destPoly.push(new i.IntPoint2(i.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_normals[s].X*this.m_delta),i.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_normals[s].Y*this.m_delta)));else switch(l){case i.JoinType.jtMiter:{var p=1+(this.m_normals[s].X*this.m_normals[o].X+this.m_normals[s].Y*this.m_normals[o].Y);p>=this.m_miterLim?this.DoMiter(s,o,p):this.DoSquare(s,o);break}case i.JoinType.jtSquare:this.DoSquare(s,o);break;case i.JoinType.jtRound:this.DoRound(s,o);break}return o=s,o},i.ClipperOffset.prototype.DoSquare=function(s,o){var l=Math.tan(Math.atan2(this.m_sinA,this.m_normals[o].X*this.m_normals[s].X+this.m_normals[o].Y*this.m_normals[s].Y)/4);this.m_destPoly.push(new i.IntPoint2(i.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_delta*(this.m_normals[o].X-this.m_normals[o].Y*l)),i.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_delta*(this.m_normals[o].Y+this.m_normals[o].X*l)))),this.m_destPoly.push(new i.IntPoint2(i.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_delta*(this.m_normals[s].X+this.m_normals[s].Y*l)),i.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_delta*(this.m_normals[s].Y-this.m_normals[s].X*l))))},i.ClipperOffset.prototype.DoMiter=function(s,o,l){var f=this.m_delta/l;this.m_destPoly.push(new i.IntPoint2(i.ClipperOffset.Round(this.m_srcPoly[s].X+(this.m_normals[o].X+this.m_normals[s].X)*f),i.ClipperOffset.Round(this.m_srcPoly[s].Y+(this.m_normals[o].Y+this.m_normals[s].Y)*f)))},i.ClipperOffset.prototype.DoRound=function(s,o){for(var l=Math.atan2(this.m_sinA,this.m_normals[o].X*this.m_normals[s].X+this.m_normals[o].Y*this.m_normals[s].Y),f=Math.max(i.Cast_Int32(i.ClipperOffset.Round(this.m_StepsPerRad*Math.abs(l))),1),p=this.m_normals[o].X,M=this.m_normals[o].Y,A,F=0;F<f;++F)this.m_destPoly.push(new i.IntPoint2(i.ClipperOffset.Round(this.m_srcPoly[s].X+p*this.m_delta),i.ClipperOffset.Round(this.m_srcPoly[s].Y+M*this.m_delta))),A=p,p=p*this.m_cos-this.m_sin*M,M=A*this.m_sin+M*this.m_cos;this.m_destPoly.push(new i.IntPoint2(i.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_normals[s].X*this.m_delta),i.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_normals[s].Y*this.m_delta)))},i.Error=function(s){try{throw new Error(s)}catch(o){alert(o.message)}},i.JS={},i.JS.AreaOfPolygon=function(s,o){return o||(o=1),i.Clipper.Area(s)/(o*o)},i.JS.AreaOfPolygons=function(s,o){o||(o=1);for(var l=0,f=0;f<s.length;f++)l+=i.Clipper.Area(s[f]);return l/(o*o)},i.JS.BoundsOfPath=function(s,o){return i.JS.BoundsOfPaths([s],o)},i.JS.BoundsOfPaths=function(s,o){o||(o=1);var l=i.Clipper.GetBounds(s);return l.left/=o,l.bottom/=o,l.right/=o,l.top/=o,l},i.JS.Clean=function(f,o){if(!(f instanceof Array))return[];var l=f[0]instanceof Array,f=i.JS.Clone(f);if(typeof o!="number"||o===null)return i.Error("Delta is not a number in Clean()."),f;if(f.length===0||f.length===1&&f[0].length===0||o<0)return f;l||(f=[f]);for(var p=f.length,M,A,F,D,Z,dt,ot,ft=[],Ft=0;Ft<p;Ft++)if(A=f[Ft],M=A.length,M!==0){if(M<3){F=A,ft.push(F);continue}for(F=A,D=o*o,Z=A[0],dt=1,ot=1;ot<M;ot++)(A[ot].X-Z.X)*(A[ot].X-Z.X)+(A[ot].Y-Z.Y)*(A[ot].Y-Z.Y)<=D||(F[dt]=A[ot],Z=A[ot],dt++);Z=A[dt-1],(A[0].X-Z.X)*(A[0].X-Z.X)+(A[0].Y-Z.Y)*(A[0].Y-Z.Y)<=D&&dt--,dt<M&&F.splice(dt,M-dt),F.length&&ft.push(F)}return!l&&ft.length?ft=ft[0]:!l&&ft.length===0?ft=[]:l&&ft.length===0&&(ft=[[]]),ft},i.JS.Clone=function(s){if(!(s instanceof Array))return[];if(s.length===0)return[];if(s.length===1&&s[0].length===0)return[[]];var o=s[0]instanceof Array;o||(s=[s]);var l=s.length,f,p,M,A,F=new Array(l);for(p=0;p<l;p++){for(f=s[p].length,A=new Array(f),M=0;M<f;M++)A[M]={X:s[p][M].X,Y:s[p][M].Y};F[p]=A}return o||(F=F[0]),F},i.JS.Lighten=function(s,o){if(!(s instanceof Array))return[];if(typeof o!="number"||o===null)return i.Error("Tolerance is not a number in Lighten()."),i.JS.Clone(s);if(s.length===0||s.length===1&&s[0].length===0||o<0)return i.JS.Clone(s);var l=s[0]instanceof Array;l||(s=[s]);var f,p,M,A,F,D,Z,dt,ot,ft,Ft,jt,Gt,ie,Pe,je,Ln,xf=s.length,yf=o*o,Nn=[];for(f=0;f<xf;f++)if(M=s[f],D=M.length,D!==0){for(A=0;A<1e6;A++){for(F=[],D=M.length,M[D-1].X!==M[0].X||M[D-1].Y!==M[0].Y?(jt=1,M.push({X:M[0].X,Y:M[0].Y}),D=M.length):jt=0,Ft=[],p=0;p<D-2;p++)Z=M[p],ot=M[p+1],dt=M[p+2],je=Z.X,Ln=Z.Y,Gt=dt.X-je,ie=dt.Y-Ln,(Gt!==0||ie!==0)&&(Pe=((ot.X-je)*Gt+(ot.Y-Ln)*ie)/(Gt*Gt+ie*ie),Pe>1?(je=dt.X,Ln=dt.Y):Pe>0&&(je+=Gt*Pe,Ln+=ie*Pe)),Gt=ot.X-je,ie=ot.Y-Ln,ft=Gt*Gt+ie*ie,ft<=yf&&(Ft[p+1]=1,p++);for(F.push({X:M[0].X,Y:M[0].Y}),p=1;p<D-1;p++)Ft[p]||F.push({X:M[p].X,Y:M[p].Y});if(F.push({X:M[D-1].X,Y:M[D-1].Y}),jt&&M.pop(),Ft.length)M=F;else break}D=F.length,F[D-1].X===F[0].X&&F[D-1].Y===F[0].Y&&F.pop(),F.length>2&&Nn.push(F)}return l||(Nn=Nn[0]),typeof Nn>"u"&&(Nn=[]),Nn},i.JS.PerimeterOfPath=function(s,o,l){if(typeof s>"u")return 0;var f=Math.sqrt,p=0,M,A,F=0,D=0,Z=0,dt=0,ot=s.length;if(ot<2)return 0;for(o&&(s[ot]=s[0],ot++);--ot;)M=s[ot],F=M.X,D=M.Y,A=s[ot-1],Z=A.X,dt=A.Y,p+=f((F-Z)*(F-Z)+(D-dt)*(D-dt));return o&&s.pop(),p/l},i.JS.PerimeterOfPaths=function(s,o,l){l||(l=1);for(var f=0,p=0;p<s.length;p++)f+=i.JS.PerimeterOfPath(s[p],o,l);return f},i.JS.ScaleDownPath=function(s,o){var l,f;for(o||(o=1),l=s.length;l--;)f=s[l],f.X=f.X/o,f.Y=f.Y/o},i.JS.ScaleDownPaths=function(s,o){var l,f,p;for(o||(o=1),l=s.length;l--;)for(f=s[l].length;f--;)p=s[l][f],p.X=p.X/o,p.Y=p.Y/o},i.JS.ScaleUpPath=function(s,o){var l,f,p=Math.round;for(o||(o=1),l=s.length;l--;)f=s[l],f.X=p(f.X*o),f.Y=p(f.Y*o)},i.JS.ScaleUpPaths=function(s,o){var l,f,p,M=Math.round;for(o||(o=1),l=s.length;l--;)for(f=s[l].length;f--;)p=s[l][f],p.X=M(p.X*o),p.Y=M(p.Y*o)},i.ExPolygons=function(){return[]},i.ExPolygon=function(){this.outer=null,this.holes=null},i.JS.AddOuterPolyNodeToExPolygons=function(s,o){var l=new i.ExPolygon;l.outer=s.Contour();var f=s.Childs(),p=f.length;l.holes=new Array(p);var M,A,F,D,Z,dt;for(F=0;F<p;F++)for(M=f[F],l.holes[F]=M.Contour(),D=0,Z=M.Childs(),dt=Z.length;D<dt;D++)A=Z[D],i.JS.AddOuterPolyNodeToExPolygons(A,o);o.push(l)},i.JS.ExPolygonsToPaths=function(s){var o,l,f,p,M=new i.Paths;for(o=0,f=s.length;o<f;o++)for(M.push(s[o].outer),l=0,p=s[o].holes.length;l<p;l++)M.push(s[o].holes[l]);return M},i.JS.PolyTreeToExPolygons=function(s){var o=new i.ExPolygons,l,f,p,M;for(f=0,p=s.Childs(),M=p.length;f<M;f++)l=p[f],i.JS.AddOuterPolyNodeToExPolygons(l,o);return o}})()});var ln={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},hn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Tc=0,Nl=1,Ec=2;var lr=1,Ac=2,as=3,cn=0,Ze=1,Ai=2,bn=0,ls=1,Dl=2,Ol=3,Fl=4,wc=5;var Tn=100,Pc=101,Cc=102,Ic=103,Rc=104,Lc=200,Nc=201,Dc=202,Oc=203,Ul=204,Bl=205,Fc=206,Uc=207,Bc=208,qc=209,zc=210,kc=211,Gc=212,Vc=213,Hc=214,eo=0,io=1,no=2,Zn=3,so=4,ro=5,oo=6,ao=7,ql=0,Xc=1,Wc=2,wi=0,zl=1,kl=2,Gl=3,Vl=4,Hl=5,Xl=6,Wl=7;var Yl=300,En=301,hs=302,Vo=303,Ho=304,lo=1e3,Si=1001,ho=1002,ze=1003,Yc=1004;var hr=1005;var Ye=1006,Xo=1007;var Wi=1008;var Ke=1009,Zl=1010,Jl=1011,cs=1012,Wo=1013,mi=1014,gi=1015,_i=1016,Yo=1017,Zo=1018,An=1020,Kl=35902,$l=35899,jl=1021,Ql=1022,xi=1023,ki=1026,Yi=1027,th=1028,Jo=1029,un=1030,Ko=1031;var $o=1033,cr=33776,ur=33777,fr=33778,dr=33779,jo=35840,Qo=35841,ta=35842,ea=35843,ia=36196,na=37492,sa=37496,ra=37488,oa=37489,pr=37490,aa=37491,la=37808,ha=37809,ca=37810,ua=37811,fa=37812,da=37813,pa=37814,ma=37815,ga=37816,_a=37817,xa=37818,ya=37819,va=37820,Sa=37821,Ma=36492,ba=36494,Ta=36495,Ea=36283,Aa=36284,mr=36285,wa=36286;var Rs=2300,co=2301,Qr=2302,vl=2303,Sl=2400,Ml=2401,bl=2402;var Zc=3200;var Pa=0,Jc=1,Zi="",ei="srgb",Ls="srgb-linear",Ns="linear",Se="srgb";var to=7680;var Kc=519,$c=512,jc=513,Qc=514,eh=515,tu=516,eu=517,ih=518,nh=519,iu=35044;var sh="300 es",hi=2e3,Jn=2001;function Pf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Cf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ds(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nu(){let i=Ds("canvas");return i.style.display="block",i}var Gh={},Kn=null;function rh(...i){let t="THREE."+i.shift();Kn?Kn("log",t,...i):console.log(t,...i)}function su(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=su(i);let t="THREE."+i.shift();if(Kn)Kn("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function te(...i){i=su(i);let t="THREE."+i.shift();if(Kn)Kn("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function As(...i){let t=i.join(" ");t in Gh||(Gh[t]=!0,Kt(...i))}function ru(i,t,e){return new Promise(function(n,r){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}var ou={[eo]:eo,[no]:oo,[so]:so,[Zn]:ro,[io]:io,[oo]:no,[ao]:ao,[ro]:Zn},di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let a=r.indexOf(e);a!==-1&&r.splice(a,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let a=0,h=r.length;a<h;a++)r[a].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vh=1234567,ws=Math.PI/180,$n=180/Math.PI;function wn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function oh(i,t){return(i%t+t)%t}function If(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Rf(i,t,e){return i!==t?(e-i)/(t-i):0}function Ps(i,t,e){return(1-e)*i+e*t}function Lf(i,t,e,n){return Ps(i,t,1-Math.exp(-e*n))}function Nf(i,t=1){return t-Math.abs(oh(i,t*2)-t)}function Df(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Of(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ff(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Uf(i,t){return i+Math.random()*(t-i)}function Bf(i){return i*(.5-Math.random())}function qf(i){i!==void 0&&(Vh=i);let t=Vh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zf(i){return i*ws}function kf(i){return i*$n}function Gf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Vf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ah(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hf(i,t,e,n,r){let a=Math.cos,h=Math.sin,c=a(e/2),u=h(e/2),d=a((t+n)/2),m=h((t+n)/2),x=a((t-n)/2),g=h((t-n)/2),_=a((n-t)/2),S=h((n-t)/2);switch(r){case"XYX":i.set(c*m,u*x,u*g,c*d);break;case"YZY":i.set(u*g,c*m,u*x,c*d);break;case"ZXZ":i.set(u*x,u*g,c*m,c*d);break;case"XZX":i.set(c*m,u*S,u*_,c*d);break;case"YXY":i.set(u*_,c*m,u*S,c*d);break;case"ZYZ":i.set(u*S,u*_,c*m,c*d);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function lh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function au(i,t){if(t.constructor===Float32Array)return i;let e=lh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function lu(i,t){if(t.constructor===Float32Array)return i;let e=lh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var hh={DEG2RAD:ws,RAD2DEG:$n,generateUUID:wn,clamp:ce,euclideanModulo:oh,mapLinear:If,inverseLerp:Rf,lerp:Ps,damp:Lf,pingpong:Nf,smoothstep:Df,smootherstep:Of,randInt:Ff,randFloat:Uf,randFloatSpread:Bf,seededRandom:qf,degToRad:zf,radToDeg:kf,isPowerOfTwo:Gf,ceilPowerOfTwo:Vf,floorPowerOfTwo:ah,setQuaternionFromProperEuler:Hf,normalize:lu,denormalize:au},xt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),a=this.x-t.x,h=this.y-t.y;return this.x=a*n-h*r+t.x,this.y=a*r+h*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ni=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,a,h,c){let u=n[r+0],d=n[r+1],m=n[r+2],x=n[r+3],g=a[h+0],_=a[h+1],S=a[h+2],E=a[h+3];if(x!==E||u!==g||d!==_||m!==S){let v=u*g+d*_+m*S+x*E;v<0&&(g=-g,_=-_,S=-S,E=-E,v=-v);let y=1-c;if(v<.9995){let C=Math.acos(v),L=Math.sin(C);y=Math.sin(y*C)/L,c=Math.sin(c*C)/L,u=u*y+g*c,d=d*y+_*c,m=m*y+S*c,x=x*y+E*c}else{u=u*y+g*c,d=d*y+_*c,m=m*y+S*c,x=x*y+E*c;let C=1/Math.sqrt(u*u+d*d+m*m+x*x);u*=C,d*=C,m*=C,x*=C}}t[e]=u,t[e+1]=d,t[e+2]=m,t[e+3]=x}static multiplyQuaternionsFlat(t,e,n,r,a,h){let c=n[r],u=n[r+1],d=n[r+2],m=n[r+3],x=a[h],g=a[h+1],_=a[h+2],S=a[h+3];return t[e]=c*S+m*x+u*_-d*g,t[e+1]=u*S+m*g+d*x-c*_,t[e+2]=d*S+m*_+c*g-u*x,t[e+3]=m*S-c*x-u*g-d*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,a=t._z,h=t._order,c=Math.cos,u=Math.sin,d=c(n/2),m=c(r/2),x=c(a/2),g=u(n/2),_=u(r/2),S=u(a/2);switch(h){case"XYZ":this._x=g*m*x+d*_*S,this._y=d*_*x-g*m*S,this._z=d*m*S+g*_*x,this._w=d*m*x-g*_*S;break;case"YXZ":this._x=g*m*x+d*_*S,this._y=d*_*x-g*m*S,this._z=d*m*S-g*_*x,this._w=d*m*x+g*_*S;break;case"ZXY":this._x=g*m*x-d*_*S,this._y=d*_*x+g*m*S,this._z=d*m*S+g*_*x,this._w=d*m*x-g*_*S;break;case"ZYX":this._x=g*m*x-d*_*S,this._y=d*_*x+g*m*S,this._z=d*m*S-g*_*x,this._w=d*m*x+g*_*S;break;case"YZX":this._x=g*m*x+d*_*S,this._y=d*_*x+g*m*S,this._z=d*m*S-g*_*x,this._w=d*m*x-g*_*S;break;case"XZY":this._x=g*m*x-d*_*S,this._y=d*_*x-g*m*S,this._z=d*m*S+g*_*x,this._w=d*m*x+g*_*S;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],a=e[8],h=e[1],c=e[5],u=e[9],d=e[2],m=e[6],x=e[10],g=n+c+x;if(g>0){let _=.5/Math.sqrt(g+1);this._w=.25/_,this._x=(m-u)*_,this._y=(a-d)*_,this._z=(h-r)*_}else if(n>c&&n>x){let _=2*Math.sqrt(1+n-c-x);this._w=(m-u)/_,this._x=.25*_,this._y=(r+h)/_,this._z=(a+d)/_}else if(c>x){let _=2*Math.sqrt(1+c-n-x);this._w=(a-d)/_,this._x=(r+h)/_,this._y=.25*_,this._z=(u+m)/_}else{let _=2*Math.sqrt(1+x-n-c);this._w=(h-r)/_,this._x=(a+d)/_,this._y=(u+m)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,a=t._z,h=t._w,c=e._x,u=e._y,d=e._z,m=e._w;return this._x=n*m+h*c+r*d-a*u,this._y=r*m+h*u+a*c-n*d,this._z=a*m+h*d+n*u-r*c,this._w=h*m-n*c-r*u-a*d,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,a=t._z,h=t._w,c=this.dot(t);c<0&&(n=-n,r=-r,a=-a,h=-h,c=-c);let u=1-e;if(c<.9995){let d=Math.acos(c),m=Math.sin(d);u=Math.sin(u*d)/m,e=Math.sin(e*d)/m,this._x=this._x*u+n*e,this._y=this._y*u+r*e,this._z=this._z*u+a*e,this._w=this._w*u+h*e,this._onChangeCallback()}else this._x=this._x*u+n*e,this._y=this._y*u+r*e,this._z=this._z*u+a*e,this._w=this._w*u+h*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*r,this.y=a[1]*e+a[4]*n+a[7]*r,this.z=a[2]*e+a[5]*n+a[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,a=t.elements,h=1/(a[3]*e+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*r+a[12])*h,this.y=(a[1]*e+a[5]*n+a[9]*r+a[13])*h,this.z=(a[2]*e+a[6]*n+a[10]*r+a[14])*h,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,a=t.x,h=t.y,c=t.z,u=t.w,d=2*(h*r-c*n),m=2*(c*e-a*r),x=2*(a*n-h*e);return this.x=e+u*d+h*x-c*m,this.y=n+u*m+c*d-a*x,this.z=r+u*x+a*m-h*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r,this.y=a[1]*e+a[5]*n+a[9]*r,this.z=a[2]*e+a[6]*n+a[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,a=t.z,h=e.x,c=e.y,u=e.z;return this.x=r*u-a*c,this.y=a*h-n*u,this.z=n*c-r*h,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ka.copy(this).projectOnVector(t),this.sub(Ka)}reflect(t){return this.sub(Ka.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ka=new G,Hh=new ni,ne=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,r,a,h,c,u,d){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,a,h,c,u,d)}set(t,e,n,r,a,h,c,u,d){let m=this.elements;return m[0]=t,m[1]=r,m[2]=c,m[3]=e,m[4]=a,m[5]=u,m[6]=n,m[7]=h,m[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,a=this.elements,h=n[0],c=n[3],u=n[6],d=n[1],m=n[4],x=n[7],g=n[2],_=n[5],S=n[8],E=r[0],v=r[3],y=r[6],C=r[1],L=r[4],P=r[7],O=r[2],N=r[5],b=r[8];return a[0]=h*E+c*C+u*O,a[3]=h*v+c*L+u*N,a[6]=h*y+c*P+u*b,a[1]=d*E+m*C+x*O,a[4]=d*v+m*L+x*N,a[7]=d*y+m*P+x*b,a[2]=g*E+_*C+S*O,a[5]=g*v+_*L+S*N,a[8]=g*y+_*P+S*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],a=t[3],h=t[4],c=t[5],u=t[6],d=t[7],m=t[8];return e*h*m-e*c*d-n*a*m+n*c*u+r*a*d-r*h*u}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],a=t[3],h=t[4],c=t[5],u=t[6],d=t[7],m=t[8],x=m*h-c*d,g=c*u-m*a,_=d*a-h*u,S=e*x+n*g+r*_;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/S;return t[0]=x*E,t[1]=(r*d-m*n)*E,t[2]=(c*n-r*h)*E,t[3]=g*E,t[4]=(m*e-r*u)*E,t[5]=(r*a-c*e)*E,t[6]=_*E,t[7]=(n*u-d*e)*E,t[8]=(h*e-n*a)*E,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,a,h,c){let u=Math.cos(a),d=Math.sin(a);return this.set(n*u,n*d,-n*(u*h+d*c)+h+t,-r*d,r*u,-r*(-d*h+u*c)+c+e,0,0,1),this}scale(t,e){return As("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($a.makeScale(t,e)),this}rotate(t){return As("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($a.makeRotation(-t)),this}translate(t,e){return As("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($a.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$a=new ne,Xh=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wh=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xf(){let i={enabled:!0,workingColorSpace:Ls,spaces:{},convert:function(r,a,h){return this.enabled===!1||a===h||!a||!h||(this.spaces[a].transfer===Se&&(r.r=zi(r.r),r.g=zi(r.g),r.b=zi(r.b)),this.spaces[a].primaries!==this.spaces[h].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Se&&(r.r=Yn(r.r),r.g=Yn(r.g),r.b=Yn(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Zi?Ns:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,h){return r.copy(this.spaces[h].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ls]:{primaries:t,whitePoint:n,transfer:Ns,toXYZ:Xh,fromXYZ:Wh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:Xh,fromXYZ:Wh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}}),i}var _e=Xf();function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yn(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Dn,uo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Dn===void 0&&(Dn=Ds("canvas")),Dn.width=t.width,Dn.height=t.height;let r=Dn.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Dn}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ds("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),a=r.data;for(let h=0;h<a.length;h++)a[h]=zi(a[h]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wf=0,jn=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=wn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let h=0,c=r.length;h<c;h++)r[h].isDataTexture?a.push(ja(r[h].image)):a.push(ja(r[h]))}else a=ja(r);n.url=a}return e||(t.images[this.uuid]=n),n}};function ja(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var Yf=0,Qa=new G,Je=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Si,r=Si,a=Ye,h=Wi,c=xi,u=Ke,d=i.DEFAULT_ANISOTROPY,m=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=wn(),this.name="",this.source=new jn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=h,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=u,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qa).x}get height(){return this.source.getSize(Qa).y}get depth(){return this.source.getSize(Qa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case lo:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case lo:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=Yl;Je.DEFAULT_ANISOTROPY=1;var Ce=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,a=this.w,h=t.elements;return this.x=h[0]*e+h[4]*n+h[8]*r+h[12]*a,this.y=h[1]*e+h[5]*n+h[9]*r+h[13]*a,this.z=h[2]*e+h[6]*n+h[10]*r+h[14]*a,this.w=h[3]*e+h[7]*n+h[11]*r+h[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,a,u=t.elements,d=u[0],m=u[4],x=u[8],g=u[1],_=u[5],S=u[9],E=u[2],v=u[6],y=u[10];if(Math.abs(m-g)<.01&&Math.abs(x-E)<.01&&Math.abs(S-v)<.01){if(Math.abs(m+g)<.1&&Math.abs(x+E)<.1&&Math.abs(S+v)<.1&&Math.abs(d+_+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let L=(d+1)/2,P=(_+1)/2,O=(y+1)/2,N=(m+g)/4,b=(x+E)/4,I=(S+v)/4;return L>P&&L>O?L<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(L),r=N/n,a=b/n):P>O?P<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(P),n=N/r,a=I/r):O<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(O),n=b/a,r=I/a),this.set(n,r,a,e),this}let C=Math.sqrt((v-S)*(v-S)+(x-E)*(x-E)+(g-m)*(g-m));return Math.abs(C)<.001&&(C=1),this.x=(v-S)/C,this.y=(x-E)/C,this.z=(g-m)/C,this.w=Math.acos((d+_+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fo=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=new Je({width:t,height:e,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new jn(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends fo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Os=class extends Je{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ze,this.minFilter=ze,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var po=class extends Je{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ze,this.minFilter=ze,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Te=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,r,a,h,c,u,d,m,x,g,_,S,E,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,a,h,c,u,d,m,x,g,_,S,E,v)}set(t,e,n,r,a,h,c,u,d,m,x,g,_,S,E,v){let y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=r,y[1]=a,y[5]=h,y[9]=c,y[13]=u,y[2]=d,y[6]=m,y[10]=x,y[14]=g,y[3]=_,y[7]=S,y[11]=E,y[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/On.setFromMatrixColumn(t,0).length(),a=1/On.setFromMatrixColumn(t,1).length(),h=1/On.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*h,e[9]=n[9]*h,e[10]=n[10]*h,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,a=t.z,h=Math.cos(n),c=Math.sin(n),u=Math.cos(r),d=Math.sin(r),m=Math.cos(a),x=Math.sin(a);if(t.order==="XYZ"){let g=h*m,_=h*x,S=c*m,E=c*x;e[0]=u*m,e[4]=-u*x,e[8]=d,e[1]=_+S*d,e[5]=g-E*d,e[9]=-c*u,e[2]=E-g*d,e[6]=S+_*d,e[10]=h*u}else if(t.order==="YXZ"){let g=u*m,_=u*x,S=d*m,E=d*x;e[0]=g+E*c,e[4]=S*c-_,e[8]=h*d,e[1]=h*x,e[5]=h*m,e[9]=-c,e[2]=_*c-S,e[6]=E+g*c,e[10]=h*u}else if(t.order==="ZXY"){let g=u*m,_=u*x,S=d*m,E=d*x;e[0]=g-E*c,e[4]=-h*x,e[8]=S+_*c,e[1]=_+S*c,e[5]=h*m,e[9]=E-g*c,e[2]=-h*d,e[6]=c,e[10]=h*u}else if(t.order==="ZYX"){let g=h*m,_=h*x,S=c*m,E=c*x;e[0]=u*m,e[4]=S*d-_,e[8]=g*d+E,e[1]=u*x,e[5]=E*d+g,e[9]=_*d-S,e[2]=-d,e[6]=c*u,e[10]=h*u}else if(t.order==="YZX"){let g=h*u,_=h*d,S=c*u,E=c*d;e[0]=u*m,e[4]=E-g*x,e[8]=S*x+_,e[1]=x,e[5]=h*m,e[9]=-c*m,e[2]=-d*m,e[6]=_*x+S,e[10]=g-E*x}else if(t.order==="XZY"){let g=h*u,_=h*d,S=c*u,E=c*d;e[0]=u*m,e[4]=-x,e[8]=d*m,e[1]=g*x+E,e[5]=h*m,e[9]=_*x-S,e[2]=S*x-_,e[6]=c*m,e[10]=E*x+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zf,t,Jf)}lookAt(t,e,n){let r=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),Ki.crossVectors(n,Qe),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),Ki.crossVectors(n,Qe)),Ki.normalize(),Cr.crossVectors(Qe,Ki),r[0]=Ki.x,r[4]=Cr.x,r[8]=Qe.x,r[1]=Ki.y,r[5]=Cr.y,r[9]=Qe.y,r[2]=Ki.z,r[6]=Cr.z,r[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,a=this.elements,h=n[0],c=n[4],u=n[8],d=n[12],m=n[1],x=n[5],g=n[9],_=n[13],S=n[2],E=n[6],v=n[10],y=n[14],C=n[3],L=n[7],P=n[11],O=n[15],N=r[0],b=r[4],I=r[8],X=r[12],B=r[1],V=r[5],K=r[9],tt=r[13],z=r[2],$=r[6],nt=r[10],J=r[14],mt=r[3],Q=r[7],ht=r[11],pt=r[15];return a[0]=h*N+c*B+u*z+d*mt,a[4]=h*b+c*V+u*$+d*Q,a[8]=h*I+c*K+u*nt+d*ht,a[12]=h*X+c*tt+u*J+d*pt,a[1]=m*N+x*B+g*z+_*mt,a[5]=m*b+x*V+g*$+_*Q,a[9]=m*I+x*K+g*nt+_*ht,a[13]=m*X+x*tt+g*J+_*pt,a[2]=S*N+E*B+v*z+y*mt,a[6]=S*b+E*V+v*$+y*Q,a[10]=S*I+E*K+v*nt+y*ht,a[14]=S*X+E*tt+v*J+y*pt,a[3]=C*N+L*B+P*z+O*mt,a[7]=C*b+L*V+P*$+O*Q,a[11]=C*I+L*K+P*nt+O*ht,a[15]=C*X+L*tt+P*J+O*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],a=t[12],h=t[1],c=t[5],u=t[9],d=t[13],m=t[2],x=t[6],g=t[10],_=t[14],S=t[3],E=t[7],v=t[11],y=t[15],C=u*_-d*g,L=c*_-d*x,P=c*g-u*x,O=h*_-d*m,N=h*g-u*m,b=h*x-c*m;return e*(E*C-v*L+y*P)-n*(S*C-v*O+y*N)+r*(S*L-E*O+y*b)-a*(S*P-E*N+v*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],a=t[1],h=t[5],c=t[9],u=t[2],d=t[6],m=t[10];return e*(h*m-c*d)-n*(a*m-c*u)+r*(a*d-h*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],a=t[3],h=t[4],c=t[5],u=t[6],d=t[7],m=t[8],x=t[9],g=t[10],_=t[11],S=t[12],E=t[13],v=t[14],y=t[15],C=e*c-n*h,L=e*u-r*h,P=e*d-a*h,O=n*u-r*c,N=n*d-a*c,b=r*d-a*u,I=m*E-x*S,X=m*v-g*S,B=m*y-_*S,V=x*v-g*E,K=x*y-_*E,tt=g*y-_*v,z=C*tt-L*K+P*V+O*B-N*X+b*I;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/z;return t[0]=(c*tt-u*K+d*V)*$,t[1]=(r*K-n*tt-a*V)*$,t[2]=(E*b-v*N+y*O)*$,t[3]=(g*N-x*b-_*O)*$,t[4]=(u*B-h*tt-d*X)*$,t[5]=(e*tt-r*B+a*X)*$,t[6]=(v*P-S*b-y*L)*$,t[7]=(m*b-g*P+_*L)*$,t[8]=(h*K-c*B+d*I)*$,t[9]=(n*B-e*K-a*I)*$,t[10]=(S*N-E*P+y*C)*$,t[11]=(x*P-m*N-_*C)*$,t[12]=(c*X-h*V-u*I)*$,t[13]=(e*V-n*X+r*I)*$,t[14]=(E*L-S*O-v*C)*$,t[15]=(m*O-x*L+g*C)*$,this}scale(t){let e=this.elements,n=t.x,r=t.y,a=t.z;return e[0]*=n,e[4]*=r,e[8]*=a,e[1]*=n,e[5]*=r,e[9]*=a,e[2]*=n,e[6]*=r,e[10]*=a,e[3]*=n,e[7]*=r,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),a=1-n,h=t.x,c=t.y,u=t.z,d=a*h,m=a*c;return this.set(d*h+n,d*c-r*u,d*u+r*c,0,d*c+r*u,m*c+n,m*u-r*h,0,d*u-r*c,m*u+r*h,a*u*u+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,a,h){return this.set(1,n,a,0,t,1,h,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,a=e._x,h=e._y,c=e._z,u=e._w,d=a+a,m=h+h,x=c+c,g=a*d,_=a*m,S=a*x,E=h*m,v=h*x,y=c*x,C=u*d,L=u*m,P=u*x,O=n.x,N=n.y,b=n.z;return r[0]=(1-(E+y))*O,r[1]=(_+P)*O,r[2]=(S-L)*O,r[3]=0,r[4]=(_-P)*N,r[5]=(1-(g+y))*N,r[6]=(v+C)*N,r[7]=0,r[8]=(S+L)*b,r[9]=(v-C)*b,r[10]=(1-(g+E))*b,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let h=On.set(r[0],r[1],r[2]).length(),c=On.set(r[4],r[5],r[6]).length(),u=On.set(r[8],r[9],r[10]).length();a<0&&(h=-h),ci.copy(this);let d=1/h,m=1/c,x=1/u;return ci.elements[0]*=d,ci.elements[1]*=d,ci.elements[2]*=d,ci.elements[4]*=m,ci.elements[5]*=m,ci.elements[6]*=m,ci.elements[8]*=x,ci.elements[9]*=x,ci.elements[10]*=x,e.setFromRotationMatrix(ci),n.x=h,n.y=c,n.z=u,this}makePerspective(t,e,n,r,a,h,c=hi,u=!1){let d=this.elements,m=2*a/(e-t),x=2*a/(n-r),g=(e+t)/(e-t),_=(n+r)/(n-r),S,E;if(u)S=a/(h-a),E=h*a/(h-a);else if(c===hi)S=-(h+a)/(h-a),E=-2*h*a/(h-a);else if(c===Jn)S=-h/(h-a),E=-h*a/(h-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return d[0]=m,d[4]=0,d[8]=g,d[12]=0,d[1]=0,d[5]=x,d[9]=_,d[13]=0,d[2]=0,d[6]=0,d[10]=S,d[14]=E,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,e,n,r,a,h,c=hi,u=!1){let d=this.elements,m=2/(e-t),x=2/(n-r),g=-(e+t)/(e-t),_=-(n+r)/(n-r),S,E;if(u)S=1/(h-a),E=h/(h-a);else if(c===hi)S=-2/(h-a),E=-(h+a)/(h-a);else if(c===Jn)S=-1/(h-a),E=-a/(h-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return d[0]=m,d[4]=0,d[8]=0,d[12]=g,d[1]=0,d[5]=x,d[9]=0,d[13]=_,d[2]=0,d[6]=0,d[10]=S,d[14]=E,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},On=new G,ci=new Te,Zf=new G(0,0,0),Jf=new G(1,1,1),Ki=new G,Cr=new G,Qe=new G,Yh=new Te,Zh=new ni,Gi=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,a=r[0],h=r[4],c=r[8],u=r[1],d=r[5],m=r[9],x=r[2],g=r[6],_=r[10];switch(e){case"XYZ":this._y=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-m,_),this._z=Math.atan2(-h,a)):(this._x=Math.atan2(g,d),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(c,_),this._z=Math.atan2(u,d)):(this._y=Math.atan2(-x,a),this._z=0);break;case"ZXY":this._x=Math.asin(ce(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-x,_),this._z=Math.atan2(-h,d)):(this._y=0,this._z=Math.atan2(u,a));break;case"ZYX":this._y=Math.asin(-ce(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(g,_),this._z=Math.atan2(u,a)):(this._x=0,this._z=Math.atan2(-h,d));break;case"YZX":this._z=Math.asin(ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-m,d),this._y=Math.atan2(-x,a)):(this._x=0,this._y=Math.atan2(c,_));break;case"XZY":this._z=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(g,d),this._y=Math.atan2(c,a)):(this._x=Math.atan2(-m,_),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zh.setFromEuler(this),this.setFromQuaternion(Zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var Fs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kf=0,Jh=new G,Fn=new ni,Di=new Te,Ir=new G,vs=new G,$f=new G,jf=new ni,Kh=new G(1,0,0),$h=new G(0,1,0),jh=new G(0,0,1),Qh={type:"added"},Qf={type:"removed"},Un={type:"childadded",child:null},tl={type:"childremoved",child:null},He=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Gi,n=new ni,r=new G(1,1,1);function a(){n.setFromEuler(e,!1)}function h(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Te},normalMatrix:{value:new ne}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fn.setFromAxisAngle(t,e),this.quaternion.multiply(Fn),this}rotateOnWorldAxis(t,e){return Fn.setFromAxisAngle(t,e),this.quaternion.premultiply(Fn),this}rotateX(t){return this.rotateOnAxis(Kh,t)}rotateY(t){return this.rotateOnAxis($h,t)}rotateZ(t){return this.rotateOnAxis(jh,t)}translateOnAxis(t,e){return Jh.copy(t).applyQuaternion(this.quaternion),this.position.add(Jh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kh,t)}translateY(t){return this.translateOnAxis($h,t)}translateZ(t){return this.translateOnAxis(jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ir.copy(t):Ir.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(vs,Ir,this.up):Di.lookAt(Ir,vs,this.up),this.quaternion.setFromRotationMatrix(Di),r&&(Di.extractRotation(r.matrixWorld),Fn.setFromRotationMatrix(Di),this.quaternion.premultiply(Fn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qh),Un.child=t,this.dispatchEvent(Un),Un.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qf),tl.child=t,this.dispatchEvent(tl),tl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qh),Un.child=t,this.dispatchEvent(Un),Un.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let h=this.children[n].getObjectByProperty(t,e);if(h!==void 0)return h}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let a=0,h=r.length;a<h;a++)r[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,t,$f),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,jf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*r,a[13]+=n-a[1]*e-a[5]*n-a[9]*r,a[14]+=r-a[2]*e-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let a=this.children;for(let h=0,c=a.length;h<c;h++)a[h].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(c,u){return c[u.uuid]===void 0&&(c[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let u=c.shapes;if(Array.isArray(u))for(let d=0,m=u.length;d<m;d++){let x=u[d];a(t.shapes,x)}else a(t.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let u=0,d=this.material.length;u<d;u++)c.push(a(t.materials,this.material[u]));r.material=c}else r.material=a(t.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let u=this.animations[c];r.animations.push(a(t.animations,u))}}if(e){let c=h(t.geometries),u=h(t.materials),d=h(t.textures),m=h(t.images),x=h(t.shapes),g=h(t.skeletons),_=h(t.animations),S=h(t.nodes);c.length>0&&(n.geometries=c),u.length>0&&(n.materials=u),d.length>0&&(n.textures=d),m.length>0&&(n.images=m),x.length>0&&(n.shapes=x),g.length>0&&(n.skeletons=g),_.length>0&&(n.animations=_),S.length>0&&(n.nodes=S)}return n.object=r,n;function h(c){let u=[];for(let d in c){let m=c[d];delete m.metadata,u.push(m)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};He.DEFAULT_UP=new G(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mi=class extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}},td={type:"move"},Qn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,a=null,h=null,c=this._targetRay,u=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){h=!0;for(let E of t.hand.values()){let v=e.getJointPose(E,n),y=this._getHandJoint(d,E);v!==null&&(y.matrix.fromArray(v.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=v.radius),y.visible=v!==null}let m=d.joints["index-finger-tip"],x=d.joints["thumb-tip"],g=m.position.distanceTo(x.position),_=.02,S=.005;d.inputState.pinching&&g>_+S?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&g<=_-S&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(u.matrix.fromArray(a.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,a.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(a.linearVelocity)):u.hasLinearVelocity=!1,a.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(a.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:t,target:this})));c!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(td)))}return c!==null&&(c.visible=r!==null),u!==null&&(u.visible=a!==null),d!==null&&(d.visible=h!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Mi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function el(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ae=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ei){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=_e.workingColorSpace){if(t=oh(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+e):n+e-n*e,h=2*n-a;this.r=el(h,a,t+1/3),this.g=el(h,a,t),this.b=el(h,a,t-1/3)}return _e.colorSpaceToWorking(this,r),this}setStyle(t,e=ei){function n(a){a!==void 0&&parseFloat(a)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,h=r[1],c=r[2];switch(h){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=r[1],h=a.length;if(h===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(h===6)return this.setHex(parseInt(a,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ei){let n=hu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ei){return _e.workingToColorSpace(Ve.copy(this),t),Math.round(ce(Ve.r*255,0,255))*65536+Math.round(ce(Ve.g*255,0,255))*256+Math.round(ce(Ve.b*255,0,255))}getHexString(t=ei){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(Ve.copy(this),e);let n=Ve.r,r=Ve.g,a=Ve.b,h=Math.max(n,r,a),c=Math.min(n,r,a),u,d,m=(c+h)/2;if(c===h)u=0,d=0;else{let x=h-c;switch(d=m<=.5?x/(h+c):x/(2-h-c),h){case n:u=(r-a)/x+(r<a?6:0);break;case r:u=(a-n)/x+2;break;case a:u=(n-r)/x+4;break}u/=6}return t.h=u,t.s=d,t.l=m,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=ei){_e.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,r=Ve.b;return t!==ei?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(Rr);let n=Ps($i.h,Rr.h,e),r=Ps($i.s,Rr.s,e),a=Ps($i.l,Rr.l,e);return this.setHSL(n,r,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*r,this.g=a[1]*e+a[4]*n+a[7]*r,this.b=a[2]*e+a[5]*n+a[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new ae;ae.NAMES=hu;var Us=class extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ui=new G,Oi=new G,il=new G,Fi=new G,Bn=new G,qn=new G,tc=new G,nl=new G,sl=new G,rl=new G,ol=new Ce,al=new Ce,ll=new Ce,en=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),ui.subVectors(t,e),r.cross(ui);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(t,e,n,r,a){ui.subVectors(r,e),Oi.subVectors(n,e),il.subVectors(t,e);let h=ui.dot(ui),c=ui.dot(Oi),u=ui.dot(il),d=Oi.dot(Oi),m=Oi.dot(il),x=h*d-c*c;if(x===0)return a.set(0,0,0),null;let g=1/x,_=(d*u-c*m)*g,S=(h*m-c*u)*g;return a.set(1-_-S,S,_)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(t,e,n,r,a,h,c,u){return this.getBarycoord(t,e,n,r,Fi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(a,Fi.x),u.addScaledVector(h,Fi.y),u.addScaledVector(c,Fi.z),u)}static getInterpolatedAttribute(t,e,n,r,a,h){return ol.setScalar(0),al.setScalar(0),ll.setScalar(0),ol.fromBufferAttribute(t,e),al.fromBufferAttribute(t,n),ll.fromBufferAttribute(t,r),h.setScalar(0),h.addScaledVector(ol,a.x),h.addScaledVector(al,a.y),h.addScaledVector(ll,a.z),h}static isFrontFacing(t,e,n,r){return ui.subVectors(n,e),Oi.subVectors(t,e),ui.cross(Oi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),ui.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,a){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,a)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,a=this.c,h,c;Bn.subVectors(r,n),qn.subVectors(a,n),nl.subVectors(t,n);let u=Bn.dot(nl),d=qn.dot(nl);if(u<=0&&d<=0)return e.copy(n);sl.subVectors(t,r);let m=Bn.dot(sl),x=qn.dot(sl);if(m>=0&&x<=m)return e.copy(r);let g=u*x-m*d;if(g<=0&&u>=0&&m<=0&&u-m>0)return h=u/(u-m),e.copy(n).addScaledVector(Bn,h);rl.subVectors(t,a);let _=Bn.dot(rl),S=qn.dot(rl);if(S>=0&&_<=S)return e.copy(a);let E=_*d-u*S;if(E<=0&&d>=0&&S<=0)return c=d/(d-S),e.copy(n).addScaledVector(qn,c);let v=m*S-_*x;if(v<=0&&x-m>=0&&_-S>=0)return tc.subVectors(a,r),c=(x-m)/(x-m+(_-S)),e.copy(r).addScaledVector(tc,c);let y=1/(v+E+g);return h=E*y,c=g*y,e.copy(n).addScaledVector(Bn,h).addScaledVector(qn,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ti=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let h=0,c=a.count;h<c;h++)t.isMesh===!0?t.getVertexPosition(h,fi):fi.fromBufferAttribute(a,h),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lr.copy(n.boundingBox)),Lr.applyMatrix4(t.matrixWorld),this.union(Lr)}let r=t.children;for(let a=0,h=r.length;a<h;a++)this.expandByObject(r[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ss),Nr.subVectors(this.max,Ss),zn.subVectors(t.a,Ss),kn.subVectors(t.b,Ss),Gn.subVectors(t.c,Ss),ji.subVectors(kn,zn),Qi.subVectors(Gn,kn),pn.subVectors(zn,Gn);let e=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-pn.z,pn.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,pn.z,0,-pn.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-pn.y,pn.x,0];return!hl(e,zn,kn,Gn,Nr)||(e=[1,0,0,0,1,0,0,0,1],!hl(e,zn,kn,Gn,Nr))?!1:(Dr.crossVectors(ji,Qi),e=[Dr.x,Dr.y,Dr.z],hl(e,zn,kn,Gn,Nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ui=[new G,new G,new G,new G,new G,new G,new G,new G],fi=new G,Lr=new Ti,zn=new G,kn=new G,Gn=new G,ji=new G,Qi=new G,pn=new G,Ss=new G,Nr=new G,Dr=new G,mn=new G;function hl(i,t,e,n,r){for(let a=0,h=i.length-3;a<=h;a+=3){mn.fromArray(i,a);let c=r.x*Math.abs(mn.x)+r.y*Math.abs(mn.y)+r.z*Math.abs(mn.z),u=t.dot(mn),d=e.dot(mn),m=n.dot(mn);if(Math.max(-Math.max(u,d,m),Math.min(u,d,m))>c)return!1}return!0}var De=new G,Or=new xt,ed=0,bi=class extends di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ed++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=iu,this.updateRanges=[],this.gpuType=gi,this.version=0,this._normalizationScale=t!==void 0?lh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Or.fromBufferAttribute(this,e),Or.applyMatrix3(t),this.setXY(e,Or.x,Or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):au(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lu(t,this.array)}};var Bs=class extends bi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qs=class extends bi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qe=class extends bi{constructor(t,e,n){super(new Float32Array(t),e,n)}},id=new Ti,Ms=new G,cl=new G,xn=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):id.setFromPoints(t).getCenter(n);let r=0;for(let a=0,h=t.length;a<h;a++)r=Math.max(r,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ms.subVectors(t,this.center);let e=Ms.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Ms,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ms.copy(t.center).add(cl)),this.expandByPoint(Ms.copy(t.center).sub(cl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},nd=0,li=new Te,ul=new He,Vn=new G,ti=new Ti,bs=new Ti,Be=new G,pi=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pf(t)?qs:Bs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new ne().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,e,n){return li.makeTranslation(t,e,n),this.applyMatrix4(li),this}scale(t,e,n){return li.makeScale(t,e,n),this.applyMatrix4(li),this}lookAt(t){return ul.lookAt(t),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vn).negate(),this.translate(Vn.x,Vn.y,Vn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,a=t.length;r<a;r++){let h=t[r];n.push(h.x,h.y,h.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let a=t[r];e.setXYZ(r,a.x,a.y,a.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let a=e[n];ti.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let a=0,h=e.length;a<h;a++){let c=e[a];bs.setFromBufferAttribute(c),this.morphTargetsRelative?(Be.addVectors(ti.min,bs.min),ti.expandByPoint(Be),Be.addVectors(ti.max,bs.max),ti.expandByPoint(Be)):(ti.expandByPoint(bs.min),ti.expandByPoint(bs.max))}ti.getCenter(n);let r=0;for(let a=0,h=t.count;a<h;a++)Be.fromBufferAttribute(t,a),r=Math.max(r,n.distanceToSquared(Be));if(e)for(let a=0,h=e.length;a<h;a++){let c=e[a],u=this.morphTargetsRelative;for(let d=0,m=c.count;d<m;d++)Be.fromBufferAttribute(c,d),u&&(Vn.fromBufferAttribute(t,d),Be.add(Vn)),r=Math.max(r,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,a=e.uv,h=this.getAttribute("tangent");(h===void 0||h.count!==n.count)&&(h=new bi(new Float32Array(4*n.count),4),this.setAttribute("tangent",h));let c=[],u=[],d=new Uint8Array(n.count);for(let X=0;X<n.count;X++)c[X]=new G,u[X]=new G;let m=new G,x=new G,g=new G,_=new xt,S=new xt,E=new xt,v=new G,y=new G;function C(X,B,V){d[X]=d[B]=d[V]=1,m.fromBufferAttribute(n,X),x.fromBufferAttribute(n,B),g.fromBufferAttribute(n,V),_.fromBufferAttribute(a,X),S.fromBufferAttribute(a,B),E.fromBufferAttribute(a,V),x.sub(m),g.sub(m),S.sub(_),E.sub(_);let K=1/(S.x*E.y-E.x*S.y);isFinite(K)&&(v.copy(x).multiplyScalar(E.y).addScaledVector(g,-S.y).multiplyScalar(K),y.copy(g).multiplyScalar(S.x).addScaledVector(x,-E.x).multiplyScalar(K),c[X].add(v),c[B].add(v),c[V].add(v),u[X].add(y),u[B].add(y),u[V].add(y))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let X=0,B=L.length;X<B;++X){let V=L[X],K=V.start,tt=V.count;for(let z=K,$=K+tt;z<$;z+=3)C(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let P=new G,O=new G,N=new G,b=new G;function I(X){N.fromBufferAttribute(r,X),b.copy(N);let B=c[X];P.copy(B),P.sub(N.multiplyScalar(N.dot(B))).normalize(),O.crossVectors(b,B);let K=O.dot(u[X])<0?-1:1;h.setXYZW(X,P.x,P.y,P.z,K)}for(let X=0,B=n.count;X<B;++X)d[X]&&I(X);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new bi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,_=n.count;g<_;g++)n.setXYZ(g,0,0,0);let r=new G,a=new G,h=new G,c=new G,u=new G,d=new G,m=new G,x=new G;if(t)for(let g=0,_=t.count;g<_;g+=3){let S=t.getX(g+0),E=t.getX(g+1),v=t.getX(g+2);r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,E),h.fromBufferAttribute(e,v),m.subVectors(h,a),x.subVectors(r,a),m.cross(x),c.fromBufferAttribute(n,S),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,v),c.add(m),u.add(m),d.add(m),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(E,u.x,u.y,u.z),n.setXYZ(v,d.x,d.y,d.z)}else for(let g=0,_=e.count;g<_;g+=3)r.fromBufferAttribute(e,g+0),a.fromBufferAttribute(e,g+1),h.fromBufferAttribute(e,g+2),m.subVectors(h,a),x.subVectors(r,a),m.cross(x),n.setXYZ(g+0,m.x,m.y,m.z),n.setXYZ(g+1,m.x,m.y,m.z),n.setXYZ(g+2,m.x,m.y,m.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(c,u){let d=c.array,m=c.itemSize,x=c.normalized,g=new d.constructor(u.length*m),_=0,S=0;for(let E=0,v=u.length;E<v;E++){c.isInterleavedBufferAttribute?_=u[E]*c.data.stride+c.offset:_=u[E]*m;for(let y=0;y<m;y++)g[S++]=d[_++]}return new bi(g,m,x)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let c in r){let u=r[c],d=t(u,n);e.setAttribute(c,d)}let a=this.morphAttributes;for(let c in a){let u=[],d=a[c];for(let m=0,x=d.length;m<x;m++){let g=d[m],_=t(g,n);u.push(_)}e.morphAttributes[c]=u}e.morphTargetsRelative=this.morphTargetsRelative;let h=this.groups;for(let c=0,u=h.length;c<u;c++){let d=h[c];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let d in u)u[d]!==void 0&&(t[d]=u[d]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let u in n){let d=n[u];t.data.attributes[u]=d.toJSON(t.data)}let r={},a=!1;for(let u in this.morphAttributes){let d=this.morphAttributes[u],m=[];for(let x=0,g=d.length;x<g;x++){let _=d[x];m.push(_.toJSON(t.data))}m.length>0&&(r[u]=m,a=!0)}a&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let d in r){let m=r[d];this.setAttribute(d,m.clone(e))}let a=t.morphAttributes;for(let d in a){let m=[],x=a[d];for(let g=0,_=x.length;g<_;g++)m.push(x[g].clone(e));this.morphAttributes[d]=m}this.morphTargetsRelative=t.morphTargetsRelative;let h=t.groups;for(let d=0,m=h.length;d<m;d++){let x=h[d];this.addGroup(x.start,x.count,x.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var fl=new G,sd=new G,rd=new ne,ii=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=fl.subVectors(n,e).cross(sd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(fl),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let h=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(h<0||h>1)?null:e.copy(t.start).addScaledVector(r,h)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rd.getNormalMatrix(t),r=this.coplanarPoint(fl).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},od=0,Vi=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=wn(),this.name="",this.type="Material",this.blending=ls,this.side=cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ul,this.blendDst=Bl,this.blendEquation=Tn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Zn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=to,this.stencilZFail=to,this.stencilZPass=to,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){let h=[];for(let c in a){let u=a[c];delete u.metadata,h.push(u)}return h}if(e){let a=r(t.textures),h=r(t.images);a.length>0&&(n.textures=a),h.length>0&&(n.images=h)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ii().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bi=new G,dl=new G,Fr=new G,Ur=new G,yn=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){dl.copy(t).add(e).multiplyScalar(.5),Fr.copy(e).sub(t).normalize(),Ur.copy(this.origin).sub(dl);let a=t.distanceTo(e)*.5,h=-this.direction.dot(Fr),c=Ur.dot(this.direction),u=-Ur.dot(Fr),d=Ur.lengthSq(),m=Math.abs(1-h*h),x,g,_,S;if(m>0)if(x=h*u-c,g=h*c-u,S=a*m,x>=0)if(g>=-S)if(g<=S){let E=1/m;x*=E,g*=E,_=x*(x+h*g+2*c)+g*(h*x+g+2*u)+d}else g=a,x=Math.max(0,-(h*g+c)),_=-x*x+g*(g+2*u)+d;else g=-a,x=Math.max(0,-(h*g+c)),_=-x*x+g*(g+2*u)+d;else g<=-S?(x=Math.max(0,-(-h*a+c)),g=x>0?-a:Math.min(Math.max(-a,-u),a),_=-x*x+g*(g+2*u)+d):g<=S?(x=0,g=Math.min(Math.max(-a,-u),a),_=g*(g+2*u)+d):(x=Math.max(0,-(h*a+c)),g=x>0?a:Math.min(Math.max(-a,-u),a),_=-x*x+g*(g+2*u)+d);else g=h>0?-a:a,x=Math.max(0,-(h*g+c)),_=-x*x+g*(g+2*u)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,x),r&&r.copy(dl).addScaledVector(Fr,g),_}intersectSphere(t,e){if(t.radius<0)return null;Bi.subVectors(t.center,this.origin);let n=Bi.dot(this.direction),r=Bi.dot(Bi)-n*n,a=t.radius*t.radius;if(r>a)return null;let h=Math.sqrt(a-r),c=n-h,u=n+h;return u<0?null:c<0?this.at(u,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,a,h,c,u,d=1/this.direction.x,m=1/this.direction.y,x=1/this.direction.z,g=this.origin;return d>=0?(n=(t.min.x-g.x)*d,r=(t.max.x-g.x)*d):(n=(t.max.x-g.x)*d,r=(t.min.x-g.x)*d),m>=0?(a=(t.min.y-g.y)*m,h=(t.max.y-g.y)*m):(a=(t.max.y-g.y)*m,h=(t.min.y-g.y)*m),n>h||a>r||((a>n||isNaN(n))&&(n=a),(h<r||isNaN(r))&&(r=h),x>=0?(c=(t.min.z-g.z)*x,u=(t.max.z-g.z)*x):(c=(t.max.z-g.z)*x,u=(t.min.z-g.z)*x),n>u||c>r)||((c>n||n!==n)&&(n=c),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,n,r,a){let h=this.origin,c=this.direction,u=c.x,d=c.y,m=c.z,x=t.x-h.x,g=t.y-h.y,_=t.z-h.z,S=e.x-h.x,E=e.y-h.y,v=e.z-h.z,y=n.x-h.x,C=n.y-h.y,L=n.z-h.z,P=Math.abs(u),O=Math.abs(d),N=Math.abs(m),b,I,X,B,V,K,tt,z,$,nt,J,mt;if(P>=O&&P>=N?(X=u,K=x,$=S,mt=y,u>=0?(b=d,I=m,B=g,V=_,tt=E,z=v,nt=C,J=L):(b=m,I=d,B=_,V=g,tt=v,z=E,nt=L,J=C)):O>=N?(X=d,K=g,$=E,mt=C,d>=0?(b=m,I=u,B=_,V=x,tt=v,z=S,nt=L,J=y):(b=u,I=m,B=x,V=_,tt=S,z=v,nt=y,J=L)):(X=m,K=_,$=v,mt=L,m>=0?(b=u,I=d,B=x,V=g,tt=S,z=E,nt=y,J=C):(b=d,I=u,B=g,V=x,tt=E,z=S,nt=C,J=y)),X===0)return null;let Q=b/X,ht=I/X,pt=1/X,Ut=B-Q*K,$t=V-ht*K,et=tt-Q*$,Rt=z-ht*$,Bt=nt-Q*mt,Yt=J-ht*mt,Lt=Bt*Rt-Yt*et,Zt=Ut*Yt-$t*Bt,be=et*$t-Rt*Ut;if(r){if(Lt<0||Zt<0||be<0)return null}else if((Lt<0||Zt<0||be<0)&&(Lt>0||Zt>0||be>0))return null;let Ht=Lt+Zt+be;if(Ht===0)return null;let le=pt*(Lt*K+Zt*$+be*mt);return(Ht>0?le<0:le>0)?null:this.at(le/Ht,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mo=class extends Vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ec=new Te,gn=new yn,Br=new xn,ic=new G,qr=new G,zr=new G,kr=new G,pl=new G,Gr=new G,nc=new G,Vr=new G,ri=class extends He{constructor(t=new pi,e=new mo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,h=r.length;a<h;a++){let c=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,h=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Gr.set(0,0,0);for(let u=0,d=a.length;u<d;u++){let m=c[u],x=a[u];m!==0&&(pl.fromBufferAttribute(x,t),h?Gr.addScaledVector(pl,m):Gr.addScaledVector(pl.sub(e),m))}e.add(Gr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(a),gn.copy(t.ray).recast(t.near),!(Br.containsPoint(gn.origin)===!1&&(gn.intersectSphere(Br,ic)===null||gn.origin.distanceToSquared(ic)>(t.far-t.near)**2))&&(ec.copy(a).invert(),gn.copy(t.ray).applyMatrix4(ec),!(n.boundingBox!==null&&gn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gn)))}_computeIntersections(t,e,n){let r,a=this.geometry,h=this.material,c=a.index,u=a.attributes.position,d=a.attributes.uv,m=a.attributes.uv1,x=a.attributes.normal,g=a.groups,_=a.drawRange;if(c!==null)if(Array.isArray(h))for(let S=0,E=g.length;S<E;S++){let v=g[S],y=h[v.materialIndex],C=Math.max(v.start,_.start),L=Math.min(c.count,Math.min(v.start+v.count,_.start+_.count));for(let P=C,O=L;P<O;P+=3){let N=c.getX(P),b=c.getX(P+1),I=c.getX(P+2);r=Hr(this,y,t,n,d,m,x,N,b,I),r&&(r.faceIndex=Math.floor(P/3),r.face.materialIndex=v.materialIndex,e.push(r))}}else{let S=Math.max(0,_.start),E=Math.min(c.count,_.start+_.count);for(let v=S,y=E;v<y;v+=3){let C=c.getX(v),L=c.getX(v+1),P=c.getX(v+2);r=Hr(this,h,t,n,d,m,x,C,L,P),r&&(r.faceIndex=Math.floor(v/3),e.push(r))}}else if(u!==void 0)if(Array.isArray(h))for(let S=0,E=g.length;S<E;S++){let v=g[S],y=h[v.materialIndex],C=Math.max(v.start,_.start),L=Math.min(u.count,Math.min(v.start+v.count,_.start+_.count));for(let P=C,O=L;P<O;P+=3){let N=P,b=P+1,I=P+2;r=Hr(this,y,t,n,d,m,x,N,b,I),r&&(r.faceIndex=Math.floor(P/3),r.face.materialIndex=v.materialIndex,e.push(r))}}else{let S=Math.max(0,_.start),E=Math.min(u.count,_.start+_.count);for(let v=S,y=E;v<y;v+=3){let C=v,L=v+1,P=v+2;r=Hr(this,h,t,n,d,m,x,C,L,P),r&&(r.faceIndex=Math.floor(v/3),e.push(r))}}}};function ad(i,t,e,n,r,a,h,c){let u;if(t.side===Ze?u=n.intersectTriangle(h,a,r,!0,c):u=n.intersectTriangle(r,a,h,t.side===cn,c),u===null)return null;Vr.copy(c),Vr.applyMatrix4(i.matrixWorld);let d=e.ray.origin.distanceTo(Vr);return d<e.near||d>e.far?null:{distance:d,point:Vr.clone(),object:i}}function Hr(i,t,e,n,r,a,h,c,u,d){i.getVertexPosition(c,qr),i.getVertexPosition(u,zr),i.getVertexPosition(d,kr);let m=ad(i,t,e,n,qr,zr,kr,nc);if(m){let x=new G;en.getBarycoord(nc,qr,zr,kr,x),r&&(m.uv=en.getInterpolatedAttribute(r,c,u,d,x,new xt)),a&&(m.uv1=en.getInterpolatedAttribute(a,c,u,d,x,new xt)),h&&(m.normal=en.getInterpolatedAttribute(h,c,u,d,x,new G),m.normal.dot(n.direction)>0&&m.normal.multiplyScalar(-1));let g={a:c,b:u,c:d,normal:new G,materialIndex:0};en.getNormal(qr,zr,kr,g.normal),m.face=g,m.barycoord=x}return m}var go=class extends Je{constructor(t=null,e=1,n=1,r,a,h,c,u,d=ze,m=ze,x,g){super(null,h,c,u,d,m,r,a,x,g),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _n=new xn,ld=new xt(.5,.5),Xr=new G,sn=class{constructor(t=new ii,e=new ii,n=new ii,r=new ii,a=new ii,h=new ii){this.planes=[t,e,n,r,a,h]}set(t,e,n,r,a,h){let c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(n),c[3].copy(r),c[4].copy(a),c[5].copy(h),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi,n=!1){let r=this.planes,a=t.elements,h=a[0],c=a[1],u=a[2],d=a[3],m=a[4],x=a[5],g=a[6],_=a[7],S=a[8],E=a[9],v=a[10],y=a[11],C=a[12],L=a[13],P=a[14],O=a[15];if(r[0].setComponents(d-h,_-m,y-S,O-C).normalize(),r[1].setComponents(d+h,_+m,y+S,O+C).normalize(),r[2].setComponents(d+c,_+x,y+E,O+L).normalize(),r[3].setComponents(d-c,_-x,y-E,O-L).normalize(),n)r[4].setComponents(u,g,v,P).normalize(),r[5].setComponents(d-u,_-g,y-v,O-P).normalize();else if(r[4].setComponents(d-u,_-g,y-v,O-P).normalize(),e===hi)r[5].setComponents(d+u,_+g,y+v,O+P).normalize();else if(e===Jn)r[5].setComponents(u,g,v,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_n.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_n.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_n)}intersectsSprite(t){_n.center.set(0,0,0);let e=ld.distanceTo(t.center);return _n.radius=.7071067811865476+e,_n.applyMatrix4(t.matrixWorld),this.intersectsSphere(_n)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Xr.x=r.normal.x>0?t.max.x:t.min.x,Xr.y=r.normal.y>0?t.max.y:t.min.y,Xr.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sc=new Te,_o=class i{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let a=e[r];sc.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new sn),n[r].setFromProjectionMatrix(sc,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new sn),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}};var zs=class extends Vi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},xo=new G,yo=new G,rc=new Te,Ts=new yn,Wr=new xn,ml=new G,oc=new G,vo=class extends He{constructor(t=new pi,e=new zs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let r=1,a=e.count;r<a;r++)xo.fromBufferAttribute(e,r-1),yo.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=xo.distanceTo(yo);t.setAttribute("lineDistance",new qe(n,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.matrixWorld,a=t.params.Line.threshold,h=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),Wr.radius+=a,t.ray.intersectsSphere(Wr)===!1)return;rc.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(rc);let c=a/((this.scale.x+this.scale.y+this.scale.z)/3),u=c*c,d=this.isLineSegments?2:1,m=n.index,g=n.attributes.position;if(m!==null){let _=Math.max(0,h.start),S=Math.min(m.count,h.start+h.count);for(let E=_,v=S-1;E<v;E+=d){let y=m.getX(E),C=m.getX(E+1),L=Yr(this,t,Ts,u,y,C,E);L&&e.push(L)}if(this.isLineLoop){let E=m.getX(S-1),v=m.getX(_),y=Yr(this,t,Ts,u,E,v,S-1);y&&e.push(y)}}else{let _=Math.max(0,h.start),S=Math.min(g.count,h.start+h.count);for(let E=_,v=S-1;E<v;E+=d){let y=Yr(this,t,Ts,u,E,E+1,E);y&&e.push(y)}if(this.isLineLoop){let E=Yr(this,t,Ts,u,S-1,_,S-1);E&&e.push(E)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,h=r.length;a<h;a++){let c=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}};function Yr(i,t,e,n,r,a,h){let c=i.geometry.attributes.position;if(xo.fromBufferAttribute(c,r),yo.fromBufferAttribute(c,a),e.distanceSqToSegment(xo,yo,ml,oc)>n)return;ml.applyMatrix4(i.matrixWorld);let d=t.ray.origin.distanceTo(ml);if(!(d<t.near||d>t.far))return{distance:d,point:oc.clone().applyMatrix4(i.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:i}}var ac=new G,lc=new G,So=class extends vo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let r=0,a=e.count;r<a;r+=2)ac.fromBufferAttribute(e,r),lc.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+ac.distanceTo(lc);t.setAttribute("lineDistance",new qe(n,1))}else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ks=class extends Je{constructor(t=[],e=En,n,r,a,h,c,u,d,m){super(t,e,n,r,a,h,c,u,d,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Hi=class extends Je{constructor(t,e,n=mi,r,a,h,c=ze,u=ze,d,m=ki,x=1){if(m!==ki&&m!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:x};super(g,r,a,h,c,u,m,n,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jn(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Gs=class extends Hi{constructor(t,e=mi,n=En,r,a,h=ze,c=ze,u,d=ki){let m={width:t,height:t,depth:1},x=[m,m,m,m,m,m];super(t,t,e,n,r,a,h,c,u,d),this.image=x,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Vs=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ts=class i extends pi{constructor(t=1,e=1,n=1,r=1,a=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:a,depthSegments:h};let c=this;r=Math.floor(r),a=Math.floor(a),h=Math.floor(h);let u=[],d=[],m=[],x=[],g=0,_=0;S("z","y","x",-1,-1,n,e,t,h,a,0),S("z","y","x",1,-1,n,e,-t,h,a,1),S("x","z","y",1,1,t,n,e,r,h,2),S("x","z","y",1,-1,t,n,-e,r,h,3),S("x","y","z",1,-1,t,e,n,r,a,4),S("x","y","z",-1,-1,t,e,-n,r,a,5),this.setIndex(u),this.setAttribute("position",new qe(d,3)),this.setAttribute("normal",new qe(m,3)),this.setAttribute("uv",new qe(x,2));function S(E,v,y,C,L,P,O,N,b,I,X){let B=P/b,V=O/I,K=P/2,tt=O/2,z=N/2,$=b+1,nt=I+1,J=0,mt=0,Q=new G;for(let ht=0;ht<nt;ht++){let pt=ht*V-tt;for(let Ut=0;Ut<$;Ut++){let $t=Ut*B-K;Q[E]=$t*C,Q[v]=pt*L,Q[y]=z,d.push(Q.x,Q.y,Q.z),Q[E]=0,Q[v]=0,Q[y]=N>0?1:-1,m.push(Q.x,Q.y,Q.z),x.push(Ut/b),x.push(1-ht/I),J+=1}}for(let ht=0;ht<I;ht++)for(let pt=0;pt<b;pt++){let Ut=g+pt+$*ht,$t=g+pt+$*(ht+1),et=g+(pt+1)+$*(ht+1),Rt=g+(pt+1)+$*ht;u.push(Ut,$t,Rt),u.push($t,et,Rt),mt+=6}c.addGroup(_,mt,X),_+=mt,g+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),a=0;e.push(0);for(let h=1;h<=t;h++)n=this.getPoint(h/t),a+=n.distanceTo(r),e.push(a),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,a=n.length,h;e?h=e:h=t*n[a-1];let c=0,u=a-1,d;for(;c<=u;)if(r=Math.floor(c+(u-c)/2),d=n[r]-h,d<0)c=r+1;else if(d>0)u=r-1;else{u=r;break}if(r=u,n[r]===h)return r/(a-1);let m=n[r],g=n[r+1]-m,_=(h-m)/g;return(r+_)/(a-1)}getTangent(t,e){let r=t-1e-4,a=t+1e-4;r<0&&(r=0),a>1&&(a=1);let h=this.getPoint(r),c=this.getPoint(a),u=e||(h.isVector2?new xt:new G);return u.copy(c).sub(h).normalize(),u}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,r=[],a=[],h=[],c=new G,u=new Te;for(let _=0;_<=t;_++){let S=_/t;r[_]=this.getTangentAt(S,new G)}a[0]=new G,h[0]=new G;let d=Number.MAX_VALUE,m=Math.abs(r[0].x),x=Math.abs(r[0].y),g=Math.abs(r[0].z);m<=d&&(d=m,n.set(1,0,0)),x<=d&&(d=x,n.set(0,1,0)),g<=d&&n.set(0,0,1),c.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],c),h[0].crossVectors(r[0],a[0]);for(let _=1;_<=t;_++){if(a[_]=a[_-1].clone(),h[_]=h[_-1].clone(),c.crossVectors(r[_-1],r[_]),c.length()>Number.EPSILON){c.normalize();let S=Math.acos(ce(r[_-1].dot(r[_]),-1,1));a[_].applyMatrix4(u.makeRotationAxis(c,S))}h[_].crossVectors(r[_],a[_])}if(e===!0){let _=Math.acos(ce(a[0].dot(a[t]),-1,1));_/=t,r[0].dot(c.crossVectors(a[0],a[t]))>0&&(_=-_);for(let S=1;S<=t;S++)a[S].applyMatrix4(u.makeRotationAxis(r[S],_*S)),h[S].crossVectors(r[S],a[S])}return{tangents:r,normals:a,binormals:h}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},es=class extends oi{constructor(t=0,e=0,n=1,r=1,a=0,h=Math.PI*2,c=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=h,this.aClockwise=c,this.aRotation=u}getPoint(t,e=new xt){let n=e,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,h=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(h?a=0:a=r),this.aClockwise===!0&&!h&&(a===r?a=-r:a=a-r);let c=this.aStartAngle+t*a,u=this.aX+this.xRadius*Math.cos(c),d=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let m=Math.cos(this.aRotation),x=Math.sin(this.aRotation),g=u-this.aX,_=d-this.aY;u=g*m-_*x+this.aX,d=g*x+_*m+this.aY}return n.set(u,d)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Mo=class extends es{constructor(t,e,n,r,a,h){super(t,e,n,n,r,a,h),this.isArcCurve=!0,this.type="ArcCurve"}};function ch(){let i=0,t=0,e=0,n=0;function r(a,h,c,u){i=a,t=c,e=-3*a+3*h-2*c-u,n=2*a-2*h+c+u}return{initCatmullRom:function(a,h,c,u,d){r(h,c,d*(c-a),d*(u-h))},initNonuniformCatmullRom:function(a,h,c,u,d,m,x){let g=(h-a)/d-(c-a)/(d+m)+(c-h)/m,_=(c-h)/m-(u-h)/(m+x)+(u-c)/x;g*=m,_*=m,r(h,c,g,_)},calc:function(a){let h=a*a,c=h*a;return i+t*a+e*h+n*c}}}var hc=new G,cc=new G,gl=new ch,_l=new ch,xl=new ch,bo=class extends oi{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new G){let n=e,r=this.points,a=r.length,h=(a-(this.closed?0:1))*t,c=Math.floor(h),u=h-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:u===0&&c===a-1&&(c=a-2,u=1);let d,m;this.closed||c>0?d=r[(c-1)%a]:(cc.subVectors(r[0],r[1]).add(r[0]),d=cc);let x=r[c%a],g=r[(c+1)%a];if(this.closed||c+2<a?m=r[(c+2)%a]:(hc.subVectors(r[a-1],r[a-2]).add(r[a-1]),m=hc),this.curveType==="centripetal"||this.curveType==="chordal"){let _=this.curveType==="chordal"?.5:.25,S=Math.pow(d.distanceToSquared(x),_),E=Math.pow(x.distanceToSquared(g),_),v=Math.pow(g.distanceToSquared(m),_);E<1e-4&&(E=1),S<1e-4&&(S=E),v<1e-4&&(v=E),gl.initNonuniformCatmullRom(d.x,x.x,g.x,m.x,S,E,v),_l.initNonuniformCatmullRom(d.y,x.y,g.y,m.y,S,E,v),xl.initNonuniformCatmullRom(d.z,x.z,g.z,m.z,S,E,v)}else this.curveType==="catmullrom"&&(gl.initCatmullRom(d.x,x.x,g.x,m.x,this.tension),_l.initCatmullRom(d.y,x.y,g.y,m.y,this.tension),xl.initCatmullRom(d.z,x.z,g.z,m.z,this.tension));return n.set(gl.calc(u),_l.calc(u),xl.calc(u)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new G().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function uc(i,t,e,n,r){let a=(n-t)*.5,h=(r-e)*.5,c=i*i,u=i*c;return(2*e-2*n+a+h)*u+(-3*e+3*n-2*a-h)*c+a*i+e}function hd(i,t){let e=1-i;return e*e*t}function cd(i,t){return 2*(1-i)*i*t}function ud(i,t){return i*i*t}function Cs(i,t,e,n){return hd(i,t)+cd(i,e)+ud(i,n)}function fd(i,t){let e=1-i;return e*e*e*t}function dd(i,t){let e=1-i;return 3*e*e*i*t}function pd(i,t){return 3*(1-i)*i*i*t}function md(i,t){return i*i*i*t}function Is(i,t,e,n,r){return fd(i,t)+dd(i,e)+pd(i,n)+md(i,r)}var Hs=class extends oi{constructor(t=new xt,e=new xt,n=new xt,r=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new xt){let n=e,r=this.v0,a=this.v1,h=this.v2,c=this.v3;return n.set(Is(t,r.x,a.x,h.x,c.x),Is(t,r.y,a.y,h.y,c.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},To=class extends oi{constructor(t=new G,e=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new G){let n=e,r=this.v0,a=this.v1,h=this.v2,c=this.v3;return n.set(Is(t,r.x,a.x,h.x,c.x),Is(t,r.y,a.y,h.y,c.y),Is(t,r.z,a.z,h.z,c.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xs=class extends oi{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends oi{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ws=class extends oi{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,r=this.v0,a=this.v1,h=this.v2;return n.set(Cs(t,r.x,a.x,h.x),Cs(t,r.y,a.y,h.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends oi{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,r=this.v0,a=this.v1,h=this.v2;return n.set(Cs(t,r.x,a.x,h.x),Cs(t,r.y,a.y,h.y),Cs(t,r.z,a.z,h.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ys=class extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,r=this.points,a=(r.length-1)*t,h=Math.floor(a),c=a-h,u=r[h===0?h:h-1],d=r[h],m=r[h>r.length-2?r.length-1:h+1],x=r[h>r.length-3?r.length-1:h+2];return n.set(uc(c,u.x,d.x,m.x,x.x),uc(c,u.y,d.y,m.y,x.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new xt().fromArray(r))}return this}},Tl=Object.freeze({__proto__:null,ArcCurve:Mo,CatmullRomCurve3:bo,CubicBezierCurve:Hs,CubicBezierCurve3:To,EllipseCurve:es,LineCurve:Xs,LineCurve3:Eo,QuadraticBezierCurve:Ws,QuadraticBezierCurve3:Ao,SplineCurve:Ys}),wo=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let h=r[a]-n,c=this.curves[a],u=c.getLength(),d=u===0?0:1-h/u;return c.getPointAt(d,e)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,a=this.curves;r<a.length;r++){let h=a[r],c=h.isEllipseCurve?t*2:h.isLineCurve||h.isLineCurve3?1:h.isSplineCurve?t*h.points.length:t,u=h.getPoints(c);for(let d=0;d<u.length;d++){let m=u[d];n&&n.equals(m)||(e.push(m),n=m)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new Tl[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Xi=class extends wo{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Xs(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let a=new Ws(this.currentPoint.clone(),new xt(t,e),new xt(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,a,h){let c=new Hs(this.currentPoint.clone(),new xt(t,e),new xt(n,r),new xt(a,h));return this.curves.push(c),this.currentPoint.set(a,h),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ys(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,a,h){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(t+c,e+u,n,r,a,h),this}absarc(t,e,n,r,a,h){return this.absellipse(t,e,n,n,r,a,h),this}ellipse(t,e,n,r,a,h,c,u){let d=this.currentPoint.x,m=this.currentPoint.y;return this.absellipse(t+d,e+m,n,r,a,h,c,u),this}absellipse(t,e,n,r,a,h,c,u){let d=new es(t,e,n,r,a,h,c,u);if(this.curves.length>0){let x=d.getPoint(0);x.equals(this.currentPoint)||this.lineTo(x.x,x.y)}this.curves.push(d);let m=d.getPoint(1);return this.currentPoint.copy(m),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},vn=class extends Xi{constructor(t){super(t),this.uuid=wn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new Xi().fromJSON(r))}return this}};function gd(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,a=cu(i,0,r,e,!0),h=[];if(!a||a.next===a.prev)return h;let c,u,d;if(n&&(a=Sd(i,t,a,e)),i.length>80*e){c=i[0],u=i[1];let m=c,x=u;for(let g=e;g<r;g+=e){let _=i[g],S=i[g+1];_<c&&(c=_),S<u&&(u=S),_>m&&(m=_),S>x&&(x=S)}d=Math.max(m-c,x-u),d=d!==0?32767/d:0}return Zs(a,h,e,c,u,d,0),h}function cu(i,t,e,n,r){let a;if(r===Ld(i,t,e,n)>0)for(let h=t;h<e;h+=n)a=fc(h/n|0,i[h],i[h+1],a);else for(let h=e-n;h>=t;h-=n)a=fc(h/n|0,i[h],i[h+1],a);return a&&is(a,a.next)&&(Ks(a),a=a.next),a}function Sn(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(is(e,e.next)||Re(e.prev,e,e.next)===0)){if(Ks(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zs(i,t,e,n,r,a,h){if(!i)return;!h&&a&&Ad(i,n,r,a);let c=i;for(;i.prev!==i.next;){let u=i.prev,d=i.next;if(a?xd(i,n,r,a):_d(i)){t.push(u.i,i.i,d.i),Ks(i),i=d.next,c=d.next;continue}if(i=d,i===c){h?h===1?(i=yd(Sn(i),t),Zs(i,t,e,n,r,a,2)):h===2&&vd(i,t,e,n,r,a):Zs(Sn(i),t,e,n,r,a,1);break}}}function _d(i){let t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;let r=t.x,a=e.x,h=n.x,c=t.y,u=e.y,d=n.y,m=Math.min(r,a,h),x=Math.min(c,u,d),g=Math.max(r,a,h),_=Math.max(c,u,d),S=n.next;for(;S!==t;){if(S.x>=m&&S.x<=g&&S.y>=x&&S.y<=_&&Es(r,c,a,u,h,d,S.x,S.y)&&Re(S.prev,S,S.next)>=0)return!1;S=S.next}return!0}function xd(i,t,e,n){let r=i.prev,a=i,h=i.next;if(Re(r,a,h)>=0)return!1;let c=r.x,u=a.x,d=h.x,m=r.y,x=a.y,g=h.y,_=Math.min(c,u,d),S=Math.min(m,x,g),E=Math.max(c,u,d),v=Math.max(m,x,g),y=El(_,S,t,e,n),C=El(E,v,t,e,n),L=i.prevZ,P=i.nextZ;for(;L&&L.z>=y&&P&&P.z<=C;){if(L.x>=_&&L.x<=E&&L.y>=S&&L.y<=v&&L!==r&&L!==h&&Es(c,m,u,x,d,g,L.x,L.y)&&Re(L.prev,L,L.next)>=0||(L=L.prevZ,P.x>=_&&P.x<=E&&P.y>=S&&P.y<=v&&P!==r&&P!==h&&Es(c,m,u,x,d,g,P.x,P.y)&&Re(P.prev,P,P.next)>=0))return!1;P=P.nextZ}for(;L&&L.z>=y;){if(L.x>=_&&L.x<=E&&L.y>=S&&L.y<=v&&L!==r&&L!==h&&Es(c,m,u,x,d,g,L.x,L.y)&&Re(L.prev,L,L.next)>=0)return!1;L=L.prevZ}for(;P&&P.z<=C;){if(P.x>=_&&P.x<=E&&P.y>=S&&P.y<=v&&P!==r&&P!==h&&Es(c,m,u,x,d,g,P.x,P.y)&&Re(P.prev,P,P.next)>=0)return!1;P=P.nextZ}return!0}function yd(i,t){let e=i;do{let n=e.prev,r=e.next.next;!is(n,r)&&fu(n,e,e.next,r)&&Js(n,r)&&Js(r,n)&&(t.push(n.i,e.i,r.i),Ks(e),Ks(e.next),e=i=r),e=e.next}while(e!==i);return Sn(e)}function vd(i,t,e,n,r,a){let h=i;do{let c=h.next.next;for(;c!==h.prev;){if(h.i!==c.i&&Cd(h,c)){let u=du(h,c);h=Sn(h,h.next),u=Sn(u,u.next),Zs(h,t,e,n,r,a,0),Zs(u,t,e,n,r,a,0);return}c=c.next}h=h.next}while(h!==i)}function Sd(i,t,e,n){let r=[];for(let a=0,h=t.length;a<h;a++){let c=t[a]*n,u=a<h-1?t[a+1]*n:i.length,d=cu(i,c,u,n,!1);d===d.next&&(d.steiner=!0),r.push(Pd(d))}r.sort(Md);for(let a=0;a<r.length;a++)e=bd(r[a],e);return e}function Md(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function bd(i,t){let e=Td(i,t);if(!e)return t;let n=du(e,i);return Sn(n,n.next),Sn(e,e.next)}function Td(i,t){let e=t,n=i.x,r=i.y,a=-1/0,h;if(is(i,e))return e;do{if(is(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let x=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(x<=n&&x>a&&(a=x,h=e.x<e.next.x?e:e.next,x===n))return h}e=e.next}while(e!==t);if(!h)return null;let c=h,u=h.x,d=h.y,m=1/0;e=h;do{if(n>=e.x&&e.x>=u&&n!==e.x&&uu(r<d?n:a,r,u,d,r<d?a:n,r,e.x,e.y)){let x=Math.abs(r-e.y)/(n-e.x);Js(e,i)&&(x<m||x===m&&(e.x>h.x||e.x===h.x&&Ed(h,e)))&&(h=e,m=x)}e=e.next}while(e!==c);return h}function Ed(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function Ad(i,t,e,n){let r=i;do r.z===0&&(r.z=El(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,wd(r)}function wd(i){let t,e=1;do{let n=i,r;i=null;let a=null;for(t=0;n;){t++;let h=n,c=0;for(let d=0;d<e&&(c++,h=h.nextZ,!!h);d++);let u=e;for(;c>0||u>0&&h;)c!==0&&(u===0||!h||n.z<=h.z)?(r=n,n=n.nextZ,c--):(r=h,h=h.nextZ,u--),a?a.nextZ=r:i=r,r.prevZ=a,a=r;n=h}a.nextZ=null,e*=2}while(t>1);return i}function El(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Pd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function uu(i,t,e,n,r,a,h,c){return(r-h)*(t-c)>=(i-h)*(a-c)&&(i-h)*(n-c)>=(e-h)*(t-c)&&(e-h)*(a-c)>=(r-h)*(n-c)}function Es(i,t,e,n,r,a,h,c){return!(i===h&&t===c)&&uu(i,t,e,n,r,a,h,c)}function Cd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Id(i,t)&&(Js(i,t)&&Js(t,i)&&Rd(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||is(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function is(i,t){return i.x===t.x&&i.y===t.y}function fu(i,t,e,n){let r=Jr(Re(i,t,e)),a=Jr(Re(i,t,n)),h=Jr(Re(e,n,i)),c=Jr(Re(e,n,t));return!!(r!==a&&h!==c||r===0&&Zr(i,e,t)||a===0&&Zr(i,n,t)||h===0&&Zr(e,i,n)||c===0&&Zr(e,t,n))}function Zr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Jr(i){return i>0?1:i<0?-1:0}function Id(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&fu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Js(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function Rd(i,t){let e=i,n=!1,r=(i.x+t.x)/2,a=(i.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&r<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function du(i,t){let e=Al(i.i,i.x,i.y),n=Al(t.i,t.x,t.y),r=i.next,a=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,a.next=n,n.prev=a,n}function fc(i,t,e,n){let r=Al(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ks(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Al(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ld(i,t,e,n){let r=0;for(let a=t,h=e-n;a<e;a+=n)r+=(i[h]-i[a])*(i[a+1]+i[h+1]),h=a;return r}var wl=class{static triangulate(t,e,n=2){return gd(t,e,n)}},nn=class i{static area(t){let e=t.length,n=0;for(let r=e-1,a=0;a<e;r=a++)n+=t[r].x*t[a].y-t[a].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],a=[];dc(t),pc(n,t);let h=t.length;e.forEach(dc);for(let u=0;u<e.length;u++)r.push(h),h+=e[u].length,pc(n,e[u]);let c=wl.triangulate(n,r);for(let u=0;u<c.length;u+=3)a.push(c.slice(u,u+3));return a}};function dc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function pc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ns=class i extends pi{constructor(t=new vn([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],a=[];for(let c=0,u=t.length;c<u;c++){let d=t[c];h(d)}this.setAttribute("position",new qe(r,3)),this.setAttribute("uv",new qe(a,2)),this.computeVertexNormals();function h(c){let u=[],d=e.curveSegments!==void 0?e.curveSegments:12,m=e.steps!==void 0?e.steps:1,x=e.depth!==void 0?e.depth:1,g=e.bevelEnabled!==void 0?e.bevelEnabled:!0,_=e.bevelThickness!==void 0?e.bevelThickness:.2,S=e.bevelSize!==void 0?e.bevelSize:_-.1,E=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,y=e.extrudePath,C=e.UVGenerator!==void 0?e.UVGenerator:Nd,L,P=!1,O,N,b,I;if(y){L=y.getSpacedPoints(m),P=!0,g=!1;let ct=y.isCatmullRomCurve3?y.closed:!1;O=y.computeFrenetFrames(m,ct),N=new G,b=new G,I=new G}g||(v=0,_=0,S=0,E=0);let X=c.extractPoints(d),B=X.shape,V=X.holes;if(!nn.isClockWise(B)){B=B.reverse();for(let ct=0,bt=V.length;ct<bt;ct++){let vt=V[ct];nn.isClockWise(vt)&&(V[ct]=vt.reverse())}}function tt(ct){let vt=10000000000000001e-36,Ot=ct[0];for(let It=1;It<=ct.length;It++){let se=It%ct.length,Vt=ct[se],de=Vt.x-Ot.x,pe=Vt.y-Ot.y,xe=de*de+pe*pe,k=Math.max(Math.abs(Vt.x),Math.abs(Vt.y),Math.abs(Ot.x),Math.abs(Ot.y)),Le=vt*k*k;if(xe<=Le){ct.splice(se,1),It--;continue}Ot=Vt}}tt(B),V.forEach(tt);let z=V.length,$=B;for(let ct=0;ct<z;ct++){let bt=V[ct];B=B.concat(bt)}function nt(ct,bt,vt){return bt||te("ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(bt,vt)}let J=B.length;function mt(ct,bt,vt){let Ot,It,se,Vt=ct.x-bt.x,de=ct.y-bt.y,pe=vt.x-ct.x,xe=vt.y-ct.y,k=Vt*Vt+de*de,Le=Vt*xe-de*pe;if(Math.abs(Le)>Number.EPSILON){let he=Math.sqrt(k),Me=Math.sqrt(pe*pe+xe*xe),Pt=bt.x-de/he,we=bt.y+Vt/he,Jt=vt.x-xe/Me,Qt=vt.y+pe/Me,R=((Jt-Pt)*xe-(Qt-we)*pe)/(Vt*xe-de*pe);Ot=Pt+Vt*R-ct.x,It=we+de*R-ct.y;let T=Ot*Ot+It*It;if(T<=2)return new xt(Ot,It);se=Math.sqrt(T/2)}else{let he=!1;Vt>Number.EPSILON?pe>Number.EPSILON&&(he=!0):Vt<-Number.EPSILON?pe<-Number.EPSILON&&(he=!0):Math.sign(de)===Math.sign(xe)&&(he=!0),he?(Ot=-de,It=Vt,se=Math.sqrt(k)):(Ot=Vt,It=de,se=Math.sqrt(k/2))}return new xt(Ot/se,It/se)}let Q=[];for(let ct=0,bt=$.length,vt=bt-1,Ot=ct+1;ct<bt;ct++,vt++,Ot++)vt===bt&&(vt=0),Ot===bt&&(Ot=0),Q[ct]=mt($[ct],$[vt],$[Ot]);let ht=[],pt,Ut=Q.concat();for(let ct=0,bt=z;ct<bt;ct++){let vt=V[ct];pt=[];for(let Ot=0,It=vt.length,se=It-1,Vt=Ot+1;Ot<It;Ot++,se++,Vt++)se===It&&(se=0),Vt===It&&(Vt=0),pt[Ot]=mt(vt[Ot],vt[se],vt[Vt]);ht.push(pt),Ut=Ut.concat(pt)}let $t;if(v===0)$t=nn.triangulateShape($,V);else{let ct=[],bt=[];for(let vt=0;vt<v;vt++){let Ot=vt/v,It=_*Math.cos(Ot*Math.PI/2),se=S*Math.sin(Ot*Math.PI/2)+E;for(let Vt=0,de=$.length;Vt<de;Vt++){let pe=nt($[Vt],Q[Vt],se);Zt(pe.x,pe.y,-It),Ot===0&&ct.push(pe)}for(let Vt=0,de=z;Vt<de;Vt++){let pe=V[Vt];pt=ht[Vt];let xe=[];for(let k=0,Le=pe.length;k<Le;k++){let he=nt(pe[k],pt[k],se);Zt(he.x,he.y,-It),Ot===0&&xe.push(he)}Ot===0&&bt.push(xe)}}$t=nn.triangulateShape(ct,bt)}let et=$t.length,Rt=S+E;for(let ct=0;ct<J;ct++){let bt=g?nt(B[ct],Ut[ct],Rt):B[ct];P?(b.copy(O.normals[0]).multiplyScalar(bt.x),N.copy(O.binormals[0]).multiplyScalar(bt.y),I.copy(L[0]).add(b).add(N),Zt(I.x,I.y,I.z)):Zt(bt.x,bt.y,0)}for(let ct=1;ct<=m;ct++)for(let bt=0;bt<J;bt++){let vt=g?nt(B[bt],Ut[bt],Rt):B[bt];P?(b.copy(O.normals[ct]).multiplyScalar(vt.x),N.copy(O.binormals[ct]).multiplyScalar(vt.y),I.copy(L[ct]).add(b).add(N),Zt(I.x,I.y,I.z)):Zt(vt.x,vt.y,x/m*ct)}for(let ct=v-1;ct>=0;ct--){let bt=ct/v,vt=_*Math.cos(bt*Math.PI/2),Ot=S*Math.sin(bt*Math.PI/2)+E;for(let It=0,se=$.length;It<se;It++){let Vt=nt($[It],Q[It],Ot);Zt(Vt.x,Vt.y,x+vt)}for(let It=0,se=V.length;It<se;It++){let Vt=V[It];pt=ht[It];for(let de=0,pe=Vt.length;de<pe;de++){let xe=nt(Vt[de],pt[de],Ot);P?Zt(xe.x,xe.y+L[m-1].y,L[m-1].x+vt):Zt(xe.x,xe.y,x+vt)}}}Bt(),Yt();function Bt(){let ct=r.length/3;if(g){let bt=0,vt=J*bt;for(let Ot=0;Ot<et;Ot++){let It=$t[Ot];be(It[2]+vt,It[1]+vt,It[0]+vt)}bt=m+v*2,vt=J*bt;for(let Ot=0;Ot<et;Ot++){let It=$t[Ot];be(It[0]+vt,It[1]+vt,It[2]+vt)}}else{for(let bt=0;bt<et;bt++){let vt=$t[bt];be(vt[2],vt[1],vt[0])}for(let bt=0;bt<et;bt++){let vt=$t[bt];be(vt[0]+J*m,vt[1]+J*m,vt[2]+J*m)}}n.addGroup(ct,r.length/3-ct,0)}function Yt(){let ct=r.length/3,bt=0;Lt($,bt),bt+=$.length;for(let vt=0,Ot=V.length;vt<Ot;vt++){let It=V[vt];Lt(It,bt),bt+=It.length}n.addGroup(ct,r.length/3-ct,1)}function Lt(ct,bt){let vt=ct.length;for(;--vt>=0;){let Ot=vt,It=vt-1;It<0&&(It=ct.length-1);for(let se=0,Vt=m+v*2;se<Vt;se++){let de=J*se,pe=J*(se+1),xe=bt+Ot+de,k=bt+It+de,Le=bt+It+pe,he=bt+Ot+pe;Ht(xe,k,Le,he)}}}function Zt(ct,bt,vt){u.push(ct),u.push(bt),u.push(vt)}function be(ct,bt,vt){le(ct),le(bt),le(vt);let Ot=r.length/3,It=C.generateTopUV(n,r,Ot-3,Ot-2,Ot-1);fe(It[0]),fe(It[1]),fe(It[2])}function Ht(ct,bt,vt,Ot){le(ct),le(bt),le(Ot),le(bt),le(vt),le(Ot);let It=r.length/3,se=C.generateSideWallUV(n,r,It-6,It-3,It-2,It-1);fe(se[0]),fe(se[1]),fe(se[3]),fe(se[1]),fe(se[2]),fe(se[3])}function le(ct){r.push(u[ct*3+0]),r.push(u[ct*3+1]),r.push(u[ct*3+2])}function fe(ct){a.push(ct.x),a.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Dd(e,n,t)}static fromJSON(t,e){let n=[];for(let a=0,h=t.shapes.length;a<h;a++){let c=e[t.shapes[a]];n.push(c)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Tl[r.type]().fromJSON(r)),new i(n,t.options)}},Nd={generateTopUV:function(i,t,e,n,r){let a=t[e*3],h=t[e*3+1],c=t[n*3],u=t[n*3+1],d=t[r*3],m=t[r*3+1];return[new xt(a,h),new xt(c,u),new xt(d,m)]},generateSideWallUV:function(i,t,e,n,r,a){let h=t[e*3],c=t[e*3+1],u=t[e*3+2],d=t[n*3],m=t[n*3+1],x=t[n*3+2],g=t[r*3],_=t[r*3+1],S=t[r*3+2],E=t[a*3],v=t[a*3+1],y=t[a*3+2];return Math.abs(c-m)<Math.abs(h-d)?[new xt(h,1-u),new xt(d,1-x),new xt(g,1-S),new xt(E,1-y)]:[new xt(c,1-u),new xt(m,1-x),new xt(_,1-S),new xt(v,1-y)]}};function Dd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let a=i[n];e.shapes.push(a.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var $s=class i extends pi{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let a=t/2,h=e/2,c=Math.floor(n),u=Math.floor(r),d=c+1,m=u+1,x=t/c,g=e/u,_=[],S=[],E=[],v=[];for(let y=0;y<m;y++){let C=y*g-h;for(let L=0;L<d;L++){let P=L*x-a;S.push(P,-C,0),E.push(0,0,1),v.push(L/c),v.push(1-y/u)}}for(let y=0;y<u;y++)for(let C=0;C<c;C++){let L=C+d*y,P=C+d*(y+1),O=C+1+d*(y+1),N=C+1+d*y;_.push(L,P,N),_.push(P,O,N)}this.setIndex(_),this.setAttribute("position",new qe(S,3)),this.setAttribute("normal",new qe(E,3)),this.setAttribute("uv",new qe(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Pn(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(mc(r))r.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(mc(r[0])){let a=[];for(let h=0,c=r.length;h<c;h++)a[h]=r[h].clone();t[e][n]=a}else t[e][n]=r.slice();else t[e][n]=r}}return t}function Xe(i){let t={};for(let e=0;e<i.length;e++){let n=Pn(i[e]);for(let r in n)t[r]=n[r]}return t}function mc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Od(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var pu={clone:Pn,merge:Xe},Fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ei=class extends Vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fd,this.fragmentShader=Ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Pn(t.uniforms),this.uniformsGroups=Od(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let h=this.uniforms[r].value;h&&h.isTexture?e.uniforms[r]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?e.uniforms[r]={type:"c",value:h.getHex()}:h&&h.isVector2?e.uniforms[r]={type:"v2",value:h.toArray()}:h&&h.isVector3?e.uniforms[r]={type:"v3",value:h.toArray()}:h&&h.isVector4?e.uniforms[r]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?e.uniforms[r]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?e.uniforms[r]={type:"m4",value:h.toArray()}:e.uniforms[r]={value:h}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new ae().setHex(r.value);break;case"v2":this.uniforms[n].value=new xt().fromArray(r.value);break;case"v3":this.uniforms[n].value=new G().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(r.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Te().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Po=class extends Ei{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},js=class extends Vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pa,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Co=class extends Vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Io=class extends Vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Hn(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Kr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var rn=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],a=e[n-1];i:{t:{let h;e:{n:if(!(t<r)){for(let c=n+2;;){if(r===void 0){if(t<a)break n;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(a=r,r=e[++n],t<r)break t}h=e.length;break e}if(!(t>=a)){let c=e[1];t<c&&(n=2,a=c);for(let u=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(r=a,a=e[--n-1],t>=a)break t}h=n,n=0;break e}break i}for(;n<h;){let c=n+h>>>1;t<e[c]?h=c:n=c+1}if(r=e[n],a=e[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=t*r;for(let h=0;h!==r;++h)e[h]=n[a+h];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ro=class extends rn{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sl,endingEnd:Sl}}intervalChanged_(t,e,n){let r=this.parameterPositions,a=t-2,h=t+1,c=r[a],u=r[h];if(c===void 0)switch(this.getSettings_().endingStart){case Ml:a=t,c=2*e-n;break;case bl:a=r.length-2,c=e+r[a]-r[a+1];break;default:a=t,c=n}if(u===void 0)switch(this.getSettings_().endingEnd){case Ml:h=t,u=2*n-e;break;case bl:h=1,u=n+r[1]-r[0];break;default:h=t-1,u=e}let d=(n-e)*.5,m=this.valueSize;this._weightPrev=d/(e-c),this._weightNext=d/(u-n),this._offsetPrev=a*m,this._offsetNext=h*m}interpolate_(t,e,n,r){let a=this.resultBuffer,h=this.sampleValues,c=this.valueSize,u=t*c,d=u-c,m=this._offsetPrev,x=this._offsetNext,g=this._weightPrev,_=this._weightNext,S=(n-e)/(r-e),E=S*S,v=E*S,y=-g*v+2*g*E-g*S,C=(1+g)*v+(-1.5-2*g)*E+(-.5+g)*S+1,L=(-1-_)*v+(1.5+_)*E+.5*S,P=_*v-_*E;for(let O=0;O!==c;++O)a[O]=y*h[m+O]+C*h[d+O]+L*h[u+O]+P*h[x+O];return a}},Lo=class extends rn{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let a=this.resultBuffer,h=this.sampleValues,c=this.valueSize,u=t*c,d=u-c,m=(n-e)/(r-e),x=1-m;for(let g=0;g!==c;++g)a[g]=h[d+g]*x+h[u+g]*m;return a}},No=class extends rn{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Do=class extends rn{interpolate_(t,e,n,r){let a=this.resultBuffer,h=this.sampleValues,c=this.valueSize,u=t*c,d=u-c,m=this.inTangents,x=this.outTangents;if(!m||!x){let S=(n-e)/(r-e),E=1-S;for(let v=0;v!==c;++v)a[v]=h[d+v]*E+h[u+v]*S;return a}let g=c*2,_=t-1;for(let S=0;S!==c;++S){let E=h[d+S],v=h[u+S],y=_*g+S*2,C=x[y],L=x[y+1],P=t*g+S*2,O=m[P],N=m[P+1],b=qd(n,e,C,O,r);a[S]=mu(b,E,L,N,v)}return a}};function mu(i,t,e,n,r){let a=1-i;return a*a*a*t+3*a*a*i*e+3*a*i*i*n+i*i*i*r}function Bd(i,t,e,n,r){let a=1-i;return 3*a*a*(e-t)+6*a*i*(n-e)+3*i*i*(r-n)}function qd(i,t,e,n,r){let a=(i-t)/(r-t);for(let h=0;h<8;h++){let c=mu(a,t,e,n,r)-i;if(Math.abs(c)<1e-10)break;let u=Bd(a,t,e,n,r);if(Math.abs(u)<1e-10)break;a=Math.max(0,Math.min(1,a-c/u))}return a}var ai=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hn(e,this.TimeBufferType),this.values=Hn(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Hn(t.times,Array),values:Hn(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),Kr(t.settings)&&(n.settings={inTangents:Hn(t.settings.inTangents,Array),outTangents:Hn(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Do(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Rs:e=this.InterpolantFactoryMethodDiscrete;break;case co:e=this.InterpolantFactoryMethodLinear;break;case Qr:e=this.InterpolantFactoryMethodSmooth;break;case vl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rs;case this.InterpolantFactoryMethodLinear:return co;case this.InterpolantFactoryMethodSmooth:return Qr;case this.InterpolantFactoryMethodBezier:return vl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;Kr(this.settings)&&(gc(this.settings.inTangents,t),gc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;Kr(this.settings)&&(_c(this.settings.inTangents,t),_c(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,a=0,h=r-1;for(;a!==r&&n[a]<t;)++a;for(;h!==-1&&n[h]>e;)--h;if(++h,a!==0||h!==r){a>=h&&(h=Math.max(h,1),a=h-1);let c=this.getValueSize();this.times=n.slice(a,h),this.values=this.values.slice(a*c,h*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,a=n.length;a===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let h=null;for(let c=0;c!==a;c++){let u=n[c];if(typeof u=="number"&&isNaN(u)){te("KeyframeTrack: Time is not a valid number.",this,c,u),t=!1;break}if(h!==null&&h>u){te("KeyframeTrack: Out of order keys.",this,c,u,h),t=!1;break}h=u}if(r!==void 0&&Cf(r))for(let c=0,u=r.length;c!==u;++c){let d=r[c];if(isNaN(d)){te("KeyframeTrack: Value is not a valid number.",this,c,d),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Qr,a=t.length-1,h=1;for(let c=1;c<a;++c){let u=!1,d=t[c],m=t[c+1];if(d!==m&&(c!==1||d!==t[0]))if(r)u=!0;else{let x=c*n,g=x-n,_=x+n;for(let S=0;S!==n;++S){let E=e[x+S];if(E!==e[g+S]||E!==e[_+S]){u=!0;break}}}if(u){if(c!==h){t[h]=t[c];let x=c*n,g=h*n;for(let _=0;_!==n;++_)e[g+_]=e[x+_]}++h}}if(a>0){t[h]=t[a];for(let c=a*n,u=h*n,d=0;d!==n;++d)e[u+d]=e[c+d];++h}return h!==t.length?(this.times=t.slice(0,h),this.values=e.slice(0,h*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,Kr(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function gc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function _c(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=co;var on=class extends ai{constructor(t,e,n){super(t,e,n)}};on.prototype.ValueTypeName="bool";on.prototype.ValueBufferType=Array;on.prototype.DefaultInterpolation=Rs;on.prototype.InterpolantFactoryMethodLinear=void 0;on.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends ai{constructor(t,e,n,r){super(t,e,n,r)}};Oo.prototype.ValueTypeName="color";var Fo=class extends ai{constructor(t,e,n,r){super(t,e,n,r)}};Fo.prototype.ValueTypeName="number";var Uo=class extends rn{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let a=this.resultBuffer,h=this.sampleValues,c=this.valueSize,u=(n-e)/(r-e),d=t*c;for(let m=d+c;d!==m;d+=4)ni.slerpFlat(a,0,h,d-c,h,d,u);return a}},Qs=class extends ai{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Uo(this.times,this.values,this.getValueSize(),t)}};Qs.prototype.ValueTypeName="quaternion";Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var an=class extends ai{constructor(t,e,n){super(t,e,n)}};an.prototype.ValueTypeName="string";an.prototype.ValueBufferType=Array;an.prototype.DefaultInterpolation=Rs;an.prototype.InterpolantFactoryMethodLinear=void 0;an.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends ai{constructor(t,e,n,r){super(t,e,n,r)}};Bo.prototype.ValueTypeName="vector";var Pl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(xc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!xc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function xc(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var qo=class{constructor(t,e,n){let r=this,a=!1,h=0,c=0,u,d=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(m){c++,a===!1&&r.onStart!==void 0&&r.onStart(m,h,c),a=!0},this.itemEnd=function(m){h++,r.onProgress!==void 0&&r.onProgress(m,h,c),h===c&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(m){r.onError!==void 0&&r.onError(m)},this.resolveURL=function(m){return m=m.normalize("NFC"),u?u(m):m},this.setURLModifier=function(m){return u=m,this},this.addHandler=function(m,x){return d.push(m,x),this},this.removeHandler=function(m){let x=d.indexOf(m);return x!==-1&&d.splice(x,2),this},this.getHandler=function(m){for(let x=0,g=d.length;x<g;x+=2){let _=d[x],S=d[x+1];if(_.global&&(_.lastIndex=0),_.test(m))return S}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gu=new qo,Mn=class{constructor(t){this.manager=t!==void 0?t:gu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,a){n.load(t,r,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Mn.DEFAULT_MATERIAL_NAME="__DEFAULT";var qi={},Cl=class extends Error{constructor(t,e){super(t),this.response=e}},tr=class extends Mn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,r){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let a=Pl.get(`file:${t}`);if(a!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(a),this.manager.itemEnd(t)},0);return}if(qi[t]!==void 0){qi[t].push({onLoad:e,onProgress:n,onError:r});return}qi[t]=[],qi[t].push({onLoad:e,onProgress:n,onError:r});let h=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),c=this.mimeType,u=this.responseType;fetch(h).then(d=>{if(d.status===200||d.status===0){if(d.status===0&&Kt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||d.body===void 0||d.body.getReader===void 0)return d;let m=qi[t],x=d.body.getReader(),g=d.headers.get("X-File-Size")||d.headers.get("Content-Length"),_=g?parseInt(g):0,S=_!==0,E=0,v=new ReadableStream({start(y){C();function C(){x.read().then(({done:L,value:P})=>{if(L)y.close();else{E+=P.byteLength;let O=new ProgressEvent("progress",{lengthComputable:S,loaded:E,total:_});for(let N=0,b=m.length;N<b;N++){let I=m[N];I.onProgress&&I.onProgress(O)}y.enqueue(P),C()}},L=>{y.error(L)})}}});return new Response(v)}else throw new Cl(`fetch for "${d.url}" responded with ${d.status}: ${d.statusText}`,d)}).then(d=>{switch(u){case"arraybuffer":return d.arrayBuffer();case"blob":return d.blob();case"document":return d.text().then(m=>new DOMParser().parseFromString(m,c));case"json":return d.json();default:if(c==="")return d.text();{let x=/charset="?([^;"\s]*)"?/i.exec(c),g=x&&x[1]?x[1].toLowerCase():void 0,_=new TextDecoder(g);return d.arrayBuffer().then(S=>_.decode(S))}}}).then(d=>{Pl.add(`file:${t}`,d);let m=qi[t];delete qi[t];for(let x=0,g=m.length;x<g;x++){let _=m[x];_.onLoad&&_.onLoad(d)}}).catch(d=>{let m=qi[t];if(m===void 0)throw this.manager.itemError(t),d;delete qi[t];for(let x=0,g=m.length;x<g;x++){let _=m[x];_.onError&&_.onError(d)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var er=class extends He{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var yl=new Te,yc=new G,vc=new G,zo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=Ke,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sn,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;yc.setFromMatrixPosition(t.matrixWorld),e.position.copy(yc),vc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){yl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(yl,t.coordinateSystem,t.reversedDepth);let a=this._frameExtents,h=r?r.z/a.x:1,c=r?r.w/a.y:1,u=r?r.x/a.x:0,d=r?r.y/a.y:0;t.coordinateSystem===Jn||t.reversedDepth?e.set(.5*h,0,0,.5*h+u,0,.5*c,0,.5*c+d,0,0,1,0,0,0,0,1):e.set(.5*h,0,0,.5*h+u,0,.5*c,0,.5*c+d,0,0,.5,.5,0,0,0,1),e.multiply(yl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},$r=new G,jr=new ni,vi=new G,ir=class extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose($r,jr,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($r,jr,vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose($r,jr,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($r,jr,vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},tn=new G,Sc=new xt,Mc=new xt,We=class extends ir{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$n*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ws*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $n*2*Math.atan(Math.tan(ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){tn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(tn.x,tn.y).multiplyScalar(-t/tn.z),tn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(tn.x,tn.y).multiplyScalar(-t/tn.z)}getViewSize(t,e){return this.getViewBounds(t,Sc,Mc),e.subVectors(Mc,Sc)}setViewOffset(t,e,n,r,a,h){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ws*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,a=-.5*r,h=this.view;if(this.view!==null&&this.view.enabled){let u=h.fullWidth,d=h.fullHeight;a+=h.offsetX*r/u,e-=h.offsetY*n/d,r*=h.width/u,n*=h.height/d}let c=this.filmOffset;c!==0&&(a+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var nr=class extends ir{constructor(t=-1,e=1,n=1,r=-1,a=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=a,this.far=h,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,a,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-t,h=n+t,c=r+e,u=r-e;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=d*this.view.offsetX,h=a+d*this.view.width,c-=m*this.view.offsetY,u=c-m*this.view.height}this.projectionMatrix.makeOrthographic(a,h,c,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Il=class extends zo{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ss=class extends er{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new Il}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},sr=class extends er{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Xn=-90,Wn=1,rs=class extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new We(Xn,Wn,t,e);r.layers=this.layers,this.add(r);let a=new We(Xn,Wn,t,e);a.layers=this.layers,this.add(a);let h=new We(Xn,Wn,t,e);h.layers=this.layers,this.add(h);let c=new We(Xn,Wn,t,e);c.layers=this.layers,this.add(c);let u=new We(Xn,Wn,t,e);u.layers=this.layers,this.add(u);let d=new We(Xn,Wn,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,a,h,c,u]=e;for(let d of e)this.remove(d);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===Jn)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,h,c,u,d,m]=this.children,x=t.getRenderTarget(),g=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),S=t.xr.enabled;t.xr.enabled=!1;let E=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(n,2,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,3,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(n,4,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),n.texture.mipmapsAutoUpdate=E,t.setRenderTarget(n,5,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,m),t.setRenderTarget(x,g,_),t.xr.enabled=S,n.texture.needsPMREMUpdate=!0}},ko=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fh="\\[\\]\\.:\\/",zd=new RegExp("["+fh+"]","g"),dh="[^"+fh+"]",kd="[^"+fh.replace("\\.","")+"]",Gd=/((?:WC+[\/:])*)/.source.replace("WC",dh),Vd=/(WCOD+)?/.source.replace("WCOD",kd),Hd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dh),Xd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dh),Wd=new RegExp("^"+Gd+Vd+Hd+Xd+"$"),Yd=["material","materials","bones","map"],Rl=class{constructor(t,e,n){let r=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zd,"")}static parseTrackName(t){let e=Wd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);Yd.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(a){for(let h=0;h<a.length;h++){let c=a[h];if(c.name===e||c.uuid===e)return c;let u=n(c.children);if(u)return u}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,a=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let d=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let m=0;m<t.length;m++)if(t[m].name===d){d=m;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(d!==void 0){if(t[d]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[d]}}let h=t[r];if(h===void 0){let d=e.nodeName;te("PropertyBinding: Trying to update property for track: "+d+"."+r+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}u=this.BindingType.ArrayElement,this.resolvedProperty=h,this.propertyIndex=a}else h.fromArray!==void 0&&h.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=h):Array.isArray(h)?(u=this.BindingType.EntireArray,this.resolvedProperty=h):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=Rl;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h1=new Float32Array(1);var os=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ce(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ce(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ll=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let a=this.elements;return a[0]=t,a[2]=e,a[1]=n,a[3]=r,this}},bc=new xt,Go=class{constructor(t=new xt(1/0,1/0),e=new xt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bc.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bc).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var rr=class extends So{constructor(t=10,e=10,n=4473924,r=8947848){n=new ae(n),r=new ae(r);let a=e/2,h=t/e,c=t/2,u=[],d=[];for(let g=0,_=0,S=-c;g<=e;g++,S+=h){u.push(-c,0,S,c,0,S),u.push(S,0,-c,S,0,c);let E=g===a?n:r;E.toArray(d,_),_+=3,E.toArray(d,_),_+=3,E.toArray(d,_),_+=3,E.toArray(d,_),_+=3}let m=new pi;m.setAttribute("position",new qe(u,3)),m.setAttribute("color",new qe(d,3));let x=new zs({vertexColors:!0,toneMapped:!1});super(m,x),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var or=class{constructor(){this.type="ShapePath",this.color=new ae,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new Xi,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,r){return this.currentPath.quadraticCurveTo(t,e,n,r),this}bezierCurveTo(t,e,n,r,a,h){return this.currentPath.bezierCurveTo(t,e,n,r,a,h),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(u,d){let m=!1,x=d.length;for(let g=0,_=x-1;g<x;_=g++){let S=d[g],E=d[_];S.y>u.y!=E.y>u.y&&u.x<(E.x-S.x)*(u.y-S.y)/(E.y-S.y)+S.x&&(m=!m)}return m}function e(u,d){let m=d.getCenter(new xt);if(t(m,u))return m;let x=m.y,g=[],_=u.length;for(let S=0;S<_;S++){let E=u[S],v=u[(S+1)%_];if(E.y>x!=v.y>x){let y=E.x+(x-E.y)*(v.x-E.x)/(v.y-E.y);g.push(y)}}return g.length>1&&(g.sort((S,E)=>S-E),m.x=(g[0]+g[1])/2),m}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Kt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let r=n==="nonzero"?(u=>u!==0):(u=>(u&1)!==0),a=[];for(let u of this.subPaths){let d=u.getPoints();if(d.length<3)continue;let m=nn.area(d);if(m===0)continue;let x=new Go;for(let g=0;g<d.length;g++)x.expandByPoint(d[g]);a.push({subPath:u,points:d,boundingBox:x,interiorPoint:e(d,x),absArea:Math.abs(m),winding:m<0?-1:1,container:null,exclude:!1,role:null})}a.sort((u,d)=>d.absArea-u.absArea);for(let u=0;u<a.length;u++){let d=a[u],m=0;for(let x=u-1;x>=0;x--){let g=a[x];if(g.boundingBox.containsBox(d.boundingBox)&&t(d.interiorPoint,g.points)){d.container=g.exclude?g.container:g,m=g.winding,d.winding+=m;break}}r(d.winding)===r(m)&&(d.exclude=!0)}for(let u of a)u.exclude||(u.role=u.container===null||u.container.role==="hole"?"outer":"hole");let h=[],c=new Map;for(let u of a){if(u.exclude||u.role!=="outer")continue;let d=new vn;d.curves=u.subPath.curves,h.push(d),c.set(u,d)}for(let u of a){if(u.exclude||u.role!=="hole")continue;let d=c.get(u.container);if(!d)continue;let m=new Xi;m.curves=u.subPath.curves,d.holes.push(m)}return h}},ar=class extends di{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function ph(i,t,e,n){let r=Zd(n);switch(e){case jl:return i*t;case th:return i*t/r.components*r.byteLength;case Jo:return i*t/r.components*r.byteLength;case un:return i*t*2/r.components*r.byteLength;case Ko:return i*t*2/r.components*r.byteLength;case Ql:return i*t*3/r.components*r.byteLength;case xi:return i*t*4/r.components*r.byteLength;case $o:return i*t*4/r.components*r.byteLength;case cr:case ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fr:case dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:case ea:return Math.max(i,16)*Math.max(t,8)/4;case jo:case ta:return Math.max(i,8)*Math.max(t,8)/2;case ia:case na:case ra:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sa:case pr:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ha:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ca:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ua:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case da:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ma:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ga:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _a:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ya:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case va:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ma:case ba:case Ta:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ea:case Aa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mr:case wa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zd(i){switch(i){case Ke:case Zl:return{byteLength:1,components:1};case cs:case Jl:case _i:return{byteLength:2,components:1};case Yo:case Zo:return{byteLength:2,components:4};case mi:case Wo:case gi:return{byteLength:4,components:1};case Kl:case $l:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Bu(){let i=null,t=!1,e=null,n=null;function r(a,h){n=i.requestAnimationFrame(r),e(a,h)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function Kd(i){let t=new WeakMap;function e(c,u){let d=c.array,m=c.usage,x=d.byteLength,g=i.createBuffer();i.bindBuffer(u,g),i.bufferData(u,d,m),c.onUploadCallback();let _;if(d instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)_=i.HALF_FLOAT;else if(d instanceof Uint16Array)c.isFloat16BufferAttribute?_=i.HALF_FLOAT:_=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=i.SHORT;else if(d instanceof Uint32Array)_=i.UNSIGNED_INT;else if(d instanceof Int32Array)_=i.INT;else if(d instanceof Int8Array)_=i.BYTE;else if(d instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:x}}function n(c,u,d){let m=u.array,x=u.updateRanges;if(i.bindBuffer(d,c),x.length===0)i.bufferSubData(d,0,m);else{x.sort((_,S)=>_.start-S.start);let g=0;for(let _=1;_<x.length;_++){let S=x[g],E=x[_];E.start<=S.start+S.count+1?S.count=Math.max(S.count,E.start+E.count-S.start):(++g,x[g]=E)}x.length=g+1;for(let _=0,S=x.length;_<S;_++){let E=x[_];i.bufferSubData(d,E.start*m.BYTES_PER_ELEMENT,m,E.start,E.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=t.get(c);u&&(i.deleteBuffer(u.buffer),t.delete(c))}function h(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let m=t.get(c);(!m||m.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let d=t.get(c);if(d===void 0)t.set(c,e(c,u));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,c,u),d.version=c.version}}return{get:r,remove:a,update:h}}var $d=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jd=`#ifdef USE_ALPHAHASH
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
#endif`,Qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ep=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,np=`#ifdef USE_AOMAP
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
#endif`,sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rp=`#ifdef USE_BATCHING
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
#endif`,op=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cp=`#ifdef USE_IRIDESCENCE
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
#endif`,up=`#ifdef USE_BUMPMAP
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
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vp=`#define PI 3.141592653589793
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
} // validated`,Sp=`vec3 transformedNormal = objectNormal;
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
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",wp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Up=`#ifdef USE_GRADIENTMAP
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
}`,Bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kp=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Gp=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yp=`PhysicalMaterial material;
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
#endif`,Zp=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Jp=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,$p=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,om=`#if defined( USE_POINTS_UV )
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
#endif`,am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cm=`#if defined( USE_MORPHCOLORS )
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
#endif`,um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`#ifdef USE_MORPHTARGETS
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
#endif`,dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ym=`#ifdef USE_NORMALMAP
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
#endif`,vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Em=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Om=`float getShadowMask() {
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
}`,Fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Um=`#ifdef USE_SKINNING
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
#endif`,Bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$m=`uniform sampler2D t2D;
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`#include <common>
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
}`,n0=`#if DEPTH_PACKING == 3200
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
}`,s0=`#define DISTANCE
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
}`,r0=`#define DISTANCE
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l0=`uniform float scale;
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
}`,h0=`uniform vec3 diffuse;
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
}`,c0=`#include <common>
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
}`,u0=`uniform vec3 diffuse;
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
}`,f0=`#define LAMBERT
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
}`,d0=`#define LAMBERT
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
}`,p0=`#define MATCAP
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
}`,m0=`#define MATCAP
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
}`,g0=`#define NORMAL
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
}`,_0=`#define NORMAL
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
}`,x0=`#define PHONG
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
}`,y0=`#define PHONG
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
}`,v0=`#define STANDARD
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
}`,S0=`#define STANDARD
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
}`,M0=`#define TOON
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
}`,b0=`#define TOON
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
}`,T0=`uniform float size;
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
}`,E0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,w0=`uniform vec3 color;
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
}`,P0=`uniform float rotation;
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
}`,C0=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:$d,alphahash_pars_fragment:jd,alphamap_fragment:Qd,alphamap_pars_fragment:tp,alphatest_fragment:ep,alphatest_pars_fragment:ip,aomap_fragment:np,aomap_pars_fragment:sp,batching_pars_vertex:rp,batching_vertex:op,begin_vertex:ap,beginnormal_vertex:lp,bsdfs:hp,iridescence_fragment:cp,bumpmap_pars_fragment:up,clipping_planes_fragment:fp,clipping_planes_pars_fragment:dp,clipping_planes_pars_vertex:pp,clipping_planes_vertex:mp,color_fragment:gp,color_pars_fragment:_p,color_pars_vertex:xp,color_vertex:yp,common:vp,defaultnormal_vertex:Sp,displacementmap_pars_vertex:Mp,displacementmap_vertex:bp,emissivemap_fragment:Tp,emissivemap_pars_fragment:Ep,colorspace_fragment:Ap,colorspace_pars_fragment:wp,envmap_fragment:Pp,envmap_common_pars_fragment:Cp,envmap_pars_fragment:Ip,envmap_pars_vertex:Rp,envmap_physical_pars_fragment:Gp,envmap_vertex:Lp,fog_vertex:Np,fog_pars_vertex:Dp,fog_fragment:Op,fog_pars_fragment:Fp,gradientmap_pars_fragment:Up,lightmap_pars_fragment:Bp,lights_lambert_fragment:qp,lights_lambert_pars_fragment:zp,lights_pars_begin:kp,lights_toon_fragment:Vp,lights_toon_pars_fragment:Hp,lights_phong_fragment:Xp,lights_phong_pars_fragment:Wp,lights_physical_fragment:Yp,lights_physical_pars_fragment:Zp,lights_fragment_begin:Jp,lights_fragment_maps:Kp,lights_fragment_end:$p,lightprobes_pars_fragment:jp,logdepthbuf_fragment:Qp,logdepthbuf_pars_fragment:tm,logdepthbuf_pars_vertex:em,logdepthbuf_vertex:im,map_fragment:nm,map_pars_fragment:sm,map_particle_fragment:rm,map_particle_pars_fragment:om,metalnessmap_fragment:am,metalnessmap_pars_fragment:lm,morphinstance_vertex:hm,morphcolor_vertex:cm,morphnormal_vertex:um,morphtarget_pars_vertex:fm,morphtarget_vertex:dm,normal_fragment_begin:pm,normal_fragment_maps:mm,normal_pars_fragment:gm,normal_pars_vertex:_m,normal_vertex:xm,normalmap_pars_fragment:ym,clearcoat_normal_fragment_begin:vm,clearcoat_normal_fragment_maps:Sm,clearcoat_pars_fragment:Mm,iridescence_pars_fragment:bm,opaque_fragment:Tm,packing:Em,premultiplied_alpha_fragment:Am,project_vertex:wm,dithering_fragment:Pm,dithering_pars_fragment:Cm,roughnessmap_fragment:Im,roughnessmap_pars_fragment:Rm,shadowmap_pars_fragment:Lm,shadowmap_pars_vertex:Nm,shadowmap_vertex:Dm,shadowmask_pars_fragment:Om,skinbase_vertex:Fm,skinning_pars_vertex:Um,skinning_vertex:Bm,skinnormal_vertex:qm,specularmap_fragment:zm,specularmap_pars_fragment:km,tonemapping_fragment:Gm,tonemapping_pars_fragment:Vm,transmission_fragment:Hm,transmission_pars_fragment:Xm,uv_pars_fragment:Wm,uv_pars_vertex:Ym,uv_vertex:Zm,worldpos_vertex:Jm,background_vert:Km,background_frag:$m,backgroundCube_vert:jm,backgroundCube_frag:Qm,cube_vert:t0,cube_frag:e0,depth_vert:i0,depth_frag:n0,distance_vert:s0,distance_frag:r0,equirect_vert:o0,equirect_frag:a0,linedashed_vert:l0,linedashed_frag:h0,meshbasic_vert:c0,meshbasic_frag:u0,meshlambert_vert:f0,meshlambert_frag:d0,meshmatcap_vert:p0,meshmatcap_frag:m0,meshnormal_vert:g0,meshnormal_frag:_0,meshphong_vert:x0,meshphong_frag:y0,meshphysical_vert:v0,meshphysical_frag:S0,meshtoon_vert:M0,meshtoon_frag:b0,points_vert:T0,points_frag:E0,shadow_vert:A0,shadow_frag:w0,sprite_vert:P0,sprite_frag:C0},Dt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Ci={basic:{uniforms:Xe([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Xe([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Xe([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Xe([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Xe([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new ae(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Xe([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Xe([Dt.points,Dt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Xe([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Xe([Dt.common,Dt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Xe([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Xe([Dt.sprite,Dt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:Xe([Dt.common,Dt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:Xe([Dt.lights,Dt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Ci.physical={uniforms:Xe([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Ca={r:0,b:0,g:0},I0=new Te,qu=new ne;qu.set(-1,0,0,0,1,0,0,0,1);function R0(i,t,e,n,r,a){let h=new ae(0),c=r===!0?0:1,u,d,m=null,x=0,g=null;function _(C){let L=C.isScene===!0?C.background:null;if(L&&L.isTexture){let P=C.backgroundBlurriness>0;L=t.get(L,P)}return L}function S(C){let L=!1,P=_(C);P===null?v(h,c):P&&P.isColor&&(v(P,1),L=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?e.buffers.color.setClear(0,0,0,1,a):O==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||L)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(C,L){let P=_(L);P&&P.isCubeTexture?(d===void 0&&(d=new ri(new ts(1,1,1),new Ei({name:"BackgroundCubeMaterial",uniforms:Pn(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(O,N,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),d.material.uniforms.envMap.value=P,d.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(I0.makeRotationFromEuler(L.backgroundRotation)).transpose(),P.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(qu),d.material.toneMapped=_e.getTransfer(P.colorSpace)!==Se,(m!==P||x!==P.version||g!==i.toneMapping)&&(d.material.needsUpdate=!0,m=P,x=P.version,g=i.toneMapping),d.layers.enableAll(),C.unshift(d,d.geometry,d.material,0,0,null)):P&&P.isTexture&&(u===void 0&&(u=new ri(new $s(2,2),new Ei({name:"BackgroundMaterial",uniforms:Pn(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=P,u.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,u.material.toneMapped=_e.getTransfer(P.colorSpace)!==Se,P.matrixAutoUpdate===!0&&P.updateMatrix(),u.material.uniforms.uvTransform.value.copy(P.matrix),(m!==P||x!==P.version||g!==i.toneMapping)&&(u.material.needsUpdate=!0,m=P,x=P.version,g=i.toneMapping),u.layers.enableAll(),C.unshift(u,u.geometry,u.material,0,0,null))}function v(C,L){C.getRGB(Ca,uh(i)),e.buffers.color.setClear(Ca.r,Ca.g,Ca.b,L,a)}function y(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return h},setClearColor:function(C,L=1){h.set(C),c=L,v(h,c)},getClearAlpha:function(){return c},setClearAlpha:function(C){c=C,v(h,c)},render:S,addToRenderList:E,dispose:y}}function L0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=g(null),a=r,h=!1;function c(V,K,tt,z,$){let nt=!1,J=x(V,z,tt,K);a!==J&&(a=J,d(a.object)),nt=_(V,z,tt,$),nt&&S(V,z,tt,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(nt||h)&&(h=!1,P(V,K,tt,z),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function u(){return i.createVertexArray()}function d(V){return i.bindVertexArray(V)}function m(V){return i.deleteVertexArray(V)}function x(V,K,tt,z){let $=z.wireframe===!0,nt=n[K.id];nt===void 0&&(nt={},n[K.id]=nt);let J=V.isInstancedMesh===!0?V.id:0,mt=nt[J];mt===void 0&&(mt={},nt[J]=mt);let Q=mt[tt.id];Q===void 0&&(Q={},mt[tt.id]=Q);let ht=Q[$];return ht===void 0&&(ht=g(u()),Q[$]=ht),ht}function g(V){let K=[],tt=[],z=[];for(let $=0;$<e;$++)K[$]=0,tt[$]=0,z[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:tt,attributeDivisors:z,object:V,attributes:{},index:null}}function _(V,K,tt,z){let $=a.attributes,nt=K.attributes,J=0,mt=tt.getAttributes();for(let Q in mt)if(mt[Q].location>=0){let pt=$[Q],Ut=nt[Q];if(Ut===void 0&&(Q==="instanceMatrix"&&V.instanceMatrix&&(Ut=V.instanceMatrix),Q==="instanceColor"&&V.instanceColor&&(Ut=V.instanceColor)),pt===void 0||pt.attribute!==Ut||Ut&&pt.data!==Ut.data)return!0;J++}return a.attributesNum!==J||a.index!==z}function S(V,K,tt,z){let $={},nt=K.attributes,J=0,mt=tt.getAttributes();for(let Q in mt)if(mt[Q].location>=0){let pt=nt[Q];pt===void 0&&(Q==="instanceMatrix"&&V.instanceMatrix&&(pt=V.instanceMatrix),Q==="instanceColor"&&V.instanceColor&&(pt=V.instanceColor));let Ut={};Ut.attribute=pt,pt&&pt.data&&(Ut.data=pt.data),$[Q]=Ut,J++}a.attributes=$,a.attributesNum=J,a.index=z}function E(){let V=a.newAttributes;for(let K=0,tt=V.length;K<tt;K++)V[K]=0}function v(V){y(V,0)}function y(V,K){let tt=a.newAttributes,z=a.enabledAttributes,$=a.attributeDivisors;tt[V]=1,z[V]===0&&(i.enableVertexAttribArray(V),z[V]=1),$[V]!==K&&(i.vertexAttribDivisor(V,K),$[V]=K)}function C(){let V=a.newAttributes,K=a.enabledAttributes;for(let tt=0,z=K.length;tt<z;tt++)K[tt]!==V[tt]&&(i.disableVertexAttribArray(tt),K[tt]=0)}function L(V,K,tt,z,$,nt,J){J===!0?i.vertexAttribIPointer(V,K,tt,$,nt):i.vertexAttribPointer(V,K,tt,z,$,nt)}function P(V,K,tt,z){E();let $=z.attributes,nt=tt.getAttributes(),J=K.defaultAttributeValues;for(let mt in nt){let Q=nt[mt];if(Q.location>=0){let ht=$[mt];if(ht===void 0&&(mt==="instanceMatrix"&&V.instanceMatrix&&(ht=V.instanceMatrix),mt==="instanceColor"&&V.instanceColor&&(ht=V.instanceColor)),ht!==void 0){let pt=ht.normalized,Ut=ht.itemSize,$t=t.get(ht);if($t===void 0)continue;let et=$t.buffer,Rt=$t.type,Bt=$t.bytesPerElement,Yt=Rt===i.INT||Rt===i.UNSIGNED_INT||ht.gpuType===Wo;if(ht.isInterleavedBufferAttribute){let Lt=ht.data,Zt=Lt.isInterleavedBuffer===!0?Lt.stride:Lt.itemSize,be=ht.offset;if(Lt.isInstancedInterleavedBuffer||Lt.isInstancedBufferAttribute){for(let Ht=0;Ht<Q.locationSize;Ht++)y(Q.location+Ht,Lt.meshPerAttribute);V.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Lt.meshPerAttribute*Lt.count)}else for(let Ht=0;Ht<Q.locationSize;Ht++)v(Q.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,et);for(let Ht=0;Ht<Q.locationSize;Ht++)L(Q.location+Ht,Ut/Q.locationSize,Rt,pt,Zt*Bt,(be+Ut/Q.locationSize*Ht)*Bt,Yt)}else{if(ht.isInstancedBufferAttribute){for(let Lt=0;Lt<Q.locationSize;Lt++)y(Q.location+Lt,ht.meshPerAttribute);V.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Lt=0;Lt<Q.locationSize;Lt++)v(Q.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let Lt=0;Lt<Q.locationSize;Lt++)L(Q.location+Lt,Ut/Q.locationSize,Rt,pt,Ut*Bt,Ut/Q.locationSize*Lt*Bt,Yt)}}else if(J!==void 0){let pt=J[mt];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(Q.location,pt);break;case 3:i.vertexAttrib3fv(Q.location,pt);break;case 4:i.vertexAttrib4fv(Q.location,pt);break;default:i.vertexAttrib1fv(Q.location,pt)}}}}C()}function O(){X();for(let V in n){let K=n[V];for(let tt in K){let z=K[tt];for(let $ in z){let nt=z[$];for(let J in nt)m(nt[J].object),delete nt[J];delete z[$]}}delete n[V]}}function N(V){if(n[V.id]===void 0)return;let K=n[V.id];for(let tt in K){let z=K[tt];for(let $ in z){let nt=z[$];for(let J in nt)m(nt[J].object),delete nt[J];delete z[$]}}delete n[V.id]}function b(V){for(let K in n){let tt=n[K];for(let z in tt){let $=tt[z];if($[V.id]===void 0)continue;let nt=$[V.id];for(let J in nt)m(nt[J].object),delete nt[J];delete $[V.id]}}}function I(V){for(let K in n){let tt=n[K],z=V.isInstancedMesh===!0?V.id:0,$=tt[z];if($!==void 0){for(let nt in $){let J=$[nt];for(let mt in J)m(J[mt].object),delete J[mt];delete $[nt]}delete tt[z],Object.keys(tt).length===0&&delete n[K]}}}function X(){B(),h=!0,a!==r&&(a=r,d(a.object))}function B(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:X,resetDefaultState:B,dispose:O,releaseStatesOfGeometry:N,releaseStatesOfObject:I,releaseStatesOfProgram:b,initAttributes:E,enableAttribute:v,disableUnusedAttributes:C}}function N0(i,t,e){let n;function r(u){n=u}function a(u,d){i.drawArrays(n,u,d),e.update(d,n,1)}function h(u,d,m){m!==0&&(i.drawArraysInstanced(n,u,d,m),e.update(d,n,m))}function c(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,d,0,m);let g=0;for(let _=0;_<m;_++)g+=d[_];e.update(g,n,1)}this.setMode=r,this.render=a,this.renderInstances=h,this.renderMultiDraw=c}function D0(i,t,e,n){let r;function a(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function h(b){return!(b!==xi&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(b){let I=b===_i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Ke&&b!==gi&&!I&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp",m=u(d);m!==d&&(Kt("WebGLRenderer:",d,"not supported, using",m,"instead."),d=m);let x=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=e.logarithmicDepthBuffer===!0&&x===!1;e.reversedDepthBuffer===!0&&x===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&x===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),P=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=i.getParameter(i.MAX_SAMPLES),N=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:u,textureFormatReadable:h,textureTypeReadable:c,precision:d,logarithmicDepthBuffer:g,reversedDepthBuffer:x,maxTextures:_,maxVertexTextures:S,maxTextureSize:E,maxCubemapSize:v,maxAttributes:y,maxVertexUniforms:C,maxVaryings:L,maxFragmentUniforms:P,maxSamples:O,samples:N}}function O0(i){let t=this,e=null,n=0,r=!1,a=!1,h=new ii,c=new ne,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(x,g){let _=x.length!==0||g||n!==0||r;return r=g,n=x.length,_},this.beginShadows=function(){a=!0,m(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(x,g){e=m(x,g,0)},this.setState=function(x,g,_){let S=x.clippingPlanes,E=x.clipIntersection,v=x.clipShadows,y=i.get(x);if(!r||S===null||S.length===0||a&&!v)a?m(null):d();else{let C=a?0:n,L=C*4,P=y.clippingState||null;u.value=P,P=m(S,g,L,_);for(let O=0;O!==L;++O)P[O]=e[O];y.clippingState=P,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=C}};function d(){u.value!==e&&(u.value=e,u.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function m(x,g,_,S){let E=x!==null?x.length:0,v=null;if(E!==0){if(v=u.value,S!==!0||v===null){let y=_+E*4,C=g.matrixWorldInverse;c.getNormalMatrix(C),(v===null||v.length<y)&&(v=new Float32Array(y));for(let L=0,P=_;L!==E;++L,P+=4)h.copy(x[L]).applyMatrix4(C,c),h.normal.toArray(v,P),v[P+3]=h.constant}u.value=v,u.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,v}}var xr=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new ks(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ts(5,5,5),a=new Ei({name:"CubemapFromEquirect",uniforms:Pn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:bn});a.uniforms.tEquirect.value=e;let h=new ri(r,a),c=e.minFilter;return e.minFilter===Wi&&(e.minFilter=Ye),new rs(1,10,this).update(t,h),e.minFilter=c,h.geometry.dispose(),h.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let a=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(e,n,r);t.setRenderTarget(a)}},_u=256,F0=3,U0=20,zu=256,ku=16,B0=3,q0=new G,z0=new ae,Ra=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rs(1,10,null),this._boxMesh=new ri(new ts(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,a={}){let{size:h=256,position:c=q0}=a,u=this._renderer;this._setSize(h);let d=this._allocateTarget(),m=this._getSourceTarget(!0);e>0&&(m.texture.mipmapsAutoUpdate=!1);let x=u.autoClear,g=u.autoClearColor,_=u.autoClearDepth,S=u.autoClearStencil,E=t.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,E===null&&(t.background=u.getClearColor(z0));let v=new rs(n,r,m);return v.position.copy(c),v.update(u,t),u.autoClear=x,u.autoClearColor=g,u.autoClearDepth=_,u.autoClearStencil=S,t.background=E,e>0&&(m.texture.mipmapsAutoUpdate=!0,this._blur(d,e)),this._applyPMREM(d),d}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_u,ah(t))}_fromTexture(t,e){t.mapping===En||t.mapping===hs?this._setSize(t.image.length===0?_u:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=xu(t,!1,!1),n=Math.log2(t)-F0;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=t,a.activeMipmapLevel=e;let h=t.width>>e;t.viewport.set(0,0,h,h),a.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===En||t.mapping===hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=vu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=k0(),this._integrationMaterial=G0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/ku);for(let h=0;h<=n;h++){let c=i.lodToRoughness(h,n);if(h>n-B0)a.roughness.value=c,this._renderCube(t,h,this._integrationMaterial);else{let u=c>0?Math.log2(e)+.5*Math.log2(6/(zu*Math.pow(c,4)))+.5:0;r.roughness.value=c,r.lodBias.value=u,this._renderCube(t,h,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=V0());let n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(t,0,n),r.envMap.value=t.texture,this._renderCube(a,0,n)}};function xu(i,t,e){return new xr(i,{minFilter:Wi,generateMipmaps:t,type:_i,colorSpace:Ls,depthBuffer:e})}function yr(i,t,e){return new Ei({name:i,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:Ze,blending:bn,depthTest:!1,depthWrite:!1})}function k0(){return yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zu}u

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
	`)}function G0(){return yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ku}},`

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
	`)}function V0(){return yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U0}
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
	`)}function yu(){return yr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vu(){return yr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function H0(i){let t=new WeakMap,e=new WeakMap,n=null;function r(g,_=!1){return g==null?null:_?h(g):a(g)}function a(g){if(g&&g.isTexture){let _=g.mapping;if(_===Vo||_===Ho)if(t.has(g)){let S=t.get(g).texture;return c(S,g.mapping)}else{let S=g.image;if(S&&S.height>0){let E=new xr(S.height);return E.fromEquirectangularTexture(i,g),t.set(g,E),g.addEventListener("dispose",d),c(E.texture,g.mapping)}else return null}}return g}function h(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let _=g.mapping,S=_===Vo||_===Ho,E=_===En||_===hs;if(S||E){let v=e.get(g),y=v!==void 0?v.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==y)return n===null&&(n=new Ra(i)),v=S?n.fromEquirectangular(g,v):n.fromCubemap(g,v),v.texture.pmremVersion=g.pmremVersion,e.set(g,v),v.texture;if(v!==void 0)return v.texture;{let C=g.image;return S&&C&&C.height>0||E&&C&&u(C)?(n===null&&(n=new Ra(i)),v=S?n.fromEquirectangular(g):n.fromCubemap(g),v.texture.pmremVersion=g.pmremVersion,e.set(g,v),g.addEventListener("dispose",m),v.texture):null}}}return g}function c(g,_){return _===Vo?g.mapping=En:_===Ho&&(g.mapping=hs),g}function u(g){let _=0,S=6;for(let E=0;E<S;E++)g[E]!==void 0&&_++;return _===S}function d(g){let _=g.target;_.removeEventListener("dispose",d);let S=t.get(_);S!==void 0&&(t.delete(_),S.dispose())}function m(g){let _=g.target;_.removeEventListener("dispose",m);let S=e.get(_);S!==void 0&&(e.delete(_),S.dispose())}function x(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:x}}function X0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&As("WebGLRenderer: "+n+" extension not supported."),r}}}function W0(i,t,e,n){let r={},a=new WeakMap,h=new FinalizationRegistry(S=>delete r[S]);function c(S){u(S.target)}function u(S){S.index!==null&&t.remove(S.index);for(let v in S.attributes)t.remove(S.attributes[v]);S.removeEventListener("dispose",c),delete r[S.id],h.unregister(S);let E=a.get(S);E&&(t.remove(E),a.delete(S)),n.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,e.memory.geometries--}function d(S,E){return r[E.id]!==void 0||(E.addEventListener("dispose",c),r[E.id]=new WeakRef(E),h.register(E,E.id,E),e.memory.geometries++),E}function m(S){let E=S.attributes;for(let v in E)t.update(E[v],i.ARRAY_BUFFER)}function x(S){let E=S.index,v=S.attributes.position,y=0;if(v===void 0)return;let C=E!==null?E.array.length:v.array.length/3-1,L=v.count>=65535?qs:Bs,P=new L(Math.ceil(C/3)*6,1),O=P.array;if(E!==null){let b=E.array;y=E.version;for(let I=0,X=0;I<C;I+=3){let B=b[I+0],V=b[I+1],K=b[I+2];O[X++]=B,O[X++]=V,O[X++]=V,O[X++]=K,O[X++]=K,O[X++]=B}}else{y=v.version;for(let b=0,I=0;b<C;b+=3){let X=b+0,B=b+1,V=b+2;O[I++]=X,O[I++]=B,O[I++]=B,O[I++]=V,O[I++]=V,O[I++]=X}}P.version=y;let N=a.get(S);N&&t.remove(N),a.set(S,P)}function g(S){let E=a.get(S);if(E){let v=S.index;v!==null&&E.version<v.version&&x(S)}else x(S);return a.get(S)}function _(){for(let S in r){let E=r[S].deref();E!==void 0&&u(E)}}return{get:d,update:m,getWireframeAttribute:g,dispose:_}}function Y0(i,t,e){let n;function r(x){n=x}let a,h;function c(x){a=x.type,h=x.bytesPerElement}function u(x,g){i.drawElements(n,g,a,x*h),e.update(g,n,1)}function d(x,g,_){_!==0&&(i.drawElementsInstanced(n,g,a,x*h,_),e.update(g,n,_))}function m(x,g,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,a,x,0,_);let E=0;for(let v=0;v<_;v++)E+=g[v];e.update(E,n,1)}this.setMode=r,this.setIndex=c,this.render=u,this.renderInstances=d,this.renderMultiDraw=m}function Z0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,h,c){switch(e.calls++,h){case i.TRIANGLES:e.triangles+=c*(a/3);break;case i.LINES:e.lines+=c*(a/2);break;case i.LINE_STRIP:e.lines+=c*(a-1);break;case i.LINE_LOOP:e.lines+=c*a;break;case i.POINTS:e.points+=c*a;break;default:te("WebGLInfo: Unknown draw mode:",h);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function J0(i,t,e){let n=new WeakMap,r=new Ce;function a(h,c,u){let d=h.morphTargetInfluences,m=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,x=m!==void 0?m.length:0,g=n.get(c);if(g===void 0||g.count!==x){let X=function(){b.dispose(),n.delete(c),c.removeEventListener("dispose",X)};g!==void 0&&g.texture.dispose();let _=c.morphAttributes.position!==void 0,S=c.morphAttributes.normal!==void 0,E=c.morphAttributes.color!==void 0,v=c.morphAttributes.position||[],y=c.morphAttributes.normal||[],C=c.morphAttributes.color||[],L=0;_===!0&&(L=1),S===!0&&(L=2),E===!0&&(L=3);let P=c.attributes.position.count*L,O=1;P>t.maxTextureSize&&(O=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);let N=new Float32Array(P*O*4*x),b=new Os(N,P,O,x);b.type=gi,b.needsUpdate=!0;let I=L*4;for(let B=0;B<x;B++){let V=v[B],K=y[B],tt=C[B],z=P*O*4*B;for(let $=0;$<V.count;$++){let nt=$*I;_===!0&&(r.fromBufferAttribute(V,$),N[z+nt+0]=r.x,N[z+nt+1]=r.y,N[z+nt+2]=r.z,N[z+nt+3]=0),S===!0&&(r.fromBufferAttribute(K,$),N[z+nt+4]=r.x,N[z+nt+5]=r.y,N[z+nt+6]=r.z,N[z+nt+7]=0),E===!0&&(r.fromBufferAttribute(tt,$),N[z+nt+8]=r.x,N[z+nt+9]=r.y,N[z+nt+10]=r.z,N[z+nt+11]=tt.itemSize===4?r.w:1)}}g={count:x,texture:b,size:new xt(P,O)},n.set(c,g),c.addEventListener("dispose",X)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",h.morphTexture,e);else{let _=0;for(let E=0;E<d.length;E++)_+=d[E];let S=c.morphTargetsRelative?1:1-_;u.getUniforms().setValue(i,"morphTargetBaseInfluence",S),u.getUniforms().setValue(i,"morphTargetInfluences",d)}u.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:a}}function K0(i,t,e,n,r){let a=new WeakMap;function h(d){let m=r.render.frame,x=d.geometry,g=t.get(d,x);if(a.get(g)!==m&&(t.update(g),a.set(g,m)),d.isInstancedMesh&&(d.hasEventListener("dispose",u)===!1&&d.addEventListener("dispose",u),a.get(d)!==m&&(e.update(d.instanceMatrix,i.ARRAY_BUFFER),d.instanceColor!==null&&e.update(d.instanceColor,i.ARRAY_BUFFER),a.set(d,m))),d.isSkinnedMesh){let _=d.skeleton;a.get(_)!==m&&(_.update(),a.set(_,m))}return g}function c(){a=new WeakMap}function u(d){let m=d.target;m.removeEventListener("dispose",u),n.releaseStatesOfObject(m),e.remove(m.instanceMatrix),m.instanceColor!==null&&e.remove(m.instanceColor)}return{update:h,dispose:c}}var $0={[zl]:"LINEAR_TONE_MAPPING",[kl]:"REINHARD_TONE_MAPPING",[Gl]:"CINEON_TONE_MAPPING",[Vl]:"ACES_FILMIC_TONE_MAPPING",[Xl]:"AGX_TONE_MAPPING",[Wl]:"NEUTRAL_TONE_MAPPING",[Hl]:"CUSTOM_TONE_MAPPING"};function j0(i,t,e,n,r,a){let h=new si(t,e,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,u=null,d=null,m=new pi;m.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new qe([0,2,0,0,2,0],2));let x=new Po({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new ri(m,x),_=new nr(-1,1,1,-1,0,1),S=null,E=null,v=!1,y,C=null,L=[],P=!1;this.setSize=function(O,N){h.setSize(O,N),c!==null&&c.setSize(O,N),u!==null&&u.setSize(O,N);for(let b=0;b<L.length;b++){let I=L[b];I.setSize&&I.setSize(O,N)}},this.setEffects=function(O){L=O,P=L.length>0&&L[0].isRenderPass===!0;let N=h.width,b=h.height;L.length>0&&c===null&&(c=new si(N,b,{type:_i,depthBuffer:!1,stencilBuffer:!1}),u=new si(N,b,{type:_i,depthBuffer:!1,stencilBuffer:!1}));let I=r===!0&&L.some(X=>X.needsDepthTexture===!0);I!==(h.depthTexture!==null)&&(I===!0&&d===null&&(d=new Hi(N,b),a===!0&&(d.format=Yi,d.type=An)),h.dispose(),h.depthTexture=I?d:null,h.resolveDepthBuffer=I,h.storeMultisampledDepthBuffer=I);for(let X=0;X<L.length;X++){let B=L[X];B.setSize&&B.setSize(N,b),I&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(d)}},this.begin=function(O,N){if(v||O.toneMapping===wi&&L.length===0)return!1;if(C=N,N!==null){let b=N.width,I=N.height;(h.width!==b||h.height!==I)&&this.setSize(b,I)}return P===!1&&O.setRenderTarget(h),y=O.toneMapping,O.toneMapping=wi,!0},this.hasRenderPass=function(){return P},this.end=function(O,N){O.toneMapping=y,v=!0;let b=h,I=c;for(let X=0;X<L.length;X++){let B=L[X];B.enabled!==!1&&(B.render(O,I,b,N),B.needsSwap!==!1&&(b=I,I=I===c?u:c))}if(S!==O.outputColorSpace||E!==O.toneMapping){S=O.outputColorSpace,E=O.toneMapping,x.defines={},_e.getTransfer(S)===Se&&(x.defines.SRGB_TRANSFER="");let X=$0[E];X&&(x.defines[X]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=b.texture,O.setRenderTarget(C),O.render(g,_),C=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){h.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),m.dispose(),x.dispose()}}var Gu=new Je,Vu=new Hi(1,1),Hu=new Gs(1),Xu=new Os,Wu=new po,Yu=new ks,Su=[],Mu=[],bu=new Float32Array(16),Tu=new Float32Array(9),Eu=new Float32Array(4);function fs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,a=Su[r];if(a===void 0&&(a=new Float32Array(r),Su[r]=a),t!==0){n.toArray(a,0);for(let h=1,c=0;h!==t;++h)c+=e,i[h].toArray(a,c)}return a}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Na(i,t){let e=Mu[t];e===void 0&&(e=new Int32Array(t),Mu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Q0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function ng(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;Eu.set(n),i.uniformMatrix2fv(this.addr,!1,Eu),Fe(e,n)}}function sg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;Tu.set(n),i.uniformMatrix3fv(this.addr,!1,Tu),Fe(e,n)}}function rg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;bu.set(n),i.uniformMatrix4fv(this.addr,!1,bu),Fe(e,n)}}function og(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function cg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function Da(i){return i.version===0&&(i.compareFunction=nh,i.needsUpdate=!0),i}function pg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_2D_SHADOW?a=Da(Vu):a=Gu,e.setTexture2D(t||a,r)}function mg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Wu,r)}function gg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Da(Hu):a=Yu,e.setTextureCube(t||a,r)}function _g(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Xu,r)}function xg(i){switch(i){case 5126:return Q0;case 35664:return tg;case 35665:return eg;case 35666:return ig;case 35674:return ng;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return og;case 35667:case 35671:return ag;case 35668:case 35672:return lg;case 35669:case 35673:return hg;case 5125:return cg;case 36294:return ug;case 36295:return fg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return _g}}function yg(i,t){i.uniform1fv(this.addr,t)}function vg(i,t){let e=fs(t,this.size,2);i.uniform2fv(this.addr,e)}function Sg(i,t){let e=fs(t,this.size,3);i.uniform3fv(this.addr,e)}function Mg(i,t){let e=fs(t,this.size,4);i.uniform4fv(this.addr,e)}function bg(i,t){let e=fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Tg(i,t){let e=fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Eg(i,t){let e=fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ag(i,t){i.uniform1iv(this.addr,t)}function wg(i,t){i.uniform2iv(this.addr,t)}function Pg(i,t){i.uniform3iv(this.addr,t)}function Cg(i,t){i.uniform4iv(this.addr,t)}function Ig(i,t){i.uniform1uiv(this.addr,t)}function Rg(i,t){i.uniform2uiv(this.addr,t)}function Lg(i,t){i.uniform3uiv(this.addr,t)}function Ng(i,t){i.uniform4uiv(this.addr,t)}function Dg(i,t,e){let n=this.cache,r=t.length,a=Na(e,r);Oe(n,a)||(i.uniform1iv(this.addr,a),Fe(n,a));let h;this.type===i.SAMPLER_2D_SHADOW?h=Da(Vu):h=Gu;for(let c=0;c!==r;++c)e.setTexture2D(t[c]||h,a[c])}function Og(i,t,e){let n=this.cache,r=t.length,a=Na(e,r);Oe(n,a)||(i.uniform1iv(this.addr,a),Fe(n,a));for(let h=0;h!==r;++h)e.setTexture3D(t[h]||Wu,a[h])}function Fg(i,t,e){let n=this.cache,r=t.length,a=Na(e,r);Oe(n,a)||(i.uniform1iv(this.addr,a),Fe(n,a));let h;this.type===i.SAMPLER_CUBE_SHADOW?h=Da(Hu):h=Yu;for(let c=0;c!==r;++c)e.setTextureCube(t[c]||h,a[c])}function Ug(i,t,e){let n=this.cache,r=t.length,a=Na(e,r);Oe(n,a)||(i.uniform1iv(this.addr,a),Fe(n,a));for(let h=0;h!==r;++h)e.setTexture2DArray(t[h]||Xu,a[h])}function Bg(i){switch(i){case 5126:return yg;case 35664:return vg;case 35665:return Sg;case 35666:return Mg;case 35674:return bg;case 35675:return Tg;case 35676:return Eg;case 5124:case 35670:return Ag;case 35667:case 35671:return wg;case 35668:case 35672:return Pg;case 35669:case 35673:return Cg;case 5125:return Ig;case 36294:return Rg;case 36295:return Lg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return Ug}}var _h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=xg(e.type)}},xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bg(e.type)}},yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let a=0,h=r.length;a!==h;++a){let c=r[a];c.setValue(t,e[c.id],n)}}},mh=/(\w+)(\])?(\[|\.)?/g;function Au(i,t){i.seq.push(t),i.map[t.id]=t}function qg(i,t,e){let n=i.name,r=n.length;for(mh.lastIndex=0;;){let a=mh.exec(n),h=mh.lastIndex,c=a[1],u=a[2]==="]",d=a[3];if(u&&(c=c|0),d===void 0||d==="["&&h+2===r){Au(e,d===void 0?new _h(c,i,t):new xh(c,i,t));break}else{let x=e.map[c];x===void 0&&(x=new yh(c),Au(e,x)),e=x}}}var us=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let h=0;h<n;++h){let c=t.getActiveUniform(e,h),u=t.getUniformLocation(e,c.name);qg(c,u,this)}let r=[],a=[];for(let h of this.seq)h.type===t.SAMPLER_2D_SHADOW||h.type===t.SAMPLER_CUBE_SHADOW||h.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(h):a.push(h);r.length>0&&(this.seq=r.concat(a))}setValue(t,e,n,r){let a=this.map[e];a!==void 0&&a.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let a=0,h=e.length;a!==h;++a){let c=e[a],u=n[c.id];u.needsUpdate!==!1&&c.setValue(t,u.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,a=t.length;r!==a;++r){let h=t[r];h.id in e&&n.push(h)}return n}};function wu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var zg=37297,kg=0;function Gg(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let h=r;h<a;h++){let c=h+1;n.push(`${c===t?">":" "} ${c}: ${e[h]}`)}return n.join(`
`)}var Pu=new ne;function Vg(i){_e._getMatrix(Pu,_e.workingColorSpace,i);let t=`mat3( ${Pu.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case Ns:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Cu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";let h=/ERROR: 0:(\d+)/.exec(a);if(h){let c=parseInt(h[1]);return e.toUpperCase()+`

`+a+`

`+Gg(i.getShaderSource(t),c)}else return a}function Hg(i,t){let e=Vg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Xg={[zl]:"Linear",[kl]:"Reinhard",[Gl]:"Cineon",[Vl]:"ACESFilmic",[Xl]:"AgX",[Wl]:"Neutral",[Hl]:"Custom"};function Wg(i,t){let e=Xg[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ia=new G;function Yg(){_e.getLuminanceCoefficients(Ia);let i=Ia.x.toFixed(4),t=Ia.y.toFixed(4),e=Ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function Jg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=i.getActiveAttrib(t,r),h=a.name,c=1;a.type===i.FLOAT_MAT2&&(c=2),a.type===i.FLOAT_MAT3&&(c=3),a.type===i.FLOAT_MAT4&&(c=4),e[h]={type:a.type,location:i.getAttribLocation(t,h),locationSize:c}}return e}function _r(i){return i!==""}function Iu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ru(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $g=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(i){return i.replace($g,jg)}function jg(i,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vh(e)}var Qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lu(i){return i.replace(Qg,t_)}function t_(i,t,e,n){let r="";for(let a=parseInt(t);a<parseInt(e);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Nu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var e_={[lr]:"SHADOWMAP_TYPE_PCF",[as]:"SHADOWMAP_TYPE_VSM"};function i_(i){return e_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var n_={[hs]:"ENVMAP_MODE_REFRACTION"};function s_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":n_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var r_={[ql]:"ENVMAP_BLENDING_MULTIPLY",[Xc]:"ENVMAP_BLENDING_MIX",[Wc]:"ENVMAP_BLENDING_ADD"};function o_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":r_[i.combine]||"ENVMAP_BLENDING_NONE"}function a_(i,t,e,n){let r=i.getContext(),a=e.defines,h=e.vertexShader,c=e.fragmentShader,u=i_(e),d=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",m=s_(e),x=o_(e),g=Zg(e),_=Jg(a),S=r.createProgram(),E,v,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(E=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(_r).join(`
`),E.length>0&&(E+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(_r).join(`
`),v.length>0&&(v+=`
`)):(E=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+m:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),v=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+m:"",e.envMap?"#define "+x:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?ue.tonemapping_pars_fragment:"",e.toneMapping!==wi?Wg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Hg("linearToOutputTexel",e.outputColorSpace),Yg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_r).join(`
`)),h=vh(h),h=Iu(h,e),h=Ru(h,e),c=vh(c),c=Iu(c,e),c=Ru(c,e),h=Lu(h),c=Lu(c),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,E=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,v=["#define varying in",e.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let C=y+E+h,L=y+v+c,P=wu(r,r.VERTEX_SHADER,C),O=wu(r,r.FRAGMENT_SHADER,L);r.attachShader(S,P),r.attachShader(S,O),e.index0AttributeName!==void 0?r.bindAttribLocation(S,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function N(B){if(i.debug.checkShaderErrors){let V=r.getProgramInfoLog(S)||"",K=r.getShaderInfoLog(P)||"",tt=r.getShaderInfoLog(O)||"",z=V.trim(),$=K.trim(),nt=tt.trim(),J=!0,mt=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,S,P,O);else{let Q=Cu(r,P,"vertex"),ht=Cu(r,O,"fragment");te("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+z+`
`+Q+`
`+ht)}else z!==""?Kt("WebGLProgram: Program Info Log:",z):($===""||nt==="")&&(mt=!1);mt&&(B.diagnostics={runnable:J,programLog:z,vertexShader:{log:$,prefix:E},fragmentShader:{log:nt,prefix:v}})}r.deleteShader(P),r.deleteShader(O),b=new us(r,S),I=Kg(r,S)}let b;this.getUniforms=function(){return b===void 0&&N(this),b};let I;this.getAttributes=function(){return I===void 0&&N(this),I};let X=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=r.getProgramParameter(S,zg)),X},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kg++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=P,this.fragmentShader=O,this}var l_=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mh(t),e.set(t,n)),n}},Mh=class{constructor(t){this.id=l_++,this.code=t,this.usedTimes=0}};function h_(i){return i===un||i===pr||i===mr}function c_(i,t,e,n,r,a){let h=new Fs,c=new Sh,u=new Set,d=[],m=new Map,x=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return u.add(b),b===0?"uv":`uv${b}`}function S(b,I,X,B,V,K){let tt=B.fog,z=V.geometry,$=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?B.environment:null,nt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,J=t.get(b.envMap||$,nt),mt=g[b.type],Q=n.precision;b.precision!==null&&(Q=n.getMaxPrecision(b.precision),Q!==b.precision&&Kt("WebGLProgram.getParameters:",b.precision,"not supported, using",Q,"instead."));let ht=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,pt=ht!==void 0?ht.length:0,Ut=0;z.morphAttributes.position!==void 0&&(Ut=1),z.morphAttributes.normal!==void 0&&(Ut=2),z.morphAttributes.color!==void 0&&(Ut=3);let $t,et,Rt,Bt;if(mt){let Nt=Ci[mt];$t=Nt.vertexShader,et=Nt.fragmentShader}else{$t=b.vertexShader,et=b.fragmentShader;let Nt=c.getVertexShaderStage(b),ye=c.getFragmentShaderStage(b);c.update(b,Nt,ye),Rt=Nt.id,Bt=ye.id}let Yt=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),Zt=V.isInstancedMesh===!0,be=V.isBatchedMesh===!0,Ht=!!b.map,le=!!b.matcap,fe=!!J,ct=fe&&J.isPMREMTexture===!0,bt=!!b.aoMap,vt=!!b.lightMap,Ot=!!b.bumpMap&&b.wireframe===!1,It=!!b.normalMap,se=!!b.displacementMap,Vt=!!b.emissiveMap,de=!!b.metalnessMap,pe=!!b.roughnessMap,xe=b.anisotropy>0,k=b.clearcoat>0,Le=b.diffuseRoughness>0,he=b.dispersion>0,Me=b.retroreflectivity>0,Pt=b.iridescence>0,we=b.sheen>0,Jt=b.transmission>0,Qt=xe&&!!b.anisotropyMap,R=k&&!!b.clearcoatMap,T=k&&!!b.clearcoatNormalMap,Y=k&&!!b.clearcoatRoughnessMap,gt=Le&&!!b.diffuseRoughnessMap,lt=Pt&&!!b.iridescenceMap,St=Pt&&!!b.iridescenceThicknessMap,At=we&&!!b.sheenColorMap,st=we&&!!b.sheenRoughnessMap,rt=!!b.specularMap,Tt=!!b.specularColorMap,U=!!b.specularIntensityMap,at=Jt&&!!b.transmissionMap,it=Jt&&!!b.thicknessMap,Et=!!b.gradientMap,yt=!!b.alphaMap,Mt=b.alphaTest>0,Xt=!!b.alphaHash,oe=!!b.extensions,_t=wi;b.toneMapped&&(Yt===null||Yt.isXRRenderTarget===!0)&&(_t=i.toneMapping);let Wt=ct?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,re={shaderID:mt,shaderType:b.type,shaderName:b.name,vertexShader:$t,fragmentShader:et,defines:b.defines,customVertexShaderID:Rt,customFragmentShaderID:Bt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:Q,batching:be,batchingColor:be&&V._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&V.instanceColor!==null,instancingMorph:Zt&&V.morphTexture!==null,outputColorSpace:Yt===null?i.outputColorSpace:Yt.isXRRenderTarget===!0?Yt.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Ht,matcap:le,envMap:fe,envMapMode:fe&&J.mapping,envMapPMREM:ct,envMapMaxLod:ct?Wt.length-1:null,envMapSize:ct?Wt[0].width:null,aoMap:bt,lightMap:vt,bumpMap:Ot,normalMap:It,displacementMap:se,emissiveMap:Vt,normalMapObjectSpace:It&&b.normalMapType===Jc,normalMapTangentSpace:It&&b.normalMapType===Pa,packedNormalMap:It&&b.normalMapType===Pa&&h_(b.normalMap.format),metalnessMap:de,roughnessMap:pe,anisotropy:xe,anisotropyMap:Qt,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:Y,diffuseRoughness:Le,diffuseRoughnessMap:gt,dispersion:he,retroreflection:Me,iridescence:Pt,iridescenceMap:lt,iridescenceThicknessMap:St,sheen:we,sheenColorMap:At,sheenRoughnessMap:st,specularMap:rt,specularColorMap:Tt,specularIntensityMap:U,transmission:Jt,transmissionMap:at,thicknessMap:it,gradientMap:Et,opaque:b.transparent===!1&&b.blending===ls&&b.alphaToCoverage===!1,alphaMap:yt,alphaTest:Mt,alphaHash:Xt,combine:b.combine,mapUv:Ht&&_(b.map.channel),aoMapUv:bt&&_(b.aoMap.channel),lightMapUv:vt&&_(b.lightMap.channel),bumpMapUv:Ot&&_(b.bumpMap.channel),normalMapUv:It&&_(b.normalMap.channel),displacementMapUv:se&&_(b.displacementMap.channel),emissiveMapUv:Vt&&_(b.emissiveMap.channel),metalnessMapUv:de&&_(b.metalnessMap.channel),roughnessMapUv:pe&&_(b.roughnessMap.channel),anisotropyMapUv:Qt&&_(b.anisotropyMap.channel),clearcoatMapUv:R&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:T&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&_(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&_(b.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:St&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:At&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:st&&_(b.sheenRoughnessMap.channel),specularMapUv:rt&&_(b.specularMap.channel),specularColorMapUv:Tt&&_(b.specularColorMap.channel),specularIntensityMapUv:U&&_(b.specularIntensityMap.channel),transmissionMapUv:at&&_(b.transmissionMap.channel),thicknessMapUv:it&&_(b.thicknessMap.channel),alphaMapUv:yt&&_(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(It||xe),vertexNormals:!!z.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!z.attributes.uv&&(Ht||yt),fog:!!tt,useFog:b.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||z.attributes.normal===void 0&&It===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:Lt,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Ut,numSunLights:I.sun.length,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numSunLightShadows:I.sunShadowMap.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numLightProbeGrids:K.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&X.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:Ht&&b.map.isVideoTexture===!0&&_e.getTransfer(b.map.colorSpace)===Se,decodeVideoTextureEmissive:Vt&&b.emissiveMap.isVideoTexture===!0&&_e.getTransfer(b.emissiveMap.colorSpace)===Se,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ai,flipSided:b.side===Ze,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:oe&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&b.extensions.multiDraw===!0||be)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return re.vertexUv1s=u.has(1),re.vertexUv2s=u.has(2),re.vertexUv3s=u.has(3),u.clear(),re}function E(b){let I=[];if(b.shaderID?I.push(b.shaderID):(I.push(b.customVertexShaderID),I.push(b.customFragmentShaderID)),b.defines!==void 0)for(let X in b.defines)I.push(X),I.push(b.defines[X]);return b.isRawShaderMaterial===!1&&(v(I,b),y(I,b),I.push(i.outputColorSpace)),I.push(b.customProgramCacheKey),I.join()}function v(b,I){b.push(I.precision),b.push(I.outputColorSpace),b.push(I.envMapMode),b.push(I.envMapPMREM),b.push(I.envMapMaxLod),b.push(I.envMapSize),b.push(I.mapUv),b.push(I.alphaMapUv),b.push(I.lightMapUv),b.push(I.aoMapUv),b.push(I.bumpMapUv),b.push(I.normalMapUv),b.push(I.displacementMapUv),b.push(I.emissiveMapUv),b.push(I.metalnessMapUv),b.push(I.roughnessMapUv),b.push(I.anisotropyMapUv),b.push(I.clearcoatMapUv),b.push(I.clearcoatNormalMapUv),b.push(I.clearcoatRoughnessMapUv),b.push(I.diffuseRoughnessMapUv),b.push(I.iridescenceMapUv),b.push(I.iridescenceThicknessMapUv),b.push(I.sheenColorMapUv),b.push(I.sheenRoughnessMapUv),b.push(I.specularMapUv),b.push(I.specularColorMapUv),b.push(I.specularIntensityMapUv),b.push(I.transmissionMapUv),b.push(I.thicknessMapUv),b.push(I.combine),b.push(I.fogExp2),b.push(I.sizeAttenuation),b.push(I.morphTargetsCount),b.push(I.numSunLights),b.push(I.numDirLights),b.push(I.numPointLights),b.push(I.numSpotLights),b.push(I.numSpotLightMaps),b.push(I.numHemiLights),b.push(I.numRectAreaLights),b.push(I.numSunLightShadows),b.push(I.numDirLightShadows),b.push(I.numPointLightShadows),b.push(I.numSpotLightShadows),b.push(I.numSpotLightShadowsWithMaps),b.push(I.numLightProbes),b.push(I.numLightProbeGrids),b.push(I.shadowMapType),b.push(I.toneMapping),b.push(I.numClippingPlanes),b.push(I.numClipIntersection),b.push(I.depthPacking)}function y(b,I){h.disableAll(),I.instancing&&h.enable(0),I.instancingColor&&h.enable(1),I.instancingMorph&&h.enable(2),I.matcap&&h.enable(3),I.envMap&&h.enable(4),I.normalMapObjectSpace&&h.enable(5),I.normalMapTangentSpace&&h.enable(6),I.clearcoat&&h.enable(7),I.iridescence&&h.enable(8),I.alphaTest&&h.enable(9),I.vertexColors&&h.enable(10),I.vertexAlphas&&h.enable(11),I.vertexUv1s&&h.enable(12),I.vertexUv2s&&h.enable(13),I.vertexUv3s&&h.enable(14),I.vertexTangents&&h.enable(15),I.anisotropy&&h.enable(16),I.alphaHash&&h.enable(17),I.batching&&h.enable(18),I.dispersion&&h.enable(19),I.retroreflection&&h.enable(24),I.diffuseRoughness&&h.enable(25),I.batchingColor&&h.enable(20),I.gradientMap&&h.enable(21),I.packedNormalMap&&h.enable(22),I.vertexNormals&&h.enable(23),b.push(h.mask),h.disableAll(),I.fog&&h.enable(0),I.useFog&&h.enable(1),I.flatShading&&h.enable(2),I.logarithmicDepthBuffer&&h.enable(3),I.reversedDepthBuffer&&h.enable(4),I.skinning&&h.enable(5),I.morphTargets&&h.enable(6),I.morphNormals&&h.enable(7),I.morphColors&&h.enable(8),I.premultipliedAlpha&&h.enable(9),I.shadowMapEnabled&&h.enable(10),I.doubleSided&&h.enable(11),I.flipSided&&h.enable(12),I.useDepthPacking&&h.enable(13),I.dithering&&h.enable(14),I.transmission&&h.enable(15),I.sheen&&h.enable(16),I.opaque&&h.enable(17),I.pointsUvs&&h.enable(18),I.decodeVideoTexture&&h.enable(19),I.decodeVideoTextureEmissive&&h.enable(20),I.alphaToCoverage&&h.enable(21),I.numLightProbeGrids>0&&h.enable(22),I.hasPositionAttribute&&h.enable(23),b.push(h.mask)}function C(b){let I=g[b.type],X;if(I){let B=Ci[I];X=pu.clone(B.uniforms)}else X=b.uniforms;return X}function L(b,I){let X=m.get(I);return X!==void 0?++X.usedTimes:(X=new a_(i,I,b,r),d.push(X),m.set(I,X)),X}function P(b){if(--b.usedTimes===0){let I=d.indexOf(b);d[I]=d[d.length-1],d.pop(),m.delete(b.cacheKey),b.destroy()}}function O(b){c.remove(b)}function N(){c.dispose()}return{getParameters:S,getProgramCacheKey:E,getUniforms:C,acquireProgram:L,releaseProgram:P,releaseShaderCache:O,programs:d,dispose:N}}function u_(){let i=new WeakMap;function t(h){return i.has(h)}function e(h){let c=i.get(h);return c===void 0&&(c={},i.set(h,c)),c}function n(h){i.delete(h)}function r(h,c,u){i.get(h)[c]=u}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:a}}function f_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Du(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ou(){let i=[],t=0,e=[],n=[],r=[];function a(){t=0,e.length=0,n.length=0,r.length=0}function h(g){let _=0;return g.isInstancedMesh&&(_+=2),g.isSkinnedMesh&&(_+=1),_}function c(g,_,S,E,v,y){let C=i[t];return C===void 0?(C={id:g.id,object:g,geometry:_,material:S,materialVariant:h(g),groupOrder:E,renderOrder:g.renderOrder,z:v,group:y},i[t]=C):(C.id=g.id,C.object=g,C.geometry=_,C.material=S,C.materialVariant=h(g),C.groupOrder=E,C.renderOrder=g.renderOrder,C.z=v,C.group=y),t++,C}function u(g,_,S,E,v,y,C){C.reversedDepth===!0&&(v=-v);let L=c(g,_,S,E,v,y);S.transmission>0?n.push(L):S.transparent===!0?r.push(L):e.push(L)}function d(g,_,S,E,v,y){let C=c(g,_,S,E,v,y);S.transmission>0?n.unshift(C):S.transparent===!0?r.unshift(C):e.unshift(C)}function m(g,_){e.length>1&&e.sort(g||f_),n.length>1&&n.sort(_||Du),r.length>1&&r.sort(_||Du)}function x(){for(let g=t,_=i.length;g<_;g++){let S=i[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:e,transmissive:n,transparent:r,init:a,push:u,unshift:d,finish:x,sort:m}}function d_(){let i=new WeakMap;function t(n,r){let a=i.get(n),h;return a===void 0?(h=new Ou,i.set(n,[h])):r>=a.length?(h=new Ou,a.push(h)):h=a[r],h}function e(){i=new WeakMap}return{get:t,dispose:e}}function p_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new ae};break;case"SpotLight":e={position:new G,direction:new G,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function m_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var g_=0;function __(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function x_(i){let t=new p_,e=m_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new G);let r=new G,a=new Te,h=new Te;function c(d){let m=0,x=0,g=0;for(let K=0;K<9;K++)n.probe[K].set(0,0,0);let _=0,S=0,E=0,v=0,y=0,C=0,L=0,P=0,O=0,N=0,b=0,I=0,X=0,B=0;d.sort(__);for(let K=0,tt=d.length;K<tt;K++){let z=d[K],$=z.color,nt=z.intensity,J=z.distance,mt=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===un?mt=z.shadow.map.texture:mt=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)m+=$.r*nt,x+=$.g*nt,g+=$.b*nt;else if(z.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(z.sh.coefficients[Q],nt);B++}else if(z.isSunLight){let Q=t.get(z);if(Q.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ht=z.shadow,pt=e.get(z);pt.shadowIntensity=ht.intensity,pt.shadowBias=ht.bias,pt.shadowNormalBias=ht.normalBias,pt.shadowRadius=ht.radius,pt.shadowMapSize.copy(ht.mapSize).multiply(ht.getFrameExtents()),n.sunShadow[S]=pt,n.sunShadowMap[S]=mt;let Ut=ht.getViewportCount();for(let $t=0;$t<Ut;$t++)n.sunShadowMatrix[E+$t]=ht.getMatrix($t),n.sunShadowCascade[E+$t]=ht._cascadeData[$t];E+=Ut,S++}n.sun[_]=Q,_++}else if(z.isDirectionalLight){let Q=t.get(z);if(Q.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ht=z.shadow,pt=e.get(z);pt.shadowIntensity=ht.intensity,pt.shadowBias=ht.bias,pt.shadowNormalBias=ht.normalBias,pt.shadowRadius=ht.radius,pt.shadowMapSize=ht.mapSize,n.directionalShadow[v]=pt,n.directionalShadowMap[v]=mt,n.directionalShadowMatrix[v]=z.shadow.matrix,O++}n.directional[v]=Q,v++}else if(z.isSpotLight){let Q=t.get(z);Q.position.setFromMatrixPosition(z.matrixWorld),Q.color.copy($).multiplyScalar(nt),Q.distance=J,Q.coneCos=Math.cos(z.angle),Q.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),Q.decay=z.decay,n.spot[C]=Q;let ht=z.shadow;if(z.map&&(n.spotLightMap[I]=z.map,I++,ht.updateMatrices(z),z.castShadow&&X++),n.spotLightMatrix[C]=ht.matrix,z.castShadow){let pt=e.get(z);pt.shadowIntensity=ht.intensity,pt.shadowBias=ht.bias,pt.shadowNormalBias=ht.normalBias,pt.shadowRadius=ht.radius,pt.shadowMapSize=ht.mapSize,n.spotShadow[C]=pt,n.spotShadowMap[C]=mt,b++}C++}else if(z.isRectAreaLight){let Q=t.get(z);Q.color.copy($).multiplyScalar(nt),Q.halfWidth.set(z.width*.5,0,0),Q.halfHeight.set(0,z.height*.5,0),n.rectArea[L]=Q,L++}else if(z.isPointLight){let Q=t.get(z);if(Q.color.copy(z.color).multiplyScalar(z.intensity),Q.distance=z.distance,Q.decay=z.decay,z.castShadow){let ht=z.shadow,pt=e.get(z);pt.shadowIntensity=ht.intensity,pt.shadowBias=ht.bias,pt.shadowNormalBias=ht.normalBias,pt.shadowRadius=ht.radius,pt.shadowMapSize=ht.mapSize,pt.shadowCameraNear=ht.camera.near,pt.shadowCameraFar=ht.camera.far,n.pointShadow[y]=pt,n.pointShadowMap[y]=mt,n.pointShadowMatrix[y]=z.shadow.matrix,N++}n.point[y]=Q,y++}else if(z.isHemisphereLight){let Q=t.get(z);Q.skyColor.copy(z.color).multiplyScalar(nt),Q.groundColor.copy(z.groundColor).multiplyScalar(nt),n.hemi[P]=Q,P++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=m,n.ambient[1]=x,n.ambient[2]=g;let V=n.hash;(V.sunLength!==_||V.directionalLength!==v||V.pointLength!==y||V.spotLength!==C||V.rectAreaLength!==L||V.hemiLength!==P||V.numSunShadows!==S||V.numDirectionalShadows!==O||V.numPointShadows!==N||V.numSpotShadows!==b||V.numSpotMaps!==I||V.numLightProbes!==B)&&(n.sun.length=_,n.directional.length=v,n.spot.length=C,n.rectArea.length=L,n.point.length=y,n.hemi.length=P,n.sunShadow.length=S,n.sunShadowMap.length=S,n.sunShadowMatrix.length=E,n.sunShadowCascade.length=E,n.directionalShadow.length=O,n.directionalShadowMap.length=O,n.directionalShadowMatrix.length=O,n.pointShadow.length=N,n.pointShadowMap.length=N,n.pointShadowMatrix.length=N,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+I-X,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=X,n.numLightProbes=B,V.sunLength=_,V.directionalLength=v,V.pointLength=y,V.spotLength=C,V.rectAreaLength=L,V.hemiLength=P,V.numSunShadows=S,V.numDirectionalShadows=O,V.numPointShadows=N,V.numSpotShadows=b,V.numSpotMaps=I,V.numLightProbes=B,n.version=g_++)}function u(d,m){let x=0,g=0,_=0,S=0,E=0,v=0,y=m.matrixWorldInverse;for(let C=0,L=d.length;C<L;C++){let P=d[C];if(P.isSunLight){let O=n.sun[x];O.direction.setFromMatrixPosition(P.matrixWorld),O.direction.transformDirection(y),x++}else if(P.isDirectionalLight){let O=n.directional[g];O.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),O.direction.sub(r),O.direction.transformDirection(y),g++}else if(P.isSpotLight){let O=n.spot[S];O.position.setFromMatrixPosition(P.matrixWorld),O.position.applyMatrix4(y),O.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),O.direction.sub(r),O.direction.transformDirection(y),S++}else if(P.isRectAreaLight){let O=n.rectArea[E];O.position.setFromMatrixPosition(P.matrixWorld),O.position.applyMatrix4(y),h.identity(),a.copy(P.matrixWorld),a.premultiply(y),h.extractRotation(a),O.halfWidth.set(P.width*.5,0,0),O.halfHeight.set(0,P.height*.5,0),O.halfWidth.applyMatrix4(h),O.halfHeight.applyMatrix4(h),E++}else if(P.isPointLight){let O=n.point[_];O.position.setFromMatrixPosition(P.matrixWorld),O.position.applyMatrix4(y),_++}else if(P.isHemisphereLight){let O=n.hemi[v];O.direction.setFromMatrixPosition(P.matrixWorld),O.direction.transformDirection(y),v++}}}return{setup:c,setupView:u,state:n}}function Fu(i){let t=new x_(i),e=[],n=[],r=[];function a(x){m.camera=x,e.length=0,n.length=0,r.length=0}function h(x){x.isLightProbeGrid?r.push(x):e.push(x)}function c(x){n.push(x)}function u(){t.setup(e),r.sort((x,g)=>x.priority-g.priority||x.id-g.id)}function d(x){t.setupView(e,x)}let m={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:m,setupLights:u,setupLightsView:d,pushLight:h,pushShadow:c}}function y_(i){let t=new WeakMap;function e(r,a=0){let h=t.get(r),c;return h===void 0?(c=new Fu(i),t.set(r,[c])):a>=h.length?(c=new Fu(i),h.push(c)):c=h[a],c}function n(){t=new WeakMap}return{get:e,dispose:n}}var v_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,M_=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],b_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Uu=new Te,gr=new G,gh=new G;function T_(i,t,e){let n=new sn,r=new xt,a=new xt,h=new Ce,c=new Co,u=new Io,d={},m=e.maxTextureSize,x={[cn]:Ze,[Ze]:cn,[Ai]:Ai},g=new Ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:v_,fragmentShader:S_}),_=g.clone();_.defines.HORIZONTAL_PASS=1;let S=new pi;S.setAttribute("position",new bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new ri(S,g),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lr;let y=this.type;this.render=function(N,b,I){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||N.length===0)return;this.type===Ac&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lr);let X=i.getRenderTarget(),B=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),K=i.state;K.setBlending(bn),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let tt=y!==this.type;tt&&b.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach($=>$.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,$=N.length;z<$;z++){let nt=N[z],J=nt.shadow;if(J===void 0){Kt("WebGLShadowMap:",nt,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;r.copy(J.mapSize);let mt=J.getFrameExtents();r.multiply(mt),a.copy(J.mapSize),(r.x>m||r.y>m)&&(r.x>m&&(a.x=Math.floor(m/mt.x),r.x=a.x*mt.x,J.mapSize.x=a.x),r.y>m&&(a.y=Math.floor(m/mt.y),r.y=a.y*mt.y,J.mapSize.y=a.y));let Q=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=Q,J.map===null||tt===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===as){if(nt.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new si(r.x,r.y,{format:un,type:_i,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),J.map.texture.name=nt.name+".shadowMap",J.map.depthTexture=new Hi(r.x,r.y,gi),J.map.depthTexture.name=nt.name+".shadowMapDepth",J.map.depthTexture.format=ki,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=ze,J.map.depthTexture.magFilter=ze}else nt.isPointLight?(J.map=new xr(r.x),J.map.depthTexture=new Gs(r.x,mi)):(J.map=new si(r.x,r.y),J.map.depthTexture=new Hi(r.x,r.y,mi)),J.map.depthTexture.name=nt.name+".shadowMap",J.map.depthTexture.format=ki,this.type===lr?(J.map.depthTexture.compareFunction=Q?ih:eh,J.map.depthTexture.minFilter=Ye,J.map.depthTexture.magFilter=Ye):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=ze,J.map.depthTexture.magFilter=ze);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==r.x||J.map.height!==r.y)&&J.map.setSize(r.x,r.y);let ht=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();nt.isPointLight!==!0&&J.updateMatrices(nt,I);let pt=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:I.layers;for(let Ut=0;Ut<ht;Ut++){let $t=J.getCamera(Ut);if(nt.isPointLight){let et=J.camera,Rt=J.matrix,Bt=nt.distance||et.far;Bt!==et.far&&(et.far=Bt,et.updateProjectionMatrix()),gr.setFromMatrixPosition(nt.matrixWorld),et.position.copy(gr),gh.copy(et.position),gh.add(M_[Ut]),et.up.copy(b_[Ut]),et.lookAt(gh),et.updateMatrixWorld(),Rt.makeTranslation(-gr.x,-gr.y,-gr.z),Uu.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),J._frustum.setFromProjectionMatrix(Uu,et.coordinateSystem,et.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,Ut),i.clear();else{Ut===0&&(i.setRenderTarget(J.map),i.clear());let et=J.getViewport(Ut);h.set(a.x*et.x,a.y*et.y,a.x*et.z,a.y*et.w),K.viewport(h)}n=J.getFrustum(Ut),P(b,I,$t,nt,pt,this.type)}J.isPointLightShadow!==!0&&this.type===as&&C(J,I),J.needsUpdate=!1}y=this.type,v.needsUpdate=!1,i.setRenderTarget(X,B,V)};function C(N,b){let I=t.update(E);g.defines.VSM_SAMPLES!==N.blurSamples&&(g.defines.VSM_SAMPLES=N.blurSamples,_.defines.VSM_SAMPLES=N.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0),N.mapPass===null?N.mapPass=new si(r.x,r.y,{format:un,type:_i}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),g.uniforms.shadow_pass.value=N.map.depthTexture,g.uniforms.resolution.value.set(N.map.width,N.map.height),g.uniforms.radius.value=N.radius,i.setRenderTarget(N.mapPass),i.clear(),i.renderBufferDirect(b,null,I,g,E,null),_.uniforms.shadow_pass.value=N.mapPass.texture,_.uniforms.resolution.value.set(N.map.width,N.map.height),_.uniforms.radius.value=N.radius,i.setRenderTarget(N.map),i.clear(),i.renderBufferDirect(b,null,I,_,E,null)}function L(N,b,I,X){let B=null,V=I.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(V!==void 0)B=V;else if(B=I.isPointLight===!0?u:c,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let K=B.uuid,tt=b.uuid,z=d[K];z===void 0&&(z={},d[K]=z);let $=z[tt];$===void 0&&($=B.clone(),z[tt]=$,b.addEventListener("dispose",O)),B=$}if(B.visible=b.visible,B.wireframe=b.wireframe,X===as?B.side=b.shadowSide!==null?b.shadowSide:b.side:B.side=b.shadowSide!==null?b.shadowSide:x[b.side],B.alphaMap=b.alphaMap,B.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,B.map=b.map,B.clipShadows=b.clipShadows,B.clippingPlanes=b.clippingPlanes,B.clipIntersection=b.clipIntersection,B.displacementMap=b.displacementMap,B.displacementScale=b.displacementScale,B.displacementBias=b.displacementBias,B.wireframeLinewidth=b.wireframeLinewidth,B.linewidth=b.linewidth,I.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let K=i.properties.get(B);K.light=I}return B}function P(N,b,I,X,B,V){if(N.visible===!1)return;if(N.layers.test(B)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&V===as)&&(!N.frustumCulled||N.intersectsFrustum(n))){N.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,N.matrixWorld);let z=t.update(N),$=N.material;if(Array.isArray($)){let nt=z.groups;for(let J=0,mt=nt.length;J<mt;J++){let Q=nt[J],ht=$[Q.materialIndex];if(ht&&ht.visible){let pt=L(N,ht,X,V);N.onBeforeShadow(i,N,b,I,z,pt,Q),i.renderBufferDirect(I,null,z,pt,N,Q),N.onAfterShadow(i,N,b,I,z,pt,Q)}}}else if($.visible){let nt=L(N,$,X,V);N.onBeforeShadow(i,N,b,I,z,nt,null),i.renderBufferDirect(I,null,z,nt,N,null),N.onAfterShadow(i,N,b,I,z,nt,null)}}let tt=N.children;for(let z=0,$=tt.length;z<$;z++)P(tt[z],b,I,X,B,V)}function O(N){N.target.removeEventListener("dispose",O);for(let I in d){let X=d[I],B=N.target.uuid;B in X&&(X[B].dispose(),delete X[B])}}}function E_(i,t){function e(){let U=!1,at=new Ce,it=null,Et=new Ce(0,0,0,0);return{setMask:function(yt){it!==yt&&!U&&(i.colorMask(yt,yt,yt,yt),it=yt)},setLocked:function(yt){U=yt},setClear:function(yt,Mt,Xt,oe,_t){_t===!0&&(yt*=oe,Mt*=oe,Xt*=oe),at.set(yt,Mt,Xt,oe),Et.equals(at)===!1&&(i.clearColor(yt,Mt,Xt,oe),Et.copy(at))},reset:function(){U=!1,it=null,Et.set(-1,0,0,0)}}}function n(){let U=!1,at=!1,it=null,Et=null,yt=null;return{setReversed:function(Mt){if(at!==Mt){let Xt=t.get("EXT_clip_control");Mt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),at=Mt;let oe=yt;yt=null,this.setClear(oe)}},getReversed:function(){return at},setTest:function(Mt){Mt?Lt(i.DEPTH_TEST):Zt(i.DEPTH_TEST)},setMask:function(Mt){it!==Mt&&!U&&(i.depthMask(Mt),it=Mt)},setFunc:function(Mt){if(at&&(Mt=ou[Mt]),Et!==Mt){switch(Mt){case eo:i.depthFunc(i.NEVER);break;case io:i.depthFunc(i.ALWAYS);break;case no:i.depthFunc(i.LESS);break;case Zn:i.depthFunc(i.LEQUAL);break;case so:i.depthFunc(i.EQUAL);break;case ro:i.depthFunc(i.GEQUAL);break;case oo:i.depthFunc(i.GREATER);break;case ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=Mt}},setLocked:function(Mt){U=Mt},setClear:function(Mt){yt!==Mt&&(yt=Mt,at&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){U=!1,it=null,Et=null,yt=null,at=!1}}}function r(){let U=!1,at=null,it=null,Et=null,yt=null,Mt=null,Xt=null,oe=null,_t=null;return{setTest:function(Wt){U||(Wt?Lt(i.STENCIL_TEST):Zt(i.STENCIL_TEST))},setMask:function(Wt){at!==Wt&&!U&&(i.stencilMask(Wt),at=Wt)},setFunc:function(Wt,re,Nt){(it!==Wt||Et!==re||yt!==Nt)&&(i.stencilFunc(Wt,re,Nt),it=Wt,Et=re,yt=Nt)},setOp:function(Wt,re,Nt){(Mt!==Wt||Xt!==re||oe!==Nt)&&(i.stencilOp(Wt,re,Nt),Mt=Wt,Xt=re,oe=Nt)},setLocked:function(Wt){U=Wt},setClear:function(Wt){_t!==Wt&&(i.clearStencil(Wt),_t=Wt)},reset:function(){U=!1,at=null,it=null,Et=null,yt=null,Mt=null,Xt=null,oe=null,_t=null}}}let a=new e,h=new n,c=new r,u={},d=new WeakMap,m={},x={},g={},_=new WeakMap,S=[],E=null,v=!1,y=null,C=null,L=null,P=null,O=null,N=null,b=null,I=new ae(0,0,0),X=0,B=!1,V=null,K=null,tt=null,z=null,$=null,nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,mt=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(mt=parseFloat(/^WebGL (\d)/.exec(Q)[1]),J=mt>=1):Q.indexOf("OpenGL ES")!==-1&&(mt=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),J=mt>=2);let ht=null,pt={},Ut=i.getParameter(i.SCISSOR_BOX),$t=i.getParameter(i.VIEWPORT),et=new Ce().fromArray(Ut),Rt=new Ce().fromArray($t);function Bt(U,at,it,Et){let yt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(U,Mt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<it;Xt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(at+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return Mt}let Yt={};Yt[i.TEXTURE_2D]=Bt(i.TEXTURE_2D,i.TEXTURE_2D,1),Yt[i.TEXTURE_CUBE_MAP]=Bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Yt[i.TEXTURE_2D_ARRAY]=Bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Yt[i.TEXTURE_3D]=Bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),h.setClear(1),c.setClear(0),Lt(i.DEPTH_TEST),h.setFunc(Zn),Ot(!1),It(Nl),Lt(i.CULL_FACE),bt(bn);function Lt(U){m[U]!==!0&&(i.enable(U),m[U]=!0)}function Zt(U){m[U]!==!1&&(i.disable(U),m[U]=!1)}function be(U,at){return g[U]!==at?(i.bindFramebuffer(U,at),g[U]=at,U===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=at),U===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=at),!0):!1}function Ht(U,at){let it=S,Et=!1;if(U){it=_.get(at),it===void 0&&(it=[],_.set(at,it));let yt=U.textures;if(it.length!==yt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Xt=yt.length;Mt<Xt;Mt++)it[Mt]=i.COLOR_ATTACHMENT0+Mt;it.length=yt.length,Et=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,Et=!0);Et&&i.drawBuffers(it)}function le(U){return E!==U?(i.useProgram(U),E=U,!0):!1}let fe={[Tn]:i.FUNC_ADD,[Pc]:i.FUNC_SUBTRACT,[Cc]:i.FUNC_REVERSE_SUBTRACT};fe[Ic]=i.MIN,fe[Rc]=i.MAX;let ct={[Lc]:i.ZERO,[Nc]:i.ONE,[Dc]:i.SRC_COLOR,[Ul]:i.SRC_ALPHA,[zc]:i.SRC_ALPHA_SATURATE,[Bc]:i.DST_COLOR,[Fc]:i.DST_ALPHA,[Oc]:i.ONE_MINUS_SRC_COLOR,[Bl]:i.ONE_MINUS_SRC_ALPHA,[qc]:i.ONE_MINUS_DST_COLOR,[Uc]:i.ONE_MINUS_DST_ALPHA,[kc]:i.CONSTANT_COLOR,[Gc]:i.ONE_MINUS_CONSTANT_COLOR,[Vc]:i.CONSTANT_ALPHA,[Hc]:i.ONE_MINUS_CONSTANT_ALPHA};function bt(U,at,it,Et,yt,Mt,Xt,oe,_t,Wt){if(U===bn){v===!0&&(Zt(i.BLEND),v=!1);return}if(v===!1&&(Lt(i.BLEND),v=!0),U!==wc){if(U!==y||Wt!==B){if((C!==Tn||O!==Tn)&&(i.blendEquation(i.FUNC_ADD),C=Tn,O=Tn),Wt)switch(U){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dl:i.blendFunc(i.ONE,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:te("WebGLState: Invalid blending: ",U);break}else switch(U){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ol:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fl:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",U);break}L=null,P=null,N=null,b=null,I.set(0,0,0),X=0,y=U,B=Wt}return}yt=yt||at,Mt=Mt||it,Xt=Xt||Et,(at!==C||yt!==O)&&(i.blendEquationSeparate(fe[at],fe[yt]),C=at,O=yt),(it!==L||Et!==P||Mt!==N||Xt!==b)&&(i.blendFuncSeparate(ct[it],ct[Et],ct[Mt],ct[Xt]),L=it,P=Et,N=Mt,b=Xt),(oe.equals(I)===!1||_t!==X)&&(i.blendColor(oe.r,oe.g,oe.b,_t),I.copy(oe),X=_t),y=U,B=!1}function vt(U,at){U.side===Ai?Zt(i.CULL_FACE):Lt(i.CULL_FACE);let it=U.side===Ze;at&&(it=!it),Ot(it),U.blending===ls&&U.transparent===!1?bt(bn):bt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),h.setFunc(U.depthFunc),h.setTest(U.depthTest),h.setMask(U.depthWrite),a.setMask(U.colorWrite);let Et=U.stencilWrite;c.setTest(Et),Et&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Vt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Lt(i.SAMPLE_ALPHA_TO_COVERAGE):Zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(U){V!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),V=U)}function It(U){U!==Tc?(Lt(i.CULL_FACE),U!==K&&(U===Nl?i.cullFace(i.BACK):U===Ec?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Zt(i.CULL_FACE),K=U}function se(U){U!==tt&&(J&&i.lineWidth(U),tt=U)}function Vt(U,at,it){U?(Lt(i.POLYGON_OFFSET_FILL),(z!==at||$!==it)&&(z=at,$=it,h.getReversed()&&(at=-at,it=-it),i.polygonOffset(at,it))):Zt(i.POLYGON_OFFSET_FILL)}function de(U){U?Lt(i.SCISSOR_TEST):Zt(i.SCISSOR_TEST)}function pe(U){U===void 0&&(U=i.TEXTURE0+nt-1),ht!==U&&(i.activeTexture(U),ht=U)}function xe(U,at,it){it===void 0&&(ht===null?it=i.TEXTURE0+nt-1:it=ht);let Et=pt[it];Et===void 0&&(Et={type:void 0,texture:void 0},pt[it]=Et),(Et.type!==U||Et.texture!==at)&&(ht!==it&&(i.activeTexture(it),ht=it),i.bindTexture(U,at||Yt[U]),Et.type=U,Et.texture=at)}function k(){let U=pt[ht];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Le(){try{i.compressedTexImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function he(){try{i.compressedTexImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function Me(){try{i.texSubImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function Pt(){try{i.texSubImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function we(){try{i.compressedTexSubImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function Qt(){try{i.texStorage2D(...arguments)}catch(U){te("WebGLState:",U)}}function R(){try{i.texStorage3D(...arguments)}catch(U){te("WebGLState:",U)}}function T(){try{i.texImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function Y(){try{i.texImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function gt(U){return x[U]!==void 0?x[U]:i.getParameter(U)}function lt(U,at){x[U]!==at&&(i.pixelStorei(U,at),x[U]=at)}function St(U){et.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),et.copy(U))}function At(U){Rt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Rt.copy(U))}function st(U,at){let it=d.get(at);it===void 0&&(it=new WeakMap,d.set(at,it));let Et=it.get(U);Et===void 0&&(Et=i.getUniformBlockIndex(at,U.name),i.uniformBlockBinding(at,Et,Et),it.set(U,Et))}function rt(U,at,it){let yt=d.get(at).get(U);u[yt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,it),u[yt]=it)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),h.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),m={},x={},ht=null,pt={},g={},u={},_=new WeakMap,S=[],E=null,v=!1,y=null,C=null,L=null,P=null,O=null,N=null,b=null,I=new ae(0,0,0),X=0,B=!1,V=null,K=null,tt=null,z=null,$=null,et.set(0,0,i.canvas.width,i.canvas.height),Rt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),h.reset(),c.reset()}return{buffers:{color:a,depth:h,stencil:c},enable:Lt,disable:Zt,bindFramebuffer:be,drawBuffers:Ht,useProgram:le,setBlending:bt,setMaterial:vt,setFlipSided:Ot,setCullFace:It,setLineWidth:se,setPolygonOffset:Vt,setScissorTest:de,activeTexture:pe,bindTexture:xe,unbindTexture:k,compressedTexImage2D:Le,compressedTexImage3D:he,texImage2D:T,texImage3D:Y,pixelStorei:lt,getParameter:gt,updateUBOMapping:st,uniformBlockBinding:rt,texStorage2D:Qt,texStorage3D:R,texSubImage2D:Me,texSubImage3D:Pt,compressedTexSubImage2D:we,compressedTexSubImage3D:Jt,scissor:St,viewport:At,reset:Tt}}function A_(i,t,e,n,r,a,h){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new xt,m=new WeakMap,x=new Set,g,_=new WeakMap,S=new Set,E=new FinalizationRegistry(R=>S.delete(R)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(R,T){return v?new OffscreenCanvas(R,T):Ds("canvas")}function C(R,T,Y){let gt=1,lt=Qt(R);if((lt.width>Y||lt.height>Y)&&(gt=Y/Math.max(lt.width,lt.height)),gt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let St=Math.floor(gt*lt.width),At=Math.floor(gt*lt.height);g===void 0&&(g=y(St,At));let st=T?y(St,At):g;return st.width=St,st.height=At,st.getContext("2d").drawImage(R,0,0,St,At),Kt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+St+"x"+At+")."),st}else return"data"in R&&Kt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),R;return R}function L(R){return R.generateMipmaps}function P(R){i.generateMipmap(R)}function O(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function N(R,T,Y,gt,lt,St=!1){if(R!==null){if(i[R]!==void 0)return i[R];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let At;gt&&(At=t.get("EXT_texture_norm16"),At||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=T;if(T===i.RED&&(Y===i.FLOAT&&(st=i.R32F),Y===i.HALF_FLOAT&&(st=i.R16F),Y===i.UNSIGNED_BYTE&&(st=i.R8),Y===i.UNSIGNED_SHORT&&At&&(st=At.R16_EXT),Y===i.SHORT&&At&&(st=At.R16_SNORM_EXT)),T===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.R8UI),Y===i.UNSIGNED_SHORT&&(st=i.R16UI),Y===i.UNSIGNED_INT&&(st=i.R32UI),Y===i.BYTE&&(st=i.R8I),Y===i.SHORT&&(st=i.R16I),Y===i.INT&&(st=i.R32I)),T===i.RG&&(Y===i.FLOAT&&(st=i.RG32F),Y===i.HALF_FLOAT&&(st=i.RG16F),Y===i.UNSIGNED_BYTE&&(st=i.RG8),Y===i.UNSIGNED_SHORT&&At&&(st=At.RG16_EXT),Y===i.SHORT&&At&&(st=At.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.RG8UI),Y===i.UNSIGNED_SHORT&&(st=i.RG16UI),Y===i.UNSIGNED_INT&&(st=i.RG32UI),Y===i.BYTE&&(st=i.RG8I),Y===i.SHORT&&(st=i.RG16I),Y===i.INT&&(st=i.RG32I)),T===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(st=i.RGB16UI),Y===i.UNSIGNED_INT&&(st=i.RGB32UI),Y===i.BYTE&&(st=i.RGB8I),Y===i.SHORT&&(st=i.RGB16I),Y===i.INT&&(st=i.RGB32I)),T===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),Y===i.UNSIGNED_INT&&(st=i.RGBA32UI),Y===i.BYTE&&(st=i.RGBA8I),Y===i.SHORT&&(st=i.RGBA16I),Y===i.INT&&(st=i.RGBA32I)),T===i.RGB&&(Y===i.UNSIGNED_SHORT&&At&&(st=At.RGB16_EXT),Y===i.SHORT&&At&&(st=At.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),T===i.RGBA){let rt=St?Ns:_e.getTransfer(lt);Y===i.FLOAT&&(st=i.RGBA32F),Y===i.HALF_FLOAT&&(st=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(st=rt===Se?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&At&&(st=At.RGBA16_EXT),Y===i.SHORT&&At&&(st=At.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function b(R,T){let Y;return R?T===null||T===mi||T===An?Y=i.DEPTH24_STENCIL8:T===gi?Y=i.DEPTH32F_STENCIL8:T===cs&&(Y=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===mi||T===An?Y=i.DEPTH_COMPONENT24:T===gi?Y=i.DEPTH_COMPONENT32F:T===cs&&(Y=i.DEPTH_COMPONENT16),Y}function I(R,T){return L(R)===!0||R.isFramebufferTexture&&R.minFilter!==ze&&R.minFilter!==Ye?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function X(R){let T=new WeakRef(R);n.get(R).__ref=T,S.add(T),E.register(R,T,T)}function B(R){let T=n.get(R).__ref;T!==void 0&&(S.delete(T),E.unregister(T))}function V(R){tt(R.target)}function K(R){z(R.target)}function tt(R){R.removeEventListener("dispose",V),B(R),nt(R),R.isVideoTexture&&m.delete(R),R.isHTMLTexture&&x.delete(R)}function z(R){R.removeEventListener("dispose",K),B(R),mt(R)}function $(){for(let R of S){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?z(T):tt(T))}S.clear(),x.clear()}function nt(R){let T=n.get(R);if(T.__webglInit===void 0)return;let Y=R.source,gt=_.get(Y);if(gt){let lt=gt[T.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&J(R),Object.keys(gt).length===0&&_.delete(Y)}n.remove(R)}function J(R){let T=n.get(R);i.deleteTexture(T.__webglTexture);let Y=R.source,gt=_.get(Y);delete gt[T.__cacheKey],h.memory.textures--}function mt(R){let T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Y=R.depthTexture;if(Y&&Y.renderTarget===R&&tt(Y),R.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(T.__webglFramebuffer[lt]))for(let St=0;St<T.__webglFramebuffer[lt].length;St++)i.deleteFramebuffer(T.__webglFramebuffer[lt][St]);else i.deleteFramebuffer(T.__webglFramebuffer[lt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[lt])}else{if(Array.isArray(T.__webglFramebuffer))for(let lt=0;lt<T.__webglFramebuffer.length;lt++)i.deleteFramebuffer(T.__webglFramebuffer[lt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let lt=0;lt<T.__webglColorRenderbuffer.length;lt++)T.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[lt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let gt=R.textures;for(let lt=0,St=gt.length;lt<St;lt++){let At=n.get(gt[lt]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),h.memory.textures--),n.remove(gt[lt])}n.remove(R)}let Q=0;function ht(){Q=0}function pt(){return Q}function Ut(R){Q=R}function $t(){let R=Q;return R>=r.maxTextures&&Kt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),Q+=1,R}function et(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function Rt(R,T){let Y=n.get(R);if(R.isVideoTexture&&we(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&Y.__version!==R.version){let gt=R.image;if(gt===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(Y,R,T);return}}else R.isExternalTexture&&(Y.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+T)}function Bt(R,T){let Y=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){vt(Y,R,T);return}else R.isExternalTexture&&(Y.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+T)}function Yt(R,T){let Y=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){vt(Y,R,T);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+T)}function Lt(R,T){let Y=n.get(R);if(R.version>0&&Y.__version!==R.version){Ot(Y,R,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+T)}let Zt={[lo]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[ho]:i.MIRRORED_REPEAT},be={[ze]:i.NEAREST,[Yc]:i.NEAREST_MIPMAP_NEAREST,[hr]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[Xo]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},Ht={[$c]:i.NEVER,[nh]:i.ALWAYS,[jc]:i.LESS,[eh]:i.LEQUAL,[Qc]:i.EQUAL,[ih]:i.GEQUAL,[tu]:i.GREATER,[eu]:i.NOTEQUAL};function le(R,T){if(T.type===gi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Ye||T.magFilter===Xo||T.magFilter===hr||T.magFilter===Wi||T.minFilter===Ye||T.minFilter===Xo||T.minFilter===hr||T.minFilter===Wi)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Zt[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Zt[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Zt[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,be[T.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,be[T.minFilter]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ht[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ze||T.minFilter!==hr&&T.minFilter!==Wi||T.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function fe(R,T){let Y=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",V),X(T));let gt=T.source,lt=_.get(gt);lt===void 0&&(lt={},_.set(gt,lt));let St=et(T);if(St!==R.__cacheKey){lt[St]===void 0&&(lt[St]={texture:i.createTexture(),usedTimes:0},h.memory.textures++,Y=!0),lt[St].usedTimes++;let At=lt[R.__cacheKey];At!==void 0&&(lt[R.__cacheKey].usedTimes--,At.usedTimes===0&&J(T)),R.__cacheKey=St,R.__webglTexture=lt[St].texture}return Y}function ct(R,T,Y){return Math.floor(Math.floor(R/Y)/T)}function bt(R,T,Y,gt){let St=R.updateRanges;if(St.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Y,gt,T.data);else{St.sort((U,at)=>U.start-at.start);let At=0;for(let U=1;U<St.length;U++){let at=St[At],it=St[U],Et=at.start+at.count,yt=ct(it.start,T.width,4),Mt=ct(at.start,T.width,4);it.start<=Et+1&&yt===Mt&&ct(it.start+it.count-1,T.width,4)===yt?at.count=Math.max(at.count,it.start+it.count-at.start):(++At,St[At]=it)}St.length=At+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let U=0,at=St.length;U<at;U++){let it=St[U],Et=Math.floor(it.start/4),yt=Math.ceil(it.count/4),Mt=Et%T.width,Xt=Math.floor(Et/T.width),oe=yt,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Xt),e.texSubImage2D(i.TEXTURE_2D,0,Mt,Xt,oe,_t,Y,gt,T.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function vt(R,T,Y){let gt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(gt=i.TEXTURE_3D);let lt=fe(R,T),St=T.source;e.bindTexture(gt,R.__webglTexture,i.TEXTURE0+Y);let At=n.get(St);if(St.version!==At.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let _t=_e.getPrimaries(_e.workingColorSpace),Wt=T.colorSpace===Zi?null:_e.getPrimaries(T.colorSpace),re=T.colorSpace===Zi||_t===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let rt=C(T.image,!1,r.maxTextureSize);rt=Jt(T,rt);let Tt=a.convert(T.format,T.colorSpace),U=a.convert(T.type),at=N(T.internalFormat,Tt,U,T.normalized,T.colorSpace,T.isVideoTexture);le(gt,T);let it,Et=T.mipmaps,yt=T.isVideoTexture!==!0,Mt=At.__version===void 0||lt===!0,Xt=St.dataReady,oe=I(T,rt);if(T.isDepthTexture)at=b(T.format===Yi,T.type),Mt&&(yt?e.texStorage2D(i.TEXTURE_2D,1,at,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,at,rt.width,rt.height,0,Tt,U,null));else if(T.isDataTexture)if(Et.length>0){yt&&Mt&&e.texStorage2D(i.TEXTURE_2D,oe,at,Et[0].width,Et[0].height);for(let _t=0,Wt=Et.length;_t<Wt;_t++)it=Et[_t],yt?Xt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,it.width,it.height,Tt,U,it.data):e.texImage2D(i.TEXTURE_2D,_t,at,it.width,it.height,0,Tt,U,it.data);T.generateMipmaps=!1}else yt?(Mt&&e.texStorage2D(i.TEXTURE_2D,oe,at,rt.width,rt.height),Xt&&bt(T,rt,Tt,U)):e.texImage2D(i.TEXTURE_2D,0,at,rt.width,rt.height,0,Tt,U,rt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){yt&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,at,Et[0].width,Et[0].height,rt.depth);for(let _t=0,Wt=Et.length;_t<Wt;_t++)if(it=Et[_t],T.format!==xi)if(Tt!==null)if(yt){if(Xt)if(T.layerUpdates.size>0){let re=ph(it.width,it.height,T.format,T.type);for(let Nt of T.layerUpdates){let ye=it.data.subarray(Nt*re/it.data.BYTES_PER_ELEMENT,(Nt+1)*re/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,Nt,it.width,it.height,1,Tt,ye)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,it.width,it.height,rt.depth,Tt,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,at,it.width,it.height,rt.depth,0,it.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,it.width,it.height,rt.depth,Tt,U,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,at,it.width,it.height,rt.depth,0,Tt,U,it.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{yt&&Mt&&e.texStorage2D(i.TEXTURE_2D,oe,at,Et[0].width,Et[0].height);for(let _t=0,Wt=Et.length;_t<Wt;_t++)it=Et[_t],T.format!==xi?Tt!==null?yt?Xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,it.width,it.height,Tt,it.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,at,it.width,it.height,0,it.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Xt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,it.width,it.height,Tt,U,it.data):e.texImage2D(i.TEXTURE_2D,_t,at,it.width,it.height,0,Tt,U,it.data)}else if(T.isDataArrayTexture)if(yt){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,at,rt.width,rt.height,rt.depth),Xt)if(T.layerUpdates.size>0){let _t=ph(rt.width,rt.height,T.format,T.type);for(let Wt of T.layerUpdates){let re=rt.data.subarray(Wt*_t/rt.data.BYTES_PER_ELEMENT,(Wt+1)*_t/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,rt.width,rt.height,1,Tt,U,re)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Tt,U,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,at,rt.width,rt.height,rt.depth,0,Tt,U,rt.data);else if(T.isData3DTexture)yt?(Mt&&e.texStorage3D(i.TEXTURE_3D,oe,at,rt.width,rt.height,rt.depth),Xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Tt,U,rt.data)):e.texImage3D(i.TEXTURE_3D,0,at,rt.width,rt.height,rt.depth,0,Tt,U,rt.data);else if(T.isFramebufferTexture){if(Mt)if(yt)e.texStorage2D(i.TEXTURE_2D,oe,at,rt.width,rt.height);else{let _t=rt.width,Wt=rt.height;for(let re=0;re<oe;re++)e.texImage2D(i.TEXTURE_2D,re,at,_t,Wt,0,Tt,U,null),_t>>=1,Wt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let _t=i.canvas;if(_t.hasAttribute("layoutsubtree")||_t.setAttribute("layoutsubtree","true"),rt.parentNode!==_t){_t.appendChild(rt),x.add(T),_t.onpaint=Wt=>{let re=Wt.changedElements;for(let Nt of x)re.includes(Nt.image)&&(Nt.needsUpdate=!0)},_t.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,rt);else{let re=i.RGBA,Nt=i.RGBA,ye=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,re,Nt,ye,rt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Et.length>0){if(yt&&Mt){let _t=Qt(Et[0]);e.texStorage2D(i.TEXTURE_2D,oe,at,_t.width,_t.height)}for(let _t=0,Wt=Et.length;_t<Wt;_t++)it=Et[_t],yt?Xt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Tt,U,it):e.texImage2D(i.TEXTURE_2D,_t,at,Tt,U,it);T.generateMipmaps=!1}else if(yt){if(Mt){let _t=Qt(rt);e.texStorage2D(i.TEXTURE_2D,oe,at,_t.width,_t.height)}Xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,U,rt)}else e.texImage2D(i.TEXTURE_2D,0,at,Tt,U,rt);L(T)&&T.mipmapsAutoUpdate===!0&&P(gt),At.__version=St.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Ot(R,T,Y){if(T.image.length!==6)return;let gt=fe(R,T),lt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+Y);let St=n.get(lt);if(lt.version!==St.__version||gt===!0){e.activeTexture(i.TEXTURE0+Y);let At=_e.getPrimaries(_e.workingColorSpace),st=T.colorSpace===Zi?null:_e.getPrimaries(T.colorSpace),rt=T.colorSpace===Zi||At===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let Tt=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,at=[];for(let Nt=0;Nt<6;Nt++)!Tt&&!U?at[Nt]=C(T.image[Nt],!0,r.maxCubemapSize):at[Nt]=U?T.image[Nt].image:T.image[Nt],at[Nt]=Jt(T,at[Nt]);let it=at[0],Et=a.convert(T.format,T.colorSpace),yt=a.convert(T.type),Mt=N(T.internalFormat,Et,yt,T.normalized,T.colorSpace),Xt=T.isVideoTexture!==!0,oe=St.__version===void 0||gt===!0,_t=lt.dataReady,Wt=I(T,it);le(i.TEXTURE_CUBE_MAP,T);let re;if(T.isDepthTexture){if(Mt=b(T.format===Yi,T.type),oe)if(Xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,it.width,it.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Mt,it.width,it.height,0,Et,yt,null)}else if(Tt){Xt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,Mt,it.width,it.height);for(let Nt=0;Nt<6;Nt++){re=at[Nt].mipmaps;for(let ye=0;ye<re.length;ye++){let Ne=re[ye];T.format!==xi?Et!==null?Xt?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ye,0,0,Ne.width,Ne.height,Et,Ne.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ye,Mt,Ne.width,Ne.height,0,Ne.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ye,0,0,Ne.width,Ne.height,Et,yt,Ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ye,Mt,Ne.width,Ne.height,0,Et,yt,Ne.data)}}}else{if(re=T.mipmaps,Xt&&oe){re.length>0&&Wt++;let Nt=Qt(at[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,Mt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(U){Xt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,at[Nt].width,at[Nt].height,Et,yt,at[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Mt,at[Nt].width,at[Nt].height,0,Et,yt,at[Nt].data);for(let ye=0;ye<re.length;ye++){let yi=re[ye].image[Nt].image;Xt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ye+1,0,0,yi.width,yi.height,Et,yt,yi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ye+1,Mt,yi.width,yi.height,0,Et,yt,yi.data)}}else{Xt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,Et,yt,at[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Mt,Et,yt,at[Nt]);for(let ye=0;ye<re.length;ye++){let Ne=re[ye];Xt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ye+1,0,0,Et,yt,Ne.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ye+1,Mt,Et,yt,Ne.image[Nt])}}}L(T)&&T.mipmapsAutoUpdate===!0&&P(i.TEXTURE_CUBE_MAP),St.__version=lt.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function It(R,T,Y,gt,lt,St){let At=a.convert(Y.format,Y.colorSpace),st=a.convert(Y.type),rt=N(Y.internalFormat,At,st,Y.normalized,Y.colorSpace),Tt=n.get(T),U=n.get(Y);if(U.__renderTarget=T,!Tt.__hasExternalTextures){let at=Math.max(1,T.width>>St),it=Math.max(1,T.height>>St);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,St,rt,at,it,T.depth,0,At,st,null):e.texImage2D(lt,St,rt,at,it,0,At,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Pt(T)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,lt,U.__webglTexture,0,Me(T)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,lt,U.__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(R,T,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){let gt=T.depthTexture,lt=gt&&gt.isDepthTexture?gt.type:null,St=b(T.stencilBuffer,lt),At=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Pt(T)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(T),St,T.width,T.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(T),St,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,St,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,R)}else{let gt=T.textures;for(let lt=0;lt<gt.length;lt++){let St=gt[lt],At=a.convert(St.format,St.colorSpace),st=a.convert(St.type),rt=N(St.internalFormat,At,st,St.normalized,St.colorSpace);Pt(T)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(T),rt,T.width,T.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(T),rt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,rt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Vt(R,T,Y){let gt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(T.depthTexture);lt.__renderTarget=T;let St=gt?T.depthTexture.image[0]:T.depthTexture.image;(!lt.__webglTexture||St.width!==T.width||St.height!==T.height)&&(St.width=T.width,St.height=T.height,T.depthTexture.needsUpdate=!0),gt?Lt(T.depthTexture,0):Rt(T.depthTexture,0);let At=lt.__webglTexture,st=Me(T),rt=gt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Tt=T.depthTexture.format===Yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ki)Pt(T)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,rt,At,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,rt,At,0);else if(T.depthTexture.format===Yi)Pt(T)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,rt,At,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,rt,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(R){let T=n.get(R),Y=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let gt=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),gt){let lt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,gt.removeEventListener("dispose",lt)};gt.addEventListener("dispose",lt),T.__depthDisposeCallback=lt}T.__boundDepthTexture=gt}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let gt=0;gt<6;gt++)Vt(T.__webglFramebuffer[gt],R,gt);else R.texture.mipmaps.length>0?Vt(T.__webglFramebuffer[0],R,0):Vt(T.__webglFramebuffer,R,0);else if(Y){T.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[gt]),T.__webglDepthbuffer[gt]===void 0)T.__webglDepthbuffer[gt]=i.createRenderbuffer(),se(T.__webglDepthbuffer[gt],R,!1);else{let lt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=T.__webglDepthbuffer[gt];i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,St)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),se(T.__webglDepthbuffer,R,!1);else{let lt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(R,T,Y){let gt=n.get(R);T!==void 0&&It(gt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&de(R)}function xe(R){let T=R.texture,Y=n.get(R),gt=n.get(T);R.addEventListener("dispose",K),X(R);let lt=R.textures,St=R.isWebGLCubeRenderTarget===!0,At=lt.length>1;if(At||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=T.version,h.memory.textures++),St){Y.__webglFramebuffer=[];for(let st=0;st<6;st++)if(T.mipmaps.length>0){Y.__webglFramebuffer[st]=[];for(let rt=0;rt<T.mipmaps.length;rt++)Y.__webglFramebuffer[st][rt]=i.createFramebuffer()}else Y.__webglFramebuffer[st]=i.createFramebuffer()}else{if(T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let st=0;st<T.mipmaps.length;st++)Y.__webglFramebuffer[st]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(At)for(let st=0,rt=lt.length;st<rt;st++){let Tt=n.get(lt[st]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),h.memory.textures++)}if(R.samples>0&&Pt(R)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let st=0;st<lt.length;st++){let rt=lt[st];Y.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[st]);let Tt=a.convert(rt.format,rt.colorSpace),U=a.convert(rt.type),at=N(rt.internalFormat,Tt,U,rt.normalized,rt.colorSpace,R.isXRRenderTarget===!0),it=Me(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,at,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,Y.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),se(Y.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),le(i.TEXTURE_CUBE_MAP,T);for(let st=0;st<6;st++)if(T.mipmaps.length>0)for(let rt=0;rt<T.mipmaps.length;rt++)It(Y.__webglFramebuffer[st][rt],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,rt);else It(Y.__webglFramebuffer[st],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);L(T)?P(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(At){for(let st=0,rt=lt.length;st<rt;st++){let Tt=lt[st],U=n.get(Tt),at=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(at=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,U.__webglTexture),le(at,Tt),It(Y.__webglFramebuffer,R,Tt,i.COLOR_ATTACHMENT0+st,at,0),L(Tt)&&P(at)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(st=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,gt.__webglTexture),le(st,T),T.mipmaps.length>0)for(let rt=0;rt<T.mipmaps.length;rt++)It(Y.__webglFramebuffer[rt],R,T,i.COLOR_ATTACHMENT0,st,rt);else It(Y.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,st,0);L(T)?P(st):T.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&de(R)}function k(R){let T=R.textures;for(let Y=0,gt=T.length;Y<gt;Y++){let lt=T[Y];if(L(lt)&&lt.mipmapsAutoUpdate===!0){let St=O(R),At=n.get(lt).__webglTexture;e.bindTexture(St,At),P(St),e.unbindTexture()}}}let Le=[];function he(R){if(R.samples>0){if(Pt(R)===!1){let T=R.textures,Y=R.width,gt=R.height,lt=i.COLOR_BUFFER_BIT,St=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(R),st=T.length>1;if(st)for(let Tt=0;Tt<T.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Tt=0;Tt<T.length;Tt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);let U=n.get(T[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,Y,gt,0,0,Y,gt,lt,i.NEAREST),u===!0&&(Le.length=0,Le.push(i.COLOR_ATTACHMENT0+Tt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Le.push(St),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let Tt=0;Tt<T.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);let U=n.get(T[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&u){let T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Me(R){return Math.min(r.maxSamples,R.samples)}function Pt(R){let T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function we(R){let T=h.render.frame;m.get(R)!==T&&(m.set(R,T),R.update())}function Jt(R,T){let Y=R.colorSpace,gt=R.format,lt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Y!==Ls&&Y!==Zi&&(_e.getTransfer(Y)===Se?(gt!==xi||lt!==Ke)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",Y)),T}function Qt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(d.width=R.naturalWidth||R.width,d.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(d.width=R.displayWidth,d.height=R.displayHeight):(d.width=R.width,d.height=R.height),d}this.allocateTextureUnit=$t,this.resetTextureUnits=ht,this.getTextureUnits=pt,this.setTextureUnits=Ut,this.setTexture2D=Rt,this.setTexture2DArray=Bt,this.setTexture3D=Yt,this.setTextureCube=Lt,this.rebindTextures=pe,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=It,this.useMultisampledRTT=Pt,this.dispose=$}function w_(i,t){function e(n,r=Zi){let a,h=_e.getTransfer(r);if(n===Ke)return i.UNSIGNED_BYTE;if(n===Yo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$l)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zl)return i.BYTE;if(n===Jl)return i.SHORT;if(n===cs)return i.UNSIGNED_SHORT;if(n===Wo)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===gi)return i.FLOAT;if(n===_i)return i.HALF_FLOAT;if(n===jl)return i.ALPHA;if(n===Ql)return i.RGB;if(n===xi)return i.RGBA;if(n===ki)return i.DEPTH_COMPONENT;if(n===Yi)return i.DEPTH_STENCIL;if(n===th)return i.RED;if(n===Jo)return i.RED_INTEGER;if(n===un)return i.RG;if(n===Ko)return i.RG_INTEGER;if(n===$o)return i.RGBA_INTEGER;if(n===cr||n===ur||n===fr||n===dr)if(h===Se)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===cr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ur)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===cr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ur)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jo||n===Qo||n===ta||n===ea)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===jo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ta)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ea)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ia||n===na||n===sa||n===ra||n===oa||n===pr||n===aa)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===ia||n===na)return h===Se?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===sa)return h===Se?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===ra)return a.COMPRESSED_R11_EAC;if(n===oa)return a.COMPRESSED_SIGNED_R11_EAC;if(n===pr)return a.COMPRESSED_RG11_EAC;if(n===aa)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===la||n===ha||n===ca||n===ua||n===fa||n===da||n===pa||n===ma||n===ga||n===_a||n===xa||n===ya||n===va||n===Sa)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===la)return h===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ha)return h===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ca)return h===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ua)return h===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fa)return h===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===da)return h===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pa)return h===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ma)return h===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ga)return h===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_a)return h===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xa)return h===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ya)return h===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===va)return h===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sa)return h===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ma||n===ba||n===Ta)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Ma)return h===Se?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ba)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ta)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ea||n===Aa||n===mr||n===wa)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Ea)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Aa)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wa)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===An?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var P_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C_=`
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

}`,bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Vs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ei({vertexShader:P_,fragmentShader:C_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ri(new $s(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Th=class extends di{constructor(t,e){super();let n=this,r=null,a=1,h=null,c="local-floor",u=1,d=null,m=null,x=null,g=null,_=null,S=null,E=typeof XRWebGLBinding<"u",v=new bh,y={},C=e.getContextAttributes(),L=null,P=null,O=[],N=[],b=new xt,I=null,X=null,B=new We;B.viewport=new Ce;let V=new We;V.viewport=new Ce;let K=[B,V],tt=new ko,z=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let Rt=O[et];return Rt===void 0&&(Rt=new Qn,O[et]=Rt),Rt.getTargetRaySpace()},this.getControllerGrip=function(et){let Rt=O[et];return Rt===void 0&&(Rt=new Qn,O[et]=Rt),Rt.getGripSpace()},this.getHand=function(et){let Rt=O[et];return Rt===void 0&&(Rt=new Qn,O[et]=Rt),Rt.getHandSpace()};function nt(et){let Rt=N.indexOf(et.inputSource);if(Rt===-1)return;let Bt=O[Rt];Bt!==void 0&&(Bt.update(et.inputSource,et.frame,d||h),Bt.dispatchEvent({type:et.type,data:et.inputSource}))}function J(){r.removeEventListener("select",nt),r.removeEventListener("selectstart",nt),r.removeEventListener("selectend",nt),r.removeEventListener("squeeze",nt),r.removeEventListener("squeezestart",nt),r.removeEventListener("squeezeend",nt),r.removeEventListener("end",J),r.removeEventListener("inputsourceschange",mt);for(let et=0;et<O.length;et++){let Rt=N[et];Rt!==null&&(N[et]=null,O[et].disconnect(Rt))}z=null,$=null,v.reset();for(let et in y)delete y[et];if(t.setRenderTarget(L),_=null,g=null,x=null,r=null,P=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(b.width,b.height,!1),X!==null){let et=X.camera;et.fov=X.fov,et.zoom=X.zoom,et.updateProjectionMatrix(),X=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){a=et,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){c=et,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||h},this.setReferenceSpace=function(et){d=et},this.getBaseLayer=function(){return g!==null?g:_},this.getBinding=function(){return x===null&&E&&(x=new XRWebGLBinding(r,e)),x},this.getFrame=function(){return S},this.getSession=function(){return r},this.setSession=async function(et){if(r=et,r!==null){if(L=t.getRenderTarget(),r.addEventListener("select",nt),r.addEventListener("selectstart",nt),r.addEventListener("selectend",nt),r.addEventListener("squeeze",nt),r.addEventListener("squeezestart",nt),r.addEventListener("squeezeend",nt),r.addEventListener("end",J),r.addEventListener("inputsourceschange",mt),C.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(b),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let Bt=null,Yt=null,Lt=null;C.depth&&(Lt=C.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Bt=C.stencil?Yi:ki,Yt=C.stencil?An:mi);let Zt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:a};x=this.getBinding(),g=x.createProjectionLayer(Zt),r.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),P=new si(g.textureWidth,g.textureHeight,{format:xi,type:Ke,depthTexture:new Hi(g.textureWidth,g.textureHeight,Yt,void 0,void 0,void 0,void 0,void 0,void 0,Bt),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let Bt={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:a};_=new XRWebGLLayer(r,e,Bt),r.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),P=new si(_.framebufferWidth,_.framebufferHeight,{format:xi,type:Ke,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(u),d=null,h=await r.requestReferenceSpace(c),$t.setContext(r),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function mt(et){for(let Rt=0;Rt<et.removed.length;Rt++){let Bt=et.removed[Rt],Yt=N.indexOf(Bt);Yt>=0&&(N[Yt]=null,O[Yt].disconnect(Bt))}for(let Rt=0;Rt<et.added.length;Rt++){let Bt=et.added[Rt],Yt=N.indexOf(Bt);if(Yt===-1){for(let Zt=0;Zt<O.length;Zt++)if(Zt>=N.length){N.push(Bt),Yt=Zt;break}else if(N[Zt]===null){N[Zt]=Bt,Yt=Zt;break}if(Yt===-1)break}let Lt=O[Yt];Lt&&Lt.connect(Bt)}}function Q(et,Rt){Rt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(Rt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(r===null)return;let Rt=et.near,Bt=et.far;v.texture!==null&&(v.depthNear>0&&(Rt=v.depthNear),v.depthFar>0&&(Bt=v.depthFar)),tt.near=V.near=B.near=Rt,tt.far=V.far=B.far=Bt,(z!==tt.near||$!==tt.far)&&(r.updateRenderState({depthNear:tt.near,depthFar:tt.far}),z=tt.near,$=tt.far),tt.layers.mask=et.layers.mask|6,B.layers.mask=tt.layers.mask&-5,V.layers.mask=tt.layers.mask&-3;let Yt=et.parent,Lt=tt.cameras;Q(tt,Yt);for(let Zt=0;Zt<Lt.length;Zt++)Q(Lt[Zt],Yt);tt.projectionMatrix.copy(B.projectionMatrix),tt.projectionMatrixInverse.copy(B.projectionMatrixInverse),X===null&&et.isPerspectiveCamera&&(X={camera:et,fov:et.fov,zoom:et.zoom}),ht(et,tt,Yt)};function ht(et,Rt,Bt){Bt===null?et.matrix.copy(Rt.matrixWorld):(et.matrix.copy(Bt.matrixWorld),et.matrix.invert(),et.matrix.multiply(Rt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(Rt.projectionMatrix),et.projectionMatrixInverse.copy(Rt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=$n*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return tt},this.getFoveation=function(){if(!(g===null&&_===null))return u},this.setFoveation=function(et){u=et,g!==null&&(g.fixedFoveation=et),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=et)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(tt)},this.getCameraTexture=function(et){return y[et]};let pt=null;function Ut(et,Rt){if(m=Rt.getViewerPose(d||h),S=Rt,m!==null){let Bt=m.views;_!==null&&(t.setRenderTargetFramebuffer(P,_.framebuffer),t.setRenderTarget(P));let Yt=!1;Bt.length!==tt.cameras.length&&(tt.cameras.length=0,Yt=!0);for(let Ht=0;Ht<Bt.length;Ht++){let le=Bt[Ht],fe=null;if(_!==null)fe=_.getViewport(le);else{let bt=x.getViewSubImage(g,le);fe=bt.viewport,Ht===0&&(t.setRenderTargetTextures(P,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(P))}let ct=K[Ht];ct===void 0&&(ct=new We,ct.layers.enable(Ht),ct.viewport=new Ce,K[Ht]=ct),ct.matrix.fromArray(le.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(le.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(fe.x,fe.y,fe.width,fe.height),Ht===0&&(tt.matrix.copy(ct.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale)),Yt===!0&&tt.cameras.push(ct)}let Lt=r.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&E){x=n.getBinding();let Ht=x.getDepthInformation(Bt[0]);Ht&&Ht.isValid&&Ht.texture&&v.init(Ht,r.renderState)}if(Lt&&Lt.includes("camera-access")&&E){t.state.unbindTexture(),x=n.getBinding();for(let Ht=0;Ht<Bt.length;Ht++){let le=Bt[Ht].camera;if(le){let fe=y[le];fe||(fe=new Vs,y[le]=fe);let ct=x.getCameraImage(le);fe.sourceTexture=ct}}}}for(let Bt=0;Bt<O.length;Bt++){let Yt=N[Bt],Lt=O[Bt];Yt!==null&&Lt!==void 0&&Lt.update(Yt,Rt,d||h)}pt&&pt(et,Rt),Rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Rt}),S=null}let $t=new Bu;$t.setAnimationLoop(Ut),this.setAnimationLoop=function(et){pt=et},this.dispose=function(){}}},I_=new Te,Zu=new ne;Zu.set(-1,0,0,0,1,0,0,0,1);function R_(i,t){function e(v,y){v.matrixAutoUpdate===!0&&v.updateMatrix(),y.value.copy(v.matrix)}function n(v,y){y.color.getRGB(v.fogColor.value,uh(i)),y.isFog?(v.fogNear.value=y.near,v.fogFar.value=y.far):y.isFogExp2&&(v.fogDensity.value=y.density)}function r(v,y,C,L,P){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?a(v,y):y.isMeshLambertMaterial?(a(v,y),y.envMap&&(v.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(a(v,y),x(v,y)):y.isMeshPhongMaterial?(a(v,y),m(v,y),y.envMap&&(v.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(a(v,y),g(v,y),y.isMeshPhysicalMaterial&&_(v,y,P)):y.isMeshMatcapMaterial?(a(v,y),S(v,y)):y.isMeshDepthMaterial?a(v,y):y.isMeshDistanceMaterial?(a(v,y),E(v,y)):y.isMeshNormalMaterial?a(v,y):y.isLineBasicMaterial?(h(v,y),y.isLineDashedMaterial&&c(v,y)):y.isPointsMaterial?u(v,y,C,L):y.isSpriteMaterial?d(v,y):y.isShadowMaterial?(v.color.value.copy(y.color),v.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function a(v,y){v.opacity.value=y.opacity,y.color&&v.diffuse.value.copy(y.color),y.emissive&&v.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(v.map.value=y.map,e(y.map,v.mapTransform)),y.alphaMap&&(v.alphaMap.value=y.alphaMap,e(y.alphaMap,v.alphaMapTransform)),y.bumpMap&&(v.bumpMap.value=y.bumpMap,e(y.bumpMap,v.bumpMapTransform),v.bumpScale.value=y.bumpScale,y.side===Ze&&(v.bumpScale.value*=-1)),y.normalMap&&(v.normalMap.value=y.normalMap,e(y.normalMap,v.normalMapTransform),v.normalScale.value.copy(y.normalScale),y.side===Ze&&v.normalScale.value.negate()),y.displacementMap&&(v.displacementMap.value=y.displacementMap,e(y.displacementMap,v.displacementMapTransform),v.displacementScale.value=y.displacementScale,v.displacementBias.value=y.displacementBias),y.emissiveMap&&(v.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,v.emissiveMapTransform)),y.specularMap&&(v.specularMap.value=y.specularMap,e(y.specularMap,v.specularMapTransform)),y.alphaTest>0&&(v.alphaTest.value=y.alphaTest);let C=t.get(y),L=C.envMap,P=C.envMapRotation;L&&(v.envMap.value=L,v.envMapRotation.value.setFromMatrix4(I_.makeRotationFromEuler(P)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Zu),v.reflectivity.value=y.reflectivity,v.ior.value=y.ior,v.refractionRatio.value=y.refractionRatio),y.lightMap&&(v.lightMap.value=y.lightMap,v.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,v.lightMapTransform)),y.aoMap&&(v.aoMap.value=y.aoMap,v.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,v.aoMapTransform))}function h(v,y){v.diffuse.value.copy(y.color),v.opacity.value=y.opacity,y.map&&(v.map.value=y.map,e(y.map,v.mapTransform))}function c(v,y){v.dashSize.value=y.dashSize,v.totalSize.value=y.dashSize+y.gapSize,v.scale.value=y.scale}function u(v,y,C,L){v.diffuse.value.copy(y.color),v.opacity.value=y.opacity,v.size.value=y.size*C,v.scale.value=L*.5,y.map&&(v.map.value=y.map,e(y.map,v.uvTransform)),y.alphaMap&&(v.alphaMap.value=y.alphaMap,e(y.alphaMap,v.alphaMapTransform)),y.alphaTest>0&&(v.alphaTest.value=y.alphaTest)}function d(v,y){v.diffuse.value.copy(y.color),v.opacity.value=y.opacity,v.rotation.value=y.rotation,y.map&&(v.map.value=y.map,e(y.map,v.mapTransform)),y.alphaMap&&(v.alphaMap.value=y.alphaMap,e(y.alphaMap,v.alphaMapTransform)),y.alphaTest>0&&(v.alphaTest.value=y.alphaTest)}function m(v,y){v.specular.value.copy(y.specular),v.shininess.value=Math.max(y.shininess,1e-4)}function x(v,y){y.gradientMap&&(v.gradientMap.value=y.gradientMap)}function g(v,y){v.metalness.value=y.metalness,y.metalnessMap&&(v.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,v.metalnessMapTransform)),v.roughness.value=y.roughness,y.roughnessMap&&(v.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,v.roughnessMapTransform)),y.envMap&&(v.envMapIntensity.value=y.envMapIntensity)}function _(v,y,C){v.ior.value=y.ior,y.diffuseRoughness>0&&(v.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=y.diffuseRoughnessMap,e(y.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),y.sheen>0&&(v.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),v.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(v.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,v.sheenColorMapTransform)),y.sheenRoughnessMap&&(v.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,v.sheenRoughnessMapTransform))),y.clearcoat>0&&(v.clearcoat.value=y.clearcoat,v.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(v.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,v.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(v.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Ze&&v.clearcoatNormalScale.value.negate())),y.dispersion>0&&(v.dispersion.value=y.dispersion),y.retroreflectivity>0&&(v.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(v.iridescence.value=y.iridescence,v.iridescenceIOR.value=y.iridescenceIOR,v.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(v.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,v.iridescenceMapTransform)),y.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),y.transmission>0&&(v.transmission.value=y.transmission,v.transmissionSamplerMap.value=C.texture,v.transmissionSamplerSize.value.set(C.width,C.height),y.transmissionMap&&(v.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,v.transmissionMapTransform)),v.thickness.value=y.thickness,y.thicknessMap&&(v.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=y.attenuationDistance,v.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(v.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(v.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=y.specularIntensity,v.specularColor.value.copy(y.specularColor),y.specularColorMap&&(v.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,v.specularColorMapTransform)),y.specularIntensityMap&&(v.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,v.specularIntensityMapTransform))}function S(v,y){y.matcap&&(v.matcap.value=y.matcap)}function E(v,y){let C=t.get(y).light;v.referencePosition.value.setFromMatrixPosition(C.matrixWorld),v.nearDistance.value=C.shadow.camera.near,v.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function L_(i,t,e,n){let r={},a={};function h(C,L){let P=L.program;n.uniformBlockBinding(C,P,r[C.id])}function c(C,L){let P=r[C.id];P===void 0&&(S(C),P=u(C),r[C.id]=P,C.addEventListener("dispose",v));let O=L.program;n.updateUBOMapping(C,O);let N=t.render.frame;a[C.id]!==N&&(d(C),a[C.id]=N)}function u(C){let L=i.createBuffer(),P=C.__size,O=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,P,O),i.bindBuffer(i.UNIFORM_BUFFER,null),L}function d(C){let L=r[C.id],P=C.uniforms,O=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let N=0,b=P.length;N<b;N++){let I=P[N];if(Array.isArray(I))for(let X=0,B=I.length;X<B;X++)m(I[X],N,X,O);else m(I,N,0,O)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(C,L,P,O){if(g(C,L,P,O)===!0){let N=C.__offset,b=C.value;if(Array.isArray(b)){let I=0;for(let X=0;X<b.length;X++){let B=b[X],V=E(B,!0);x(B,C.__data,I),I+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else x(b,C.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,N,C.__data)}}function x(C,L,P){typeof C=="number"||typeof C=="boolean"?L[P]=C:C.isMatrix3?(L[P]=C.elements[0],L[P+1]=C.elements[1],L[P+2]=C.elements[2],L[P+3]=0,L[P+4]=C.elements[3],L[P+5]=C.elements[4],L[P+6]=C.elements[5],L[P+7]=0,L[P+8]=C.elements[6],L[P+9]=C.elements[7],L[P+10]=C.elements[8],L[P+11]=0):ArrayBuffer.isView(C)?L.set(C.subarray(0,L.length-P),P):C.toArray(L,P)}function g(C,L,P,O){let N=C.value,b=L+"_"+P;if(Array.isArray(N)){O[b]===void 0&&(O[b]=[]);let I=O[b],X=!1;for(let B=0;B<N.length;B++)_(N[B],I,B)===!0&&(X=!0);return X}return _(N,O,b)}function _(C,L,P){if(L[P]===void 0)return typeof C=="number"||typeof C=="boolean"?L[P]=C:ArrayBuffer.isView(C)?L[P]=C.slice():L[P]=C.clone(),!0;{let O=L[P];if(typeof C=="number"||typeof C=="boolean"){if(O!==C)return L[P]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(O.equals(C)===!1)return O.copy(C),!0}}return!1}function S(C){let L=C.uniforms,P=0,O=16;for(let b=0,I=L.length;b<I;b++){let X=Array.isArray(L[b])?L[b]:[L[b]];for(let B=0,V=X.length;B<V;B++){let K=X[B],tt=Array.isArray(K.value)?K.value:[K.value],z=Array.isArray(L[b])||Array.isArray(K.value),$=P;for(let J=0,mt=tt.length;J<mt;J++){let Q=tt[J],ht=E(Q,z),pt=P%O,Ut=pt%ht.boundary,$t=pt+Ut;P+=Ut,$t!==0&&O-$t<ht.storage&&(P+=O-$t),J===0&&($=P),P+=ht.storage}let nt=K.type==="int"?Int32Array:K.type==="uint"?Uint32Array:Float32Array;K.__data=new nt((P-$)/Float32Array.BYTES_PER_ELEMENT),K.__offset=$}}let N=P%O;return N>0&&(P+=O-N),C.__size=P,C.__cache={},this}function E(C,L){let P={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(P.boundary=4,P.storage=4):C.isVector2?(P.boundary=8,P.storage=8):C.isVector3||C.isColor?(P.boundary=16,P.storage=12):C.isVector4?(P.boundary=16,P.storage=16):C.isMatrix3?(P.boundary=16,P.storage=48):C.isMatrix4?(P.boundary=16,P.storage=64):C.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(P.boundary=16,P.storage=C.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",C),L===!0&&(P.boundary=16,P.storage=Math.ceil(P.storage/16)*16),P}function v(C){let L=C.target;L.removeEventListener("dispose",v),i.deleteBuffer(r[L.id]),delete r[L.id],delete a[L.id]}function y(){for(let C in r)i.deleteBuffer(r[C]);r={},a={}}return{bind:h,update:c,dispose:y}}var N_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function D_(){return Pi===null&&(Pi=new go(N_,16,16,un,_i),Pi.name="DFG_LUT",Pi.minFilter=Ye,Pi.magFilter=Ye,Pi.wrapS=Si,Pi.wrapT=Si,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var La=class{constructor(t={}){let{canvas:e=nu(),context:n=null,depth:r=!0,stencil:a=!1,alpha:h=!1,antialias:c=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:g=!1,outputBufferType:_=Ke}=t;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=n.getContextAttributes().alpha}else S=h;let E=_,v=new Set([$o,Ko,Jo]),y=new Set([Ke,mi,cs,An,Yo,Zo]),C=new Uint32Array(4),L=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[]},O=null,N=null,b=[],I=[],X=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,V=!1,K=null,tt=null,z=null,$=null;this._outputColorSpace=ei;let nt=0,J=0,mt=null,Q=-1,ht=null,pt=new Ce,Ut=new Ce,$t=null,et=new ae(0),Rt=0,Bt=e.width,Yt=e.height,Lt=1,Zt=null,be=null,Ht=new Ce(0,0,Bt,Yt),le=new Ce(0,0,Bt,Yt),fe=!1,ct=new sn,bt=new _o,vt=!1,Ot=!1,It=new Te,se=new G,Vt=new Ce,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function xe(){return mt===null?Lt:1}let k=n;function Le(w,q){return e.getContext(w,q)}let he,Me,Pt,we,Jt,Qt,R,T,Y,gt,lt,St,At,st,rt,Tt,U,at,it,Et,yt,Mt,Xt;try{let w={alpha:!0,depth:r,stencil:a,antialias:c,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:m,failIfMajorPerformanceCaveat:x};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),k===null){let q="webgl2";if(k=Le(q,w),k===null)throw Le(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(w){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),te("WebGLRenderer: "+w.message),w}function oe(){he=new X0(k),he.init(),yt=new w_(k,he),Me=new D0(k,he,t,yt),Pt=new E_(k,he),Me.reversedDepthBuffer&&g&&Pt.buffers.depth.setReversed(!0),tt=k.createFramebuffer(),z=k.createFramebuffer(),$=k.createFramebuffer(),we=new Z0(k),Jt=new u_,Qt=new A_(k,he,Pt,Jt,Me,yt,we),R=new H0(B),T=new Kd(k),Mt=new L0(k,T),Y=new W0(k,T,we,Mt),gt=new K0(k,Y,T,Mt,we),at=new J0(k,Me,Qt),rt=new O0(Jt),lt=new c_(B,R,he,Me,Mt,rt),St=new R_(B,Jt),At=new d_,st=new y_(he),U=new R0(B,R,Pt,gt,S,u),Tt=new T_(B,gt,Me),Xt=new L_(k,we,Me,Pt),it=new N0(k,he,we),Et=new Y0(k,he,we),we.programs=lt.programs,B.capabilities=Me,B.extensions=he,B.properties=Jt,B.renderLists=At,B.shadowMap=Tt,B.state=Pt,B.info=we}E!==Ke&&(X=new j0(E,e.width,e.height,c,r,a));let _t=new Th(B,k);this.xr=_t,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let w=he.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=he.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Lt},this.setPixelRatio=function(w){w!==void 0&&(Lt=w,this.setSize(Bt,Yt,!1))},this.getSize=function(w){return w.set(Bt,Yt)},this.setSize=function(w,q,j=!0){if(_t.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Bt=w,Yt=q,e.width=Math.floor(w*Lt),e.height=Math.floor(q*Lt),j===!0&&(e.style.width=w+"px",e.style.height=q+"px"),X!==null&&X.setSize(e.width,e.height),this.setViewport(0,0,w,q)},this.getDrawingBufferSize=function(w){return w.set(Bt*Lt,Yt*Lt).floor()},this.setDrawingBufferSize=function(w,q,j){Bt=w,Yt=q,Lt=j,e.width=Math.floor(w*j),e.height=Math.floor(q*j),this.setViewport(0,0,w,q)},this.setEffects=function(w){if(E===Ke){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let q=0;q<w.length;q++)if(w[q].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}X.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(pt)},this.getViewport=function(w){return w.copy(Ht)},this.setViewport=function(w,q,j,W){w.isVector4?Ht.set(w.x,w.y,w.z,w.w):Ht.set(w,q,j,W),Pt.viewport(pt.copy(Ht).multiplyScalar(xe()).round())},this.getScissor=function(w){return w.copy(le)},this.setScissor=function(w,q,j,W){w.isVector4?le.set(w.x,w.y,w.z,w.w):le.set(w,q,j,W),Pt.scissor(Ut.copy(le).multiplyScalar(xe()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(w){Pt.setScissorTest(fe=w)},this.setOpaqueSort=function(w){Zt=w},this.setTransparentSort=function(w){be=w},this.getClearColor=function(w){return w.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(w=!0,q=!0,j=!0){let W=0;if(w){let H=!1;if(mt!==null){let Ct=mt.texture.format;H=v.has(Ct)}if(H){let Ct=mt.texture.type,qt=y.has(Ct),wt=U.getClearColor(),ut=U.getClearAlpha(),kt=wt.r,ee=wt.g,me=wt.b;qt?(C[0]=kt,C[1]=ee,C[2]=me,C[3]=ut,k.clearBufferuiv(k.COLOR,0,C)):(L[0]=kt,L[1]=ee,L[2]=me,L[3]=ut,k.clearBufferiv(k.COLOR,0,L))}else W|=k.COLOR_BUFFER_BIT}q&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),K=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),U.dispose(),At.dispose(),st.dispose(),Qt.dispose(),Jt.dispose(),R.dispose(),gt.dispose(),Y.dispose(),Mt.dispose(),Xt.dispose(),lt.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",br),_t.removeEventListener("sessionend",Tr),Li.stop()};function Wt(w){w.preventDefault(),rh("WebGLRenderer: Context Lost."),V=!0}function re(){rh("WebGLRenderer: Context Restored."),V=!1;let w=we.autoReset,q=Tt.enabled,j=Tt.autoUpdate,W=Tt.needsUpdate,H=Tt.type;oe(),we.autoReset=w,Tt.enabled=q,Tt.autoUpdate=j,Tt.needsUpdate=W,Tt.type=H}function Nt(w){te("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ye(w){let q=w.target;q.removeEventListener("dispose",ye),Ne(q)}function Ne(w){yi(w),Jt.remove(w)}function yi(w){let q=Jt.get(w).programs;q!==void 0&&(q.forEach(function(j){lt.releaseProgram(j)}),w.isShaderMaterial&&lt.releaseShaderCache(w))}this.renderBufferDirect=function(w,q,j,W,H,Ct){q===null&&(q=de);let qt=H.isMesh&&H.matrixWorld.determinantAffine()<0,wt=Ya(w,q,j,W,H);Pt.setMaterial(W,qt);let ut=j.index,kt=1;if(W.wireframe===!0){if(ut=Y.getWireframeAttribute(j),ut===void 0)return;kt=2}let ee=j.drawRange,me=j.attributes.position,zt=ee.start*kt,ge=(ee.start+ee.count)*kt;Ct!==null&&(zt=Math.max(zt,Ct.start*kt),ge=Math.min(ge,(Ct.start+Ct.count)*kt)),ut!==null?(zt=Math.max(zt,0),ge=Math.min(ge,ut.count)):me!=null&&(zt=Math.max(zt,0),ge=Math.min(ge,me.count));let s=ge-zt;if(s<0||s===1/0)return;Mt.setup(H,W,wt,j,ut);let o,l=it;if(ut!==null&&(o=T.get(ut),l=Et,l.setIndex(o)),H.isMesh)W.wireframe===!0?(Pt.setLineWidth(W.wireframeLinewidth*xe()),l.setMode(k.LINES)):l.setMode(k.TRIANGLES);else if(H.isLine){let f=W.linewidth;f===void 0&&(f=1),Pt.setLineWidth(f*xe()),H.isLineSegments?l.setMode(k.LINES):H.isLineLoop?l.setMode(k.LINE_LOOP):l.setMode(k.LINE_STRIP)}else H.isPoints?l.setMode(k.POINTS):H.isSprite&&l.setMode(k.TRIANGLES);if(H.isBatchedMesh)if(he.get("WEBGL_multi_draw"))l.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let f=H._multiDrawStarts,p=H._multiDrawCounts,M=H._multiDrawCount,A=ut?T.get(ut).bytesPerElement:1,F=Jt.get(W).currentProgram.getUniforms();for(let D=0;D<M;D++)F.setValue(k,"_gl_DrawID",D),l.render(f[D]/A,p[D])}else if(H.isInstancedMesh)l.renderInstances(zt,s,H.count);else if(j.isInstancedBufferGeometry){let f=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,p=Math.min(j.instanceCount,f);l.renderInstances(zt,s,p)}else l.render(zt,s)};function Mr(w,q,j,W){K!==null&&w.isNodeMaterial&&K.setObject(W,w),vt===!0&&rt.setState(w,j,!1),w.transparent===!0&&w.side===Ai&&w.forceSinglePass===!1?(w.side=Ze,w.needsUpdate=!0,dn(w,q,W),w.side=cn,w.needsUpdate=!0,dn(w,q,W),w.side=Ai):dn(w,q,W)}this.compile=function(w,q,j=null){j===null&&(j=w),K!==null&&K.renderStart(w,q,j),N=st.get(j),N.init(q),I.push(N),j.traverseVisible(function(H){H.isLight&&H.layers.test(q.layers)&&(N.pushLight(H),H.castShadow&&N.pushShadow(H))}),w!==j&&w.traverseVisible(function(H){H.isLight&&H.layers.test(q.layers)&&(N.pushLight(H),H.castShadow&&N.pushShadow(H))}),N.setupLights(),K!==null&&K.updateLights(N.state.lightsArray),Ot=this.localClippingEnabled,vt=rt.init(this.clippingPlanes,Ot),vt===!0&&rt.setGlobalState(this.clippingPlanes,q),K!==null&&Tt.render(N.state.shadowsArray,j,q);let W=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let Ct=H.material;if(Ct)if(Array.isArray(Ct))for(let qt=0;qt<Ct.length;qt++){let wt=Ct[qt];Mr(wt,j,q,H),W.add(wt)}else Mr(Ct,j,q,H),W.add(Ct)}),N=I.pop(),K!==null&&K.renderEnd(),W},this.compileAsync=function(w,q,j=null){let W=this.compile(w,q,j);return new Promise(H=>{function Ct(){if(W.forEach(function(qt){let ut=Jt.get(qt).currentProgram;(ut===void 0||ut.isReady())&&W.delete(qt)}),W.size===0){H(w);return}setTimeout(Ct,10)}he.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let _s=null;function Xa(w){_s&&_s(w)}function br(){Li.stop()}function Tr(){Li.start()}let Li=new Bu;Li.setAnimationLoop(Xa),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(w){_s=w,_t.setAnimationLoop(w),w===null?Li.stop():Li.start()},_t.addEventListener("sessionstart",br),_t.addEventListener("sessionend",Tr),this.render=function(w,q){if(q!==void 0&&q.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;K!==null&&K.renderStart(w,q);let j=_t.enabled===!0&&_t.isPresenting===!0,W=X!==null&&(mt===null||j)&&X.begin(B,mt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(X===null||X.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(q),q=_t.getCamera()),w.isScene===!0&&w.onBeforeRender(B,w,q,mt),N=st.get(w,I.length),N.init(q),N.state.textureUnits=Qt.getTextureUnits(),I.push(N),It.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?bt.setFromArrayCamera(q):ct.setFromProjectionMatrix(It,hi,q.reversedDepth),Ot=this.localClippingEnabled,vt=rt.init(this.clippingPlanes,Ot),O=At.get(w,b.length),O.init(),b.push(O),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let qt=B.xr.getDepthSensingMesh();qt!==null&&xs(qt,q,-1/0,B.sortObjects)}xs(w,q,0,B.sortObjects),O.finish(),K!==null&&K.updateLights(N.state.lightsArray),B.sortObjects===!0&&O.sort(Zt,be),pe=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,pe&&U.addToRenderList(O,w),this.info.autoReset===!0&&this.info.reset(),vt===!0&&rt.beginShadows();let H=N.state.shadowsArray;if(Tt.render(H,w,q),vt===!0&&rt.endShadows(),(W&&X.hasRenderPass())===!1){let qt=O.opaque,wt=O.transmissive;if(N.setupLights(),q.isArrayCamera){let ut=q.cameras;if(wt.length>0)for(let kt=0,ee=ut.length;kt<ee;kt++){let me=ut[kt];ys(qt,wt,w,me)}pe&&U.render(w);for(let kt=0,ee=ut.length;kt<ee;kt++){let me=ut[kt];Ji(O,w,me,me.viewport)}}else wt.length>0&&ys(qt,wt,w,q),pe&&U.render(w),Ji(O,w,q)}mt!==null&&J===0&&(Qt.updateMultisampleRenderTarget(mt),Qt.updateRenderTargetMipmap(mt)),W&&X.end(B),w.isScene===!0&&w.onAfterRender(B,w,q),Mt.resetDefaultState(),Q=-1,ht=null,I.pop(),I.length>0?(N=I[I.length-1],Qt.setTextureUnits(N.state.textureUnits),vt===!0&&rt.setGlobalState(B.clippingPlanes,N.state.camera)):N=null,b.pop(),b.length>0?O=b[b.length-1]:O=null,K!==null&&K.renderEnd()};function xs(w,q,j,W){if(w.visible===!1)return;if(w.layers.test(q.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(q);else if(w.isLight)N.pushLight(w),w.castShadow&&N.pushShadow(w);else if(w.isSprite){let qt=q.isArrayCamera?bt:ct;if(!w.frustumCulled||w.intersectsFrustum(qt)){W&&Vt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(It);let wt=gt.update(w),ut=w.material;ut.visible&&O.push(w,wt,ut,j,Vt.z,null,q)}}else if(w.isMesh||w.isLine||w.isPoints){let qt=q.isArrayCamera?bt:ct;if(!w.frustumCulled||w.intersectsFrustum(qt)){let wt=gt.update(w),ut=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Vt.copy(w.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Vt.copy(wt.boundingSphere.center)),Vt.applyMatrix4(w.matrixWorld).applyMatrix4(It)),Array.isArray(ut)){let kt=wt.groups;for(let ee=0,me=kt.length;ee<me;ee++){let zt=kt[ee],ge=ut[zt.materialIndex];ge&&ge.visible&&O.push(w,wt,ge,j,Vt.z,zt,q)}}else ut.visible&&O.push(w,wt,ut,j,Vt.z,null,q)}}}let Ct=w.children;for(let qt=0,wt=Ct.length;qt<wt;qt++)xs(Ct[qt],q,j,W)}function Ji(w,q,j,W){let{opaque:H,transmissive:Ct,transparent:qt}=w;N.setupLightsView(j),vt===!0&&rt.setGlobalState(B.clippingPlanes,j),W&&Pt.viewport(pt.copy(W)),H.length>0&&Rn(H,q,j),Ct.length>0&&Rn(Ct,q,j),qt.length>0&&Rn(qt,q,j),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function ys(w,q,j,W){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[W.id]===void 0){let zt=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[W.id]=new si(1,1,{generateMipmaps:!0,type:zt?_i:Ke,minFilter:Wi,samples:Math.max(4,Me.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let Ct=N.state.transmissionRenderTarget[W.id],qt=W.viewport||pt;Ct.setSize(qt.z*B.transmissionResolutionScale,qt.w*B.transmissionResolutionScale);let wt=B.getRenderTarget(),ut=B.getActiveCubeFace(),kt=B.getActiveMipmapLevel();B.setRenderTarget(Ct),B.getClearColor(et),Rt=B.getClearAlpha(),Rt<1&&B.setClearColor(16777215,.5),B.clear(),pe&&U.render(j);let ee=B.toneMapping;B.toneMapping=wi;let me=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),N.setupLightsView(W),vt===!0&&rt.setGlobalState(B.clippingPlanes,W),Rn(w,j,W),Qt.updateMultisampleRenderTarget(Ct),Qt.updateRenderTargetMipmap(Ct),he.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let ge=0,s=q.length;ge<s;ge++){let o=q[ge],{object:l,geometry:f,material:p,group:M}=o;if(p.side===Ai&&l.layers.test(W.layers)){let A=p.side;p.side=Ze,p.needsUpdate=!0,Er(l,j,W,f,p,M),p.side=A,p.needsUpdate=!0,zt=!0}}zt===!0&&(Qt.updateMultisampleRenderTarget(Ct),Qt.updateRenderTargetMipmap(Ct))}B.setRenderTarget(wt,ut,kt),B.setClearColor(et,Rt),me!==void 0&&(W.viewport=me),B.toneMapping=ee}function Rn(w,q,j){let W=q.isScene===!0?q.overrideMaterial:null;for(let H=0,Ct=w.length;H<Ct;H++){let qt=w[H],{object:wt,geometry:ut,group:kt}=qt,ee=qt.material;ee.allowOverride===!0&&W!==null&&(ee=W),wt.layers.test(j.layers)&&Er(wt,q,j,ut,ee,kt)}}function Er(w,q,j,W,H,Ct){K!==null&&H.isNodeMaterial&&K.setObject(w,H),w.onBeforeRender(B,q,j,W,H,Ct),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(B,q,j,W,w,Ct),H.transparent===!0&&H.side===Ai&&H.forceSinglePass===!1?(H.side=Ze,H.needsUpdate=!0,B.renderBufferDirect(j,q,W,H,w,Ct),H.side=cn,H.needsUpdate=!0,B.renderBufferDirect(j,q,W,H,w,Ct),H.side=Ai):B.renderBufferDirect(j,q,W,H,w,Ct),w.onAfterRender(B,q,j,W,H,Ct)}function Ar(w){let q=0;for(let j of w)j.texture!==null&&q++;return q}function dn(w,q,j){q.isScene!==!0&&(q=de);let W=Jt.get(w),H=N.state.lights,Ct=N.state.shadowsArray,qt=H.state.version,wt=lt.getParameters(w,H.state,Ct,q,j,N.state.lightProbeGridArray),ut=lt.getProgramCacheKey(wt),kt=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?q.environment:null,W.fog=q.fog;let ee=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=R.get(w.envMap||W.environment,ee),W.envMapRotation=W.environment!==null&&w.envMap===null?q.environmentRotation:w.envMapRotation,kt===void 0&&(w.addEventListener("dispose",ye),kt=new Map,W.programs=kt,W.programVariants=new Map);let me=kt.get(ut);if(me!==void 0){if(W.currentProgram===me&&W.lightsStateVersion===qt)return wr(w,wt),me}else wt.uniforms=lt.getUniforms(w),K!==null&&w.isNodeMaterial&&K.build(w,j,wt),w.onBeforeCompile(wt,B),me=lt.acquireProgram(wt,ut),kt.set(ut,me),W.uniforms=wt.uniforms;let zt=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(zt.clippingPlanes=rt.uniform),wr(w,wt),W.needsLights=Ja(w),W.lightsStateVersion=qt,W.needsLights&&(zt.ambientLightColor.value=H.state.ambient,zt.lightProbe.value=H.state.probe,zt.sunLights.value=H.state.sun,zt.sunLightShadows.value=H.state.sunShadow,zt.directionalLights.value=H.state.directional,zt.directionalLightShadows.value=H.state.directionalShadow,zt.spotLights.value=H.state.spot,zt.spotLightShadows.value=H.state.spotShadow,zt.rectAreaLights.value=H.state.rectArea,zt.ltc_1.value=H.state.rectAreaLTC1,zt.ltc_2.value=H.state.rectAreaLTC2,zt.pointLights.value=H.state.point,zt.pointLightShadows.value=H.state.pointShadow,zt.hemisphereLights.value=H.state.hemi,zt.sunShadowMatrix.value=H.state.sunShadowMatrix,zt.sunShadowCascade.value=H.state.sunShadowCascade,zt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,zt.spotLightMatrix.value=H.state.spotLightMatrix,zt.spotLightMap.value=H.state.spotLightMap,zt.pointShadowMatrix.value=H.state.pointShadowMatrix),W.numLightProbeGrids=Ar(N.state.lightProbeGridArray),W.currentProgram=me,W.uniformsList=null,me}function Wa(w,q,j,W,H){let Ct=Jt.get(w),qt=Ct.currentProgram.id+","+W+","+H,wt=Ct.programVariants.get(qt);return wt===void 0?(wt=dn(w,q,j),Ct.programVariants.set(qt,wt)):(Ct.currentProgram=wt,Ct.uniformsList=null,Ct.outputColorSpace=W,Ct.toneMapping=H),wt}function Ni(w){if(w.uniformsList===null){let q=w.currentProgram.getUniforms();w.uniformsList=us.seqWithValue(q.seq,w.uniforms)}return w.uniformsList}function wr(w,q){let j=Jt.get(w);j.outputColorSpace=q.outputColorSpace,j.batching=q.batching,j.batchingColor=q.batchingColor,j.instancing=q.instancing,j.instancingColor=q.instancingColor,j.instancingMorph=q.instancingMorph,j.skinning=q.skinning,j.morphTargets=q.morphTargets,j.morphNormals=q.morphNormals,j.morphColors=q.morphColors,j.morphTargetsCount=q.morphTargetsCount,j.numClippingPlanes=q.numClippingPlanes,j.numIntersection=q.numClipIntersection,j.vertexAlphas=q.vertexAlphas,j.vertexTangents=q.vertexTangents,j.toneMapping=q.toneMapping}function Ya(w,q,j,W,H){q.isScene!==!0&&(q=de),Qt.resetTextureUnits();let Ct=q.fog,qt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?q.environment:null,wt=mt===null?B.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:_e.workingColorSpace,ut=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,kt=R.get(W.envMap||qt,ut),ee=W.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,me=!!j.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),zt=!!j.morphAttributes.position,ge=!!j.morphAttributes.normal,s=!!j.morphAttributes.color,o=wi;W.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(o=B.toneMapping);let l=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,f=l!==void 0?l.length:0,p=Jt.get(W),M=N.state.lights;if(vt===!0&&(Ot===!0||w!==ht)){let Gt=w===ht&&W.id===Q;rt.setState(W,w,Gt)}let A=!1,F=!1;W.version===p.__version?p.needsLights&&p.lightsStateVersion!==M.state.version||H.isBatchedMesh&&p.batching===!1||!H.isBatchedMesh&&p.batching===!0||H.isBatchedMesh&&p.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&p.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&p.instancing===!1||!H.isInstancedMesh&&p.instancing===!0||H.isSkinnedMesh&&p.skinning===!1||!H.isSkinnedMesh&&p.skinning===!0||H.isInstancedMesh&&p.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&p.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&p.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&p.instancingMorph===!1&&H.morphTexture!==null||p.envMap!==kt||W.fog===!0&&p.fog!==Ct||p.numClippingPlanes!==void 0&&(p.numClippingPlanes!==rt.numPlanes||p.numIntersection!==rt.numIntersection)||p.vertexAlphas!==ee||p.vertexTangents!==me||p.morphTargets!==zt||p.morphNormals!==ge||p.morphColors!==s||p.morphTargetsCount!==f||p.numLightProbeGrids!==Ar(N.state.lightProbeGridArray)?A=!0:(p.outputColorSpace!==wt||p.toneMapping!==o)&&(F=!0):(A=!0,p.__version=W.version);let D=p.currentProgram;(A===!0||F===!0)&&(D=F===!0?Wa(W,q,H,wt,o):dn(W,q,H),K&&W.isNodeMaterial&&K.onUpdateProgram(W,D,p));let Z=!1,dt=!1,ot=!1,ft=D.getUniforms(),Ft=p.uniforms;if(Pt.useProgram(D.program)&&(Z=!0,dt=!0,ot=!0),W.id!==Q&&(Q=W.id,dt=!0),Z||ht!==w){Pt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ft.setValue(k,"projectionMatrix",w.projectionMatrix),ft.setValue(k,"viewMatrix",w.matrixWorldInverse);let ie=ft.map.cameraPosition;ie!==void 0&&ie.setValue(k,se.setFromMatrixPosition(w.matrixWorld)),Me.logarithmicDepthBuffer&&ft.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ft.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),ht!==w&&(ht=w,dt=!0,ot=!0)}if(p.needsLights&&(M.state.sunShadowMap.length>0&&ft.setValue(k,"sunShadowMap",M.state.sunShadowMap,Qt),M.state.directionalShadowMap.length>0&&ft.setValue(k,"directionalShadowMap",M.state.directionalShadowMap,Qt),M.state.spotShadowMap.length>0&&ft.setValue(k,"spotShadowMap",M.state.spotShadowMap,Qt),M.state.pointShadowMap.length>0&&ft.setValue(k,"pointShadowMap",M.state.pointShadowMap,Qt)),H.isSkinnedMesh){ft.setOptional(k,H,"bindMatrix"),ft.setOptional(k,H,"bindMatrixInverse");let Gt=H.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),ft.setValue(k,"boneTexture",Gt.boneTexture,Qt))}H.isBatchedMesh&&(ft.setOptional(k,H,"batchingTexture"),ft.setValue(k,"batchingTexture",H._matricesTexture,Qt),ft.setOptional(k,H,"batchingIdTexture"),ft.setValue(k,"batchingIdTexture",H._indirectTexture,Qt),ft.setOptional(k,H,"batchingColorTexture"),H._colorsTexture!==null&&ft.setValue(k,"batchingColorTexture",H._colorsTexture,Qt));let jt=j.morphAttributes;if((jt.position!==void 0||jt.normal!==void 0||jt.color!==void 0)&&at.update(H,j,D),(dt||p.receiveShadow!==H.receiveShadow)&&(p.receiveShadow=H.receiveShadow,ft.setValue(k,"receiveShadow",H.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&q.environment!==null&&(Ft.envMapIntensity.value=q.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=D_()),dt){if(ft.setValue(k,"toneMappingExposure",B.toneMappingExposure),p.needsLights&&Za(Ft,ot),Ct&&W.fog===!0&&St.refreshFogUniforms(Ft,Ct),St.refreshMaterialUniforms(Ft,W,Lt,Yt,N.state.transmissionRenderTarget[w.id]),p.needsLights&&p.numLightProbeGrids>0){let Gt=P,ie=0;for(let Pe of N.state.lightProbeGridArray)Pe.texture!==null&&(Gt.textures[ie]=Pe.texture,Gt.min[ie]=Pe.boundingBox.min,Gt.max[ie]=Pe.boundingBox.max,Gt.resolution[ie]=Pe.resolution,ie++);for(let Pe in Gt)Gt[Pe].length=ie;Ft.probesSH.value=Gt.textures,Ft.probesMin.value=Gt.min,Ft.probesMax.value=Gt.max,Ft.probesResolution.value=Gt.resolution}us.upload(k,Ni(p),Ft,Qt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(us.upload(k,Ni(p),Ft,Qt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ft.setValue(k,"center",H.center),ft.setValue(k,"modelViewMatrix",H.modelViewMatrix),ft.setValue(k,"normalMatrix",H.normalMatrix),ft.setValue(k,"modelMatrix",H.matrixWorld),W.uniformsGroups!==void 0){let Gt=W.uniformsGroups;for(let ie=0,Pe=Gt.length;ie<Pe;ie++){let je=Gt[ie];Xt.update(je,D),Xt.bind(je,D)}}return D}function Za(w,q){w.ambientLightColor.needsUpdate=q,w.lightProbe.needsUpdate=q,w.sunLights.needsUpdate=q,w.sunLightShadows.needsUpdate=q,w.directionalLights.needsUpdate=q,w.directionalLightShadows.needsUpdate=q,w.pointLights.needsUpdate=q,w.pointLightShadows.needsUpdate=q,w.spotLights.needsUpdate=q,w.spotLightShadows.needsUpdate=q,w.rectAreaLights.needsUpdate=q,w.hemisphereLights.needsUpdate=q}function Ja(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return mt},this.setRenderTargetTextures=function(w,q,j){let W=Jt.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Jt.get(w.texture).__webglTexture=q,Jt.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:j,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,q){let j=Jt.get(w);j.__webglFramebuffer=q,j.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(w,q=0,j=0){mt=w,nt=q,J=j;let W=null,H=!1,Ct=!1;if(w){let wt=Jt.get(w);if(wt.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(k.FRAMEBUFFER,wt.__webglFramebuffer),pt.copy(w.viewport),Ut.copy(w.scissor),$t=w.scissorTest,Pt.viewport(pt),Pt.scissor(Ut),Pt.setScissorTest($t),Q=-1;return}else if(wt.__webglFramebuffer===void 0)Qt.setupRenderTarget(w);else if(wt.__hasExternalTextures)Qt.rebindTextures(w,Jt.get(w.texture).__webglTexture,Jt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ee=w.depthTexture;if(wt.__boundDepthTexture!==ee){if(ee!==null&&Jt.has(ee)&&(w.width!==ee.image.width||w.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(w)}}let ut=w.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(Ct=!0);let kt=Jt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(kt[q])?W=kt[q][j]:W=kt[q],H=!0):w.samples>0&&Qt.useMultisampledRTT(w)===!1?W=Jt.get(w).__webglMultisampledFramebuffer:Array.isArray(kt)?W=kt[j]:W=kt,pt.copy(w.viewport),Ut.copy(w.scissor),$t=w.scissorTest}else pt.copy(Ht).multiplyScalar(Lt).floor(),Ut.copy(le).multiplyScalar(Lt).floor(),$t=fe;if(j!==0&&(W=tt),Pt.bindFramebuffer(k.FRAMEBUFFER,W)&&Pt.drawBuffers(w,W),Pt.viewport(pt),Pt.scissor(Ut),Pt.setScissorTest($t),H){let wt=Jt.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+q,wt.__webglTexture,j)}else if(Ct){let wt=q;for(let ut=0;ut<w.textures.length;ut++){let kt=Jt.get(w.textures[ut]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+ut,kt.__webglTexture,j,wt)}}else if(w!==null&&j!==0){let wt=Jt.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,wt.__webglTexture,j)}Q=-1};function Pr(w){let q=Jt.get(w);return(q.__readFormat!==w.format||q.__readType!==w.type)&&(q.__readFormat=w.format,q.__readType=w.type,q.__formatReadable=Me.textureFormatReadable(w.format),q.__typeReadable=Me.textureTypeReadable(w.type)),q}this.readRenderTargetPixels=function(w,q,j,W,H,Ct,qt,wt=0){if(!(w&&w.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ut=Jt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&qt!==void 0&&(ut=ut[qt],Array.isArray(ut)&&(ut=ut[0])),ut){Pt.bindFramebuffer(k.FRAMEBUFFER,ut);try{let kt=w.textures[wt],ee=kt.format,me=kt.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+wt);let zt=Pr(kt);if(zt.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=w.width-W&&j>=0&&j<=w.height-H&&k.readPixels(q,j,W,H,yt.convert(ee),yt.convert(me),Ct)}finally{let kt=mt!==null?Jt.get(mt).__webglFramebuffer:null;Pt.bindFramebuffer(k.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(w,q,j,W,H,Ct,qt,wt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ut=Jt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&qt!==void 0&&(ut=ut[qt],Array.isArray(ut)&&(ut=ut[0])),ut)if(q>=0&&q<=w.width-W&&j>=0&&j<=w.height-H){Pt.bindFramebuffer(k.FRAMEBUFFER,ut);let kt=w.textures[wt],ee=kt.format,me=kt.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+wt);let zt=Pr(kt);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ge=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ge),k.bufferData(k.PIXEL_PACK_BUFFER,Ct.byteLength,k.STREAM_READ),k.readPixels(q,j,W,H,yt.convert(ee),yt.convert(me),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let s=mt!==null?Jt.get(mt).__webglFramebuffer:null;Pt.bindFramebuffer(k.FRAMEBUFFER,s);let o=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ru(k,o,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ge),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ct),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ge),k.deleteSync(o),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,q=null,j=0){let W=Math.pow(2,-j),H=Math.floor(w.image.width*W),Ct=Math.floor(w.image.height*W),qt=q!==null?q.x:0,wt=q!==null?q.y:0;Qt.setTexture2D(w,0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,qt,wt,H,Ct),Pt.unbindTexture()},this.copyTextureToTexture=function(w,q,j=null,W=null,H=0,Ct=0){let qt,wt,ut,kt,ee,me,zt,ge,s,o=w.isCompressedTexture?w.mipmaps[Ct]:w.image;if(j!==null)qt=j.max.x-j.min.x,wt=j.max.y-j.min.y,ut=j.isBox3?j.max.z-j.min.z:1,kt=j.min.x,ee=j.min.y,me=j.isBox3?j.min.z:0;else{let ft=Math.pow(2,-H);qt=Math.floor(o.width*ft),wt=Math.floor(o.height*ft),w.isDataArrayTexture?ut=o.depth:w.isData3DTexture?ut=Math.floor(o.depth*ft):ut=1,kt=0,ee=0,me=0}W!==null?(zt=W.x,ge=W.y,s=W.z):(zt=0,ge=0,s=0);let l=yt.convert(q.format),f=yt.convert(q.type),p;q.isData3DTexture?(Qt.setTexture3D(q,0),p=k.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Qt.setTexture2DArray(q,0),p=k.TEXTURE_2D_ARRAY):(Qt.setTexture2D(q,0),p=k.TEXTURE_2D),Pt.activeTexture(k.TEXTURE0),Pt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,q.flipY),Pt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Pt.pixelStorei(k.UNPACK_ALIGNMENT,q.unpackAlignment);let M=Pt.getParameter(k.UNPACK_ROW_LENGTH),A=Pt.getParameter(k.UNPACK_IMAGE_HEIGHT),F=Pt.getParameter(k.UNPACK_SKIP_PIXELS),D=Pt.getParameter(k.UNPACK_SKIP_ROWS),Z=Pt.getParameter(k.UNPACK_SKIP_IMAGES);Pt.pixelStorei(k.UNPACK_ROW_LENGTH,o.width),Pt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,o.height),Pt.pixelStorei(k.UNPACK_SKIP_PIXELS,kt),Pt.pixelStorei(k.UNPACK_SKIP_ROWS,ee),Pt.pixelStorei(k.UNPACK_SKIP_IMAGES,me);let dt=w.isDataArrayTexture||w.isData3DTexture,ot=q.isDataArrayTexture||q.isData3DTexture;if(w.isDepthTexture){let ft=Jt.get(w),Ft=Jt.get(q),jt=Jt.get(ft.__renderTarget),Gt=Jt.get(Ft.__renderTarget);Pt.bindFramebuffer(k.READ_FRAMEBUFFER,jt.__webglFramebuffer),Pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let ie=0;ie<ut;ie++)dt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Jt.get(w).__webglTexture,H,me+ie),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Jt.get(q).__webglTexture,Ct,s+ie)),k.blitFramebuffer(kt,ee,kt+qt,ee+wt,zt,ge,zt+qt,ge+wt,k.DEPTH_BUFFER_BIT,k.NEAREST);Pt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||Jt.has(w)){let ft=Jt.get(w),Ft=Jt.get(q);Pt.bindFramebuffer(k.READ_FRAMEBUFFER,z),Pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,$);for(let jt=0;jt<ut;jt++)dt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ft.__webglTexture,H,me+jt):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ft.__webglTexture,H),ot?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.__webglTexture,Ct,s+jt):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ft.__webglTexture,Ct),H!==0?k.blitFramebuffer(kt,ee,kt+qt,ee+wt,zt,ge,zt+qt,ge+wt,k.COLOR_BUFFER_BIT,k.NEAREST):ot?k.copyTexSubImage3D(p,Ct,zt,ge,s+jt,kt,ee,qt,wt):k.copyTexSubImage2D(p,Ct,zt,ge,kt,ee,qt,wt);Pt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ot?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(p,Ct,zt,ge,s,qt,wt,ut,l,f,o.data):q.isCompressedArrayTexture?k.compressedTexSubImage3D(p,Ct,zt,ge,s,qt,wt,ut,l,o.data):k.texSubImage3D(p,Ct,zt,ge,s,qt,wt,ut,l,f,o):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ct,zt,ge,qt,wt,l,f,o.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ct,zt,ge,o.width,o.height,l,o.data):k.texSubImage2D(k.TEXTURE_2D,Ct,zt,ge,qt,wt,l,f,o);Pt.pixelStorei(k.UNPACK_ROW_LENGTH,M),Pt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,A),Pt.pixelStorei(k.UNPACK_SKIP_PIXELS,F),Pt.pixelStorei(k.UNPACK_SKIP_ROWS,D),Pt.pixelStorei(k.UNPACK_SKIP_IMAGES,Z),Ct===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&k.generateMipmap(p),Pt.unbindTexture()},this.initRenderTarget=function(w){Jt.get(w).__webglFramebuffer===void 0&&Qt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Qt.setTextureCube(w,0):w.isData3DTexture?Qt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Qt.setTexture2DArray(w,0):Qt.setTexture2D(w,0),Pt.unbindTexture()},this.resetState=function(){nt=0,J=0,mt=null,Pt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var Ku={type:"change"},Ah={type:"start"},ju={type:"end"},Oa=new yn,$u=new ii,O_=Math.cos(70*hh.DEG2RAD),Ue=new G,$e=2*Math.PI,ve={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Eh=1e-6,Fa=class extends ar{constructor(t,e=null){super(t,e),this.state=ve.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ln.ROTATE,MIDDLE:ln.DOLLY,RIGHT:ln.PAN},this.touches={ONE:hn.ROTATE,TWO:hn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new ni,this._lastTargetPosition=new G,this._quat=new ni().setFromUnitVectors(t.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new os,this._sphericalDelta=new os,this._scale=1,this._panOffset=new G,this._rotateStart=new xt,this._rotateEnd=new xt,this._rotateDelta=new xt,this._panStart=new xt,this._panEnd=new xt,this._panDelta=new xt,this._dollyStart=new xt,this._dollyEnd=new xt,this._dollyDelta=new xt,this._dollyDirection=new G,this._mouse=new xt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=U_.bind(this),this._onPointerDown=F_.bind(this),this._onPointerUp=B_.bind(this),this._onContextMenu=X_.bind(this),this._onMouseWheel=k_.bind(this),this._onKeyDown=G_.bind(this),this._onTouchStart=V_.bind(this),this._onTouchMove=H_.bind(this),this._onMouseDown=q_.bind(this),this._onMouseMove=z_.bind(this),this._interceptControlDown=W_.bind(this),this._interceptControlUp=Y_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ve.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ku),this.update(),this.state=ve.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ue.copy(e).sub(this.target),Ue.applyQuaternion(this._quat),this._spherical.setFromVector3(Ue),this.autoRotate&&this.state===ve.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=$e:n>Math.PI&&(n-=$e),r<-Math.PI?r+=$e:r>Math.PI&&(r-=$e),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=h!=this._spherical.radius}if(Ue.setFromSpherical(this._spherical),Ue.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ue),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){let c=Ue.length();h=this._clampDistance(c*this._scale);let u=c-h;this.object.position.addScaledVector(this._dollyDirection,u),this.object.updateMatrixWorld(),a=!!u}else if(this.object.isOrthographicCamera){let c=new G(this._mouse.x,this._mouse.y,0);c.unproject(this.object);let u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=u!==this.object.zoom;let d=new G(this._mouse.x,this._mouse.y,0);d.unproject(this.object),this.object.position.sub(d).add(c),this.object.updateMatrixWorld(),h=Ue.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(Oa.origin.copy(this.object.position),Oa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Oa.direction))<O_?this.object.lookAt(this.target):($u.setFromNormalAndCoplanarPoint(this.object.up,this.target),Oa.intersectPlane($u,this.target))))}else if(this.object.isOrthographicCamera){let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Eh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Eh||this._lastTargetPosition.distanceToSquared(this.target)>Eh?(this.dispatchEvent(Ku),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?$e/60*this.autoRotateSpeed*t:$e/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ue.setFromMatrixColumn(e,0),Ue.multiplyScalar(-t),this._panOffset.add(Ue)}_panUp(t,e){this.screenSpacePanning===!0?Ue.setFromMatrixColumn(e,1):(Ue.setFromMatrixColumn(e,0),Ue.crossVectors(this.object.up,Ue)),Ue.multiplyScalar(t),this._panOffset.add(Ue)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Ue.copy(r).sub(this.target);let a=Ue.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/n.clientHeight,this.object.matrix),this._panUp(2*e*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=t-n.left,a=e-n.top,h=n.width,c=n.height;this._mouse.x=r/h*2-1,this._mouse.y=-(a/c)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft($e*this._rotateDelta.x/e.clientHeight),this._rotateUp($e*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp($e*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-$e*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft($e*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-$e*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,a=Math.sqrt(n*n+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),a=.5*(t.pageY+n.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft($e*this._rotateDelta.x/e.clientHeight),this._rotateUp($e*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,a=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let h=(t.pageX+e.x)*.5,c=(t.pageY+e.y)*.5;this._updateZoomParameters(h,c)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new xt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function F_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function U_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function B_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ju),this.state=ve.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function q_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ln.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ve.DOLLY;break;case ln.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ve.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ve.ROTATE}break;case ln.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ve.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ve.PAN}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(Ah)}function z_(i){switch(this.state){case ve.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ve.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function k_(i){this.enabled===!1||this.enableZoom===!1||this.state!==ve.NONE||(i.preventDefault(),this.dispatchEvent(Ah),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(ju))}function G_(i){this.enabled!==!1&&this._handleKeyDown(i)}function V_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case hn.ROTATE:if(this.enableRotate===!1){this.state=ve.NONE;break}this._handleTouchStartRotate(i),this.state=ve.TOUCH_ROTATE;break;case hn.PAN:if(this.enablePan===!1){this.state=ve.NONE;break}this._handleTouchStartPan(i),this.state=ve.TOUCH_PAN;break;default:this.state=ve.NONE}break;case 2:switch(this.touches.TWO){case hn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ve.TOUCH_DOLLY_PAN;break;case hn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ve.TOUCH_DOLLY_ROTATE;break;default:this.state=ve.NONE}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(Ah)}function H_(i){switch(this._trackPointer(i),this.state){case ve.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ve.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ve.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ve.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ve.NONE}}function X_(i){this.enabled!==!1&&i.preventDefault()}function W_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Y_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ua=class{parse(t,e={}){e=Object.assign({binary:!1},e);let n=e.binary,r=[],a=0;t.traverse(function(y){if(y.isMesh){let C=y.geometry,L=C.index,P=C.getAttribute("position");a+=L!==null?L.count/3:P.count/3,r.push({object3d:y,geometry:C})}});let h,c=80;if(n===!0){let y=a*2+a*3*4*4+80+4,C=new ArrayBuffer(y);h=new DataView(C),h.setUint32(c,a,!0),c+=4}else h="",h+=`solid exported
`;let u=new G,d=new G,m=new G,x=new G,g=new G,_=new G;for(let y=0,C=r.length;y<C;y++){let L=r[y].object3d,P=r[y].geometry,O=P.index,N=P.getAttribute("position");if(O!==null)for(let b=0;b<O.count;b+=3){let I=O.getX(b+0),X=O.getX(b+1),B=O.getX(b+2);S(I,X,B,N,L)}else for(let b=0;b<N.count;b+=3){let I=b+0,X=b+1,B=b+2;S(I,X,B,N,L)}}return n===!1&&(h+=`endsolid exported
`),h;function S(y,C,L,P,O){u.fromBufferAttribute(P,y),d.fromBufferAttribute(P,C),m.fromBufferAttribute(P,L),O.isSkinnedMesh===!0&&(O.applyBoneTransform(y,u),O.applyBoneTransform(C,d),O.applyBoneTransform(L,m)),u.applyMatrix4(O.matrixWorld),d.applyMatrix4(O.matrixWorld),m.applyMatrix4(O.matrixWorld),E(u,d,m),v(u),v(d),v(m),n===!0?(h.setUint16(c,0,!0),c+=2):(h+=`		endloop
`,h+=`	endfacet
`)}function E(y,C,L){x.subVectors(L,C),g.subVectors(y,C),x.cross(g).normalize(),_.copy(x).normalize(),n===!0?(h.setFloat32(c,_.x,!0),c+=4,h.setFloat32(c,_.y,!0),c+=4,h.setFloat32(c,_.z,!0),c+=4):(h+="	facet normal "+_.x+" "+_.y+" "+_.z+`
`,h+=`		outer loop
`)}function v(y){n===!0?(h.setFloat32(c,y.x,!0),c+=4,h.setFloat32(c,y.y,!0),c+=4,h.setFloat32(c,y.z,!0),c+=4):h+="			vertex "+y.x+" "+y.y+" "+y.z+`
`}}};var Ba=class extends Mn{constructor(t){super(t)}load(t,e,n,r){let a=this,h=new tr(this.manager);h.setPriority(this.priority),h.setCache(this.cache),h.setPath(this.path),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(t,function(c){let u=a.parse(JSON.parse(c));e&&e(u)},n,r)}parse(t){return new wh(t)}},wh=class{constructor(t){this.isFont=!0,this.type="Font",this.data=t}generateShapes(t,e=100,n="ltr"){let r=[],a=Z_(t,e,this.data,n);for(let h=0,c=a.length;h<c;h++)r.push(...a[h].toShapes());return r}};function Z_(i,t,e,n){let r=Array.from(i),a=t/e.resolution,h=(e.boundingBox.yMax-e.boundingBox.yMin+e.underlineThickness)*a,c=[],u=0,d=0;(n=="rtl"||n=="tb")&&r.reverse();for(let m=0;m<r.length;m++){let x=r[m];if(x===`
`)u=0,d-=h;else{let g=J_(x,a,u,d,e);n=="tb"?(u=0,d+=e.ascender*a):u+=g.offsetX,c.push(g.path)}}return c}function J_(i,t,e,n,r){let a=r.glyphs[i]||r.glyphs["?"];if(!a){console.error('THREE.Font: character "'+i+'" does not exists in font family '+r.familyName+".");return}let h=new or,c,u,d,m,x,g,_,S;if(a.o){let E=a._cachedOutline||(a._cachedOutline=a.o.split(" "));for(let v=0,y=E.length;v<y;)switch(E[v++]){case"m":c=E[v++]*t+e,u=E[v++]*t+n,h.moveTo(c,u);break;case"l":c=E[v++]*t+e,u=E[v++]*t+n,h.lineTo(c,u);break;case"q":d=E[v++]*t+e,m=E[v++]*t+n,x=E[v++]*t+e,g=E[v++]*t+n,h.quadraticCurveTo(x,g,d,m);break;case"b":d=E[v++]*t+e,m=E[v++]*t+n,x=E[v++]*t+e,g=E[v++]*t+n,_=E[v++]*t+e,S=E[v++]*t+n,h.bezierCurveTo(x,g,_,S,d,m);break}}return{offsetX:a.ha*t,path:h}}var ke=wf(Qu());var tf={glyphs:{\u03BF:{x_min:0,x_max:764,ha:863,o:"m 380 -25 q 105 87 211 -25 q 0 372 0 200 q 104 660 0 545 q 380 775 209 775 q 658 659 552 775 q 764 372 764 544 q 658 87 764 200 q 380 -25 552 -25 m 379 142 q 515 216 466 142 q 557 373 557 280 q 515 530 557 465 q 379 607 466 607 q 245 530 294 607 q 204 373 204 465 q 245 218 204 283 q 379 142 294 142 "},S:{x_min:0,x_max:826,ha:915,o:"m 826 306 q 701 55 826 148 q 423 -29 587 -29 q 138 60 255 -29 q 0 318 13 154 l 208 318 q 288 192 216 238 q 437 152 352 152 q 559 181 506 152 q 623 282 623 217 q 466 411 623 372 q 176 487 197 478 q 18 719 18 557 q 136 958 18 869 q 399 1040 244 1040 q 670 956 561 1040 q 791 713 791 864 l 591 713 q 526 826 583 786 q 393 866 469 866 q 277 838 326 866 q 218 742 218 804 q 374 617 218 655 q 667 542 646 552 q 826 306 826 471 "},"\xA6":{x_min:0,x_max:143,ha:240,o:"m 143 462 l 0 462 l 0 984 l 143 984 l 143 462 m 143 -242 l 0 -242 l 0 280 l 143 280 l 143 -242 "},"/":{x_min:196.109375,x_max:632.5625,ha:828,o:"m 632 1040 l 289 -128 l 196 -128 l 538 1040 l 632 1040 "},\u03A4:{x_min:-.609375,x_max:808,ha:878,o:"m 808 831 l 508 831 l 508 0 l 298 0 l 298 831 l 0 831 l 0 1013 l 808 1013 l 808 831 "},y:{x_min:0,x_max:738.890625,ha:828,o:"m 738 749 l 444 -107 q 361 -238 413 -199 q 213 -277 308 -277 q 156 -275 176 -277 q 120 -271 131 -271 l 120 -110 q 147 -113 134 -111 q 179 -116 161 -116 q 247 -91 226 -116 q 269 -17 269 -67 q 206 173 269 -4 q 84 515 162 301 q 0 749 41 632 l 218 749 l 376 207 l 529 749 l 738 749 "},\u03A0:{x_min:0,x_max:809,ha:922,o:"m 809 0 l 598 0 l 598 836 l 208 836 l 208 0 l 0 0 l 0 1012 l 809 1012 l 809 0 "},\u0390:{x_min:-162,x_max:364,ha:364,o:"m 364 810 l 235 810 l 235 952 l 364 952 l 364 810 m 301 1064 l 86 810 l -12 810 l 123 1064 l 301 1064 m -33 810 l -162 810 l -162 952 l -33 952 l -33 810 m 200 0 l 0 0 l 0 748 l 200 748 l 200 0 "},g:{x_min:0,x_max:724,ha:839,o:"m 724 48 q 637 -223 724 -142 q 357 -304 551 -304 q 140 -253 226 -304 q 23 -72 36 -192 l 243 -72 q 290 -127 255 -110 q 368 -144 324 -144 q 504 -82 470 -144 q 530 71 530 -38 l 530 105 q 441 25 496 51 q 319 0 386 0 q 79 115 166 0 q 0 377 0 219 q 77 647 0 534 q 317 775 166 775 q 534 656 456 775 l 534 748 l 724 748 l 724 48 m 368 167 q 492 237 447 167 q 530 382 530 297 q 490 529 530 466 q 364 603 444 603 q 240 532 284 603 q 201 386 201 471 q 240 239 201 300 q 368 167 286 167 "},"\xB2":{x_min:0,x_max:463,ha:560,o:"m 463 791 q 365 627 463 706 q 151 483 258 555 l 455 483 l 455 382 l 0 382 q 84 565 0 488 q 244 672 97 576 q 331 784 331 727 q 299 850 331 824 q 228 876 268 876 q 159 848 187 876 q 132 762 132 820 l 10 762 q 78 924 10 866 q 228 976 137 976 q 392 925 322 976 q 463 791 463 874 "},"\u2013":{x_min:0,x_max:704.171875,ha:801,o:"m 704 297 l 0 297 l 0 450 l 704 450 l 704 297 "},\u039A:{x_min:0,x_max:899.671875,ha:969,o:"m 899 0 l 646 0 l 316 462 l 208 355 l 208 0 l 0 0 l 0 1013 l 208 1013 l 208 596 l 603 1013 l 863 1013 l 460 603 l 899 0 "},\u0192:{x_min:-46,x_max:440,ha:525,o:"m 440 609 l 316 609 l 149 -277 l -46 -277 l 121 609 l 14 609 l 14 749 l 121 749 q 159 949 121 894 q 344 1019 208 1019 l 440 1015 l 440 855 l 377 855 q 326 841 338 855 q 314 797 314 827 q 314 773 314 786 q 314 749 314 761 l 440 749 l 440 609 "},e:{x_min:0,x_max:708,ha:808,o:"m 708 321 l 207 321 q 254 186 207 236 q 362 141 298 141 q 501 227 453 141 l 700 227 q 566 36 662 104 q 362 -26 477 -26 q 112 72 213 -26 q 0 369 0 182 q 95 683 0 573 q 358 793 191 793 q 619 677 531 793 q 708 321 708 561 m 501 453 q 460 571 501 531 q 353 612 420 612 q 247 570 287 612 q 207 453 207 529 l 501 453 "},\u03CC:{x_min:0,x_max:764,ha:863,o:"m 380 -25 q 105 87 211 -25 q 0 372 0 200 q 104 660 0 545 q 380 775 209 775 q 658 659 552 775 q 764 372 764 544 q 658 87 764 200 q 380 -25 552 -25 m 379 142 q 515 216 466 142 q 557 373 557 280 q 515 530 557 465 q 379 607 466 607 q 245 530 294 607 q 204 373 204 465 q 245 218 204 283 q 379 142 294 142 m 593 1039 l 391 823 l 293 823 l 415 1039 l 593 1039 "},J:{x_min:0,x_max:649,ha:760,o:"m 649 294 q 573 48 649 125 q 327 -29 497 -29 q 61 82 136 -29 q 0 375 0 173 l 200 375 l 199 309 q 219 194 199 230 q 321 145 249 145 q 418 193 390 145 q 441 307 441 232 l 441 1013 l 649 1013 l 649 294 "},"\xBB":{x_min:-.234375,x_max:526,ha:624,o:"m 526 286 l 297 87 l 296 250 l 437 373 l 297 495 l 297 660 l 526 461 l 526 286 m 229 286 l 0 87 l 0 250 l 140 373 l 0 495 l 0 660 l 229 461 l 229 286 "},"\xA9":{x_min:3,x_max:1007,ha:1104,o:"m 507 -6 q 129 153 269 -6 q 3 506 3 298 q 127 857 3 713 q 502 1017 266 1017 q 880 855 740 1017 q 1007 502 1007 711 q 882 152 1007 295 q 507 -6 743 -6 m 502 934 q 184 800 302 934 q 79 505 79 680 q 184 210 79 331 q 501 76 302 76 q 819 210 701 76 q 925 507 925 331 q 820 800 925 682 q 502 934 704 934 m 758 410 q 676 255 748 313 q 506 197 605 197 q 298 291 374 197 q 229 499 229 377 q 297 713 229 624 q 494 811 372 811 q 666 760 593 811 q 752 616 739 710 l 621 616 q 587 688 621 658 q 509 719 554 719 q 404 658 441 719 q 368 511 368 598 q 403 362 368 427 q 498 298 438 298 q 624 410 606 298 l 758 410 "},\u03CE:{x_min:0,x_max:945,ha:1051,o:"m 566 528 l 372 528 l 372 323 q 372 298 372 311 q 373 271 372 285 q 360 183 373 211 q 292 142 342 142 q 219 222 243 142 q 203 365 203 279 q 241 565 203 461 q 334 748 273 650 l 130 748 q 36 552 68 650 q 0 337 0 444 q 69 96 0 204 q 276 -29 149 -29 q 390 0 337 -29 q 470 78 444 28 q 551 0 495 30 q 668 -29 608 -29 q 874 96 793 -29 q 945 337 945 205 q 910 547 945 444 q 814 748 876 650 l 610 748 q 703 565 671 650 q 742 365 742 462 q 718 189 742 237 q 651 142 694 142 q 577 190 597 142 q 565 289 565 221 l 565 323 l 566 528 m 718 1039 l 516 823 l 417 823 l 540 1039 l 718 1039 "},"^":{x_min:197.21875,x_max:630.5625,ha:828,o:"m 630 836 l 536 836 l 413 987 l 294 836 l 197 836 l 331 1090 l 493 1090 l 630 836 "},"\xAB":{x_min:0,x_max:526.546875,ha:624,o:"m 526 87 l 297 286 l 297 461 l 526 660 l 526 495 l 385 373 l 526 250 l 526 87 m 229 87 l 0 286 l 0 461 l 229 660 l 229 495 l 88 373 l 229 250 l 229 87 "},D:{x_min:0,x_max:864,ha:968,o:"m 400 1013 q 736 874 608 1013 q 864 523 864 735 q 717 146 864 293 q 340 0 570 0 l 0 0 l 0 1013 l 400 1013 m 398 837 l 206 837 l 206 182 l 372 182 q 584 276 507 182 q 657 504 657 365 q 594 727 657 632 q 398 837 522 837 "},"\u2219":{x_min:0,x_max:207,ha:304,o:"m 207 528 l 0 528 l 0 735 l 207 735 l 207 528 "},\u00FF:{x_min:0,x_max:47,ha:125,o:"m 47 3 q 37 -7 47 -7 q 28 0 30 -7 q 39 -4 32 -4 q 45 3 45 -1 l 37 0 q 28 9 28 0 q 39 19 28 19 l 47 16 l 47 19 l 47 3 m 37 1 q 44 8 44 1 q 37 16 44 16 q 30 8 30 16 q 37 1 30 1 m 26 1 l 23 22 l 14 0 l 3 22 l 3 3 l 0 25 l 13 1 l 22 25 l 26 1 "},w:{x_min:0,x_max:1056.953125,ha:1150,o:"m 1056 749 l 848 0 l 647 0 l 527 536 l 412 0 l 211 0 l 0 749 l 202 749 l 325 226 l 429 748 l 633 748 l 740 229 l 864 749 l 1056 749 "},$:{x_min:0,x_max:704,ha:800,o:"m 682 693 l 495 693 q 468 782 491 749 q 391 831 441 824 l 391 579 q 633 462 562 534 q 704 259 704 389 q 616 57 704 136 q 391 -22 528 -22 l 391 -156 l 308 -156 l 308 -22 q 76 69 152 -7 q 0 300 0 147 l 183 300 q 215 191 190 230 q 308 128 245 143 l 308 414 q 84 505 157 432 q 12 700 12 578 q 89 902 12 824 q 308 981 166 981 l 308 1069 l 391 1069 l 391 981 q 595 905 521 981 q 682 693 670 829 m 308 599 l 308 831 q 228 796 256 831 q 200 712 200 762 q 225 642 200 668 q 308 599 251 617 m 391 128 q 476 174 449 140 q 504 258 504 207 q 391 388 504 354 l 391 128 "},"\\":{x_min:-.03125,x_max:434.765625,ha:532,o:"m 434 -128 l 341 -128 l 0 1039 l 91 1040 l 434 -128 "},\u00B5:{x_min:0,x_max:647,ha:754,o:"m 647 0 l 478 0 l 478 68 q 412 9 448 30 q 330 -11 375 -11 q 261 3 296 -11 q 199 43 226 18 l 199 -277 l 0 -277 l 0 749 l 199 749 l 199 358 q 216 221 199 267 q 322 151 244 151 q 435 240 410 151 q 448 401 448 283 l 448 749 l 647 749 l 647 0 "},\u0399:{x_min:42,x_max:250,ha:413,o:"m 250 0 l 42 0 l 42 1013 l 250 1013 l 250 0 "},\u038E:{x_min:0,x_max:1211.15625,ha:1289,o:"m 1211 1012 l 907 376 l 907 0 l 697 0 l 697 376 l 374 1012 l 583 1012 l 802 576 l 1001 1012 l 1211 1012 m 313 1035 l 98 780 l 0 780 l 136 1035 l 313 1035 "},"\u2019":{x_min:0,x_max:192,ha:289,o:"m 192 834 q 137 692 192 751 q 0 626 83 634 l 0 697 q 101 831 101 723 l 0 831 l 0 1013 l 192 1013 l 192 834 "},\u039D:{x_min:0,x_max:833,ha:946,o:"m 833 0 l 617 0 l 206 696 l 206 0 l 0 0 l 0 1013 l 216 1013 l 629 315 l 629 1013 l 833 1013 l 833 0 "},"-":{x_min:27.78125,x_max:413.890625,ha:525,o:"m 413 279 l 27 279 l 27 468 l 413 468 l 413 279 "},Q:{x_min:0,x_max:995.59375,ha:1096,o:"m 995 49 l 885 -70 l 762 42 q 641 -12 709 4 q 497 -29 572 -29 q 135 123 271 -29 q 0 504 0 276 q 131 881 0 731 q 497 1040 270 1040 q 859 883 719 1040 q 994 506 994 731 q 966 321 994 413 q 884 152 938 229 l 995 49 m 730 299 q 767 395 755 344 q 779 504 779 446 q 713 743 779 644 q 505 857 638 857 q 284 745 366 857 q 210 501 210 644 q 279 265 210 361 q 492 157 357 157 q 615 181 557 157 l 508 287 l 620 405 l 730 299 "},\u03C2:{x_min:0,x_max:731.78125,ha:768,o:"m 731 448 l 547 448 q 485 571 531 533 q 369 610 440 610 q 245 537 292 610 q 204 394 204 473 q 322 186 204 238 q 540 133 430 159 q 659 -15 659 98 q 643 -141 659 -80 q 595 -278 627 -202 l 423 -278 q 458 -186 448 -215 q 474 -88 474 -133 q 352 0 474 -27 q 123 80 181 38 q 0 382 0 170 q 98 660 0 549 q 367 777 202 777 q 622 683 513 777 q 731 448 731 589 "},M:{x_min:0,x_max:1019,ha:1135,o:"m 1019 0 l 823 0 l 823 819 l 618 0 l 402 0 l 194 818 l 194 0 l 0 0 l 0 1013 l 309 1012 l 510 241 l 707 1013 l 1019 1013 l 1019 0 "},\u03A8:{x_min:0,x_max:995,ha:1085,o:"m 995 698 q 924 340 995 437 q 590 200 841 227 l 590 0 l 404 0 l 404 200 q 70 340 152 227 q 0 698 0 437 l 0 1013 l 188 1013 l 188 694 q 212 472 188 525 q 404 383 254 383 l 404 1013 l 590 1013 l 590 383 q 781 472 740 383 q 807 694 807 525 l 807 1013 l 995 1013 l 995 698 "},C:{x_min:0,x_max:970.828125,ha:1043,o:"m 970 345 q 802 70 933 169 q 490 -29 672 -29 q 130 130 268 -29 q 0 506 0 281 q 134 885 0 737 q 502 1040 275 1040 q 802 939 668 1040 q 965 679 936 838 l 745 679 q 649 809 716 761 q 495 857 582 857 q 283 747 361 857 q 214 508 214 648 q 282 267 214 367 q 493 154 359 154 q 651 204 584 154 q 752 345 718 255 l 970 345 "},"!":{x_min:0,x_max:204,ha:307,o:"m 204 739 q 182 515 204 686 q 152 282 167 398 l 52 282 q 13 589 27 473 q 0 739 0 704 l 0 1013 l 204 1013 l 204 739 m 204 0 l 0 0 l 0 203 l 204 203 l 204 0 "},"{":{x_min:0,x_max:501.390625,ha:599,o:"m 501 -285 q 229 -209 301 -285 q 176 -35 176 -155 q 182 47 176 -8 q 189 126 189 103 q 156 245 189 209 q 0 294 112 294 l 0 438 q 154 485 111 438 q 189 603 189 522 q 186 666 189 636 q 176 783 176 772 q 231 945 176 894 q 501 1015 306 1015 l 501 872 q 370 833 408 872 q 340 737 340 801 q 342 677 340 705 q 353 569 353 579 q 326 451 353 496 q 207 366 291 393 q 327 289 294 346 q 353 164 353 246 q 348 79 353 132 q 344 17 344 26 q 372 -95 344 -58 q 501 -141 408 -141 l 501 -285 "},X:{x_min:0,x_max:894.453125,ha:999,o:"m 894 0 l 654 0 l 445 351 l 238 0 l 0 0 l 316 516 l 0 1013 l 238 1013 l 445 659 l 652 1013 l 894 1013 l 577 519 l 894 0 "},"#":{x_min:0,x_max:1019.453125,ha:1117,o:"m 1019 722 l 969 582 l 776 581 l 717 417 l 919 417 l 868 279 l 668 278 l 566 -6 l 413 -5 l 516 279 l 348 279 l 247 -6 l 94 -6 l 196 278 l 0 279 l 49 417 l 245 417 l 304 581 l 98 582 l 150 722 l 354 721 l 455 1006 l 606 1006 l 507 721 l 673 722 l 776 1006 l 927 1006 l 826 721 l 1019 722 m 627 581 l 454 581 l 394 417 l 567 417 l 627 581 "},\u03B9:{x_min:42,x_max:242,ha:389,o:"m 242 0 l 42 0 l 42 749 l 242 749 l 242 0 "},\u0386:{x_min:0,x_max:995.828125,ha:1072,o:"m 313 1035 l 98 780 l 0 780 l 136 1035 l 313 1035 m 995 0 l 776 0 l 708 208 l 315 208 l 247 0 l 29 0 l 390 1012 l 629 1012 l 995 0 m 652 376 l 509 809 l 369 376 l 652 376 "},")":{x_min:0,x_max:389,ha:486,o:"m 389 357 q 319 14 389 187 q 145 -293 259 -134 l 0 -293 q 139 22 90 -142 q 189 358 189 187 q 139 689 189 525 q 0 1013 90 853 l 145 1013 q 319 703 258 857 q 389 357 389 528 "},\u03B5:{x_min:16.671875,x_max:652.78125,ha:742,o:"m 652 259 q 565 49 652 123 q 340 -25 479 -25 q 102 39 188 -25 q 16 197 16 104 q 45 299 16 249 q 134 390 75 348 q 58 456 86 419 q 25 552 25 502 q 120 717 25 653 q 322 776 208 776 q 537 710 456 776 q 625 508 625 639 l 445 508 q 415 585 445 563 q 327 608 386 608 q 254 590 293 608 q 215 544 215 573 q 252 469 215 490 q 336 453 280 453 q 369 455 347 453 q 400 456 391 456 l 400 308 l 329 308 q 247 291 280 308 q 204 223 204 269 q 255 154 204 172 q 345 143 286 143 q 426 174 398 143 q 454 259 454 206 l 652 259 "},\u0394:{x_min:0,x_max:981.953125,ha:1057,o:"m 981 0 l 0 0 l 386 1013 l 594 1013 l 981 0 m 715 175 l 490 765 l 266 175 l 715 175 "},"}":{x_min:0,x_max:500,ha:597,o:"m 500 294 q 348 246 390 294 q 315 128 315 209 q 320 42 315 101 q 326 -48 326 -17 q 270 -214 326 -161 q 0 -285 196 -285 l 0 -141 q 126 -97 90 -141 q 154 8 154 -64 q 150 91 154 37 q 146 157 146 145 q 172 281 146 235 q 294 366 206 339 q 173 451 208 390 q 146 576 146 500 q 150 655 146 603 q 154 731 154 708 q 126 831 154 799 q 0 872 90 872 l 0 1015 q 270 944 196 1015 q 326 777 326 891 q 322 707 326 747 q 313 593 313 612 q 347 482 313 518 q 500 438 390 438 l 500 294 "},"\u2030":{x_min:0,x_max:1681,ha:1775,o:"m 861 484 q 1048 404 979 484 q 1111 228 1111 332 q 1048 51 1111 123 q 859 -29 979 -29 q 672 50 740 -29 q 610 227 610 122 q 672 403 610 331 q 861 484 741 484 m 861 120 q 939 151 911 120 q 967 226 967 183 q 942 299 967 270 q 861 333 912 333 q 783 301 811 333 q 756 226 756 269 q 783 151 756 182 q 861 120 810 120 m 904 984 l 316 -28 l 205 -29 l 793 983 l 904 984 m 250 984 q 436 904 366 984 q 499 730 499 832 q 436 552 499 626 q 248 472 366 472 q 62 552 132 472 q 0 728 0 624 q 62 903 0 831 q 250 984 132 984 m 249 835 q 169 801 198 835 q 140 725 140 768 q 167 652 140 683 q 247 621 195 621 q 327 654 298 621 q 357 730 357 687 q 329 803 357 772 q 249 835 301 835 m 1430 484 q 1618 404 1548 484 q 1681 228 1681 332 q 1618 51 1681 123 q 1429 -29 1548 -29 q 1241 50 1309 -29 q 1179 227 1179 122 q 1241 403 1179 331 q 1430 484 1311 484 m 1431 120 q 1509 151 1481 120 q 1537 226 1537 183 q 1511 299 1537 270 q 1431 333 1482 333 q 1352 301 1380 333 q 1325 226 1325 269 q 1352 151 1325 182 q 1431 120 1379 120 "},a:{x_min:0,x_max:700,ha:786,o:"m 700 0 l 488 0 q 465 93 469 45 q 365 5 427 37 q 233 -26 303 -26 q 65 37 130 -26 q 0 205 0 101 q 120 409 0 355 q 343 452 168 431 q 465 522 465 468 q 424 588 465 565 q 337 611 384 611 q 250 581 285 611 q 215 503 215 552 l 26 503 q 113 707 26 633 q 328 775 194 775 q 538 723 444 775 q 657 554 657 659 l 657 137 q 666 73 657 101 q 700 33 675 45 l 700 0 m 465 297 l 465 367 q 299 322 358 340 q 193 217 193 287 q 223 150 193 174 q 298 127 254 127 q 417 175 370 127 q 465 297 465 224 "},"\u2014":{x_min:0,x_max:941.671875,ha:1039,o:"m 941 297 l 0 297 l 0 450 l 941 450 l 941 297 "},"=":{x_min:29.171875,x_max:798.609375,ha:828,o:"m 798 502 l 29 502 l 29 635 l 798 635 l 798 502 m 798 204 l 29 204 l 29 339 l 798 339 l 798 204 "},N:{x_min:0,x_max:833,ha:949,o:"m 833 0 l 617 0 l 206 695 l 206 0 l 0 0 l 0 1013 l 216 1013 l 629 315 l 629 1013 l 833 1013 l 833 0 "},\u03C1:{x_min:0,x_max:722,ha:810,o:"m 364 -17 q 271 0 313 -17 q 194 48 230 16 l 194 -278 l 0 -278 l 0 370 q 87 656 0 548 q 358 775 183 775 q 626 655 524 775 q 722 372 722 541 q 621 95 722 208 q 364 -17 520 -17 m 360 607 q 237 529 280 607 q 201 377 201 463 q 234 229 201 292 q 355 147 277 147 q 467 210 419 147 q 515 374 515 273 q 471 537 515 468 q 360 607 428 607 "},"2":{x_min:64,x_max:764,ha:828,o:"m 764 685 q 675 452 764 541 q 484 325 637 415 q 307 168 357 250 l 754 168 l 754 0 l 64 0 q 193 301 64 175 q 433 480 202 311 q 564 673 564 576 q 519 780 564 737 q 416 824 475 824 q 318 780 358 824 q 262 633 270 730 l 80 633 q 184 903 80 807 q 415 988 276 988 q 654 907 552 988 q 764 685 764 819 "},"\xAF":{x_min:0,x_max:775,ha:771,o:"m 775 958 l 0 958 l 0 1111 l 775 1111 l 775 958 "},Z:{x_min:0,x_max:804.171875,ha:906,o:"m 804 836 l 251 182 l 793 182 l 793 0 l 0 0 l 0 176 l 551 830 l 11 830 l 11 1013 l 804 1013 l 804 836 "},u:{x_min:0,x_max:668,ha:782,o:"m 668 0 l 474 0 l 474 89 q 363 9 425 37 q 233 -19 301 -19 q 61 53 123 -19 q 0 239 0 126 l 0 749 l 199 749 l 199 296 q 225 193 199 233 q 316 146 257 146 q 424 193 380 146 q 469 304 469 240 l 469 749 l 668 749 l 668 0 "},k:{x_min:0,x_max:688.890625,ha:771,o:"m 688 0 l 450 0 l 270 316 l 196 237 l 196 0 l 0 0 l 0 1013 l 196 1013 l 196 483 l 433 748 l 675 748 l 413 469 l 688 0 "},\u0397:{x_min:0,x_max:837,ha:950,o:"m 837 0 l 627 0 l 627 450 l 210 450 l 210 0 l 0 0 l 0 1013 l 210 1013 l 210 635 l 627 635 l 627 1013 l 837 1013 l 837 0 "},\u0391:{x_min:0,x_max:966.671875,ha:1043,o:"m 966 0 l 747 0 l 679 208 l 286 208 l 218 0 l 0 0 l 361 1013 l 600 1013 l 966 0 m 623 376 l 480 809 l 340 376 l 623 376 "},s:{x_min:0,x_max:681,ha:775,o:"m 681 229 q 568 33 681 105 q 340 -29 471 -29 q 107 39 202 -29 q 0 245 0 114 l 201 245 q 252 155 201 189 q 358 128 295 128 q 436 144 401 128 q 482 205 482 166 q 363 284 482 255 q 143 348 181 329 q 25 533 25 408 q 129 716 25 647 q 340 778 220 778 q 554 710 465 778 q 658 522 643 643 l 463 522 q 419 596 458 570 q 327 622 380 622 q 255 606 290 622 q 221 556 221 590 q 339 473 221 506 q 561 404 528 420 q 681 229 681 344 "},B:{x_min:0,x_max:835,ha:938,o:"m 674 547 q 791 450 747 518 q 835 304 835 383 q 718 75 835 158 q 461 0 612 0 l 0 0 l 0 1013 l 477 1013 q 697 951 609 1013 q 797 754 797 880 q 765 630 797 686 q 674 547 734 575 m 438 621 q 538 646 495 621 q 590 730 590 676 q 537 814 590 785 q 436 838 494 838 l 199 838 l 199 621 l 438 621 m 445 182 q 561 211 513 182 q 618 311 618 247 q 565 410 618 375 q 444 446 512 446 l 199 446 l 199 182 l 445 182 "},"\u2026":{x_min:0,x_max:819,ha:963,o:"m 206 0 l 0 0 l 0 207 l 206 207 l 206 0 m 512 0 l 306 0 l 306 207 l 512 207 l 512 0 m 819 0 l 613 0 l 613 207 l 819 207 l 819 0 "},"?":{x_min:1,x_max:687,ha:785,o:"m 687 734 q 621 563 687 634 q 501 454 560 508 q 436 293 436 386 l 251 293 l 251 391 q 363 557 251 462 q 476 724 476 653 q 432 827 476 788 q 332 866 389 866 q 238 827 275 866 q 195 699 195 781 l 1 699 q 110 955 1 861 q 352 1040 210 1040 q 582 963 489 1040 q 687 734 687 878 m 446 0 l 243 0 l 243 203 l 446 203 l 446 0 "},H:{x_min:0,x_max:838,ha:953,o:"m 838 0 l 628 0 l 628 450 l 210 450 l 210 0 l 0 0 l 0 1013 l 210 1013 l 210 635 l 628 635 l 628 1013 l 838 1013 l 838 0 "},\u03BD:{x_min:0,x_max:740.28125,ha:828,o:"m 740 749 l 473 0 l 266 0 l 0 749 l 222 749 l 373 211 l 529 749 l 740 749 "},c:{x_min:0,x_max:751.390625,ha:828,o:"m 751 282 q 625 58 725 142 q 384 -26 526 -26 q 107 84 215 -26 q 0 366 0 195 q 98 651 0 536 q 370 774 204 774 q 616 700 518 774 q 751 486 715 626 l 536 486 q 477 570 516 538 q 380 607 434 607 q 248 533 298 607 q 204 378 204 466 q 242 219 204 285 q 377 139 290 139 q 483 179 438 139 q 543 282 527 220 l 751 282 "},"\xB6":{x_min:0,x_max:566.671875,ha:678,o:"m 21 892 l 52 892 l 98 761 l 145 892 l 176 892 l 178 741 l 157 741 l 157 867 l 108 741 l 88 741 l 40 871 l 40 741 l 21 741 l 21 892 m 308 854 l 308 731 q 252 691 308 691 q 227 691 240 691 q 207 696 213 695 l 207 712 l 253 706 q 288 733 288 706 l 288 763 q 244 741 279 741 q 193 797 193 741 q 261 860 193 860 q 287 860 273 860 q 308 854 302 855 m 288 842 l 263 843 q 213 796 213 843 q 248 756 213 756 q 288 796 288 756 l 288 842 m 566 988 l 502 988 l 502 -1 l 439 -1 l 439 988 l 317 988 l 317 -1 l 252 -1 l 252 602 q 81 653 155 602 q 0 805 0 711 q 101 989 0 918 q 309 1053 194 1053 l 566 1053 l 566 988 "},\u03B2:{x_min:0,x_max:703,ha:789,o:"m 510 539 q 651 429 600 501 q 703 262 703 357 q 617 53 703 136 q 404 -29 532 -29 q 199 51 279 -29 l 199 -278 l 0 -278 l 0 627 q 77 911 0 812 q 343 1021 163 1021 q 551 957 464 1021 q 649 769 649 886 q 613 638 649 697 q 510 539 577 579 m 344 136 q 452 181 408 136 q 497 291 497 227 q 435 409 497 369 q 299 444 381 444 l 299 600 q 407 634 363 600 q 452 731 452 669 q 417 820 452 784 q 329 857 382 857 q 217 775 246 857 q 199 622 199 725 l 199 393 q 221 226 199 284 q 344 136 254 136 "},\u039C:{x_min:0,x_max:1019,ha:1132,o:"m 1019 0 l 823 0 l 823 818 l 617 0 l 402 0 l 194 818 l 194 0 l 0 0 l 0 1013 l 309 1013 l 509 241 l 708 1013 l 1019 1013 l 1019 0 "},\u038C:{x_min:.15625,x_max:1174,ha:1271,o:"m 676 -29 q 312 127 451 -29 q 179 505 179 277 q 311 883 179 733 q 676 1040 449 1040 q 1040 883 901 1040 q 1174 505 1174 733 q 1041 127 1174 277 q 676 -29 903 -29 m 676 154 q 890 266 811 154 q 961 506 961 366 q 891 745 961 648 q 676 857 812 857 q 462 747 541 857 q 392 506 392 648 q 461 266 392 365 q 676 154 540 154 m 314 1034 l 98 779 l 0 779 l 136 1034 l 314 1034 "},\u0389:{x_min:0,x_max:1248,ha:1361,o:"m 1248 0 l 1038 0 l 1038 450 l 621 450 l 621 0 l 411 0 l 411 1012 l 621 1012 l 621 635 l 1038 635 l 1038 1012 l 1248 1012 l 1248 0 m 313 1035 l 98 780 l 0 780 l 136 1035 l 313 1035 "},"\u2022":{x_min:-27.78125,x_max:691.671875,ha:775,o:"m 691 508 q 588 252 691 358 q 331 147 486 147 q 77 251 183 147 q -27 508 -27 355 q 75 761 -27 655 q 331 868 179 868 q 585 763 479 868 q 691 508 691 658 "},"\xA5":{x_min:0,x_max:836,ha:931,o:"m 195 625 l 0 1013 l 208 1013 l 427 576 l 626 1013 l 836 1013 l 650 625 l 777 625 l 777 472 l 578 472 l 538 389 l 777 389 l 777 236 l 532 236 l 532 0 l 322 0 l 322 236 l 79 236 l 79 389 l 315 389 l 273 472 l 79 472 l 79 625 l 195 625 "},"(":{x_min:0,x_max:388.890625,ha:486,o:"m 388 -293 l 243 -293 q 70 14 130 -134 q 0 357 0 189 q 69 703 0 526 q 243 1013 129 856 l 388 1013 q 248 695 297 860 q 200 358 200 530 q 248 24 200 187 q 388 -293 297 -138 "},U:{x_min:0,x_max:813,ha:926,o:"m 813 362 q 697 79 813 187 q 405 -29 582 -29 q 114 78 229 -29 q 0 362 0 186 l 0 1013 l 210 1013 l 210 387 q 260 226 210 291 q 408 154 315 154 q 554 226 500 154 q 603 387 603 291 l 603 1013 l 813 1013 l 813 362 "},\u03B3:{x_min:.0625,x_max:729.234375,ha:815,o:"m 729 749 l 457 37 l 457 -278 l 257 -278 l 257 37 q 218 155 243 95 q 170 275 194 215 l 0 749 l 207 749 l 363 284 l 522 749 l 729 749 "},\u03B1:{x_min:-1,x_max:722,ha:835,o:"m 722 0 l 531 0 l 530 101 q 433 8 491 41 q 304 -25 375 -25 q 72 104 157 -25 q -1 372 -1 216 q 72 643 -1 530 q 308 775 158 775 q 433 744 375 775 q 528 656 491 713 l 528 749 l 722 749 l 722 0 m 361 601 q 233 527 277 601 q 196 375 196 464 q 232 224 196 288 q 358 144 277 144 q 487 217 441 144 q 528 370 528 281 q 489 523 528 457 q 361 601 443 601 "},F:{x_min:0,x_max:706.953125,ha:778,o:"m 706 837 l 206 837 l 206 606 l 645 606 l 645 431 l 206 431 l 206 0 l 0 0 l 0 1013 l 706 1013 l 706 837 "},"\xAD":{x_min:0,x_max:704.171875,ha:801,o:"m 704 297 l 0 297 l 0 450 l 704 450 l 704 297 "},":":{x_min:0,x_max:207,ha:304,o:"m 207 528 l 0 528 l 0 735 l 207 735 l 207 528 m 207 0 l 0 0 l 0 207 l 207 207 l 207 0 "},\u03A7:{x_min:0,x_max:894.453125,ha:978,o:"m 894 0 l 654 0 l 445 351 l 238 0 l 0 0 l 316 516 l 0 1013 l 238 1013 l 445 660 l 652 1013 l 894 1013 l 577 519 l 894 0 "},"*":{x_min:115,x_max:713,ha:828,o:"m 713 740 l 518 688 l 651 525 l 531 438 l 412 612 l 290 439 l 173 523 l 308 688 l 115 741 l 159 880 l 342 816 l 343 1013 l 482 1013 l 481 816 l 664 880 l 713 740 "},"\u2020":{x_min:0,x_max:809,ha:894,o:"m 509 804 l 809 804 l 809 621 l 509 621 l 509 0 l 299 0 l 299 621 l 0 621 l 0 804 l 299 804 l 299 1011 l 509 1011 l 509 804 "},"\xB0":{x_min:-1,x_max:363,ha:460,o:"m 181 808 q 46 862 94 808 q -1 992 -1 917 q 44 1118 -1 1066 q 181 1175 96 1175 q 317 1118 265 1175 q 363 991 363 1066 q 315 862 363 917 q 181 808 267 808 m 181 908 q 240 933 218 908 q 263 992 263 958 q 242 1051 263 1027 q 181 1075 221 1075 q 120 1050 142 1075 q 99 991 99 1026 q 120 933 99 958 q 181 908 142 908 "},V:{x_min:0,x_max:895.828125,ha:997,o:"m 895 1013 l 550 0 l 347 0 l 0 1013 l 231 1013 l 447 256 l 666 1013 l 895 1013 "},\u039E:{x_min:0,x_max:751.390625,ha:800,o:"m 733 826 l 5 826 l 5 1012 l 733 1012 l 733 826 m 681 432 l 65 432 l 65 617 l 681 617 l 681 432 m 751 0 l 0 0 l 0 183 l 751 183 l 751 0 "},"\xA0":{x_min:0,x_max:0,ha:853},\u03AB:{x_min:-.21875,x_max:836.171875,ha:914,o:"m 610 1046 l 454 1046 l 454 1215 l 610 1215 l 610 1046 m 369 1046 l 212 1046 l 212 1215 l 369 1215 l 369 1046 m 836 1012 l 532 376 l 532 0 l 322 0 l 322 376 l 0 1012 l 208 1012 l 427 576 l 626 1012 l 836 1012 "},"0":{x_min:51,x_max:779,ha:828,o:"m 415 -26 q 142 129 242 -26 q 51 476 51 271 q 141 825 51 683 q 415 984 242 984 q 687 825 585 984 q 779 476 779 682 q 688 131 779 271 q 415 -26 587 -26 m 415 137 q 529 242 485 137 q 568 477 568 338 q 530 713 568 619 q 415 821 488 821 q 303 718 344 821 q 262 477 262 616 q 301 237 262 337 q 415 137 341 137 "},"\u201D":{x_min:0,x_max:469,ha:567,o:"m 192 834 q 137 692 192 751 q 0 626 83 634 l 0 697 q 101 831 101 723 l 0 831 l 0 1013 l 192 1013 l 192 834 m 469 834 q 414 692 469 751 q 277 626 360 634 l 277 697 q 379 831 379 723 l 277 831 l 277 1013 l 469 1013 l 469 834 "},"@":{x_min:0,x_max:1276,ha:1374,o:"m 1115 -52 q 895 -170 1015 -130 q 647 -211 776 -211 q 158 -34 334 -211 q 0 360 0 123 q 179 810 0 621 q 698 1019 377 1019 q 1138 859 981 1019 q 1276 514 1276 720 q 1173 210 1276 335 q 884 75 1062 75 q 784 90 810 75 q 737 186 749 112 q 647 104 698 133 q 532 75 596 75 q 360 144 420 75 q 308 308 308 205 q 398 568 308 451 q 638 696 497 696 q 731 671 690 696 q 805 604 772 647 l 840 673 l 964 673 q 886 373 915 490 q 856 239 856 257 q 876 201 856 214 q 920 188 895 188 q 1084 284 1019 188 q 1150 511 1150 380 q 1051 779 1150 672 q 715 905 934 905 q 272 734 439 905 q 121 363 121 580 q 250 41 121 170 q 647 -103 394 -103 q 863 -67 751 -103 q 1061 26 975 -32 l 1115 -52 m 769 483 q 770 500 770 489 q 733 567 770 539 q 651 596 695 596 q 508 504 566 596 q 457 322 457 422 q 483 215 457 256 q 561 175 509 175 q 671 221 625 175 q 733 333 718 268 l 769 483 "},\u038A:{x_min:0,x_max:619,ha:732,o:"m 313 1035 l 98 780 l 0 780 l 136 1035 l 313 1035 m 619 0 l 411 0 l 411 1012 l 619 1012 l 619 0 "},i:{x_min:14,x_max:214,ha:326,o:"m 214 830 l 14 830 l 14 1013 l 214 1013 l 214 830 m 214 0 l 14 0 l 14 748 l 214 748 l 214 0 "},\u0392:{x_min:0,x_max:835,ha:961,o:"m 675 547 q 791 450 747 518 q 835 304 835 383 q 718 75 835 158 q 461 0 612 0 l 0 0 l 0 1013 l 477 1013 q 697 951 609 1013 q 797 754 797 880 q 766 630 797 686 q 675 547 734 575 m 439 621 q 539 646 496 621 q 590 730 590 676 q 537 814 590 785 q 436 838 494 838 l 199 838 l 199 621 l 439 621 m 445 182 q 561 211 513 182 q 618 311 618 247 q 565 410 618 375 q 444 446 512 446 l 199 446 l 199 182 l 445 182 "},\u03C5:{x_min:0,x_max:656,ha:767,o:"m 656 416 q 568 55 656 145 q 326 -25 490 -25 q 59 97 137 -25 q 0 369 0 191 l 0 749 l 200 749 l 200 369 q 216 222 200 268 q 326 142 245 142 q 440 247 411 142 q 456 422 456 304 l 456 749 l 656 749 l 656 416 "},"]":{x_min:0,x_max:349,ha:446,o:"m 349 -300 l 0 -300 l 0 -154 l 163 -154 l 163 866 l 0 866 l 0 1013 l 349 1013 l 349 -300 "},m:{x_min:0,x_max:1065,ha:1174,o:"m 1065 0 l 866 0 l 866 483 q 836 564 866 532 q 759 596 807 596 q 663 555 700 596 q 627 454 627 514 l 627 0 l 433 0 l 433 481 q 403 563 433 531 q 323 596 374 596 q 231 554 265 596 q 197 453 197 513 l 197 0 l 0 0 l 0 748 l 189 748 l 189 665 q 279 745 226 715 q 392 775 333 775 q 509 744 455 775 q 606 659 563 713 q 695 744 640 713 q 814 775 749 775 q 992 702 920 775 q 1065 523 1065 630 l 1065 0 "},\u03C7:{x_min:0,x_max:759.71875,ha:847,o:"m 759 -299 l 548 -299 l 379 66 l 215 -299 l 0 -299 l 261 233 l 13 749 l 230 749 l 379 400 l 527 749 l 738 749 l 500 238 l 759 -299 "},"8":{x_min:57,x_max:770,ha:828,o:"m 625 516 q 733 416 697 477 q 770 284 770 355 q 675 69 770 161 q 415 -29 574 -29 q 145 65 244 -29 q 57 273 57 150 q 93 413 57 350 q 204 516 130 477 q 112 609 142 556 q 83 718 83 662 q 177 905 83 824 q 414 986 272 986 q 650 904 555 986 q 745 715 745 822 q 716 608 745 658 q 625 516 688 558 m 414 590 q 516 624 479 590 q 553 706 553 659 q 516 791 553 755 q 414 828 480 828 q 311 792 348 828 q 275 706 275 757 q 310 624 275 658 q 414 590 345 590 m 413 135 q 527 179 487 135 q 564 279 564 218 q 525 386 564 341 q 411 436 482 436 q 298 387 341 436 q 261 282 261 344 q 300 178 261 222 q 413 135 340 135 "},\u03AF:{x_min:42,x_max:371.171875,ha:389,o:"m 242 0 l 42 0 l 42 748 l 242 748 l 242 0 m 371 1039 l 169 823 l 71 823 l 193 1039 l 371 1039 "},\u0396:{x_min:0,x_max:804.171875,ha:886,o:"m 804 835 l 251 182 l 793 182 l 793 0 l 0 0 l 0 176 l 551 829 l 11 829 l 11 1012 l 804 1012 l 804 835 "},R:{x_min:0,x_max:836.109375,ha:947,o:"m 836 0 l 608 0 q 588 53 596 20 q 581 144 581 86 q 581 179 581 162 q 581 215 581 197 q 553 345 581 306 q 428 393 518 393 l 208 393 l 208 0 l 0 0 l 0 1013 l 491 1013 q 720 944 630 1013 q 819 734 819 869 q 778 584 819 654 q 664 485 738 513 q 757 415 727 463 q 794 231 794 358 l 794 170 q 800 84 794 116 q 836 31 806 51 l 836 0 m 462 838 l 208 838 l 208 572 l 452 572 q 562 604 517 572 q 612 704 612 640 q 568 801 612 765 q 462 838 525 838 "},o:{x_min:0,x_max:764,ha:871,o:"m 380 -26 q 105 86 211 -26 q 0 371 0 199 q 104 660 0 545 q 380 775 209 775 q 658 659 552 775 q 764 371 764 544 q 658 86 764 199 q 380 -26 552 -26 m 379 141 q 515 216 466 141 q 557 373 557 280 q 515 530 557 465 q 379 607 466 607 q 245 530 294 607 q 204 373 204 465 q 245 217 204 282 q 379 141 294 141 "},"5":{x_min:59,x_max:767,ha:828,o:"m 767 319 q 644 59 767 158 q 382 -29 533 -29 q 158 43 247 -29 q 59 264 59 123 l 252 264 q 295 165 252 201 q 400 129 339 129 q 512 172 466 129 q 564 308 564 220 q 514 437 564 387 q 398 488 464 488 q 329 472 361 488 q 271 420 297 456 l 93 428 l 157 958 l 722 958 l 722 790 l 295 790 l 271 593 q 348 635 306 621 q 431 649 389 649 q 663 551 560 649 q 767 319 767 453 "},"7":{x_min:65.28125,x_max:762.5,ha:828,o:"m 762 808 q 521 435 604 626 q 409 0 438 244 l 205 0 q 313 422 227 234 q 548 789 387 583 l 65 789 l 65 958 l 762 958 l 762 808 "},K:{x_min:0,x_max:900,ha:996,o:"m 900 0 l 647 0 l 316 462 l 208 355 l 208 0 l 0 0 l 0 1013 l 208 1013 l 208 595 l 604 1013 l 863 1013 l 461 603 l 900 0 "},",":{x_min:0,x_max:206,ha:303,o:"m 206 5 q 150 -151 206 -88 q 0 -238 94 -213 l 0 -159 q 84 -100 56 -137 q 111 -2 111 -62 l 0 -2 l 0 205 l 206 205 l 206 5 "},d:{x_min:0,x_max:722,ha:836,o:"m 722 0 l 530 0 l 530 101 q 303 -26 449 -26 q 72 103 155 -26 q 0 373 0 214 q 72 642 0 528 q 305 775 156 775 q 433 743 373 775 q 530 656 492 712 l 530 1013 l 722 1013 l 722 0 m 361 600 q 234 523 280 600 q 196 372 196 458 q 233 220 196 286 q 358 143 278 143 q 489 216 442 143 q 530 369 530 280 q 491 522 530 456 q 361 600 443 600 "},"\xA8":{x_min:212,x_max:609,ha:933,o:"m 609 1046 l 453 1046 l 453 1216 l 609 1216 l 609 1046 m 369 1046 l 212 1046 l 212 1216 l 369 1216 l 369 1046 "},E:{x_min:0,x_max:761.109375,ha:824,o:"m 761 0 l 0 0 l 0 1013 l 734 1013 l 734 837 l 206 837 l 206 621 l 690 621 l 690 446 l 206 446 l 206 186 l 761 186 l 761 0 "},Y:{x_min:0,x_max:836,ha:931,o:"m 836 1013 l 532 376 l 532 0 l 322 0 l 322 376 l 0 1013 l 208 1013 l 427 576 l 626 1013 l 836 1013 "},'"':{x_min:0,x_max:357,ha:454,o:"m 357 604 l 225 604 l 225 988 l 357 988 l 357 604 m 132 604 l 0 604 l 0 988 l 132 988 l 132 604 "},"\u2039":{x_min:35.984375,x_max:791.671875,ha:828,o:"m 791 17 l 36 352 l 35 487 l 791 823 l 791 672 l 229 421 l 791 168 l 791 17 "},"\u201E":{x_min:0,x_max:483,ha:588,o:"m 206 5 q 150 -151 206 -88 q 0 -238 94 -213 l 0 -159 q 84 -100 56 -137 q 111 -2 111 -62 l 0 -2 l 0 205 l 206 205 l 206 5 m 483 5 q 427 -151 483 -88 q 277 -238 371 -213 l 277 -159 q 361 -100 334 -137 q 388 -2 388 -62 l 277 -2 l 277 205 l 483 205 l 483 5 "},\u03B4:{x_min:6,x_max:732,ha:835,o:"m 732 352 q 630 76 732 177 q 354 -25 529 -25 q 101 74 197 -25 q 6 333 6 174 q 89 581 6 480 q 323 690 178 690 q 66 864 201 787 l 66 1013 l 669 1013 l 669 856 l 348 856 q 532 729 461 789 q 673 566 625 651 q 732 352 732 465 m 419 551 q 259 496 321 551 q 198 344 198 441 q 238 208 198 267 q 357 140 283 140 q 484 203 437 140 q 526 344 526 260 q 499 466 526 410 q 419 551 473 521 "},\u03AD:{x_min:16.671875,x_max:652.78125,ha:742,o:"m 652 259 q 565 49 652 123 q 340 -25 479 -25 q 102 39 188 -25 q 16 197 16 104 q 45 299 16 250 q 134 390 75 348 q 58 456 86 419 q 25 552 25 502 q 120 717 25 653 q 322 776 208 776 q 537 710 456 776 q 625 508 625 639 l 445 508 q 415 585 445 563 q 327 608 386 608 q 254 590 293 608 q 215 544 215 573 q 252 469 215 490 q 336 453 280 453 q 369 455 347 453 q 400 456 391 456 l 400 308 l 329 308 q 247 291 280 308 q 204 223 204 269 q 255 154 204 172 q 345 143 286 143 q 426 174 398 143 q 454 259 454 206 l 652 259 m 579 1039 l 377 823 l 279 823 l 401 1039 l 579 1039 "},\u03C9:{x_min:0,x_max:945,ha:1051,o:"m 565 323 l 565 289 q 577 190 565 221 q 651 142 597 142 q 718 189 694 142 q 742 365 742 237 q 703 565 742 462 q 610 749 671 650 l 814 749 q 910 547 876 650 q 945 337 945 444 q 874 96 945 205 q 668 -29 793 -29 q 551 0 608 -29 q 470 78 495 30 q 390 0 444 28 q 276 -29 337 -29 q 69 96 149 -29 q 0 337 0 204 q 36 553 0 444 q 130 749 68 650 l 334 749 q 241 565 273 650 q 203 365 203 461 q 219 222 203 279 q 292 142 243 142 q 360 183 342 142 q 373 271 373 211 q 372 298 372 285 q 372 323 372 311 l 372 528 l 566 528 l 565 323 "},"\xB4":{x_min:0,x_max:132,ha:299,o:"m 132 604 l 0 604 l 0 988 l 132 988 l 132 604 "},"\xB1":{x_min:29,x_max:798,ha:828,o:"m 798 480 l 484 480 l 484 254 l 344 254 l 344 480 l 29 480 l 29 615 l 344 615 l 344 842 l 484 842 l 484 615 l 798 615 l 798 480 m 798 0 l 29 0 l 29 136 l 798 136 l 798 0 "},"|":{x_min:0,x_max:143,ha:240,o:"m 143 462 l 0 462 l 0 984 l 143 984 l 143 462 m 143 -242 l 0 -242 l 0 280 l 143 280 l 143 -242 "},\u03CB:{x_min:0,x_max:656,ha:767,o:"m 535 810 l 406 810 l 406 952 l 535 952 l 535 810 m 271 810 l 142 810 l 142 952 l 271 952 l 271 810 m 656 417 q 568 55 656 146 q 326 -25 490 -25 q 59 97 137 -25 q 0 369 0 192 l 0 748 l 200 748 l 200 369 q 216 222 200 268 q 326 142 245 142 q 440 247 411 142 q 456 422 456 304 l 456 748 l 656 748 l 656 417 "},"\xA7":{x_min:0,x_max:633,ha:731,o:"m 633 469 q 601 356 633 406 q 512 274 569 305 q 570 197 548 242 q 593 105 593 152 q 501 -76 593 -5 q 301 -142 416 -142 q 122 -82 193 -142 q 43 108 43 -15 l 212 108 q 251 27 220 53 q 321 1 283 1 q 389 23 360 1 q 419 83 419 46 q 310 194 419 139 q 108 297 111 295 q 0 476 0 372 q 33 584 0 537 q 120 659 62 626 q 72 720 91 686 q 53 790 53 755 q 133 978 53 908 q 312 1042 207 1042 q 483 984 412 1042 q 574 807 562 921 l 409 807 q 379 875 409 851 q 307 900 349 900 q 244 881 270 900 q 218 829 218 862 q 324 731 218 781 q 524 636 506 647 q 633 469 633 565 m 419 334 q 473 411 473 372 q 451 459 473 436 q 390 502 430 481 l 209 595 q 167 557 182 577 q 153 520 153 537 q 187 461 153 491 q 263 413 212 440 l 419 334 "},b:{x_min:0,x_max:722,ha:822,o:"m 416 -26 q 289 6 346 -26 q 192 101 232 39 l 192 0 l 0 0 l 0 1013 l 192 1013 l 192 656 q 286 743 226 712 q 415 775 346 775 q 649 644 564 775 q 722 374 722 533 q 649 106 722 218 q 416 -26 565 -26 m 361 600 q 232 524 279 600 q 192 371 192 459 q 229 221 192 284 q 357 145 275 145 q 487 221 441 145 q 526 374 526 285 q 488 523 526 460 q 361 600 442 600 "},q:{x_min:0,x_max:722,ha:833,o:"m 722 -298 l 530 -298 l 530 97 q 306 -25 449 -25 q 73 104 159 -25 q 0 372 0 216 q 72 643 0 529 q 305 775 156 775 q 430 742 371 775 q 530 654 488 709 l 530 750 l 722 750 l 722 -298 m 360 601 q 234 527 278 601 q 197 378 197 466 q 233 225 197 291 q 357 144 277 144 q 488 217 441 144 q 530 370 530 282 q 491 523 530 459 q 360 601 443 601 "},\u03A9:{x_min:-.03125,x_max:1008.53125,ha:1108,o:"m 1008 0 l 589 0 l 589 199 q 717 368 670 265 q 764 580 764 471 q 698 778 764 706 q 504 855 629 855 q 311 773 380 855 q 243 563 243 691 q 289 360 243 458 q 419 199 336 262 l 419 0 l 0 0 l 0 176 l 202 176 q 77 355 123 251 q 32 569 32 459 q 165 908 32 776 q 505 1040 298 1040 q 844 912 711 1040 q 977 578 977 785 q 931 362 977 467 q 805 176 886 256 l 1008 176 l 1008 0 "},\u03CD:{x_min:0,x_max:656,ha:767,o:"m 656 417 q 568 55 656 146 q 326 -25 490 -25 q 59 97 137 -25 q 0 369 0 192 l 0 748 l 200 748 l 201 369 q 218 222 201 269 q 326 142 245 142 q 440 247 411 142 q 456 422 456 304 l 456 748 l 656 748 l 656 417 m 579 1039 l 378 823 l 279 823 l 401 1039 l 579 1039 "},z:{x_min:0,x_max:663.890625,ha:753,o:"m 663 0 l 0 0 l 0 154 l 411 591 l 25 591 l 25 749 l 650 749 l 650 584 l 245 165 l 663 165 l 663 0 "},"\u2122":{x_min:0,x_max:951,ha:1063,o:"m 405 921 l 255 921 l 255 506 l 149 506 l 149 921 l 0 921 l 0 1013 l 405 1013 l 405 921 m 951 506 l 852 506 l 852 916 l 750 506 l 643 506 l 539 915 l 539 506 l 442 506 l 442 1013 l 595 1012 l 695 625 l 794 1013 l 951 1013 l 951 506 "},\u03AE:{x_min:0,x_max:669,ha:779,o:"m 669 -278 l 469 -278 l 469 390 q 448 526 469 473 q 348 606 417 606 q 244 553 288 606 q 201 441 201 501 l 201 0 l 0 0 l 0 749 l 201 749 l 201 665 q 301 744 244 715 q 423 774 359 774 q 606 685 538 774 q 669 484 669 603 l 669 -278 m 495 1039 l 293 823 l 195 823 l 317 1039 l 495 1039 "},\u0398:{x_min:0,x_max:993,ha:1092,o:"m 497 -29 q 133 127 272 -29 q 0 505 0 277 q 133 883 0 733 q 497 1040 272 1040 q 861 883 722 1040 q 993 505 993 733 q 861 127 993 277 q 497 -29 722 -29 m 497 154 q 711 266 631 154 q 782 506 782 367 q 712 746 782 648 q 497 858 634 858 q 281 746 361 858 q 211 506 211 648 q 280 266 211 365 q 497 154 359 154 m 676 430 l 316 430 l 316 593 l 676 593 l 676 430 "},"\xAE":{x_min:3,x_max:1007,ha:1104,o:"m 507 -6 q 129 153 269 -6 q 3 506 3 298 q 127 857 3 713 q 502 1017 266 1017 q 880 855 740 1017 q 1007 502 1007 711 q 882 152 1007 295 q 507 -6 743 -6 m 502 934 q 184 800 302 934 q 79 505 79 680 q 184 210 79 331 q 501 76 302 76 q 819 210 701 76 q 925 507 925 331 q 820 800 925 682 q 502 934 704 934 m 782 190 l 639 190 q 627 225 632 202 q 623 285 623 248 l 623 326 q 603 411 623 384 q 527 439 584 439 l 388 439 l 388 190 l 257 190 l 257 829 l 566 829 q 709 787 654 829 q 772 654 772 740 q 746 559 772 604 q 675 497 720 514 q 735 451 714 483 q 756 341 756 419 l 756 299 q 760 244 756 265 q 782 212 764 223 l 782 190 m 546 718 l 388 718 l 388 552 l 541 552 q 612 572 584 552 q 641 635 641 593 q 614 695 641 672 q 546 718 587 718 "},"~":{x_min:0,x_max:851,ha:949,o:"m 851 968 q 795 750 851 831 q 599 656 730 656 q 406 744 506 656 q 259 832 305 832 q 162 775 193 832 q 139 656 139 730 l 0 656 q 58 871 0 787 q 251 968 124 968 q 442 879 341 968 q 596 791 544 791 q 691 849 663 791 q 712 968 712 892 l 851 968 "},\u0395:{x_min:0,x_max:761.546875,ha:824,o:"m 761 0 l 0 0 l 0 1012 l 735 1012 l 735 836 l 206 836 l 206 621 l 690 621 l 690 446 l 206 446 l 206 186 l 761 186 l 761 0 "},"\xB3":{x_min:0,x_max:467,ha:564,o:"m 467 555 q 393 413 467 466 q 229 365 325 365 q 70 413 134 365 q 0 565 0 467 l 123 565 q 163 484 131 512 q 229 461 190 461 q 299 486 269 461 q 329 553 329 512 q 281 627 329 607 q 187 641 248 641 l 187 722 q 268 737 237 722 q 312 804 312 758 q 285 859 312 837 q 224 882 259 882 q 165 858 189 882 q 135 783 140 834 l 12 783 q 86 930 20 878 q 230 976 145 976 q 379 931 314 976 q 444 813 444 887 q 423 744 444 773 q 365 695 402 716 q 439 640 412 676 q 467 555 467 605 "},"[":{x_min:0,x_max:347.21875,ha:444,o:"m 347 -300 l 0 -300 l 0 1013 l 347 1013 l 347 866 l 188 866 l 188 -154 l 347 -154 l 347 -300 "},L:{x_min:0,x_max:704.171875,ha:763,o:"m 704 0 l 0 0 l 0 1013 l 208 1013 l 208 186 l 704 186 l 704 0 "},\u03C3:{x_min:0,x_max:851.3125,ha:940,o:"m 851 594 l 712 594 q 761 369 761 485 q 658 83 761 191 q 379 -25 555 -25 q 104 87 208 -25 q 0 372 0 200 q 103 659 0 544 q 378 775 207 775 q 464 762 407 775 q 549 750 521 750 l 851 750 l 851 594 m 379 142 q 515 216 466 142 q 557 373 557 280 q 515 530 557 465 q 379 608 465 608 q 244 530 293 608 q 203 373 203 465 q 244 218 203 283 q 379 142 293 142 "},\u03B6:{x_min:0,x_max:622,ha:701,o:"m 622 -32 q 604 -158 622 -98 q 551 -278 587 -218 l 373 -278 q 426 -180 406 -229 q 446 -80 446 -131 q 421 -22 446 -37 q 354 -8 397 -8 q 316 -9 341 -8 q 280 -11 291 -11 q 75 69 150 -11 q 0 283 0 150 q 87 596 0 437 q 291 856 162 730 l 47 856 l 47 1013 l 592 1013 l 592 904 q 317 660 422 800 q 197 318 197 497 q 306 141 197 169 q 510 123 408 131 q 622 -32 622 102 "},\u03B8:{x_min:0,x_max:714,ha:817,o:"m 357 1022 q 633 833 534 1022 q 714 486 714 679 q 634 148 714 288 q 354 -25 536 -25 q 79 147 175 -25 q 0 481 0 288 q 79 831 0 679 q 357 1022 177 1022 m 510 590 q 475 763 510 687 q 351 862 430 862 q 233 763 272 862 q 204 590 204 689 l 510 590 m 510 440 l 204 440 q 233 251 204 337 q 355 131 274 131 q 478 248 434 131 q 510 440 510 337 "},\u039F:{x_min:0,x_max:995,ha:1092,o:"m 497 -29 q 133 127 272 -29 q 0 505 0 277 q 132 883 0 733 q 497 1040 270 1040 q 861 883 722 1040 q 995 505 995 733 q 862 127 995 277 q 497 -29 724 -29 m 497 154 q 711 266 632 154 q 781 506 781 365 q 711 745 781 647 q 497 857 632 857 q 283 747 361 857 q 213 506 213 647 q 282 266 213 365 q 497 154 361 154 "},\u0393:{x_min:0,x_max:703.84375,ha:742,o:"m 703 836 l 208 836 l 208 0 l 0 0 l 0 1012 l 703 1012 l 703 836 "}," ":{x_min:0,x_max:0,ha:375},"%":{x_min:0,x_max:1111,ha:1213,o:"m 861 484 q 1048 404 979 484 q 1111 228 1111 332 q 1048 51 1111 123 q 859 -29 979 -29 q 672 50 740 -29 q 610 227 610 122 q 672 403 610 331 q 861 484 741 484 m 861 120 q 939 151 911 120 q 967 226 967 183 q 942 299 967 270 q 861 333 912 333 q 783 301 811 333 q 756 226 756 269 q 783 151 756 182 q 861 120 810 120 m 904 984 l 316 -28 l 205 -29 l 793 983 l 904 984 m 250 984 q 436 904 366 984 q 499 730 499 832 q 436 552 499 626 q 248 472 366 472 q 62 552 132 472 q 0 728 0 624 q 62 903 0 831 q 250 984 132 984 m 249 835 q 169 801 198 835 q 140 725 140 768 q 167 652 140 683 q 247 621 195 621 q 327 654 298 621 q 357 730 357 687 q 329 803 357 772 q 249 835 301 835 "},P:{x_min:0,x_max:771,ha:838,o:"m 208 361 l 208 0 l 0 0 l 0 1013 l 450 1013 q 682 919 593 1013 q 771 682 771 826 q 687 452 771 544 q 466 361 604 361 l 208 361 m 421 837 l 208 837 l 208 544 l 410 544 q 525 579 480 544 q 571 683 571 615 q 527 792 571 747 q 421 837 484 837 "},\u0388:{x_min:0,x_max:1172.546875,ha:1235,o:"m 1172 0 l 411 0 l 411 1012 l 1146 1012 l 1146 836 l 617 836 l 617 621 l 1101 621 l 1101 446 l 617 446 l 617 186 l 1172 186 l 1172 0 m 313 1035 l 98 780 l 0 780 l 136 1035 l 313 1035 "},\u038F:{x_min:.4375,x_max:1189.546875,ha:1289,o:"m 1189 0 l 770 0 l 770 199 q 897 369 849 263 q 945 580 945 474 q 879 778 945 706 q 685 855 810 855 q 492 773 561 855 q 424 563 424 691 q 470 360 424 458 q 600 199 517 262 l 600 0 l 180 0 l 180 176 l 383 176 q 258 355 304 251 q 213 569 213 459 q 346 908 213 776 q 686 1040 479 1040 q 1025 912 892 1040 q 1158 578 1158 785 q 1112 362 1158 467 q 986 176 1067 256 l 1189 176 l 1189 0 m 314 1092 l 99 837 l 0 837 l 136 1092 l 314 1092 "},_:{x_min:61.109375,x_max:766.671875,ha:828,o:"m 766 -333 l 61 -333 l 61 -190 l 766 -190 l 766 -333 "},\u03AA:{x_min:-56,x_max:342,ha:503,o:"m 342 1046 l 186 1046 l 186 1215 l 342 1215 l 342 1046 m 101 1046 l -56 1046 l -56 1215 l 101 1215 l 101 1046 m 249 0 l 41 0 l 41 1012 l 249 1012 l 249 0 "},"+":{x_min:43,x_max:784,ha:828,o:"m 784 353 l 483 353 l 483 0 l 343 0 l 343 353 l 43 353 l 43 489 l 343 489 l 343 840 l 483 840 l 483 489 l 784 489 l 784 353 "},"\xBD":{x_min:0,x_max:1090,ha:1188,o:"m 1090 380 q 992 230 1090 301 q 779 101 886 165 q 822 94 784 95 q 924 93 859 93 l 951 93 l 973 93 l 992 93 l 1009 93 q 1046 93 1027 93 q 1085 93 1066 93 l 1085 0 l 650 0 l 654 38 q 815 233 665 137 q 965 376 965 330 q 936 436 965 412 q 869 461 908 461 q 806 435 831 461 q 774 354 780 409 l 659 354 q 724 505 659 451 q 870 554 783 554 q 1024 506 958 554 q 1090 380 1090 459 m 868 998 l 268 -28 l 154 -27 l 757 999 l 868 998 m 272 422 l 147 422 l 147 799 l 0 799 l 0 875 q 126 900 91 875 q 170 973 162 926 l 272 973 l 272 422 "},\u03A1:{x_min:0,x_max:771,ha:838,o:"m 208 361 l 208 0 l 0 0 l 0 1012 l 450 1012 q 682 919 593 1012 q 771 681 771 826 q 687 452 771 544 q 466 361 604 361 l 208 361 m 422 836 l 209 836 l 209 544 l 410 544 q 525 579 480 544 q 571 683 571 614 q 527 791 571 747 q 422 836 484 836 "},"'":{x_min:0,x_max:192,ha:289,o:"m 192 834 q 137 692 192 751 q 0 626 82 632 l 0 697 q 101 830 101 726 l 0 830 l 0 1013 l 192 1013 l 192 834 "},\u00AA:{x_min:0,x_max:350,ha:393,o:"m 350 625 l 245 625 q 237 648 241 636 q 233 672 233 661 q 117 611 192 611 q 33 643 66 611 q 0 727 0 675 q 116 846 0 828 q 233 886 233 864 q 211 919 233 907 q 168 931 190 931 q 108 877 108 931 l 14 877 q 56 977 14 942 q 165 1013 98 1013 q 270 987 224 1013 q 329 903 329 955 l 329 694 q 332 661 329 675 q 350 641 336 648 l 350 625 m 233 774 l 233 809 q 151 786 180 796 q 97 733 97 768 q 111 700 97 712 q 149 689 126 689 q 210 713 187 689 q 233 774 233 737 "},"\u0385":{x_min:57,x_max:584,ha:753,o:"m 584 810 l 455 810 l 455 952 l 584 952 l 584 810 m 521 1064 l 305 810 l 207 810 l 343 1064 l 521 1064 m 186 810 l 57 810 l 57 952 l 186 952 l 186 810 "},T:{x_min:0,x_max:809,ha:894,o:"m 809 831 l 509 831 l 509 0 l 299 0 l 299 831 l 0 831 l 0 1013 l 809 1013 l 809 831 "},\u03A6:{x_min:0,x_max:949,ha:1032,o:"m 566 0 l 385 0 l 385 121 q 111 230 222 121 q 0 508 0 340 q 112 775 0 669 q 385 892 219 875 l 385 1013 l 566 1013 l 566 892 q 836 776 732 875 q 949 507 949 671 q 838 231 949 341 q 566 121 728 121 l 566 0 m 566 285 q 701 352 650 285 q 753 508 753 419 q 703 658 753 597 q 566 729 653 720 l 566 285 m 385 285 l 385 729 q 245 661 297 717 q 193 516 193 604 q 246 356 193 427 q 385 285 300 285 "},j:{x_min:-45.828125,x_max:242,ha:361,o:"m 242 830 l 42 830 l 42 1013 l 242 1013 l 242 830 m 242 -119 q 180 -267 242 -221 q 20 -308 127 -308 l -45 -308 l -45 -140 l -24 -140 q 25 -130 8 -140 q 42 -88 42 -120 l 42 748 l 242 748 l 242 -119 "},\u03A3:{x_min:0,x_max:772.21875,ha:849,o:"m 772 0 l 0 0 l 0 140 l 368 526 l 18 862 l 18 1012 l 740 1012 l 740 836 l 315 836 l 619 523 l 298 175 l 772 175 l 772 0 "},"1":{x_min:197.609375,x_max:628,ha:828,o:"m 628 0 l 434 0 l 434 674 l 197 674 l 197 810 q 373 837 318 810 q 468 984 450 876 l 628 984 l 628 0 "},"\u203A":{x_min:36.109375,x_max:792,ha:828,o:"m 792 352 l 36 17 l 36 168 l 594 420 l 36 672 l 36 823 l 792 487 l 792 352 "},"<":{x_min:35.984375,x_max:791.671875,ha:828,o:"m 791 17 l 36 352 l 35 487 l 791 823 l 791 672 l 229 421 l 791 168 l 791 17 "},"\xA3":{x_min:0,x_max:716.546875,ha:814,o:"m 716 38 q 603 -9 658 5 q 502 -24 548 -24 q 398 -10 451 -24 q 239 25 266 25 q 161 12 200 25 q 77 -29 122 0 l 0 113 q 110 211 81 174 q 151 315 151 259 q 117 440 151 365 l 0 440 l 0 515 l 73 515 q 35 610 52 560 q 15 710 15 671 q 119 910 15 831 q 349 984 216 984 q 570 910 480 984 q 693 668 674 826 l 501 668 q 455 791 501 746 q 353 830 414 830 q 256 795 298 830 q 215 705 215 760 q 249 583 215 655 q 283 515 266 548 l 479 515 l 479 440 l 309 440 q 316 394 313 413 q 319 355 319 374 q 287 241 319 291 q 188 135 263 205 q 262 160 225 152 q 332 168 298 168 q 455 151 368 168 q 523 143 500 143 q 588 152 558 143 q 654 189 617 162 l 716 38 "},t:{x_min:0,x_max:412,ha:511,o:"m 412 -6 q 349 -8 391 -6 q 287 -11 307 -11 q 137 38 177 -11 q 97 203 97 87 l 97 609 l 0 609 l 0 749 l 97 749 l 97 951 l 297 951 l 297 749 l 412 749 l 412 609 l 297 609 l 297 191 q 315 152 297 162 q 366 143 334 143 q 389 143 378 143 q 412 143 400 143 l 412 -6 "},"\xAC":{x_min:0,x_max:704,ha:801,o:"m 704 93 l 551 93 l 551 297 l 0 297 l 0 450 l 704 450 l 704 93 "},\u03BB:{x_min:0,x_max:701.390625,ha:775,o:"m 701 0 l 491 0 l 345 444 l 195 0 l 0 0 l 238 697 l 131 1013 l 334 1013 l 701 0 "},W:{x_min:0,x_max:1291.671875,ha:1399,o:"m 1291 1013 l 1002 0 l 802 0 l 645 777 l 490 0 l 288 0 l 0 1013 l 215 1013 l 388 298 l 534 1012 l 757 1013 l 904 299 l 1076 1013 l 1291 1013 "},">":{x_min:36.109375,x_max:792,ha:828,o:"m 792 352 l 36 17 l 36 168 l 594 420 l 36 672 l 36 823 l 792 487 l 792 352 "},v:{x_min:0,x_max:740.28125,ha:828,o:"m 740 749 l 473 0 l 266 0 l 0 749 l 222 749 l 373 211 l 529 749 l 740 749 "},\u03C4:{x_min:.28125,x_max:618.734375,ha:699,o:"m 618 593 l 409 593 l 409 0 l 210 0 l 210 593 l 0 593 l 0 749 l 618 749 l 618 593 "},\u03BE:{x_min:0,x_max:640,ha:715,o:"m 640 -14 q 619 -157 640 -84 q 563 -299 599 -230 l 399 -299 q 442 -194 433 -223 q 468 -85 468 -126 q 440 -25 468 -41 q 368 -10 412 -10 q 333 -11 355 -10 q 302 -13 311 -13 q 91 60 179 -13 q 0 259 0 138 q 56 426 0 354 q 201 530 109 493 q 106 594 144 553 q 65 699 65 642 q 94 787 65 747 q 169 856 123 828 l 22 856 l 22 1013 l 597 1013 l 597 856 l 497 857 q 345 840 398 857 q 257 736 257 812 q 366 614 257 642 q 552 602 416 602 l 552 446 l 513 446 q 313 425 379 446 q 199 284 199 389 q 312 162 199 184 q 524 136 418 148 q 640 -14 640 105 "},"&":{x_min:-1,x_max:910.109375,ha:1007,o:"m 910 -1 l 676 -1 l 607 83 q 291 -47 439 -47 q 50 100 135 -47 q -1 273 -1 190 q 51 431 -1 357 q 218 568 104 505 q 151 661 169 629 q 120 769 120 717 q 201 951 120 885 q 382 1013 276 1013 q 555 957 485 1013 q 635 789 635 894 q 584 644 635 709 q 468 539 548 597 l 615 359 q 664 527 654 440 l 844 527 q 725 223 824 359 l 910 -1 m 461 787 q 436 848 461 826 q 381 870 412 870 q 325 849 349 870 q 301 792 301 829 q 324 719 301 757 q 372 660 335 703 q 430 714 405 680 q 461 787 461 753 m 500 214 l 318 441 q 198 286 198 363 q 225 204 198 248 q 347 135 268 135 q 425 153 388 135 q 500 214 462 172 "},\u039B:{x_min:0,x_max:894.453125,ha:974,o:"m 894 0 l 666 0 l 447 757 l 225 0 l 0 0 l 344 1013 l 547 1013 l 894 0 "},I:{x_min:41,x_max:249,ha:365,o:"m 249 0 l 41 0 l 41 1013 l 249 1013 l 249 0 "},G:{x_min:0,x_max:971,ha:1057,o:"m 971 -1 l 829 -1 l 805 118 q 479 -29 670 -29 q 126 133 261 -29 q 0 509 0 286 q 130 884 0 737 q 493 1040 268 1040 q 790 948 659 1040 q 961 698 920 857 l 736 698 q 643 813 709 769 q 500 857 578 857 q 285 746 364 857 q 213 504 213 644 q 285 263 213 361 q 505 154 365 154 q 667 217 598 154 q 761 374 736 280 l 548 374 l 548 548 l 971 548 l 971 -1 "},\u03B0:{x_min:0,x_max:655,ha:767,o:"m 583 810 l 454 810 l 454 952 l 583 952 l 583 810 m 186 810 l 57 809 l 57 952 l 186 952 l 186 810 m 516 1039 l 315 823 l 216 823 l 338 1039 l 516 1039 m 655 417 q 567 55 655 146 q 326 -25 489 -25 q 59 97 137 -25 q 0 369 0 192 l 0 748 l 200 748 l 201 369 q 218 222 201 269 q 326 142 245 142 q 439 247 410 142 q 455 422 455 304 l 455 748 l 655 748 l 655 417 "},"`":{x_min:0,x_max:190,ha:288,o:"m 190 654 l 0 654 l 0 830 q 55 970 0 909 q 190 1040 110 1031 l 190 969 q 111 922 134 952 q 88 836 88 892 l 190 836 l 190 654 "},"\xB7":{x_min:0,x_max:207,ha:304,o:"m 207 528 l 0 528 l 0 735 l 207 735 l 207 528 "},\u03A5:{x_min:-.21875,x_max:836.171875,ha:914,o:"m 836 1013 l 532 376 l 532 0 l 322 0 l 322 376 l 0 1013 l 208 1013 l 427 576 l 626 1013 l 836 1013 "},r:{x_min:0,x_max:431.9375,ha:513,o:"m 431 564 q 269 536 320 564 q 200 395 200 498 l 200 0 l 0 0 l 0 748 l 183 748 l 183 618 q 285 731 224 694 q 431 768 345 768 l 431 564 "},x:{x_min:0,x_max:738.890625,ha:826,o:"m 738 0 l 504 0 l 366 238 l 230 0 l 0 0 l 252 382 l 11 749 l 238 749 l 372 522 l 502 749 l 725 749 l 488 384 l 738 0 "},\u03BC:{x_min:0,x_max:647,ha:754,o:"m 647 0 l 477 0 l 477 68 q 411 9 448 30 q 330 -11 374 -11 q 261 3 295 -11 q 199 43 226 18 l 199 -278 l 0 -278 l 0 749 l 199 749 l 199 358 q 216 222 199 268 q 322 152 244 152 q 435 240 410 152 q 448 401 448 283 l 448 749 l 647 749 l 647 0 "},h:{x_min:0,x_max:669,ha:782,o:"m 669 0 l 469 0 l 469 390 q 449 526 469 472 q 353 607 420 607 q 248 554 295 607 q 201 441 201 501 l 201 0 l 0 0 l 0 1013 l 201 1013 l 201 665 q 303 743 245 715 q 425 772 362 772 q 609 684 542 772 q 669 484 669 605 l 669 0 "},".":{x_min:0,x_max:206,ha:303,o:"m 206 0 l 0 0 l 0 207 l 206 207 l 206 0 "},\u03C6:{x_min:-1,x_max:921,ha:990,o:"m 542 -278 l 367 -278 l 367 -22 q 99 92 200 -22 q -1 376 -1 206 q 72 627 -1 520 q 288 769 151 742 l 288 581 q 222 495 243 550 q 202 378 202 439 q 240 228 202 291 q 367 145 285 157 l 367 776 l 515 776 q 807 667 694 776 q 921 379 921 558 q 815 93 921 209 q 542 -22 709 -22 l 542 -278 m 542 145 q 672 225 625 145 q 713 381 713 291 q 671 536 713 470 q 542 611 624 611 l 542 145 "},";":{x_min:0,x_max:208,ha:306,o:"m 208 528 l 0 528 l 0 735 l 208 735 l 208 528 m 208 6 q 152 -151 208 -89 q 0 -238 96 -212 l 0 -158 q 87 -100 61 -136 q 113 0 113 -65 l 0 0 l 0 207 l 208 207 l 208 6 "},f:{x_min:0,x_max:424,ha:525,o:"m 424 609 l 300 609 l 300 0 l 107 0 l 107 609 l 0 609 l 0 749 l 107 749 q 145 949 107 894 q 328 1019 193 1019 l 424 1015 l 424 855 l 362 855 q 312 841 324 855 q 300 797 300 827 q 300 773 300 786 q 300 749 300 761 l 424 749 l 424 609 "},"\u201C":{x_min:0,x_max:468,ha:567,o:"m 190 631 l 0 631 l 0 807 q 55 947 0 885 q 190 1017 110 1010 l 190 947 q 88 813 88 921 l 190 813 l 190 631 m 468 631 l 278 631 l 278 807 q 333 947 278 885 q 468 1017 388 1010 l 468 947 q 366 813 366 921 l 468 813 l 468 631 "},A:{x_min:0,x_max:966.671875,ha:1069,o:"m 966 0 l 747 0 l 679 208 l 286 208 l 218 0 l 0 0 l 361 1013 l 600 1013 l 966 0 m 623 376 l 480 810 l 340 376 l 623 376 "},"6":{x_min:57,x_max:771,ha:828,o:"m 744 734 l 544 734 q 500 802 533 776 q 425 828 466 828 q 315 769 359 828 q 264 571 264 701 q 451 638 343 638 q 691 537 602 638 q 771 315 771 449 q 683 79 771 176 q 420 -29 586 -29 q 134 123 227 -29 q 57 455 57 250 q 184 865 57 721 q 452 988 293 988 q 657 916 570 988 q 744 734 744 845 m 426 128 q 538 178 498 128 q 578 300 578 229 q 538 422 578 372 q 415 479 493 479 q 303 430 342 479 q 264 313 264 381 q 308 184 264 240 q 426 128 352 128 "},"\u2018":{x_min:0,x_max:190,ha:289,o:"m 190 631 l 0 631 l 0 807 q 55 947 0 885 q 190 1017 110 1010 l 190 947 q 88 813 88 921 l 190 813 l 190 631 "},\u03CA:{x_min:-55,x_max:337,ha:389,o:"m 337 810 l 208 810 l 208 952 l 337 952 l 337 810 m 74 810 l -55 810 l -55 952 l 74 952 l 74 810 m 242 0 l 42 0 l 42 748 l 242 748 l 242 0 "},\u03C0:{x_min:.5,x_max:838.890625,ha:938,o:"m 838 593 l 750 593 l 750 0 l 549 0 l 549 593 l 287 593 l 287 0 l 88 0 l 88 593 l 0 593 l 0 749 l 838 749 l 838 593 "},\u03AC:{x_min:-1,x_max:722,ha:835,o:"m 722 0 l 531 0 l 530 101 q 433 8 491 41 q 304 -25 375 -25 q 72 104 157 -25 q -1 372 -1 216 q 72 643 -1 530 q 308 775 158 775 q 433 744 375 775 q 528 656 491 713 l 528 749 l 722 749 l 722 0 m 361 601 q 233 527 277 601 q 196 375 196 464 q 232 224 196 288 q 358 144 277 144 q 487 217 441 144 q 528 370 528 281 q 489 523 528 457 q 361 601 443 601 m 579 1039 l 377 823 l 279 823 l 401 1039 l 579 1039 "},O:{x_min:0,x_max:994,ha:1094,o:"m 497 -29 q 133 127 272 -29 q 0 505 0 277 q 131 883 0 733 q 497 1040 270 1040 q 860 883 721 1040 q 994 505 994 733 q 862 127 994 277 q 497 -29 723 -29 m 497 154 q 710 266 631 154 q 780 506 780 365 q 710 745 780 647 q 497 857 631 857 q 283 747 361 857 q 213 506 213 647 q 282 266 213 365 q 497 154 361 154 "},n:{x_min:0,x_max:669,ha:782,o:"m 669 0 l 469 0 l 469 452 q 442 553 469 513 q 352 601 412 601 q 245 553 290 601 q 200 441 200 505 l 200 0 l 0 0 l 0 748 l 194 748 l 194 659 q 289 744 230 713 q 416 775 349 775 q 600 700 531 775 q 669 509 669 626 l 669 0 "},"3":{x_min:61,x_max:767,ha:828,o:"m 767 290 q 653 51 767 143 q 402 -32 548 -32 q 168 48 262 -32 q 61 300 61 140 l 250 300 q 298 173 250 219 q 405 132 343 132 q 514 169 471 132 q 563 282 563 211 q 491 405 563 369 q 343 432 439 432 l 343 568 q 472 592 425 568 q 534 701 534 626 q 493 793 534 758 q 398 829 453 829 q 306 789 344 829 q 268 669 268 749 l 80 669 q 182 909 80 823 q 410 986 274 986 q 633 916 540 986 q 735 719 735 840 q 703 608 735 656 q 615 522 672 561 q 727 427 687 486 q 767 290 767 369 "},"9":{x_min:58,x_max:769,ha:828,o:"m 769 492 q 646 90 769 232 q 384 -33 539 -33 q 187 35 271 -33 q 83 224 98 107 l 282 224 q 323 154 286 182 q 404 127 359 127 q 513 182 471 127 q 563 384 563 248 q 475 335 532 355 q 372 315 418 315 q 137 416 224 315 q 58 642 58 507 q 144 877 58 781 q 407 984 239 984 q 694 827 602 984 q 769 492 769 699 m 416 476 q 525 521 488 476 q 563 632 563 566 q 521 764 563 709 q 403 826 474 826 q 297 773 337 826 q 258 649 258 720 q 295 530 258 577 q 416 476 339 476 "},l:{x_min:41,x_max:240,ha:363,o:"m 240 0 l 41 0 l 41 1013 l 240 1013 l 240 0 "},"\xA4":{x_min:40.265625,x_max:727.203125,ha:825,o:"m 727 792 l 594 659 q 620 552 620 609 q 598 459 620 504 l 725 331 l 620 224 l 491 352 q 382 331 443 331 q 273 352 322 331 l 144 224 l 40 330 l 167 459 q 147 552 147 501 q 172 658 147 608 l 40 794 l 147 898 l 283 759 q 383 776 330 776 q 482 759 434 776 l 620 898 l 727 792 m 383 644 q 308 617 334 644 q 283 551 283 590 q 309 489 283 517 q 381 462 335 462 q 456 488 430 462 q 482 554 482 515 q 455 616 482 588 q 383 644 429 644 "},\u03BA:{x_min:0,x_max:691.84375,ha:779,o:"m 691 0 l 479 0 l 284 343 l 196 252 l 196 0 l 0 0 l 0 749 l 196 749 l 196 490 l 440 749 l 677 749 l 416 479 l 691 0 "},"4":{x_min:53,x_max:775.21875,ha:828,o:"m 775 213 l 660 213 l 660 0 l 470 0 l 470 213 l 53 213 l 53 384 l 416 958 l 660 958 l 660 370 l 775 370 l 775 213 m 474 364 l 474 786 l 204 363 l 474 364 "},p:{x_min:0,x_max:722,ha:824,o:"m 415 -26 q 287 4 346 -26 q 192 92 228 34 l 192 -298 l 0 -298 l 0 750 l 192 750 l 192 647 q 289 740 230 706 q 416 775 347 775 q 649 645 566 775 q 722 375 722 534 q 649 106 722 218 q 415 -26 564 -26 m 363 603 q 232 529 278 603 q 192 375 192 465 q 230 222 192 286 q 360 146 276 146 q 487 221 441 146 q 526 371 526 285 q 488 523 526 458 q 363 603 443 603 "},"\u2021":{x_min:0,x_max:809,ha:894,o:"m 299 621 l 0 621 l 0 804 l 299 804 l 299 1011 l 509 1011 l 509 804 l 809 804 l 809 621 l 509 621 l 509 387 l 809 387 l 809 205 l 509 205 l 509 0 l 299 0 l 299 205 l 0 205 l 0 387 l 299 387 l 299 621 "},\u03C8:{x_min:0,x_max:875,ha:979,o:"m 522 142 q 657 274 620 163 q 671 352 671 316 l 671 748 l 875 748 l 875 402 q 806 134 875 240 q 525 -22 719 -1 l 525 -278 l 349 -278 l 349 -22 q 65 135 152 -1 q 0 402 0 238 l 0 748 l 204 748 l 204 352 q 231 240 204 295 q 353 142 272 159 l 353 922 l 524 922 l 522 142 "},\u03B7:{x_min:0,x_max:669,ha:779,o:"m 669 -278 l 469 -278 l 469 390 q 448 526 469 473 q 348 606 417 606 q 244 553 288 606 q 201 441 201 501 l 201 0 l 0 0 l 0 749 l 201 749 l 201 665 q 301 744 244 715 q 423 774 359 774 q 606 685 538 774 q 669 484 669 603 l 669 -278 "}},cssFontWeight:"bold",ascender:1216,underlinePosition:-100,cssFontStyle:"normal",boundingBox:{yMin:-333,xMin:-162,yMax:1216,xMax:1681},resolution:1e3,original_font_information:{postscript_name:"Helvetiker-Bold",version_string:"Version 1.00 2004 initial release",vendor_url:"http://www.magenta.gr",full_font_name:"Helvetiker Bold",font_family_name:"Helvetiker",copyright:"Copyright (c) Magenta ltd, 2004.",description:"",trademark:"",designer:"",designer_url:"",unique_font_identifier:"Magenta ltd:Helvetiker Bold:22-10-104",license_url:"http://www.ellak.gr/fonts/MgOpen/license.html",license_description:`Copyright (c) 2004 by MAGENTA Ltd. All Rights Reserved.\r
\r
Permission is hereby granted, free of charge, to any person obtaining a copy of the fonts accompanying this license ("Fonts") and associated documentation files (the "Font Software"), to reproduce and distribute the Font Software, including without limitation the rights to use, copy, merge, publish, distribute, and/or sell copies of the Font Software, and to permit persons to whom the Font Software is furnished to do so, subject to the following conditions: \r
\r
The above copyright and this permission notice shall be included in all copies of one or more of the Font Software typefaces.\r
\r
The Font Software may be modified, altered, or added to, and in particular the designs of glyphs or characters in the Fonts may be modified and additional glyphs or characters may be added to the Fonts, only if the fonts are renamed to names not containing the word "MgOpen", or if the modifications are accepted for inclusion in the Font Software itself by the each appointed Administrator.\r
\r
This License becomes null and void to the extent applicable to Fonts or Font Software that has been modified and is distributed under the "MgOpen" name.\r
\r
The Font Software may be sold as part of a larger software package but no copy of one or more of the Font Software typefaces may be sold by itself. \r
\r
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL MAGENTA OR PERSONS OR BODIES IN CHARGE OF ADMINISTRATION AND MAINTENANCE OF THE FONT SOFTWARE BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM OTHER DEALINGS IN THE FONT SOFTWARE.`,manufacturer_name:"Magenta ltd",font_sub_family_name:"Bold"},descender:-334,familyName:"Helvetiker",lineHeight:1549,underlineThickness:50};var $_=new Ba().parse(tf),ps=1e3,vr=[{id:"prajurit",label:"Prajurit Kadet",stripes:1},{id:"kopral",label:"Kopral Kadet",stripes:2},{id:"sersan",label:"Sersan Kadet",stripes:3},{id:"sermadua",label:"Sersan Mayor Dua Kadet",stripes:4},{id:"sermasatu",label:"Sersan Mayor Satu Kadet",stripes:5}],Ii=i=>{let t=i.map(e=>({X:Math.round(e.x*ps),Y:Math.round(e.y*ps)}));return ke.default.Clipper.Orientation(t)||t.reverse(),t},Ee=(i,t)=>({x:i,y:t});function ds(i,t){let e=new ke.default.ClipperOffset(2,.02*ps);e.AddPaths(i,ke.default.JoinType.jtRound,ke.default.EndType.etClosedPolygon);let n=new ke.default.Paths;return e.Execute(n,t*ps),n}function Ih(i,t,e){let n=new ke.default.Clipper;n.AddPaths(t,ke.default.PolyType.ptSubject,!0),n.AddPaths(e,ke.default.PolyType.ptClip,!0);let r=new ke.default.Paths;return n.Execute(i,r,ke.default.PolyFillType.pftNonZero,ke.default.PolyFillType.pftNonZero),r}var j_=(i,t)=>Ih(ke.default.ClipType.ctUnion,i,t),Ph=(i,t)=>Ih(ke.default.ClipType.ctIntersection,i,t),ef=(i,t)=>Ih(ke.default.ClipType.ctDifference,i,t),Q_=(i,t)=>ds(ds(i,-t),t);function nf(i,t,e,n=48){return Array.from({length:n},(r,a)=>{let h=a/n*Math.PI*2;return Ee(i+Math.cos(h)*e,t+Math.sin(h)*e)})}var sf=(i,t,e,n)=>[Ee(i-e/2,t-n/2),Ee(i+e/2,t-n/2),Ee(i+e/2,t+n/2),Ee(i-e/2,t+n/2)];function t1(i,t){let e=!1;for(let n=0,r=t.length-1;n<t.length;r=n++){let a=t[n],h=t[r];a.Y>i.Y!=h.Y>i.Y&&i.X<(h.X-a.X)*(i.Y-a.Y)/(h.Y-a.Y)+a.X&&(e=!e)}return e}function e1(i){let t=i.filter(a=>ke.default.Clipper.Orientation(a)),e=i.filter(a=>!ke.default.Clipper.Orientation(a)),n=a=>a.map(h=>new xt(h.X/ps,h.Y/ps)),r=t.map(a=>({shape:new vn(n(a)),path:a}));return e.forEach(a=>{let h=r.find(c=>t1(a[0],c.path));h&&h.shape.holes.push(new Xi(n(a)))}),r.map(a=>a.shape)}function Cn(i,t,e){if(!i.length||e<=0)return null;let n=e1(i);if(!n.length)return null;let r=new ns(n,{depth:e,bevelEnabled:!1,curveSegments:8});return r.translate(0,0,t),r}var Ch=i=>i.map(t=>t.map(e=>({X:-e.X,Y:e.Y})).reverse()),cf=(()=>{let i=[];for(let t=0;t<=16;t++){let e=t/16,n=6*(1-e)**2+0*e*(1-e)+-6*e*e,r=26*(1-e)**2+24*e*(1-e)+26*e*e;i.push(Ee(n,r))}return i})(),i1=[Ee(-6,26),Ee(-19,22),Ee(-28,11),Ee(-21,6.5),Ee(-16.5,10.5),Ee(-16.5,-26),Ee(16.5,-26),Ee(16.5,10.5),Ee(21,6.5),Ee(28,11),Ee(19,22),...cf],n1=56+3.2,rf=Ee(-6,26),ka={x:-13,y:-4},of=Math.hypot(ka.x,ka.y),Ga=Ee(ka.x/of,ka.y/of),af=Ee(-Ga.y,Ga.x),za=(i,t)=>Ee(rf.x+i*Ga.x+t*af.x,rf.y+i*Ga.y+t*af.y),lf=(i,t,e,n)=>[za(i,e),za(t,e),za(t,n),za(i,n)];function hf(i,t,e,n,r,a,h){let c=(i||"").trim().toUpperCase();if(!c)return null;let u=$_.generateShapes(c,10);if(!u.length)return null;let d=new ns(u,{depth:h,bevelEnabled:!1,curveSegments:5});d.computeBoundingBox();let m=d.boundingBox,x=m.max.x-m.min.x,g=m.max.y-m.min.y;d.translate(-(m.min.x+m.max.x)/2,-(m.min.y+m.max.y)/2,-m.min.z);let _=Math.min(n/x,r/g);return d.scale(_,_,1),d.translate(t,e,a),d}function uf(i){let{name:t,extra:e,rankId:n,layers:r,width:a,showPockets:h,showCollar:c,showRank:u}=i,d=vr.find(b=>b.id===n)||vr[0],m=r.base,x=m+r.shirt,g=x+r.detail,_=[],S=(b,I,X,B)=>{B&&_.push({key:b,label:I,color:X,geometry:B})},E=Q_([Ii(i1)],.6),v=ds(E,1.6);if(v=j_(v,[Ii([...cf]),Ii(nf(0,29,4.1))]),v=ef(v,[Ii(nf(0,29,1.9))]),S("base","Alas","base",Cn(v,0,r.base)),S("shirt","Baju","shirt",Cn(E,m,r.shirt)),c){let b=Ii([Ee(-6.3,26.2),Ee(0,19.3),Ee(0,14),Ee(-8.2,19.2),Ee(-9.4,23.8)]),I=Ph([b,...Ch([b])],E);S("collar","Kerah","trim",Cn(I,x,r.detail))}if(h){let b=[-8.3,8.3].flatMap(I=>{let X=sf(I,-4,10,8);return ef(ds([Ii(X)],.35),ds([Ii(X)],-.35))});S("pockets","Saku","trim",Cn(b,x,r.detail))}let y=Ii(lf(3.4,13.1,.35,5)),C=Ph([y,...Ch([y])],E);if(S("epaulet","Pundak","epaulet",Cn(C,x,r.detail)),u&&d.stripes>0){let X=d.stripes,V=8.25-(X*.9+(X-1)*.7)/2,K=Array.from({length:X},(z,$)=>Ii(lf(V+$*(.9+.7),V+$*(.9+.7)+.9,.9,4.45))),tt=Ph([...K,...Ch(K)],C);S("rank","Strip pangkat","rank",Cn(tt,g,r.top))}let L=9.5,P=ds([Ii(sf(0,L,25-1.6,7-1.6))],.8);(t||"").trim().length>0&&(S("tag","Papan nama","tag",Cn(P,x,r.detail)),S("nameText","Teks nama","nameText",hf(t,0,L,22,4.2,g,r.top))),S("extraText","Teks tambahan","extraText",hf(e,0,-17,24,8,x,r.detail));let N=a/n1;return Math.abs(N-1)>1e-6&&_.forEach(b=>b.geometry.scale(N,N,1)),_}var s1=(()=>{let i=new Uint32Array(256);for(let t=0;t<256;t++){let e=t;for(let n=0;n<8;n++)e=e&1?3988292384^e>>>1:e>>>1;i[t]=e>>>0}return i})(),r1=i=>{let t=4294967295;for(let e=0;e<i.length;e++)t=s1[(t^i[e])&255]^t>>>8;return(t^4294967295)>>>0};function ff(i){let t=new TextEncoder,e=[],n=[],r=0,a=new Date,h=a.getHours()<<11|a.getMinutes()<<5|a.getSeconds()>>1,c=a.getFullYear()-1980<<9|a.getMonth()+1<<5|a.getDate();for(let m of i){let x=t.encode(m.name),g=r1(m.data),_=m.data.length,S=new DataView(new ArrayBuffer(30));S.setUint32(0,67324752,!0),S.setUint16(4,20,!0),S.setUint16(6,2048,!0),S.setUint16(8,0,!0),S.setUint16(10,h,!0),S.setUint16(12,c,!0),S.setUint32(14,g,!0),S.setUint32(18,_,!0),S.setUint32(22,_,!0),S.setUint16(26,x.length,!0),S.setUint16(28,0,!0),e.push(new Uint8Array(S.buffer),x,m.data);let E=new DataView(new ArrayBuffer(46));E.setUint32(0,33639248,!0),E.setUint16(4,20,!0),E.setUint16(6,20,!0),E.setUint16(8,2048,!0),E.setUint16(10,0,!0),E.setUint16(12,h,!0),E.setUint16(14,c,!0),E.setUint32(16,g,!0),E.setUint32(20,_,!0),E.setUint32(24,_,!0),E.setUint16(28,x.length,!0),E.setUint32(42,r,!0),n.push(new Uint8Array(E.buffer),x),r+=30+x.length+_}let u=n.reduce((m,x)=>m+x.length,0),d=new DataView(new ArrayBuffer(22));return d.setUint32(0,101010256,!0),d.setUint16(8,i.length,!0),d.setUint16(10,i.length,!0),d.setUint32(12,u,!0),d.setUint32(16,r,!0),new Blob([...e,...n,new Uint8Array(d.buffer)],{type:"application/zip"})}var Ie=i=>document.getElementById(i),Dh=[["base","Alas / dasar","#3f4a2c"],["shirt","Baju (putih PDH)","#f3f3f0"],["trim","Kerah & saku","#d8d8d3"],["epaulet","Pundak (merah)","#c0121c"],["rank","Strip pangkat","#e2b407"],["tag","Papan nama","#141414"],["nameText","Teks nama","#ffffff"],["extraText","Teks tambahan","#3f4a2c"]],df={"PDH Unhan (putih)":{base:"#3f4a2c",shirt:"#f3f3f0",trim:"#d8d8d3",epaulet:"#c0121c",rank:"#e2b407",tag:"#141414",nameText:"#ffffff",extraText:"#3f4a2c"},"Baret coklat":{base:"#6b5a3a",shirt:"#f3f3f0",trim:"#d8d8d3",epaulet:"#c0121c",rank:"#e2b407",tag:"#141414",nameText:"#ffffff",extraText:"#6b5a3a"},"Biru-kuning (contoh)":{base:"#eeeeee",shirt:"#0a2a8a",trim:"#e0c040",epaulet:"#e0c040",rank:"#0a2a8a",tag:"#0a2a8a",nameText:"#e0c040",extraText:"#e0c040"}},Ha={colors:{}};Dh.forEach(([i,,t])=>Ha.colors[i]=t);Ie("rank").innerHTML=vr.map(i=>`<option value="${i.id}">${i.label}</option>`).join("");Ie("rank").value="kopral";Ie("presets").innerHTML=Object.keys(df).map(i=>`<option>${i}</option>`).join("");Ie("colors").innerHTML=Dh.map(([i,t,e])=>`<label class="color"><input type="color" id="c_${i}" value="${e}"><span>${t}</span></label>`).join("");var o1={},Oh=i=>o1[i]||=new js({color:Ha.colors[i],roughness:.55,metalness:0}),Lh=Ie("stage"),In=new La({antialias:!0,preserveDrawingBuffer:!0});In.setPixelRatio(Math.min(devicePixelRatio,2));Lh.appendChild(In.domElement);var fn=new Us;fn.background=new ae(15790579);var Ri=new We(35,1,1,1e3),ms=new Fa(Ri,In.domElement);ms.enableDamping=!0;fn.add(new sr(16777215,1.1));var pf=new ss(16777215,2.2);pf.position.set(-40,60,90);fn.add(pf);var mf=new ss(16777215,.6);mf.position.set(60,-30,40);fn.add(mf);var Fh=new rr(300,60,13619928,14672358);Fh.rotation.x=Math.PI/2;Fh.position.z=-.01;fn.add(Fh);var Va=new Mi;fn.add(Va);var gs=[];function Uh(i){i==="front"?Ri.position.set(0,0,150):i==="iso"?Ri.position.set(-55,-75,105):i==="back"&&Ri.position.set(0,0,-150),ms.target.set(0,2,1),Ri.up.set(0,1,0),Ri.lookAt(ms.target),ms.update()}function gf(){let i=Lh.clientWidth,t=Lh.clientHeight;In.setSize(i,t),Ri.aspect=i/t,Ri.updateProjectionMatrix()}addEventListener("resize",gf);(function i(){requestAnimationFrame(i),ms.autoRotate=Ie("spin").checked,ms.update(),In.render(fn,Ri)})();var Sr=i=>Math.max(.1,parseFloat(Ie(i).value)||.1);function a1(){return{name:Ie("name").value,extra:Ie("extra").value,rankId:Ie("rank").value,width:Sr("width"),showPockets:Ie("pockets").checked,showCollar:Ie("collar").checked,showRank:Ie("showRank").checked,layers:{base:Sr("lBase"),shirt:Sr("lShirt"),detail:Sr("lDetail"),top:Sr("lTop")}}}var Rh=!1;function Bh(){Rh||(Rh=!0,requestAnimationFrame(()=>{Rh=!1,Va.clear(),gs.forEach(n=>n.geometry.dispose()),gs=uf(a1()),gs.forEach(n=>{n.mesh=new ri(n.geometry,Oh(n.color)),Va.add(n.mesh)});let t=new Ti().setFromObject(Va).getSize(new G);Ie("dims").textContent=`${t.x.toFixed(1)} \xD7 ${t.y.toFixed(1)} \xD7 ${t.z.toFixed(1)} mm`;let e=vr.find(n=>n.id===Ie("rank").value);Ie("rankInfo").textContent=`${e.stripes} strip emas di setiap pundak`}))}["name","extra","rank","width","pockets","collar","showRank","lBase","lShirt","lDetail","lTop"].forEach(i=>Ie(i).addEventListener("input",Bh));Dh.forEach(([i])=>{Ie(`c_${i}`).addEventListener("input",t=>{Ha.colors[i]=t.target.value,Oh(i).color.set(t.target.value)})});Ie("presets").addEventListener("change",i=>{let t=df[i.target.value];Object.entries(t).forEach(([e,n])=>{Ha.colors[e]=n,Ie(`c_${e}`).value=n,Oh(e).color.set(n)})});document.querySelectorAll("[data-view]").forEach(i=>i.addEventListener("click",()=>Uh(i.dataset.view)));var Nh=null;Promise.resolve(window.claude?.use?.("downloads")).then(i=>{Nh=i}).catch(()=>{});async function qh(i,t){if(Nh){try{await Nh.save({filename:t,data:i})}catch(n){n?.code!=="declined"&&console.warn(n)}return}let e=document.createElement("a");e.href=URL.createObjectURL(i),e.download=t,e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),2e3)}var zh=()=>Ie("name").value.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"kadet",_f=i=>{let t=new Mi;i.forEach(n=>t.add(new ri(n.geometry)));let e=new Ua().parse(t,{binary:!0});return new Uint8Array(e.buffer,e.byteOffset,e.byteLength)};Ie("dlZip").addEventListener("click",()=>{let i=gs.map((t,e)=>({name:`${String(e+1).padStart(2,"0")}-${t.key}.stl`,data:_f([t])}));qh(ff(i),`gantungan-${zh()}-stl.zip`)});Ie("dlStl").addEventListener("click",()=>{qh(new Blob([_f(gs)],{type:"model/stl"}),`gantungan-${zh()}.stl`)});Ie("dlPng").addEventListener("click",()=>{In.render(fn,Ri),In.domElement.toBlob(i=>qh(i,`gantungan-${zh()}.png`))});gf();Uh("front");Bh();window.__app={setView:Uh,rebuild:Bh,get parts(){return gs}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
